/**
 * TFT Coach tool implementations — read-only queries against the same Neon
 * Postgres the TeeFFTee site reads.
 *
 * Rules baked in here:
 *  - Every answer states the number of games it is based on.
 *  - Numbers are only ever read from the database. No sample means `null`, never 0%.
 *  - Unknown names throw a ToolError with a clear message and examples.
 *  - Measured cards keep the shared wording: "19.2 ladder games, 19.2 rules".
 *  - Augments are empty in the data, so version 1 does not expose them.
 */
import { sql, type SQL } from "drizzle-orm";

import type { Comp } from "../src/content/types";
import { getDb } from "../src/db/client";
import { rowsOf } from "../src/lib/db-rows";
import { formatPercent, formatPlace } from "../src/lib/format";
import { loadItemCatalogue, type ItemIndex } from "../src/lib/items";

import {
  allCompNames,
  allTraitNames,
  allUnitNames,
  findComp,
  findTrait,
  findUnit,
  normalizeKey,
  publishedSet19Comps,
  rosterUnitForId,
  suggestionsFor,
  traitByName,
} from "./catalogue";
import {
  DEFAULT_PATCH,
  MEASURED_WORDING,
  RANK_BUCKET,
  REGION_LABEL,
  RULES_LABEL,
  SAMPLE_PROMPT,
  SET_NUMBER,
} from "./constants";

export class ToolError extends Error {}

export type ToolContent = { type: "text"; text: string };

export type ToolResult = {
  content: ToolContent[];
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

export function okResult(text: string, data: Record<string, unknown>): ToolResult {
  return { content: [{ type: "text", text }], structuredContent: data };
}

export function errorResult(message: string): ToolResult {
  return {
    isError: true,
    content: [{ type: "text", text: `Error: ${message}` }],
    structuredContent: { error: message },
  };
}

type Row = Record<string, unknown>;

const DEFAULT_MIN_GAMES = 20;
const BEST_ITEMS_MIN_GAMES = 15;

function numberValue(value: unknown): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function round(value: number, digits: number): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function round2(value: number): number {
  return round(value, 2);
}

function round1(value: number): number {
  return round(value, 1);
}

function int(value: number): string {
  return Math.round(value).toLocaleString("en-US");
}

function isoOf(value: unknown): string | null {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
  }
  return null;
}

function formatTimestamp(iso: string | null): string {
  if (!iso) return "unknown time";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const day = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const time = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `${day} ${time} UTC`;
}

function measuredDetail(): string {
  if (RULES_LABEL === DEFAULT_PATCH) {
    return `Riot labels all these games ${DEFAULT_PATCH}.`;
  }
  return `Riot labels all these games ${DEFAULT_PATCH}, so this is not a ${RULES_LABEL}-only slice.`;
}

async function query<T extends Row>(statement: SQL): Promise<T[]> {
  const db = getDb();
  const result = await db.execute(statement);
  return rowsOf<T>(result);
}

function comparePatch(a: string, b: string): number {
  const left = a.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const right = b.split(".").map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(left.length, right.length);
  for (let index = 0; index < length; index += 1) {
    const delta = (left[index] ?? 0) - (right[index] ?? 0);
    if (delta !== 0) return delta;
  }
  return a.localeCompare(b);
}

type StudyRow = {
  patches: string[];
  matches: number;
  boards: number;
  computed_at: unknown;
};

async function loadStudy(): Promise<{ patches: string[]; matches: number; boards: number; computedAt: string | null } | null> {
  const rows = await query<StudyRow>(sql`
    SELECT patches, matches, boards, computed_at
    FROM board_studies
    WHERE set_number = ${SET_NUMBER}
    LIMIT 1
  `);
  const row = rows[0];
  if (!row) return null;
  return {
    patches: row.patches ?? [],
    matches: numberValue(row.matches),
    boards: numberValue(row.boards),
    computedAt: isoOf(row.computed_at),
  };
}

async function availableCompPatches(): Promise<string[]> {
  const rows = await query<{ patch: string }>(sql`
    SELECT DISTINCT s.patch
    FROM comp_stats s
    INNER JOIN comps c ON c.comp_id = s.comp_id
    WHERE c.set_number = ${SET_NUMBER} AND c.published = true
  `);
  return rows.map((row) => row.patch).sort(comparePatch);
}

async function resolvePatch(requested: unknown): Promise<{ patch: string; available: string[] }> {
  const available = await availableCompPatches();
  if (available.length === 0) {
    throw new ToolError("No Set 19 comp data is available yet.");
  }

  if (requested === undefined || requested === null) {
    const patch = available.includes(DEFAULT_PATCH) ? DEFAULT_PATCH : (available[available.length - 1] as string);
    return { patch, available };
  }

  if (typeof requested !== "string") {
    throw new ToolError(`patch must be a string such as "${DEFAULT_PATCH}".`);
  }

  const trimmed = requested.trim();
  if (!trimmed) {
    const patch = available.includes(DEFAULT_PATCH) ? DEFAULT_PATCH : (available[available.length - 1] as string);
    return { patch, available };
  }
  if (!available.includes(trimmed)) {
    throw new ToolError(
      `Unknown patch "${trimmed}" for Set 19 comp data. Available patch${available.length === 1 ? "" : "es"}: ${available.join(", ")}.`,
    );
  }
  return { patch: trimmed, available };
}

