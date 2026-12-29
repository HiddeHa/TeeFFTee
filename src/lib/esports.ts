import raw from "../../data/esports-events.json";

/**
 * EMEA esports calendar: one committed JSON file in, a page and four .ics feeds
 * out. No database and no accounts — the script in scripts/check-esports.mjs
 * checks public sources against this file and can refresh its "last checked"
 * date, while the file itself stays editable by hand.
 */

export type EsportsCategory = "riot" | "community" | "deadline" | "snapshot";

export type EsportsEvent = {
  id: string;
  title: string;
  category: EsportsCategory;
  /** ISO-8601 UTC instant; for all-day events, YYYY-MM-DD. */
  start: string;
  /** ISO-8601 UTC instant; for all-day events, exclusive YYYY-MM-DD. */
  end: string;
  allDay?: boolean;
  location?: string;
  /** Registration line shown on the row, e.g. "register by 4 Jan, 21:00 CET". */
  registration?: string;
  notes?: string;
  streamUrl?: string;
  source: string;
  sourceLabel?: string;
  lastChecked: string;
  /** CompeteTFT tournament id / schedule type, used by the check script. */
  competeId?: string;
  checkType?: string;
  milestoneType?: string;
};

export type EsportsSource = { name: string; url: string };

export type CommunityNote = {
  label: string;
  text: string;
  source: string;
  sourceLabel?: string;
  lastChecked: string;
};

export type EsportsCalendar = {
  version: number;
  region: string;
  timezone: string;
  lastChecked: string;
  sources: EsportsSource[];
  communityNotes: CommunityNote[];
  events: EsportsEvent[];
};

export const esportsCalendar = raw as EsportsCalendar;

export const TIME_ZONE = "Europe/Amsterdam";

export const CATEGORY_LABELS: Record<EsportsCategory, string> = {
  riot: "Riot",
  community: "Community",
  deadline: "Deadline",
  snapshot: "Snapshot",
};

export type FeedId = "all" | "riot" | "community" | "deadlines";

export const FEEDS: Array<{
  id: FeedId;
  label: string;
  fileName: string;
  description: string;
  calendarName: string;
}> = [
  {
    id: "all",
    label: "All events",
    fileName: "all.ics",
    description: "Every EMEA event on this page",
    calendarName: "TeeFFTee Esports — EMEA (all events)",
  },
  {
    id: "riot",
    label: "Riot official",
    fileName: "riot.ics",
    description: "Pro Circuit Cups, Tactician's Trials, Regional Finals, Crown, Superbrawl",
    calendarName: "TeeFFTee Esports — Riot official EMEA",
  },
  {
    id: "community",
    label: "Community",
    fileName: "community.ics",
    description: "EMEA community tournaments",
    calendarName: "TeeFFTee Esports — EMEA community",
  },
  {
    id: "deadlines",
    label: "Deadlines & snapshots",
    fileName: "deadlines.ics",
    description: "Registration deadlines, ladder snapshots and trials snapshots",
    calendarName: "TeeFFTee Esports — Deadlines & snapshots",
  },
];

/** /esports/feed/<fileName>, e.g. /esports/feed/all.ics. */
export function feedPath(feed: (typeof FEEDS)[number]): string {
  return `/esports/feed/${feed.fileName}`;
}

/** Resolve a feed file name from the route param ("all.ics" -> "all"). */
export function feedIdFromFile(fileName: string): FeedId | null {
  const match = FEEDS.find((feed) => feed.fileName === fileName);
  return match ? match.id : null;
}

export function eventTime(event: EsportsEvent): number {
  if (event.allDay) return Date.parse(`${event.start}T00:00:00Z`);
  return Date.parse(event.start);
}

export function sortedEvents(events: EsportsEvent[] = esportsCalendar.events): EsportsEvent[] {
  return [...events].sort(
    (a, b) => eventTime(a) - eventTime(b) || a.title.localeCompare(b.title),
  );
}

