import Link from "next/link";

import { CompViewTabs, type CompView } from "@/components/comp-view-tabs";
import { FilterRow } from "@/components/filter-row";
import { guides } from "@/content/guides";
import { metaBriefs } from "@/content/meta-read-set-19";
import type { Tier } from "@/content/types";
import { TIER_ORDER, type CompListItem } from "@/lib/data";

export type MetaQuery = Promise<Record<string, string | string[] | undefined>>;

export function compTier(comp: CompListItem): Tier {
  const stats = comp.visibleStats;
  if (!stats) return metaBriefs[comp.slug]?.rating ?? comp.tier;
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
  const comps = all.filter((comp) => (!tier || compTier(comp) === tier) && (!style || comp.playstyle === style));
  const current = { tier, style };
  const options = (values: string[]) => [
    { value: "", label: "All" },
    ...values.map((value) => ({ value, label: value })),
  ];
  const controls = (
    <>
      <CompViewTabs active={view} tier={tier} style={style} />
      <div className="mt-3 space-y-2 rounded-xl border border-line bg-surface p-3">
        <FilterRow label="Tier" paramName="tier" options={options(TIER_ORDER)} activeValue={tier} basePath={basePath} current={current} />
        <FilterRow label="Style" paramName="style" options={options(styles)} activeValue={style} basePath={basePath} current={current} />
        <div className="flex flex-wrap items-center justify-between gap-x-2 text-xs text-muted">
          <span role="status">{comps.length ? `${comps.length} of ${all.length} comps` : all.length ? "No comps match these filters." : "No comps published yet."}</span>
          {tier || style ? <Link href={basePath} scroll={false} className="inline-flex min-h-11 items-center font-semibold text-accent">Clear filters</Link> : null}
        </div>
      </div>
    </>
  );
  return { comps, controls };
}
