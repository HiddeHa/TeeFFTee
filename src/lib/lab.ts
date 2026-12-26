import { sql } from "drizzle-orm";

import { getDb } from "@/db/client";
import {
  mineCoresFromGroups,
  summariseUnitItems,
  type BoardGroup,
  type UnitDetailRow,
} from "../../worker/candidates";

import { rowsOf } from "./db-rows";
import { loadAggregation } from "./data-health";
import { loadItemCatalogue } from "./items";
import { comparePatch } from "./stats-source";
import { loadTraitCatalogue } from "./traits";
import { loadUnitCatalogue } from "./units";

/**
 * Read side of the comp-discovery loop.
 *
 * `crawl candidates` is the evidence half of curation: which unit sets recur on
 * crawled boards, and how those boards finished. This module runs the same pure
 * mining functions on the same board shape, scoped to the current set's latest
 * patch, and adds the two things a page needs that a CLI report does not:
 * catalogue names/icons, and the number of boards the published comps could not
 * classify.
 *
 * Deliberately not a fallback page. With no database there is nothing to mine,
 * so `null` means "unavailable" and the page says so; zero boards is a different
 * answer and is reported as zero, never as an empty candidate list with a
 * plausible-looking header.
 */

export type LabScope = {
  setNumber: number;
  /** Latest patch with crawled boards for the set, or null when there are none. */
  patch: string | null;
  bucket: "master+";
};

export type LabItem = {
  id: string;
  name: string | null;
  imageUrl: string | null;
  share: number;
};

export type LabUnit = {
  id: string;
  name: string | null;
  imageUrl: string | null;
  avgStar: number;
  items: LabItem[];
};

export type LabTrait = {
  id: string;
  name: string | null;
  share: number;
};

export type LabCandidate = {
  games: number;
  avgPlace: number;
  /** Baseline average minus this core's average; positive is a better finish. */
  delta: number;
  top4Rate: number;
  winRate: number;
  units: LabUnit[];
  traits: LabTrait[];
};

export type LabReport = {
  scope: LabScope;
  boards: number;
  distinctUnits: number;
  baselineAvgPlace: number;
  candidates: LabCandidate[];
  /**
   * From the latest `comp_stats` aggregation for the same scope. Null when the
   * set's comps have never been aggregated — which is not the same as zero
   * unclassified boards.
   */
  unclassified: { boards: number; classified: number; share: number } | null;
  /**
   * Set when the production corpus is too large to mine inside one request.
   * The page says so directly instead of spending a minute (or timing out) on
   * combinations the reader cannot see yet.
   */
  tooManyBoards?: boolean;
};

export const LAB_MIN_GAMES = 100;
/** Five, not the CLI's default four: a five-unit board would otherwise surface as
 * five near-identical four-unit subsets, each with the same games. */
export const LAB_MAX_CORE = 5;
export const LAB_LIMIT = 12;
/** Upper bound for mining inside a request; above this the page explains itself. */
export const LAB_MAX_BOARDS = 30_000;

/**
 * The report is a heavy read (board scan + mining + detail queries), so each
 * isolate keeps the last result for a short while. The crawler refreshes the
 * sample every ~20 minutes, so a two-minute cache changes no number a reader
 * would notice while keeping repeated page loads off the CPU. Plain data only:
 * never cache an in-flight promise, which would cross request boundaries.
 */
const LAB_CACHE_TTL_MS = 120_000;
const reportCache = new Map<number, { at: number; report: LabReport }>();

let warnedAboutDatabase = false;

async function latestPatch(setNumber: number): Promise<string | null> {
  const db = getDb();
  const result = await db.execute(
    sql`SELECT DISTINCT patch FROM matches WHERE set_number = ${setNumber}`,
  );
  const patches = rowsOf<{ patch: string }>(result)
    .map((row) => row.patch)
    .sort(comparePatch);
  return patches[patches.length - 1] ?? null;
}

/**
 * Boards in scope, grouped by their exact unit set. A live patch can hold tens
 * of thousands of boards; shipping every board as JSON was megabytes of input
 * and pushed the Worker past its memory limit. Identical unit sets are
 * interchangeable for mining and for the baseline, so SQL sums them into a few
 * thousand compact rows with exactly the same totals.
 */
