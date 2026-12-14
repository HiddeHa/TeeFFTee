/**
 * Riot's Set 19 payload ids → the site's roster ids.
 *
 * The live 19.1 payload names units `DA_Galio19`, `DA_KSante19`, `DA_MissFortune19`.
 * The curated comps — and the fallback catalogue the site renders while Community
 * Dragon has no Set 19 tree — name the same champions `SET19_galio`,
 * `SET19_ksante`, `SET19_miss-fortune`. Without a translation every crawled
 * board scores 0% core-unit overlap, and the tier list stays on "collecting data"
 * with a full database behind it.
 *
 * The mapping is derived, not listed: the champion part of the payload id is
 * reduced to letters and digits and looked up in the roster in
 * `src/content/set-19.ts`, then run through the same slug rule that builds the
 * catalogue (`set19UnitId`). So `DA_KSante19` → "KSante" → `ksante` → roster
 * "K'Sante" → `SET19_ksante`, and a renamed champion converges instead of
 * needing a second table.
 *
 * An id that is not in the roster is returned unchanged. That keeps the site's
 * rule for anything it cannot name: show the raw id rather than invent one.
 */
import catalogue from "../src/content/catalogue.json";
import { set19Traits, set19UniqueTraits, set19Units } from "../src/content/set-19";
import { set19TraitId, set19UnitId } from "../src/content/set-19-catalogue";