export function eventsForFeed(
  feedId: FeedId,
  events: EsportsEvent[] = esportsCalendar.events,
): EsportsEvent[] {
  const sorted = sortedEvents(events);
  if (feedId === "all") return sorted;
  if (feedId === "riot") return sorted.filter((event) => event.category === "riot");
  if (feedId === "community") return sorted.filter((event) => event.category === "community");
  return sorted.filter(
    (event) => event.category === "deadline" || event.category === "snapshot",
  );
}

function instantOf(event: EsportsEvent): Date {
  return event.allDay
    ? new Date(`${event.start}T00:00:00Z`)
    : new Date(event.start);
}

function endInstantOf(event: EsportsEvent): Date {
  return event.allDay
    ? new Date(`${event.end}T00:00:00Z`)
    : new Date(event.end);
}

type DateParts = {
  year: string;
  month: string;
  monthShort: string;
  day: string;
  weekday: string;
};

function dateParts(date: Date, timeZone = TIME_ZONE): DateParts {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    year: get("year"),
    month: get("month"),
    monthShort: get("month"),
    day: get("day"),
    weekday: get("weekday"),
  };
}

function timeParts(date: Date, timeZone = TIME_ZONE): { time: string; zone: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return { time: `${get("hour")}:${get("minute")}`, zone: get("timeZoneName") };
}

function dayLabel(parts: DateParts): string {
  return `${parts.weekday} ${parts.day} ${parts.monthShort} ${parts.year}`;
}

/** Day and time in Europe/Amsterdam, e.g. "Fri 18 – Sun 20 Dec 2026 · 16:00 CET". */
export function formatEventWhen(event: EsportsEvent, timeZone = TIME_ZONE): string {
  if (event.allDay) {
    return `${dayLabel(dateParts(instantOf(event), timeZone))} · all day`;
  }

  const start = instantOf(event);
  const end = endInstantOf(event);
  const startParts = dateParts(start, timeZone);
  const endParts = dateParts(end, timeZone);
  const startKey = `${startParts.year}-${startParts.month}-${startParts.day}`;
  const endKey = `${endParts.year}-${endParts.month}-${endParts.day}`;
  const { time, zone } = timeParts(start, timeZone);
  const clock = `${time} ${zone}`.trim();

  if (startKey === endKey) {
    return `${dayLabel(startParts)} · ${clock}`;
  }

  let range: string;
  if (startParts.year === endParts.year && startParts.month === endParts.month) {
    range = `${startParts.weekday} ${startParts.day} – ${endParts.weekday} ${endParts.day} ${startParts.monthShort} ${startParts.year}`;
  } else if (startParts.year === endParts.year) {
    range = `${startParts.weekday} ${startParts.day} ${startParts.monthShort} – ${endParts.weekday} ${endParts.day} ${endParts.monthShort} ${startParts.year}`;
  } else {
    range = `${dayLabel(startParts)} – ${dayLabel(endParts)}`;
  }
  return `${range} · ${clock}`;
}

/** Month heading in Europe/Amsterdam, e.g. "December 2026". */
export function monthHeading(event: EsportsEvent, timeZone = TIME_ZONE): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    month: "long",
    year: "numeric",
  }).format(instantOf(event));
}

