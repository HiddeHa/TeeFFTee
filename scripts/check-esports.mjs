#!/usr/bin/env node
/**
 * Daily check for the esports calendar.
 *
 * Fetches the public sources, reports the current EMEA schedule and diffs it
 * against data/esports-events.json. Riot's CompeteTFT schedule is the primary
 * truth: if a date/time in the JSON no longer matches, the script lists the
 * difference and exits non-zero. With --write it refreshes the "last checked"
 * dates in the JSON when the official schedule matches and every source URL
 * answered; it never rewrites event titles or times, so hand edits stay safe.
 *
 * Usage:
 *   node scripts/check-esports.mjs
 *   node scripts/check-esports.mjs --write
 *   node scripts/check-esports.mjs --json
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_PATH = path.join(ROOT, "data", "esports-events.json");
const SCHEDULE_URL = "https://competetft.com/schedule";
const RIOT_NEWS_URL =
  "https://teamfighttactics.leagueoflegends.com/en-us/news/esports/compete-in-the-prismatic-tour";
const TFT_NINJA_URL = "https://tft.ninja/esports/set-19";
const NOVERA_TOURNAMENTS_URL = "https://novera.gg/tft/tournaments";
const NOVERA_CALENDAR_URL = "https://novera.gg/tft/calendar";
const LIQUIPEDIA_URL = "https://liquipedia.net/tft/Portal:Tournaments";

const args = new Set(process.argv.slice(2));
const WRITE = args.has("--write");
const JSON_ONLY = args.has("--json");

const communitySources = [
  { name: "Novera tournaments", url: NOVERA_TOURNAMENTS_URL },
  { name: "Novera EU calendar", url: NOVERA_CALENDAR_URL },
  { name: "Liquipedia TFT tournaments", url: LIQUIPEDIA_URL },
];

function todayUtcDate() {
  return new Date().toISOString().slice(0, 10);
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "TeeFFTee-esports-check/1.0 (+https://github.com/HiddeHa/TeeFFTee)",
      accept: "text/html,application/xhtml+xml,text/calendar",
    },
    signal: AbortSignal.timeout(20_000),
    redirect: "follow",
  });
  return { status: response.status, ok: response.ok, text: await response.text() };
}

/**
 * Parse the CompeteTFT schedule page. The page embeds GraphQL edges in a
 * script string with escaped quotes; unescape and pull every EMEA TFT item.
 */
