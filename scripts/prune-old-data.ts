/**
 * Delete crawled match data for a set the site no longer reads.
 *
 * Why this exists: 64.5 KB per match with indexes means a 1 GB Neon database
 * holds about 15,000 matches — roughly one set. Neon free storage is a hard
 * ceiling, and a new set's crawl fills it in days unless the previous set's raw
 * rows are removed.
 *
 * Derived tables are kept. `comp_stats` and `board_patterns` are tiny (under
 * 1 MB in total), and they are what the archive pages read; the raw rows are
 * what the space is in.
 *
 * QUEUE ROWS ARE CANCELLED FIRST. `match_queue` has no set column, so a pending
 * row cannot be joined to a set: it has no match yet. Rows discovered before the
 * next set launched were found on the old ladder, and `claimBatch` only takes
 * `pending` rows or stale `fetching` claims — so those rows are set to
 * `cancelled` with `--apply`, and the crawler never fetches them. The cutoff is
 * the current set's launch date; override it with `--queue-before`.
 *
 * Stop the crawler before `--apply`. A fetch already in flight can still write
 * one match, because cancelling its queue row does not cancel the HTTP request.
 *
 * SAFE BY DEFAULT. Without `--apply` it only reports what it would delete and
 * cancel. A set that the site still points at is refused, so the current set
 * cannot be pruned by accident.
 *
 *   npm run db:prune -- --set 18             # dry run: counts and sizes
 *   npm run db:prune -- --set 18 --apply     # cancel queue rows, delete, report
 *   npm run db:prune -- --set 18 --apply --vacuum
 *   npm run db:prune -- --set 18 --queue-before 2026-12-02
 *
 * `--vacuum` runs `VACUUM (FULL, ANALYZE)` on the five affected tables. It
 * rewrites each table and needs free space to do it, so on a database that is
 * already full, run `--apply` first without it, then `--vacuum` in a second
 * pass once the rows are gone. It also locks each table while it rewrites it.
 *
 * AT THE PROJECT SIZE LIMIT `--apply` cannot run: every DELETE writes a
 * write-ahead log record, and Neon counts that against the same 1 GB as the
 * rows. The error is "could not extend file because project size limit ... has
 * been exceeded", and nothing is deleted. Empty the raw tables instead, which
 * needs almost no log space:
 *
 *   truncate table matches cascade;                 -- cascades to participants
 *   truncate table participant_augments, participant_traits, participant_units;
 *
 * That removes every set's raw rows, including the current set's. The catalogue,
 * players, comp_stats and board_patterns are kept.
 */
import postgres from "postgres";

import "../worker/load-env";

import { site } from "../src/content/site";
import { set19 } from "../src/content/set-19";

type Args = {
  set: number | null;
  apply: boolean;
  vacuum: boolean;
  /** Queue rows enqueued before this instant belong to the old ladder. */
  queueBefore: Date | null;
};

function parseArgs(argv: string[]): Args {
  const args: Args = { set: null, apply: false, vacuum: false, queueBefore: null };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === undefined) continue;
    if (arg === "--apply") args.apply = true;
    else if (arg === "--vacuum") args.vacuum = true;
    else if (arg === "--queue-before") {
      args.queueBefore = new Date(argv[index + 1] ?? NaN);
      index += 1;
    } else if (arg.startsWith("--queue-before=")) {
      args.queueBefore = new Date(arg.slice("--queue-before=".length));
    } else if (arg === "--set") {
      args.set = Number(argv[index + 1] ?? NaN);
      index += 1;
    } else if (arg.startsWith("--set=")) args.set = Number(arg.slice("--set=".length));
    else throw new Error(`Unknown argument: ${arg}`);
  }

  return args;
}

function chunks<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    out.push(items.slice(index, index + size));
  }
  return out;
}

function pretty(bytes: string | number | null | undefined): string {
  const value = Number(bytes ?? 0);
  if (value >= 1024 ** 3) return `${(value / 1024 ** 3).toFixed(2)} GB`;
  if (value >= 1024 ** 2) return `${(value / 1024 ** 2).toFixed(1)} MB`;
  if (value >= 1024) return `${(value / 1024).toFixed(1)} KB`;
  return `${value} B`;
}

