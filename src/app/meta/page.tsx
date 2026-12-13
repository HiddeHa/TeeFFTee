import type { Metadata } from "next";
import Link from "next/link";

import { AssetImage } from "@/components/asset-image";
import { CompViewTabs } from "@/components/comp-view-tabs";
import { DataAsOf } from "@/components/data-as-of";
import { DataNote } from "@/components/data-note";
import { Set19LaunchBand } from "@/components/set-19-launch-band";
import {
  LETTER_SCORE,
  metaRead,
  placementPicks,
  sitePicks,
  type SitePick,
} from "@/content/meta-read-set-19";
import { METHODOLOGY, site } from "@/content/site";
import type { BoardUnit, Tier } from "@/content/types";
import { COST_BORDER } from "@/lib/costs";
import { TIER_ORDER, listComps, type CompListItem } from "@/lib/data";
import { classNames, formatGames, formatPercent, formatPlace } from "@/lib/format";

export const metadata: Metadata = {
  title: "Meta",
  description:
    "A Teamfight Tactics tier list built from the average of the published tier lists that cover each comp, with every source's letter shown so the consensus can be checked.",
  alternates: { canonical: "/meta" },
};

export const revalidate = 300;

const BAND: Record<Tier, string> = {
  S: "bg-tier-s text-[#241a04]",
  A: "bg-tier-a text-[#04241a]",
  B: "bg-tier-b text-[#041a2c]",
  C: "bg-tier-c text-[#12161d]",
};

/**
 * Tier bands are cuts on the consensus score, not opinions of their own:
 * S ≥ 3.5, A ≥ 2.5, B ≥ 1.5, C below that. Written down here because a band with
 * an unstated threshold is just a vibe with a colour.
 */
const BAND_LABEL: Record<Tier, string> = {
  S: "3.5 and up",
  A: "2.5 – 3.49",
  B: "1.5 – 2.49",
  C: "below 1.5",
};

function UnitPortrait({ unit }: { unit: BoardUnit }) {
  return (
    <div
      className="flex w-[44px] shrink-0 flex-col items-center gap-1"
      title={`${unit.name ?? unit.id} · ${unit.cost === null ? "unknown cost" : `${unit.cost}c`}`}
    >
      <AssetImage
        src={unit.imageUrl}
        width={40}
        height={40}
        className={classNames(
          "h-10 w-10 rounded-md border-2 bg-surface object-cover",
          COST_BORDER[unit.cost ?? 0] ?? "border-line",
        )}
        fallback={
          <span
            aria-hidden
            className="flex h-10 w-10 items-center justify-center rounded-md border-2 border-dashed border-line bg-surface text-[9px] text-muted"
          >
            {unit.name === null ? "?" : unit.name.slice(0, 2).toUpperCase()}
          </span>
        }
      />
      <span
        className={classNames(
          "w-full truncate text-center leading-tight",
          unit.name === null ? "font-mono text-[8px] text-muted/70" : "text-[9px] text-muted",
        )}
      >
        {unit.name ?? unit.id}
      </span>
    </div>
  );
}

/** A list's letter, cut into the same bands a pooled score uses. */
function tierOfLetter(letter: string): Tier | null {
  const score = LETTER_SCORE[letter];
  if (score === undefined) return null;
  if (score >= 3.5) return "S";
  if (score >= 2.5) return "A";
  if (score >= 1.5) return "B";
  return "C";
}

/**
 * A board another site letters that this site has no guide for. It carries the
 * site's own name, letter and unit list, and links to it: nothing is added,
 * because nothing else was published.
 */
function SitePickCard({ pick }: { pick: SitePick }) {
  return (
    <article className="flex flex-col rounded-lg border border-dashed border-line bg-raised/30 p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <a
            href={pick.url}
            target="_blank"
            rel="noreferrer"
            className="block truncate font-semibold hover:text-accent"
          >
            {pick.name}
          </a>
          <p className="mt-0.5 text-[11px] text-muted">
            {pick.traits ?? "units as published"}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="stat-value text-lg font-semibold leading-none">{pick.tier}</p>
          <p className="mt-1 text-[9px] uppercase tracking-wider text-muted">{pick.site}</p>
        </div>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-muted">
        {pick.units.join(" · ")}
      </p>

      <div className="mt-3 flex items-center gap-3 border-t border-line/60 pt-2 text-[11px] text-muted">
        <span>Site pick — no guide here yet</span>
        <a href={pick.url} target="_blank" rel="noreferrer" className="ml-auto text-accent hover:underline">
          Read it there
        </a>
      </div>
    </article>
  );
}