function requireName(args: Record<string, unknown>, label: string): string {
  const value = args.name;
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new ToolError(`${label} name is required. Pass a non-empty string in "name".`);
  }
  return value.trim();
}

function resolveUnitOrThrow(query: string) {
  const unit = findUnit(query);
  if (unit) return unit;
  const suggestions = suggestionsFor(query, allUnitNames());
  const hint = suggestions.length > 0 ? ` Did you mean: ${suggestions.join(", ")}?` : "";
  throw new ToolError(
    `Unknown unit "${query}". Use a Set 19 champion name such as Ahri, Vayne or Leona, or a Riot id such as SET19_ahri.${hint}`,
  );
}

function resolveCompOrThrow(query: string): Comp {
  const comp = findComp(query);
  if (comp) return comp;
  const suggestions = suggestionsFor(query, allCompNames());
  const hint = suggestions.length > 0 ? ` Did you mean: ${suggestions.join(", ")}?` : "";
  throw new ToolError(
    `Unknown comp "${query}". Call list_comps for the measured Set 19 comps, or pass a comp name such as "Choreographer Ahri" or "Juggernaut Pyke".${hint}`,
  );
}

function resolveItemShape(index: ItemIndex | null, id: string) {
  const entry = index?.get(id) ?? null;
  return {
    id,
    name: entry?.name ?? null,
    displayName: entry?.name ?? id,
    kind: entry?.kind ?? null,
  };
}

/* -------------------------------------------------------------------------- */
/* list_comps                                                                 */
/* -------------------------------------------------------------------------- */

export async function listComps(args: Record<string, unknown>): Promise<ToolResult> {
  const { patch } = await resolvePatch(args.patch);

  let minGames = DEFAULT_MIN_GAMES;
  if (args.minGames !== undefined && args.minGames !== null) {
    if (
      typeof args.minGames !== "number" ||
      !Number.isInteger(args.minGames) ||
      args.minGames < 0
    ) {
      throw new ToolError("minGames must be a whole number of 0 or more.");
    }
    minGames = args.minGames;
  }

  type StatsRow = {
    slug: string;
    name: string;
    tier: string;
    games: number;
    place_sum: number;
    top4_count: number;
    win_count: number;
    boards: number;
    computed_at: unknown;
  };

  const rows = await query<StatsRow>(sql`
    SELECT
      c.slug,
      c.name,
      c.tier,
      sum(s.games)::int AS games,
      sum(s.place_sum)::int AS place_sum,
      sum(s.top4_count)::int AS top4_count,
      sum(s.win_count)::int AS win_count,
      sum(s.boards)::int AS boards,
      max(s.computed_at) AS computed_at
    FROM comp_stats s
    INNER JOIN comps c ON c.comp_id = s.comp_id
    WHERE s.patch = ${patch}
      AND s.rank_bucket = ${RANK_BUCKET}
      AND c.set_number = ${SET_NUMBER}
      AND c.published = true
    GROUP BY c.slug, c.name, c.tier
    HAVING sum(s.games) >= ${minGames}
    ORDER BY (sum(s.place_sum)::float8 / NULLIF(sum(s.games), 0)) ASC,
             sum(s.games) DESC,
             c.name ASC
  `);

  type ScopeBoardsRow = { boards: number };
  const scopeRows = await query<ScopeBoardsRow>(sql`
    SELECT sum(per_region.boards)::int AS boards
    FROM (
      SELECT region, max(boards)::int AS boards
      FROM comp_stats
      WHERE patch = ${patch} AND rank_bucket = ${RANK_BUCKET}
      GROUP BY region
    ) per_region
  `);
  const scopeBoards = numberValue(scopeRows[0]?.boards);

  let totalGamesListed = 0;
  let latestComputedAt: string | null = null;
  const compsOut = rows.map((row) => {
    const games = numberValue(row.games);
    const placeSum = numberValue(row.place_sum);
    const top4 = numberValue(row.top4_count);
    const wins = numberValue(row.win_count);
    const boards = numberValue(row.boards);
    const avgPlacement = games > 0 ? round2(placeSum / games) : null;
    const winRatePercent = games > 0 ? round1((wins / games) * 100) : null;
    const top4RatePercent = games > 0 ? round1((top4 / games) * 100) : null;
    const pickRatePercent = boards > 0 ? round1((games / boards) * 100) : null;
    totalGamesListed += games;
    const computedAt = isoOf(row.computed_at);
    if (computedAt && (!latestComputedAt || computedAt > latestComputedAt)) latestComputedAt = computedAt;
    return {
      name: row.name,
      slug: row.slug,
      tier: row.tier,
      pickRatePercent,
      winRatePercent,
      top4RatePercent,
      avgPlacement,
      games,
    };
  });

  const measuredCard = {
    wording: MEASURED_WORDING,
    detail: measuredDetail(),
    scope: `comp_stats, Master+ · ${REGION_LABEL}, ${int(scopeBoards)} boards, computed ${formatTimestamp(latestComputedAt)}`,
    games: totalGamesListed,
  };

  const lines: string[] = [
    `Set ${SET_NUMBER} · patch ${patch} · Master+ · ${REGION_LABEL} · ${MEASURED_WORDING}`,
    `Best comps with at least ${minGames} games, sorted by average placement (lowest first).`,
  ];

  if (compsOut.length === 0) {
    lines.push(
      `No comp in patch ${patch} has at least ${minGames} games. Lower minGames to see smaller samples.`,
    );
  } else {
    compsOut.forEach((comp, index) => {
      lines.push(
        `${index + 1}. ${comp.name} (${comp.tier}) — ${formatPlace(comp.avgPlacement ?? 0)} avg place, ${comp.winRatePercent ?? 0}% win, ${comp.top4RatePercent ?? 0}% top 4, ${comp.pickRatePercent ?? 0}% pick, ${int(comp.games)} games`,
      );
    });
  }
  lines.push(
    `Sample: ${int(totalGamesListed)} classified games across the listed comps, out of ${int(scopeBoards)} boards in the ${patch} Master+ scope (computed ${formatTimestamp(latestComputedAt)}).`,
    "Every number above is based on the games shown beside it.",
  );

  return okResult(lines.join("\n"), {
    patch,
    scope: `Set ${SET_NUMBER} · patch ${patch} · Master+ · ${REGION_LABEL}`,
    minGames,
    count: compsOut.length,
    totalGamesListed,
    scopeBoards,
    measuredWording: MEASURED_WORDING,
    measuredCard,
    comps: compsOut,
  });
}