export function monthKey(event: EsportsEvent, timeZone = TIME_ZONE): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
  }).formatToParts(instantOf(event));
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}`;
}

function dateKey(date: Date, timeZone = TIME_ZONE): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Events overlapping the next 7 days in Europe/Amsterdam (for the "This week" card). */
export function eventsThisWeek(
  now: Date = new Date(),
  events: EsportsEvent[] = esportsCalendar.events,
): EsportsEvent[] {
  const todayUtc = Date.parse(`${dateKey(now)}T00:00:00Z`);
  const nextWeekUtc = todayUtc + 7 * 86_400_000;
  return sortedEvents(events).filter((event) => {
    const startDate = event.allDay ? event.start : dateKey(instantOf(event));
    return !hasEnded(event, now) && Date.parse(`${startDate}T00:00:00Z`) < nextWeekUtc;
  });
}

export function hasEnded(event: EsportsEvent, now: Date): boolean {
  return event.allDay ? event.end <= dateKey(now) : Date.parse(event.end) <= now.getTime();
}

export function eventStream(event: EsportsEvent): string | undefined {
  if (event.streamUrl?.startsWith("https://")) return event.streamUrl;
  if (/^https:\/\/(?:www\.)?(?:twitch\.tv|youtube\.com|youtu\.be)\//i.test(event.source)) {
    return event.source;
  }
}

/** The earliest event that has not finished yet, or null. */
export function nextEvent(
  now: Date = new Date(),
  events: EsportsEvent[] = esportsCalendar.events,
): EsportsEvent | null {
  return sortedEvents(events).find((event) => !hasEnded(event, now)) ?? null;
}

/* -------------------------------------------------------------------------- */
/* iCalendar (.ics) generation                                                */
/* -------------------------------------------------------------------------- */

/** Escape text per RFC 5545 §3.3.11. */
function icsEscape(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

/** Fold a content line to at most 75 octets, continuation lines start with a space. */
function foldIcsLine(line: string): string {
  const maxFirst = 75;
  const maxNext = 74;
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  let limit = maxFirst;
  for (const char of line) {
    const size = Buffer.byteLength(char, "utf8");
    if (bytes + size > limit && current.length > 0) {
      out.push(current);
      current = char;
      bytes = size;
      limit = maxNext;
    } else {
      current += char;
      bytes += size;
    }
  }
  out.push(current);
  return out.join("\r\n ");
}

function icsUtc(iso: string): string {
  const date = new Date(iso);
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function icsDateOnly(value: string): string {
  return value.replace(/-/g, "");
}

function eventToIcsLines(event: EsportsEvent, dtstamp: string): string[] {
  const label = CATEGORY_LABELS[event.category];
  const stream = eventStream(event);
  const description = [
    stream && `Stream: ${stream}`,
    event.notes,
    event.registration,
    `Category: ${label}`,
    event.sourceLabel ? `Source: ${event.sourceLabel}` : `Source: ${event.source}`,
    `Source URL: ${event.source}`,
    `Last checked: ${event.lastChecked}`,
  ]
    .filter(Boolean)
    .join("\n");

  const lines = [
    "BEGIN:VEVENT",
    `UID:${event.id}@teefftee.esports`,
    `DTSTAMP:${dtstamp}`,
  ];

  if (event.allDay) {
    lines.push(`DTSTART;VALUE=DATE:${icsDateOnly(event.start)}`);
    lines.push(`DTEND;VALUE=DATE:${icsDateOnly(event.end)}`);
  } else {
    lines.push(`DTSTART:${icsUtc(event.start)}`);
    lines.push(`DTEND:${icsUtc(event.end)}`);
  }

  lines.push(`SUMMARY:${icsEscape(event.title)}`);
  if (event.location) lines.push(`LOCATION:${icsEscape(event.location)}`);
  lines.push(`DESCRIPTION:${icsEscape(description)}`);
  lines.push(`URL:${event.source}`);
  lines.push(`CATEGORIES:Esports,${label}`);
  lines.push("END:VEVENT");
  return lines;
}

/** Build one feed's .ics content from the same JSON the page reads. */
export function buildIcs(feedId: FeedId, calendar: EsportsCalendar = esportsCalendar): string {
  const feed = FEEDS.find((entry) => entry.id === feedId) ?? FEEDS[0]!;
  const events = eventsForFeed(feedId, calendar.events);
  const dtstamp = `${calendar.lastChecked.replace(/-/g, "")}T000000Z`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TeeFFTee//Esports EMEA//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${icsEscape(feed.calendarName)}`,
    `X-WR-TIMEZONE:${TIME_ZONE}`,
    `X-WR-CALDESC:${icsEscape(
      `${feed.description}. Times shown in ${TIME_ZONE}; check the source link before travelling. Last checked ${calendar.lastChecked}.`,
    )}`,
    ...events.flatMap((event) => eventToIcsLines(event, dtstamp)),
    "END:VCALENDAR",
  ];

  return `${lines.map(foldIcsLine).join("\r\n")}\r\n`;
}
