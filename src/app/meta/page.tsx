import type { Metadata } from "next";
import Link from "next/link";

import { AssetImage } from "@/components/asset-image";
import { CompGuide, editorialTier, filterComps, type MetaQuery } from "@/components/comp-filters";
import { CompViewTabs } from "@/components/comp-view-tabs";
import { DataAsOf } from "@/components/data-as-of";
import { DegradedDataBanner } from "@/components/degraded-data-banner";
import { Glyph, Tag } from "@/components/glyph";
import { ItemIcon } from "@/components/item-icon";
import { metaBriefs, metaRead } from "@/content/meta-read-set-19";
import { site } from "@/content/site";
import type { BoardUnit, Tier } from "@/content/types";
import { COST_BORDER } from "@/lib/costs";
import { META_STATS_PATCH, TIER_ORDER, listComps, type CompListItem } from "@/lib/data";
import { loadDataHealth } from "@/lib/data-health";
import { sortByDisplayedTier, tierComps, tierLabel, type TierInfo } from "@/lib/tiering";
import { classNames, formatDate, formatGames, formatPercent, formatPlace } from "@/lib/format";

export const metadata: Metadata = {
  title: "Meta",
  description: `Set ${site.setNumber} patch ${META_STATS_PATCH} tier list, ranked by our crawled Master+ games and checked against other meta sites.`,
  alternates: { canonical: "/meta" },
};

export const revalidate = 300;

const BADGE: Record<Tier, string> = {
  S: "h-8 w-8 text-base bg-tier-s text-[#241a04]",
  A: "h-7 w-7 text-sm bg-tier-a text-[#04241a]",
  B: "h-6 w-6 text-xs bg-tier-b text-[#041a2c]",
  C: "h-5 w-5 text-[10px] bg-tier-c text-[#12161d]",
};

const BAND_SECTION: Record<Tier, string> = {
  S: "border-tier-s/45 bg-tier-s/[0.045]",
  A: "border-tier-a/40 bg-tier-a/[0.04]",
  B: "border-tier-b/35 bg-tier-b/[0.035]",
  C: "border-tier-c/25 bg-tier-c/[0.025]",
};

const BAND_HEADER: Record<Tier, string> = {
  S: "border-tier-s/30 bg-tier-s/10 text-tier-s",
  A: "border-tier-a/25 bg-tier-a/10 text-tier-a",
  B: "border-tier-b/20 bg-tier-b/10 text-tier-b",
  C: "border-tier-c/20 bg-tier-c/10 text-tier-c",
};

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