/** Letters and digits only, so "K'Sante", "KSante" and "k-sante" agree. */
function keyOf(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const ROSTER = new Map<string, string>();
for (const unit of set19Units) {
  ROSTER.set(keyOf(unit.name), set19UnitId(unit.name));
}

/**
 * Candidate roster keys for a payload id, most specific first. The live set ships
 * `DA_Galio19`, `DA_19_Ahri`, `DA_Seraphine19_Indie` and
 * `DA_Akali_TrueDamage19`, so the set suffix and a variant suffix are peeled in
 * both orders before giving up.
 */
function rosterKeys(riotUnitId: string): string[] {
  if (!riotUnitId.startsWith("DA_")) return [];

  const core = riotUnitId.slice("DA_".length).replace(/^19_/, "");
  const flattened = core.replace(/19$/, "");
  const keys: string[] = [];
  const add = (value: string) => {
    const key = keyOf(value);
    if (key.length > 0 && !keys.includes(key)) keys.push(key);
  };

  add(flattened);
  add(flattened.replace(/_[A-Za-z0-9]+$/, ""));
  add(core);
  add(core.replace(/_[A-Za-z0-9]+$/, "").replace(/19$/, ""));
  return keys;
}

const cache = new Map<string, string>();

export function canonicalSet19UnitId(riotUnitId: string): string {
  const cached = cache.get(riotUnitId);
  if (cached) return cached;

  const keys = rosterKeys(riotUnitId);
  if (keys.length === 0) return riotUnitId;

  let resolved: string | undefined;
  for (const key of keys) {
    resolved = ROSTER.get(key);
    if (resolved) break;
  }

  // One short name for a longer roster name: `DA_Nunu19` is "Nunu & Willump".
  // Only accept a prefix when exactly one roster name matches it.
  const first = keys[0];
  if (!resolved && first && first.length >= 4) {
    const found = [...ROSTER.entries()].filter(([name]) => name.startsWith(first));
    if (found.length === 1) resolved = found[0]?.[1];
  }

  const result = resolved ?? riotUnitId;
  cache.set(riotUnitId, result);
  return result;
}

/* -------------------------------------------------------------------------- */
/* Traits                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The live payload names traits `DA_Juggernaut19`, `DA_KDA19`, `DA_RnB19`; the
 * roster names the same traits "Juggernaut", "K|DA", "R&B". Same derivation as
 * units: reduce the trait part to letters and digits, look it up in the roster's
 * trait lists, and give the id `set19TraitId` produces (`SET19_juggernaut`).
 *
 * Two shapes need one more step:
 *
 *  - A champion's unique trait ships as `DA_Garen19_UniqueTrait` and
 *    `DA_Seraphine19_SuperstarTrait`: the trait is named by the champion plus a
 *    stage suffix, never by the trait itself. The champion is resolved through
 *    the roster and its unique list taken, but only when that list holds exactly
 *    one trait — Sona has two, so her raw id stays visible instead of becoming a
 *    guess.
 *  - `&` in a roster name is spelled `n` in a payload id, so `R&B` is also
 *    registered as "RnB" and "RandB".
 *
 * A trait the roster does not name is returned unchanged: the live set carries
 * several the Dev Drop never listed (`DA_DemonVision19`, `DA_OceanSong19`), and a
 * guessed name would mis-count breakpoints.
 */
const TRAITS = new Map<string, string>();
for (const trait of [...set19Traits, ...set19UniqueTraits]) {
  TRAITS.set(keyOf(trait.name), set19TraitId(trait.name));
  if (trait.name.includes("&")) {
    TRAITS.set(keyOf(trait.name.replace(/&/g, "n")), set19TraitId(trait.name));
    TRAITS.set(keyOf(trait.name.replace(/&/g, "and")), set19TraitId(trait.name));
  }
}

const UNIQUE_NAMES = new Set(set19UniqueTraits.map((trait) => trait.name));

/** The link a `_UniqueTrait` payload id leaves implicit: champion → its uniques. */
const UNIQUE_BY_CHAMPION = new Map<string, string[]>();
for (const unit of set19Units) {
  const uniques = unit.traits
    .filter((name) => UNIQUE_NAMES.has(name))
    .map((name) => set19TraitId(name));
  if (uniques.length > 0) UNIQUE_BY_CHAMPION.set(keyOf(unit.name), uniques);
}

/** Unique traits of the champion an id names. Empty when it names none. */
function uniquesForChampion(core: string): string[] {
  const key = keyOf(core);
  const exact = UNIQUE_BY_CHAMPION.get(key);
  if (exact) return exact;

  // One short name for a longer roster name: "Nunu" is "Nunu & Willump".
  if (key.length < 4) return [];
  const matches = [...UNIQUE_BY_CHAMPION.entries()].filter(([name]) => name.startsWith(key));
  return matches.length === 1 ? (matches[0]?.[1] ?? []) : [];
}

const traitCache = new Map<string, string>();

export function canonicalSet19TraitId(riotTraitId: string): string {
  const cached = traitCache.get(riotTraitId);
  if (cached) return cached;

  const resolved = resolveTrait(riotTraitId);
  const result = resolved ?? riotTraitId;
  traitCache.set(riotTraitId, result);
  return result;
}

function resolveTrait(riotTraitId: string): string | undefined {
  if (!riotTraitId.startsWith("DA_")) return undefined;

  const body = riotTraitId.slice("DA_".length).replace(/^19_/, "");

  // `DA_Garen19_UniqueTrait` splits into a champion part and a stage suffix.
  const suffixed = /^(.*?)19_([A-Za-z0-9]+)$/.exec(body);
  const core = (suffixed?.[1] ?? body).replace(/19$/, "");

  // A trait the roster names directly: `DA_Juggernaut19`, `DA_TrueDamage19`.
  const direct = TRAITS.get(keyOf(core));
  if (direct) return direct;

  // The champion's unique trait, when the roster gives exactly one.
  if (suffixed) {
    const uniques = uniquesForChampion(core);
    if (uniques.length === 1) return uniques[0];
  }

  return undefined;
}

/* -------------------------------------------------------------------------- */
/* Items                                                                       */
/* -------------------------------------------------------------------------- */

type CatalogueSnapshot = { items?: Record<string, { id: string }[]> };

/** Every item id the committed catalogue knows, across its sets. */
const ITEM_IDS = new Set<string>();
for (const rows of Object.values((catalogue as unknown as CatalogueSnapshot).items ?? {})) {
  for (const row of rows) ITEM_IDS.add(row.id);
}

const itemCache = new Map<string, string>();

/**
 * `DA_JeweledGauntlet` → `TFT_Item_JeweledGauntlet`.
 *
 * Only when the catalogue actually carries the `TFT_Item_` id: the payload also
 * ships Set 19-only items (`DA_KDA19_Emblem`, `DA_ChaliceOfPower`) with no
 * counterpart, and inventing one would turn a visible gap into a guessed name.
 * Those ids are returned unchanged and stay unresolved on the page.
 */
export function canonicalSet19ItemId(itemId: string): string {
  const cached = itemCache.get(itemId);
  if (cached) return cached;

  let result = itemId;
  if (itemId.startsWith("DA_")) {
    const target = `TFT_Item_${itemId.slice("DA_".length)}`;
    if (ITEM_IDS.has(target)) result = target;
  }

  itemCache.set(itemId, result);
  return result;
}
