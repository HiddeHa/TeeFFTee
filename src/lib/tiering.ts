import type { Tier } from "@/content/types";
import type { CompListItem } from "@/lib/data";

/**
 * Shared displayed-tier rule for every comp list.
 *
 * Strength is the Wilson 95% lower bound of the top-4 rate (top4CiLow), so a
 * tiny sample cannot win on a lucky raw rate. Fixed percentage cutoffs collapse
 * on a small live corpus, so qualified comps are split into relative rank bands
 * instead. Comps with fewer than `minGames` games are "low sample" and stay in C;
 * 10–19 games are marked provisional.
 */

export type TierStatus = "ranked" | "provisional" | "low-sample";

export type TierInfo = {
  tier: Tier;
  status: TierStatus;
  /** Wilson lower bound used for ordering, or null when there is no sample. */
  score: number | null;
  games: number;
  /** Position among qualified comps (1-based), or null for low sample. */
  rank: number | null;
};

export type TieringOptions = {
  minGames?: number;
  provisionalBelow?: number;
  bands?: { S: number; A: number; B: number };
  /** When the qualified pool reaches this size, switch to percentage bands. */
  percentageThreshold?: number;
  shares?: { S: number; A: number; B: number };
};

export const TIER_MIN_GAMES = 10;
export const TIER_PROVISIONAL_BELOW = 20;
export const TIER_FIXED_BANDS = { S: 2, A: 4, B: 8 } as const;
export const TIER_PERCENTAGE_THRESHOLD = 25;
export const TIER_PERCENTAGE_BANDS = { S: 0.12, A: 0.28, B: 0.38 } as const;

const TIER_ORDER: Record<Tier, number> = { S: 0, A: 1, B: 2, C: 3 };

function gamesOf(comp: CompListItem): number {
  return comp.visibleStats?.games ?? 0;
}

function scoreOf(comp: CompListItem): number | null {
  const stats = comp.visibleStats;
  if (!stats || stats.games <= 0 || !Number.isFinite(stats.top4CiLow)) return null;
  return stats.top4CiLow;
}

function averagePlaceOf(comp: CompListItem): number {
  const avg = comp.visibleStats?.avgPlace;
  return typeof avg === "number" && Number.isFinite(avg) ? avg : 99;
}

/** Qualified ordering: top-4 floor desc, average place asc, name asc. */
export function compareQualified(a: CompListItem, b: CompListItem): number {
  const aScore = scoreOf(a) ?? -1;
  const bScore = scoreOf(b) ?? -1;
  if (aScore !== bScore) return bScore - aScore;
  const place = averagePlaceOf(a) - averagePlaceOf(b);
  if (place !== 0) return place;
  return a.name.localeCompare(b.name);
}

function bandCounts(qualified: number, options: Required<Pick<TieringOptions, "bands" | "percentageThreshold" | "shares">>) {
  if (qualified >= options.percentageThreshold) {
    const s = Math.min(qualified, Math.max(1, Math.round(qualified * options.shares.S)));
    const a = Math.min(qualified - s, Math.max(1, Math.round(qualified * options.shares.A)));
    const b = Math.min(qualified - s - a, Math.max(1, Math.round(qualified * options.shares.B)));
    return { S: s, A: a, B: b };
  }
  const s = Math.min(qualified, Math.max(0, options.bands.S));
  const a = Math.min(qualified - s, Math.max(0, options.bands.A));
  const b = Math.min(qualified - s - a, Math.max(0, options.bands.B));
  return { S: s, A: a, B: b };
}

/**
 * Assign one displayed tier to every comp in the cohort.
 *
 * Relative bands are computed on the whole cohort so filters and sections can
 * use the same result and always match.
 */
export function tierComps(
  comps: readonly CompListItem[],
  options: TieringOptions = {},
): Map<string, TierInfo> {
  const minGames = options.minGames ?? TIER_MIN_GAMES;
  const provisionalBelow = options.provisionalBelow ?? TIER_PROVISIONAL_BELOW;
  const bands = options.bands ?? TIER_FIXED_BANDS;
  const percentageThreshold = options.percentageThreshold ?? TIER_PERCENTAGE_THRESHOLD;
  const shares = options.shares ?? TIER_PERCENTAGE_BANDS;

  const result = new Map<string, TierInfo>();
  const qualified: CompListItem[] = [];

  for (const comp of comps) {
    const games = gamesOf(comp);
    const score = scoreOf(comp);
    if (!comp.visibleStats || score === null || games < minGames) {
      result.set(comp.slug, {
        tier: "C",
        status: "low-sample",
        score,
        games,
        rank: null,
      });
      continue;
    }
    qualified.push(comp);
  }

  const ordered = [...qualified].sort(compareQualified);
  const counts = bandCounts(ordered.length, { bands, percentageThreshold, shares });

  for (const [index, comp] of ordered.entries()) {
    const games = gamesOf(comp);
    const tier: Tier =
      index < counts.S
        ? "S"
        : index < counts.S + counts.A
          ? "A"
          : index < counts.S + counts.A + counts.B
            ? "B"
            : "C";
    result.set(comp.slug, {
      tier,
      status: games < provisionalBelow ? "provisional" : "ranked",
      score: scoreOf(comp),
      games,
      rank: index + 1,
    });
  }

  return result;
}

/** Tier order first; within a tier, confidence, average place, then name. */
export function sortByDisplayedTier(
  comps: readonly CompListItem[],
  tiers: ReadonlyMap<string, TierInfo>,
): CompListItem[] {
  return [...comps].sort((a, b) => {
    const aTier = tiers.get(a.slug)?.tier ?? "C";
    const bTier = tiers.get(b.slug)?.tier ?? "C";
    const tierDelta = TIER_ORDER[aTier] - TIER_ORDER[bTier];
    if (tierDelta !== 0) return tierDelta;
    const qualified = compareQualified(a, b);
    if (qualified !== 0) return qualified;
    return 0;
  });
}

export function tierLabel(tier: Tier): string {
  switch (tier) {
    case "S":
      return "S · Best";
    case "A":
      return "A · Strong";
    case "B":
      return "B · Solid";
    case "C":
      return "C · Low sample";
  }
}