/* -------------------------------------------------------------------------- */
/* get_comp                                                                   */
/* -------------------------------------------------------------------------- */

export async function getComp(args: Record<string, unknown>): Promise<ToolResult> {
  const name = requireName(args, "Comp");
  const comp = resolveCompOrThrow(name);
  const { patch } = await resolvePatch(args.patch);

  type CompStatsRow = {
    games: number;
    place_sum: number;
    top4_count: number;
    win_count: number;
    boards: number;
    computed_at: unknown;
  };

  const statsRows = await query<CompStatsRow>(sql`
    SELECT
      sum(s.games)::int AS games,
      sum(s.place_sum)::int AS place_sum,
      sum(s.top4_count)::int AS top4_count,
      sum(s.win_count)::int AS win_count,
      sum(s.boards)::int AS boards,
      max(s.computed_at) AS computed_at
    FROM comp_stats s
    INNER JOIN comps c ON c.comp_id = s.comp_id
    WHERE c.slug = ${comp.slug}
      AND s.patch = ${patch}
      AND s.rank_bucket = ${RANK_BUCKET}
  `);
  const statsRow = statsRows[0];
  const games = numberValue(statsRow?.games);
  const boards = numberValue(statsRow?.boards);
  const computedAt = isoOf(statsRow?.computed_at);

  let itemIndex: ItemIndex | null = null;
  try {
    itemIndex = await loadItemCatalogue(SET_NUMBER);
  } catch {
    itemIndex = null;
  }

  const priorityByUnit = new Map<string, string[]>();
  for (const entry of comp.itemPriority) priorityByUnit.set(entry.unitId, entry.chain);

  const boardUnitIds = new Set(comp.board.map((slot) => slot.id));
  const extraPriorityUnits = comp.itemPriority
    .map((entry) => entry.unitId)
    .filter((unitId) => !boardUnitIds.has(unitId));

  const unitIds = [...comp.board.map((slot) => slot.id), ...extraPriorityUnits];

  const units = unitIds.map((unitId) => {
    const roster = rosterUnitForId(unitId);
    const slot = comp.board.find((entry) => entry.id === unitId) ?? null;
    const boardItems = (slot?.items ?? []).map((itemId) => resolveItemShape(itemIndex, itemId));
    const priorityItems = (priorityByUnit.get(unitId) ?? []).map((itemId) =>
      resolveItemShape(itemIndex, itemId),
    );
    return {
      id: unitId,
      name: roster?.name ?? unitId,
      cost: roster?.cost ?? null,
      star: slot?.star ?? null,
      role: comp.coreUnits.includes(unitId) ? "core" : "flex",
      traits: roster?.traits ?? [],
      items: boardItems,
      itemPriority: priorityItems,
    };
  });

  const traitCounts = new Map<string, number>();
  for (const unit of units) {
    for (const trait of unit.traits) {
      traitCounts.set(trait, (traitCounts.get(trait) ?? 0) + 1);
    }
  }
  const traits = [...traitCounts.entries()]
    .map(([traitName, count]) => {
      const info = traitByName(traitName);
      const firstBreakpoint = info.breakpoints[0] ?? null;
      return {
        id: info.id,
        name: info.name,
        units: count,
        breakpoints: info.breakpoints,
        active: firstBreakpoint === null ? null : count >= firstBreakpoint,
      };
    })
    .sort((a, b) => b.units - a.units || a.name.localeCompare(b.name));

  const definingTrait = comp.definingTrait ? traitByName(comp.definingTrait) : null;

  let measured: Record<string, unknown> | null = null;
  let measuredText: string;
  if (games > 0) {
    const placeSum = numberValue(statsRow?.place_sum);
    const top4 = numberValue(statsRow?.top4_count);
    const wins = numberValue(statsRow?.win_count);
    const avgPlacement = round2(placeSum / games);
    const top4Rate = top4 / games;
    const winRate = wins / games;
    const pickRate = boards > 0 ? games / boards : 0;

    const cards = [
      { label: "Games (n)", value: int(games), detail: `${comp.name} boards` },
      { label: "Avg place", value: formatPlace(avgPlacement), detail: `n=${int(games)}` },
      { label: "Top 4", value: formatPercent(top4Rate, 1), detail: `n=${int(games)}` },
      { label: "Win rate", value: formatPercent(winRate, 1), detail: `n=${int(games)}` },
      {
        label: "Pick rate",
        value: formatPercent(pickRate, 1),
        detail: `${int(boards)} ${patch} boards`,
      },
    ];

    measured = {
      wording: MEASURED_WORDING,
      detail: measuredDetail(),
      scope: `${comp.name} · ${MEASURED_WORDING} · comp_stats, Master+ · ${REGION_LABEL}, ${int(boards)} boards, computed ${formatTimestamp(computedAt)}`,
      games,
      boards,
      avgPlacement,
      top4RatePercent: round1(top4Rate * 100),
      winRatePercent: round1(winRate * 100),
      pickRatePercent: round1(pickRate * 100),
      computedAt,
      cards,
    };
    measuredText = `${MEASURED_WORDING} — ${int(games)} games, ${formatPlace(avgPlacement)} avg placement, ${formatPercent(top4Rate, 1)} top 4, ${formatPercent(winRate, 1)} win, ${formatPercent(pickRate, 1)} pick. Scope: Master+ · ${REGION_LABEL}, ${int(boards)} boards, computed ${formatTimestamp(computedAt)}.`;
  } else {
    measuredText = `No measured sample yet for ${comp.name} in patch ${patch} (0 games in comp_stats). Do not invent numbers for this comp.`;
  }

  const lines: string[] = [
    `${comp.name} — tier ${comp.tier} · ${comp.playstyle} · ${comp.difficulty} · Set ${comp.setNumber} patch ${comp.patch}`,
    comp.summary,
    "",
    `Units (${units.length}):`,
    ...units.map((unit) => {
      const items = unit.items.map((item) => item.displayName).join(", ");
      const priority = unit.itemPriority.map((item) => item.displayName).join(" → ");
      const cost = unit.cost === null ? "" : `, ${unit.cost}-cost`;
      const star = unit.star === null ? "" : `, ${unit.star}★`;
      return `- ${unit.name}${cost}${star} [${unit.role}]${items ? ` — items: ${items}` : ""}${priority && priority !== items ? ` — priority: ${priority}` : ""}${unit.traits.length ? ` — traits: ${unit.traits.join(", ")}` : ""}`;
    }),
    "",
    `Traits: ${traits.length > 0 ? traits.map((trait) => `${trait.name} (${trait.units} units${trait.breakpoints.length > 0 ? `; breakpoints ${trait.breakpoints.join("/")}` : ""})`).join(", ") : "none from the Set 19 roster"}`,
    definingTrait ? `Defining trait: ${definingTrait.name}` : "",
    "",
    `Leveling: ${comp.leveling}`,
    ...comp.stages.map((stage) => `- Stage ${stage.stage}: ${stage.plan}`),
    "",
    `Measured: ${measuredText}`,
  ].filter((line) => line.length > 0);

  return okResult(lines.join("\n"), {
    comp: {
      name: comp.name,
      slug: comp.slug,
      tier: comp.tier,
      setNumber: comp.setNumber,
      patch: comp.patch,
      playstyle: comp.playstyle,
      difficulty: comp.difficulty,
      summary: comp.summary,
      updatedAt: comp.updatedAt,
    },
    units,
    traits,
    definingTrait: definingTrait ? { id: definingTrait.id, name: definingTrait.name } : null,
    leveling: {
      notes: comp.leveling,
      stages: comp.stages,
    },
    measured,
    measuredWording: MEASURED_WORDING,
    activePatch: patch,
    augments: null,
    augmentNote: "Augments are empty in the data and are not included in version 1.",
  });
}