function parseCompeteSchedule(html) {
  const unescaped = html.replace(/\\"/g, '"');
  const re = /\{"__typename":"CompeteScheduleEdge".*?\}\}/g;
  const items = [];
  const seen = new Set();
  let match;
  while ((match = re.exec(unescaped))) {
    let node;
    try {
      node = JSON.parse(match[0]).node;
    } catch {
      continue;
    }
    if (!node || node.sport !== "tft") continue;
    if (!Array.isArray(node.regions) || !node.regions.includes("emea")) continue;
    // Ignore the registration-open milestones: the calendar tracks deadlines
    // and snapshots, and open dates are carried in wording instead.
    const kind = node.eventType ?? node.milestoneType ?? "";
    if (kind === "REGISTRATION_OPEN") continue;
    const key = [
      node.date,
      node.esportsTournamentId ?? "",
      kind,
      (node.shards ?? []).join(","),
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({
      date: node.date,
      tournamentId: node.esportsTournamentId ?? "",
      eventType: node.eventType ?? "",
      type: node.eventType ?? "",
      milestoneType: node.milestoneType ?? "",
      kind,
      shards: node.shards ?? [],
    });
  }
  return items.sort((a, b) => a.date.localeCompare(b.date) || a.kind.localeCompare(b.kind));
}

function groupBy(items, keyOf) {
  const map = new Map();
  for (const item of items) {
    const key = keyOf(item);
    const list = map.get(key) ?? [];
    list.push(item);
    map.set(key, list);
  }
  return map;
}

function diffOfficial(calendar, liveItems) {
  const diffs = [];
  const cutoff = todayUtcDate();
  const live = liveItems.filter((item) => item.date.slice(0, 10) >= cutoff);

  const eventsWithCheck = calendar.events.filter((event) => event.competeId);
  const matchedLiveKeys = new Set();

  for (const event of eventsWithCheck) {
    // Events that already ended are history: the live schedule only lists
    // upcoming rows, so a missing row for a past event is not drift.
    const eventEndDate = event.allDay ? event.end : event.end.slice(0, 10);
    if (eventEndDate < cutoff) continue;

    if (event.milestoneType) {
      const matches = live.filter(
        (item) =>
          item.tournamentId === event.competeId &&
          item.milestoneType === event.milestoneType &&
          item.date === event.start,
      );
      if (matches.length === 0) {
        const nearby = live.filter(
          (item) =>
            item.tournamentId === event.competeId && item.milestoneType === event.milestoneType,
        );
        diffs.push(
          `- ${event.id}: no live schedule row at ${event.start} (${event.milestoneType}); live rows for this milestone: ${
            nearby.map((row) => row.date).join(", ") || "none"
          }`,
        );
      } else {
        matchedLiveKeys.add(
          `${event.competeId}|${event.milestoneType}|${event.start}`,
        );
      }
      continue;
    }

    const checkType = event.checkType;
    const matches = live.filter(
      (item) =>
        item.tournamentId === event.competeId &&
        (!checkType || item.eventType === checkType),
    );
    if (matches.length === 0) {
      diffs.push(`- ${event.id}: no live schedule rows for ${event.competeId} (${checkType})`);
      continue;
    }

    const dates = [...new Set(matches.map((row) => row.date))].sort();
    const first = dates[0];
    const last = dates[dates.length - 1];
    if (first !== event.start) {
      diffs.push(
        `- ${event.id}: start differs — JSON ${event.start}, live ${first}`,
      );
    }
    const jsonEndDate = event.allDay ? event.end : event.end.slice(0, 10);
    const liveEndDate = last.slice(0, 10);
    if (liveEndDate > jsonEndDate) {
      diffs.push(
        `- ${event.id}: runs later than JSON — JSON ends ${jsonEndDate}, live has ${last}`,
      );
    }
    matchedLiveKeys.add(`${event.competeId}|${checkType}`);
  }

  // New live slots that do not map to any JSON event. Reported for review, not
  // as a hard failure: paired cross-region schedule entries can appear here.
  const jsonTournamentIds = new Set(eventsWithCheck.map((event) => event.competeId));
  const unmapped = live.filter((item) => {
    if (!jsonTournamentIds.has(item.tournamentId)) return true;
    if (item.milestoneType) {
      return !matchedLiveKeys.has(`${item.tournamentId}|${item.milestoneType}|${item.date}`);
    }
    return !matchedLiveKeys.has(`${item.tournamentId}|${item.eventType}`);
  });

  return { diffs, unmapped, live };
}

function formatScheduleList(items) {
  const lines = [];
  const byDay = groupBy(items, (item) =>
    `${item.date} ${item.tournamentId} ${item.kind}`,
  );
  for (const [key, rows] of byDay) {
    const [date, tournamentId, kind] = key.split(" ");
    lines.push(
      `  ${date}  ${kind.padEnd(24)} ${tournamentId}  ${
        rows[0].shards?.join(",") ?? ""
      }`,
    );
  }
  return lines;
}

async function main() {
  const calendar = JSON.parse(await readFile(DATA_PATH, "utf8"));
  const now = new Date();
  const checkedDate = todayUtcDate();
  const report = {
    checkedAt: now.toISOString(),
    lastCheckedInJson: calendar.lastChecked,
    sources: [],
    diffs: [],
    unmapped: [],
    warnings: [],
    written: false,
  };

  if (!JSON_ONLY) console.log(`[esports] checking sources (JSON last checked ${calendar.lastChecked})\n`);

  // 1. Primary official source: CompeteTFT schedule.
  let liveItems = [];
  try {
    const schedule = await fetchText(SCHEDULE_URL);
    report.sources.push({ name: "CompeteTFT schedule", url: SCHEDULE_URL, status: schedule.status });
    if (!schedule.ok) throw new Error(`HTTP ${schedule.status}`);
    liveItems = parseCompeteSchedule(schedule.text);
    if (liveItems.length === 0) {
      report.warnings.push("CompeteTFT schedule returned no EMEA TFT rows");
    }
  } catch (error) {
    report.warnings.push(`CompeteTFT schedule fetch failed: ${error.message}`);
  }

  // 2. Secondary sources: fetch, report status, and look for core strings.
  const checks = [
    { name: "Riot news — Prismatic Tour", url: RIOT_NEWS_URL, tokens: ["K/DA Cup", "True Damage Cup", "Ionic Spark Cup", "Tactician", "Superbrawl"] },
    { name: "TFT Ninja — Set 19 calendar", url: TFT_NINJA_URL, tokens: ["Prismatic Tour", "K/DA Cup"] },
    ...communitySources,
  ];
  const communityLinks = {};
  for (const check of checks) {
    try {
      const result = await fetchText(check.url);
      report.sources.push({ name: check.name, url: check.url, status: result.status });
      if (result.ok && check.tokens) {
        const missing = check.tokens.filter((token) => !result.text.includes(token));
        if (missing.length > 0) {
          report.warnings.push(`${check.name}: page no longer contains ${missing.join(", ")}`);
        }
      }
      if (check.url === NOVERA_TOURNAMENTS_URL && result.ok) {
        communityLinks.novera = [...new Set(
          [...result.text.matchAll(/\/tft\/tournaments\/([a-z0-9-]+)/gi)].map((m) => m[1]),
        )];
      }
      if (check.url === LIQUIPEDIA_URL && result.ok) {
        communityLinks.liquipediaHasUpcoming = result.text.includes("### Upcoming");
      }
    } catch (error) {
      report.sources.push({ name: check.name, url: check.url, status: null });
      report.warnings.push(`${check.name} fetch failed: ${error.message}`);
    }
  }

  // 3. Fetch each event's source URL so a dead link is caught and --write only
  // marks an event checked when its source answered.
  const uniqueEventSources = [...new Set(calendar.events.map((event) => event.source))];
  const sourceStatus = new Map();
  for (const url of uniqueEventSources) {
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: { "user-agent": "TeeFFTee-esports-check/1.0" },
        signal: AbortSignal.timeout(20_000),
        redirect: "follow",
      });
      // Drain a bounded amount so the socket closes cleanly.
      await response.text();
      sourceStatus.set(url, response.status);
      if (!response.ok) report.warnings.push(`event source HTTP ${response.status}: ${url}`);
    } catch (error) {
      sourceStatus.set(url, null);
      report.warnings.push(`event source fetch failed (${error.message}): ${url}`);
    }
  }

  if (liveItems.length > 0) {
    const { diffs, unmapped, live } = diffOfficial(calendar, liveItems);
    report.diffs = diffs;
    report.unmapped = unmapped;
    report.liveOfficial = live;
  }

  if (JSON_ONLY) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log("sources");
    for (const source of report.sources) {
      console.log(
        `  ${source.status === null ? "FAIL" : source.status}  ${source.name}`,
      );
    }

    console.log("\nofficial schedule vs data/esports-events.json");
    if (report.diffs.length === 0) {
      console.log("  OK — every dated official event matches the live CompeteTFT schedule.");
    } else {
      for (const diff of report.diffs) console.log(`  ${diff}`);
    }
    if (report.unmapped.length > 0) {
      console.log(
        `\n  ${report.unmapped.length} live schedule row(s) not mapped to a JSON event (review, e.g. paired-region games):`,
      );
      for (const line of formatScheduleList(report.unmapped).slice(0, 12)) console.log(line);
    }

    if (report.liveOfficial) {
      console.log("\ncurrent EMEA TFT schedule rows from competetft.com/schedule");
      for (const line of formatScheduleList(report.liveOfficial)) console.log(line);
    }

    if (report.warnings.length > 0) {
      console.log("\nwarnings");
      for (const warning of report.warnings) console.log(`  - ${warning}`);
    }

    console.log("");
    console.log(`JSON last checked: ${calendar.lastChecked}`);
    console.log(`Checked now:       ${checkedDate} (${now.toISOString()})`);
    console.log(
      `Events in JSON:    ${calendar.events.length} (${calendar.events.filter((e) => e.category === "riot").length} Riot, ${calendar.events.filter((e) => e.category === "community").length} community, ${calendar.events.filter((e) => e.category === "deadline").length} deadlines, ${calendar.events.filter((e) => e.category === "snapshot").length} snapshots)`,
    );
    if (communityLinks.novera) {
      console.log(`Novera tournament links on page: ${communityLinks.novera.length} (review manually for new upcoming events)`);
    }
  }

  const officialOk = report.diffs.length === 0 && liveItems.length > 0;
  const sourcesOk = [...sourceStatus.values()].every((status) => status !== null && status < 400);

  if (WRITE) {
    if (!officialOk) {
      console.error("\n[esports] not writing: official schedule diff exists or schedule was unreachable.");
      process.exitCode = 1;
      return;
    }
    if (!sourcesOk) {
      console.error("\n[esports] not writing: one or more event source URLs failed to answer.");
      process.exitCode = 1;
      return;
    }
    calendar.lastChecked = checkedDate;
    for (const event of calendar.events) {
      const status = sourceStatus.get(event.source);
      if (status !== null && status >= 200 && status < 400) event.lastChecked = checkedDate;
    }
    for (const note of calendar.communityNotes ?? []) {
      const status = sourceStatus.get(note.source);
      if (status !== null && status >= 200 && status < 400) note.lastChecked = checkedDate;
    }
    await writeFile(DATA_PATH, `${JSON.stringify(calendar, null, 2)}\n`, "utf8");
    report.written = true;
    if (!JSON_ONLY) console.log(`\n[esports] updated last checked dates in data/esports-events.json to ${checkedDate}`);
  } else if (!officialOk) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(`[esports] check failed: ${error.message}`);
  process.exitCode = 1;
});
