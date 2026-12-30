import Link from "next/link";

import { CompViewTabs, type CompView } from "@/components/comp-view-tabs";
import { FilterRow } from "@/components/filter-row";
import { guides } from "@/content/guides";
import { metaBriefs } from "@/content/meta-read-set-19";
import { site } from "@/content/site";
import type { Tier } from "@/content/types";
import { TIER_ORDER, type CompListItem } from "@/lib/data";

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

export function TierSources({ comp }: { comp: CompListItem }) {
  return (
    <span className="block whitespace-normal text-xs font-medium text-accent">
      {comp.visibleStats ? `Sample ${compTier(comp)} · ` : null}
      Editorial {editorialTier(comp)} · {editorialSourceLabel(comp)}
    </span>
  );
}

export function compTier(comp: CompListItem): Tier {
  const stats = comp.visibleStats;
  if (!stats) return editorialTier(comp);
  if (stats.top4CiLow >= 0.55) return "S";
  if (stats.top4CiLow >= 0.5) return "A";
  if (stats.top4CiLow >= 0.43) return "B";
  return "C";
}

export function compareComps(a: CompListItem, b: CompListItem) {
  return (b.visibleStats?.top4CiLow ?? -1) - (a.visibleStats?.top4CiLow ?? -1) ||
    (a.visibleStats?.avgPlace ?? 99) - (b.visibleStats?.avgPlace ?? 99) ||
    a.name.localeCompare(b.name);
}

export function CompGuide({ comp }: { comp: CompListItem }) {
  const guide = guides.find((entry) => entry.compSlugs.includes(comp.slug));
  if (!guide) return null;
  return (
    <Link href={`/guides/${guide.slug}`} aria-label={`Guide for ${comp.name}: ${guide.title}`}
      className="inline-flex min-h-10 items-center text-xs font-semibold text-accent hover:underline">
      Guide →
    </Link>
  );
}

export function filterComps(all: CompListItem[], query: Awaited<MetaQuery>, view: CompView) {
  const basePath = view === "board" ? "/meta" : "/meta/stats";
  const styles = [...new Set(all.map((comp) => comp.playstyle))].sort();
  const tier = TIER_ORDER.find((value) => value === query.tier) ?? "";
  const style = styles.find((value) => value === query.style) ?? "";
  const styled = all.filter((comp) => !style || comp.playstyle === style);
  const comps = styled.filter((comp) => !tier || compTier(comp) === tier || editorialTier(comp) === tier);
  const counts = TIER_ORDER.map((value) => `${value} ${styled.filter((comp) => editorialTier(comp) === value).length}`);
  const current = { tier, style };
  const options = (values: string[]) => [
    { value: "", label: "All" },
    ...values.map((value) => ({ value, label: value })),
  ];
  const controls = (
    <>
      <CompViewTabs active={view} tier={tier} style={style} />
      <div className="mt-3 space-y-2 rounded-xl border border-line bg-surface p-3">
        <p className="text-sm font-semibold text-accent">Editorial · {counts.join(" · ")}</p>
        <p className="text-xs text-muted">Tier matches either source. Sample tiers keep their own bands. 19.2 review: tft.build / EmblemComp, 29 Dec 2026.</p>
        <FilterRow label="Tier" paramName="tier" options={options(TIER_ORDER)} activeValue={tier} basePath={basePath} current={current} />
        <FilterRow label="Style" paramName="style" options={options(styles)} activeValue={style} basePath={basePath} current={current} />
        <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs text-muted">
          <span role="status">{comps.length ? `${comps.length} of ${all.length} comps` : all.length ? "No comps match these filters." : "No comps published yet."}</span>
          {tier || style ? <Link href={basePath} scroll={false} className="inline-flex min-h-11 items-center font-semibold text-accent">Clear filters</Link> : null}
        </div>
      </div>
    </>
  );
  return { comps, controls, current };
}