/* -------------------------------------------------------------------------- */
/* unit_stats                                                                 */
/* -------------------------------------------------------------------------- */

export async function unitStats(args: Record<string, unknown>): Promise<ToolResult> {
  const name = requireName(args, "Unit");
  const unit = resolveUnitOrThrow(name);

  type UnitRow = {
    games: number;
    avg_placement: number;
    top4_rate: number;
    win_rate: number;
    pick_rate: number;
    extra: Record<string, number> | null;
    computed_at: unknown;
  };

  type ItemUnitRow = {
    item_id: string;
    item_name: string | null;
    games: number;
    avg_placement: number;
    top4_rate: number;
    win_rate: number;
    extra: Record<string, number> | null;
  };

  const [unitRows, itemRows, study] = await Promise.all([
    query<UnitRow>(sql`
      SELECT
        games,
        avg_placement::float8 AS avg_placement,
        top4_rate::float8 AS top4_rate,
        win_rate::float8 AS win_rate,
        pick_rate::float8 AS pick_rate,
        extra,
        computed_at
      FROM board_entity_stats
      WHERE set_number = ${SET_NUMBER} AND kind = 'unit' AND unit_id = ${unit.id}
      LIMIT 1
    `),
    query<ItemUnitRow>(sql`
      SELECT
        be.item_id,
        i.name AS item_name,
        be.games,
        be.avg_placement::float8 AS avg_placement,
        be.top4_rate::float8 AS top4_rate,
        be.win_rate::float8 AS win_rate,
        be.extra
      FROM board_entity_stats be
      LEFT JOIN items i ON i.item_id = be.item_id
      WHERE be.set_number = ${SET_NUMBER}
        AND be.kind = 'item-unit'
        AND be.unit_id = ${unit.id}
      ORDER BY be.games DESC
      LIMIT 15
    `),
    loadStudy(),
  ]);

  const row = unitRows[0];
  const bestItems = itemRows
    .map((item) => ({
      id: item.item_id,
      name: item.item_name ?? item.item_id,
      games: numberValue(item.games),
      boards: numberValue(item.extra?.boards),
      avgPlacement: round2(numberValue(item.avg_placement)),
      top4RatePercent: round1(numberValue(item.top4_rate) * 100),
      winRatePercent: round1(numberValue(item.win_rate) * 100),
    }))
    .filter((item) => item.games >= BEST_ITEMS_MIN_GAMES)
    .sort((a, b) => a.avgPlacement - b.avgPlacement || b.games - a.games)
    .slice(0, 5);

  const traitsText = unit.traits.length > 0 ? `, traits: ${unit.traits.join(", ")}` : "";

  if (!row) {
    const text = `${unit.name} (${unit.id}, ${unit.cost}-cost${traitsText}) — no measured sample yet in the Set ${SET_NUMBER} study (0 games). Do not invent numbers for this unit.`;
    return okResult(text, {
      unit: { id: unit.id, name: unit.name, cost: unit.cost, traits: unit.traits },
      games: 0,
      measured: null,
      measuredWording: MEASURED_WORDING,
      note: "No sample yet for this unit in the current study.",
    });
  }

  const games = numberValue(row.games);
  const avgPlacement = round2(numberValue(row.avg_placement));
  const top4Rate = numberValue(row.top4_rate);
  const winRate = numberValue(row.win_rate);
  const pickRate = numberValue(row.pick_rate);
  const computedAt = isoOf(row.computed_at);
  const computedText = study?.computedAt ?? computedAt;

  const measured = {
    wording: MEASURED_WORDING,
    detail: measuredDetail(),
    scope: `${unit.name} · ${MEASURED_WORDING} · board_entity_stats, Master+ · ${REGION_LABEL}${study ? `, ${int(study.boards)} boards from ${int(study.matches)} matches (patch ${study.patches.join(", ")})` : ""}, computed ${formatTimestamp(computedText)}`,
    games,
    avgPlacement,
    top4RatePercent: round1(top4Rate * 100),
    winRatePercent: round1(winRate * 100),
    pickRatePercent: round1(pickRate * 100),
    computedAt: computedText,
  };

  const lines = [
    `${unit.name} (${unit.id}, ${unit.cost}-cost${traitsText})`,
    `${MEASURED_WORDING} — ${int(games)} games, ${formatPlace(avgPlacement)} avg placement, ${formatPercent(top4Rate, 1)} top 4, ${formatPercent(winRate, 1)} win, ${formatPercent(pickRate, 1)} pick.`,
    bestItems.length > 0
      ? `Best items (item-unit samples with at least ${BEST_ITEMS_MIN_GAMES} games, ranked by average placement; correlation, not proof):`
      : `Best items: no item-unit sample with at least ${BEST_ITEMS_MIN_GAMES} games for ${unit.name}.`,
    ...bestItems.map(
      (item) =>
        `- ${item.name}: ${formatPlace(item.avgPlacement)} avg placement over ${int(item.games)} games${item.boards > 0 ? ` (${int(item.boards)} boards)` : ""}`,
    ),
    `Scope: Master+ · ${REGION_LABEL}${study ? ` · ${int(study.boards)} boards from ${int(study.matches)} matches` : ""}, computed ${formatTimestamp(computedText)}.`,
  ];

  return okResult(lines.join("\n"), {
    unit: { id: unit.id, name: unit.name, cost: unit.cost, traits: unit.traits },
    games,
    avgPlacement,
    top4RatePercent: measured.top4RatePercent,
    winRatePercent: measured.winRatePercent,
    pickRatePercent: measured.pickRatePercent,
    avgStar: (() => {
      const starSum = numberValue(row.extra?.starSum);
      return games > 0 && starSum > 0 ? round2(starSum / games) : null;
    })(),
    bestItems,
    measured,
    measuredWording: MEASURED_WORDING,
  });
}

