import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { AssetImage } from "@/components/asset-image";
import { DataNote } from "@/components/data-note";
import { Glyph, type GlyphName, Tag } from "@/components/glyph";
import { ItemIcon } from "@/components/item-icon";
import { site } from "@/content/site";
import {
  analyseBoards,
  type PatternSample,
  type ResolvedUnit,
  type UnitPairPattern,
  type UnitTrioPattern,
} from "@/lib/analysis";
import { classNames, formatDate, formatPercent, formatPlace } from "@/lib/format";

/**
 * AInalyses — what the crawled boards say, mined rather than guessed.
 *
 * Forced dynamic for the same reason the leaderboard is: every number is a
 * database aggregate whose answer changes as the crawler runs, and a prerendered
 * build would freeze whatever the build machine happened to see. The study is a
 * small materialised snapshot and is kept for two minutes per isolate.
 *
 * The view is split into four server-rendered tabs so one request renders only
 * the rows a reader is looking at. The tabs are plain links (?tab=items), which
 * keeps the page small and works without JavaScript.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AInalyses",
  description: `Pattern mining over every crawled Set ${site.setNumber} TFT board: unit stats, item stats with best holders, the unit pairs and trios that place best together, and active trait tiers — each with its sample size.`,
  alternates: { canonical: "/ainalyses" },
};

const TABS = [
  { id: "units", label: "Units", icon: "users" },
  { id: "items", label: "Item stats", icon: "swords" },
  { id: "combos", label: "Unit combos", icon: "layers" },
  { id: "traits", label: "Traits", icon: "spark" },
] as const satisfies ReadonlyArray<{ id: string; label: string; icon: GlyphName }>;

type TabId = (typeof TABS)[number]["id"];

function isTab(value: string | undefined): value is TabId {
  return TABS.some((tab) => tab.id === value);
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card px-3 py-2.5">
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="stat-value mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

/** Positive is a better finish, so the sign is shown rather than implied. */
function formatGain(value: number): string {
  if (value === 0) return "0.00";
  return `${value > 0 ? "+" : "−"}${Math.abs(value).toFixed(2)}`;
}

function StatCell({
  label,
  value,
  tone,
  title,
}: {
  label: string;
  value: string;
  tone?: "good" | "bad";
  title?: string;
}) {
  return (
    <span className="flex flex-col items-end leading-tight" title={title}>
      <span
        className={classNames(
          "stat-value text-xs font-semibold",
          tone === "good" ? "text-good" : tone === "bad" ? "text-bad" : "text-fg/80",
        )}
      >
        {value}
      </span>
      <span className="text-[9px] uppercase tracking-wider text-muted">{label}</span>
    </span>
  );
}

/** A catalogue name, or the raw id — never an invented label. */
function Name({ value, id }: { value: string | null; id: string }) {
  if (value) return <>{value}</>;
  return <span className="font-mono text-[11px] text-muted/70">{id}</span>;
}

function Tile({ unit, size = 24 }: { unit: ResolvedUnit; size?: number }) {
  return (
    <span
      title={unit.name ?? `${unit.id} — not in the set catalogue`}
      style={{ width: size, height: size }}
      className="block overflow-hidden rounded border border-line bg-surface"
    >
      <AssetImage
        src={unit.imageUrl}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        fallback={
          <span
            style={{ width: size, height: size }}
            className="flex items-center justify-center text-[8px] text-muted"
          >
            {unit.id.slice(-3)}
          </span>
        }
      />
    </span>
  );
}

/**
 * One mined row. Every table on this page is the same five facts — what, how
 * many, average finish, finish against the sample average, top-4 share — so they
 * share one row rather than four nearly identical ones.
 */
function PatternRow({
  rank,
  leading,
  title,
  subtitle,
  pattern,
  sampleLabel,
}: {
  rank: number;
  leading: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  pattern: PatternSample;
  sampleLabel: string;
}) {
  return (
    <li className="card flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2">
      <span className="w-5 shrink-0 text-right text-[11px] tabular-nums text-muted">{rank}</span>
      <span className="flex shrink-0 items-center gap-1.5">{leading}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm">{title}</span>
        {subtitle ? (
          <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-muted">
            {subtitle}
          </span>
        ) : null}
      </span>
      <span className="flex shrink-0 flex-wrap items-end justify-end gap-3">
        <StatCell label={sampleLabel} value={pattern.sample.toLocaleString("en-GB")} />
        <StatCell label="avg" value={formatPlace(pattern.avgPlace)} />
        <StatCell
          label="vs avg"
          value={formatGain(pattern.placeGain)}
          tone={pattern.placeGain > 0 ? "good" : pattern.placeGain < 0 ? "bad" : undefined}
        />
        <StatCell label="top 4" value={formatPercent(pattern.top4Rate, 0)} />
      </span>
    </li>
  );
}

