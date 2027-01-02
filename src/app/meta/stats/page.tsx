import type { Metadata } from "next";
import Link from "next/link";

import { CompStatsTable } from "@/components/comp-stats-table";
import { CompViewTabs } from "@/components/comp-view-tabs";
import { filterComps, type MetaQuery } from "@/components/comp-filters";
import { DataAsOf } from "@/components/data-as-of";
import { DataNote } from "@/components/data-note";
import { DegradedDataBanner } from "@/components/degraded-data-banner";
import { Glyph, Tag } from "@/components/glyph";
import { Set19LaunchBand } from "@/components/set-19-launch-band";
import { site } from "@/content/site";
import { META_STATS_PATCH, listComps } from "@/lib/data";
import { formatGames, formatPercent } from "@/lib/format";
import {
  CRAWL_WINDOW_HOURS,
  aggregationAgeMinutes,
  isStaleAge,
  loadDataHealth,
  type DataHealth,
} from "@/lib/data-health";
import { loadTraitCatalogue } from "@/lib/traits";

export const metadata: Metadata = {
  title: "Comp stats",
  description:
    "Every figure measured for each Teamfight Tactics comp: games, average placement, top-4, win and pick rates, board cost, core units and the consensus letters behind the tier list.",
  alternates: { canonical: "/meta/stats" },
};

export const revalidate = 300;

function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  })} UTC`;
}

function formatAge(minutes: number): string {
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ${minutes % 60}m ago`;
}

function HealthValue({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="stat-value mt-0.5 text-sm font-semibold">{value}</p>
      <p className="text-[10px] leading-tight text-muted">{note}</p>
    </div>
  );
}

function DataHealthBlock({ health }: { health: DataHealth | null }) {
  if (health === null) {
    return (
      <DataNote>Crawl status unavailable for patch {META_STATS_PATCH}.</DataNote>
    );
  }

  if (!health.matches || !health.boards) {
    return <DataNote>No Master+ sample for patch {health.patch}.</DataNote>;
  }

  const age = health.aggregation ? aggregationAgeMinutes(health.aggregation.at) : null;
  const stale = isStaleAge(age);

  return (
    <>
      <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <HealthValue
          label="Corpus"
          value={`${formatGames(health.matches)} matches`}
          note={`${health.boards.toLocaleString("en-GB")} Master+ boards`}
        />
        <HealthValue
          label="Aggregated"
          value={health.aggregation ? formatStamp(health.aggregation.at) : "not yet"}
          note={age === null ? "run npm run crawl -- aggregate" : formatAge(age)}
        />
        <HealthValue
          label="Unclassified"
          value={
            health.aggregation ? formatPercent(health.aggregation.share, 1) : "no aggregate"
          }
          note={
            health.aggregation
              ? `${(
                  health.aggregation.boards - health.aggregation.classified
                ).toLocaleString("en-GB")} of ${health.aggregation.boards.toLocaleString("en-GB")} boards`
              : "nothing to classify yet"
          }
        />
      </div>

      {stale ? (
        <p className="mt-3 flex items-center gap-1.5 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2 text-[11px] text-bad">
          <Glyph name="bolt" size={11} /> stale {age === null ? "" : formatAge(age)}
        </p>
      ) : null}

      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
        <Glyph name="info" size={11} />
        Corpus includes boards not assigned to a comp.
      </p>
    </>
  );
}

export default async function CompStatsPage({ searchParams }: { searchParams: MetaQuery }) {
  const query = await searchParams;
  const comps = await listComps();
  const { comps: filtered, controls, current } = filterComps(comps, query, "stats");
  // Trait ids become names here; an id the catalogue cannot resolve keeps its raw
  // form and says so, exactly as it does on a comp page.
  const traits = await loadTraitCatalogue(site.setNumber);
  // The crawler's own numbers, not a derived stat: this is what shows a broken
  // crawl before a reader notices the table stopped moving.
  const health = await loadDataHealth(site.setNumber, META_STATS_PATCH);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Set19LaunchBand />

      <header className="py-10">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Set {site.setNumber} · patch {META_STATS_PATCH}
          </p>
          <DataAsOf comps={comps} />
          <div className="ml-auto">
            <CompViewTabs active="stats" tier={current.tier} style={current.style} />
          </div>
        </div>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Stats</h1>
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <Tag icon="layers">{comps.length} comps</Tag>
          <Tag icon="star">letters</Tag>
          <Tag icon="coin">board cost</Tag>
          <Tag icon="chart">comp sample</Tag>
        </div>
      </header>

      <DegradedDataBanner health={health} />

      <section className="card mb-4 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold"><Glyph name="chart" size={14} /> Data health</h2>
          <span className="chip">patch {META_STATS_PATCH}</span>
        </div>
        <p className="mt-2 text-xs text-muted">
          {health ? `${formatGames(health.matchesInWindow)} matches played` : "Match count unavailable"} in the last {CRAWL_WINDOW_HOURS} hours on this patch. Comp stats use the full retained patch sample at aggregation time. The crawler runs 6 cycles a day at 00:00, 04:00, 08:00, 12:00, 16:00 and 20:00 UTC with up to 300 matches per cycle.
        </p>
        <DataHealthBlock health={health} />
      </section>

      {controls}

      {filtered.length ? <CompStatsTable comps={filtered} traits={traits} /> : null}

      <p className="mt-6 text-sm text-muted">
        <Link href="/meta" className="font-semibold text-accent hover:underline">
          <Glyph name="arrow" size={12} className="mr-1 rotate-180" /> Bands
        </Link>
      </p>
    </div>
  );
}