const TABLES = [
  "participant_augments",
  "participant_traits",
  "participant_units",
  "participants",
  "matches",
];

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.set === null || !Number.isInteger(args.set)) {
    throw new Error("Pass the set to prune, for example: --set 18");
  }
  if (args.set >= site.setNumber) {
    throw new Error(
      `Set ${args.set} is the set this site reads (site.setNumber is ${site.setNumber}). ` +
        "Refusing to prune the current set. Point the site at the new set first.",
    );
  }
  const cutoff = args.queueBefore ?? new Date(set19.launchDate);
  if (Number.isNaN(cutoff.getTime())) {
    throw new Error(
      `The queue cutoff ("${args.queueBefore ? args.queueBefore.toString() : set19.launchDate}") ` +
        "cannot be read. Pass --queue-before with a date such as 2026-12-02.",
    );
  }

  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set.");

  const sql = postgres(url, { max: 1, prepare: false });

  try {
    const sizeBefore = await sql<{ bytes: string }[]>`
      select pg_database_size(current_database())::text as bytes`;

    const matches = await sql<{ match_id: string }[]>`
      select match_id from matches where set_number = ${args.set}`;

    const counts = await sql<
      { matches: number; participants: number; units: number; traits: number; augments: number }[]
    >`
      select
        (select count(*) from matches where set_number = ${args.set})::int as matches,
        (select count(*) from participants p
           join matches m on m.match_id = p.match_id
          where m.set_number = ${args.set})::int as participants,
        (select count(*) from participant_units u
           join matches m on m.match_id = u.match_id
          where m.set_number = ${args.set})::int as units,
        (select count(*) from participant_traits t
           join matches m on m.match_id = t.match_id
          where m.set_number = ${args.set})::int as traits,
        (select count(*) from participant_augments a
           join matches m on m.match_id = a.match_id
          where m.set_number = ${args.set})::int as augments`;

    const row = counts[0] ?? { matches: 0, participants: 0, units: 0, traits: 0, augments: 0 };

    console.log(`database now      ${pretty(sizeBefore[0]?.bytes)}`);
    console.log(`set ${args.set} rows :`);
    console.log(`  matches         ${row.matches.toLocaleString("en-GB")}`);
    console.log(`  participants    ${row.participants.toLocaleString("en-GB")}`);
    console.log(`  participant_units   ${row.units.toLocaleString("en-GB")}`);
    console.log(`  participant_traits  ${row.traits.toLocaleString("en-GB")}`);
    console.log(`  participant_augments ${row.augments.toLocaleString("en-GB")}`);

    const queueRows = await sql<{ status: string; n: number }[]>`
      select status, count(*)::int as n
        from match_queue
       where enqueued_at < ${cutoff}
       group by status`;
    const queueBy = new Map(queueRows.map((entry) => [entry.status, entry.n]));
    const pending = queueBy.get("pending") ?? 0;
    const fetching = queueBy.get("fetching") ?? 0;
    const terminal = (queueBy.get("failed") ?? 0) + (queueBy.get("cancelled") ?? 0);

    const cutoffLabel = args.queueBefore ? cutoff.toISOString().slice(0, 10) : set19.launchDate;
    console.log(`\nqueue rows enqueued before ${cutoffLabel}:`);
    console.log(`  pending          ${pending.toLocaleString("en-GB")}  the crawler would fetch these`);
    console.log(`  fetching         ${fetching.toLocaleString("en-GB")}  claims, retried after the timeout`);
    console.log(`  failed/cancelled ${terminal.toLocaleString("en-GB")}  already terminal`);

    console.log(
      "\nKept: players, comp_stats, comp_augment_stats, board_studies, board_patterns and the catalogue.",
    );

    if (!args.apply) {
      console.log(
        `\nDry run. Nothing was deleted and no queue row was changed. ` +
          `--apply would cancel ${(pending + fetching).toLocaleString("en-GB")} queue rows ` +
          `and delete ${row.matches.toLocaleString("en-GB")} matches.`,
      );
      return;
    }

    if (pending + fetching > 0) {
      const cancelled = await sql`
        update match_queue
           set status = 'cancelled',
               claimed_at = null,
               last_error = ${`pruned: set ${args.set} data removed`}
         where enqueued_at < ${cutoff}
           and status in ('pending', 'fetching')`;
      console.log(
        `\ncancelled ${cancelled.count.toLocaleString("en-GB")} queue rows; ` +
          "the crawler only claims 'pending', so it will not fetch them.",
      );
    }

    if (row.matches > 0) {
      console.log(`\nDeleting ${row.matches.toLocaleString("en-GB")} matches in batches...`);
      for (const batch of chunks(
        matches.map((entry) => entry.match_id),
        1000,
      )) {
        await sql.begin(async (tx) => {
          // No foreign keys on the raw child tables, so each one is deleted by
          // hand; participants has an ON DELETE CASCADE but is explicit anyway.
          await tx`delete from participant_augments where match_id in ${tx(batch)}`;
          await tx`delete from participant_traits where match_id in ${tx(batch)}`;
          await tx`delete from participant_units where match_id in ${tx(batch)}`;
          await tx`delete from participants where match_id in ${tx(batch)}`;
          await tx`delete from matches where match_id in ${tx(batch)}`;
        });
      }
    }

    const queue = await sql`
      delete from match_queue q
       where q.status = 'done'
         and not exists (select 1 from matches m where m.match_id = q.match_id)`;
    console.log(`removed ${queue.count.toLocaleString("en-GB")} finished queue rows with no match.`);

    if (args.vacuum) {
      for (const table of TABLES) {
        console.log(`vacuuming ${table}...`);
        await sql.unsafe(`vacuum (full, analyze) ${table}`);
      }
    }

    const sizeAfter = await sql<{ bytes: string }[]>`
      select pg_database_size(current_database())::text as bytes`;
    console.log(`\ndatabase before   ${pretty(sizeBefore[0]?.bytes)}`);
    console.log(`database after    ${pretty(sizeAfter[0]?.bytes)}`);
    if (!args.vacuum) {
      console.log("Run again with --vacuum to give the freed space back to the database.");
    }
  } finally {
    await sql.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
