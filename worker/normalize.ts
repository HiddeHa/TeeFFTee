import { patches } from "../src/content/patches";

import { config } from "./config";
import { db } from "./db";
import type { TftMatchDto, TftParticipantDto, TftUnitDto } from "./riot-types";
import { canonicalSet19ItemId, canonicalSet19TraitId, canonicalSet19UnitId } from "./set19-ids";

/**
 * Payload → rows.
 *
 * `normalizeMatch` is pure so it can be tested and re-run; `persistMatch` does
 * the single-transaction write. The raw payload is stored alongside the parsed
 * rows, so a normalizer bug can be fixed and replayed without re-crawling (see
 * worker/reprocess.ts).
 */

export type NormalizedUnit = {
  unitId: string;
  starLevel: number;
  item0: string | null;
  item1: string | null;
  item2: string | null;
  slot: number;
};

export type NormalizedTrait = {
  traitId: string;
  numUnits: number;
  tierCurrent: number;
};

export type NormalizedAugment = {
  augmentId: string;
  slotIndex: number;
};

export type NormalizedParticipant = {
  puuid: string;
  placement: number;
  level: number | null;
  lastRound: number | null;
  goldLeft: number | null;
  units: NormalizedUnit[];
  traits: NormalizedTrait[];
  augments: NormalizedAugment[];
};

export type NormalizedMatch = {
  matchId: string;
  region: string;
  patch: string;
  setNumber: number;
  queueId: number | null;
  gameDatetime: Date | null;
  gameVersion: string | null;
  raw: TftMatchDto;
  participants: NormalizedParticipant[];
};

/**
 * Game versions look like "18.5.712.1234", "Version 18.5.712.1234" or, for a
 * mid-patch update, "19.2b.712.1234". The patch is the leading major.minor pair
 * plus an optional letter suffix, lowercased (19.2b, 19.2c).
 */
export function patchFromGameVersion(version: string | null | undefined): string | null {
  if (!version) return null;
  const match = /(\d+)\.(\d+)([A-Za-z])?(?:\.|$)/.exec(version);
  if (!match || match[1] === undefined || match[2] === undefined) return null;
  const suffix = match[3] ? match[3].toLowerCase() : "";
  return `${match[1]}.${match[2]}${suffix}`;
}

/**
 * Patch label order: 19.2 < 19.2b < 19.2c < 19.3 < 19.10. Numeric segments
 * compare as numbers, and a sub-patch letter sorts after the base patch.
 * Sub-patches never compare equal to their base patch, so they cannot merge.
 */
export function comparePatchLabels(a: string, b: string): number {
  const parse = (label: string) => {
    const match = /^(\d+)\.(\d+)([A-Za-z])?$/.exec(label.trim());
    if (!match) return null;
    return {
      major: Number(match[1]),
      minor: Number(match[2]),
      suffix: (match[3] ?? "").toLowerCase(),
    };
  };
  const left = parse(a);
  const right = parse(b);
  if (!left || !right) return a.localeCompare(b);
  if (left.major !== right.major) return left.major - right.major;
  if (left.minor !== right.minor) return left.minor - right.minor;
  if (left.suffix === right.suffix) return 0;
  // Base patch first, then lettered sub-patches in letter order.
  if (left.suffix === "") return -1;
  if (right.suffix === "") return 1;
  return left.suffix.localeCompare(right.suffix);
}

/**
 * Fallback patch for a set, from the declared patch windows in src/content.
 *
 * Riot no longer sends a parseable version for TFT: the current client reports
 * `TFT Unreal Version ?.?.?.?`, which has no numbers in it at all. The newest
 * declared patch for the set is the honest answer, and it keeps attribution
 * editorial (a patch page exists because someone wrote it) instead of guessing
 * from a string we cannot read. Returns null for a set with no written patch, so
 * those games stay visibly `unknown`.
 */
