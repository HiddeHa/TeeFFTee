import assert from "node:assert/strict";
import test from "node:test";

import {
  DATA_STALE_MINUTES,
  UNCLASSIFIED_WARN_SHARE,
  aggregationAgeMinutes,
  degradedDataReasons,
  isStaleAge,
  unclassifiedShare,
  type DataHealth,
} from "../src/lib/data-health";

test("the unclassified share is the remainder after classified boards", () => {
  assert.equal(unclassifiedShare(120, 90), 0.25);
  assert.equal(unclassifiedShare(500, 500), 0);
  assert.equal(unclassifiedShare(0, 0), 0);
});

test("aggregation age is whole minutes since the timestamp", () => {
  const now = new Date("2026-11-16T12:30:00Z");

  assert.equal(aggregationAgeMinutes("2026-11-16T10:00:00Z", now), 150);
  assert.equal(aggregationAgeMinutes("2026-11-16T12:30:00Z", now), 0);
  assert.equal(aggregationAgeMinutes(null, now), null);
  assert.equal(aggregationAgeMinutes("not a date", now), null);
});

test("a snapshot is stale only past the aggregation interval", () => {
  assert.equal(DATA_STALE_MINUTES, 120);
  assert.equal(isStaleAge(30), false);
  assert.equal(isStaleAge(120), false);
  assert.equal(isStaleAge(121), true);
  assert.equal(isStaleAge(null), false);
});

test("degraded reasons are driven by aggregate age and unclassified rate", () => {
  const now = new Date("2027-01-02T12:00:00Z");
  const base: DataHealth = {
    setNumber: 19,
    patch: "19.2",
    matches: 60,
    matchesInWindow: 60,
    boards: 500,
    aggregation: { at: "2027-01-02T11:30:00Z", boards: 500, classified: 480, share: 0.04 },
  };
  assert.equal(UNCLASSIFIED_WARN_SHARE, 0.15);
  assert.deepEqual(degradedDataReasons(base, now), []);

  const old = { ...base, aggregation: { ...base.aggregation!, at: "2027-01-02T09:00:00Z" } };
  assert.deepEqual(degradedDataReasons(old, now), ["stats are 180m old (limit 120m)"]);

  const messy = { ...base, aggregation: { ...base.aggregation!, classified: 400, share: 0.2 } };
  assert.deepEqual(degradedDataReasons(messy, now), ["20% of boards are unclassified"]);

  assert.deepEqual(degradedDataReasons(null, now), ["data health unavailable"]);
  assert.deepEqual(degradedDataReasons({ ...base, aggregation: null }, now), ["no aggregate yet"]);
});