/* -------------------------------------------------------------------------- */
/* item_stats                                                                 */
/* -------------------------------------------------------------------------- */

type ItemIdentity = { id: string; name: string | null; kind: string | null };

async function resolveItemOrThrow(queryText: string): Promise<ItemIdentity> {
  const trimmed = queryText.trim();
  const key = normalizeKey(trimmed);

  const direct = await query<{ item_id: string; name: string | null; kind: string | null }>(sql`
    SELECT
      i.item_id,
      i.name,
      i.kind,
      EXISTS (
        SELECT 1 FROM board_entity_stats be
        WHERE be.set_number = ${SET_NUMBER}
          AND be.kind = 'item'
          AND be.item_id = i.item_id
      ) AS in_view
    FROM items i
    WHERE lower(i.item_id) = lower(${trimmed})
       OR lower(i.name) = lower(${trimmed})
       OR regexp_replace(lower(i.name), '[^a-z0-9]', '', 'g') = ${key}
    ORDER BY in_view DESC, i.item_id
    LIMIT 1
  `);
  const match = direct[0];
  if (match) return { id: match.item_id, name: match.name, kind: match.kind };

  // Set 19-only items (emblems, special items) are in the stats view before the
  // shared item table has their name. An exact id still identifies them; no name
  // is invented.
  const viewMatch = await query<{ item_id: string }>(sql`
    SELECT item_id
    FROM board_entity_stats
    WHERE set_number = ${SET_NUMBER} AND kind = 'item' AND lower(item_id) = lower(${trimmed})
    LIMIT 1
  `);
  const viewHit = viewMatch[0];
  if (viewHit) return { id: viewHit.item_id, name: null, kind: null };

  throw new ToolError(
    `Unknown item "${trimmed}". Use an item name such as "Guinsoo's Rageblade", "Jeweled Gauntlet" or "Warmog's Armor", or an item id such as TFT_Item_JeweledGauntlet.`,
  );
}

