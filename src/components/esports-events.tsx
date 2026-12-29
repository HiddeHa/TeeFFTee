"use client";

import { useMemo, useState } from "react";

import { Glyph } from "@/components/glyph";
import { classNames } from "@/lib/format";

export type EsportsDisplayEvent = {
  id: string;
  title: string;
  category: "riot" | "community" | "deadline" | "snapshot";
  categoryLabel: string;
  when: string;
  monthKey: string;
  monthHeading: string;
  location: string | null;
  registration: string | null;
  notes: string | null;
  stream?: string;
  source: string;
  sourceLabel: string;
  lastChecked: string;
};

type FilterId = "all" | "riot" | "community" | "deadlines";

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: "all", label: "All" },
  { id: "riot", label: "Riot" },
  { id: "community", label: "Community" },
  { id: "deadlines", label: "Deadlines" },
];

function matchesFilter(category: EsportsDisplayEvent["category"], filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "deadlines") return category === "deadline" || category === "snapshot";
  return category === filter;
}

const CHIP_TONES: Record<EsportsDisplayEvent["category"], string> = {
  riot: "border-accent/50 bg-accent/10 text-accent",
  community: "border-good/40 bg-good/10 text-good",
  deadline: "border-bad/40 bg-bad/10 text-bad",
  snapshot: "border-[#5aa9f0]/40 bg-[#5aa9f0]/10 text-[#7fb5ff]",
};

export function EsportsEvents({ events, past = false }: { events: EsportsDisplayEvent[]; past?: boolean }) {
  const title = past ? "Past events" : "Upcoming events";
  const [filter, setFilter] = useState<FilterId>("all");

  const visible = useMemo(
    () => events.filter((event) => matchesFilter(event.category, filter)),
    [events, filter],
  );

  const groups = useMemo(() => {
    const map = new Map<string, { heading: string; events: EsportsDisplayEvent[] }>();
    for (const event of visible) {
      const group = map.get(event.monthKey) ?? { heading: event.monthHeading, events: [] };
      group.events.push(event);
      map.set(event.monthKey, group);
    }
    return [...map.values()];
  }, [visible]);

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mt-1 text-xs text-muted">
            {visible.length} of {events.length} listed · {past ? "most recent first" : "includes ongoing events"} · Europe/Amsterdam
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={`Filter: ${title}`}>
          {FILTERS.map((entry) => {
            const count =
              entry.id === "all"
                ? events.length
                : events.filter((event) => matchesFilter(event.category, entry.id)).length;
           const active = entry.id === filter;
            return (
              <button
                key={entry.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(entry.id)}
                className={classNames(
                  "chip cursor-pointer",
                  active
                    ? "border-accent bg-accent font-semibold text-[#1a1204]"
                    : "hover:border-accent/40 hover:text-fg",
                )}
              >
                {entry.label}
                <span className="ml-1 opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="mt-4 rounded-xl border border-line bg-surface px-3 py-3 text-xs text-muted">
          {events.length ? "No events match this filter. Switch to All to see every event in this section."
            : past ? "No past events listed yet." : "No upcoming events scheduled yet."}
        </div>
      ) : (
        groups.map((group) => (
          <div key={group.heading} className="mt-6">
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
              <Glyph name="clock" size={13} />
              {group.heading}
              <span className="text-[11px] font-normal normal-case text-muted/80">
                {group.events.length} {group.events.length === 1 ? "event" : "events"}
              </span>
            </h3>
            <ul className="mt-2 space-y-1.5">
              {group.events.map((event) => (
                <li key={event.id} className="card flex flex-col items-start gap-x-3 gap-y-1.5 px-3 py-2.5 sm:flex-row">
                  <span
                    className={classNames(
                      "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[11px] font-medium leading-tight",
                      CHIP_TONES[event.category],
                    )}
                  >
                    {event.categoryLabel}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{event.title}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-muted">
                      <span className="stat-value text-fg/80">{event.when}</span>
                      {event.location ? (
                        <span className="inline-flex items-center gap-1">
                          <Glyph name="pin" size={10} /> {event.location}
                        </span>
                      ) : null}
                    </p>
                    {event.registration ? (
                      <p className="mt-1 inline-flex items-center gap-1 rounded-md border border-accent/30 bg-accent/10 px-1.5 py-0.5 text-[11px] text-accent">
                        <Glyph name="check" size={10} /> {event.registration}
                      </p>
                    ) : null}
                    {event.notes ? (
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">{event.notes}</p>
                    ) : null}
                  </div>
                  {!past && event.stream && (
                    <a href={event.stream} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                      Watch stream <Glyph name="arrow" size={12} />
                    </a>
                  )}
                  <a
                    href={event.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-[11px] text-accent hover:underline"
                    title={`Source · last checked ${event.lastChecked}`}
                  >
                    {event.sourceLabel} <Glyph name="arrow" size={10} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  );
}
