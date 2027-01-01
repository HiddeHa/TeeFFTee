import assert from "node:assert/strict";
import test from "node:test";

import type { CompStats } from "@/content/types";
import type { CompListItem } from "@/lib/data";
import {
  TIER_FIXED_BANDS,
  tierComps,
  tierLabel,
} from "@/lib/tiering";

function makeComp(
  name: string,
  games: number,
  top4CiLow: number | null,
  avgPlace = 4.5,
  slug = name.toLowerCase().replace(/\s+/g, "-"),
): CompListItem {
  const visibleStats =
    top4CiLow === null || games === 0
      ? null
      : ({
          patch: "19.2",
          region: "all",
          rankBucket: "master+",
          games,
          avgPlace,
          top4Rate: 0.5,
          winRate: 0.1,
          pickRate: 0.1,
          top4CiLow,
          computedAt: "2027-01-01T00:00:00.000Z",
        } satisfies CompStats);
  return { slug, name, tier: "C", playstyle: "Fast 8", visibleStats } as unknown as CompListItem;
}

const tierOf = (comps: CompListItem[], slug: string) => tierComps(comps).get(slug);

test("fewer than 10 games is low sample in C even with a high top-4 floor", () => {
  const comps = [
    makeComp("Lucky One", 9, 0.9, 1.1, "lucky-one"),
    makeComp("No Sample", 0, null, 99, "no-sample"),
    makeComp("Enough Games", 10, 0.3, 4.5, "enough-games"),
  ];
  const tiers = tierComps(comps);
  assert.equal(tiers.get("lucky-one")?.tier, "C");
  assert.equal(tiers.get("lucky-one")?.status, "low-sample");
  assert.equal(tiers.get("lucky-one")?.rank, null);
  assert.equal(tiers.get("no-sample")?.tier, "C");
  assert.equal(tiers.get("no-sample")?.status, "low-sample");
  assert.equal(tiers.get("enough-games")?.status, "provisional");
});

test("10 to 19 games is provisional and 20 games is ranked", () => {
  const comps = [
    makeComp("Ten", 10, 0.45, 4.4, "ten"),
    makeComp("Nineteen", 19, 0.42, 4.5, "nineteen"),
    makeComp("Twenty", 20, 0.40, 4.6, "twenty"),
  ];
  const tiers = tierComps(comps);
  assert.equal(tiers.get("ten")?.status, "provisional");
  assert.equal(tiers.get("nineteen")?.status, "provisional");
  assert.equal(tiers.get("twenty")?.status, "ranked");
});

test("current-size pool: S top 2, A next 4, B next 8 and low sample in C", () => {
  const qualified = Array.from({ length: 14 }, (_, i) =>
    makeComp(
      `Qualified ${String(i + 1).padStart(2, "0")}`,
      30,
      0.6 - i * 0.01,
      4 + i * 0.01,
      `q${i + 1}`,
    ),
  );
  const low = Array.from({ length: 11 }, (_, i) =>
    makeComp(
      `Low ${String(i + 1).padStart(2, "0")}`,
      5,
      0.99 - i * 0.01,
      1 + i * 0.01,
      `low${i + 1}`,
    ),
  );
  const tiers = tierComps([...qualified, ...low]);
  const counts = { S: 0, A: 0, B: 0, C: 0 };
  for (const info of tiers.values()) counts[info.tier] += 1;
  assert.deepEqual(counts, { S: 2, A: 4, B: 8, C: 11 });
  assert.deepEqual(
    qualified.filter((c) => tiers.get(c.slug)?.tier === "S").map((c) => c.slug),
    ["q1", "q2"],
  );
  assert.deepEqual(
    qualified.filter((c) => tiers.get(c.slug)?.tier === "A").map((c) => c.slug),
    ["q3", "q4", "q5", "q6"],
  );
  assert.deepEqual(
    qualified.filter((c) => tiers.get(c.slug)?.tier === "B").map((c) => c.slug),
    ["q7", "q8", "q9", "q10", "q11", "q12", "q13", "q14"],
  );
  for (const comp of low) {
    assert.equal(tiers.get(comp.slug)?.tier, "C");
    assert.equal(tiers.get(comp.slug)?.status, "low-sample");
  }
  assert.equal(TIER_FIXED_BANDS.S, 2);
  assert.equal(TIER_FIXED_BANDS.A, 4);
  assert.equal(TIER_FIXED_BANDS.B, 8);
});

test("qualified ordering uses confidence, then average place, then name", () => {
  const comps = [
    makeComp("Zeta", 30, 0.4, 4.2, "zeta"),
    makeComp("Better Place", 30, 0.4, 4.1, "better-place"),
    makeComp("Alpha Same", 30, 0.4, 4.2, "alpha-same"),
    makeComp("Higher Floor", 30, 0.45, 4.9, "higher-floor"),
  ];
  const tiers = tierComps(comps);
  assert.equal(tiers.get("higher-floor")?.rank, 1);
  assert.equal(tiers.get("better-place")?.rank, 2);
  assert.equal(tiers.get("alpha-same")?.rank, 3);
  assert.equal(tiers.get("zeta")?.rank, 4);
});

test("large pool switches to percentage bands (S 12%, A 28%, B 38%)", () => {
  const qualified = Array.from({ length: 25 }, (_, i) =>
    makeComp(
      `Big ${String(i + 1).padStart(2, "0")}`,
      25,
      0.6 - i * 0.005,
      4 + i * 0.01,
      `big${i + 1}`,
    ),
  );
  const tiers = tierComps(qualified);
  const counts = { S: 0, A: 0, B: 0, C: 0 };
  for (const info of tiers.values()) counts[info.tier] += 1;
  assert.deepEqual(counts, { S: 3, A: 7, B: 10, C: 5 });
  assert.equal(tierOf(qualified, "big1")?.tier, "S");
  assert.equal(tierOf(qualified, "big4")?.tier, "A");
  assert.equal(tierOf(qualified, "big11")?.tier, "B");
  assert.equal(tierOf(qualified, "big21")?.tier, "C");
});

test("tier band labels are the user-facing names", () => {
  assert.equal(tierLabel("S"), "S · Best");
  assert.equal(tierLabel("A"), "A · Strong");
  assert.equal(tierLabel("B"), "B · Solid");
  assert.equal(tierLabel("C"), "C · Low sample");
});