function Section({
  title,
  dek,
  children,
}: {
  title: string;
  dek: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">{dek}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function ComboRow({
  rank,
  pattern,
  units,
  kind,
}: {
  rank: number;
  pattern: UnitPairPattern | UnitTrioPattern;
  units: ResolvedUnit[];
  kind: "pair" | "trio";
}) {
  return (
    <PatternRow
      rank={rank}
      leading={
        <>
          {units.map((unit, position) => (
            <span key={unit.id} className="flex items-center gap-1.5">
              {position > 0 ? (
                <span aria-hidden className="text-[10px] text-muted">
                  +
                </span>
              ) : null}
              <Tile unit={unit} />
            </span>
          ))}
        </>
      }
      title={
        <>
          {units.map((unit, position) => (
            <span key={unit.id}>
              {position > 0 ? <span className="text-muted">{kind === "pair" ? " & " : ", "}</span> : null}
              <Name value={unit.name} id={unit.id} />
            </span>
          ))}
        </>
      }
      subtitle={
        <>
          <span className="stat-value text-fg/80">{formatPercent(pattern.overlap, 0)}</span>
          <span>{kind === "pair" ? "of boards with either" : "of boards with any of the three"}</span>
          <span aria-hidden>·</span>
          <span>vs solo avg</span>
          <span
            className={classNames(
              "stat-value",
              pattern.togetherGain > 0
                ? "text-good"
                : pattern.togetherGain < 0
                  ? "text-bad"
                  : "text-fg/80",
            )}
          >
            {formatGain(pattern.togetherGain)}
          </span>
        </>
      }
      pattern={pattern}
      sampleLabel="boards"
    />
  );
}