export async function itemStats(args: Record<string, unknown>): Promise<ToolResult> {
  const name = requireName(args, "Item");
  const item = await resolveItemOrThrow(name);
  const displayName = item.name ?? item.id;

  type ItemRow = {
    games: number;
    avg_placement: number;
    top4_rate: number;
    win_rate: number;
    pick_rate: number;
    extra: Record<string, number> | null;
    computed_at: unknown;
  };

  type HolderRow = {
    unit_id: string;
    games: number;
    avg_placement: number;
    top4_rate: number;
    extra: Record<string, number> | null;
  };

  const [itemRows, holderRows, study] = await Promise.all([
    query<ItemRow>(sql`
      SELECT
        games,
        avg_placement::float8 AS avg_placement,
        top4_rate::float8 AS top4_rate,
        win_rate::float8 AS win_rate,
        pick_rate::float8 AS pick_rate,
        extra,
        computed_at
      FROM board_entity_stats
      WHERE set_number = ${SET_NUMBER} AND kind = 'item' AND item_id = ${item.id}
      LIMIT 1
    `),
    query<HolderRow>(sql`
      SELECT
        unit_id,
        games,
        avg_placement::float8 AS avg_placement,
        top4_rate::float8 AS top4_rate,
        extra
      FROM board_entity_stats
      WHERE set_number = ${SET_NUMBER}
        AND kind = 'item-unit'
        AND item_id = ${item.id}
        AND games >= ${BEST_ITEMS_MIN_GAMES}
      ORDER BY avg_placement ASC, games DESC
      LIMIT 3
    `),
    loadStudy(),
  ]);

  const row = itemRows[0];
  if (!row) {
    const text = `${displayName}${item.kind ? ` (${item.kind})` : ""} — no measured sample yet in the Set ${SET_NUMBER} study (0 games). Do not invent numbers for this item.`;
    return okResult(text, {
      item: { id: item.id, name: item.name, kind: item.kind },
      games: 0,
      measured: null,
      measuredWording: MEASURED_WORDING,
      note: "No sample yet for this item in the current study.",
    });
  }

  const games = numberValue(row.games);
  const boards = numberValue(row.extra?.boards);
  const avgPlacement = round2(numberValue(row.avg_placement));
  const top4Rate = numberValue(row.top4_rate);
  const winRate = numberValue(row.win_rate);
  const pickRate = numberValue(row.pick_rate);
  const computedAt = isoOf(row.computed_at);
  const computedText = study?.computedAt ?? computedAt;

  const bestUnits = holderRows.map((holder) => {
    const roster = rosterUnitForId(holder.unit_id);
    return {
      id: holder.unit_id,
      name: roster?.name ?? holder.unit_id,
      games: numberValue(holder.games),
      boards: numberValue(holder.extra?.boards),
      avgPlacement: round2(numberValue(holder.avg_placement)),
      top4RatePercent: round1(numberValue(holder.top4_rate) * 100),
    };
  });

  const measured = {
    wording: MEASURED_WORDING,
    detail: measuredDetail(),
    scope: `${displayName} · ${MEASURED_WORDING} · board_entity_stats, Master+ · ${REGION_LABEL}${study ? `, ${int(study.boards)} boards from ${int(study.matches)} matches (patch ${study.patches.join(", ")})` : ""}, computed ${formatTimestamp(computedText)}`,
    games,
    boards,
    avgPlacement,
    top4RatePercent: round1(top4Rate * 100),
    winRatePercent: round1(winRate * 100),
    pickRatePercent: round1(pickRate * 100),
    computedAt: computedText,
  };

  const lines = [
    `${displayName}${item.name ? ` (${item.id}${item.kind ? `, ${item.kind}` : ""})` : ` (${item.id})`}`,
    `${MEASURED_WORDING} — ${int(games)} games (item appearances) across ${int(boards)} boards, ${formatPlace(avgPlacement)} avg placement, ${formatPercent(top4Rate, 1)} top 4, ${formatPercent(winRate, 1)} win, ${formatPercent(pickRate, 1)} pick.`,
    bestUnits.length > 0
      ? `Best holders (item-unit samples with at least ${BEST_ITEMS_MIN_GAMES} games; correlation, not proof):`
      : `Best holders: no unit-item sample with at least ${BEST_ITEMS_MIN_GAMES} games for ${displayName}.`,
    ...bestUnits.map(
      (unit) =>
        `- ${unit.name}: ${formatPlace(unit.avgPlacement)} avg placement over ${int(unit.games)} games${unit.boards > 0 ? ` (${int(unit.boards)} boards)` : ""}`,
    ),
    `Scope: Master+ · ${REGION_LABEL}${study ? ` · ${int(study.boards)} boards from ${int(study.matches)} matches` : ""}, computed ${formatTimestamp(computedText)}.`,
  ];

  return okResult(lines.join("\n"), {
    item: { id: item.id, name: item.name, kind: item.kind },
    games,
    boards,
    avgPlacement,
    top4RatePercent: measured.top4RatePercent,
    winRatePercent: measured.winRatePercent,
    pickRatePercent: measured.pickRatePercent,
    bestUnits,
    measured,
    measuredWording: MEASURED_WORDING,
  });
}

