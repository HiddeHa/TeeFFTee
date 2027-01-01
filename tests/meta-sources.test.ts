import assert from "node:assert/strict";
import test from "node:test";
import { compTier, editorialTier, filterComps } from "@/components/comp-filters";
import { set19Comps } from "@/content/comps-set-19";
import { TIER_ORDER, type CompListItem } from "@/lib/data";
import { tierComps } from "@/lib/tiering";

const published = set19Comps.filter((comp) => comp.published);

function withStats(slug: string, index: number, playstyle = "Fast 8"): CompListItem {
  const base = published.find((comp) => comp.slug === slug) ?? published[0]!;
  return {
    ...base,
    slug,
    name: slug,
    playstyle,
    patch: "19.2",
    tier: "C",
    visibleStats: {
      patch: "19.2",
      region: "all",
      rankBucket: "master+",
      games: 30,
      avgPlace: 4 + index * 0.01,
      top4Rate: 0.5,
      winRate: 0.1,
      pickRate: 0.1,
      top4CiLow: 0.6 - index * 0.01,
      computedAt: "2027-01-01T00:00:00.000Z",
    },
  } as unknown as CompListItem;
}

test("filters and counts use the same displayed relative tier, not editorial tier", () => {
  const comps = Array.from({ length: 14 }, (_, index) => {
    const slug =
      index === 2 ? "renegade-qiyana" : index === 7 ? "gu-feng-fast-9" : `sample-comp-${index + 1}`;
    return withStats(slug, index, index % 2 === 0 ? "Fast 8" : "Reroll");
  });
  const tiers = tierComps(comps);
  assert.equal(compTier(comps[2]!, tiers), "A");
  assert.equal(compTier(comps[7]!, tiers), "B");
  assert.deepEqual([editorialTier(comps[2]!), editorialTier(comps[7]!)], ["S", "A"]);

  const all = filterComps(comps, {}, "board");
  assert.deepEqual(all.counts, { S: 2, A: 4, B: 8, C: 0 });
  for (const tier of TIER_ORDER) {
    const filtered = filterComps(comps, { tier }, "board");
    assert.equal(filtered.comps.length, all.counts[tier]);
    assert.ok(filtered.comps.every((comp) => compTier(comp, tiers) === tier));
  }

  // Style filters narrow both the chips and the sections to the same comps.
  const style = "Reroll";
  const styled = filterComps(comps, { style }, "board");
  for (const tier of TIER_ORDER) {
    const both = filterComps(comps, { tier, style }, "board");
    assert.equal(both.comps.length, styled.counts[tier]);
    assert.ok(both.comps.every((comp) => compTier(comp, tiers) === tier && comp.playstyle === style));
  }
  assert.deepEqual(filterComps(comps, { tier: "S", style: "Reroll" }, "board").comps.length, styled.counts.S);
});

test("no sample: every comp is low sample in C; editorial tier stays secondary", () => {
  const comps = published.map((comp) => ({ ...comp, visibleStats: null } as CompListItem));
  const result = filterComps(comps, {}, "board");
  assert.deepEqual(result.counts, { S: 0, A: 0, B: 0, C: 25 });
  for (const tier of ["S", "A", "B"] as const) {
    assert.deepEqual(filterComps(comps, { tier }, "board").comps, []);
  }
  assert.equal(filterComps(comps, { tier: "C" }, "board").comps.length, 25);
  const editorialCounts = TIER_ORDER.map(
    (tier) => comps.filter((comp) => editorialTier(comp) === tier).length,
  );
  assert.deepEqual(editorialCounts, [5, 13, 4, 3]);
});