function ConsensusCard({ comp }: { comp: CompListItem }) {
  const stats = comp.visibleStats;
  const sourceCount = comp.consensus.sources.length;

  return (
    <article className="flex flex-col rounded-lg border border-line bg-raised/50 p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={`/meta/${comp.slug}`}
            className="block truncate font-semibold hover:text-accent"
          >
            {comp.name}
          </Link>
          <p className="mt-0.5 text-[11px] text-muted">
            {comp.playstyle} · {comp.difficulty}
          </p>
        </div>
        <div className="shrink-0 text-right">
          {sourceCount === 0 ? (
            <p className="text-sm font-semibold leading-none text-muted">no letter</p>
          ) : (
            <p className="stat-value text-lg font-semibold leading-none">
              {comp.consensus.score.toFixed(2)}
            </p>
          )}
          <p className="mt-1 text-[9px] uppercase tracking-wider text-muted">
            {sourceCount === 0
              ? "no live list"
              : `${sourceCount} ${sourceCount === 1 ? "source" : "sources"}`}
          </p>
          <p
            className="mt-0.5 text-[9px] uppercase tracking-wider text-muted/70"
            title="Tier letters from the 12 December 2026 read of TFT Academy and Mobalytics"
          >
            12 Dec read
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {comp.visibleBoard.slice(0, 8).map((unit) => (
          <UnitPortrait key={unit.id} unit={unit} />
        ))}
      </div>

      <ul className="mt-3 flex flex-wrap gap-1">
        {comp.consensus.sources.map((source) => (
          <li key={`${comp.slug}-${source.source}`} className="chip text-[10px]">
            <span className="text-muted">{source.source}</span>
            <span className="ml-1 font-semibold text-fg">{source.tier}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line/60 pt-2 text-[11px] text-muted">
        {stats ? (
          <>
            <span>
              Top 4 <span className="stat-value text-fg/90">{formatPercent(stats.top4Rate)}</span>
            </span>
            <span>
              Avg <span className="stat-value text-fg/90">{formatPlace(stats.avgPlace)}</span>
            </span>
            <span className="ml-auto">{formatGames(stats.games)} games</span>
          </>
        ) : (
          <span className="text-muted/80">
            Our crawl has no sample for this board yet — the letter is consensus only.
          </span>
        )}
      </div>
    </article>
  );
}

function BoardView({ comps }: { comps: CompListItem[] }) {
  // A comp with no live letter is not in a band: it would be a letter we made up
  // or an old one carried forward. It is listed under the bands instead.
  const lettered = comps.filter((comp) => comp.consensus.sources.length > 0);
  const unlettered = comps.filter((comp) => comp.consensus.sources.length === 0);

  const byTier = (tier: Tier) =>
    lettered
      .filter((comp) => comp.tier === tier)
      .sort((a, b) => b.consensus.score - a.consensus.score);

  const picksByTier = (tier: Tier) =>
    sitePicks
      .filter((pick) => tierOfLetter(pick.tier) === tier)
      .sort((a, b) => (LETTER_SCORE[b.tier] ?? 0) - (LETTER_SCORE[a.tier] ?? 0));

  return (
    <>
      <div className="card mt-4 space-y-3 p-4 text-sm">
        <p className="font-semibold">How the letters are made</p>
        <p className="text-muted">
          Each source&apos;s letter becomes a number — S and S+ = 4, A = 3, B = 2, C = 1,
          D = 0 — and a board&apos;s score is the mean across every list that letters the
          same unit list. This read is from {metaRead.asOf}, on patch {metaRead.patch}:{" "}
          TFT Academy&apos;s set 19 comp list (patch 19.1b) and Mobalytics&apos; set 19 team
          comps. A board only one list covers shows that single verdict and says “1
          source” rather than pretending to a consensus. Bands are cuts on that score:
          S ≥ 3.5, A ≥ 2.5, B ≥ 1.5, C below.
        </p>
        <p className="text-muted">
          tactics.tools is read and printed but never averaged: it publishes average
          placement, top-4 and win rates, not letter tiers, and a placement is not a
          letter. Its top five sit under the bands exactly as it prints them. Where two
          sites publish the same board under different names, the letters pool under the
          board and each site&apos;s own name travels with its letter. Where no live list
          letters a board, the card prints no letter at all.
        </p>
        <p className="text-muted">
          A card with a dashed border is a site pick: a board a list letters that this site
          has no guide for. It carries that list&apos;s own name, its letter and the units it
          printed, and links to it. Nothing else is added, because nothing else was
          published — those cards have no items, no position and no stage plan, and they are
          not counted as our comps.
        </p>
        <p className="text-muted">
          Our own crawl numbers sit under each letter and say “collecting data” until a
          board has a sample. A letter is a published verdict; a number here is a
          measurement, and the two never stand in for each other.
        </p>
      </div>

      {TIER_ORDER.map((tier) => {
        const entries = byTier(tier);
        const picks = picksByTier(tier);
        if (entries.length === 0 && picks.length === 0) return null;

        return (
          <section key={tier} className="mt-4 overflow-hidden rounded-xl border border-line">
            <div className="flex">
              <div
                className={classNames(
                  "flex w-16 shrink-0 flex-col items-center justify-center gap-1 sm:w-24",
                  BAND[tier],
                )}
              >
                <span className="text-2xl font-black leading-none sm:text-4xl">{tier}</span>
                <span className="text-[8px] font-bold uppercase tracking-[0.14em] opacity-70">
                  {BAND_LABEL[tier]}
                </span>
              </div>
              <div className="grid flex-1 gap-2 bg-surface p-2.5 sm:grid-cols-2">
                {entries.map((comp) => (
                  <ConsensusCard key={comp.slug} comp={comp} />
                ))}
                {picks.map((pick) => (
                  <SitePickCard key={`${pick.site}-${pick.name}`} pick={pick} />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {unlettered.length > 0 ? (
        <section className="mt-6 rounded-xl border border-line bg-surface p-4">
          <p className="text-sm font-semibold">No live list letters these boards</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">
            {unlettered.map((comp) => comp.name).join(", ")}{" "}
            {unlettered.length === 1 ? "has a guide here, but" : "have guides here, but"} the
            latest read found no list that letters the same unit list. They keep their
            guides and print no letter, instead of borrowing a verdict for a different
            board.
          </p>
        </section>
      ) : null}

      {placementPicks.length > 0 ? (
        <section className="mt-6 overflow-hidden rounded-xl border border-line">
          <div className="border-b border-line bg-raised/40 px-3 py-2">
            <p className="text-sm font-semibold">tactics.tools — by average placement</p>
            <p className="mt-0.5 text-[11px] text-muted">
              Patch {metaRead.patch}, read {metaRead.asOf}. This list ranks boards rather
              than lettering them, so it adds no tier letter here. Units and numbers are as
              printed.
            </p>
          </div>
          <ul className="divide-y divide-line/60">
            {placementPicks.map((pick) => (
              <li
                key={pick.name}
                className="flex flex-wrap items-baseline gap-x-3 gap-y-1 bg-surface px-3 py-2 text-[12px]"
              >
                <a
                  href={pick.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold hover:text-accent"
                >
                  {pick.name}
                </a>
                <span className="text-muted">{pick.units.slice(0, 5).join(" · ")}</span>
                <span className="ml-auto text-muted">
                  avg <span className="stat-value text-fg/90">{pick.avgPlace.toFixed(2)}</span>
                </span>
                <span className="text-muted">
                  top 4 <span className="stat-value text-fg/90">{pick.top4}</span>
                </span>
                <span className="text-muted">
                  win <span className="stat-value text-fg/90">{pick.win}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {comps.length === 0 ? (
        <div className="mt-6">
          <DataNote>
            No Set {site.setNumber} comps are published yet. The meta stays open: comps
            appear here once the crawler has Set 19 boards to classify, and the Set 19
            roster is on the{" "}
            <Link href="/set-19" className="text-accent hover:underline">
              reference pages
            </Link>
            . Nothing is copied over from Set 18.
          </DataNote>
        </div>
      ) : null}

      <div className="mt-8 space-y-3">
        <DataNote>{METHODOLOGY.assignment}</DataNote>
        <DataNote>{METHODOLOGY.confidence}</DataNote>
        <DataNote>
          The tier is consensus, but the numbers under each card are ours: they come from
          boards in our own crawl once a comp has enough of them, and a comp without a
          sample says so instead of borrowing someone else&apos;s figure.
        </DataNote>
      </div>
    </>
  );
}

export default async function CompsPage() {
  const comps = await listComps();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Set19LaunchBand />

      <header className="py-10">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Set {site.setNumber} · patch {site.currentPatch}
          </p>
          <DataAsOf stats={comps.map((comp) => comp.visibleStats)} />
        </div>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Meta</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          {comps.length === 0
            ? `No Set ${site.setNumber} comps are published yet. The tier list is open and will fill once the crawler has boards to classify — it is not being seeded with Set 18 boards.`
            : `${comps.length} guides plus ${sitePicks.length} boards that other lists rate, banded S to C by the 12 December 2026 read of TFT Academy and Mobalytics. Every site's verdict is printed next to the score, because an average you cannot audit is just an opinion with decimals. The numbers under each card are ours.`}
        </p>
      </header>

      <CompViewTabs active="board" />

      <BoardView comps={comps} />

      {comps.length > 0 ? (
        <p className="mt-6 text-sm text-muted">
          Every comp with a guide has one — preconditions, the leave signal, and where the
          guide is wrong. The dashed cards are other sites&apos; boards, not ours.{" "}
          <Link
            href={`/meta/${comps[0]?.slug ?? ""}`}
            className="font-semibold text-accent hover:underline"
          >
            Start with the top one
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}