export function patchForSet(
  setNumber: number,
  playedAt?: Date | null,
  windows: ReadonlyArray<{ setNumber: number; patch: string; releasedAt: string }> = patches,
): string | null {
  const declared = windows.filter((entry) => entry.setNumber === setNumber);
  // Backlogged games can predate the latest patch. Use UTC release days when
  // multiple windows exist; retain the single-patch fallback for older sets.
  const candidates = playedAt && declared.length > 1
    ? declared.filter((entry) => Date.parse(entry.releasedAt) <= playedAt.getTime())
    : declared;
  if (candidates.length === 0) return null;
  const latest = [...candidates].sort((a, b) =>
    comparePatchLabels(b.patch, a.patch),
  )[0];
  return latest?.patch ?? null;
}

function toUnit(raw: TftUnitDto, slot: number): NormalizedUnit | null {
  const unitId = raw.character_id ?? raw.unit_id ?? raw.name;
  if (!unitId) return null;

  const items = raw.itemNames ?? raw.items ?? [];
  return {
    unitId,
    starLevel: raw.tier ?? 1,
    item0: items[0] ?? null,
    item1: items[1] ?? null,
    item2: items[2] ?? null,
    slot,
  };
}

function toParticipant(raw: TftParticipantDto): NormalizedParticipant | null {
  if (!raw.puuid) return null;

  const placement = raw.placement;
  if (typeof placement !== "number" || placement < 1 || placement > 8) return null;

  const units: NormalizedUnit[] = [];
  for (const [index, unit] of (raw.units ?? []).entries()) {
    const normalized = toUnit(unit, index);
    if (normalized) units.push(normalized);
  }

  // Trait entries are unique per trait, but dedupe defensively so a payload
  // oddity cannot violate the (match, puuid, trait) primary key.
  const seenTraits = new Set<string>();
  const traits: NormalizedTrait[] = [];
  for (const trait of raw.traits ?? []) {
    if (!trait.name || seenTraits.has(trait.name)) continue;
    seenTraits.add(trait.name);
    traits.push({
      traitId: trait.name,
      numUnits: trait.num_units ?? 0,
      tierCurrent: trait.tier_current ?? 0,
    });
  }

  const augments: NormalizedAugment[] = (raw.augments ?? [])
    .filter((augmentId): augmentId is string => typeof augmentId === "string" && augmentId.length > 0)
    .map((augmentId, slotIndex) => ({ augmentId, slotIndex }));

  return {
    puuid: raw.puuid,
    placement,
    level: raw.level ?? null,
    lastRound: raw.last_round ?? null,
    goldLeft: raw.gold_left ?? null,
    units,
    traits,
    augments,
  };
}

export function normalizeMatch(
  payload: TftMatchDto,
  matchId: string,
  region: string,
): NormalizedMatch | null {
  const info = payload.info;
  if (!info || !Array.isArray(info.participants) || info.participants.length === 0) {
    return null;
  }

  const setNumber = typeof info.tft_set_number === "number" ? info.tft_set_number : 0;
  if (setNumber === 0) return null;

  const participants: NormalizedParticipant[] = [];
  for (const raw of info.participants) {
    const participant = toParticipant(raw);
    if (participant) participants.push(participant);
  }
  if (participants.length === 0) return null;

  // Set 19's live payload names units `DA_Galio19`; the comps and the fallback
  // catalogue name the same champion `SET19_galio`. Translate once, at write
  // time, so assignment and every page read the same id.
  if (setNumber === 19) {
    for (const participant of participants) {
      for (const unit of participant.units) {
        unit.unitId = canonicalSet19UnitId(unit.unitId);
        unit.item0 = unit.item0 === null ? null : canonicalSet19ItemId(unit.item0);
        unit.item1 = unit.item1 === null ? null : canonicalSet19ItemId(unit.item1);
        unit.item2 = unit.item2 === null ? null : canonicalSet19ItemId(unit.item2);
      }
      // The payload also names traits `DA_Juggernaut19`; the study and the lab
      // resolve names by id, so they need the roster id too.
      for (const trait of participant.traits) {
        trait.traitId = canonicalSet19TraitId(trait.traitId);
      }
    }
  }

  const gameDatetime =
    typeof info.game_datetime === "number" && Number.isFinite(info.game_datetime)
      ? new Date(info.game_datetime)
      : null;

  const gameVersion = info.game_version ?? null;
  // Never invent a patch: an unknown patch is visible in the stats pipeline
  // rather than silently being attributed to the current one.
  const patch =
    config.patchOverride ||
    patchFromGameVersion(gameVersion) ||
    patchForSet(setNumber, gameDatetime) ||
    "unknown";

  return {
    matchId: payload.metadata?.match_id ?? matchId,
    region,
    patch,
    setNumber,
    queueId: info.queue_id ?? null,
    gameDatetime,
    gameVersion,
    raw: payload,
    participants,
  };
}

