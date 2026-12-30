import type { Metadata } from "next";
import Link from "next/link";

import { AssetImage } from "@/components/asset-image";
import { CompGuide, TierSources, compareComps, compTier, filterComps, type MetaQuery } from "@/components/comp-filters";
import { DataAsOf } from "@/components/data-as-of";
import { Glyph, Tag } from "@/components/glyph";
import { ItemIcon } from "@/components/item-icon";
import {
  externalReads,
  metaBriefs,
  metaRead,
  type ExternalRead,
  type MetaBrief,
} from "@/content/meta-read-set-19";
import { set19UnitIndex } from "@/content/set-19-catalogue";
import { site } from "@/content/site";
import type { BoardUnit, Tier } from "@/content/types";
import { COST_BORDER } from "@/lib/costs";
import { META_STATS_PATCH, TIER_ORDER, listComps, type CompListItem } from "@/lib/data";
import { classNames, formatDate, formatGames, formatPercent, formatPlace } from "@/lib/format";

export const metadata: Metadata = {
  title: "Meta",
  description: `Set ${site.setNumber} patch ${META_STATS_PATCH} tier list, ranked by our crawled Master+ games and checked against other meta sites.`,
  alternates: { canonical: "/meta" },
};

export const revalidate = 300;

const BAND: Record<Tier, string> = {
  S: "bg-tier-s text-[#241a04]",
  A: "bg-tier-a text-[#04241a]",
  B: "bg-tier-b text-[#041a2c]",
  C: "bg-tier-c text-[#12161d]",
};

const LETTER_VALUE: Record<string, number> = { S: 4, A: 3, B: 2, C: 1 };

function agreementFor(
  tier: Tier,
  reads: ExternalRead[],
): { label: string; tone: "good" | "accent" | "muted" } {
  const letters = reads
    .map((read) => (read.tier ? LETTER_VALUE[read.tier] : undefined))
    .filter((value): value is number => value !== undefined);
  if (letters.length === 0) {
    if (reads.length > 0) return { label: "Placement only", tone: "muted" };
    return { label: "No 19.1 read", tone: "muted" };
  }
  const mean = letters.reduce((sum, value) => sum + value, 0) / letters.length;
  const gap = mean - (LETTER_VALUE[tier] ?? 0);
  if (gap > 0.5) return { label: "Sites higher", tone: "accent" };
  if (gap < -0.5) return { label: "Sites lower", tone: "accent" };
  return { label: "Agrees", tone: "good" };
}

const unitIndex = set19UnitIndex();
const sourceAsOf = new Map(metaRead.sites.map((source) => [source.name, source.asOf]));

