// First import on purpose: it populates process.env before ./config reads it.
import "./load-env";

import { aggregate, bootstrapNewPatches } from "./aggregate";
import { config, KEY_LIMITS, requireApiKey } from "./config";
import { closeDb } from "./db";
import { discoverMatches } from "./discover";
import { fetchMatches } from "./fetch";
import { RateLimiter } from "./limiter";
import { createLogger } from "./log";
import { refreshPatterns } from "./patterns";
import { queueStats } from "./queue";
import { pruneOldMatches } from "./retention";
import { RiotClient } from "./riot";
import { seedLadders } from "./seed";
import { syncComps } from "./sync-comps";

/**
 * Scheduled crawler: fixed cycle times per day instead of a continuous loop.
 *
 * Hosted Postgres (Prisma) has a monthly operation budget, so the crawler runs
 * at a few fixed UTC times a day (default 00:00, 04:00, 08:00, 12:00, 16:00,
 * 20:00 — six cycles, about 42 a week, up to 1,800 matches a day at 300 per cycle).
 * Each cycle is the same work the `run` loop did:
 * discover, fetch, bootstrap, prune, aggregate and refresh patterns. The ladder
 * tables are seeded once a day (first cycle, and whenever the UTC date changes).
 *
 * Set CRAWL_SCHEDULE_TIMES_UTC to override the slots, e.g. "01:30,13:30".
 * A restarted container waits for the next slot; it does not run an extra cycle.
 */

const log = createLogger("schedule");

const DEFAULT_TIMES = "00:00,04:00,08:00,12:00,16:00,20:00";

/** "00:00, 05:00" -> sorted minutes after UTC midnight. */
export function parseScheduleTimes(raw: string | undefined): number[] {
  const source = raw && raw.trim().length > 0 ? raw : DEFAULT_TIMES;
  const minutes = source
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const match = /^(\d{1,2}):(\d{2})$/.exec(part);
      if (!match) return null;
      const hour = Number(match[1]);
      const minute = Number(match[2]);
      if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
      return hour * 60 + minute;
    })
    .filter((value): value is number => value !== null);
  const unique = [...new Set(minutes)].sort((a, b) => a - b);
  return unique.length > 0 ? unique : parseScheduleTimes(DEFAULT_TIMES);
}

/** First scheduled UTC time strictly after `now`. */
export function nextUtcSlot(now: Date, slots: number[]): Date {
  const base = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  for (const minutes of slots) {
    const candidate = new Date(base + minutes * 60_000);
    if (candidate.getTime() > now.getTime()) return candidate;
  }
  return new Date(base + 24 * 60 * 60_000 + (slots[0] ?? 0) * 60_000);
}

function wait(ms: number, shouldStop: () => boolean): Promise<void> {
  return new Promise((resolve) => {
    const until = Date.now() + ms;
    const timer = setInterval(() => {
      if (shouldStop() || Date.now() >= until) {
        clearInterval(timer);
        resolve();
      }
    }, 5_000);
  });
}