export type PersistResult = "inserted" | "duplicate";

/**
 * Write one match. `ON CONFLICT DO NOTHING` on the matches insert makes this
 * idempotent, so a re-delivered queue row is a no-op rather than a duplicate.
 */
export async function persistMatch(match: NormalizedMatch): Promise<PersistResult> {
  const sql = db();

  return sql.begin<PersistResult>(async (tx) => {
    const insertedMatches = await tx`
      INSERT INTO matches (
        match_id, region, patch, set_number, queue_id, game_datetime, game_version, raw
      )
      VALUES (
        ${match.matchId}, ${match.region}, ${match.patch}, ${match.setNumber},
        ${match.queueId}, ${match.gameDatetime}, ${match.gameVersion},
        ${tx.json(match.raw)}
      )
      ON CONFLICT (match_id) DO NOTHING
      RETURNING match_id
    `;

    if (insertedMatches.length === 0) return "duplicate";

    const participantRows = match.participants.map((participant) => ({
      match_id: match.matchId,
      puuid: participant.puuid,
      placement: participant.placement,
      level: participant.level,
      last_round: participant.lastRound,
      gold_left: participant.goldLeft,
    }));

    const unitRows = match.participants.flatMap((participant) =>
      participant.units.map((unit) => ({
        match_id: match.matchId,
        puuid: participant.puuid,
        unit_id: unit.unitId,
        star_level: unit.starLevel,
        item_0: unit.item0,
        item_1: unit.item1,
        item_2: unit.item2,
        slot: unit.slot,
      })),
    );

    const traitRows = match.participants.flatMap((participant) =>
      participant.traits.map((trait) => ({
        match_id: match.matchId,
        puuid: participant.puuid,
        trait_id: trait.traitId,
        num_units: trait.numUnits,
        tier_current: trait.tierCurrent,
      })),
    );

    const augmentRows = match.participants.flatMap((participant) =>
      participant.augments.map((augment) => ({
        match_id: match.matchId,
        puuid: participant.puuid,
        augment_id: augment.augmentId,
        slot_index: augment.slotIndex,
      })),
    );

    await tx`
      INSERT INTO participants ${tx(participantRows, "match_id", "puuid", "placement", "level", "last_round", "gold_left")}
      ON CONFLICT DO NOTHING
    `;

    if (unitRows.length > 0) {
      await tx`
        INSERT INTO participant_units ${tx(unitRows, "match_id", "puuid", "unit_id", "star_level", "item_0", "item_1", "item_2", "slot")}
        ON CONFLICT DO NOTHING
      `;
    }

    if (traitRows.length > 0) {
      await tx`
        INSERT INTO participant_traits ${tx(traitRows, "match_id", "puuid", "trait_id", "num_units", "tier_current")}
        ON CONFLICT DO NOTHING
      `;
    }

    if (augmentRows.length > 0) {
      await tx`
        INSERT INTO participant_augments ${tx(augmentRows, "match_id", "puuid", "augment_id", "slot_index")}
        ON CONFLICT DO NOTHING
      `;
    }

    return "inserted";
  });
}
