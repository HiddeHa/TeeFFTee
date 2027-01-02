import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

/**
 * Freshness guards for the crawler, which runs against a live database and is
 * therefore not exercised by unit tests directly. Discovery adds more match ids
 * than a cycle can fetch (60 per cycle against ~1,500 new ids), so two defaults
 * decide whether the site gets current matches or a multi-day backlog:
 *
 *  - claims take the newest queued ids, not the oldest;
 *  - first-time discovery looks back 24 hours, not days.
 */

const workerFile = (name: string) =>
  readFileSync(path.join(process.cwd(), "worker", name), "utf8");

test("claimBatch takes the newest queued match ids first", () => {
  const source = workerFile("queue.ts");
  const claim = source.slice(source.indexOf("export async function claimBatch"));
  const orderBy = /ORDER BY\s+enqueued_at\s+(ASC|DESC)/i.exec(claim);
  assert.ok(orderBy, "claimBatch orders the queue by enqueued_at");
  assert.equal((orderBy[1] ?? "").toUpperCase(), "DESC");
});

test("claimBatch ignores pending rows older than the queue age limit", () => {
  const source = workerFile("queue.ts");
  const claim = source.slice(source.indexOf("export async function claimBatch"));
  assert.match(claim, /enqueued_at\s*>=\s*now\(\)\s*-\s*make_interval\(hours =>/);
  const config = workerFile("config.ts");
  assert.match(config, /queueMaxAgeHours:\s*Math\.max\(1,\s*intEnv\("CRAWL_QUEUE_MAX_AGE_HOURS",\s*48\)\)/);
});

test("the hosted crawler schedule is 6 cycles x 300 matches", () => {
  const compose = readFileSync(path.join(process.cwd(), "compose.crawl.neon.yml"), "utf8");
  assert.match(compose, /CRAWL_FETCH_LIMIT:\s*\$\{CRAWL_FETCH_LIMIT:-300\}/);
  assert.match(compose, /CRAWL_SCHEDULE_TIMES_UTC:\s*\$\{CRAWL_SCHEDULE_TIMES_UTC:-00:00,04:00,08:00,12:00,16:00,20:00\}/);
  const config = workerFile("config.ts");
  assert.match(config, /fetchLimitPerCycle:\s*intEnv\("CRAWL_FETCH_LIMIT",\s*300\)/);
});

test("first-time discovery looks back 24 hours by default", () => {
  const source = workerFile("config.ts");
  const match = /discoveryWindowHours:\s*intEnv\(\s*"CRAWL_DISCOVERY_WINDOW_HOURS"\s*,\s*(\d+)\s*\)/.exec(source);
  assert.ok(match, "discoveryWindowHours has an env default");
  assert.equal(Number(match[1] ?? NaN), 24);
});
