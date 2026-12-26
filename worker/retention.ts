import { config } from "./config";
import { db } from "./db";
import { createLogger } from "./log";

const log = createLogger("prune");

/**
 * Rolling retention for the raw corpus.
 *
 * Neon free storage is 1 GB, so keeping every crawled match fills it in about
 * a day on a developer key. The worker deletes raw matches older than
 * CRAWL_RETENTION_HOURS (default 8), measured by `fetched_at` — when the
 * crawler stored the row — because that is what controls database size. A
 * match fetched now stays until the window slips past it, then goes.
 *
 * Deletes run in small transactions and in child-first order:
 *   participant_augments -> participant_traits -> participant_units ->
 *   participants -> matches
 * `participants` has an ON DELETE CASCADE from `matches`, but deleting it
 * explicitly keeps the order obvious and works even if the schema constraint
 * is later changed. Child tables have no foreign keys, so deleting `matches`
 * alone would orphan them and leak storage.
 *
 * Derived tables (`comp_stats`, `comp_augment_stats`, `board_studies`,
 * `board_patterns`) are kept. They are small and are rebuilt from the matches
 * that remain in the window by `aggregate` / `patterns`. Finished queue rows
 * older than the cutoff (and done rows whose match no longer exists) are
 * removed too, so the queue does not grow forever.
 */

const DEFAULT_BATCH_SIZE = 500;

export type PruneOptions = {
  /** Override CRAWL_RETENTION_HOURS for a manual run. */
  olderThanHours?: number;
  batchSize?: number;
  /** Run VACUUM (FULL, ANALYZE) on the raw tables to return disk space. */
  vacuum?: boolean;
};

export type PruneResult = {
  cutoff: string;
  hours: number;
  matches: number;
  participants: number;
  units: number;
  traits: number;
  augments: number;
  queueRows: number;
  batches: number;
  vacuumed: boolean;
  sizeBefore: string;
  sizeAfter: string;
  ms: number;
};

async function databaseSize(): Promise<string> {
  const sql = db();
  const rows = await sql<{ size: string }[]>`
    SELECT pg_size_pretty(pg_database_size(current_database())) AS size
  `;
  return rows[0]?.size ?? "unknown";
}

/** Delete one batch of finished queue rows older than the cutoff. */
async function deleteOldQueueRows(
  cutoff: Date,
  batchSize: number,
  where: "old" | "orphan-done",
): Promise<number> {
  const sql = db();
  const result =
    where === "old"
      ? await sql`
          WITH doomed AS (
            SELECT match_id
            FROM match_queue
            WHERE status IN ('done', 'failed', 'cancelled')
              AND COALESCE(fetched_at, enqueued_at) < ${cutoff}
            LIMIT ${batchSize}
          )
          DELETE FROM match_queue q
          USING doomed d
          WHERE q.match_id = d.match_id
        `
      : await sql`
          WITH doomed AS (
            SELECT q.match_id
            FROM match_queue q
            WHERE q.status = 'done'
              AND NOT EXISTS (SELECT 1 FROM matches m WHERE m.match_id = q.match_id)
            LIMIT ${batchSize}
          )
          DELETE FROM match_queue q
          USING doomed d
          WHERE q.match_id = d.match_id
        `;
  return result.count;
}

const VACUUM_TABLES = [
  "participant_augments",
  "participant_traits",
  "participant_units",
  "participants",
  "matches",
  "match_queue",
];

export async function pruneOldMatches(options: PruneOptions = {}): Promise<PruneResult> {
  const sql = db();
  const startedAt = Date.now();
  const hours = options.olderThanHours ?? config.retentionHours;
  const batchSize = Math.max(1, options.batchSize ?? DEFAULT_BATCH_SIZE);
  const cutoff = new Date(Date.now() - hours * 3_600_000);
  const sizeBefore = await databaseSize();

  const result: PruneResult = {
    cutoff: cutoff.toISOString(),
    hours,
    matches: 0,
    participants: 0,
    units: 0,
    traits: 0,
    augments: 0,
    queueRows: 0,
    batches: 0,
    vacuumed: false,
    sizeBefore,
    sizeAfter: sizeBefore,
    ms: 0,
  };

  for (;;) {
    const rows = await sql<{ match_id: string }[]>`
      SELECT match_id
      FROM matches
      WHERE fetched_at < ${cutoff}
      ORDER BY fetched_at ASC
      LIMIT ${batchSize}
    `;
    if (rows.length === 0) break;

    const ids = rows.map((row) => row.match_id);
    await sql.begin(async (tx) => {
      const augments = await tx`DELETE FROM participant_augments WHERE match_id = ANY(${ids}::text[])`;
      const traits = await tx`DELETE FROM participant_traits WHERE match_id = ANY(${ids}::text[])`;
      const units = await tx`DELETE FROM participant_units WHERE match_id = ANY(${ids}::text[])`;
      const participants = await tx`DELETE FROM participants WHERE match_id = ANY(${ids}::text[])`;
      const matches = await tx`DELETE FROM matches WHERE match_id = ANY(${ids}::text[])`;

      result.augments += augments.count;
      result.traits += traits.count;
      result.units += units.count;
      result.participants += participants.count;
      result.matches += matches.count;
    });
    result.batches += 1;

    log.info("pruned match batch", {
      batch: result.batches,
      matches: result.matches,
      remainingInBatch: rows.length,
    });
  }

  for (const where of ["old", "orphan-done"] as const) {
    for (;;) {
      const deleted = await deleteOldQueueRows(cutoff, batchSize, where);
      result.queueRows += deleted;
      if (deleted === 0) break;
    }
  }

  if (options.vacuum) {
    for (const table of VACUUM_TABLES) {
      await sql.unsafe(`VACUUM (FULL, ANALYZE) "${table}"`);
    }
    result.vacuumed = true;
  }

  result.sizeAfter = await databaseSize();
  result.ms = Date.now() - startedAt;

  log.info("retention prune complete", {
    hours,
    cutoff: result.cutoff,
    matches: result.matches,
    participants: result.participants,
    units: result.units,
    traits: result.traits,
    augments: result.augments,
    queueRows: result.queueRows,
    vacuumed: result.vacuumed,
    sizeBefore: result.sizeBefore,
    sizeAfter: result.sizeAfter,
    ms: result.ms,
  });

  return result;
}

export function formatPruneReport(result: PruneResult): string {
  return [
    "",
    `retention  ${result.hours}h  (cutoff ${result.cutoff})`,
    `  matches     ${result.matches.toLocaleString("en-GB")}`,
    `  participants ${result.participants.toLocaleString("en-GB")}`,
    `  units       ${result.units.toLocaleString("en-GB")}`,
    `  traits      ${result.traits.toLocaleString("en-GB")}`,
    `  augments    ${result.augments.toLocaleString("en-GB")}`,
    `  queue rows  ${result.queueRows.toLocaleString("en-GB")}`,
    `  batches     ${result.batches}`,
    `  vacuumed    ${result.vacuumed ? "yes" : "no"}`,
    `  database    ${result.sizeBefore} -> ${result.sizeAfter}`,
    `  time        ${(result.ms / 1000).toFixed(1)}s`,
    "",
  ].join("\n");
}