/* -------------------------------------------------------------------------- */
/* trait_stats                                                                */
/* -------------------------------------------------------------------------- */

export async function traitStats(args: Record<string, unknown>): Promise<ToolResult> {
  const name = requireName(args, "Trait");
  const trimmed = name.trim();
  const resolved = findTrait(trimmed);

  let traitId: string;
  let traitName: string;
  let breakpoints: number[];
  if (resolved) {
    traitId = resolved.id;
    traitName = resolved.name;
    breakpoints = resolved.breakpoints;
  } else if (/^(SET19_|DA_)/i.test(trimmed)) {
    // Live payload ids the roster does not name (Demon Vision, Ocean Song, ...)
    // stay raw. Only an exact id from the stats view can answer.
    traitId = trimmed;
    traitName = trimmed;
    breakpoints = [];
  } else {
    const suggestions = suggestionsFor(trimmed, allTraitNames());
    const hint = suggestions.length > 0 ? ` Did you mean: ${suggestions.join(", ")}?` : "";
    throw new ToolError(
      `Unknown trait "${trimmed}". Use a Set 19 trait name such as Juggernaut, Choreographer or K/DA.${hint}`,
    );
  }

  type TraitRow = {
    games: number;
    avg_placement: number;
    top4_rate: number;
    win_rate: number;
    pick_rate: number;
    extra: Record<string, number> | null;
    computed_at: unknown;
  };

  type CommonUnitRow = { unit_id: string; boards: number };

  const [traitRows, commonRows, study] = await Promise.all([
    query<TraitRow>(sql`
      SELECT
        games,
        avg_placement::float8 AS avg_placement,
        top4_rate::float8 AS top4_rate,
        win_rate::float8 AS win_rate,
        pick_rate::float8 AS pick_rate,
        extra,
        computed_at
      FROM board_entity_stats
      WHERE set_number = ${SET_NUMBER} AND kind = 'trait' AND trait_id = ${traitId}
      LIMIT 1
    `),
    query<CommonUnitRow>(sql`
      SELECT pu.unit_id, count(distinct (pu.match_id, pu.puuid))::int AS boards
      FROM participant_traits pt
      INNER JOIN participant_units pu
        ON pu.match_id = pt.match_id AND pu.puuid = pt.puuid
      INNER JOIN matches m ON m.match_id = pt.match_id
      WHERE m.set_number = ${SET_NUMBER}
        AND m.patch = ${DEFAULT_PATCH}
        AND pt.trait_id = ${traitId}
      GROUP BY pu.unit_id
      ORDER BY boards DESC, pu.unit_id ASC
      LIMIT 5
    `),
    loadStudy(),
  ]);

  const row = traitRows[0];
  if (!row) {
    const text = `${traitName}${resolved ? ` (${traitId})` : ""} — no measured sample yet in the Set ${SET_NUMBER} study (0 games). Do not invent numbers for this trait.`;
    return okResult(text, {
      trait: {
        id: traitId,
        name: resolved ? traitName : null,
        breakpoints,
        rawId: resolved ? null : traitId,
      },
      games: 0,
      measured: null,
      measuredWording: MEASURED_WORDING,
      note: "No sample yet for this trait in the current study.",
    });
  }

  const games = numberValue(row.games);
  const avgPlacement = round2(numberValue(row.avg_placement));
  const top4Rate = numberValue(row.top4_rate);
  const winRate = numberValue(row.win_rate);
  const pickRate = numberValue(row.pick_rate);
  const tierSum = numberValue(row.extra?.tierSum);
  const avgTier = games > 0 && tierSum > 0 ? round2(tierSum / games) : null;
  const computedAt = isoOf(row.computed_at);
  const computedText = study?.computedAt ?? computedAt;

  const commonUnits = commonRows.map((entry) => {
    const roster = rosterUnitForId(entry.unit_id);
    const unitBoards = numberValue(entry.boards);
    return {
      id: entry.unit_id,
      name: roster?.name ?? entry.unit_id,
      boards: unitBoards,
      sharePercent: games > 0 ? round1((unitBoards / games) * 100) : null,
    };
  });

  const measured = {
    wording: MEASURED_WORDING,
    detail: measuredDetail(),
    scope: `${traitName} · ${MEASURED_WORDING} · board_entity_stats, Master+ · ${REGION_LABEL}${study ? `, ${int(study.boards)} boards from ${int(study.matches)} matches (patch ${study.patches.join(", ")})` : ""}, computed ${formatTimestamp(computedText)}`,
    games,
    avgPlacement,
    top4RatePercent: round1(top4Rate * 100),
    winRatePercent: round1(winRate * 100),
    pickRatePercent: round1(pickRate * 100),
    avgTier,
    computedAt: computedText,
  };

  const lines = [
    `${traitName}${resolved ? ` (${traitId}${breakpoints.length > 0 ? `, breakpoints ${breakpoints.join("/")}` : ""})` : ` (${traitId}, name not in the Set 19 roster)`}`,
    `${MEASURED_WORDING} — ${int(games)} games (boards with the trait active), ${formatPlace(avgPlacement)} avg placement, ${formatPercent(top4Rate, 1)} top 4, ${formatPercent(winRate, 1)} win, ${formatPercent(pickRate, 1)} pick${avgTier !== null ? `, average activation tier ${avgTier.toFixed(2)}` : ""}.`,
    commonUnits.length > 0
      ? `Common units on boards with ${traitName} (counted from the ${DEFAULT_PATCH} crawl):`
      : `Common units: no raw unit sample for ${traitName} in the ${DEFAULT_PATCH} crawl.`,
    ...commonUnits.map(
      (unit) =>
        `- ${unit.name}: ${int(unit.boards)} games${unit.sharePercent !== null ? ` (${unit.sharePercent}% of ${int(games)} boards)` : ""}`,
    ),
    `Scope: Master+ · ${REGION_LABEL}${study ? ` · ${int(study.boards)} boards from ${int(study.matches)} matches` : ""}, computed ${formatTimestamp(computedText)}.`,
  ];

  return okResult(lines.join("\n"), {
    trait: {
      id: traitId,
      name: resolved ? traitName : null,
      breakpoints,
      rawId: resolved ? null : traitId,
    },
    games,
    avgPlacement,
    top4RatePercent: measured.top4RatePercent,
    winRatePercent: measured.winRatePercent,
    pickRatePercent: measured.pickRatePercent,
    avgTier,
    commonUnits,
    measured,
    measuredWording: MEASURED_WORDING,
  });
}

