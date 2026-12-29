import assert from "node:assert/strict";
import test from "node:test";
import { compTier, editorialTier, filterComps } from "@/components/comp-filters";
import { set19Comps } from "@/content/comps-set-19";
import { TIER_ORDER, type CompListItem } from "@/lib/data";

const published = set19Comps.filter((comp) => comp.published);

test("editorial tiers remain filterable without overriding small samples", () => {
  const comps = ["renegade-qiyana", "gu-feng-fast-9"].map((slug, i) => ({
    ...published.find((comp) => comp.slug === slug),
    visibleStats: { games: 100, top4CiLow: i ? 0.39 : 0.4623 },
  } as CompListItem));
  assert.deepEqual(comps.map(compTier), ["B", "C"]);
  assert.deepEqual(comps.map(editorialTier), ["S", "A"]);
  for (const view of ["board", "stats"] as const) {
    for (const [i, tier] of TIER_ORDER.entries()) {
      assert.deepEqual(filterComps(comps, { tier }, view).comps, [comps[i % 2]]);
    }
    assert.deepEqual(filterComps(comps, { tier: "S", style: comps[1]!.playstyle }, view).comps, []);
  }
});

test("no sample: show the audited editorial tier once", () => {
  const comps = published.map((comp) => ({ ...comp, visibleStats: null } as CompListItem));
  assert.deepEqual(TIER_ORDER.map((tier) => filterComps(comps, { tier }, "board").comps.length), [5, 13, 4, 3]);
});
