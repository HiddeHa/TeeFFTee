import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AssetImage } from "@/components/asset-image";
import { DataNote } from "@/components/data-note";
import { ItemIcon } from "@/components/item-icon";
import { site } from "@/content/site";
import { classNames, formatDate, formatPercent, formatPlace } from "@/lib/format";
import { getPlayerPage, playerLabel, shortPuuid, type PlayerMatch } from "@/lib/players";

// Rows are crawled, so a fresh match should appear without a redeploy.
export const revalidate = 300;

type Params = Promise<{ puuid: string }>;

/**
 * Ladder entries are written by `crawl -- seed`, so the tier and LP here are a
 * snapshot of when that last ran — never presented as live.
 */
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { puuid } = await params;
  const page = await getPlayerPage(puuid, 1);
  const name = page.kind === "ok" ? playerLabel(page.player) : shortPuuid(puuid);
  const label = page.kind === "ok" ? `${page.player.region} ${page.player.tier}` : "Player";

  return {
    title: `${name} — ${label}`,
    description: `Crawled ranked TFT matches and placements for ${name}, one tracked ladder account on ${site.name}.`,
    alternates: { canonical: `/players/${puuid}` },
    // A PUUID is a Riot identifier, not something anyone searches for. Keep these
    // out of the index; the aggregate pages are what should rank.
    robots: { index: false, follow: true },
  };
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="card px-3 py-2.5">
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="stat-value mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function placementClass(placement: number): string {
  if (placement <= 4) return "text-accent";
  if (placement <= 6) return "text-fg/70";
  return "text-bad";
}