function initials(label: string): string {
  const words = label
    .replace(/^SET\d+_/i, "")
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "?";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]![0] ?? ""}${words[1]![0] ?? ""}`.toUpperCase();
}

function UnitPortrait({ unit, size = 36 }: { unit: BoardUnit; size?: number }) {
  const px = `${size}px`;
  return (
    <span
      title={`${unit.name ?? unit.id}${unit.cost === null ? "" : ` · ${unit.cost}c`}`}
      style={{ width: px, height: px }}
      className="block shrink-0"
    >
      <AssetImage
        src={unit.imageUrl}
        width={size}
        height={size}
        style={{ width: px, height: px }}
        className={classNames(
          "rounded-md border-2 bg-raised object-cover",
          COST_BORDER[unit.cost ?? 0] ?? "border-line",
        )}
        fallback={
          <span
            aria-hidden
            style={{ width: px, height: px }}
            className={classNames(
              "flex items-center justify-center rounded-md border-2 bg-raised text-[10px] font-bold uppercase tracking-tight text-fg/80",
              COST_BORDER[unit.cost ?? 0] ?? "border-line",
            )}
          >
            {initials(unit.name ?? unit.id)}
          </span>
        }
      />
    </span>
  );
}

function EarlyUnit({ id }: { id: string }) {
  const unit = unitIndex.get(id);
  const imageUrl = unit?.imageUrl ?? null;
  const name = unit?.name ?? id;
  return (
    <span title={name} className="block shrink-0">
      <AssetImage
        src={imageUrl}
        width={20}
        height={20}
        style={{ width: "20px", height: "20px" }}
        className="rounded border border-line bg-surface object-cover"
        fallback={
          <span
            aria-hidden
            style={{ width: "20px", height: "20px" }}
            className="flex items-center justify-center rounded border border-dashed border-line bg-surface text-[7px] font-bold uppercase text-muted"
          >
            {initials(name)}
          </span>
        }
      />
    </span>
  );
}

function GoalTag({ goal }: { goal: MetaBrief["goal"] }) {
  return goal === "first" ? (
    <Tag icon="crown" tone="accent" title="Play to win the lobby">
      First
    </Tag>
  ) : (
    <Tag icon="shield" tone="good" title="Built for a reliable top 4">
      Top 4
    </Tag>
  );
}

function CompCard({
  comp,
  brief,
  rank,
}: {
  comp: CompListItem;
  brief: MetaBrief;
  rank: number;
}) {
  const stats = comp.visibleStats;
  const keyItems = comp.visibleItemPriority.slice(0, 3);
  const rating = compTier(comp);
  const reads = externalReads[comp.slug] ?? [];
  const agreement = agreementFor(rating, reads);

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-lg border border-line bg-raised/40 p-3 transition-colors hover:border-accent/50 hover:bg-raised/70">
      <Link href={`/meta/${comp.slug}`} className="flex flex-1 flex-col">
      <div className="flex items-start gap-2">
        <span
          className={classNames(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-sm font-black",
            BAND[rating],
          )}
          title={stats ? `Data tier ${rating} · overall rank #${rank}` : `Editorial tier ${rating}`}
        >
          {rating}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold group-hover:text-accent">
            <span className="mr-1 text-[10px] font-normal text-muted">#{rank}</span>
            {comp.name}
          </p>
          <TierSources comp={comp} />
          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-fg/80">
            <Glyph name="target" size={11} className="text-accent" />
            <span className="truncate" title={brief.winCondition}>
              {brief.winCondition}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        <GoalTag goal={brief.goal} />
        <Tag icon="clock" title="Early game plan">
          {brief.earlyPlan}
        </Tag>
        <span className="ml-auto text-[10px] text-muted">{comp.playstyle}</span>
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1">
        {comp.visibleBoard.slice(0, 8).map((unit) => (
          <UnitPortrait key={unit.id} unit={unit} />
        ))}
      </div>

      <div className="mt-2 flex items-center gap-1.5">
        <span className="flex items-center gap-1 text-[10px] uppercase tracking-wide text-muted">
          <Glyph name="bolt" size={11} />
          <span className="hidden sm:inline">Start</span>
        </span>
        <span className="flex items-center gap-0.5">
          {brief.earlyUnits.map((id) => (
            <EarlyUnit key={id} id={id} />
          ))}
        </span>
      </div>

      <ul className="mt-2 space-y-0.5">
        {keyItems.map((entry) => (
          <li
            key={entry.unitId}
            className="flex items-center gap-1 text-[10px] text-muted"
            title={`${entry.unitName ?? entry.unitId}: ${entry.chain
              .map((item) => item.name ?? item.id)
              .join(", ")}`}
          >
            <span className="w-14 shrink-0 truncate">{entry.unitName ?? entry.unitId}</span>
            <span className="flex items-center gap-0.5">
              {entry.chain.slice(0, 3).map((item, index) => (
                <ItemIcon key={`${item.id}-${index}`} item={item} size={15} />
              ))}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-1 border-t border-line/60 pt-2 text-[10px] text-muted">
        <span className="uppercase tracking-wide">Sites</span>
        {reads.map((read, index) => (
          <span
            key={`${read.site}-${index}`}
            title={`${read.site} · checked ${sourceAsOf.get(read.site) ?? metaRead.asOf}${read.note ? ` · ${read.note}` : ""}`}
            className="rounded border border-line/60 px-1 py-[1px] text-[9px] leading-tight"
          >
            {read.site}{" "}
            <span className="font-semibold text-fg/80">
              {read.tier ?? (read.placement !== undefined ? formatPlace(read.placement) : "—")}
            </span>
          </span>
        ))}
        {reads.length === 0 ? <span className="text-muted/70">no 19.1 read</span> : null}
        {reads.length === 1 ? <span className="text-muted/70">1 source</span> : null}
        <Tag
          icon={agreement.tone === "good" ? "check" : "info"}
          tone={agreement.tone}
          className="ml-auto"
          title="Our data band against the mean of the other sites' letters (agree = within half a band)"
        >
          {agreement.label}
        </Tag>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted">
        {stats ? (
          <>
            <span className="inline-flex items-center gap-1" title="Top 4 rate">
              Top 4 <span className="stat-value text-fg/90">{formatPercent(stats.top4Rate)}</span>
            </span>
            <span className="inline-flex items-center gap-1" title="Average place">
              Avg <span className="stat-value text-fg/90">{formatPlace(stats.avgPlace)}</span>
            </span>
            <span className="inline-flex items-center gap-1" title="Win rate">
              Win
              <span className="stat-value text-fg/90">{formatPercent(stats.winRate)}</span>
            </span>
            <span>{formatGames(stats.games)} boards</span>
          </>
        ) : (
          <span className="inline-flex items-center gap-1 text-muted/70">
            <Glyph name="dots" size={10} />
            Editorial tier · no sample
          </span>
        )}
        {stats ? (
          <span
            className="ml-auto inline-flex items-center gap-1"
            title={`Wilson 95% lower bound of top-4 rate: ${formatPercent(stats.top4CiLow)}`}
          >
            <Glyph name="star" size={10} />
            CI {formatPercent(stats.top4CiLow)}
          </span>
        ) : null}
      </div>
      </Link>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 border-t border-line pt-1 text-xs text-muted">
        <span>{stats ? comp.statsSource === "crawl" ? "Master+ crawl" : "Editorial snapshot" : "Editorial"}
          {stats && Number.isFinite(Date.parse(stats.computedAt)) ? ` · ${formatDate(stats.computedAt)}` : null}
        </span>
        <CompGuide comp={comp} />
      </div>
    </article>
  );
}

function BandSection({
  tier,
  comps,
  ranks,
}: {
  tier: Tier;
  comps: CompListItem[];
  ranks: Map<string, number>;
}) {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line">
      <div className="flex">
        <div
          className={classNames(
            "flex w-10 shrink-0 flex-col items-center justify-center gap-1 sm:w-16",
            BAND[tier],
          )}
        >
          <span className="text-2xl font-black leading-none sm:text-4xl">{tier}</span>
          <span className="text-[9px] font-bold opacity-70">{comps.length}</span>
        </div>
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 bg-surface p-2.5 sm:grid-cols-2 xl:grid-cols-3">
          {comps.map((comp) => {
            const brief = metaBriefs[comp.slug];
            if (!brief) return null;
            return (
              <CompCard
                key={comp.slug}
                comp={comp}
                brief={brief}
                rank={ranks.get(comp.slug) ?? 0}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

const PAGE_SIZE = 6;

export default async function CompsPage({ searchParams }: { searchParams: MetaQuery }) {
  const comps = await listComps();
  const briefed = comps.filter((comp) => metaBriefs[comp.slug]).sort((a, b) =>
    TIER_ORDER.indexOf(compTier(a)) - TIER_ORDER.indexOf(compTier(b)) || compareComps(a, b)
  );
  const readDate = formatDate(metaRead.asOf);
  const ranks = new Map(briefed.map((comp, index) => [comp.slug, index + 1]));
  const query = await searchParams;
  const { comps: filtered, controls, current } = filterComps(briefed, query, "board");
  const pages = Math.ceil(filtered.length / PAGE_SIZE);
  const requested = typeof query.page === "string" ? Number(query.page) : 1;
  const page = Number.isInteger(requested) && requested > 0 && requested <= pages ? requested : 1;
  const start = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <header className="py-8">
        <div className="flex flex-wrap items-center gap-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            <Glyph name="flame" size={13} />
            Set {site.setNumber} · patch {META_STATS_PATCH}
          </p>
          <DataAsOf comps={briefed} />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold sm:text-4xl">Meta</h1>
          <div className="flex flex-wrap items-center gap-1.5 text-muted">
            <Tag icon="crown" tone="accent">
              First
            </Tag>
            <Tag icon="shield" tone="good">
              Top 4
            </Tag>
            <Tag icon="target">Win</Tag>
            <Tag icon="clock">Plan</Tag>
            <Tag icon="swords">Items</Tag>
            <Tag icon="bolt">Start</Tag>
          </div>
        </div>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Glyph name="book" size={12} />
            {briefed.length} comps
          </span>
          <span className="inline-flex items-center gap-1">
            <Glyph name="clock" size={12} />
            Archived source comparison · patch {metaRead.patch} · {readDate} · {metaRead.sites.length} sites
          </span>
        </p>
      </header>

      <p className="mb-3 flex flex-wrap justify-between gap-2 text-xs text-muted">
        <span>Tiers use the top-4 confidence floor. No sample? The tier is editorial.</span>
        <Link href={`/patch/${site.currentPatch}`} className="font-semibold text-accent hover:underline">Patch {site.currentPatch} notes →</Link>
      </p>
      {controls}

      {TIER_ORDER.map((tier) => {
        const entries = visible.filter((comp) => compTier(comp) === tier);
        if (entries.length === 0) return null;
        return <BandSection key={tier} tier={tier} comps={entries} ranks={ranks} />;
      })}

      {pages > 1 ? (
        <nav aria-label="Comp pages" className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-muted">Showing {start + 1}–{start + visible.length} of {filtered.length}</span>
          {Array.from({ length: pages }, (_, index) => {
            const number = index + 1;
            const params = new URLSearchParams();
            if (current.tier) params.set("tier", current.tier);
            if (current.style) params.set("style", current.style);
            if (number > 1) params.set("page", String(number));
            return (
              <Link
                key={number}
                href={params.size ? `/meta?${params}` : "/meta"}
                prefetch={false}
                aria-label={`Page ${number}`}
                aria-current={page === number ? "page" : undefined}
                data-active={page === number}
                className="chip min-h-11 min-w-11 justify-center"
              >
                {number}
              </Link>
            );
          })}
        </nav>
      ) : null}

      <details className="group mt-4 rounded-xl border border-line bg-surface px-3 py-2.5">
        <summary className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted marker:content-none hover:text-fg">
          <Glyph name="info" size={12} /> Method &amp; sources
        </summary>
        <div className="mt-2 space-y-2 text-[12px] text-muted">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Tag icon="chart">Ranking</Tag>
            <span>
              Wilson 95% lower bound of the top-4 rate over our crawled EUW + KR Master+
              boards, patch {META_STATS_PATCH}. Bands: S ≥ 55% · A ≥ 50% · B ≥ 43% ·
              C below.
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Tag icon="crown" tone="accent">
              First
            </Tag>
            <span>win the lobby</span>
            <Tag icon="shield" tone="good">
              Top 4
            </Tag>
            <span>reliable placement</span>
            <Tag icon="shield">Sites</Tag>
            <span>
              agree = mean other-site letter within half a band; higher / lower = more
              than half a band apart. Only 19.1 reads count; a list that has moved to
              19.2b keeps its last 19.1 read, dated beside its name.
            </span>
          </p>
          <ul className="space-y-1">
            {metaRead.sites.map((source) => (
              <li key={source.name} className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-accent hover:underline"
                >
                  <Glyph name="arrow" size={10} />
                  {source.name}
                </a>
                <span className="text-[11px]">
                  {source.publishes === "letters" ? "letters" : "placement"} · checked{" "}
                  {formatDate(source.asOf)} · {source.note}
                </span>
              </li>
            ))}
          </ul>
          <p>
            R&amp;B Sona is a data pick: our crawl found Sona + Rell boards at 69% top 4 on
            17 Dec, while the 19.1 lists either missed it or rated it A. Checked again on
            26 Dec: TFT Academy and tactics.tools now show patch 19.2b and Mobalytics
            returns HTTP 403, so this read keeps each list&apos;s last 19.1 verdict with
            its date rather than inventing a new one. Where our data disagrees: it is
            higher than the sites on Renegade Qiyana and Gu Feng Fast 9, and lower on
            Hyperpop Reroll, Juggernaut Ashe and Renata Guards.
          </p>
          <p className="flex flex-wrap gap-x-2 gap-y-1">
            <Link href="/about" className="inline-flex items-center gap-1 text-accent hover:underline">
              <Glyph name="book" size={10} /> Method
            </Link>
          </p>
        </div>
      </details>
    </div>
  );
}
