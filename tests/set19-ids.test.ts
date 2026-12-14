import assert from "node:assert/strict";
import test from "node:test";

import { set19Traits, set19UniqueTraits, set19Units } from "../src/content/set-19";
import { set19TraitId, set19TraitIndex, set19UnitId } from "../src/content/set-19-catalogue";
import { canonicalSet19TraitId, canonicalSet19UnitId } from "../worker/set19-ids";

/**
 * The translation between Riot's live Set 19 payload ids and the roster ids the
 * comps are written against.
 *
 * It sits between the crawler and comp assignment: if it stops resolving, every
 * board scores 0% core-unit overlap and the tier list drops back to "collecting
 * data" with a full database behind it. So these tests pin the id shapes the
 * live payload actually ships, and then the whole roster, which is what a
 * renamed champion would break.
 */

const CASES: [payload: string, roster: string][] = [
  // Plain champion ids.
  ["DA_Galio19", "SET19_galio"],
  // An apostrophe in the roster name, none in the payload.
  ["DA_KSante19", "SET19_ksante"],
  // A short payload name for a longer roster name: "Nunu & Willump".
  ["DA_Nunu19", "SET19_nunu-willump"],
  // The set number as a prefix instead of a suffix.
  ["DA_19_Ahri", "SET19_ahri"],
  // A trait suffix on the payload id: "Seraphine (Indie)".
  ["DA_Seraphine19_Indie", "SET19_seraphine"],
  // A variant champion: "Akali (True Damage)" next to "Akali (K/DA)".
  ["DA_Akali_TrueDamage19", "SET19_akali-true-damage"],
];

test("live Set 19 payload ids map to roster ids", () => {
  for (const [payload, roster] of CASES) {
    assert.equal(canonicalSet19UnitId(payload), roster, `${payload} should resolve`);
  }
});

test("the two Akalis stay apart", () => {
  assert.equal(canonicalSet19UnitId("DA_AkaliKDA19"), "SET19_akali-kda");
  assert.equal(canonicalSet19UnitId("DA_Akali_TrueDamage19"), "SET19_akali-true-damage");
});

test("every roster champion is reachable from a payload-shaped id", () => {
  for (const unit of set19Units) {
    const payload = `DA_${unit.name.replace(/[^A-Za-z0-9]/g, "")}19`;
    assert.equal(
      canonicalSet19UnitId(payload),
      set19UnitId(unit.name),
      `${payload} (${unit.name}) should resolve`,
    );
  }
});

test("an id no roster name explains is left alone, never guessed", () => {
  assert.equal(canonicalSet19UnitId("DA_NotAChampion19"), "DA_NotAChampion19");
  assert.equal(canonicalSet19UnitId("TFT18_Maokai"), "TFT18_Maokai");
});

/**
 * Traits: the study and the lab look a trait up by id, so an unmapped
 * `DA_Juggernaut19` renders as a raw id on a page that should name the trait.
 * The shapes below are the ones the live 3,203-match sample actually stores.
 */
const TRAIT_CASES: [payload: string, roster: string][] = [
  ["DA_Juggernaut19", "SET19_juggernaut"],
  ["DA_Bodyguard19", "SET19_bodyguard"],
  ["DA_TrueDamage19", "SET19_true-damage"],
  // "K|DA" and "R&B" both lose their punctuation in the payload id.
  ["DA_KDA19", "SET19_kda"],
  ["DA_RnB19", "SET19_r-b"],
  // A champion's unique trait: the trait is not in the id, the champion is.
  ["DA_Garen19_UniqueTrait", "SET19_synthwave"],
  ["DA_DrMundo19_UniqueTrait", "SET19_record-mogul"],
  ["DA_BaronNashor19_UniqueTrait", "SET19_one-monster-band"],
  ["DA_Akali_TrueDamage19_UniqueTrait", "SET19_freestyle"],
  // "Nunu" is the short payload name for "Nunu & Willump".
  ["DA_Nunu19_UniqueTrait", "SET19_disco"],
  // Seraphine's Indie ships as three stage ids.
  ["DA_Seraphine19_IndieTrait", "SET19_indie"],
  ["DA_Seraphine19_RisingStarTrait", "SET19_indie"],
  ["DA_Seraphine19_SuperstarTrait", "SET19_indie"],
];

test("live Set 19 payload trait ids map to roster trait ids", () => {
  for (const [payload, roster] of TRAIT_CASES) {
    assert.equal(canonicalSet19TraitId(payload), roster, `${payload} should resolve`);
  }
});

test("every rostered trait is reachable from a payload-shaped trait id", () => {
  for (const trait of [...set19Traits, ...set19UniqueTraits]) {
    const payload = `DA_${trait.name.replace(/[^A-Za-z0-9]/g, "")}19`;
    assert.equal(
      canonicalSet19TraitId(payload),
      set19TraitId(trait.name),
      `${payload} (${trait.name}) should resolve`,
    );
  }
});

test("the derived trait index names every rostered trait", () => {
  const index = set19TraitIndex();
  for (const trait of [...set19Traits, ...set19UniqueTraits]) {
    const entry = index.get(set19TraitId(trait.name));
    assert.ok(entry, `${trait.name} should be in the index`);
    assert.equal(entry.name, trait.name);
    // Breakpoints are the roster's integers, ascending.
    assert.deepEqual(entry.breakpoints, [...entry.breakpoints].sort((a, b) => a - b));
  }
  assert.deepEqual(index.get("SET19_juggernaut")?.breakpoints, [2, 4, 6]);
});

test("a trait id the roster does not name is left alone, never guessed", () => {
  // Trait ids the live payload carries and the Dev Drop never listed.
  assert.equal(canonicalSet19TraitId("DA_DemonVision19"), "DA_DemonVision19");
  assert.equal(canonicalSet19TraitId("DA_OceanSong19"), "DA_OceanSong19");
  // Sona has two unique traits, so no single answer.
  assert.equal(canonicalSet19TraitId("DA_Sona19_UniqueTrait"), "DA_Sona19_UniqueTrait");
  assert.equal(canonicalSet19TraitId("TFT18_Maokai"), "TFT18_Maokai");
});
