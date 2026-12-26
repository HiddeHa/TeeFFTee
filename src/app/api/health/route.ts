import { sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

import type { RankBucket } from "@/content/types";
import { getDb, useHttpDriver } from "@/db/client";
import { rowsOf } from "@/lib/db-rows";
import { comparePatch } from "@/lib/stats-source";

/**
 * GET /api/health — the deployment smoke signal.
 *
 * Answers the only two questions that have actually broken this site:
 *   1. Can the running Worker reach Postgres? (a rotated password, a paused Neon
 *      branch or a bad secret all look identical from the outside: pages quietly
 *      fall back to the curated snapshot.)
 *   2. Does the database hold a sample? A reachable but empty corpus renders
 *      "collecting data" everywhere, which is a failure before a set launches.
 *   3. How old is the evidence? A stopped crawler and a stable meta look identical
 *      from every page, so the crawl and aggregate ages travel with the payload.
 *
 * Why 503 for "empty" as well as "down": an uptime monitor only understands
 * status codes. Serving 200 while every comp says "collecting data" is exactly
 * the silent state this endpoint exists to make loud.
 *
 * Deliberately no credentials, headers or connection details in the body: the
 * payload is public, so errors are sanitised and only the Postgres error code is
 * passed through (e.g. 28P01 = bad password, which is diagnostic without being
 * sensitive).
 */

export const dynamic = "force-dynamic";

type HealthPayload = {
  status: "ok" | "empty" | "stale" | "down";
  checkedAt: string;
  database: {
    configured: boolean;
    reachable: boolean;
    /** Which transport the runtime selected: HTTP on Workers, TCP on Node. */
    driver: "http" | "tcp";
    latencyMs: number | null;
    error: { message: string; code?: string } | null;
  };
  corpus: {
    matches: number;
    boards: number;
    publishedComps: number;
    statRows: number;
    /**
     * Games assigned to a published comp — a board count, not a sum of metrics.
     * Counted once, in `classifiedScope`; never added across rank buckets.
     */
    classifiedGames: number;
    /** The single scope `classifiedGames` was counted in. Null when no rows. */
    classifiedScope: { patch: string; rankBucket: string } | null;
    latestPatch: string | null;
    /** When the crawler last stored a match. Null before the first fetch. */
    lastCrawlAt: string | null;
    crawlAgeMinutes: number | null;
    /** Matches whose game time falls inside the crawl window — the sample, not the archive. */
    matchesInWindow: number;
    windowHours: number;
    statsComputedAt: string | null;
    statsAgeMinutes: number | null;
  } | null;
  /**
   * Present only when the caller passed `?maxAgeMinutes=`. Null is the classic
   * contract: reachable and holding a sample, whatever its age.
   */
  strictness: { maxAgeMinutes: number; exceeded: ("crawl" | "stats")[] } | null;
};

const NO_STORE = { "cache-control": "no-store" } as const;

/** Strip anything that could carry a credential into a public response. */
function sanitize(message: string): string {
  return message
    .replace(/postgres(?:ql)?:\/\/[^\s"']+/gi, "postgres://[redacted]")
    .replace(/npg_[A-Za-z0-9]+/g, "npg_[redacted]")
    .slice(0, 200);
}

/**
 * Drizzle wraps driver failures in its own "Failed query: …" error, with the real
 * cause (ECONNREFUSED, 28P01, ENOTFOUND) one or two levels down. Walk the chain so
 * a monitor is told *why* the connection failed, not just that a query failed.
 */
function describeError(error: unknown): { message: string; code?: string } {
  let message = "";
  let code: string | undefined;
  let current: unknown = error;

  for (let depth = 0; current instanceof Error && depth < 5; depth += 1) {
    // Keep the deepest message: the root cause is the useful one.
    if (current.message) message = current.message;
    const currentCode = (current as Error & { code?: string }).code;
    if (currentCode && !code) code = currentCode;
    current = (current as Error & { cause?: unknown }).cause;
  }

  if (!message) message = String(error);
  const sanitized = sanitize(message);
  return code ? { message: sanitized, code } : { message: sanitized };
}

/**
 * `comp_stats` holds one row per (patch, region, rank bucket), and the same board
 * is counted once in **every** bucket. Summing all rows therefore reports each
 * board twice (once for `master+`, once for `all`) — which is how this endpoint
 * used to claim 7,252 classified games from a 4,553-board corpus.
 *
 * A board count has to be summed inside one bucket, in one patch, across regions
 * — exactly the scope the tier list renders. These are the buckets in preference
 * order, mirroring `DEFAULT_RANK` in src/lib/data.ts.
 */
const RANK_PREFERENCE: RankBucket[] = ["master+", "diamond+", "all"];

/**
 * The crawl window, mirroring `CRAWL_DISCOVERY_WINDOW_HOURS` (worker/config.ts).
 * `matchesInWindow` is the sample a fresh crawl would be looking at: a corpus can
 * be large and entirely stale, so the archive size alone hides a stopped crawler.
 */
const CRAWL_WINDOW_HOURS = 72;

type ScopeRow = { patch: string; rankBucket: string; games: number };

/**
 * The scope the tier list shows: newest patch with stats, one rank bucket.
 * Falls back to any bucket present if the preferred ones are absent, so a
 * database crawled only at `all` still reports a number instead of zero.
 */
function tierListScope(rows: ScopeRow[]): (ScopeRow & { rankBucket: RankBucket }) | null {
  const first = rows[0];
  if (!first) return null;

  const newestPatch = rows.reduce(
    (latest, row) => (comparePatch(row.patch, latest) > 0 ? row.patch : latest),
    first.patch,
  );

  const inPatch = rows.filter((row) => row.patch === newestPatch);
  // Prefer a bucket that actually has games; an empty preferred bucket is a
  // fact about the crawl, not a reason to report zero.
  const populated = inPatch.filter((row) => row.games > 0);
  const pool = populated.length > 0 ? populated : inPatch;

  for (const bucket of RANK_PREFERENCE) {
    const match = pool.find((row) => row.rankBucket === bucket);
    if (match) return { ...match, rankBucket: bucket };
  }

  const fallback = pool[0];
  if (!fallback) return null;
  return { ...fallback, rankBucket: fallback.rankBucket as RankBucket };
}

/**
 * `?maxAgeMinutes=` — the freshness a monitor demands, in minutes. Anything that
 * is not a non-negative integer is ignored rather than guessed at: a typo must
 * not silently weaken the alert into "always fresh".
 */
function parseMaxAge(raw: string | null): number | null {
  if (!raw) return null;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

/**
 * Which half of the corpus is too old. Both are reported, because "the crawler
 * stopped" and "the crawler is fine but the aggregate timer is not" are different
 * failures with the same visible symptom: a meta read describing last week.
 */
function staleEvidence(
  corpus: NonNullable<HealthPayload["corpus"]>,
  maxAgeMinutes: number,
): ("crawl" | "stats")[] {
  const exceeded: ("crawl" | "stats")[] = [];
  if (corpus.crawlAgeMinutes === null || corpus.crawlAgeMinutes > maxAgeMinutes) {
    exceeded.push("crawl");
  }
  if (corpus.statsAgeMinutes === null || corpus.statsAgeMinutes > maxAgeMinutes) {
    exceeded.push("stats");
  }
  return exceeded;
}

/** `max(computed_at)` arrives as Date or string depending on the driver. */
function toIso(value: unknown): string | null {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
  }
  return null;
}

export async function GET(request: NextRequest) {
  const checkedAt = new Date().toISOString();
  const maxAgeMinutes = parseMaxAge(request.nextUrl.searchParams.get("maxAgeMinutes"));
  const configured = Boolean(process.env.DATABASE_URL);
  const driver: "http" | "tcp" = useHttpDriver() ? "http" : "tcp";

  if (!configured) {
    const payload: HealthPayload = {
      status: "down",
      checkedAt,
      database: {
        configured: false,
        reachable: false,
        driver,
        latencyMs: null,
        error: { message: "DATABASE_URL is not set" },
      },
      corpus: null,
      strictness: null,
    };
    return NextResponse.json(payload, { status: 503, headers: NO_STORE });
  }

  const startedAt = performance.now();

  try {
    const db = getDb();

    // One round trip and one connection: the counts are independent, so asking
    // for them separately multiplied the Worker's outbound connections and made
    // this endpoint slow (and occasionally unavailable) under load. The scopes
    // are grouped, not summed across buckets: the choice of bucket happens in
    // `tierListScope`, where the scope can also be reported.
    const result = await db.execute(sql`
      WITH scope AS (
        SELECT
          patch,
          rank_bucket,
          coalesce(sum(games), 0)::int AS games
        FROM comp_stats
        GROUP BY patch, rank_bucket
        ORDER BY patch, rank_bucket
      )
      SELECT
        (SELECT count(*)::int FROM matches) AS "matches",
        (SELECT max(fetched_at) FROM matches) AS "crawledAt",
        (SELECT count(*)::int FROM matches
          WHERE game_datetime >= now() - make_interval(hours => ${CRAWL_WINDOW_HOURS})) AS "matchesInWindow",
        (SELECT count(*)::int FROM participants) AS "boards",
        (SELECT count(*)::int FROM comps WHERE published = true) AS "publishedComps",
        (SELECT count(*)::int FROM comp_stats) AS "statRows",
        (SELECT max(computed_at) FROM comp_stats) AS "statsComputedAt",
        (SELECT patch FROM patches ORDER BY set_number DESC, patch DESC LIMIT 1) AS "latestPatchRow",
        (SELECT json_agg(json_build_object('patch', patch, 'rankBucket', rank_bucket, 'games', games))::text
          FROM scope) AS "scopesText"
    `);

    type HealthRow = {
      matches: number;
      crawledAt: unknown;
      matchesInWindow: number;
      boards: number;
      publishedComps: number;
      statRows: number;
      statsComputedAt: unknown;
      latestPatchRow: string | null;
      scopesText: string | null;
    };
    const row = rowsOf<HealthRow>(result)[0];
    let scopeRows: ScopeRow[] = [];
    if (row?.scopesText) {
      try {
        scopeRows = JSON.parse(row.scopesText) as ScopeRow[];
      } catch {
        scopeRows = [];
      }
    }

    const latencyMs = Math.round(performance.now() - startedAt);
    const computedAt = toIso(row?.statsComputedAt ?? null);
    const lastCrawlAt = toIso(row?.crawledAt ?? null);
    const scope = tierListScope(scopeRows);

    const corpus: NonNullable<HealthPayload["corpus"]> = {
      matches: row?.matches ?? 0,
      boards: row?.boards ?? 0,
      publishedComps: row?.publishedComps ?? 0,
      statRows: row?.statRows ?? 0,
      classifiedGames: scope?.games ?? 0,
      classifiedScope: scope ? { patch: scope.patch, rankBucket: scope.rankBucket } : null,
      // The patch the numbers belong to is the patch they were counted in. A
      // catalogue row is only a fallback: `patches` is filled by the asset
      // loader, which may lag or be empty.
      latestPatch: scope?.patch ?? row?.latestPatchRow ?? null,
      lastCrawlAt,
      crawlAgeMinutes: lastCrawlAt
        ? Math.max(0, Math.round((Date.now() - new Date(lastCrawlAt).getTime()) / 60_000))
        : null,
      matchesInWindow: row?.matchesInWindow ?? 0,
      windowHours: CRAWL_WINDOW_HOURS,
      statsComputedAt: computedAt,
      statsAgeMinutes: computedAt
        ? Math.max(0, Math.round((Date.now() - new Date(computedAt).getTime()) / 60_000))
        : null,
    };

    // Reachable but no sample is its own failure mode: every comp would render
    // "collecting data", so it must not report 200.
    //
    // A freshness gate is opt-in because the two callers want different answers.
    // A deployment smoke test asks "is this Worker wired to a live database?",
    // which stays true while the crawler is stopped. A monitor asks "would a
    // reader see today's numbers?", and a 27-hour-old corpus fails that while
    // returning 200. `?maxAgeMinutes=` is how the monitor gets the second one
    // without changing what the smoke test means.
    const exceeded = maxAgeMinutes === null ? [] : staleEvidence(corpus, maxAgeMinutes);
    const status: HealthPayload["status"] =
      corpus.classifiedGames === 0 ? "empty" : exceeded.length > 0 ? "stale" : "ok";
    const payload: HealthPayload = {
      status,
      checkedAt,
      database: { configured: true, reachable: true, driver, latencyMs, error: null },
      corpus,
      strictness:
        maxAgeMinutes === null ? null : { maxAgeMinutes, exceeded },
    };

    return NextResponse.json(payload, { status: status === "ok" ? 200 : 503, headers: NO_STORE });
  } catch (error) {
    const payload: HealthPayload = {
      status: "down",
      checkedAt,
      database: {
        configured: true,
        reachable: false,
        driver,
        latencyMs: Math.round(performance.now() - startedAt),
        error: describeError(error),
      },
      corpus: null,
      strictness: null,
    };
    return NextResponse.json(payload, { status: 503, headers: NO_STORE });
  }
}
