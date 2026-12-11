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
import { set19Units } from "../src/content/set-19";
import { set19UnitId } from "../src/content/set-19-catalogue";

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
