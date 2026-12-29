import assert from "node:assert/strict";
import test from "node:test";
import { listComps } from "@/lib/data";
import type { StatsScope } from "@/lib/stats-source";
import { patchFromGameVersion } from "../worker/normalize";

test("meta uses the worker's 19.2 window even when only 19.1 has samples", async () => {
  const slug = "renegade-qiyana";
  const old = {
    patch: "19.1", region: "all", rankBucket: "master+", games: 100,
    avgPlace: 3, top4Rate: 0.7, winRate: 0.2, pickRate: 0.1, top4CiLow: 0.6,
    computedAt: "2026-12-10T00:00:00Z",
  } as const;
  const load = async ({ patch }: StatsScope) =>
    patch === old.patch ? new Map([[slug, old]]) : new Map<string, typeof old>();
  const current = await listComps({}, (scope) => {
    assert.equal(scope.patch, patchFromGameVersion("19.2.123.456"));
    assert.equal(scope.rank, "master+");
    return load(scope);
  });
  assert.ok(current.length > 0);
  assert.ok(current.every(c => c.statsSource === "crawl" && c.visibleStats === null));
  const archive = await listComps({ patch: old.patch }, load);
  assert.equal(archive.find(c => c.slug === slug)?.visibleStats, old);
  const offline = await listComps({}, async () => null);
  assert.ok(offline.every(c => c.statsSource === "snapshot" && c.visibleStats === null));
});
