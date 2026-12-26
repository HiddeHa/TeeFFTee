import Link from "next/link";

import { CoachingCTA } from "@/components/coaching-cta";
import { DataNote } from "@/components/data-note";
import { Glyph, Tag } from "@/components/glyph";
import { Set19LaunchBand } from "@/components/set-19-launch-band";
import { TierBadge } from "@/components/tier-badge";
import { site } from "@/content/site";
import { getCurrentPatch, getRankedComps, listComps, totalGames } from "@/lib/data";
import { formatDate, formatGames, formatPercent, formatPlace } from "@/lib/format";

// The homepage leads with comp stats, which change as the crawler runs.
export const revalidate = 300;

export default async function HomePage() {
  const patch = await getCurrentPatch();
  const [ranked, masterPlus] = await Promise.all([
    getRankedComps(5),
    listComps({ patch: site.currentPatch, rank: "master+" }),
  ]);

  const games = totalGames(masterPlus);
  const compCount = masterPlus.length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Set19LaunchBand />

      {/* Hero */}
      <section className="py-12 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Set {site.setNumber} · {site.setCodename} · patch {site.currentPatch}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-5xl">
          High-elo TFT stats, read by someone who plays there.
        </h1>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Tag icon="users">Master+ · {site.regions.join(" · ")}</Tag>
          <Tag icon="target">{site.author.peakRank} read</Tag>
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link href="/meta" className="btn btn-primary">
            <Glyph name="flame" size={14} /> Meta
          </Link>
          <Link href={`/patch/${site.currentPatch}`} className="btn btn-ghost">
            Patch {site.currentPatch}
          </Link>
        </div>

        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
          <div>
            <dt className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-muted"><Glyph name="chart" size={11} /> Games</dt>
            <dd className="stat-value mt-1 text-xl font-semibold">{formatGames(games)}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-muted"><Glyph name="layers" size={11} /> Comps</dt>
            <dd className="stat-value mt-1 text-xl font-semibold">{compCount}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1 text-[11px] uppercase tracking-wider text-muted"><Glyph name="pin" size={11} /> Regions</dt>
            <dd className="stat-value mt-1 text-xl font-semibold">
              {site.regions.join(" · ")}
            </dd>
          </div>
        </dl>
      </section>

      {/* Top of the meta */}
      <section className="pb-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="flex items-center gap-1.5 text-lg font-semibold"><Glyph name="flame" size={16} className="text-accent" /> Top of the meta</h2>
          <Link href="/meta" className="text-sm text-muted hover:text-accent">
            <Glyph name="arrow" size={13} className="mr-1" /> Full meta
          </Link>
        </div>
        <p className="mt-1 text-[11px] uppercase tracking-wider text-muted">top-4 floor ↓</p>

        <div className="mt-5 space-y-2">
          {ranked.length === 0 ? (
            <DataNote>
              {compCount === 0
                ? `No Set ${site.setNumber} comps are published yet. The meta is open and will fill once the crawler has boards to classify — Set 18 comps are not carried over as if they described this set.`
                : `No comp has a sample yet for patch ${site.currentPatch}. The crawler fills this in within a few hours of a patch going live.`}
            </DataNote>
          ) : (
            ranked.map((comp) => {
              const stats = comp.visibleStats;
              return (
                <Link
                  key={comp.slug}
                  href={`/meta/${comp.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent/40 hover:bg-raised"
                >
                  <TierBadge tier={comp.tier} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold group-hover:text-accent">
                      {comp.name}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {comp.playstyle} · {comp.difficulty}
                    </p>
                  </div>
                  {stats ? (
                    <div className="hidden items-center gap-6 text-right sm:flex">
                      <div>
                        <p className="stat-value text-sm font-semibold">
                          {formatPercent(stats.top4Rate)}
                        </p>
                        <p className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-wider text-muted"><Glyph name="shield" size={10} /> Top 4</p>
                      </div>
                      <div>
                        <p className="stat-value text-sm font-semibold">
                          {formatPlace(stats.avgPlace)}
                        </p>
                        <p className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-wider text-muted"><Glyph name="chart" size={10} /> Avg</p>
                      </div>
                      <div className="w-14">
                        <p className="stat-value text-sm font-semibold">
                          {formatGames(stats.games)}
                        </p>
                        <p className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-wider text-muted"><Glyph name="dots" size={10} /> Games</p>
                      </div>
                    </div>
                  ) : (
                    <span className="chip shrink-0"><Glyph name="dots" size={10} className="mr-1" /> collecting</span>
                  )}
                </Link>
              );
            })
          )}
        </div>
      </section>

      {/* Patch + method */}
      <section className="grid gap-4 py-10 md:grid-cols-5">
        {patch ? (
          <article className="card p-6 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Patch {patch.patch} · {formatDate(patch.releasedAt)}
            </p>
            <h2 className="mt-2 text-xl font-semibold">{patch.title}</h2>
            <p className="mt-2 text-sm leading-snug text-muted">{patch.summary}</p>
            <Link
              href={`/patch/${patch.patch}`}
              className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
            >
              <Glyph name="arrow" size={12} className="mr-1" /> Patch read
            </Link>
          </article>
        ) : null}

        <aside className="card p-6 md:col-span-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted">
            <Glyph name="info" size={13} /> Numbers
          </h2>
          <ul className="mt-3 space-y-2 text-[13px] text-fg/80">
            <li className="flex items-center gap-2"><Glyph name="users" size={13} className="text-accent" /> Master+ only</li>
            <li className="flex items-center gap-2"><Glyph name="layers" size={13} className="text-accent" /> Sample size on every stat</li>
            <li className="flex items-center gap-2"><Glyph name="shield" size={13} className="text-accent" /> Confidence-ranked</li>
            <li className="flex items-center gap-2"><Glyph name="pin" size={13} className="text-accent" /> Aggregates only · no names</li>
          </ul>
          <Link
            href="/about"
            className="mt-5 inline-block text-sm font-semibold text-accent hover:underline"
          >
            <Glyph name="arrow" size={12} className="mr-1" /> Method
          </Link>
        </aside>
      </section>

      <section className="pb-6">
        <CoachingCTA variant="band" placement="home_band" />
      </section>
    </div>
  );
}
