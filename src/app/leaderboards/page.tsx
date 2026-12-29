import type { Metadata } from "next";
import Link from "next/link";

import { DataNote } from "@/components/data-note";
import { Glyph, Tag } from "@/components/glyph";
import { site } from "@/content/site";
import { classNames } from "@/lib/format";
import { getLeaderboard, type LeaderboardPlayer } from "@/lib/leaderboard";
import { playerLabel } from "@/lib/players";

/**
 * The current ladder snapshot, one region at a time.
 *
 * Forced dynamic: this is a database read whose answer changes on every ladder
 * snapshot, and a prerendered build would freeze whatever the build machine
 * could see.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Leaderboards",
  description:
    "The top 1,000 Master+ TFT players by LP in Europe and Korea, with a profile for every player.",
  alternates: { canonical: "/leaderboards" },
};

/** How deep the board goes, and how many rows one page carries. */
const MAX_RANK = 1_000;
const PAGE_SIZE = 100;

const REGIONS = [
  { code: "EUW", label: "Europe" },
  { code: "KR", label: "Korea" },
] as const;

type RegionCode = (typeof REGIONS)[number]["code"];

function isRegion(value: string | undefined): value is RegionCode {
  return REGIONS.some((region) => region.code === value);
}

function pageNumber(value: string | undefined): number {
  const parsed = Number.parseInt(value ?? "1", 10);
  if (!Number.isFinite(parsed) || parsed < 1) return 1;
  return parsed;
}

function formatStamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  })} UTC`;
}

function PlayerRow({
  player,
  filters,
  highlight = false,
}: {
  player: LeaderboardPlayer;
  filters: { region: RegionCode; page: number; q?: string };
  highlight?: boolean;
}) {
  return (
    <Link
      href={{ pathname: `/players/${player.puuid}`, query: filters }}
      className={classNames(
        "card group grid min-h-11 grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-2 px-2 py-1.5 transition-colors hover:border-accent/40 hover:bg-raised sm:px-3",
        highlight && "border-accent/50 bg-accent/5",
      )}
    >
      <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-muted">
        #{player.position}
      </span>
      <span
        className={classNames(
          "min-w-0 group-hover:text-accent",
          player.gameName ? "text-sm font-medium" : "font-mono text-xs",
        )}
        title={player.gameName ? `Riot ID · ${player.puuid}` : player.puuid}
      >
        {playerLabel(player)}
        <span className="block font-sans text-xs text-muted sm:hidden">{player.tier}</span>
      </span>
      <span className="flex items-center gap-2 text-sm">
        <span className="chip hidden sm:inline-flex">{player.tier}</span>
        <span className="w-16 text-right font-semibold tabular-nums">{player.lp} LP</span>
      </span>
    </Link>
  );
}

type SearchParams = Promise<{ region?: string; page?: string; q?: string }>;

export default async function LeaderboardsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const region: RegionCode = isRegion(params.region) ? params.region : "EUW";
  const query = typeof params.q === "string" ? params.q.trim() : "";
  /** Carries a live search through the region links. */
  const querySuffix = query ? `&q=${encodeURIComponent(query)}` : "";

  const board = await getLeaderboard({
    region,
    query: query || undefined,
    page: pageNumber(params.page),
    pageSize: PAGE_SIZE,
  });

  const label = REGIONS.find((entry) => entry.code === region)?.label ?? region;

  const filters = { region, page: board.kind === "ok" ? board.page : 1, q: query || undefined };

  return (
    <div className="mx-auto max-w-3xl px-4 [overflow-wrap:anywhere] sm:px-6">
      <nav className="pt-6 text-xs text-muted">
        <Link href="/meta" className="hover:text-accent">
          Meta
        </Link>
        <span className="px-2">/</span>
        <span className="text-fg/70">Leaderboards</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Leaderboard · Set {site.setNumber} · patch {site.currentPatch}
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
          Top {MAX_RANK.toLocaleString("en-GB")} in {label}.
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Master, Grandmaster and Challenger entries on the current {site.setCodename} ladder,
          sorted by LP. Every row opens that player&apos;s match history.
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-1.5">
          <Tag icon="trophy">LP ↓</Tag>
          <Tag icon="pin">{label}</Tag>
          <Tag icon="search">Riot ID / PUUID</Tag>
          {board.kind === "ok" && board.snapshot ? (
            <span className="text-[11px] text-muted">
              Snapshot {formatStamp(board.snapshot.snapshotAt)}
            </span>
          ) : null}
        </p>
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {REGIONS.map((entry) => (
          <Link
            key={entry.code}
            href={`/leaderboards?region=${entry.code}${querySuffix}`}
            aria-current={entry.code === region ? "page" : undefined}
            className={classNames(
              "chip transition-colors",
              entry.code === region
                ? "border-accent bg-accent font-semibold text-[#1a1204]"
                : "hover:border-accent/40 hover:text-fg",
            )}
          >
            {entry.label}
          </Link>
        ))}
      </div>

      {/* Server-rendered GET form: a search should work with JS off, and the URL
          stays shareable so a filtered board can be linked. */}
      <form
        action="/leaderboards"
        method="get"
        role="search"
        className="mt-3 flex flex-wrap items-center gap-2"
      >
        <input type="hidden" name="region" value={region} />
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Find me: Riot ID (Name#TAG) or PUUID"
          aria-label="Search players in the top 1,000"
          className="min-w-0 flex-1 rounded-lg border border-line bg-raised px-3 py-2 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none"
        />
        <button type="submit" className="btn btn-primary btn-sm">
          Search
        </button>
        {query ? (
          <Link href={`/leaderboards?region=${region}`} className="text-xs text-muted hover:text-accent">
            Clear
          </Link>
        ) : null}
      </form>
      <p className="mt-1.5 text-[11px] text-muted">
        Type your Riot ID to find your rank and LP in this region&apos;s top {MAX_RANK.toLocaleString("en-GB")}.
      </p>

      {board.kind === "unavailable" ? (
        <div className="mt-6">
          <DataNote>
            <Glyph name="dots" size={11} className="mr-1" /> No crawl data is attached here. This
            leaderboard reads the crawler&apos;s Postgres, and nothing is connected to it in this
            environment — so there is no ladder to rank.
          </DataNote>
        </div>
      ) : board.total === 0 && !query ? (
        <div className="mt-6">
          <DataNote>
            The database is connected but no {label} ladder snapshot has been stored yet. Run{" "}
            <code className="text-fg/70">npm run crawl -- ladder</code> and the board fills in.
          </DataNote>
        </div>
      ) : (
        <>
          {board.kind === "ok" && board.snapshot?.partial ? (
            <div className="mt-4 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2 text-xs text-bad">
              Partial snapshot — showing what is loaded.{" "}
              {board.snapshot.lastError ? board.snapshot.lastError : "A ladder fetch did not complete."}
            </div>
          ) : null}

          {board.kind === "ok" && board.entryCount > 0 && board.namedCount < board.entryCount ? (
            <div className="mt-4 rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-fg/80">
              Riot IDs resolved for {board.namedCount.toLocaleString("en-GB")} of{" "}
              {board.entryCount.toLocaleString("en-GB")} players. The list is partial while the
              rest load; unnamed rows show a shortened PUUID until their name arrives.
            </div>
          ) : null}

          {board.kind === "ok" && board.entryCount > 0 && board.entryCount < MAX_RANK ? (
            <p className="mt-3 text-[11px] text-muted">
              Riot returned {board.entryCount.toLocaleString("en-GB")} Master+ entries for {label}{" "}
              (fewer than the {MAX_RANK.toLocaleString("en-GB")} cap); all are shown.
            </p>
          ) : null}

          {board.kind === "ok" && board.pinned && !query ? (
            <section className="mt-4">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                Pinned player
              </p>
              <PlayerRow player={board.pinned} filters={filters} highlight />
            </section>
          ) : null}

          {board.kind === "ok" && !(query && board.total === 0) ? (
            <p className="mt-4 text-xs text-muted">
              {query ? (
                <>
                  {board.total.toLocaleString("en-GB")} matching “{query}” in {label} · LP ↓
                </>
              ) : board.total >= MAX_RANK ? (
                <>Top {MAX_RANK.toLocaleString("en-GB")} in {label} · LP ↓</>
              ) : (
                <>{board.total.toLocaleString("en-GB")} ranked in {label} · LP ↓</>
              )}
            </p>
          ) : null}

          {board.kind === "ok" && board.players.length === 0 ? (
            <div className="mt-4">
              <DataNote>
                {query ? (
                  <>
                    No tracked player in {label} matches “{query}”. This board searches only the
                    current top {MAX_RANK.toLocaleString("en-GB")} snapshot in {label}; check the
                    region tab, or wait for Riot IDs to finish loading if the player is unnamed.
                  </>
                ) : (
                  <>No players in this snapshot yet.</>
                )}
              </DataNote>
            </div>
          ) : board.kind === "ok" ? (
            <>
              <ol className="mt-3 space-y-1.5">
                {board.players.map((player) => (
                  <li key={player.puuid}>
                    <PlayerRow player={player} filters={filters} />
                  </li>
                ))}
              </ol>

              {board.pages > 1 ? (
                <nav
                  className="mt-4 flex flex-wrap items-center gap-1.5"
                  aria-label="Leaderboard pages"
                >
                  {board.page > 1 ? (
                    <Link
                      href={`/leaderboards?region=${region}&page=${board.page - 1}${querySuffix}`}
                      className="inline-flex h-7 items-center rounded-md border border-line bg-raised px-2 text-xs text-muted hover:border-accent/40 hover:text-fg"
                    >
                      ← Prev
                    </Link>
                  ) : null}
                  {Array.from({ length: board.pages }, (_, index) => index + 1).map((candidate) => (
                    <Link
                      key={candidate}
                      href={`/leaderboards?region=${region}&page=${candidate}${querySuffix}`}
                      aria-current={candidate === board.page ? "page" : undefined}
                      className={classNames(
                        "inline-flex h-7 min-w-7 items-center justify-center rounded-md border px-1.5 text-xs tabular-nums transition-colors",
                        candidate === board.page
                          ? "border-accent bg-accent font-semibold text-[#1a1204]"
                          : "border-line bg-raised text-muted hover:border-accent/40 hover:text-fg",
                      )}
                    >
                      {candidate}
                    </Link>
                  ))}
                  {board.page < board.pages ? (
                    <Link
                      href={`/leaderboards?region=${region}&page=${board.page + 1}${querySuffix}`}
                      className="inline-flex h-7 items-center rounded-md border border-line bg-raised px-2 text-xs text-muted hover:border-accent/40 hover:text-fg"
                    >
                      Next →
                    </Link>
                  ) : null}
                </nav>
              ) : null}

              <p className="mt-3 text-[11px] text-muted">
                Page {board.page} of {board.pages} · rows{" "}
                {(board.page - 1) * PAGE_SIZE + 1}–
                {Math.min(board.page * PAGE_SIZE, board.total)} of{" "}
                {board.total.toLocaleString("en-GB")}
              </p>
            </>
          ) : null}

          <p className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-muted">
            <Tag icon="clock">ladder snapshot</Tag>
            {board.kind === "ok" && board.snapshot ? (
              <span>{formatStamp(board.snapshot.snapshotAt)}</span>
            ) : null}
            <span>· Riot IDs resolved from Riot&apos;s account API and cached</span>
          </p>
        </>
      )}
    </div>
  );
}
