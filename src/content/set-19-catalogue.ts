/**
 * Set 19 unit ids, derived from the published roster.
 *
 * Community Dragon has no Set 19 tree yet (the PBE payload still stops at Set
 * 18), so `load-assets --set 19` cannot fill the `units` table and there is no
 * snapshot to export. A comp board still has to name its units by something, and
 * that something is Riot's own id: the 19.0 PBE build addresses units as
 * `SET19_<champion>`, the same ids La Casita del TFT's team-builder export
 * carries (`SET19_miss-fortune`, `SET19_ksante`, `SET19_akali-kda`).
 *
 * So the id is a rule over the roster name rather than a second list that can
 * drift from `set-19.ts`:
 *
 *   "Miss Fortune"        -> SET19_miss-fortune
 *   "K'Sante"             -> SET19_ksante
 *   "Nunu & Willump"      -> SET19_nunu-willump
 *   "Dr. Mundo"           -> SET19_dr-mundo
 *   "Akali (K|DA)"        -> SET19_akali-kda
 *
 * Names and costs are the roster's (Riot's Dev Drop, transcribed in `set-19.ts`).
 * Portraits come from `set-19-portraits.ts`, the artwork that does exist. Traits
 * are left empty on purpose: trait ids for the set are not published, and a
 * guessed id would silently mis-count breakpoints once real boards arrive.
 *
 * This is a *display* index, not a catalogue: it says what a champion is called
 * and what it looks like. Nothing here claims a cost curve, a trait id or a
 * breakpoint, and the moment `load-assets --set 19` succeeds against a real
 * payload, the `units` table wins and this file is not consulted.
 */
import { set19Units, set19 } from "./set-19";
import { portraitFor } from "./set-19-portraits";

export type Set19Unit = {
  name: string;
  cost: number;
  imageUrl: string | null;
  traits: string[];
};

/** Riot's Set 19 unit id for a roster name. Deterministic, so it cannot drift. */
export function set19UnitId(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[()]/g, " ")
    .replace(/[|'.]/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `SET19_${slug}`;
}

let cached: Map<string, Set19Unit> | null = null;

/** The derived index, keyed by the id a board stores. Built once per process. */
export function set19UnitIndex(): Map<string, Set19Unit> {
  if (cached) return cached;

  cached = new Map();
  for (const unit of set19Units) {
    cached.set(set19UnitId(unit.name), {
      name: unit.name,
      cost: unit.cost,
      imageUrl: portraitFor(unit.name),
      // Trait ids are unpublished; the sites' trait *names* are not ids.
      traits: [],
    });
  }
  return cached;
}

/** Every id a Set 19 comp may name — what validation checks a board against. */
export function set19UnitIds(): Set<string> {
  return new Set(set19UnitIndex().keys());
}

/** True when the id belongs to Set 19. Used by validation to pick its source. */
export function isSet19Id(id: string): boolean {
  return id.startsWith(`SET19_`) || set19UnitIndex().has(id);
}

/** Sanity check used by the content script: the roster is what it claims. */
export function set19CatalogueSize(): number {
  return set19UnitIndex().size;
}

export const set19CatalogueSetNumber = set19.number;