function UnitPortrait({ unit, size = 20 }: { unit: BoardUnit; size?: number }) {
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
          "rounded border-2 bg-raised object-cover",
          COST_BORDER[unit.cost ?? 0] ?? "border-line",
        )}
        fallback={
          <span
            aria-hidden
            style={{ width: px, height: px }}
            className={classNames(
              "flex items-center justify-center rounded border-2 bg-raised text-[7px] font-bold uppercase tracking-tight text-fg/80",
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

function CompRow({
  comp,
  rank,
  info,
}: {
  comp: CompListItem;
  rank: number;
  info: TierInfo;
}) {
  const stats = comp.visibleStats;
  const keyItems = comp.visibleItemPriority.flatMap((entry) => entry.chain).slice(0, 3);
  const editorial = editorialTier(comp);
  const brief = metaBriefs[comp.slug];
  const rating = info.tier;

  return (
    <article className="group min-w-0 rounded-md border border-line/70 bg-surface/85 px-2 py-1.5 transition-colors hover:border-accent/40 hover:bg-raised/60">
      <div className="flex items-start gap-1.5">
        <span
          className={classNames(
            "flex shrink-0 items-center justify-center rounded font-black leading-none",
            BADGE[rating],
          )}
          title={
            info.status === "low-sample"
              ? `Low sample: ${formatGames(info.games)} games`
              : `${info.status === "provisional" ? "Provisional" : "Data"} tier ${rating} · qualified #${info.rank}`
          }
        >
          {rating}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="shrink-0 text-[10px] tabular-nums text-muted">#{rank}</span>
            <Link
              href={`/meta/${comp.slug}`}
              title={brief?.winCondition ?? comp.summary}
              className="truncate text-xs font-semibold hover:text-accent"
            >
              {comp.name}
            </Link>
            <span
              className="shrink-0 rounded border border-line px-1 text-[9px] leading-tight text-muted"
              title={`Editorial tier ${editorial} · ${comp.patch} read`}
            >
              Ed {editorial}
            </span>
            {info.status === "provisional" ? (
              <span
                className="shrink-0 rounded bg-amber-400/15 px-1 text-[9px] font-semibold leading-tight text-amber-300"
                title="10–19 games: provisional tier"
              >
                provisional
              </span>
            ) : null}
            {info.status === "low-sample" ? (
              <span className="shrink-0 rounded bg-tier-c/15 px-1 text-[9px] font-semibold leading-tight text-tier-c">
                Low sample
              </span>
            ) : null}
            <span className="ml-auto flex shrink-0 items-center">
              <CompGuide comp={comp} compact />
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-muted">
            <span className="flex items-center -space-x-1" aria-label="Key units">
              {comp.visibleBoard.slice(0, 4).map((unit) => (
                <UnitPortrait key={unit.id} unit={unit} size={20} />
              ))}
            </span>
            <span className="flex items-center gap-0.5" aria-label="Key items">
              {keyItems.map((item, index) => (
                <ItemIcon key={`${item.id}-${index}`} item={item} size={16} />
              ))}
            </span>
            <span className="ml-auto flex flex-wrap items-center gap-x-1.5 gap-y-0.5 tabular-nums">
              {stats ? (
                <>
                  <span title="Top 4 rate">
                    T4 <strong className="font-semibold text-fg/90">{formatPercent(stats.top4Rate)}</strong>
                  </span>
                  <span title="Average place">
                    Avg <strong className="font-semibold text-fg/90">{formatPlace(stats.avgPlace)}</strong>
                  </span>
                  <span title="Win rate">
                    Win <strong className="font-semibold text-fg/90">{formatPercent(stats.winRate)}</strong>
                  </span>
                  <span title="Games">{formatGames(stats.games)}g</span>
                  {info.status === "low-sample" ? (
                    <span title="Fewer than 10 games: not ranked">Low sample</span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-0.5"
                      title={`Wilson 95% lower bound of top-4 rate: ${formatPercent(stats.top4CiLow)}`}
                    >
                      <Glyph name="star" size={9} />
                      CI {formatPercent(stats.top4CiLow)}
                    </span>
                  )}
                </>
              ) : (
                <span title="No games for this comp in this scope">Low sample · no sample</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function BandSection({
  tier,
  comps,
  ranks,
  tiers,
}: {
  tier: Tier;
  comps: CompListItem[];
  ranks: Map<string, number>;
  tiers: Map<string, TierInfo>;
}) {
  return (
    <section className={classNames("mt-2.5 overflow-hidden rounded-lg border", BAND_SECTION[tier])}>
      <div className={classNames("flex items-center gap-2 border-b px-2.5 py-1", BAND_HEADER[tier])}>
        <span className="text-sm font-black leading-none sm:text-base">{tierLabel(tier)}</span>
        <span className="ml-auto rounded-full border border-current/30 px-1.5 py-0.5 text-[10px] font-bold leading-none">
          {comps.length}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-1.5 p-1.5 md:grid-cols-2">
        {comps.map((comp) => (
          <CompRow
            key={comp.slug}
            comp={comp}
            rank={ranks.get(comp.slug) ?? 0}
            info={tiers.get(comp.slug)!}
          />
        ))}
      </div>
    </section>
  );
}

export default async function CompsPage({ searchParams }: { searchParams: MetaQuery }) {
  const query = await searchParams;
  const all = await listComps();
  const tiers = tierComps(all);
  const comps = sortByDisplayedTier(all, tiers);
  const readDate = formatDate(metaRead.asOf);
  const ranks = new Map(comps.map((comp, index) => [comp.slug, index + 1]));
  const { comps: filtered, controls, current } = filterComps(comps, query, "board");
  const health = await loadDataHealth(site.setNumber, META_STATS_PATCH);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-line py-2.5">
        <div className="flex items-baseline gap-2">
          <h1 className="text-xl font-semibold leading-none sm:text-2xl">Meta</h1>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Set {site.setNumber} · patch {META_STATS_PATCH}
          </p>
        </div>
        <DataAsOf comps={comps} />
        <div className="ml-auto">
          <CompViewTabs active="board" tier={current.tier} style={current.style} />
        </div>
      </header>

      <div className="mt-3">
        <DegradedDataBanner health={health} />
      </div>

      {controls}

      {TIER_ORDER.map((tier) => {
        const entries = filtered.filter((comp) => (tiers.get(comp.slug)?.tier ?? "C") === tier);
        if (entries.length === 0) return null;
        return <BandSection key={tier} tier={tier} comps={entries} ranks={ranks} tiers={tiers} />;
      })}

      <details className="group mt-3 rounded-xl border border-line bg-surface px-3 py-2.5">
        <summary className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted marker:content-none hover:text-fg">
          <Glyph name="info" size={12} /> Method &amp; sources
        </summary>
        <div className="mt-2 space-y-2 text-[12px] text-muted">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Tag icon="chart">Ranking</Tag>
            <span>
              Wilson 95% lower bound of the top-4 rate over our crawled EUW + KR Master+
              boards, patch {META_STATS_PATCH}. A comp needs at least 10 games for a
              measured tier; 10–19 games is marked provisional. Qualified comps are
              ordered by top-4 floor, then average place, then name, and split into
              relative bands: S top 2, A next 4, B next 8, C the rest. If the qualified
              pool reaches 25 comps, the bands switch to percentages: S top 12%, A next
              28%, B next 38%. Comps with fewer than 10 games are C with a Low sample
              mark. The editorial tier is a small secondary tag only.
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
            <Glyph name="clock" size={11} />
            <span>
              Archived source comparison · patch {metaRead.patch} · {readDate} ·{" "}
              {metaRead.sites.length} sites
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
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <Link href="/about" className="inline-flex items-center gap-1 text-accent hover:underline">
              <Glyph name="book" size={10} /> Method
            </Link>
            <Link
              href={`/patch/${site.currentPatch}`}
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              <Glyph name="book" size={10} /> Patch {site.currentPatch} notes
            </Link>
          </p>
        </div>
      </details>
    </div>
  );
}
