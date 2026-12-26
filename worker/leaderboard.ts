import { ALL_SEED_TIERS, config, type Region, type SeedTier } from "./config";
import { db } from "./db";
import { createLogger } from "./log";
import { RiotApiError, RiotNotFoundError, type RiotClient } from "./riot";

const log = createLogger("ladder");

/** Thrown when Riot rejects the API key (HTTP 401/403). Callers must fail loudly. */
export class RiotKeyRejectedError extends Error {
  constructor(readonly region: Region, readonly detail: string) {
    super(
      `Riot rejected the API key (${detail}) while snapshotting the ${region} ladder. ` +
        "A developer key expires every 24 hours. Put a new key in .env and restart the ladder job: " +
        "docker compose -f compose.crawl.neon.yml up -d --build ladder",
    );
    this.name = "RiotKeyRejectedError";
  }
}

export type RegionSnapshotResult = {
  region: Region;
  entries: number;
  available: number;
  named: number;
  partial: boolean;
  failedTiers: SeedTier[];
  snapshotAt: string;
};

export type SnapshotResult = {
  regions: RegionSnapshotResult[];
  namesResolved: number;
  namesMissing: number;
  namesFailed: number;
  namesPending: number;
};

type RawEntry = { puuid: string; lp: number; tier: SeedTier };

const TIER_ORDER: Record<SeedTier, number> = { challenger: 3, grandmaster: 2, master: 1 };

function tierLabel(tier: SeedTier): string {
  return tier.toUpperCase();
}

function isKeyRejection(error: unknown): error is RiotApiError {
  return error instanceof RiotApiError && (error.status === 401 || error.status === 403);
}

async function recordError(region: Region, message: string): Promise<void> {
  const sql = db();
  await sql`
    INSERT INTO leaderboard_snapshots (region, snapshot_at, entry_count, named_count, partial, last_error, updated_at)
    VALUES (${region}, now(), 0, 0, true, ${message}, now())
    ON CONFLICT (region) DO UPDATE SET
      partial = true,
      last_error = ${message},
      updated_at = now()
  `;
}

/** Copy names already resolved by the match crawler into the leaderboard cache. */
async function seedNamesFromPlayers(): Promise<void> {
  const sql = db();
  await sql`
    INSERT INTO riot_accounts (puuid, game_name, tag_line, status, checked_at)
    SELECT puuid, game_name, tag_line, 'ok', now()
    FROM players
    WHERE game_name IS NOT NULL AND tag_line IS NOT NULL AND game_name <> '' AND tag_line <> ''
    ON CONFLICT (puuid) DO NOTHING
  `;
}

async function recentSnapshotAt(region: Region): Promise<string> {
  const sql = db();
  const [row] = await sql<{ snapshot_at: Date | string }[]>`
    SELECT snapshot_at FROM leaderboard_snapshots WHERE region = ${region}
  `;
  if (!row) return new Date().toISOString();
  return row.snapshot_at instanceof Date ? row.snapshot_at.toISOString() : String(row.snapshot_at);
}

/**
 * Pull the current Master+ ladders for every region and replace that region's
 * leaderboard snapshot atomically.
 *
 * Riot returns Challenger, Grandmaster and Master as separate ladder endpoints
 * with no pagination. All three are merged, sorted by LP, and the top
 * `LADDER_TOP_N` kept. If a tier fails, its previous rows are kept and the
 * snapshot is marked partial instead of throwing away a usable list. If the key
 * itself is rejected the job throws `RiotKeyRejectedError` after recording the
 * error so the page can still show the last loaded list.
 */
