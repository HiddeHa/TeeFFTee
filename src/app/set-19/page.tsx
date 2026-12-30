import type { Metadata } from "next";
import Link from "next/link";

import { ExploreHeader } from "@/components/explore-header";
import { DataNote } from "@/components/data-note";
import { Glyph, Tag } from "@/components/glyph";
import { Set19StatusTag } from "@/components/set19-status-tag";
import { Set19Tabs } from "@/components/set-19-tabs";
import {
  SET_19_AS_OF,
  set19,
  set19Confirmed,
  set19DevDropStats,
  set19Mechanics,
  set19Schedule,
  set19Sources,
  set19Unknowns,
  type RevealStatus,
} from "@/content/set-19";
import { site } from "@/content/site";
import { META_STATS_PATCH } from "@/lib/data";
import { loadDataHealth, type DataHealth } from "@/lib/data-health";
import { classNames, formatDate, formatPercent } from "@/lib/format";
import { isSet19Live } from "@/lib/set-launch";

/**
 * Hourly, because the launch chip and the collecting-data state are facts about
 * today rather than about the build: a page rendered on 15 November that still
 * says "Launches" on 3 December is worse than one that says nothing.
 */
export const revalidate = 3_600;

export const metadata: Metadata = {
  title: `Set ${set19.number}: ${set19.name}`,
  description:
    "Explore TFT Set 19: Prismatic Tour, including champions, trait breakpoints, unlock quests and the patch schedule.",
  alternates: { canonical: "/set-19" },
};

function Fact({ title, body, status }: { title: string; body: string; status: RevealStatus }) {
  return (
    <li className="card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <Set19StatusTag status={status} />
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">{body}</p>
    </li>
  );
}

function LiveDataState({ health }: { health: DataHealth | null }) {
  if (health === null) {
    return (
      <DataNote>
        Ranked data for Set {set19.number} is unavailable. The roster and trait guide are still available.
      </DataNote>
    );
  }

  if (health.aggregation === null) {
    return (
      <DataNote>
        <Glyph name="dots" size={11} className="mr-1" /> {health.matches.toLocaleString("en-GB")} matches on {health.patch} · aggregation pending
      </DataNote>
    );
  }

  return (
    <DataNote>
      <Glyph name="dots" size={11} className="mr-1" />
      {(health.aggregation.boards - health.aggregation.classified).toLocaleString("en-GB")} / {health.aggregation.boards.toLocaleString("en-GB")} Master+ boards unclassified on patch {health.patch} ({formatPercent(health.aggregation.share, 1)}) ·{" "}
      <Link href="/meta/stats" className="text-accent hover:underline">data health</Link>
    </DataNote>
  );
}

export default async function Set19Page() {
  const isLive = isSet19Live();
  const patch = site.setNumber === set19.number ? META_STATS_PATCH : set19.patch;
  const health = isLive ? await loadDataHealth(set19.number, patch) : null;
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6">
      <ExploreHeader
        status={`Set ${set19.number} · ${isLive ? "Released" : "Scheduled for"} ${set19.launchDate}`}
        title={set19.name}
        description="Explore the champion roster, trait breakpoints and unlock quests from the Set 19 reveal."
        action="Browse champions"
        href="/set-19/units"
      />

      <Set19Tabs active="overview" />

      {isLive ? (
        <div className="mt-6">
          <LiveDataState health={health} />
        </div>
      ) : null}

      <div className="mt-6">
        <DataNote>
          <Glyph name="spark" size={11} className="mr-1" /> Dev Drop {set19.devDropDate} · transcribed from third-party reveals · checked {formatDate(SET_19_AS_OF)}
        </DataNote>
      </div>

      <section className="mt-10">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="chart" size={17} className="text-accent" /> Dev Drop in numbers</h2>

        <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {set19DevDropStats.map((stat) => (
            <li key={stat.label} className="card p-3">
              <p className="stat-value text-2xl font-semibold">{stat.value}</p>
              <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{stat.note}</p>
            </li>
          ))}
        </ul>

        <ul className="mt-3 space-y-2">
          {set19Mechanics.map((mechanic) => (
            <li key={mechanic.title} className="rounded-lg border border-line bg-surface p-3.5">
              <h3 className="text-sm font-semibold">{mechanic.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{mechanic.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="clock" size={17} className="text-accent" /> Dates</h2>

        <ul className="mt-3 space-y-1.5">
          {set19Schedule.map((row) => (
            <li
              key={`${row.patch}-${row.date}`}
              className="flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-lg border border-line bg-surface px-3 py-2"
            >
              <span className="stat-value w-14 shrink-0 text-sm font-semibold">{row.patch}</span>
              <span className="w-36 shrink-0 text-[13px]">{row.date}</span>
              <span className="w-full text-[13px] leading-relaxed text-muted sm:w-auto sm:flex-1">
                {row.note}
              </span>
              <Set19StatusTag status={row.status} />
            </li>
          ))}
        </ul>

        <p className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <Tag icon="check">Set release · {set19.launchDate}</Tag>
          <Tag icon="clock">Client {set19.scheduleDate}</Tag>
        </p>
      </section>

      <section className="mt-12">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="check" size={17} className="text-accent" /> Confirmed</h2>
        <p className="mt-2 flex flex-wrap items-center gap-1.5">
          <Set19StatusTag status="riot" />
          <Set19StatusTag status="coverage" />
        </p>

        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {set19Confirmed.map((fact) => (
            <Fact key={fact.title} {...fact} />
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="dots" size={17} className="text-accent" /> Still missing</h2>

        <ul className="mt-3 space-y-2">
          {set19Unknowns.map((item) => (
            <li key={item.topic} className="rounded-lg border border-dashed border-line px-3 py-2.5">
              <p className="text-sm font-semibold text-fg/85">{item.topic}</p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">{item.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="layers" size={17} className="text-accent" /> Live rules</h2>
        <p className="mt-2 flex flex-wrap items-center gap-1.5">
          <Link href="/meta" className="chip hover:border-accent/50 hover:text-accent"><Glyph name="flame" size={11} className="mr-1" /> Meta</Link>
          <Link href="/teambuilder" className="chip hover:border-accent/50 hover:text-accent"><Glyph name="wrench" size={11} className="mr-1" /> Builder</Link>
          <Link href="/tier-lists" className="chip hover:border-accent/50 hover:text-accent"><Glyph name="layers" size={11} className="mr-1" /> Tier lists</Link>
          <Tag icon="shield">sample size attached</Tag>
          <Tag icon="info">PBE ≠ ranked</Tag>
        </p>
      </section>

      <section id="sources" className="mt-12 scroll-mt-24">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold"><Glyph name="book" size={17} className="text-accent" /> Sources</h2>
        <p className="mt-1 text-xs text-muted">checked {formatDate(SET_19_AS_OF)}</p>

        <ul className="mt-3 space-y-2">
          {set19Sources.map((source) => (
            <li key={source.href} className="rounded-lg border border-line bg-surface px-3 py-2.5">
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium text-fg/85 hover:text-accent"
              >
                {source.label}
              </a>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
                <span>{source.publisher}</span>
                <span aria-hidden>·</span>
                <span>{source.date}</span>
                <span
                  className={classNames(
                    "rounded border px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
                    source.kind === "official"
                      ? "border-accent/40 bg-accent/10 text-accent"
                      : "border-line bg-raised text-muted",
                  )}
                >
                  {source.kind === "official" ? "Official" : "Coverage"}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
