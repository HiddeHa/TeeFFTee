import type { Metadata } from "next";
import Link from "next/link";

import { EsportsEvents, type EsportsDisplayEvent } from "@/components/esports-events";
import { EsportsFeeds, type EsportsFeedLink } from "@/components/esports-feeds";
import { Glyph, Tag } from "@/components/glyph";
import { site } from "@/content/site";
import {
  CATEGORY_LABELS,
  FEEDS,
  TIME_ZONE,
  esportsCalendar,
  eventsThisWeek,
  eventStream,
  hasEnded,
  feedPath,
  formatEventWhen,
  monthHeading,
  monthKey,
  nextEvent,
  sortedEvents,
  type EsportsEvent,
} from "@/lib/esports";
import { formatDate } from "@/lib/format";

/**
 * Esports — EMEA competitive TFT, rendered from data/esports-events.json.
 *
 * The page is static content with an hourly revalidation, so "This week" and
 * "Next event" roll forward without a deploy. No database or account is read.
 */
export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Esports",
  description:
    "Upcoming EMEA Teamfight Tactics esports: Set 19 Prismatic Tour dates, Pro Circuit Cups, Tactician's Trials, Regional Finals, ladder snapshots, deadlines and community tournaments, with .ics calendar feeds.",
  alternates: { canonical: "/esports" },
};

function toDisplay(event: EsportsEvent): EsportsDisplayEvent {
  return {
    id: event.id,
    title: event.title,
    category: event.category,
    categoryLabel: CATEGORY_LABELS[event.category],
    when: formatEventWhen(event),
    monthKey: monthKey(event),
    monthHeading: monthHeading(event),
    location: event.location ?? null,
    registration: event.registration ?? null,
    notes: event.notes ?? null,
    stream: eventStream(event),
    source: event.source,
    sourceLabel: event.sourceLabel ?? "Source",
    lastChecked: event.lastChecked,
  };
}