export async function snapshotLadders(
  client: RiotClient,
  regions: Region[],
  options: { topN?: number } = {},
): Promise<RegionSnapshotResult[]> {
  const sql = db();
  const topN = options.topN ?? config.ladderTopN;
  await seedNamesFromPlayers();
  const results: RegionSnapshotResult[] = [];

  for (const region of regions) {
    const fetched = new Map<SeedTier, RawEntry[]>();
    const failedTiers: SeedTier[] = [];
    let keyError: RiotApiError | null = null;

    for (const tier of ALL_SEED_TIERS) {
      try {
        const ladder = await client.ladder(region, tier);
        const entries = (ladder.entries ?? [])
          .filter((entry): entry is typeof entry & { puuid: string } => typeof entry.puuid === "string" && entry.puuid.length > 0)
          .map((entry) => ({ puuid: entry.puuid, lp: entry.leaguePoints ?? 0, tier }));
        fetched.set(tier, entries);
        log.info("ladder fetched", { region, tier, entries: entries.length });
      } catch (error) {
        if (isKeyRejection(error)) {
          keyError = error;
          break;
        }
        const message = error instanceof Error ? error.message : String(error);
        log.error("ladder tier failed", { region, tier, error: message });
        failedTiers.push(tier);
      }
    }

    if (keyError) {
      const message = keyError.message;
      await recordError(region, message);
      log.error("RIOT API KEY REJECTED — snapshot kept as last loaded and marked partial", {
        region,
        error: message,
      });
      throw new RiotKeyRejectedError(region, `HTTP ${keyError.status}`);
    }

    if (fetched.size === 0) {
      const message = `all ladder tiers failed for ${region}: ${failedTiers.join(", ")}`;
      await recordError(region, message);
      results.push({
        region,
        entries: 0,
        available: 0,
        named: 0,
        partial: true,
        failedTiers,
        snapshotAt: await recentSnapshotAt(region),
      });
      continue;
    }

    // Keep the previous rows for any tier that failed this run, so one flaky
    // response does not drop a whole tier from the board.
    const existing = await sql<
      { puuid: string; tier: string; lp: number; position: number }[]
    >`
      SELECT puuid, tier, lp, position
      FROM leaderboard_entries
      WHERE region = ${region}
      ORDER BY position ASC
    `;

    const byPuuid = new Map<string, RawEntry>();
    for (const entries of fetched.values()) {
      for (const entry of entries) byPuuid.set(entry.puuid, entry);
    }
    if (failedTiers.length > 0) {
      for (const row of existing) {
        const tier = row.tier.toLowerCase() as SeedTier;
        if (failedTiers.includes(tier)) {
          byPuuid.set(row.puuid, { puuid: row.puuid, lp: row.lp, tier });
        }
      }
    }

    const merged = [...byPuuid.values()].sort(
      (a, b) =>
        b.lp - a.lp ||
        TIER_ORDER[b.tier] - TIER_ORDER[a.tier] ||
        a.puuid.localeCompare(b.puuid),
    );
    const available = merged.length;
    const kept = merged.slice(0, topN);
    const snapshotAt = new Date();
    const partial = failedTiers.length > 0;
    const lastError = partial
      ? `ladder tiers failed: ${failedTiers.join(", ")}; previous rows kept for those tiers`
      : null;
    // Only when every Master+ entry Riot returned fit under the cap can we say
    // the board is the whole ladder and prune rows that are no longer on it.
    const fullLadder = failedTiers.length === 0 && available <= topN;

    await sql.begin(async (tx) => {
      await tx`DELETE FROM leaderboard_entries WHERE region = ${region}`;
      if (kept.length > 0) {
        await tx`INSERT INTO leaderboard_entries ${tx(
          kept.map((entry, index) => ({
            region,
            puuid: entry.puuid,
            position: index + 1,
            tier: tierLabel(entry.tier),
            lp: entry.lp,
            snapshot_at: snapshotAt,
          })),
          "region",
          "puuid",
          "position",
          "tier",
          "lp",
          "snapshot_at",
        )}`;

        // Keep the crawler's player pool pointed at these current entries, so a
        // /players/[puuid] link from the leaderboard resolves immediately.
        await tx`INSERT INTO players ${tx(
          kept.map((entry) => ({
            puuid: entry.puuid,
            region,
            tier: tierLabel(entry.tier),
            lp: entry.lp,
          })),
          "puuid",
          "region",
          "tier",
          "lp",
        )}
        ON CONFLICT (puuid) DO UPDATE SET
          region = excluded.region,
          tier = excluded.tier,
          lp = excluded.lp`;
      }

      if (fullLadder) {
        // Prune old-set / no-longer-ranked players for this region. Only safe
        // when the snapshot contains the entire Master+ ladder.
        await tx`
          DELETE FROM players
          WHERE region = ${region}
            AND puuid NOT IN (SELECT puuid FROM leaderboard_entries WHERE region = ${region})
        `;
      }

      const [namedRow] = await tx<{ named: number }[]>`
        SELECT count(*)::int AS named
        FROM leaderboard_entries e
        JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
        WHERE e.region = ${region}
      `;

      await tx`
        INSERT INTO leaderboard_snapshots
          (region, snapshot_at, entry_count, named_count, partial, last_error, updated_at)
        VALUES
          (${region}, ${snapshotAt}, ${kept.length}, ${namedRow?.named ?? 0}, ${partial}, ${lastError}, now())
        ON CONFLICT (region) DO UPDATE SET
          snapshot_at = ${snapshotAt},
          entry_count = ${kept.length},
          named_count = ${namedRow?.named ?? 0},
          partial = ${partial},
          last_error = ${lastError},
          updated_at = now()
      `;
    });

    const named = await countNamed(region);
    results.push({
      region,
      entries: kept.length,
      available,
      named,
      partial,
      failedTiers,
      snapshotAt: snapshotAt.toISOString(),
    });
    log.info("ladder snapshot stored", {
      region,
      entries: kept.length,
      available,
      named,
      partial,
      prunedOldPlayers: fullLadder,
    });
  }

  return results;
}

