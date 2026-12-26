/**
 * Set 19 name lookup for the MCP tools.
 *
 * Editorial names come from the same content the site renders:
 *  - comps from `src/content/comps.ts` (published Set 19 comps only)
 *  - units and traits from `src/content/set-19.ts`, with ids from the shared
 *    slug rule in `src/content/set-19-catalogue.ts`
 *
 * Lookup is forgiving about case and punctuation ("k/da", "K|DA", "KDA" all
 * resolve to the same trait) but never guesses an unknown name.
 */
import { comps } from "../src/content/comps";
import { set19Traits, set19UniqueTraits, set19Units } from "../src/content/set-19";
import {
  set19TraitId,
  set19TraitIndex,
  set19UnitId,
} from "../src/content/set-19-catalogue";
import type { Comp } from "../src/content/types";

import { SET_NUMBER } from "./constants";

export type RosterUnitInfo = {
  id: string;
  name: string;
  cost: number;
  traits: string[];
};

export type RosterTraitInfo = {
  id: string;
  name: string;
  breakpoints: number[];
};

/** Lowercase letters and digits only, so punctuation differences converge. */
export function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function parseBreakpoints(text: string): number[] {
  const numbers = (text.match(/\d+/g) ?? []).map(Number).filter((value) => Number.isFinite(value));
  return [...new Set(numbers)].sort((a, b) => a - b);
}

const unitById = new Map<string, RosterUnitInfo>();
const unitByKey = new Map<string, RosterUnitInfo>();
for (const unit of set19Units) {
  const info: RosterUnitInfo = {
    id: set19UnitId(unit.name),
    name: unit.name,
    cost: unit.cost,
    traits: [...unit.traits],
  };
  unitById.set(info.id.toLowerCase(), info);
  unitByKey.set(normalizeKey(info.name), info);
}

const traitById = new Map<string, RosterTraitInfo>();
const traitByKey = new Map<string, RosterTraitInfo>();
for (const [id, trait] of set19TraitIndex()) {
  const info: RosterTraitInfo = { id, name: trait.name, breakpoints: trait.breakpoints };
  traitById.set(id.toLowerCase(), info);
  traitByKey.set(normalizeKey(trait.name), info);
}

/**
 * Roster traits whose breakpoints the catalogue index did not carry (should not
 * happen today: the index is built from the same lists), kept so a future trait
 * still resolves by name to its real id instead of disappearing.
 */
for (const trait of [...set19Traits, ...set19UniqueTraits]) {
  const id = set19TraitId(trait.name);
  if (traitById.has(id.toLowerCase())) continue;
  const info: RosterTraitInfo = {
    id,
    name: trait.name,
    breakpoints: parseBreakpoints(trait.breakpoints),
  };
  traitById.set(id.toLowerCase(), info);
  traitByKey.set(normalizeKey(trait.name), info);
}

const set19Comps = comps.filter((comp) => comp.setNumber === SET_NUMBER && comp.published);

export function publishedSet19Comps(): Comp[] {
  return set19Comps;
}

export function allUnitNames(): string[] {
  return [...unitByKey.values()].map((unit) => unit.name);
}

export function allTraitNames(): string[] {
  return [...traitByKey.values()].map((trait) => trait.name);
}

export function allCompNames(): string[] {
  return set19Comps.map((comp) => comp.name);
}

export function findUnit(query: string): RosterUnitInfo | null {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const byId = unitById.get(trimmed.toLowerCase());
  if (byId) return byId;
  return unitByKey.get(normalizeKey(trimmed)) ?? null;
}

export function findTrait(query: string): RosterTraitInfo | null {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const byId = traitById.get(trimmed.toLowerCase());
  if (byId) return byId;
  return traitByKey.get(normalizeKey(trimmed)) ?? null;
}

/** Resolve a roster trait name (from a board unit's trait list) to its id and breakpoints. */
export function traitByName(name: string): RosterTraitInfo {
  return (
    traitByKey.get(normalizeKey(name)) ??
    traitById.get(set19TraitId(name).toLowerCase()) ?? {
      id: set19TraitId(name),
      name,
      breakpoints: [],
    }
  );
}

export function rosterUnitForId(id: string): RosterUnitInfo | null {
  return unitById.get(id.toLowerCase()) ?? null;
}

export function findComp(query: string): Comp | null {
  const trimmed = query.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  const key = normalizeKey(trimmed);
  return (
    set19Comps.find(
      (comp) =>
        comp.slug.toLowerCase() === lower ||
        comp.name.toLowerCase() === lower ||
        normalizeKey(comp.slug) === key ||
        normalizeKey(comp.name) === key,
    ) ?? null
  );
}

/** Close matches shown in an unknown-name error, never used to answer. */
export function suggestionsFor(query: string, names: string[]): string[] {
  const key = normalizeKey(query);
  if (!key) return [];
  return names
    .filter((name) => {
      const candidate = normalizeKey(name);
      return candidate.includes(key) || key.includes(candidate);
    })
    .slice(0, 5);
}