function MatchRow({ match }: { match: PlayerMatch }) {
  return (
    <li className="card p-3">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className={`stat-value text-base font-semibold ${placementClass(match.placement)}`}>
          #{match.placement}
        </span>
        <span className="text-xs text-muted">
          {match.playedAt ? formatDate(match.playedAt) : "date unknown"}
        </span>
        <span className="chip">Patch {match.patch}</span>
        {match.level !== null ? <span className="text-xs text-muted">level {match.level}</span> : null}
        {match.lastRound !== null ? (
          <span className="text-xs text-muted">round {match.lastRound}</span>
        ) : null}
        {match.goldLeft !== null ? (
          <span className="text-xs text-muted">{match.goldLeft} gold left</span>
        ) : null}
        <span className="ml-auto text-[11px] text-muted/80">{match.region}</span>
      </div>

      {match.units.length > 0 ? (
        <ul className="mt-2 flex flex-wrap items-start gap-1">
          {match.units.map((unit, index) => (
            <li
              key={`${match.matchId}-${unit.id}-${index}`}
                              className="flex w-10 flex-col items-center gap-0.5"
              >
              <span
                title={unit.name ?? unit.id}
                className="relative h-7 w-7 overflow-hidden rounded border border-line bg-surface"
              >
                <AssetImage
                  src={unit.imageUrl}
                  width={28}
                  height={28}
                  className="h-7 w-7"
                  fallback={
                    <span className="flex h-7 w-7 items-center justify-center text-[9px] text-muted">
                      {unit.id.slice(-4)}
                    </span>
                  }
                />
                {unit.star > 1 ? (
                  <span className="absolute bottom-0 right-0 rounded-tl bg-black/60 px-0.5 text-[9px] leading-tight text-white">
                    {unit.star}
                  </span>
                ) : null}
              </span>

              {/* Items sit under the unit that held them, because "three items on
                  the carry" and "three items spread across the board" are the same
                  count and a completely different game. */}
              {unit.items.length > 0 ? (
                <span className="flex flex-wrap justify-center gap-0.5">
                  {unit.items.map((item, itemIndex) => (
                    <ItemIcon key={`${item.id}-${itemIndex}`} item={item} size={12} />
                  ))}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[11px] text-muted">
          No board stored for this match (the normaliser keeps units only when the payload
          carries them).
        </p>
      )}

      {match.traits.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-1">
          {match.traits.map((trait) => (
            <li
              key={`${match.matchId}-${trait.id}`}
              title={`${trait.name ?? trait.id} — ${trait.units} ${
                trait.units === 1 ? "unit" : "units"
              }, trait tier ${trait.tier}`}
              className={classNames(
                "flex items-center gap-1 rounded border px-1 py-0.5",
                trait.tier >= 2
                  ? "border-accent/50 bg-accent/10 text-fg"
                  : "border-line bg-raised/40 text-muted",
              )}
            >
              <AssetImage
                src={trait.imageUrl}
                width={14}
                height={14}
                className="h-3.5 w-3.5 shrink-0 rounded-sm border border-line bg-surface object-cover"
                fallback={
                  <span
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 rounded-sm border border-dashed border-line bg-surface"
                  />
                }
              />
              <span className="max-w-28 truncate text-[10px] leading-tight">
                {trait.name ?? trait.id}
              </span>
              <span className="stat-value text-[10px] leading-tight">{trait.units}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export default async function PlayerPage({ params, searchParams }: {
  params: Params;
  searchParams: Promise<{ region?: string; page?: string; q?: string }>;
}) {
  const { puuid } = await params;
  const [page, filters] = await Promise.all([getPlayerPage(puuid), searchParams]);
  const region = filters.region ?? (page.kind === "ok" ? page.player.region : undefined);
  const backLink = (
    <Link
      href={{ pathname: "/leaderboards", query: { region, page: filters.page, q: filters.q } }}
      className="inline-flex min-h-11 items-center text-sm font-medium text-accent hover:underline"
    >
      ← Back to leaderboards
    </Link>
  );

  if (page.kind === "missing") notFound();

  const named = page.kind === "ok" ? playerLabel(page.player) : shortPuuid(puuid);
  const hasRiotId = page.kind === "ok" && Boolean(page.player.gameName);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <nav className="pt-3">{backLink}</nav>

      <header className="mt-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Player</p>
        <h1
          className={classNames(
            "mt-2 break-all font-semibold",
            hasRiotId ? "text-2xl sm:text-3xl" : "font-mono text-lg sm:text-xl",
          )}
        >
          {named}
        </h1>
        <details className="mt-1 text-xs text-muted">
          <summary className="cursor-pointer">PUUID</summary>
          <code className="break-all">{puuid}</code>
        </details>

        {page.kind === "ok" ? (
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="chip">{page.player.region}</span>
            <span className="chip">{page.player.tier}</span>
            <span className="chip">{page.player.lp} LP</span>
            {page.player.lastSeenAt ? (
              <span className="chip">seen {formatDate(page.player.lastSeenAt)}</span>
            ) : null}
          </div>
        ) : null}
      </header>

      {page.kind === "unavailable" ? (
        <div className="mt-6">
          <DataNote>
            No crawl data is attached here. This page reads the crawler&apos;s Postgres, and
            nothing is connected to it in this environment — so there are no matches to show.
            Run the crawler against a database, or open this page where{" "}
            <code className="text-fg/70">DATABASE_URL</code> is set, and the placements below
            fill in. Nothing is guessed in the meantime.
          </DataNote>
        </div>
      ) : (
        <>
          <section className="mt-6">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <Stat label="Games" value={String(page.summary.games)} />
              <Stat label="Avg place" value={page.summary.games ? formatPlace(page.summary.avgPlace) : "—"} />
              <Stat label="Top 4" value={page.summary.games ? formatPercent(page.summary.top4Rate, 0) : "—"} />
              <Stat label="Wins" value={String(page.summary.wins)} />
              <Stat label="Best" value={page.summary.games ? `#${page.summary.bestPlace}` : "—"} />
            </div>
            <p className="mt-2 text-[11px] text-muted">
              Over every crawled match this PUUID appears in, not just the ones listed.
              Region and tier come from the last ladder seed, so they are a snapshot, not live.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-xl font-semibold">Recent matches</h2>
            {page.matches.length > 0 ? (
              <p className="mt-1 text-xs text-muted">
                Newest first · Final boards with items and active traits. Dashed tiles indicate unknown items.
              </p>
            ) : null}

            {page.matches.length === 0 ? (
              <div className="mt-3">
                <DataNote>
                  This player is on a ladder we track but has no crawled matches yet. The next
                  discovery pass will queue their recent games.
                </DataNote>
              </div>
            ) : (
              <ul className="mt-3 space-y-2">
                {page.matches.map((match) => (
                  <MatchRow key={match.matchId} match={match} />
                ))}
              </ul>
            )}
          </section>

          <p className="mt-8 text-[11px] leading-relaxed text-muted">
            Matches are discovered from this player&apos;s own match history and fetched once
            each — every board in a lobby comes from the same payload, which is why this page
            can show what the other seven players did without a second request.
          </p>
        </>
      )}
    </div>
  );
}
