import assert from "node:assert/strict";
import test from "node:test";

import type { CompStats, Tier } from "../src/content/types";
import { sortByTierThenConfidence, TIER_ORDER, type CompListItem } from "../src/lib/data";
import { sortByDisplayedTier, type TierInfo } from "../src/lib/tiering";

/**
 * The tier list's ordering. Editorially it is tier first, then the Wilson lower
 * bound — never the raw top-4 rate — then name. A change to any of those shifts
 * every list page at once, so the order is asserted with a deliberately
 * contradictory sample: the higher raw rate loses to the higher confidence.
 */

function item(name: string, tier: Tier, top4CiLow: number | null): CompListItem {
  const visibleStats =
    top4CiLow === null ? null : ({ top4CiLow } as CompStats);
  return { name, tier, visibleStats } as unknown as CompListItem;
}

const names = (items: CompListItem[]) => items.map((entry) => entry.name);

test("the editorial tier order is fixed", () => {
  assert.deepEqual(TIER_ORDER, ["S", "A", "B", "C"]);
});

test("tier beats confidence", () => {
  const sorted = [
    item("A-best", "A", 0.9),
    item("S-worst", "S", 0.01),
  ].sort(sortByTierThenConfidence);

  assert.deepEqual(names(sorted), ["S-worst", "A-best"]);
});

test("inside a tier, the Wilson bound decides", () => {
  const sorted = [
    item("lower", "A", 0.31),
    item("higher", "A", 0.52),
  ].sort(sortByTierThenConfidence);

  assert.deepEqual(names(sorted), ["higher", "lower"]);
});

test("a comp with no sample sorts behind a measured one in its tier", () => {
  const sorted = [
    item("unmeasured", "B", null),
    item("measured", "B", 0.2),
  ].sort(sortByTierThenConfidence);

  assert.deepEqual(names(sorted), ["measured", "unmeasured"]);
});

test("equal confidence breaks on name, so the order is stable", () => {
  const sorted = [
    item("Zeta", "C", 0.2),
    item("Alpha", "C", 0.2),
  ].sort(sortByTierThenConfidence);

  assert.deepEqual(names(sorted), ["Alpha", "Zeta"]);
});

test("displayed tier ordering puts bands first, then confidence inside a band", () => {
  const comps = [
    { slug: "a1", name: "A-one", tier: "C", visibleStats: { top4CiLow: 0.45, avgPlace: 4.1 } },
    { slug: "s2", name: "S-two", tier: "C", visibleStats: { top4CiLow: 0.48, avgPlace: 4.0 } },
    { slug: "s1", name: "S-one", tier: "C", visibleStats: { top4CiLow: 0.49, avgPlace: 4.2 } },
    { slug: "low", name: "Low", tier: "S", visibleStats: null },
  ] as unknown as CompListItem[];
  const tiers = new Map<string, TierInfo>([
    ["s1", { tier: "S", status: "ranked", score: 0.49, games: 30, rank: 1 }],
    ["s2", { tier: "S", status: "ranked", score: 0.48, games: 30, rank: 2 }],
    ["a1", { tier: "A", status: "ranked", score: 0.45, games: 30, rank: 3 }],
    ["low", { tier: "C", status: "low-sample", score: null, games: 0, rank: null }],
  ]);
  assert.deepEqual(names(sortByDisplayedTier(comps, tiers)), ["S-one", "S-two", "A-one", "Low"]);
});
