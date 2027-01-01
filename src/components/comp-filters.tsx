import Link from "next/link";

import { FilterRow } from "@/components/filter-row";
import { guides } from "@/content/guides";
import { metaBriefs } from "@/content/meta-read-set-19";
import { site } from "@/content/site";
import type { Tier } from "@/content/types";
import { TIER_ORDER, type CompListItem } from "@/lib/data";
import { tierComps, type TierInfo } from "@/lib/tiering";

export type MetaQuery = Promise<Record<string, string | string[] | undefined>>;

// docs/meta-audit.md: only matched variants, not the unresolved Senna/Jinx boards.
const review: Record<string, { tier: Tier; evidence: string }> = {
  "renegade-qiyana": { tier: "S", evidence: "S/S · tactics.tools 3.99 avg" },
  "bodyguard-jax": { tier: "S", evidence: "S/S" },
  "trickshot-draven": { tier: "A", evidence: "A/S" },
  "juggernaut-vayne-pyke": { tier: "A", evidence: "A/A" },
  "gu-feng-fast-9": { tier: "A", evidence: "A/A" },
  "full-ionic-spark": { tier: "B", evidence: "B/A" },
};

export function editorialTier(comp: CompListItem): Tier {
  return review[comp.slug]?.tier ?? metaBriefs[comp.slug]?.rating ?? comp.tier;
}

/**
 * Where an editorial tier comes from, shown beside it. Audited comps carry the
 * current-patch review with its evidence; the rest keep the patch their last
 * source read was taken on, so a 19.1 read is never printed as a 19.2 one.
 */
export function editorialSourceLabel(comp: CompListItem): string {
  const audit = review[comp.slug];
  return audit ? `${site.currentPatch} review (${audit.evidence})` : `${comp.patch} read`;
}

export function TierSources({ comp, info }: { comp: CompListItem; info: TierInfo }) {
  const mark =
    info.status === "provisional"
      ? " · provisional"
      : info.status === "low-sample"
        ? " · low sample"
        : "";
  return (
    <span className="block whitespace-normal text-xs font-medium text-accent">
      {info.status === "low-sample" ? `Low sample · C` : `Sample ${info.tier}${mark}`} · Editorial{" "}
      {editorialTier(comp)} · {editorialSourceLabel(comp)}
    </span>
  );
}

/** Displayed tier for one comp from the cohort map produced by tierComps(). */
export function compTier(comp: CompListItem, tiers: ReadonlyMap<string, TierInfo>): Tier {
  return tiers.get(comp.slug)?.tier ?? "C";
}

export function compareComps(a: CompListItem, b: CompListItem) {
  return (b.visibleStats?.top4CiLow ?? -1) - (a.visibleStats?.top4CiLow ?? -1) ||
    (a.visibleStats?.avgPlace ?? 99) - (b.visibleStats?.avgPlace ?? 99) ||
    a.name.localeCompare(b.name);
}

export function CompGuide({ comp, compact = false }: { comp: CompListItem; compact?: boolean }) {
  const guide = guides.find((entry) => entry.compSlugs.includes(comp.slug));
  if (!guide) return null;
  return (
    <Link
      href={`/guides/${guide.slug}`}
      aria-label={`Guide for ${comp.name}: ${guide.title}`}
      className={
        compact
          ? "inline-flex h-6 shrink-0 items-center text-[10px] font-semibold text-accent hover:underline"
          : "inline-flex min-h-10 items-center text-xs font-semibold text-accent hover:underline"
      }
    >
      Guide →
    </Link>
  );
}

export function filterComps(all: CompListItem[], query: Awaited<MetaQuery>, view: "board" | "stats") {
  const basePath = view === "board" ? "/meta" : "/meta/stats";
  const styles = [...new Set(all.map((comp) => comp.playstyle))].sort();
  const tier = TIER_ORDER.find((value) => value === query.tier) ?? "";
  const style = styles.find((value) => value === query.style) ?? "";
  const tiers = tierComps(all);
  const styled = all.filter((comp) => !style || comp.playstyle === style);
  const comps = styled.filter((comp) => !tier || compTier(comp, tiers) === tier);
  const counts = TIER_ORDER.map(
    (value) => styled.filter((comp) => compTier(comp, tiers) === value).length,
  );
  const tierCounts = {
    S: counts[0] ?? 0,
    A: counts[1] ?? 0,
    B: counts[2] ?? 0,
    C: counts[3] ?? 0,
  };
  const current = { tier, style };
  const tierOptions = [
    { value: "", label: `All ${styled.length}` },
    ...TIER_ORDER.map((value, index) => ({ value, label: `${value} ${counts[index]}` })),
  ];
  const styleOptions = [
    { value: "", label: "All" },
    ...styles.map((value) => ({ value, label: value })),
  ];
  const controls = (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-line/70 py-1.5 text-xs">
      <FilterRow
        label="Tier"
        paramName="tier"
        options={tierOptions}
        activeValue={tier}
        basePath={basePath}
        current={current}
      />
      <FilterRow
        label="Style"
        paramName="style"
        options={styleOptions}
        activeValue={style}
        basePath={basePath}
        current={current}
      />
      <div className="ml-auto flex items-center gap-2 text-[11px] text-muted">
        <span role="status">
          {comps.length
            ? `${comps.length} of ${all.length}`
            : all.length
              ? "No comps match these filters."
              : "No comps published yet."}
        </span>
        {tier || style ? (
          <Link href={basePath} scroll={false} className="font-semibold text-accent hover:underline">
            Clear filters
          </Link>
        ) : null}
      </div>
    </div>
  );
  return { comps, controls, current, tiers, counts: tierCounts };
}