async function loadBoardGroups(setNumber: number, patch: string): Promise<BoardGroup[]> {
  const db = getDb();
  const result = await db.execute(sql`
    WITH scoped AS (
      SELECT
        m.match_id,
        EXISTS (
          SELECT 1
          FROM participants p2
          JOIN players pl ON pl.puuid = p2.puuid
          WHERE p2.match_id = m.match_id
            AND pl.tier IN ('MASTER', 'GRANDMASTER', 'CHALLENGER')
        ) AS master_plus
      FROM matches m
      WHERE m.set_number = ${setNumber} AND m.patch = ${patch}
    ),
    boards AS (
      SELECT
        p.placement,
        COALESCE((
          SELECT array_agg(DISTINCT u.unit_id ORDER BY u.unit_id)
          FROM participant_units u
          WHERE u.match_id = p.match_id AND u.puuid = p.puuid
        ), '{}') AS units
      FROM participants p
      JOIN scoped s ON s.match_id = p.match_id
      WHERE s.master_plus
    )
    SELECT
      units,
      count(*)::int AS games,
      sum(placement)::int AS "placeSum",
      count(*) FILTER (WHERE placement <= 4)::int AS top4,
      count(*) FILTER (WHERE placement = 1)::int AS wins
    FROM boards
    GROUP BY units
  `);

  return rowsOf<BoardGroup>(result);
}

type CoreDetail = {
  containing: number;
  units: UnitDetailRow[];
  traits: { traitId: string; boards: number }[];
};

/**
 * Star levels, items and active traits measured only on boards that contained
 * the whole core. One statement per core returns both halves so the Worker
 * stays well inside its outbound-connection limit.
 */
async function loadCoreDetail(
  setNumber: number,
  patch: string,
  coreUnits: string[],
): Promise<CoreDetail> {
  const db = getDb();
  const unitList = sql.join(
    coreUnits.map((id) => sql`${id}`),
    sql`, `,
  );

  const result = await db.execute(sql`
    WITH scoped AS (
      SELECT
        m.match_id,
        EXISTS (
          SELECT 1
          FROM participants p2
          JOIN players pl ON pl.puuid = p2.puuid
          WHERE p2.match_id = m.match_id
            AND pl.tier IN ('MASTER', 'GRANDMASTER', 'CHALLENGER')
        ) AS master_plus
      FROM matches m
      WHERE m.set_number = ${setNumber} AND m.patch = ${patch}
    ),
    core_boards AS (
      SELECT u.match_id, u.puuid
      FROM participant_units u
      JOIN scoped s ON s.match_id = u.match_id
      WHERE s.master_plus
        AND u.unit_id IN (${unitList})
      GROUP BY u.match_id, u.puuid
      HAVING count(DISTINCT u.unit_id) = ${coreUnits.length}
    )
    SELECT
      (SELECT count(*)::int FROM core_boards) AS containing,
      COALESCE((
        SELECT json_agg(json_build_object(
          'unitId', u.unit_id,
          'star', u.star_level,
          'item0', u.item_0,
          'item1', u.item_1,
          'item2', u.item_2
        ))::text
        FROM participant_units u
        JOIN core_boards c ON c.match_id = u.match_id AND c.puuid = u.puuid
        WHERE u.unit_id IN (${unitList})
      ), '[]') AS "unitsText",
      COALESCE((
        SELECT json_agg(json_build_object('traitId', tc.trait_id, 'boards', tc.boards))::text
        FROM (
          SELECT t.trait_id, count(DISTINCT (t.match_id, t.puuid))::int AS boards
          FROM participant_traits t
          JOIN core_boards c ON c.match_id = t.match_id AND c.puuid = t.puuid
          WHERE t.tier_current > 0
          GROUP BY t.trait_id
        ) tc
      ), '[]') AS "traitsText"
  `);

  const row = rowsOf<{ containing: number; unitsText: string; traitsText: string }>(result)[0];
  let units: UnitDetailRow[] = [];
  let traits: { traitId: string; boards: number }[] = [];
  try {
    units = row?.unitsText ? (JSON.parse(row.unitsText) as UnitDetailRow[]) : [];
  } catch {
    units = [];
  }
  try {
    traits = row?.traitsText ? (JSON.parse(row.traitsText) as { traitId: string; boards: number }[]) : [];
  } catch {
    traits = [];
  }

  return { containing: row?.containing ?? 0, units, traits };
}

function unclassifiedFor(aggregation: Awaited<ReturnType<typeof loadAggregation>>) {
  if (!aggregation) return null;
  return {
    boards: aggregation.boards,
    classified: aggregation.classified,
    share: aggregation.share,
  };
}