async function countNamed(region: Region): Promise<number> {
  const sql = db();
  const [row] = await sql<{ named: number }[]>`
    SELECT count(*)::int AS named
    FROM leaderboard_entries e
    JOIN riot_accounts a ON a.puuid = e.puuid AND a.status = 'ok'
    WHERE e.region = ${region}
  `;
  return row?.named ?? 0;
}

async function refreshNamedCount(region: Region): Promise<void> {
  const sql = db();
  const named = await countNamed(region);
  await sql`
    UPDATE leaderboard_snapshots
       SET named_count = ${named}, updated_at = now()
     WHERE region = ${region}
  `;
}

/**
 * Resolve Riot IDs for snapshot entries that are not named yet, incrementally.
 *
 * Results are cached in `riot_accounts`, so a resolved PUUID is never asked for
 * again on later snapshots. `limitPerRegion` bounds each run; the rest keep
 * their shortened PUUID display until the next run. A rejected key throws
 * `RiotKeyRejectedError` so the job fails loudly; a rate limit or transient
 * error stops the run and the page shows the list as partial.
 */
export async function resolveLeaderboardNames(
  client: RiotClient,
  regions: Region[],
  limitPerRegion = config.ladderNamesPerRun,
): Promise<{ resolved: number; missing: number; failed: number; pending: number }> {
  const sql = db();
  await seedNamesFromPlayers();
  let resolved = 0;
  let missing = 0;
  let failed = 0;

  for (const region of regions) {
    if (limitPerRegion <= 0) continue;
    const pending = await sql<{ puuid: string }[]>`
      SELECT e.puuid
      FROM leaderboard_entries e
      LEFT JOIN riot_accounts a ON a.puuid = e.puuid
      WHERE e.region = ${region}
        AND (
          a.puuid IS NULL
          OR (a.status = 'not_found' AND a.checked_at < now() - interval '7 days')
        )
      ORDER BY e.position ASC
      LIMIT ${limitPerRegion}
    `;

    for (const row of pending) {
      try {
        const account = await client.accountByPuuid(region, row.puuid);
        const gameName = account.gameName?.trim();
        const tagLine = account.tagLine?.trim();
        if (!gameName || !tagLine) {
          failed += 1;
          continue;
        }
        await sql.begin(async (tx) => {
          await tx`
            INSERT INTO riot_accounts (puuid, game_name, tag_line, status, checked_at)
            VALUES (${row.puuid}, ${gameName}, ${tagLine}, 'ok', now())
            ON CONFLICT (puuid) DO UPDATE SET
              game_name = ${gameName},
              tag_line = ${tagLine},
              status = 'ok',
              checked_at = now()
          `;
          await tx`
            UPDATE players
               SET game_name = ${gameName}, tag_line = ${tagLine}
             WHERE puuid = ${row.puuid}
          `;
        });
        resolved += 1;
      } catch (error) {
        if (error instanceof RiotNotFoundError) {
          await sql`
            INSERT INTO riot_accounts (puuid, game_name, tag_line, status, checked_at)
            VALUES (${row.puuid}, NULL, NULL, 'not_found', now())
            ON CONFLICT (puuid) DO UPDATE SET
              status = 'not_found',
              checked_at = now()
          `;
          missing += 1;
          continue;
        }
        if (isKeyRejection(error)) {
          const message = error.message;
          await recordError(region, message);
          log.error("RIOT API KEY REJECTED while resolving Riot IDs", {
            region,
            puuid: row.puuid,
            error: message,
          });
          throw new RiotKeyRejectedError(region, `HTTP ${error.status}`);
        }
        const message = error instanceof Error ? error.message : String(error);
        log.warn("Riot ID lookup failed; stopping name resolution for this run", {
          region,
          puuid: row.puuid,
          error: message,
        });
        failed += 1;
        await refreshNamedCount(region);
        // Rate limit or network error: keep what is loaded and let the next run
        // continue. The cache means nothing already resolved is lost.
        break;
      }
    }

    await refreshNamedCount(region);
    log.info("Riot IDs resolved", { region, attempted: pending.length, resolved, missing, failed });
  }

  let pending = 0;
  for (const region of regions) {
    const [row] = await sql<{ pending: number }[]>`
      SELECT count(*)::int AS pending
      FROM leaderboard_entries e
      LEFT JOIN riot_accounts a ON a.puuid = e.puuid
      WHERE e.region = ${region} AND a.puuid IS NULL
    `;
    pending += row?.pending ?? 0;
  }

  return { resolved, missing, failed, pending };
}

export async function refreshLeaderboard(
  client: RiotClient,
  regions: Region[],
  options: { topN?: number; namesPerRun?: number } = {},
): Promise<SnapshotResult> {
  const snapshots = await snapshotLadders(client, regions, { topN: options.topN });
  const names = await resolveLeaderboardNames(
    client,
    regions,
    options.namesPerRun ?? config.ladderNamesPerRun,
  );
  return {
    regions: snapshots,
    namesResolved: names.resolved,
    namesMissing: names.missing,
    namesFailed: names.failed,
    namesPending: names.pending,
  };
}

export function formatSnapshotReport(result: SnapshotResult): string {
  const lines: string[] = [""];
  lines.push("leaderboard snapshots");
  for (const region of result.regions) {
    lines.push(
      `  ${region.region.padEnd(4)} ${String(region.entries).padStart(4)} entries ` +
        `(${region.available} available, ${region.named} named) ` +
        `${region.partial ? "PARTIAL" : "ok"} · ${region.snapshotAt}`,
    );
  }
  lines.push(
    `  names resolved ${result.namesResolved}, not found ${result.namesMissing}, ` +
      `failed ${result.namesFailed}, still pending ${result.namesPending}`,
  );
  lines.push("");
  return lines.join("\n");
}