export default async function AInalysesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const tab: TabId = isTab(params.tab) ? params.tab : "units";
  const analysis = await analyseBoards(site.setNumber);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <nav className="pt-6 text-xs text-muted">
        <Link href="/meta" className="hover:text-accent">
          Meta
        </Link>
        <span className="px-2">/</span>
        <span className="text-fg/70">AInalyses</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Pattern mining · Set {site.setNumber}
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">AInalyses</h1>
        <p className="mt-3 flex flex-wrap items-center gap-1.5">
          <Tag icon="spark" tone="accent">counted, not predicted</Tag>
          <Tag icon="users">units · pairs · trios</Tag>
          <Tag icon="swords">items</Tag>
          <Tag icon="layers">traits</Tag>
        </p>
        {analysis.kind === "ok" ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="chip">set {analysis.summary.setNumber}</span>
            <span className="chip">
              {analysis.summary.patches.length > 0
                ? `patch ${analysis.summary.patches.join(", ")}`
                : "patch unknown"}
            </span>
            <span className="chip">{analysis.summary.matches.toLocaleString("en-GB")} matches</span>
            <span className="chip">
              {analysis.summary.boards.toLocaleString("en-GB")} boards
            </span>
            <span className="chip" title="When the crawler last mined this snapshot">
              snapshot {formatDate(analysis.summary.computedAt)}
            </span>
          </div>
        ) : null}
      </header>

      {analysis.kind === "unavailable" ? (
        <div className="mt-6">
          <DataNote>
            No crawl data is attached here. AInalyses reads the crawler&apos;s Postgres, and
            nothing is connected to it in this environment — so there are no boards to mine.
            Run the crawler against a database, or open this page where{" "}
            <code className="text-fg/70">DATABASE_URL</code> is set, and the patterns fill in.
            Nothing is estimated in the meantime.
          </DataNote>
        </div>
      ) : analysis.kind === "not-materialised" ? (
        <div className="mt-6">
          <DataNote>
            The database is connected but has never mined Set {site.setNumber}. AInalyses
            reads a snapshot the crawler materialises, not the raw boards — run{" "}
            <code className="text-fg/70">npm run crawl -- patterns</code>, or let the crawl
            loop reach its aggregation timer, and the patterns fill in. Nothing is estimated
            in the meantime.
          </DataNote>
        </div>
      ) : analysis.summary.boards === 0 ? (
        <div className="mt-6">
          <DataNote>
            The database is connected but has no crawled boards for Set {site.setNumber} yet.
            Patterns appear once <code className="text-fg/70">npm run crawl -- once</code> has
            fetched matches for this set; there is nothing to report before that, and zeroes
            would read as measurements.
          </DataNote>
        </div>
      ) : (
        <>
          <section className="mt-6">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <Stat label="Boards" value={analysis.summary.boards.toLocaleString("en-GB")} />
              <Stat label="Matches" value={analysis.summary.matches.toLocaleString("en-GB")} />
              <Stat label="Avg place" value={formatPlace(analysis.summary.avgPlace)} />
              <Stat label="Top 4" value={formatPercent(analysis.summary.top4Rate, 0)} />
              <Stat
                label="Units / items"
                value={`${analysis.summary.unitsSeen} / ${analysis.summary.itemsSeen}`}
              />
            </div>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
              <Glyph name="info" size={11} /> baseline = avg place &amp; top 4 above
            </p>
          </section>

          <nav
            aria-label="AInalyses sections"
            className="mt-5 flex flex-wrap items-center gap-1.5 border-b border-line/70 pb-3"
          >
            {TABS.map((entry) => (
              <Link
                key={entry.id}
                href={`/ainalyses?tab=${entry.id}`}
                aria-current={entry.id === tab ? "page" : undefined}
                className={classNames(
                  "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm transition-colors",
                  entry.id === tab
                    ? "border-accent bg-accent font-semibold text-[#1a1204]"
                    : "border-line bg-raised text-muted hover:border-accent/40 hover:text-fg",
                )}
              >
                <Glyph name={entry.icon} size={13} />
                {entry.label}
              </Link>
            ))}
          </nav>

          {tab === "units" ? (
            <Section
              title="Units"
              dek={`≥ ${analysis.summary.minSample} boards · most-played first · 2 items each`}
            >
              {analysis.units.length === 0 ? (
                <DataNote>
                  No unit reaches {analysis.summary.minSample} boards in this sample, so there is no
                  pattern worth reporting yet.
                </DataNote>
              ) : (
                <ul className="space-y-1.5">
                  {analysis.units.map((unit, index) => (
                    <PatternRow
                      key={unit.id}
                      rank={index + 1}
                      leading={<Tile unit={unit} />}
                      title={<Name value={unit.name} id={unit.id} />}
                      subtitle={
                        <>
                          <span>{unit.cost !== null ? `${unit.cost}-cost` : "cost unknown"}</span>
                          <span aria-hidden>·</span>
                          <span className="stat-value">{unit.avgStar.toFixed(1)}★</span>
                          {unit.items.length > 0 ? (
                            <>
                              <span aria-hidden>·</span>
                              <span className="flex items-center gap-1">
                                {unit.items.map((item) => (
                                  <ItemIcon key={item.id} item={item} size={14} />
                                ))}
                              </span>
                            </>
                          ) : null}
                        </>
                      }
                      pattern={unit}
                      sampleLabel="boards"
                    />
                  ))}
                </ul>
              )}
            </Section>
          ) : null}

          {tab === "items" ? (
            <>
              <Section
                title="Item stats"
                dek={`≥ ${analysis.summary.minSample} slots · most-picked first · n = item slots · pick = share of all boards · avg/top 4/win over slots`}
              >
                {analysis.itemStats.length === 0 ? (
                  <DataNote>
                    No item reaches {analysis.summary.minSample} slots in this sample. That is a
                    statement about the crawl, not about the set — check{" "}
                    <code className="text-fg/70">npm run crawl -- stats</code> before reading
                    anything into it.
                  </DataNote>
                ) : (
                  <ul className="space-y-1.5">
                    {analysis.itemStats.map((item, index) => (
                      <li
                        key={item.id}
                        className="card flex flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2"
                      >
                        <span className="w-5 shrink-0 text-right text-[11px] tabular-nums text-muted">
                          {index + 1}
                        </span>
                        <span className="flex shrink-0 items-center gap-1.5">
                          <ItemIcon item={item} size={24} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-1.5 text-sm">
                            <Name value={item.name} id={item.id} />
                            <span className="text-[10px] text-muted">
                              {item.kind ?? "kind unknown"}
                            </span>
                          </span>
                          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted">
                            <span>best units</span>
                            {item.bestUnits.length === 0 ? (
                              <span>no unit pairing above threshold</span>
                            ) : (
                              item.bestUnits.map((unit) => (
                                <span
                                  key={unit.id}
                                  className="inline-flex items-center gap-1"
                                  title={`${unit.name ?? unit.id} with ${item.name ?? item.id}`}
                                >
                                  <Tile unit={unit} size={14} />
                                  <span className="truncate text-fg/80">
                                    <Name value={unit.name} id={unit.id} />
                                  </span>
                                  <span className="stat-value">{formatPlace(unit.avgPlace)}</span>
                                  <span className="stat-value text-muted">
                                    n={unit.games.toLocaleString("en-GB")}
                                  </span>
                                </span>
                              ))
                            )}
                          </span>
                        </span>
                        <span className="flex shrink-0 flex-wrap items-end justify-end gap-3">
                          <StatCell
                            label="n slots"
                            value={item.games.toLocaleString("en-GB")}
                            title={`${item.boards.toLocaleString("en-GB")} distinct boards hold this item`}
                          />
                          <StatCell label="avg" value={formatPlace(item.avgPlace)} />
                          <StatCell label="top 4" value={formatPercent(item.top4Rate, 0)} />
                          <StatCell label="win" value={formatPercent(item.winRate, 1)} />
                          <StatCell
                            label="pick"
                            value={formatPercent(item.pickRate, 0)}
                            title="Share of all crawled boards in this set that hold the item"
                          />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted">
                  <Glyph name="info" size={11} /> best units = lowest average placement holding
                  the item · descriptive, not advice
                </p>
              </Section>

              <Section
                title="Popular unit × item"
                dek={`≥ ${analysis.summary.minPairSample} slots · most-held build per unit`}
              >
                {analysis.popularPairings.length === 0 ? (
                  <DataNote>
                    No unit/item pair reaches {analysis.summary.minPairSample} slots yet, so there
                    is no build to show. The item totals above still stand on their own.
                  </DataNote>
                ) : (
                  <ul className="space-y-1.5">
                    {analysis.popularPairings.map((pairing, index) => (
                      <PatternRow
                        key={`${pairing.unit.id}-${pairing.item.id}`}
                        rank={index + 1}
                        leading={
                          <>
                            <Tile unit={pairing.unit} />
                            <ItemIcon item={pairing.item} size={24} />
                          </>
                        }
                        title={
                          <>
                            <Name value={pairing.item.name} id={pairing.item.id} />
                            <span className="text-muted"> on </span>
                            <Name value={pairing.unit.name} id={pairing.unit.id} />
                          </>
                        }
                        subtitle={
                          <>
                            <span className="stat-value text-fg/80">
                              {formatPercent(pairing.share, 0)}
                            </span>
                            <span>of that unit&apos;s slots</span>
                            <span aria-hidden>·</span>
                            <span>{pairing.item.kind ?? "kind unknown"}</span>
                          </>
                        }
                        pattern={pairing}
                        sampleLabel="slots"
                      />
                    ))}
                  </ul>
                )}
              </Section>

              <Section
                title="Best-finishing item × unit"
                dek={`≥ ${analysis.summary.minPairSample} slots · better than avg · best first`}
              >
                {analysis.pairings.length === 0 ? (
                  <DataNote>
                    No item/unit pairing clears {analysis.summary.minPairSample} slots while
                    finishing above the sample average. With a thin crawl that is the expected
                    answer; the pairs that exist are still in the two sections above.
                  </DataNote>
                ) : (
                  <ul className="space-y-1.5">
                    {analysis.pairings.map((pairing, index) => (
                      <PatternRow
                        key={`${pairing.unit.id}-${pairing.item.id}`}
                        rank={index + 1}
                        leading={
                          <>
                            <Tile unit={pairing.unit} />
                            <span aria-hidden className="text-xs text-muted">
                              +
                            </span>
                            <ItemIcon item={pairing.item} size={24} />
                          </>
                        }
                        title={
                          <>
                            <Name value={pairing.item.name} id={pairing.item.id} />
                            <span className="text-muted"> on </span>
                            <Name value={pairing.unit.name} id={pairing.unit.id} />
                          </>
                        }
                        subtitle={
                          <>
                            <span>win rate</span>
                            <span className="stat-value text-fg/80">
                              {formatPercent(pairing.winRate, 1)}
                            </span>
                            <span aria-hidden>·</span>
                            <span>{pairing.item.kind ?? "kind unknown"}</span>
                          </>
                        }
                        pattern={pairing}
                        sampleLabel="slots"
                      />
                    ))}
                  </ul>
                )}
              </Section>
            </>
          ) : null}

          {tab === "combos" ? (
            <>
              <Section
                title="Unit combos"
                dek={`≥ ${analysis.summary.minSample} boards · best together first · vs solo = combo avg place minus the mean of the units' own averages · n = boards · positive is better`}
              >
                <h3 className="flex items-center gap-1.5 text-sm font-semibold text-fg/90">
                  <Glyph name="users" size={13} className="text-accent" /> Pairs
                </h3>
                {analysis.bestPairs.length === 0 ? (
                  <div className="mt-2">
                    <DataNote>
                      No two of the most-played units share {analysis.summary.minSample} boards in
                      this sample yet, so there is no pairing to report. A thin crawl answers this
                      section last — the unit and item lists fill in first.
                    </DataNote>
                  </div>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {analysis.bestPairs.map((pair, index) => (
                      <ComboRow
                        key={`${pair.a.id}-${pair.b.id}`}
                        rank={index + 1}
                        pattern={pair}
                        units={[pair.a, pair.b]}
                        kind="pair"
                      />
                    ))}
                  </ul>
                )}

                <h3 className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-fg/90">
                  <Glyph name="layers" size={13} className="text-accent" /> Trios
                </h3>
                {analysis.bestTrios.length === 0 ? (
                  <div className="mt-2">
                    <DataNote>
                      No three of the most-played units share {analysis.summary.minSample} boards
                      in this sample yet. Trios fill in last: a crawl needs several boards per
                      match-up before three champions can be said to recur together.
                    </DataNote>
                  </div>
                ) : (
                  <ul className="mt-2 space-y-1.5">
                    {analysis.bestTrios.map((trio, index) => (
                      <ComboRow
                        key={trio.units.map((unit) => unit.id).join("-")}
                        rank={index + 1}
                        pattern={trio}
                        units={[...trio.units]}
                        kind="trio"
                      />
                    ))}
                  </ul>
                )}
              </Section>
            </>
          ) : null}

          {tab === "traits" ? (
            <Section
              title="Traits"
              dek={`active traits only · n = boards with the trait active · avg tier 1 = first breakpoint · pick = share of all boards`}
            >
              {analysis.traitStats.length === 0 ? (
                <DataNote>
                  No active trait reaches {analysis.summary.minSample} boards in this sample.
                </DataNote>
              ) : (
                <ul className="space-y-1.5">
                  {analysis.traitStats.map((trait, index) => (
                    <PatternRow
                      key={trait.id}
                      rank={index + 1}
                      leading={
                        <span
                          title={trait.name ?? `${trait.id} — not in the trait catalogue`}
                          className="block h-6 w-6 overflow-hidden rounded border border-line bg-surface"
                        >
                          <AssetImage
                            src={trait.imageUrl}
                            width={24}
                            height={24}
                            className="h-6 w-6"
                            fallback={
                              <span className="flex h-6 w-6 items-center justify-center text-muted">
                                <Glyph name="spark" size={12} />
                              </span>
                            }
                          />
                        </span>
                      }
                      title={<Name value={trait.name} id={trait.id} />}
                      subtitle={
                        <>
                          <span>avg tier</span>
                          <span className="stat-value text-fg/80">{trait.avgTier.toFixed(1)}</span>
                          <span aria-hidden>·</span>
                          <span>win</span>
                          <span className="stat-value text-fg/80">
                            {formatPercent(trait.winRate, 1)}
                          </span>
                          <span aria-hidden>·</span>
                          <span>pick</span>
                          <span className="stat-value text-fg/80">
                            {formatPercent(trait.pickRate, 0)}
                          </span>
                        </>
                      }
                      pattern={{
                        sample: trait.games,
                        avgPlace: trait.avgPlace,
                        top4Rate: trait.top4Rate,
                        winRate: trait.winRate,
                        placeGain: analysis.summary.avgPlace - trait.avgPlace,
                      }}
                      sampleLabel="boards"
                    />
                  ))}
                </ul>
              )}
            </Section>
          ) : null}

          <p className="mt-10 flex flex-wrap items-center gap-2 text-[11px] text-muted">
            <Tag icon="check">final boards only</Tag>
            <Tag icon="info">no bench · gold · augments · positioning</Tag>
            <Tag icon="chart">vs avg = finish − sample avg</Tag>
            <Tag icon="dots">
              min {analysis.summary.minSample} boards · {analysis.summary.minPairSample} slots
            </Tag>
            <Tag icon="book">raw ids stay raw</Tag>
            <Tag icon="info">n on every row</Tag>
          </p>
        </>
      )}
    </div>
  );
}