async function main(): Promise<void> {
  const regions = [...config.regions];
  const slots = parseScheduleTimes(process.env.CRAWL_SCHEDULE_TIMES_UTC);
  const client = new RiotClient(
    new RateLimiter(KEY_LIMITS[config.keyType], config.budgetPercent),
  );
  requireApiKey();

  let stopping = false;
  const requestStop = (signal: string) => {
    if (stopping) return;
    stopping = true;
    log.info(`received ${signal} — stopping after the current step`);
  };
  process.once("SIGINT", () => requestStop("SIGINT"));
  process.once("SIGTERM", () => requestStop("SIGTERM"));
  client.setStopCheck(() => stopping);

  log.info("scheduled crawler starting", {
    timesUtc: slots.map((m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`),
    cyclesPerDay: slots.length,
    regions,
    fetchLimit: config.fetchLimitPerCycle,
  });

  try {
    const synced = await syncComps();
    log.info("comps synced from content", { synced: synced.synced });
  } catch (error) {
    log.warn("could not sync comps, continuing with what is in the database", {
      error: error instanceof Error ? error.message : String(error),
    });
  }

  let yielded = 0;
  let lastSeedDay: string | null = null;

  while (!stopping) {
    const slot = nextUtcSlot(new Date(), slots);
    const waitSeconds = Math.max(0, Math.round((slot.getTime() - Date.now()) / 1000));
    log.info("next cycle scheduled", {
      at: slot.toISOString(),
      inMinutes: Math.round(waitSeconds / 60),
    });
    await wait(slot.getTime() - Date.now(), () => stopping);
    if (stopping) break;

    yielded += 1;
    const day = slot.toISOString().slice(0, 10);
    const cycleStartedAt = Date.now();
    // "cycle starting" is the wording the AgentOffice crawl feed parses; keep it
    // exact and add the counts so both the raw log and the office feed show real
    // cycles.
    log.info("cycle starting", {
      cycle: yielded,
      slot: slot.toISOString(),
      fetchLimit: config.fetchLimitPerCycle,
      discoveryPlayers: config.playersPerDiscoveryRun,
    });

    try {
      if (lastSeedDay !== day) {
        const seeded = await seedLadders(client, regions);
        lastSeedDay = day;
        log.info("ladders seeded", {
          ladders: seeded.length,
          players: seeded.reduce((sum, entry) => sum + entry.usable, 0),
        });
      }

      const discovered = await discoverMatches(client, regions, config.playersPerDiscoveryRun, {
        shouldStop: () => stopping,
      });
      log.info("discovery complete", discovered);
      if (stopping) break;

      const fetched = await fetchMatches(client, {
        limit: config.fetchLimitPerCycle,
        concurrency: config.concurrency,
        shouldStop: () => stopping,
      });
      log.info("fetch complete", fetched);
      if (stopping) break;

      const boot = await bootstrapNewPatches();
      if (boot.bootstrapped.length > 0) {
        log.info("bootstrap seeded new patch windows", {
          scopes: boot.bootstrapped,
          rows: boot.rowsWritten,
        });
      }

      const pruned = await pruneOldMatches();
      if (pruned.matches > 0 || pruned.queueRows > 0) {
        log.info("retention pruned", {
          matches: pruned.matches,
          queueRows: pruned.queueRows,
          sizeBefore: pruned.sizeBefore,
          sizeAfter: pruned.sizeAfter,
        });
      }

      const refreshed = await aggregate();
      log.info("aggregation refreshed", {
        scopes: refreshed.scopes.length,
        rows: refreshed.rowsWritten,
      });

      const mined = await refreshPatterns();
      log.info("patterns refreshed", {
        sets: mined.sets.length,
        rows: mined.rowsWritten,
      });
      const after = await queueStats();
      log.info("cycle done", {
        cycle: yielded,
        durationSeconds: Math.round((Date.now() - cycleStartedAt) / 1000),
        discoveredPlayers: discovered.players,
        discoveredIds: discovered.idsEnqueued,
        fetched: fetched.processed,
        inserted: fetched.inserted,
        duplicates: fetched.duplicates,
        notFound: fetched.notFound,
        failed: fetched.failed,
        prunedMatches: pruned.matches,
        aggScopes: refreshed.scopes.length,
        aggRows: refreshed.rowsWritten,
        patternRows: mined.rowsWritten,
        pendingAfter: after.pending,
        fetchingAfter: after.fetching,
      });
    } catch (error) {
      log.error("cycle failed", {
        cycle: yielded,
        durationSeconds: Math.round((Date.now() - cycleStartedAt) / 1000),
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  await closeDb();
  log.info("scheduled crawler stopped", { cycles: yielded });
  process.exit(0);
}

import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((error) => {
    log.error("fatal", { error: error instanceof Error ? error.message : String(error) });
    process.exitCode = 1;
  }).finally(async () => {
    await closeDb();
  });
}
