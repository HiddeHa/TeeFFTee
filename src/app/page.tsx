import Link from "next/link";

import { CoachingCTA } from "@/components/coaching-cta";
import { DataAsOf } from "@/components/data-as-of";
import { DataNote } from "@/components/data-note";
import { Glyph } from "@/components/glyph";
import { TierBadge } from "@/components/tier-badge";
import { site } from "@/content/site";
import { getCurrentPatch, listComps } from "@/lib/data";
import { formatDate, formatGames, formatPercent, formatPlace } from "@/lib/format";

// The homepage leads with comp stats, which change as the crawler runs.
export const revalidate = 300;

export default async function HomePage() {
  const patch = await getCurrentPatch();
  const masterPlus = await listComps({ patch: site.currentPatch, rank: "master+" });
  const ranked = masterPlus.flatMap(({ slug, name, tier, playstyle, difficulty, visibleStats }) =>
    visibleStats && visibleStats.games > 0
      ? [{ slug, name, tier, playstyle, difficulty, stats: visibleStats }]
      : [],
  ).slice(0, 5);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="pt-5 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Set {site.setNumber} · {patch ? (
                <Link href={`/patch/${site.currentPatch}`} className="hover:underline">
                  Patch {site.currentPatch}
                </Link>
              ) : `Patch ${site.currentPatch}`}
            </p>
            <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">Top TFT comps</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/meta" className="btn btn-primary">Meta</Link>
            <Link href="/guides" className="btn btn-ghost">Guides</Link>
            <Link href="/teambuilder" className="btn btn-ghost">Team builder</Link>
          </div>
        </div>

        {ranked.length === 0 ? (
          <div className="mt-4">
            <DataNote>
              {masterPlus.length === 0
                ? `No Set ${site.setNumber} comps are published yet.`
                : `No Master+ games have been classified for patch ${site.currentPatch} yet.`}{" "}
              <Link href="/teambuilder" className="font-semibold text-accent hover:underline">
                Build your own team
              </Link>{" "}
              while you wait for rankings.
            </DataNote>
          </div>
        ) : (
          <>
            <div className="mb-3 mt-4 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs text-muted">
              <span>Master+ · {site.regions.join(" · ")} · Top-4 floor ↓</span>
              <DataAsOf comps={masterPlus} />
            </div>
            <ol className="space-y-2">
              {ranked.map(({ slug, name, tier, playstyle, difficulty, stats }) => (
                <li key={slug}>
                  <Link
                    href={`/meta/${slug}`}
                    className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent/40 hover:bg-raised sm:grid-cols-[auto_1fr_auto]"
                  >
                    <TierBadge tier={tier} />
                    <div className="min-w-0">
                      <p className="font-semibold group-hover:text-accent">{name}</p>
                      <p className="text-xs text-muted">{playstyle} · {difficulty}</p>
                    </div>
                    <dl className="col-span-2 grid grid-cols-3 gap-2 text-center text-xs text-muted sm:col-span-1 sm:gap-6 sm:text-right">
                      <div>
                        <dt>Top 4</dt>
                        <dd className="stat-value text-sm font-semibold text-fg">{formatPercent(stats.top4Rate)}</dd>
                      </div>
                      <div>
                        <dt>Avg place</dt>
                        <dd className="stat-value text-sm font-semibold text-fg">{formatPlace(stats.avgPlace)}</dd>
                      </div>
                      <div>
                        <dt>Games</dt>
                        <dd className="stat-value text-sm font-semibold text-fg">{formatGames(stats.games)}</dd>
                      </div>
                    </dl>
                  </Link>
                </li>
              ))}
            </ol>
          </>
        )}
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