export async function loadLabReport(setNumber: number): Promise<LabReport | null> {
  if (!process.env.DATABASE_URL) return null;

  const cached = reportCache.get(setNumber);
  if (cached && Date.now() - cached.at < LAB_CACHE_TTL_MS) return cached.report;

  const remember = (report: LabReport): LabReport => {
    reportCache.set(setNumber, { at: Date.now(), report });
    return report;
  };

  try {
    const patch = await latestPatch(setNumber);
    if (patch === null) {
      return remember({
        scope: { setNumber, patch: null, bucket: "master+" },
        boards: 0,
        distinctUnits: 0,
        baselineAvgPlace: 0,
        candidates: [],
        unclassified: null,
      });
    }

    const groups = await loadBoardGroups(setNumber, patch);
    const prepared = groups.filter((group) => group.units.length >= 2);
    const boardsCount = groups.reduce((sum, group) => sum + group.games, 0);
    const preparedCount = prepared.reduce((sum, group) => sum + group.games, 0);
    const distinctUnits = new Set(prepared.flatMap((group) => group.units)).size;

    const baselineAvgPlace =
      preparedCount === 0
        ? 0
        : Math.round(
            (prepared.reduce((sum, group) => sum + group.placeSum, 0) / preparedCount) * 100,
          ) / 100;

    // Mining is combinatorial. At launch scale the corpus can reach six
    // figures of boards; doing that per request blocks the page for a minute.
    // Production answers honestly and leaves the full report to the scheduled
    // job that will own it, while local/dev and the tests still exercise the
    // miner on their smaller corpora.
    if (process.env.NODE_ENV === "production" && boardsCount > LAB_MAX_BOARDS) {
      return remember({
        scope: { setNumber, patch, bucket: "master+" },
        boards: boardsCount,
        distinctUnits,
        baselineAvgPlace: 0,
        candidates: [],
        unclassified: null,
        tooManyBoards: true,
      });
    }

    const cores = mineCoresFromGroups(groups, {
      minGames: LAB_MIN_GAMES,
      maxCore: LAB_MAX_CORE,
    })
      .sort((a, b) => a.placeSum / a.games - b.placeSum / b.games || b.games - a.games)
      .slice(0, LAB_LIMIT);

    const [unitIndex, itemIndex, traitIndex] = await Promise.all([
      loadUnitCatalogue(setNumber),
      loadItemCatalogue(setNumber),
      loadTraitCatalogue(setNumber),
    ]);

    // Each core's detail query is independent, but the Worker allows only six
    // simultaneous outbound connections. Six at a time makes this two rounds
    // for a twelve-candidate report without exceeding that limit.
    const detailsByCore: CoreDetail[] = [];
    for (let start = 0; start < cores.length; start += 6) {
      const batch = cores.slice(start, start + 6);
      const details = await Promise.all(
        batch.map((core) => loadCoreDetail(setNumber, patch, core.units)),
      );
      detailsByCore.push(...details);
    }

    const candidates: LabCandidate[] = [];
    for (const [index, core] of cores.entries()) {
      const coreDetail = detailsByCore[index];
      const containing = coreDetail?.containing ?? 0;
      const traits: LabTrait[] = (coreDetail?.traits ?? [])
        .filter((trait) => containing > 0 && trait.boards / containing >= 0.5)
        .sort((a, b) => b.boards - a.boards)
        .slice(0, 4)
        .map((trait) => ({
          id: trait.traitId,
          name: traitIndex?.get(trait.traitId)?.name ?? null,
          share: trait.boards / containing,
        }));

      const details = summariseUnitItems(coreDetail?.units ?? [], core.units);

      candidates.push({
        games: core.games,
        avgPlace: Math.round((core.placeSum / core.games) * 100) / 100,
        delta: Math.round((baselineAvgPlace - core.placeSum / core.games) * 100) / 100,
        top4Rate: Math.round((core.top4 / core.games) * 1000) / 1000,
        winRate: Math.round((core.wins / core.games) * 1000) / 1000,
        traits,
        units: details.map((detail) => {
          const unit = unitIndex?.get(detail.unitId) ?? null;
          return {
            id: detail.unitId,
            name: unit?.name ?? null,
            imageUrl: unit?.imageUrl ?? null,
            avgStar: detail.avgStar,
            items: detail.items.map((item) => ({
              id: item.itemId,
              name: itemIndex?.get(item.itemId)?.name ?? null,
              imageUrl: itemIndex?.get(item.itemId)?.imageUrl ?? null,
              share: item.share,
            })),
          };
        }),
      });
    }

    return remember({
      scope: { setNumber, patch, bucket: "master+" },
      boards: boardsCount,
      distinctUnits,
      baselineAvgPlace,
      candidates,
      unclassified: unclassifiedFor(await loadAggregation(setNumber, patch)),
    });
  } catch (error) {
    if (!warnedAboutDatabase) {
      warnedAboutDatabase = true;
      console.warn(
        `[lab] could not mine candidates: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
    return null;
  }
}
