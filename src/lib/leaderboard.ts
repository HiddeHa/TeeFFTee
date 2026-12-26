import { sql } from "drizzle-orm";

import { getDb } from "@/db/client";

import { rowsOf } from "./db-rows";

/**
 * The leaderboard reads its own snapshot tables, not the crawler's `players`
 * pool. `players` accumulates rows with no snapshot time and kept old-set rows
 * at the top after a set launch; `leaderboard_entries` is replaced atomically by
 * the ladder job and joined to the Riot ID cache.
 */

export type LeaderboardPlayer = {
  puuid: string;
  position: number;
  tier: string;
  lp: number;
  region: string;
  gameName: string | null;
  tagLine: string | null;
};

export type LeaderboardSnapshotInfo = {
  region: string;
  snapshotAt: string;
  entryCount: number;
  namedCount: number;
  partial: boolean;
  lastError: string | null;
};

export type LeaderboardPageResult =
  | { kind: "unavailable" }
  | {
      kind: "ok";
      snapshot: LeaderboardSnapshotInfo | null;
      /** Entries matching the search (or all entries when there is no query). */
      total: number;
      /** Entries in the region snapshot, ignoring search. */
      entryCount: number;
      /** Entries with a resolved Riot ID in the region snapshot, ignoring search. */
      namedCount: number;
      players: LeaderboardPlayer[];
      pinned: LeaderboardPlayer | null;
      page: number;
      pageSize: number;
      pages: number;
    };

/** ILIKE pattern with wildcards escaped, so a typed `%` stays a literal. */
function searchPattern(query: string): string {
  return `%${query.replace(/[\\%_]/g, (match) => `\\${match}`)}%`;
}

/** Split a Riot ID (`Name#TAG`) across the two cached name columns. */
function searchCondition(query: string) {
  const hash = query.indexOf("#");
  if (hash >= 0) {
    const name = query.slice(0, hash).trim();
    const tag = query.slice(hash + 1).trim();
    if (name && tag) {
      return sql`a.game_name ILIKE ${searchPattern(name)} AND a.tag_line ILIKE ${searchPattern(tag)}`;
    }
    if (name) return sql`a.game_name ILIKE ${searchPattern(name)}`;
  }
  const pattern = searchPattern(query);
  return sql`(a.game_name ILIKE ${pattern} OR a.tag_line ILIKE ${pattern} OR e.puuid = ${query})`;
}

function toIso(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function normalisePlayer(row: Record<string, unknown>): LeaderboardPlayer {
  return {
    puuid: String(row.puuid),
    position: Number(row.position),
    tier: String(row.tier),
    lp: Number(row.lp),
    region: String(row.region),
    gameName: row.gameName === null || row.gameName === undefined ? null : String(row.gameName),
    tagLine: row.tagLine === null || row.tagLine === undefined ? null : String(row.tagLine),
  };
}

let warnedAboutDatabase = false;

export async function getLeaderboard({
  region,
  query,
  page = 1,
  pageSize = 100,
}: {
  region: string;
  query?: string;
  page?: number;
  pageSize?: number;
}): Promise<LeaderboardPageResult> {
  if (!process.env.DATABASE_URL) return { kind: "unavailable" };

  let db: ReturnType<typeof getDb>;
  try {
    db = getDb();
  } catch {
    return { kind: "unavailable" };
  }

  try {
    const [snapshotRows, countRows] = await Promise.all([
      db.execute(sql`
        SELECT region, snapshot_at, entry_count, named_count, partial, last_error
        FROM leaderboard_snapshots
        WHERE region = ${region}
        LIMIT 1
      `),
      (async () => {
        const trimmed = query?.trim() ?? "";
        const condition = trimmed ? searchCondition(trimmed) : sql`true`;
        return db.execute(sql`
          SELECT count(*)::int AS total
          FROM leaderboard_entries e
          LEFT JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
          WHERE e.region = ${region} AND ${condition}
        `);
      })(),
    ]);

    const snapshotRow = rowsOf<Record<string, unknown>>(snapshotRows)[0];
    const snapshot: LeaderboardSnapshotInfo | null = snapshotRow
      ? {
          region: String(snapshotRow.region),
          snapshotAt: toIso(snapshotRow.snapshot_at) ?? new Date(0).toISOString(),
          entryCount: Number(snapshotRow.entry_count ?? 0),
          namedCount: Number(snapshotRow.named_count ?? 0),
          partial: Boolean(snapshotRow.partial),
          lastError:
            snapshotRow.last_error === null || snapshotRow.last_error === undefined
              ? null
              : String(snapshotRow.last_error),
        }
      : null;

    const total = Number(rowsOf<{ total: number }>(countRows)[0]?.total ?? 0);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, Math.floor(page) || 1), pages);
    const offset = (safePage - 1) * pageSize;

    const trimmed = query?.trim() ?? "";
    const condition = trimmed ? searchCondition(trimmed) : sql`true`;
    const pinnedId = process.env.LEADERBOARD_PINNED_RIOT_ID?.trim() ?? "";
    const pinnedHash = pinnedId.indexOf("#");
    const pinnedName = pinnedHash > 0 ? pinnedId.slice(0, pinnedHash).trim() : "";
    const pinnedTag = pinnedHash > 0 ? pinnedId.slice(pinnedHash + 1).trim() : "";

    const [playerRows, pinnedRows] = await Promise.all([
      db.execute(sql`
        SELECT e.puuid, e.position, e.tier, e.lp, e.region,
               a.game_name AS "gameName", a.tag_line AS "tagLine"
        FROM leaderboard_entries e
        LEFT JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
        WHERE e.region = ${region} AND ${condition}
        ORDER BY e.position ASC
        LIMIT ${pageSize} OFFSET ${offset}
      `),
      pinnedName && pinnedTag
        ? db.execute(sql`
            SELECT e.puuid, e.position, e.tier, e.lp, e.region,
                   a.game_name AS "gameName", a.tag_line AS "tagLine"
            FROM leaderboard_entries e
            JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
            WHERE e.region = ${region}
              AND lower(a.game_name) = lower(${pinnedName})
              AND lower(a.tag_line) = lower(${pinnedTag})
            LIMIT 1
          `)
        : Promise.resolve([]),
    ]);

    const pinnedRow = rowsOf<Record<string, unknown>>(pinnedRows)[0];
    const entryCount = snapshot?.entryCount ?? 0;
    const namedCountRows = await db.execute(sql`
      SELECT count(*)::int AS named
      FROM leaderboard_entries e
      JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
      WHERE e.region = ${region}
    `);
    const namedCount = Number(
      rowsOf<{ named: number }>(namedCountRows)[0]?.named ?? snapshot?.namedCount ?? 0,
    );

    return {
      kind: "ok",
      snapshot,
      total,
      entryCount,
      namedCount,
      players: rowsOf<Record<string, unknown>>(playerRows).map(normalisePlayer),
      pinned: pinnedRow ? normalisePlayer(pinnedRow) : null,
      page: safePage,
      pageSize,
      pages,
    };
  } catch (error) {
    if (!warnedAboutDatabase) {
      warnedAboutDatabase = true;
      console.warn(
        `[leaderboard] Postgres unavailable, the leaderboard cannot render: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
    return { kind: "unavailable" };
  }
}