function CategoryChip({ category, label }: { category: EsportsEvent["category"]; label: string }) {
  const tones: Record<EsportsEvent["category"], string> = {
    riot: "border-accent/50 bg-accent/10 text-accent",
    community: "border-good/40 bg-good/10 text-good",
    deadline: "border-bad/40 bg-bad/10 text-bad",
    snapshot: "border-[#5aa9f0]/40 bg-[#5aa9f0]/10 text-[#7fb5ff]",
  };
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-tight ${tones[category]}`}
    >
      {label}
    </span>
  );
}

export default function EsportsPage() {
  const now = new Date();
  const events = sortedEvents();
  const active = events.filter((event) => !hasEnded(event, now));
  const past = events.filter((event) => hasEnded(event, now)).reverse();
  const week = eventsThisWeek(now, active);
  const matches = active.filter((event) => event.category === "riot" || event.category === "community");
  const upcoming = matches.find(eventStream) ?? nextEvent(now, matches);
  const stream = upcoming && eventStream(upcoming);
  const feedLinks: EsportsFeedLink[] = FEEDS.map((feed) => ({
    id: feed.id,
    label: feed.label,
    description: feed.description,
    path: feedPath(feed),
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <nav className="pt-6 text-xs text-muted">
        <Link href="/meta" className="hover:text-accent">
          Meta
        </Link>
        <span className="px-2">/</span>
        <span className="text-fg/70">Esports</span>
      </nav>

      <header className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          TFT esports · EMEA · Set {site.setNumber}
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Esports</h1>
        <p className="mt-3 flex flex-wrap items-center gap-1.5">
          <Tag icon="trophy" tone="accent">Riot official</Tag>
          <Tag icon="users">Community</Tag>
          <Tag icon="clock">Deadlines</Tag>
          <Tag icon="chart">Snapshots</Tag>
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted">
          <span className="chip">{esportsCalendar.region}</span>
          <span className="chip">times in {TIME_ZONE}</span>
          <span className="chip">last checked {formatDate(esportsCalendar.lastChecked)}</span>
          <a href="#feeds" className="chip text-accent hover:underline">Calendar feeds</a>
          <a href="https://www.twitch.tv/teamfighttactics" target="_blank" rel="noopener noreferrer" className="chip text-accent hover:underline">
            Official TFT Twitch <Glyph name="arrow" size={11} />
          </a>
        </p>
      </header>

      {/* Top: this week and the next event. */}
      <section className="mt-6 grid gap-3 md:grid-cols-5">
        <article className="card p-4 md:col-span-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-accent">
            <Glyph name="spark" size={14} /> {stream ? "Next stream" : "Next tournament"}
          </h2>
          {upcoming ? (
            <div className="mt-2">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryChip
                  category={upcoming.category}
                  label={CATEGORY_LABELS[upcoming.category]}
                />
                <span className="text-[11px] text-muted">{formatEventWhen(upcoming)}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold">{upcoming.title}</h3>
              {upcoming.location ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  <Glyph name="pin" size={11} /> {upcoming.location}
                </p>
              ) : null}
              {upcoming.registration ? (
                <p className="mt-1 flex items-center gap-1 text-xs text-fg/80">
                  <Glyph name="check" size={11} className="text-accent" /> {upcoming.registration}
                </p>
              ) : null}
              {upcoming.notes ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">{upcoming.notes}</p>
              ) : null}
              {stream && (
                <a className="btn btn-primary btn-sm mt-3 mr-3" href={stream} target="_blank" rel="noopener noreferrer">
                  Watch stream <Glyph name="arrow" size={12} />
                </a>
              )}
              <a
                href={upcoming.source}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                {upcoming.sourceLabel ?? "Source"} <Glyph name="arrow" size={11} />
              </a>
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted">
              No upcoming EMEA tournament is listed in the calendar right now. Check the sources
              below, or subscribe to a feed to hear about the next one.
            </p>
          )}
        </article>

        <article className="card p-4 md:col-span-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted">
              <Glyph name="clock" size={14} /> This week
            </h2>
            <span className="text-[11px] text-muted">next 7 days · {TIME_ZONE}</span>
          </div>
          {week.length === 0 ? (
            <p className="mt-2 text-sm text-muted">No events in the next 7 days.</p>
          ) : (
            <ul className="mt-2 divide-y divide-line/60">
              {week.map((event) => (
                <li key={event.id} className="flex flex-wrap items-start gap-x-2 gap-y-1 py-2">
                  <CategoryChip
                    category={event.category}
                    label={CATEGORY_LABELS[event.category]}
                  />
                  <span className="min-w-0 flex-auto basis-48">
                    <span className="block text-sm">{event.title}</span>
                    <span className="text-[11px] text-muted">{formatEventWhen(event)}</span>
                    {event.registration ? (
                      <span className="ml-2 text-[11px] text-fg/80">{event.registration}</span>
                    ) : null}
                  </span>
                  <a
                    href={eventStream(event) ?? event.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] text-accent hover:underline"
                  >
                    {eventStream(event) ? "Watch stream" : event.sourceLabel ?? "Source"} <Glyph name="arrow" size={10} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      {/* Filters + month groups (client island for the filter buttons only). */}
      <EsportsEvents events={active.map(toDisplay)} />

      {/* Feeds. */}
      <section id="feeds" className="mt-12 scroll-mt-24">
        <h2 className="flex items-center gap-1.5 text-xl font-semibold">
          <Glyph name="spark" size={16} className="text-accent" /> Calendar feeds
        </h2>
        <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">
          Four subscribable .ics files built from the same data as this page, with UTC times in
          the file and Europe/Amsterdam times on the page.
        </p>
        <EsportsFeeds feeds={feedLinks} />
        <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted">
          <Glyph name="info" size={12} className="mt-0.5 shrink-0" />
          <span>
            Google Calendar: open Settings → Add calendar → Subscribe to calendar (on mobile:
            Other calendars → From URL), paste the copied .ics link, then choose Add calendar.
            Apple Calendar and Outlook accept the same URL.
          </span>
        </p>
      </section>

      <EsportsEvents events={past.map(toDisplay)} past />

      {/* Community watch + sources. */}
      <section className="mt-10 grid gap-3 md:grid-cols-2">
        <article className="card p-4">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted">
            <Glyph name="users" size={13} /> Community watch
          </h2>
          <ul className="mt-3 space-y-3">
            {esportsCalendar.communityNotes.map((note) => (
              <li key={note.label} className="text-xs leading-relaxed text-muted">
                <p className="font-semibold text-fg/90">{note.label}</p>
                <p className="mt-0.5">{note.text}</p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                  <a
                    href={note.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-accent hover:underline"
                  >
                    {note.sourceLabel ?? "Source"} <Glyph name="arrow" size={10} />
                  </a>
                  <span>checked {formatDate(note.lastChecked)}</span>
                </p>
              </li>
            ))}
          </ul>
        </article>

        <article className="card p-4">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-muted">
            <Glyph name="book" size={13} /> Sources
          </h2>
          <ul className="mt-3 space-y-2">
            {esportsCalendar.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-fg/80 hover:text-accent"
                >
                  {source.name} <Glyph name="arrow" size={10} />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            Riot Games and CompeteTFT are the primary truth. If a community or third-party
            source disagrees, the Riot date and time win, and each row links to the source it
            came from.
          </p>
        </article>
      </section>

      <p className="mt-8 flex flex-wrap items-center gap-2 text-[11px] text-muted">
        <Tag icon="check">last checked {esportsCalendar.lastChecked}</Tag>
        <Tag icon="clock">{TIME_ZONE} display</Tag>
        <Tag icon="book">data/esports-events.json</Tag>
        <Tag icon="info">run scripts/check-esports.mjs to check sources</Tag>
      </p>
    </div>
  );
}