/* -------------------------------------------------------------------------- */
/* how_to_use                                                                 */
/* -------------------------------------------------------------------------- */

export async function howToUse(): Promise<ToolResult> {
  type CorpusRow = { classified_games: number };
  let study: { patches: string[]; matches: number; boards: number; computedAt: string | null } | null = null;
  let classifiedGames: number | null = null;
  let dataError: string | null = null;

  try {
    study = await loadStudy();
    const corpusRows = await query<CorpusRow>(sql`
      SELECT sum(s.games)::int AS classified_games
      FROM comp_stats s
      INNER JOIN comps c ON c.comp_id = s.comp_id
      WHERE s.patch = ${DEFAULT_PATCH}
        AND s.rank_bucket = ${RANK_BUCKET}
        AND c.set_number = ${SET_NUMBER}
        AND c.published = true
    `);
    classifiedGames = numberValue(corpusRows[0]?.classified_games);
  } catch {
    dataError = "The database is not reachable right now, so no game counts are available.";
  }

  const dataLine =
    study && classifiedGames !== null
      ? `Current data: Set ${SET_NUMBER} · patch ${DEFAULT_PATCH} · Master+ · ${REGION_LABEL} · board study ${int(study.boards)} boards from ${int(study.matches)} matches (patch ${study.patches.join(", ")}), computed ${formatTimestamp(study.computedAt)}; comp_stats ${int(classifiedGames)} classified games across ${publishedSet19Comps().length} published comps.`
      : dataError ?? "Current data: no sample is available yet.";

  const lines = [
    `TFT Coach — how to use (Set ${SET_NUMBER}, current patch ${DEFAULT_PATCH}, ${RULES_LABEL} rules)`,
    "Public read-only MCP server for TeeFFTee. No login, no API key.",
    "",
    "Tools:",
    "- list_comps(patch?, minGames?) — best comps with pick rate, win rate, average placement and games. Defaults: current patch, at least 20 games.",
    "- get_comp(name) — units, items per unit, traits, leveling notes and the measured cards for one comp.",
    "- unit_stats(name) — average placement, games and best items for one unit.",
    "- item_stats(name) — average placement, games and boards for one item.",
    "- trait_stats(name) — average placement, games, average activation tier and common units for one trait.",
    "- how_to_use() — this guide and the current patch.",
    "",
    "Answer rules:",
    "- Every answer must say how many games it is based on.",
    `- Measured cards keep the site's wording: "${MEASURED_WORDING}".`,
    "- Never make up numbers. If a tool returns no sample or an error, say so.",
    "- Unknown comp, unit, item or trait names return a clear error. Ask for a valid name or call list_comps.",
    "- Augments are empty in the data and are not included in version 1.",
    "- The server is read-only. It changes nothing.",
    "",
    `Sample prompt: "${SAMPLE_PROMPT}"`,
    dataLine,
  ];

  return okResult(lines.join("\n"), {
    currentPatch: DEFAULT_PATCH,
    rules: RULES_LABEL,
    setNumber: SET_NUMBER,
    rankBucket: RANK_BUCKET,
    regions: REGION_LABEL,
    measuredWording: MEASURED_WORDING,
    scoreScope: "Master+ · EUW + KR",
    tools: [
      { name: "list_comps", usage: "list_comps(patch?, minGames?)" },
      { name: "get_comp", usage: "get_comp(name)" },
      { name: "unit_stats", usage: "unit_stats(name)" },
      { name: "item_stats", usage: "item_stats(name)" },
      { name: "trait_stats", usage: "trait_stats(name)" },
      { name: "how_to_use", usage: "how_to_use()" },
    ],
    rulesText: [
      "Every answer must say how many games it is based on.",
      `Measured cards keep the site's wording: "${MEASURED_WORDING}".`,
      "Never make up numbers.",
      "Unknown names return a clear error.",
      "Augments are not included in version 1.",
      "Read-only; no login, no key.",
    ],
    samplePrompt: SAMPLE_PROMPT,
    augmentsIncluded: false,
    data: study
      ? {
          study: {
            patches: study.patches,
            matches: study.matches,
            boards: study.boards,
            computedAt: study.computedAt,
          },
          classifiedGames,
          publishedComps: publishedSet19Comps().length,
        }
      : null,
  });
}
