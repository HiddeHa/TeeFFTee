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
 * Portraits come from `set-19-portraits.ts`, the artwork that does exist. The
 * per-unit `traits` list is left empty: a board stores the traits a player had
 * active, not the roster's possible ones, and the roster's list is not Riot's
 * trait ids.
 *
 * Trait ids follow the same rule as unit ids: `set19TraitId` is a slug over the
 * trait name in `set-19.ts` ("Juggernaut" -> `SET19_juggernaut`). A trait the
 * roster does not name stays raw — the live payload carries several the Dev Drop
 * never listed (`DA_DemonVision19`, `DA_OceanSong19`), and a guessed id would
 * silently mis-count breakpoints.
 *
 * This is a *display* index, not a catalogue: it says what a champion is called
 * and what it looks like. Nothing here claims a cost curve, a trait id or a
 * breakpoint, and the moment `load-assets --set 19` succeeds against a real
 * payload, the `units` table wins and this file is not consulted.
 */
import { set19, set19Traits, set19UniqueTraits, set19Units } from "./set-19";
import { portraitFor } from "./set-19-portraits";

export type Set19Unit = {
  name: string;
  cost: number;
  imageUrl: string | null;
  traits: string[];
};

/**
 * The one slug rule, shared by units and traits: "K'Sante" -> `ksante`,
 * "K|DA" -> `kda`, "R&B" -> `r-b`, "8-Bit" -> `8-bit`.
 */
export function set19Slug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[()]/g, " ")
    .replace(/[|'.]/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Riot's Set 19 unit id for a roster name. Deterministic, so it cannot drift. */
export function set19UnitId(name: string): string {
  return `SET19_${set19Slug(name)}`;
}

/** Riot's Set 19 trait id for a roster trait name. Same rule as a unit id. */
export function set19TraitId(name: string): string {
  return `SET19_${set19Slug(name)}`;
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

export type Set19Trait = {
  name: string;
  /** Activation counts, ascending — e.g. [2, 4, 6]. */
  breakpoints: number[];
  imageUrl: string | null;
};

/**
 * `"2 / 4 / 6"` -> `[2, 4, 6]`. The roster writes breakpoints as prose ("3 / 5 +
 * Prismatic"), so only the integers are taken; no percentage is invented.
 */
function parseBreakpoints(text: string): number[] {
  const numbers = (text.match(/\d+/g) ?? []).map(Number).filter((value) => Number.isFinite(value));
  return [...new Set(numbers)].sort((a, b) => a - b);
}

let cachedTraits: Map<string, Set19Trait> | null = null;

/**
 * The derived trait index, keyed by the id a crawled trait row stores. Built
 * once per process. No icon: the artwork for traits is not published yet, so the
 * page shows the name and an empty slot rather than a made-up image.
 */
export function set19TraitIndex(): Map<string, Set19Trait> {
  if (cachedTraits) return cachedTraits;

  cachedTraits = new Map();
  for (const trait of [...set19Traits, ...set19UniqueTraits]) {
    cachedTraits.set(set19TraitId(trait.name), {
      name: trait.name,
      breakpoints: parseBreakpoints(trait.breakpoints),
      imageUrl: null,
    });
  }
  return cachedTraits;
}

/** Every trait id the derived index knows — what a trait row may resolve to. */
export function set19TraitIds(): Set<string> {
  return new Set(set19TraitIndex().keys());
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
