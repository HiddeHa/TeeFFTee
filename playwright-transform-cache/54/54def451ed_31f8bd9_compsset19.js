// d0df9c6355754dcd60ff1f150d6a0afecc7877b4
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.set19Comps = void 0;
var _compsSet19New = require("./comps-set-19-new");
/**
 * SET 19 COMPS — consensus refreshed 2026-12-26 on patch 19.1; Set 19 is live on patch 19.1 since 2026-12-02.
 *
 * The 26 December check found the source lists now on patch 19.2b (Mobalytics
 * also returned HTTP 403), so each list keeps its last known 19.1 verdict with
 * its date. The letters below are the documented rule applied to those same-unit
 * letters: S/S+ = 4, A = 3, B = 2, C = 1, D = 0; bands S >= 3.5, A >= 2.5,
 * B >= 1.5, C below. tactics.tools publishes placement and enters no score.
 *
 * Thirteen boards, each one a full guide. Twelve were written before launch from
 * three PBE comp lists. The thirteenth, Jazz Frontline, comes from our own crawl:
 * it is the largest unclassified high-elo shape, and no live list letters its unit
 * list, so it carries no letter. The letters here are the 12 December 2026 read of the two
 * live lists that publish Set 19 letter tiers:
 *
 *  - TFT Academy — Set 19 comp tier list, patch 19.1b. It has no S comp.
 *  - Mobalytics — Set 19 team comps, cards stamped 19.1 (some still 18.7).
 *
 * tactics.tools is read but not averaged: its Set 19 page publishes average
 * placement, top-4 and win rates, not letter tiers. A placement is not a letter,
 * so its numbers go on /meta as published and enter no score. The site picks and
 * the tactics.tools rows live in `meta-read-set-19.ts`.
 *
 * Rules kept from the Set 18 file:
 *  - `stats: null` renders as "collecting data", never as a zero.
 *  - `coreUnits` is also the assignment signature.
 *  - `definingTrait` is omitted: trait ids for Set 19 are not published yet, and a
 *    guessed id would silently fail the hard gate after launch.
 *  - Unit ids are `SET19_<champion>` (see `set-19-catalogue.ts`); item ids are Riot's
 *    `TFT_Item_*` names, which do not resolve until the set's item list loads.
 *  - A letter is only ever a list's verdict on *this* unit list. Where no live list
 *    letters the board, `sources` is empty and the page prints no letter, rather
 *    than borrowing a verdict for different units or carrying an old one forward.
 */
const set19Comps = exports.set19Comps = [{
  slug: "full-potencial-kda",
  name: "Full Potencial K/DA",
  tier: "C",
  consensus: {
    score: 1,
    sources: [{
      source: "MID.GG (K/DA)",
      tier: "C"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "K/DA counts total star levels rather than bodies, so three three-star one-costs reach the trait's first breakpoint on their own — the cheapest vertical in the set.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then stop at 6 and roll above 50 gold for Lillia, Neeko and Gragas until all three are three-star. Go to 8 only after the reroll is done.",
  preconditions: ["You have at least two copies each of Lillia and Neeko before 3-2 — the comp's breakpoint is stars, not units.", "You are the only K/DA reroll in the lobby; three one-costs contested by two players do not both finish.", "You can hold at 6 without bleeding out, which means a functional frontline by 3-5."],
  abandon: {
    when: "You are at 6 with under 30 gold and Lillia is still one-star.",
    instead: "Pentakill Reroll — the same reroll shape with cheaper upgrades and a melee carry that does not need three stars to function."
  },
  counterCase: "K/DA's breakpoints are sums of star levels, so a comp that misses three-stars has paid the cost of a reroll without reaching the trait. The S belongs to the finished board, not to the attempt: two three-stars is a B board at best, and the comp has no way to convert gold into stars once the pool is thin.",
  stages: [{
    stage: "2",
    plan: "Hold Lillia, Neeko and Gragas; take Gloves or Tear first. Level 4 only if it adds a body — the stage-2 board is three K/DA units and a tank."
  }, {
    stage: "3",
    plan: "6 on 3-2, then stop levelling. Roll above 50 gold; every copy of Lillia, Neeko and Gragas is a star level toward the breakpoint."
  }, {
    stage: "4",
    plan: "Stay at 6 and keep rolling above 50 until all three are three-star. Do not level to 'stabilise' — the board is the reroll."
  }, {
    stage: "5+",
    plan: "8 for Akali and Ahri once the three-stars are done, and 9 only if the pool is dry and the board is already winning."
  }],
  itemPriority: [{
    unitId: "SET19_neeko",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff", "TFT_Item_HextechGunblade"]
  }, {
    unitId: "SET19_gragas",
    chain: ["TFT_Item_WarmogsArmor", "TFT_Item_NightHarvester", "TFT_Item_GargoyleStoneplate"]
  }, {
    unitId: "SET19_lillia",
    chain: ["TFT_Item_ThiefsGloves"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_gragas",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_garen",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_akali-kda",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_lillia",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_neeko",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_ahri",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_yuumi",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_alune",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_lillia",
    star: 3,
    items: ["TFT_Item_ThiefsGloves"]
  }, {
    id: "SET19_neeko",
    star: 3,
    items: ["TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff", "TFT_Item_HextechGunblade"]
  }, {
    id: "SET19_gragas",
    star: 3,
    items: ["TFT_Item_WarmogsArmor", "TFT_Item_NightHarvester", "TFT_Item_GargoyleStoneplate"]
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_akali-kda",
    star: 2,
    items: []
  }, {
    id: "SET19_yuumi",
    star: 2,
    items: []
  }, {
    id: "SET19_ahri",
    star: 2,
    items: []
  }, {
    id: "SET19_alune",
    star: 2,
    items: []
  }, {
    id: "SET19_garen",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_lillia", "SET19_neeko", "SET19_gragas", "SET19_akali-kda", "SET19_ahri"],
  flexUnits: ["SET19_leona", "SET19_yuumi", "SET19_alune", "SET19_garen"],
  augments: ["Items first: Neeko needs a completed three-item set to justify a three-star reroll.", "Econ second, because the reroll is the plan and every roll saved is a copy earned.", "A combat augment for the front row is the third priority — Gragas is the wall.", "Do not take an augment that pays out on a trait breakpoint the star sum does not reach."],
  notes: {
    whyNow: "K/DA counts star levels rather than bodies, so three three-star one-costs reach the first breakpoint without a four-cost — the cheapest vertical in the set. The 12 December read letters no board with Lillia, Neeko and Gragas as its carries: Mobalytics has K/DA World Tour and tactics.tools has K/DA Qiyana and Evelynn, and both are different unit lists. A letter for other units is not a letter for this board, so the card prints none.",
    howToPlay: "Park at 6 and reroll. Lillia and Neeko are the two that matter; Gragas is the third star and the frontline. Neeko takes the caster items because she is the only unit on the board that converts gold into damage, and Gragas takes Night Harvester and Gargoyle's so the wall survives long enough for her to cast twice. Akali, Ahri and the rest are bodies until the reroll is finished.",
    mistakes: "Levelling past 6 before the three-stars is the mistake the comp cannot survive. The second is spreading copies across all three units when one of them is contested — finish the one nobody else holds. The third is itemising a four-cost you found at 8 before Neeko, whose star level is the win condition."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-12"
}, {
  slug: "hyperpop-reroll",
  name: "Hyperpop Reroll",
  tier: "S",
  consensus: {
    score: 3.75,
    sources: [{
      source: "Mobalytics (Hype Train)",
      tier: "S"
    }, {
      source: "tft.build (Hyperpop Kobuko)",
      tier: "S"
    }, {
      source: "tft.ninja (Vertical Hyperpop)",
      tier: "S"
    }, {
      source: "EmblemComp (Hyperpop Kobuko)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Slow roll",
  difficulty: "Easy",
  summary: "A level-5 slow roll for Seraphine and Ziggs, behind a Kobuko wall, that buys three-stars instead of levels while its unlocks come online.",
  leveling: "Level 4 on 2-1, 5 on 2-5, then slow roll above 50 gold for Seraphine, Ziggs and Kobuko. Do not level to 6 until at least two of them are three-star or the pool is dry; then go 8 for Teemo, Garen and Swain. The board is finished at 8, not 9.",
  preconditions: ["Seraphine or Ziggs is two-star before 3-2; the comp's damage is the pair, and a level-5 roll with neither is a lost stage.", "Kobuko is uncontested or you already hold three copies — he is the only Hyperpop frontline, and a contested Kobuko means no wall.", "You accept staying at 5 while the lobby levels: the board wins by having three-stars when everyone else has levels."],
  abandon: {
    when: "You are at 5 with under 30 gold and neither Seraphine nor Ziggs is two-star.",
    instead: "Full Potencial K/DA — a level-6 reroll that also counts stars, but its one-costs are cheaper to finish than two two-cost Hyperpop carries."
  },
  counterCase: "Hyperpop is a level-5 reroll with two two-cost carries, so a lobby that holds Seraphine and Ziggs leaves a board of one-stars behind a Kobuko. There is no level-8 pivot: Teemo and Swain are the cap-out, not a second plan.",
  stages: [{
    stage: "2",
    plan: "Take Tear or Rod first, hold every Hyperpop unit and level to 4 on 2-1. The stage-2 board is Kobuko in front of Seraphine and Ziggs; it is not meant to win, only to hold health."
  }, {
    stage: "3",
    plan: "5 on 2-5 and slow roll above 50. Do not level to 6 on 3-2 — the comp's whole economy is the level-5 pool. Slam Shojin's on Seraphine as soon as she is two-star."
  }, {
    stage: "4",
    plan: "Stay at 5 and keep rolling for Seraphine, Ziggs and Kobuko. Go to 6 only when two of the three are three-star, then take the free levels and add Lulu and Tristana."
  }, {
    stage: "5+",
    plan: "8 for Teemo, Garen and Swain. Teemo is the Hyperpop cap-out — his Hype Man trait banks extra Hype whenever a Hyperpop champion deals or takes damage — and level 9 adds bodies, not a new board."
  }],
  itemPriority: [{
    unitId: "SET19_seraphine",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"]
  }, {
    unitId: "SET19_ziggs",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_HextechGunblade"]
  }, {
    unitId: "SET19_kobuko",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_kobuko",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_garen",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_swain",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_seraphine",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_ziggs",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_lulu",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_tristana",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_teemo",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_seraphine",
    star: 3,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"]
  }, {
    id: "SET19_ziggs",
    star: 3,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_HextechGunblade"]
  }, {
    id: "SET19_kobuko",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_lulu",
    star: 3,
    items: []
  }, {
    id: "SET19_tristana",
    star: 3,
    items: []
  }, {
    id: "SET19_teemo",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"]
  }, {
    id: "SET19_garen",
    star: 2,
    items: []
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_seraphine", "SET19_ziggs", "SET19_kobuko", "SET19_lulu", "SET19_tristana"],
  flexUnits: ["SET19_teemo", "SET19_garen", "SET19_swain"],
  augments: ["Items first: Seraphine and Ziggs both want a completed three-item set, and the reroll only pays if they have one.", "Econ second — the board is bought at level 5, so every roll saved is a copy of Seraphine or Ziggs.", "One combat augment for the front row; Kobuko is the only unit standing between the carries and the fight.", "Do not take an augment that needs a breakpoint the level-5 board cannot reach."],
  notes: {
    whyNow: "Hyperpop is where the set's unlock mechanic bites: Kobuko and Teemo are unlocks that pay the board for holding the trait, which is why this is a level-5 reroll for Ziggs. On 12 December Mobalytics keeps Hype Train at S, and it is the only live list with a letter for the board: TFT Academy no longer lists Hyperpop and tactics.tools opens with Bodyguard Jax. Consensus 4.00, S, on one source — the card says one source because there is one.",
    howToPlay: "Park at 5 and roll. Kobuko holds the front with Gargoyle's, Warmog's and a Spectral Gauntlet; Seraphine takes Shojin's, a Jeweled Gauntlet and Morellonomicon and is the primary caster; Ziggs takes the attack-speed line and is the second damage source. Lulu and Tristana are bodies that finish the trait, and Teemo at 8 is the unit the whole reroll is paying for.",
    mistakes: "Levelling to 6 on 3-2 is the mistake that ends the game: the pool at 5 is the comp. The second is itemising Ziggs before Seraphine, whose three-star comes first and whose cast is what the board is built around. The third is chasing Teemo at 8 while Seraphine is still two-star — the five-cost is the cap-out, not a substitute for the reroll."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "prodigy-malzahar",
  name: "Prodigy Malzahar",
  tier: "A",
  consensus: {
    score: 2.75,
    sources: [{
      source: "Mobalytics (Malzart)",
      tier: "A"
    }, {
      source: "tft.build (Prodigy Malzahar)",
      tier: "A"
    }, {
      source: "tft.ninja (Malzahar Reroll)",
      tier: "B"
    }, {
      source: "MID.GG (Alune)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Slow roll",
  difficulty: "Medium",
  summary: "A level-7 slow roll for three-cost Malzahar, with a two-piece Juggernaut front and the 7-cost Baron Nashor as the second damage source.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 7 on 4-1 and slow roll above 50 for Malzahar, Ekko and Braum. Do not go 8 until Malzahar is three-star or the pool is gone; the level after that is 9, not 8, because Baron Nashor takes two team slots. Baron comes from the Composer unlock, not the shop.",
  preconditions: ["You hold two Malzahar before 4-1; he is the only unit on the board that turns gold into damage, and a level-7 roll without him is a Juggernaut board with no carry.", "The Composer unlock is reachable — collect all five Mystical Instruments and deal the required damage with your strongest Malzahar, which is what unlocks the 7-cost Baron Nashor. He is the board's second threat, not a shop unit, and he takes two team slots.", "You are not contesting a second Prodigy player for Ekko and Neeko, both of which the board wants upgraded."],
  abandon: {
    when: "You are at 7 with under 30 gold, Malzahar is one-star and two other players hold copies.",
    instead: "Classic Jhin — a level-8 board with two ranged carries, which does not need a three-cost three-star to function."
  },
  counterCase: "Without Baron Nashor the board is a single-carry shell: Malzahar's damage is real, but a Juggernaut front with one caster behind it loses to anything that reaches the back line. The 7-cost is the difference between a top-4 and a win, and its unlock is a commitment made over the whole game.",
  stages: [{
    stage: "2",
    plan: "Take Rod or Tear, hold Malzahar and Neeko, level on curve. The stage-2 board is Braum and Neeko in front of whatever caster you have."
  }, {
    stage: "3",
    plan: "6 on 3-2 and do not roll. Slam Shojin's on Alune if you already have her; otherwise hold components for Malzahar rather than spending them on a unit you will sell."
  }, {
    stage: "4",
    plan: "7 on 4-1 with 50+ gold, roll for Malzahar, Ekko and Braum. Stop when Malzahar is two-star and the front row is upgraded."
  }, {
    stage: "5+",
    plan: "Stay at 7 and finish the three-stars, then 9 for Baron Nashor and Dr. Mundo — Baron occupies two team slots, so the complete board needs level 9. The board's second damage source is the 7-cost; everything after it is a body."
  }],
  itemPriority: [{
    unitId: "SET19_malzahar",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_baron-nashor",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_alune",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"]
  }, {
    unitId: "SET19_ekko",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_ekko",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_braum",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_baron-nashor",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_neeko",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_dr-mundo",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_malzahar",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_alune",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_lux",
    row: 3,
    col: 4
  }],
  board: [{
    id: "SET19_malzahar",
    star: 3,
    items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_ekko",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_alune",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_baron-nashor",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_braum",
    star: 3,
    items: []
  }, {
    id: "SET19_neeko",
    star: 3,
    items: []
  }, {
    id: "SET19_lux",
    star: 2,
    items: []
  }, {
    id: "SET19_dr-mundo",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_malzahar", "SET19_ekko", "SET19_alune", "SET19_baron-nashor", "SET19_braum"],
  flexUnits: ["SET19_dr-mundo", "SET19_lux", "SET19_neeko"],
  augments: ["Items first: Malzahar needs three completed items before the roll is worth it, and Ekko needs a real tank line.", "Combat second — the Juggernaut front converts stats into time, which is all a single-carry board needs.", "Econ third, and only from 2-1; the gold that matters is spent at 7.", "Skip augments that pay out on a trait breakpoint the board does not reach."],
  notes: {
    whyNow: "Prodigy is the set's mana engine, and Malzahar is its three-cost engine: five Prodigies give the team Mana Regen and heal the lowest-Health ally for a share of Prodigy ability damage. On 12 December TFT Academy has Malzahar Prodigy at B, and no other live list letters this board. Consensus 2.00, B. It is also the only board here that carries a 7-cost unlock: Baron Nashor takes two team slots, so the finished board is a level-9 board.",
    howToPlay: "Roll at 7 for Malzahar and Ekko, and treat Braum as the third star that makes the front legal. Malzahar takes a Jeweled Gauntlet, Rabadon's and a Guardbreaker and is the only unit that has to be itemised; Alune holds Shojin's and the second Prodigy item line; Ekko takes the tank items because he and Braum are the board's two Juggernauts, and that pair is what gives the front its Durability. Neeko and Lux are Prodigy bodies, and Baron Nashor is the second threat once the Composer unlock completes.",
    mistakes: "Rolling at 6 for Malzahar is the first mistake — the pool at 7 is where a three-cost is found. The second is itemising Alune before Malzahar, who is the carry the comp is named for. The third is treating Baron Nashor as optional: without the 7-cost the board has one damage source, and a single dive ends the fight."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "full-ionic-spark",
  name: "Full Ionic Spark",
  tier: "B",
  consensus: {
    score: 2.33,
    sources: [{
      source: "tft.build (Ionic Spark Jinx)",
      tier: "A"
    }, {
      source: "Mobalytics (Ionic Icons)",
      tier: "B"
    }, {
      source: "tft.ninja (Vertical Ionic Spark)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "Seven Ionic Spark bodies with Jinx behind them, using the trait's permanent consumable upgrade — the longer the seven-piece stays on the board, the more it is worth.",
  leveling: "Level 4 on 2-1, 5 on 2-5, 6 on 3-2, 8 on 4-2 with gold to roll. The trait is fielded and finished at 8; level 9 adds Gwen and a second Frontman, not a new board.",
  preconditions: ["Ionic Spark has at least three units in your opener — the trait is the stat engine and there is no substitute for it.", "Jinx has a Bow or Sword before 4-2; she is the only unit on the board built to convert items into damage.", "You are not competing with a second Ionic Spark player for Elise and Annie, both of which the board wants upgraded."],
  abandon: {
    when: "You are at 6 with fewer than four Ionic Spark units and Jinx is still one-star.",
    instead: "Classic Jhin — a level-8 board with a single ranged carry that does not need a vertical to function."
  },
  counterCase: "Seven Ionic Spark is the point of the comp, not a bonus: at six bodies the trait is a stat line, and the board has no second threat behind Jinx. If the seventh unit is not reachable at 8, this is not an A-tier board.",
  stages: [{
    stage: "2",
    plan: "Hold every Ionic Spark unit, level on curve, take Bow or Sword first. Level 4 only if it adds a body; the stage-2 board is three Ionic Spark units and nothing else."
  }, {
    stage: "3",
    plan: "6 on 3-2 and do not roll. Slam Gargoyle's on Elise — she is the frontline the whole trait stands behind — and let Yunara hold Jinx's items until Jinx arrives."
  }, {
    stage: "4",
    plan: "8 on 4-2, roll for Jinx and for the fifth, sixth and seventh Ionic Spark units. Stop when the seven-piece is fielded and the frontline is upgraded."
  }, {
    stage: "5+",
    plan: "Level 9 only for Gwen, who is unlocked by cheering as an Ionic Spark fan, and for the second Frontman. The trait's upgrade is already permanent; there is no reason to hold gold at 8."
  }],
  itemPriority: [{
    unitId: "SET19_jinx",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_shyvana",
    chain: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_SpectralGauntlet"]
  }, {
    unitId: "SET19_aurora",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_elise",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_taric",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_shyvana",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_zac",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_gwen",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_jinx",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_graves",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_aurora",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_miss-fortune",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_shyvana",
    star: 2,
    items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_jinx",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_aurora",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"]
  }, {
    id: "SET19_elise",
    star: 2,
    items: []
  }, {
    id: "SET19_taric",
    star: 2,
    items: []
  }, {
    id: "SET19_zac",
    star: 2,
    items: []
  }, {
    id: "SET19_gwen",
    star: 2,
    items: []
  }, {
    id: "SET19_graves",
    star: 2,
    items: []
  }, {
    id: "SET19_miss-fortune",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_shyvana", "SET19_jinx", "SET19_aurora", "SET19_elise", "SET19_taric"],
  flexUnits: ["SET19_zac", "SET19_gwen", "SET19_graves", "SET19_miss-fortune"],
  augments: ["Item augments first: Jinx needs a real three-item set, and the frontline wants a second completed tank item.", "One combat augment is enough — the trait already supplies stats, and a second damage augment does nothing for a board whose damage is one unit.", "Econ only if it arrives at 2-1, because everything that matters is bought at 8.", "Do not take an augment that requires a trait breakpoint this board does not reach."],
  notes: {
    whyNow: "The trait is the reason: at seven Ionic Spark units the board receives a consumable upgrade that is permanent, so a board that holds the seven-piece early keeps the value after it flexes a unit out. On 12 December TFT Academy has Ionic Spark at C and no other live list letters it. Consensus 1.00, C — the board did not lose its numbers, the lobbies around it filled with stronger ones.",
    howToPlay: "Play it as a straight fast 8 that is finished the moment the seven-piece is fielded. Elise holds Gargoyle's and is the wall; Jinx takes the attack items and is the only unit that has to be itemised; Yunara carries Jinx's items until she arrives and stays as a body afterwards. Aurora sits in the second row for range, and the melee carries — Gwen, Graves — go to the edges so they are not the first thing a dive finds.",
    mistakes: "The first mistake is playing six Ionic Spark and treating the seventh as a luxury: the trait's permanent upgrade is the comp. The second is rolling past 8 for a three-star on a one-cost when the board's damage is a two-cost ranged carry you have not itemised. The third is levelling to 9 before Jinx and the frontline are upgraded, which trades the board you have for a Gwen you may not find."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "gu-feng-fast-9",
  name: "Gu Feng Fast 9",
  tier: "A",
  consensus: {
    score: 2.67,
    sources: [{
      source: "Mobalytics (Gu Feng Groove)",
      tier: "A"
    }, {
      source: "tft.build (Gu Feng Xayah)",
      tier: "B"
    }, {
      source: "TFT Academy (Gu Feng, situational)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary: "Gu Feng scales off your player level, so the comp is a level race: survive on a Frontman and Hitmaker board, then cash the trait in with three unlocked five-costs.",
  leveling: "Level on curve to 8 without rolling, take the level-cap scroll at the Gu Feng four-piece, then 9 for the unlocked five-costs and 10 if the economy allows. The board is a holding pattern until then.",
  preconditions: ["You are healthy enough at 4-2 to reach 8 without rolling — the comp has no mid-game spike to stabilise with.", "You can field Frontman and Hitmaker bodies from the cheap pool so the level 8 board is not empty.", "You accept a hard comp: three of the final units are unlocked five-costs, and missing them leaves a level-9 board with no carry."],
  abandon: {
    when: "You are below 40 health at 4-2 and still have not seen a Gu Feng unit.",
    instead: "Classic Jhin — a level-8 board that spikes immediately instead of asking you to survive to 9."
  },
  counterCase: "Gu Feng's whole payoff is the level, so a game where you cannot reach 9 is a game where the comp has no win condition. The four-piece also asks you to choose between two scrolls, and the level-cap scroll is only correct if the economy supports the extra levels.",
  stages: [{
    stage: "2",
    plan: "Level on curve and hold Frontman and Hitmaker units. Take Tear or Sword; the early board is Illaoi and Renekton in front of Lucian and Ezreal."
  }, {
    stage: "3",
    plan: "6 on 3-2, still no roll. Slam Shojin's on Lucian — he is the unit that keeps you alive until the Gu Feng units arrive."
  }, {
    stage: "4",
    plan: "8 on 4-2 and roll only to stabilise: Zyra, Wukong and the Hitmaker four-piece. Do not chase upgrades you will sell at 9."
  }, {
    stage: "5+",
    plan: "9 for Janna, Lee Sin and the Gu Feng four-piece, then 10 for the level-cap scroll if the gold is there. This is the stage the comp is built for."
  }],
  itemPriority: [{
    unitId: "SET19_lee-sin",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_janna",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_AdaptiveHelm", "TFT_Item_JeweledGauntlet"]
  }, {
    unitId: "SET19_wukong",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }],
  augmentPriority: ["ECON", "COMBAT", "ITEMS"],
  positioning: [{
    unitId: "SET19_wukong",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_dr-mundo",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_lee-sin",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_janna",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_alune",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_miss-fortune",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_xayah",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_lee-sin",
    star: 2,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_SteraksGage", "TFT_Item_TitansResolve"]
  }, {
    id: "SET19_janna",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_AdaptiveHelm", "TFT_Item_JeweledGauntlet"]
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_wukong",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    id: "SET19_miss-fortune",
    star: 2,
    items: []
  }, {
    id: "SET19_dr-mundo",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_alune",
    star: 2,
    items: []
  }, {
    id: "SET19_xayah",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_lee-sin", "SET19_janna", "SET19_wukong", "SET19_xayah", "SET19_dr-mundo"],
  flexUnits: ["SET19_leona", "SET19_ksante", "SET19_alune", "SET19_miss-fortune"],
  augments: ["Econ first, unapologetically — the comp is a level race and every gold augment is a level.", "Combat second, because the level 8 board has to survive long enough to reach 9 with health.", "Items last: two completed items on Lee Sin and one real item on Janna is enough until the five-costs arrive.", "Do not take an augment that pays out on a board you are about to replace at 9."],
  notes: {
    whyNow: "Gu Feng is the only trait in Set 19 that scales off your player level, and the four-piece offers a scroll that raises the level cap, which makes this the set's dedicated fast 9. On 12 December TFT Academy files Gu Feng under its situational list at B, and no other live list letters it. Consensus 2.00, B. The payoff is real and the path is still unforgiving.",
    howToPlay: "Treat the first four stages as a survival exercise. Wukong and Dr. Mundo hold the front, Lee Sin is the melee carry once he is found, Janna carries the caster items, and the back line exists to stop the board from being a single-target comp. At 9 the unlocked five-costs take over, and at 10 the level-cap scroll turns the trait's scaling into the win condition.",
    mistakes: "Rolling at 8 for upgrades is the mistake that ends the game: the comp's entire value is arriving at 9 with gold. The second is taking the wrong scroll at the four-piece — the level cap is only worth it when the economy is already ahead. The third is itemising a unit you intend to replace; Lee Sin and Janna are the two that survive into the final board."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-12"
}, {
  slug: "renata-guards",
  name: "Renata Guards",
  tier: "C",
  consensus: {
    score: 0,
    sources: []
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "A level-6 Bodyguard reroll with Renata Glasc as the carry: three two-cost three-stars, six Bodyguards for the Armor and Magic Resist breakpoint, and one carry behind them.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Renata Glasc, Jax and Nasus. Go 7 for Leona and K'Sante once the three-stars are done or the pool is dry, and 8 only if the lobby is still alive. La Casita tags this comp Fast 8, but its own board is a level-6 final and the three two-cost three-stars are bought at 6 — this plan follows the board and Mobalytics' level-6 slow roll, not the tag.",
  preconditions: ["You can field at least two Bodyguards before 3-2 without rolling — that is the first breakpoint, and while one lives the whole team has the Armor and Magic Resist a two-cost board needs to reach its three-stars.", "Jax is uncontested or you hold two copies by 3-5 — he is the board's melee damage alongside Renata, and the reroll's first target.", "You accept a level-6 game: the comp converts gold into stars, not into levels, and a level-8 board with one-stars is a loss."],
  abandon: {
    when: "You are at 6 with under 30 gold, Jax is still one-star and two players hold copies.",
    instead: "Full Potencial K/DA — the same reroll shape on one-costs, which is cheaper to finish when the two-cost pool is gone."
  },
  counterCase: "This is a reroll that needs three two-cost three-stars, and Renata is the carry those stars are for. Missing Jax leaves a wall with no second damage source; missing Renata leaves Jax attacking into a fight he cannot end. The board is A-tier when it hits, and a sixth-place board when it does not.",
  stages: [{
    stage: "2",
    plan: "Take Chain or Belt first, hold Jax, Nasus and Renata, and level on curve. The stage-2 board is Jax and Nasus in front of Renata; it is meant to hold health, not to win."
  }, {
    stage: "3",
    plan: "6 on 3-2 and stop levelling. Slow roll above 50; every copy of Jax, Nasus and Renata is a star level toward the board. Slam Guardian Angel on Jax as soon as he is two-star."
  }, {
    stage: "4",
    plan: "Stay at 6 and keep rolling until Jax, Nasus and Renata are three-star, or the pool is dry. Do not level to stabilise — the board is the roll."
  }, {
    stage: "5+",
    plan: "7 for Leona and K'Sante, and 8 only after the three-stars. The extra bodies are Bodyguard stats, not a new plan."
  }],
  itemPriority: [{
    unitId: "SET19_renata-glasc",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_HextechGunblade", "TFT_Item_ArchangelsStaff"]
  }, {
    unitId: "SET19_jax",
    chain: ["TFT_Item_GuardianAngel", "TFT_Item_TitansResolve", "TFT_Item_MadredsBloodrazor"]
  }, {
    unitId: "SET19_nasus",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_IonicSpark"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_jax",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_nasus",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_lillia",
    row: 1,
    col: 0
  }, {
    unitId: "SET19_leona",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_tibbers",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_renata-glasc",
    row: 3,
    col: 2
  }],
  board: [{
    id: "SET19_renata-glasc",
    star: 3,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_HextechGunblade", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_jax",
    star: 3,
    items: ["TFT_Item_GuardianAngel", "TFT_Item_TitansResolve", "TFT_Item_MadredsBloodrazor"]
  }, {
    id: "SET19_nasus",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_IonicSpark"]
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_lillia",
    star: 2,
    items: []
  }, {
    id: "SET19_tibbers",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_renata-glasc", "SET19_jax", "SET19_nasus", "SET19_leona", "SET19_ksante"],
  flexUnits: ["SET19_lillia", "SET19_tibbers"],
  augments: ["Items first: Jax wants a completed three-item set and Renata wants a real caster line before any augment matters.", "Econ second, because three two-cost three-stars are bought with rolls rather than with levels.", "One combat augment for the front row is the third priority — it adds to the Armor and Magic Resist the Bodyguard wall already gives the whole team.", "Do not take an augment that needs a breakpoint the level-6 board cannot reach."],
  notes: {
    whyNow: "Bodyguard is the set's resistance trait: while at least one Bodyguard lives the whole team gains Armor and Magic Resist, and Bodyguards gain more, so the finished board fields six of them. Renata Glasc is not a Bodyguard herself (she is Choreographer and Classical): the wall protects her, and she is the two-cost carry the board is built to keep alive. The 12 December read letters no board with Renata Glasc at its centre, so the card prints none rather than carrying the old A. The plan is still a level-6 reroll: three two-cost three-stars are bought at 6, and the steps after that are cap-outs.",
    howToPlay: "Park at 6 and roll for Jax, Nasus and Renata. Jax takes Guardian Angel, Titan's Resolve and Madred's Bloodrazor and is the primary melee damage; Renata holds Shojin's, Hextech Gunblade and Archangel's Staff because she is the carry the comp is named for and the unit whose items matter most; Nasus takes Gargoyle's, Red Buff and Ionic Spark and is one of the six Bodyguards in front of her. Leona, K'Sante and Lillia are the other Bodyguard bodies, and Tibbers — itself an unlock that asks for a star level and items on Annie — is the sixth.",
    mistakes: "Levelling past 6 before the three-stars is the mistake the comp cannot survive. The second is itemising Nasus first — he is the wall, but Jax and Renata are the damage and the reason the board wins. The third is rolling for all three at once: finish the one nobody else holds, which is usually Renata."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-12"
}, {
  slug: "max-heartsteel-cap",
  name: "Max Heartsteel Cap",
  tier: "B",
  consensus: {
    score: 1.75,
    sources: [{
      source: "tft.ninja (Vertical Heartsteel Aphelios)",
      tier: "B"
    }, {
      source: "Mobalytics (Heartsteel Fan Club)",
      tier: "C"
    }, {
      source: "tft.build (Heartsteel Aphelios)",
      tier: "C"
    }, {
      source: "EmblemComp (Heartsteel Sett)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "The Heartsteel seven-piece with Yone as the Bias carry: every member hands the team a different buff, and the board is built to survive long enough for the Slayer side to close.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2. The Heartsteel core is cheap — two one-costs and a two-cost — so the level-8 roll is about Yone and K'Sante, not about finding the trait.",
  preconditions: ["You can field three Heartsteel units before 3-2 without rolling; the trait's early buffs are what keep you healthy to 8.", "Yone has a defensive or hybrid item line — he is a melee carry and dies to a single stun without one.", "You accept that the Bias choice is a commitment: the champion you pick gets the team's steroid, and the board is built around it."],
  abandon: {
    when: "You are at 8 with under 30 gold and only four Heartsteel units.",
    instead: "Pentakill Reroll — the same melee-carry shape, cheaper units, and it does not need a seven-piece to function."
  },
  counterCase: "Six of the nine units stand in the front row, so this board is the most exposed comp in the set to area damage and to anything that punishes clumping. Until Set 19 numbers exist there is no way to know whether the Heartsteel buffs are enough to pay for that.",
  stages: [{
    stage: "2",
    plan: "Hold Sett, Kayn and Ezreal — three Heartsteel bodies from three different costs is the cheapest activation in the set. Take tank components first."
  }, {
    stage: "3",
    plan: "6 on 3-2 and pick the Bias. Slam a defensive item on Yone if you already have him; if not, hold the components rather than spending them on a unit you will sell."
  }, {
    stage: "4",
    plan: "8 on 4-2, roll for Yone, K'Sante and the fifth Heartsteel body. Stop when Yone is two-star and the front row is upgraded."
  }, {
    stage: "5+",
    plan: "9 for the seventh Heartsteel unit and Aphelios, who is unlocked by upgrading Alune or Yone. The last slot is a body, not a new plan."
  }],
  itemPriority: [{
    unitId: "SET19_yone",
    chain: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"]
  }, {
    unitId: "SET19_ksante",
    chain: ["TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"]
  }, {
    unitId: "SET19_alune",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_ArchangelsStaff"]
  }],
  augmentPriority: ["COMBAT", "ITEMS", "ECON"],
  positioning: [{
    unitId: "SET19_sett",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_kayn",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_yone",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_aphelios",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_alune",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_neeko",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_ezreal",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_yone",
    star: 2,
    items: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"]
  }, {
    id: "SET19_sett",
    star: 2,
    items: []
  }, {
    id: "SET19_alune",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_leona",
    star: 2,
    items: ["TFT_Item_ThiefsGloves"]
  }, {
    id: "SET19_kayn",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: ["TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"]
  }, {
    id: "SET19_aphelios",
    star: 2,
    items: []
  }, {
    id: "SET19_neeko",
    star: 2,
    items: []
  }, {
    id: "SET19_ezreal",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_yone", "SET19_sett", "SET19_kayn", "SET19_ksante", "SET19_alune"],
  flexUnits: ["SET19_leona", "SET19_aphelios", "SET19_neeko", "SET19_ezreal"],
  augments: ["Combat first: the Heartsteel buffs are flat team stats, so anything that multiplies them is worth more than another item.", "Items second — Yone needs a defensive line before the damage line, and the tank items are spread across three units rather than stacked on one.", "Econ is a fallback. The comp's cheap core means gold is not the constraint at 8; finding Yone is.", "Skip augments that only pay off at a trait breakpoint the seven-piece does not reach."],
  notes: {
    whyNow: "Heartsteel hands each member a different buff — Sett health, Kayn attack damage, K'Sante resistances — and three members unlock a Bias that sharpens one champion's ability, which is why the comp builds around Yone. On 12 December TFT Academy has Heartsteel at C and falling, and Mobalytics has Heartsteel Fan Club at C. Consensus 1.00, C, from two lists that agree.",
    howToPlay: "Use the cheap Heartsteel core to stay healthy, then spend at 8 on Yone and the frontline. Alune holds the caster items because she is the unit that keeps the front row alive long enough for Yone to get a second rotation, and K'Sante takes the burn and the tank line. The back line is deliberately four units wide so a single dive cannot remove all of the damage.",
    mistakes: "The usual failure is spending the Bias on the wrong champion — it should be the unit you have itemised, not the one with the highest cost. The second is front-loading all three tank items onto K'Sante while Sett and Leona die to the first cast. The third is rolling at 7 for Heartsteel bodies: the trait is cheap, and the level 8 roll is for Yone."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "classic-jhin",
  name: "Classic Jhin",
  tier: "A",
  consensus: {
    score: 3,
    sources: [{
      source: "Mobalytics (Classical Carnage)",
      tier: "S"
    }, {
      source: "tft.build (Classical Jhin)",
      tier: "S"
    }, {
      source: "tft.ninja (Classical Jhin)",
      tier: "A"
    }, {
      source: "EmblemComp (Classical Thresh)",
      tier: "A"
    }, {
      source: "MID.GG (Jhin)",
      tier: "C"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "A level-8 board with two ranged carries and a real frontline: Jhin on attack damage, Miss Fortune on the second item line, and enough bodies that neither has to solo the fight.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll at 8 for Jhin and the frontline, then stop — the board is finished at 8 and level 9 is a luxury, not a plan.",
  preconditions: ["You have a Bow or Sword line for Jhin before 4-2; he is the primary damage and the comp has no second source of it if he is itemless.", "You can field four frontline bodies at 8, because Jhin needs time rather than protection.", "The lobby is not four deep on Jhin; the comp has no substitute carry at the same cost."],
  abandon: {
    when: "You are at 8 with 30 gold and Jhin is one-star while two other players hold copies.",
    instead: "Max Heartsteel Cap — the frontline overlaps and a melee carry needs fewer copies to function."
  },
  counterCase: "Two ranged carries on one board means one good dive removes most of the damage. The comp is also the most item-hungry on this page: Jhin and Miss Fortune both want completed items, and a game with one Bow line is a game where one of them is a body.",
  stages: [{
    stage: "2",
    plan: "Hold Thresh and Nasus, take Bow first, level on curve. The stage-2 board is whatever frontline you have plus a placeholder holding Jhin's items."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Last Whisper on the placeholder if you are winning; otherwise hold the components for Jhin."
  }, {
    stage: "4",
    plan: "8 on 4-2 with 30 gold, roll for Jhin, Miss Fortune and the front row. Stop when Jhin is two-star and Thresh has a completed tank item."
  }, {
    stage: "5+",
    plan: "Stay at 8 and buy upgrades. Level 9 adds a body and no new damage, which is the wrong trade for 80 gold."
  }],
  itemPriority: [{
    unitId: "SET19_jhin",
    chain: ["TFT_Item_LastWhisper", "TFT_Item_InfinityEdge", "TFT_Item_HextechGunblade"]
  }, {
    unitId: "SET19_miss-fortune",
    chain: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"]
  }, {
    unitId: "SET19_thresh",
    chain: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"]
  }, {
    unitId: "SET19_vladimir",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_thresh",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_nunu-willump",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_nasus",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_swain",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_jhin",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_vladimir",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_lucian",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_miss-fortune",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_jhin",
    star: 2,
    items: ["TFT_Item_LastWhisper", "TFT_Item_InfinityEdge", "TFT_Item_HextechGunblade"]
  }, {
    id: "SET19_thresh",
    star: 2,
    items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"]
  }, {
    id: "SET19_nasus",
    star: 2,
    items: []
  }, {
    id: "SET19_vladimir",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }, {
    id: "SET19_miss-fortune",
    star: 2,
    items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"]
  }, {
    id: "SET19_lucian",
    star: 2,
    items: []
  }, {
    id: "SET19_nunu-willump",
    star: 2,
    items: []
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_jhin", "SET19_thresh", "SET19_miss-fortune", "SET19_nasus", "SET19_galio"],
  flexUnits: ["SET19_vladimir", "SET19_swain", "SET19_lucian", "SET19_nunu-willump"],
  augments: ["Items first: the board wants six completed items across two carries before any augment matters.", "One combat augment for the front row, because four bodies that survive a cast longer is the whole plan.", "Econ is a fallback at 2-1 only; the comp is finished at 8.", "Avoid augment lines that reward a single carry — half this board's damage is the second archer."],
  notes: {
    whyNow: "Set 19's Classical line gives an attack-damage carry and a caster carry in the same shell, which makes Jhin the most straightforward level-8 board in the set: frontline, two carries, no vertical to chase. On 12 December Mobalytics has Classical Carnage at S. TFT Academy has dropped Jazz Jhin from its list and tactics.tools does not show the board in its top five, so this S stands on one source.",
    howToPlay: "Play it as a two-carry board, not a Jhin board. Jhin gets Last Whisper and Infinity Edge because he needs to cut through the front row; Miss Fortune gets the second physical line; Vladimir holds the magic-damage items and the shred. Thresh is the tank the board is built around, with Nunu, Nasus and Galio as bodies in front of the carries.",
    mistakes: "The common error is itemising only Jhin and leaving the second archer itemless, which turns the board into a single-target comp with a tank. The second is rolling past 8 — the comp has no level-9 payoff and every roll at 8 is a copy of Jhin or Thresh. The third is clumping the back line in one corner, where a single area cast removes both carries."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "encore-ezreal",
  name: "Encore Ezreal",
  tier: "C",
  consensus: {
    score: 1,
    sources: [{
      source: "MID.GG (Ezreal)",
      tier: "C"
    }, {
      source: "Mobalytics (Guns N Encores)",
      tier: "C"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "A level-6 reroll for three two-cost three-stars — Ezreal, Lucian and Nasus — that buys its early game with items and finishes on a fourth Encore body at 8.",
  leveling: "Level 4 on 2-1 and 6 on 3-2, then slow roll above 50 gold for Ezreal, Lucian and Nasus until all three are three-star. Level 8 only after that: the fourth Encore unit, Jhin or Yuumi, is the cap-out and level 9 is a body rather than a new board.",
  preconditions: ["Ezreal is two-star before 3-2 with a Blue Buff on him — the comp's early game is one itemised two-cost winning rounds, and a level-6 roll without him is a board with no damage.", "You can hold Nasus plus a second Encore unit without breaking interest: the reroll is bought at 6, so a thin bench is a lost stage.", "You are not the third player on Ezreal. tft.ninja measures this as the most played board on PBE, and three players rolling one two-cost at 6 do not all finish."],
  abandon: {
    when: "You are at 6 with under 30 gold and Ezreal is still one-star.",
    instead: "Classic Jhin — a level-8 board that buys its damage with levels instead of with a two-cost reroll."
  },
  counterCase: "The board is three two-cost three-stars or it is nothing: Ezreal and Lucian are the only units that convert gold into damage, and a missed three-star leaves a level-8 board of bodies behind a Nasus who cannot end a fight. It is also the most contested reroll in the set, so the pool thins exactly when the board needs it.",
  stages: [{
    stage: "2",
    plan: "Open on Ezreal and itemise him immediately — Blue Buff first, then the damage item. Sett and Nasus hold the front. This is a win-streak opener, not a lose-streak one."
  }, {
    stage: "3",
    plan: "6 on 3-2 and roll for two-star upgrades, then slow roll above 50. Do not level to 7 to stabilise: the pool at 6 is where all three three-stars live."
  }, {
    stage: "4",
    plan: "Stay at 6 and finish Ezreal, Lucian and Nasus, then take the free levels and add a fourth Encore unit. Any Encore will do; Jhin and Yuumi are the best two."
  }, {
    stage: "5+",
    plan: "8 for the second carry and the last frontline upgrade. Leftover attack damage goes on Lucian, and level 9 adds a body rather than a new plan."
  }],
  itemPriority: [{
    unitId: "SET19_ezreal",
    chain: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"]
  }, {
    unitId: "SET19_lucian",
    chain: ["TFT_Item_LastWhisper", "TFT_Item_SpearOfShojin", "TFT_Item_RedBuff"]
  }, {
    unitId: "SET19_nasus",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_nasus",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_sett",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_ksante",
    row: 1,
    col: 1
  }, {
    unitId: "SET19_galio",
    row: 1,
    col: 3
  }, {
    unitId: "SET19_ezreal",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_lucian",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_jhin",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_yuumi",
    row: 3,
    col: 5
  }],
  board: [{
    id: "SET19_ezreal",
    star: 3,
    items: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"]
  }, {
    id: "SET19_lucian",
    star: 3,
    items: ["TFT_Item_LastWhisper", "TFT_Item_SpearOfShojin", "TFT_Item_RedBuff"]
  }, {
    id: "SET19_nasus",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_jhin",
    star: 2,
    items: []
  }, {
    id: "SET19_yuumi",
    star: 2,
    items: []
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_sett",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_ezreal", "SET19_lucian", "SET19_nasus", "SET19_jhin", "SET19_yuumi"],
  flexUnits: ["SET19_galio", "SET19_ksante", "SET19_sett"],
  augments: ["Items first: Ezreal needs three completed items before the roll is worth it, and the reroll is a race against the two players holding him.", "Econ second, because all three three-stars are bought with rolls rather than with levels.", "Combat third — the board's damage is two ranged carries, so anything that adds time to the fight is worth more than a third item.", "Do not take an augment that pays out on a trait breakpoint the level-6 board cannot reach."],
  notes: {
    whyNow: "Encore is a cheap vertical with a melee and a ranged carry, so the board is a two-cost reroll that finishes early and does not need a five-cost. On 12 December TFT Academy has Encore Ezreal at B, down from the S it carried on the pre-launch read, and no other live list letters it. Consensus 2.00, B.",
    howToPlay: "Win the early game with an itemised Ezreal rather than greeding for a perfect board, then roll at 6 for Ezreal, Lucian and Nasus together. Ezreal takes Blue Buff, Infinity Edge and Deathblade and is the unit that has to be itemised; Lucian takes the second attack-damage line and is the reason the board has two threats rather than one; Nasus holds the tank items and is the front the reroll stands behind. Sett and Galio are the bodies that make the level-6 board legal, and Jhin or Yuumi is the fourth Encore unit at 8.",
    mistakes: "The first mistake is levelling past 6 before the three-stars — the comp is a level-6 pool. The second is itemising Lucian before Ezreal, whose three-star comes first and whose damage the board is built around. The third is skipping the frontline at 8 to add a fifth Encore body: the board wants four Encore units, and the rest of the gold is better spent on units that survive a cast."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-12"
}, {
  slug: "goth-baddie",
  name: "Goth Baddie",
  tier: "A",
  consensus: {
    score: 2.5,
    sources: [{
      source: "Mobalytics (Nine at the Disco)",
      tier: "A"
    }, {
      source: "MID.GG (Dr. Mundo)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary: "A fast 9 around Zeri: Zeri and Smeech are the damage, Dr. Mundo and Leona are the wall, and the board is only finished once eight traits have unlocked Smeech.",
  leveling: "Level on curve through 7, skip 8 entirely while healthy, and go 9 on 5-1 or 5-2 with 70+ gold for the rolldown. Smeech is an unlock — eight traits on the board — rather than a shop unit, and level 9 is where the board exists at all.",
  preconditions: ["You are winning stage 2 and 3 with upgraded cheap units. The comp skips level 8, so it cannot afford to arrive at 5-1 on 40 health.", "Dr. Mundo is reachable by 5-1: with a Health line he is the only unit that holds a front long enough for Zeri to ramp.", "You can count eight traits for the Smeech unlock. Without him the board is a single-carry fast 9, and the S belongs to the version with him."],
  abandon: {
    when: "You are below 40 health at 4-5 and have not seen Zeri.",
    instead: "Encore Ezreal — a reroll that spikes at 6 instead of asking you to survive to 5-2."
  },
  counterCase: "Skipping 8 is the comp. A Goth Baddie that levels on curve reaches 9 late, without gold, and with the same board everyone else has; the S belongs to a board that spent four stages banking for one rolldown and arrived with the unlock already counted.",
  stages: [{
    stage: "2",
    plan: "Play for a win streak around your strongest upgraded units and slam usable Sword components rather than saving them. Zeri's items are the priority."
  }, {
    stage: "3",
    plan: "Maintain the streak and level on curve: the goal is stage 4 healthy, not stage 3 strong. Take econ augments and hold whatever frontline the shop gives you."
  }, {
    stage: "4",
    plan: "Sac the stage if it buys the level — 9 by 5-1 or 5-2 with 70+ gold. Leona or Galio holds the front until Dr. Mundo is two-star, and Nunu carries the utility items."
  }, {
    stage: "5+",
    plan: "Roll at 9 for Dr. Mundo, Smeech and the last traits. Count the eight traits before you spend, because Smeech is the difference between an S board and a board of bodies."
  }],
  itemPriority: [{
    unitId: "SET19_zeri",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"]
  }, {
    unitId: "SET19_dr-mundo",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    unitId: "SET19_smeech",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }],
  augmentPriority: ["ECON", "ITEMS", "COMBAT"],
  positioning: [{
    unitId: "SET19_dr-mundo",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_jax",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_galio",
    row: 1,
    col: 1
  }, {
    unitId: "SET19_nunu-willump",
    row: 1,
    col: 3
  }, {
    unitId: "SET19_vi",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_zeri",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_smeech",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_bard",
    row: 3,
    col: 4
  }],
  board: [{
    id: "SET19_zeri",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"]
  }, {
    id: "SET19_dr-mundo",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_smeech",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_vi",
    star: 2,
    items: []
  }, {
    id: "SET19_nunu-willump",
    star: 2,
    items: []
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_bard",
    star: 2,
    items: []
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }, {
    id: "SET19_jax",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_zeri", "SET19_dr-mundo", "SET19_smeech", "SET19_vi", "SET19_leona"],
  flexUnits: ["SET19_nunu-willump", "SET19_bard", "SET19_galio", "SET19_jax"],
  augments: ["Econ first and without apology: the comp skips a whole level, and every gold augment is a turn of interest it gets to keep.", "Items second — Zeri needs a real three-item set before the rolldown, and Dr. Mundo needs a second completed tank item.", "Combat third, because the board has the damage already and loses only to fights that end before Zeri's second cast.", "Skip augments that pay out on a board you are about to replace at 9, and skip anything that traps you at 8."],
  notes: {
    whyNow: "This is the board Mobalytics rates highest on its Set 19 page, and it is a fast 9: Zeri and Smeech are the damage, Dr. Mundo and Leona are the wall, and eight unlocked traits finish Smeech. On 12 December Mobalytics has Nine at the Disco at S, and TFT Academy no longer lists Goth Baddie. Consensus 4.00, S, on one source.",
    howToPlay: "Treat the first four stages as a bank rather than a fight: win with upgraded cheap units, keep the streak, and spend nothing that does not make Zeri stronger. At 9 the board is Zeri with the attack items, Smeech as the second melee threat once eight traits unlock him, and Dr. Mundo holding the front with Leona, Galio and Jax as the bodies in front of the carries. Vi and Nunu fill the last slots; Nunu takes the utility items because he is the one unit whose job is not damage.",
    mistakes: "The first mistake is levelling to 8 on the way to 9 — the comp's entire economy is the skipped level, and a Goth Baddie that stops at 8 has paid for a fast 9 and arrived with a level-8 board. The second is itemising Smeech before Zeri, whose damage the board is built around. The third is treating the Smeech unlock as a bonus: eight traits is a board-building constraint, and a board that cannot field them is a different, weaker comp."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "slayer-viego",
  name: "Slayer Viego",
  tier: "A",
  consensus: {
    score: 3.33,
    sources: [{
      source: "tft.build (Slayer Viego)",
      tier: "S"
    }, {
      source: "tft.ninja (Amumu Reroll)",
      tier: "A"
    }, {
      source: "Mobalytics (Slayin Alive)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "A level-7 reroll for Viego and Briar, with Amumu and Yone holding a melee front while the Slayer trait turns each kill into the next one.",
  leveling: "Level 4 on 2-1, 6 on 3-2 without rolling, 7 on 4-1 and slow roll above 50 for Viego, Briar and Amumu. Level 8 only after the three-stars, and 9 only for a fifth Slayer body — the board wins or loses at 7.",
  preconditions: ["You hold two Viego before 4-1. He is the carry, and the board has no substitute for him at his cost.", "Briar has an item line by 4-1 — she is the second damage source, and a Viego alone dies to the first stun.", "You are uncontested on the three-cost pool. Two Slayer rerolls cannot both finish Viego, and the comp has no pivot."],
  abandon: {
    when: "You are at 7 with under 30 gold and Viego is still one-star.",
    instead: "Renata Guards — a level-6 reroll with cheaper stars and a Bodyguard wall in front of its carry."
  },
  counterCase: "Slayer needs the fight to run long enough for its resets, and a melee carry with no ranged threat behind him is the first thing a cornered board kills. Without Briar itemised the comp has one damage source and no way to reach a back line, which is the shape that finishes sixth.",
  stages: [{
    stage: "2",
    plan: "Hold Viego, Briar and Amumu, take Sword or Gloves first, and level on curve. The stage-2 board is Amumu in front of whatever melee damage you have."
  }, {
    stage: "3",
    plan: "6 on 3-2 and do not roll. Slam a defensive item on Amumu and hold components for Viego rather than spending them on a unit you will sell."
  }, {
    stage: "4",
    plan: "7 on 4-1 with 50+ gold and roll for Viego, Briar and Amumu. Stop when Viego is two-star and the front is upgraded; that is the board that carries the stage."
  }, {
    stage: "5+",
    plan: "Stay at 7 and finish the three-stars, then take 8 for Yone and Camille. Level 9 is a fifth Slayer body, not a new plan."
  }],
  itemPriority: [{
    unitId: "SET19_viego",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_briar",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_amumu",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_amumu",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_garen",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_briar",
    row: 1,
    col: 1
  }, {
    unitId: "SET19_yone",
    row: 1,
    col: 3
  }, {
    unitId: "SET19_camille",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_kayn",
    row: 2,
    col: 0
  }, {
    unitId: "SET19_viego",
    row: 2,
    col: 2
  }, {
    unitId: "SET19_yasuo",
    row: 2,
    col: 4
  }],
  board: [{
    id: "SET19_viego",
    star: 3,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_briar",
    star: 3,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_amumu",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_yone",
    star: 2,
    items: ["TFT_Item_TitansResolve", "TFT_Item_LastWhisper", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_yasuo",
    star: 2,
    items: []
  }, {
    id: "SET19_kayn",
    star: 2,
    items: []
  }, {
    id: "SET19_camille",
    star: 2,
    items: []
  }, {
    id: "SET19_garen",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_viego", "SET19_briar", "SET19_amumu", "SET19_yone", "SET19_yasuo"],
  flexUnits: ["SET19_kayn", "SET19_camille", "SET19_garen"],
  augments: ["Items first: two melee carries with full item lines is the difference between a reroll and a board of bodies.", "Combat second — the comp's damage is dealt in the front rows, so anything that makes those rows survive longer is worth more than a third item.", "Econ third, and only from 2-1: the gold that matters is spent at 7.", "Skip augments that pay out on a back line this board does not have."],
  notes: {
    whyNow: "Slayer is the set's melee vertical, and this is its reroll: each kill feeds the next one. On 12 December TFT Academy has Slayer Viego at B, and no other live list letters the board. Consensus 2.00, B.",
    howToPlay: "Roll at 7 for Viego, Briar and Amumu, and treat Yone and Camille as the second wave once the stars are done. Viego takes the melee bruiser line and is the primary; Briar takes attack speed and the same survivability, because she has to live long enough for the Slayer resets to matter; Amumu holds the tank items and is the front the whole board stands behind. Yasuo, Kayn and Garen are the Slayer bodies that make the trait legal.",
    mistakes: "Rolling at 6 for a three-cost is the first mistake — the pool at 7 is where Viego is found. The second is itemising Yone before Briar, who is the second damage source the board actually needs. The third is chasing level 9 with a one-star Viego: the board's win condition is the three-star, and levels buy bodies it cannot use."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "jazz-frontline",
  name: "Jazz Frontline",
  tier: "B",
  consensus: {
    score: 2.33,
    sources: [{
      source: "tft.build (Jazz Jinx)",
      tier: "A"
    }, {
      source: "tft.ninja (Jazz Jinx)",
      tier: "B"
    }, {
      source: "Mobalytics (Jazz Fusion)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary: "A wide level-9 Jazz board: Galio, K'Sante and Thresh hold the front while Mel and Lucian carry, and the 7-cost Smeech arrives once the board has enough active traits.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2, then 9 for Smeech. Roll at 8 only for Mel, K'Sante and the front row; the gold after that belongs to level 9, because Smeech is a Chase unlock and not a shop unit.",
  preconditions: ["You can reach 9 with health: Smeech is unlocked by his Chase quest at level 9, so the board without him is a level-8 board with one carry.", "Mel or Lucian is two-star by 4-2 — the front four units deal almost no damage, and one upgraded carry is what keeps the board alive to 9.", "You can hold three Jazz units without cutting the front line: Galio, Lucian and Bard are the cheap three, and Smeech is the fourth only after the unlock."],
  abandon: {
    when: "You are at 8 with under 30 gold and fewer than three Jazz units.",
    instead: "Classic Jhin — a level-8 board that reaches two carries without a 7-cost unlock."
  },
  counterCase: "The board is front-loaded: Galio, K'Sante, Thresh and Nasus are all front line, and before Mel is itemised there is nothing behind them. In our own crawl the Galio + Smeech boards average 3.13 and win 25.3% over 4,653 boards, and the subset that also holds Mel is better at 3.02 over 3,488 — so the fourth slot is doing real work. A version that misses Mel is a wall, not a comp.",
  stages: [{
    stage: "2",
    plan: "Take Rod or Gloves first, hold Galio, Lucian and Bard, and level on curve. The stage-2 board is a front line plus whatever damage you own; it is not meant to win."
  }, {
    stage: "3",
    plan: "6 on 3-2 and do not roll. Slam a tank item on Galio — he is the only body between the carries and the fight until K'Sante arrives."
  }, {
    stage: "4",
    plan: "8 on 4-2, roll for Mel, K'Sante and the front row, and stop when Mel is two-star. Do not roll for Smeech: he is not in the pool."
  }, {
    stage: "5+",
    plan: "9 for Smeech once the board has enough non-unique traits for his Chase quest. Until he lands, the board is Mel and Lucian behind Galio, and every extra trait on the board is both a Jazz stat and progress toward the unlock."
  }],
  itemPriority: [{
    unitId: "SET19_smeech",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_mel",
    chain: ["TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff"]
  }, {
    unitId: "SET19_ksante",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_galio",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_nasus",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_thresh",
    row: 0,
    col: 6
  }, {
    unitId: "SET19_smeech",
    row: 1,
    col: 6
  }, {
    unitId: "SET19_mel",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_lucian",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_bard",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_vladimir",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_galio",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_nasus",
    star: 2,
    items: []
  }, {
    id: "SET19_thresh",
    star: 2,
    items: []
  }, {
    id: "SET19_smeech",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_mel",
    star: 2,
    items: ["TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff"]
  }, {
    id: "SET19_lucian",
    star: 2,
    items: []
  }, {
    id: "SET19_vladimir",
    star: 2,
    items: []
  }, {
    id: "SET19_bard",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_galio", "SET19_smeech", "SET19_mel", "SET19_lucian", "SET19_ksante"],
  flexUnits: ["SET19_bard", "SET19_thresh", "SET19_nasus", "SET19_vladimir"],
  augments: ["Items first: Mel and Smeech both want a completed three-item set, and the board has only two damage units.", "Combat second — Jazz already gives the team Health and Damage Amp for each active trait, and a combat augment multiplies a board that is wide in traits.", "Econ third, because the comp's real cost is reaching 9 for Smeech.", "Do not take an augment that needs a trait the board cannot keep active at 9."],
  notes: {
    whyNow: "Jazz pays the team Health and Damage Amp for each active trait except uniques, so a board that is wide in traits gets stronger without a vertical. Smeech is the set's Jazz 7-cost and is unlocked by his Chase quest — enough non-unique traits active, at level 9 — which is the same trait count Jazz pays for, so the board builds wide instead of tall. The 12 December read has no letter for this exact unit list: Mobalytics letters Jazz Fusion (Jinx, Mel, Shyvana, Smeech, Galio, Annie, Lucian, Sett, Elise, Yunara) and TFT Academy letters Jazz Jinx Yuumi (Mel, Yuumi, Jinx, Smeech) — different boards, so the card prints no letter. The comp is here on our own crawl: 4,653 boards with Galio and Smeech, average 3.13 and 25.3% wins, set 19 patch 19.1 on EUW and KR, measured 13 December 2026.",
    howToPlay: "Play it as a wide board, not a vertical. Galio, K'Sante, Thresh and Nasus hold the front; Mel takes the caster items and is the primary damage; Lucian and Bard are the second and third Jazz bodies and also add Hitmaker, Encore and Swiftstriker for Jazz to count. Smeech goes on the edge of the second row once his quest completes — he is the melee threat that punishes anything that walks past the front line. Three Jazz is the breakpoint the level-8 board can hold; the fourth body is Smeech, and he arrives at 9.",
    mistakes: "Rolling at 8 for Smeech is the first mistake: he is not in the shop, and the gold is needed for level 9. The second is itemising Lucian before Mel — Lucian is a two-cost Jazz body, and Mel is the unit the board's damage runs through. The third is keeping a narrow board: Jazz pays per active trait, so cutting Bard for a second copy of a unit already fielded trades real stats for nothing."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, ..._compsSet19New.set19NewComps];
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfY29tcHNTZXQxOU5ldyIsInJlcXVpcmUiLCJzZXQxOUNvbXBzIiwiZXhwb3J0cyIsInNsdWciLCJuYW1lIiwidGllciIsImNvbnNlbnN1cyIsInNjb3JlIiwic291cmNlcyIsInNvdXJjZSIsInNldE51bWJlciIsInBhdGNoIiwicGxheXN0eWxlIiwiZGlmZmljdWx0eSIsInN1bW1hcnkiLCJsZXZlbGluZyIsInByZWNvbmRpdGlvbnMiLCJhYmFuZG9uIiwid2hlbiIsImluc3RlYWQiLCJjb3VudGVyQ2FzZSIsInN0YWdlcyIsInN0YWdlIiwicGxhbiIsIml0ZW1Qcmlvcml0eSIsInVuaXRJZCIsImNoYWluIiwiYXVnbWVudFByaW9yaXR5IiwicG9zaXRpb25pbmciLCJyb3ciLCJjb2wiLCJib2FyZCIsImlkIiwic3RhciIsIml0ZW1zIiwiY29yZVVuaXRzIiwiZmxleFVuaXRzIiwiYXVnbWVudHMiLCJub3RlcyIsIndoeU5vdyIsImhvd1RvUGxheSIsIm1pc3Rha2VzIiwic3RhdHMiLCJwdWJsaXNoZWQiLCJ1cGRhdGVkQXQiLCJzZXQxOU5ld0NvbXBzIl0sInNvdXJjZXMiOlsiY29tcHMtc2V0LTE5LnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHNldDE5TmV3Q29tcHMgfSBmcm9tIFwiLi9jb21wcy1zZXQtMTktbmV3XCI7XHJcbmltcG9ydCB0eXBlIHsgQ29tcCB9IGZyb20gXCIuL3R5cGVzXCI7XHJcblxyXG4vKipcclxuICogU0VUIDE5IENPTVBTIOKAlCBjb25zZW5zdXMgcmVmcmVzaGVkIDIwMjYtMTItMjYgb24gcGF0Y2ggMTkuMTsgU2V0IDE5IGlzIGxpdmUgb24gcGF0Y2ggMTkuMSBzaW5jZSAyMDI2LTEyLTAyLlxyXG4gKlxyXG4gKiBUaGUgMjYgRGVjZW1iZXIgY2hlY2sgZm91bmQgdGhlIHNvdXJjZSBsaXN0cyBub3cgb24gcGF0Y2ggMTkuMmIgKE1vYmFseXRpY3NcclxuICogYWxzbyByZXR1cm5lZCBIVFRQIDQwMyksIHNvIGVhY2ggbGlzdCBrZWVwcyBpdHMgbGFzdCBrbm93biAxOS4xIHZlcmRpY3Qgd2l0aFxyXG4gKiBpdHMgZGF0ZS4gVGhlIGxldHRlcnMgYmVsb3cgYXJlIHRoZSBkb2N1bWVudGVkIHJ1bGUgYXBwbGllZCB0byB0aG9zZSBzYW1lLXVuaXRcclxuICogbGV0dGVyczogUy9TKyA9IDQsIEEgPSAzLCBCID0gMiwgQyA9IDEsIEQgPSAwOyBiYW5kcyBTID49IDMuNSwgQSA+PSAyLjUsXHJcbiAqIEIgPj0gMS41LCBDIGJlbG93LiB0YWN0aWNzLnRvb2xzIHB1Ymxpc2hlcyBwbGFjZW1lbnQgYW5kIGVudGVycyBubyBzY29yZS5cclxuICpcclxuICogVGhpcnRlZW4gYm9hcmRzLCBlYWNoIG9uZSBhIGZ1bGwgZ3VpZGUuIFR3ZWx2ZSB3ZXJlIHdyaXR0ZW4gYmVmb3JlIGxhdW5jaCBmcm9tXHJcbiAqIHRocmVlIFBCRSBjb21wIGxpc3RzLiBUaGUgdGhpcnRlZW50aCwgSmF6eiBGcm9udGxpbmUsIGNvbWVzIGZyb20gb3VyIG93biBjcmF3bDpcclxuICogaXQgaXMgdGhlIGxhcmdlc3QgdW5jbGFzc2lmaWVkIGhpZ2gtZWxvIHNoYXBlLCBhbmQgbm8gbGl2ZSBsaXN0IGxldHRlcnMgaXRzIHVuaXRcclxuICogbGlzdCwgc28gaXQgY2FycmllcyBubyBsZXR0ZXIuIFRoZSBsZXR0ZXJzIGhlcmUgYXJlIHRoZSAxMiBEZWNlbWJlciAyMDI2IHJlYWQgb2YgdGhlIHR3b1xyXG4gKiBsaXZlIGxpc3RzIHRoYXQgcHVibGlzaCBTZXQgMTkgbGV0dGVyIHRpZXJzOlxyXG4gKlxyXG4gKiAgLSBURlQgQWNhZGVteSDigJQgU2V0IDE5IGNvbXAgdGllciBsaXN0LCBwYXRjaCAxOS4xYi4gSXQgaGFzIG5vIFMgY29tcC5cclxuICogIC0gTW9iYWx5dGljcyDigJQgU2V0IDE5IHRlYW0gY29tcHMsIGNhcmRzIHN0YW1wZWQgMTkuMSAoc29tZSBzdGlsbCAxOC43KS5cclxuICpcclxuICogdGFjdGljcy50b29scyBpcyByZWFkIGJ1dCBub3QgYXZlcmFnZWQ6IGl0cyBTZXQgMTkgcGFnZSBwdWJsaXNoZXMgYXZlcmFnZVxyXG4gKiBwbGFjZW1lbnQsIHRvcC00IGFuZCB3aW4gcmF0ZXMsIG5vdCBsZXR0ZXIgdGllcnMuIEEgcGxhY2VtZW50IGlzIG5vdCBhIGxldHRlcixcclxuICogc28gaXRzIG51bWJlcnMgZ28gb24gL21ldGEgYXMgcHVibGlzaGVkIGFuZCBlbnRlciBubyBzY29yZS4gVGhlIHNpdGUgcGlja3MgYW5kXHJcbiAqIHRoZSB0YWN0aWNzLnRvb2xzIHJvd3MgbGl2ZSBpbiBgbWV0YS1yZWFkLXNldC0xOS50c2AuXHJcbiAqXHJcbiAqIFJ1bGVzIGtlcHQgZnJvbSB0aGUgU2V0IDE4IGZpbGU6XHJcbiAqICAtIGBzdGF0czogbnVsbGAgcmVuZGVycyBhcyBcImNvbGxlY3RpbmcgZGF0YVwiLCBuZXZlciBhcyBhIHplcm8uXHJcbiAqICAtIGBjb3JlVW5pdHNgIGlzIGFsc28gdGhlIGFzc2lnbm1lbnQgc2lnbmF0dXJlLlxyXG4gKiAgLSBgZGVmaW5pbmdUcmFpdGAgaXMgb21pdHRlZDogdHJhaXQgaWRzIGZvciBTZXQgMTkgYXJlIG5vdCBwdWJsaXNoZWQgeWV0LCBhbmQgYVxyXG4gKiAgICBndWVzc2VkIGlkIHdvdWxkIHNpbGVudGx5IGZhaWwgdGhlIGhhcmQgZ2F0ZSBhZnRlciBsYXVuY2guXHJcbiAqICAtIFVuaXQgaWRzIGFyZSBgU0VUMTlfPGNoYW1waW9uPmAgKHNlZSBgc2V0LTE5LWNhdGFsb2d1ZS50c2ApOyBpdGVtIGlkcyBhcmUgUmlvdCdzXHJcbiAqICAgIGBURlRfSXRlbV8qYCBuYW1lcywgd2hpY2ggZG8gbm90IHJlc29sdmUgdW50aWwgdGhlIHNldCdzIGl0ZW0gbGlzdCBsb2Fkcy5cclxuICogIC0gQSBsZXR0ZXIgaXMgb25seSBldmVyIGEgbGlzdCdzIHZlcmRpY3Qgb24gKnRoaXMqIHVuaXQgbGlzdC4gV2hlcmUgbm8gbGl2ZSBsaXN0XHJcbiAqICAgIGxldHRlcnMgdGhlIGJvYXJkLCBgc291cmNlc2AgaXMgZW1wdHkgYW5kIHRoZSBwYWdlIHByaW50cyBubyBsZXR0ZXIsIHJhdGhlclxyXG4gKiAgICB0aGFuIGJvcnJvd2luZyBhIHZlcmRpY3QgZm9yIGRpZmZlcmVudCB1bml0cyBvciBjYXJyeWluZyBhbiBvbGQgb25lIGZvcndhcmQuXHJcbiAqL1xyXG5leHBvcnQgY29uc3Qgc2V0MTlDb21wczogQ29tcFtdID0gW1xyXG4gIHtcclxuICAgIHNsdWc6IFwiZnVsbC1wb3RlbmNpYWwta2RhXCIsXHJcbiAgICBuYW1lOiBcIkZ1bGwgUG90ZW5jaWFsIEsvREFcIixcclxuICAgIHRpZXI6IFwiQ1wiLFxyXG4gICAgY29uc2Vuc3VzOiB7XHJcbiAgICAgIHNjb3JlOiAxLFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChLL0RBKVwiLCB0aWVyOiBcIkNcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJLL0RBIGNvdW50cyB0b3RhbCBzdGFyIGxldmVscyByYXRoZXIgdGhhbiBib2RpZXMsIHNvIHRocmVlIHRocmVlLXN0YXIgb25lLWNvc3RzIHJlYWNoIHRoZSB0cmFpdCdzIGZpcnN0IGJyZWFrcG9pbnQgb24gdGhlaXIgb3duIOKAlCB0aGUgY2hlYXBlc3QgdmVydGljYWwgaW4gdGhlIHNldC5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgdGhlbiBzdG9wIGF0IDYgYW5kIHJvbGwgYWJvdmUgNTAgZ29sZCBmb3IgTGlsbGlhLCBOZWVrbyBhbmQgR3JhZ2FzIHVudGlsIGFsbCB0aHJlZSBhcmUgdGhyZWUtc3Rhci4gR28gdG8gOCBvbmx5IGFmdGVyIHRoZSByZXJvbGwgaXMgZG9uZS5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaGF2ZSBhdCBsZWFzdCB0d28gY29waWVzIGVhY2ggb2YgTGlsbGlhIGFuZCBOZWVrbyBiZWZvcmUgMy0yIOKAlCB0aGUgY29tcCdzIGJyZWFrcG9pbnQgaXMgc3RhcnMsIG5vdCB1bml0cy5cIixcclxuICAgICAgXCJZb3UgYXJlIHRoZSBvbmx5IEsvREEgcmVyb2xsIGluIHRoZSBsb2JieTsgdGhyZWUgb25lLWNvc3RzIGNvbnRlc3RlZCBieSB0d28gcGxheWVycyBkbyBub3QgYm90aCBmaW5pc2guXCIsXHJcbiAgICAgIFwiWW91IGNhbiBob2xkIGF0IDYgd2l0aG91dCBibGVlZGluZyBvdXQsIHdoaWNoIG1lYW5zIGEgZnVuY3Rpb25hbCBmcm9udGxpbmUgYnkgMy01LlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDYgd2l0aCB1bmRlciAzMCBnb2xkIGFuZCBMaWxsaWEgaXMgc3RpbGwgb25lLXN0YXIuXCIsXHJcbiAgICAgIGluc3RlYWQ6XHJcbiAgICAgICAgXCJQZW50YWtpbGwgUmVyb2xsIOKAlCB0aGUgc2FtZSByZXJvbGwgc2hhcGUgd2l0aCBjaGVhcGVyIHVwZ3JhZGVzIGFuZCBhIG1lbGVlIGNhcnJ5IHRoYXQgZG9lcyBub3QgbmVlZCB0aHJlZSBzdGFycyB0byBmdW5jdGlvbi5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJLL0RBJ3MgYnJlYWtwb2ludHMgYXJlIHN1bXMgb2Ygc3RhciBsZXZlbHMsIHNvIGEgY29tcCB0aGF0IG1pc3NlcyB0aHJlZS1zdGFycyBoYXMgcGFpZCB0aGUgY29zdCBvZiBhIHJlcm9sbCB3aXRob3V0IHJlYWNoaW5nIHRoZSB0cmFpdC4gVGhlIFMgYmVsb25ncyB0byB0aGUgZmluaXNoZWQgYm9hcmQsIG5vdCB0byB0aGUgYXR0ZW1wdDogdHdvIHRocmVlLXN0YXJzIGlzIGEgQiBib2FyZCBhdCBiZXN0LCBhbmQgdGhlIGNvbXAgaGFzIG5vIHdheSB0byBjb252ZXJ0IGdvbGQgaW50byBzdGFycyBvbmNlIHRoZSBwb29sIGlzIHRoaW4uXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjJcIixcclxuICAgICAgICBwbGFuOiBcIkhvbGQgTGlsbGlhLCBOZWVrbyBhbmQgR3JhZ2FzOyB0YWtlIEdsb3ZlcyBvciBUZWFyIGZpcnN0LiBMZXZlbCA0IG9ubHkgaWYgaXQgYWRkcyBhIGJvZHkg4oCUIHRoZSBzdGFnZS0yIGJvYXJkIGlzIHRocmVlIEsvREEgdW5pdHMgYW5kIGEgdGFuay5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yLCB0aGVuIHN0b3AgbGV2ZWxsaW5nLiBSb2xsIGFib3ZlIDUwIGdvbGQ7IGV2ZXJ5IGNvcHkgb2YgTGlsbGlhLCBOZWVrbyBhbmQgR3JhZ2FzIGlzIGEgc3RhciBsZXZlbCB0b3dhcmQgdGhlIGJyZWFrcG9pbnQuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCJTdGF5IGF0IDYgYW5kIGtlZXAgcm9sbGluZyBhYm92ZSA1MCB1bnRpbCBhbGwgdGhyZWUgYXJlIHRocmVlLXN0YXIuIERvIG5vdCBsZXZlbCB0byAnc3RhYmlsaXNlJyDigJQgdGhlIGJvYXJkIGlzIHRoZSByZXJvbGwuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI1K1wiLFxyXG4gICAgICAgIHBsYW46IFwiOCBmb3IgQWthbGkgYW5kIEFocmkgb25jZSB0aGUgdGhyZWUtc3RhcnMgYXJlIGRvbmUsIGFuZCA5IG9ubHkgaWYgdGhlIHBvb2wgaXMgZHJ5IGFuZCB0aGUgYm9hcmQgaXMgYWxyZWFkeSB3aW5uaW5nLlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X25lZWtvXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLCBcIlRGVF9JdGVtX0JsdWVCdWZmXCIsIFwiVEZUX0l0ZW1fSGV4dGVjaEd1bmJsYWRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2dyYWdhc1wiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9OaWdodEhhcnZlc3RlclwiLCBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9saWxsaWFcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fVGhpZWZzR2xvdmVzXCJdLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGF1Z21lbnRQcmlvcml0eTogW1wiSVRFTVNcIiwgXCJFQ09OXCIsIFwiQ09NQkFUXCJdLFxyXG4gICAgcG9zaXRpb25pbmc6IFtcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZ3JhZ2FzXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhcmVuXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xlb25hXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2FrYWxpLWtkYVwiLCByb3c6IDAsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9saWxsaWFcIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbmVla29cIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYWhyaVwiLCByb3c6IDMsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV95dXVtaVwiLCByb3c6IDMsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9hbHVuZVwiLCByb3c6IDMsIGNvbDogNSB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9saWxsaWFcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9UaGllZnNHbG92ZXNcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9uZWVrb1wiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLCBcIlRGVF9JdGVtX0JsdWVCdWZmXCIsIFwiVEZUX0l0ZW1fSGV4dGVjaEd1bmJsYWRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfZ3JhZ2FzXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fTmlnaHRIYXJ2ZXN0ZXJcIiwgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbGVvbmFcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYWthbGkta2RhXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3l1dW1pXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2FocmlcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYWx1bmVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ2FyZW5cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV9saWxsaWFcIiwgXCJTRVQxOV9uZWVrb1wiLCBcIlNFVDE5X2dyYWdhc1wiLCBcIlNFVDE5X2FrYWxpLWtkYVwiLCBcIlNFVDE5X2FocmlcIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X2xlb25hXCIsIFwiU0VUMTlfeXV1bWlcIiwgXCJTRVQxOV9hbHVuZVwiLCBcIlNFVDE5X2dhcmVuXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogTmVla28gbmVlZHMgYSBjb21wbGV0ZWQgdGhyZWUtaXRlbSBzZXQgdG8ganVzdGlmeSBhIHRocmVlLXN0YXIgcmVyb2xsLlwiLFxyXG4gICAgICBcIkVjb24gc2Vjb25kLCBiZWNhdXNlIHRoZSByZXJvbGwgaXMgdGhlIHBsYW4gYW5kIGV2ZXJ5IHJvbGwgc2F2ZWQgaXMgYSBjb3B5IGVhcm5lZC5cIixcclxuICAgICAgXCJBIGNvbWJhdCBhdWdtZW50IGZvciB0aGUgZnJvbnQgcm93IGlzIHRoZSB0aGlyZCBwcmlvcml0eSDigJQgR3JhZ2FzIGlzIHRoZSB3YWxsLlwiLFxyXG4gICAgICBcIkRvIG5vdCB0YWtlIGFuIGF1Z21lbnQgdGhhdCBwYXlzIG91dCBvbiBhIHRyYWl0IGJyZWFrcG9pbnQgdGhlIHN0YXIgc3VtIGRvZXMgbm90IHJlYWNoLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIksvREEgY291bnRzIHN0YXIgbGV2ZWxzIHJhdGhlciB0aGFuIGJvZGllcywgc28gdGhyZWUgdGhyZWUtc3RhciBvbmUtY29zdHMgcmVhY2ggdGhlIGZpcnN0IGJyZWFrcG9pbnQgd2l0aG91dCBhIGZvdXItY29zdCDigJQgdGhlIGNoZWFwZXN0IHZlcnRpY2FsIGluIHRoZSBzZXQuIFRoZSAxMiBEZWNlbWJlciByZWFkIGxldHRlcnMgbm8gYm9hcmQgd2l0aCBMaWxsaWEsIE5lZWtvIGFuZCBHcmFnYXMgYXMgaXRzIGNhcnJpZXM6IE1vYmFseXRpY3MgaGFzIEsvREEgV29ybGQgVG91ciBhbmQgdGFjdGljcy50b29scyBoYXMgSy9EQSBRaXlhbmEgYW5kIEV2ZWx5bm4sIGFuZCBib3RoIGFyZSBkaWZmZXJlbnQgdW5pdCBsaXN0cy4gQSBsZXR0ZXIgZm9yIG90aGVyIHVuaXRzIGlzIG5vdCBhIGxldHRlciBmb3IgdGhpcyBib2FyZCwgc28gdGhlIGNhcmQgcHJpbnRzIG5vbmUuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBhcmsgYXQgNiBhbmQgcmVyb2xsLiBMaWxsaWEgYW5kIE5lZWtvIGFyZSB0aGUgdHdvIHRoYXQgbWF0dGVyOyBHcmFnYXMgaXMgdGhlIHRoaXJkIHN0YXIgYW5kIHRoZSBmcm9udGxpbmUuIE5lZWtvIHRha2VzIHRoZSBjYXN0ZXIgaXRlbXMgYmVjYXVzZSBzaGUgaXMgdGhlIG9ubHkgdW5pdCBvbiB0aGUgYm9hcmQgdGhhdCBjb252ZXJ0cyBnb2xkIGludG8gZGFtYWdlLCBhbmQgR3JhZ2FzIHRha2VzIE5pZ2h0IEhhcnZlc3RlciBhbmQgR2FyZ295bGUncyBzbyB0aGUgd2FsbCBzdXJ2aXZlcyBsb25nIGVub3VnaCBmb3IgaGVyIHRvIGNhc3QgdHdpY2UuIEFrYWxpLCBBaHJpIGFuZCB0aGUgcmVzdCBhcmUgYm9kaWVzIHVudGlsIHRoZSByZXJvbGwgaXMgZmluaXNoZWQuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiTGV2ZWxsaW5nIHBhc3QgNiBiZWZvcmUgdGhlIHRocmVlLXN0YXJzIGlzIHRoZSBtaXN0YWtlIHRoZSBjb21wIGNhbm5vdCBzdXJ2aXZlLiBUaGUgc2Vjb25kIGlzIHNwcmVhZGluZyBjb3BpZXMgYWNyb3NzIGFsbCB0aHJlZSB1bml0cyB3aGVuIG9uZSBvZiB0aGVtIGlzIGNvbnRlc3RlZCDigJQgZmluaXNoIHRoZSBvbmUgbm9ib2R5IGVsc2UgaG9sZHMuIFRoZSB0aGlyZCBpcyBpdGVtaXNpbmcgYSBmb3VyLWNvc3QgeW91IGZvdW5kIGF0IDggYmVmb3JlIE5lZWtvLCB3aG9zZSBzdGFyIGxldmVsIGlzIHRoZSB3aW4gY29uZGl0aW9uLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMTJcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwiaHlwZXJwb3AtcmVyb2xsXCIsXHJcbiAgICBuYW1lOiBcIkh5cGVycG9wIFJlcm9sbFwiLFxyXG4gICAgdGllcjogXCJTXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDMuNzUsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChIeXBlIFRyYWluKVwiLCB0aWVyOiBcIlNcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoSHlwZXJwb3AgS29idWtvKVwiLCB0aWVyOiBcIlNcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoVmVydGljYWwgSHlwZXJwb3ApXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiRW1ibGVtQ29tcCAoSHlwZXJwb3AgS29idWtvKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiU2xvdyByb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIkVhc3lcIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC01IHNsb3cgcm9sbCBmb3IgU2VyYXBoaW5lIGFuZCBaaWdncywgYmVoaW5kIGEgS29idWtvIHdhbGwsIHRoYXQgYnV5cyB0aHJlZS1zdGFycyBpbnN0ZWFkIG9mIGxldmVscyB3aGlsZSBpdHMgdW5sb2NrcyBjb21lIG9ubGluZS5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA1IG9uIDItNSwgdGhlbiBzbG93IHJvbGwgYWJvdmUgNTAgZ29sZCBmb3IgU2VyYXBoaW5lLCBaaWdncyBhbmQgS29idWtvLiBEbyBub3QgbGV2ZWwgdG8gNiB1bnRpbCBhdCBsZWFzdCB0d28gb2YgdGhlbSBhcmUgdGhyZWUtc3RhciBvciB0aGUgcG9vbCBpcyBkcnk7IHRoZW4gZ28gOCBmb3IgVGVlbW8sIEdhcmVuIGFuZCBTd2Fpbi4gVGhlIGJvYXJkIGlzIGZpbmlzaGVkIGF0IDgsIG5vdCA5LlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIlNlcmFwaGluZSBvciBaaWdncyBpcyB0d28tc3RhciBiZWZvcmUgMy0yOyB0aGUgY29tcCdzIGRhbWFnZSBpcyB0aGUgcGFpciwgYW5kIGEgbGV2ZWwtNSByb2xsIHdpdGggbmVpdGhlciBpcyBhIGxvc3Qgc3RhZ2UuXCIsXHJcbiAgICAgIFwiS29idWtvIGlzIHVuY29udGVzdGVkIG9yIHlvdSBhbHJlYWR5IGhvbGQgdGhyZWUgY29waWVzIOKAlCBoZSBpcyB0aGUgb25seSBIeXBlcnBvcCBmcm9udGxpbmUsIGFuZCBhIGNvbnRlc3RlZCBLb2J1a28gbWVhbnMgbm8gd2FsbC5cIixcclxuICAgICAgXCJZb3UgYWNjZXB0IHN0YXlpbmcgYXQgNSB3aGlsZSB0aGUgbG9iYnkgbGV2ZWxzOiB0aGUgYm9hcmQgd2lucyBieSBoYXZpbmcgdGhyZWUtc3RhcnMgd2hlbiBldmVyeW9uZSBlbHNlIGhhcyBsZXZlbHMuXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYXQgNSB3aXRoIHVuZGVyIDMwIGdvbGQgYW5kIG5laXRoZXIgU2VyYXBoaW5lIG5vciBaaWdncyBpcyB0d28tc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkZ1bGwgUG90ZW5jaWFsIEsvREEg4oCUIGEgbGV2ZWwtNiByZXJvbGwgdGhhdCBhbHNvIGNvdW50cyBzdGFycywgYnV0IGl0cyBvbmUtY29zdHMgYXJlIGNoZWFwZXIgdG8gZmluaXNoIHRoYW4gdHdvIHR3by1jb3N0IEh5cGVycG9wIGNhcnJpZXMuXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiSHlwZXJwb3AgaXMgYSBsZXZlbC01IHJlcm9sbCB3aXRoIHR3byB0d28tY29zdCBjYXJyaWVzLCBzbyBhIGxvYmJ5IHRoYXQgaG9sZHMgU2VyYXBoaW5lIGFuZCBaaWdncyBsZWF2ZXMgYSBib2FyZCBvZiBvbmUtc3RhcnMgYmVoaW5kIGEgS29idWtvLiBUaGVyZSBpcyBubyBsZXZlbC04IHBpdm90OiBUZWVtbyBhbmQgU3dhaW4gYXJlIHRoZSBjYXAtb3V0LCBub3QgYSBzZWNvbmQgcGxhbi5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiMlwiLFxyXG4gICAgICAgIHBsYW46IFwiVGFrZSBUZWFyIG9yIFJvZCBmaXJzdCwgaG9sZCBldmVyeSBIeXBlcnBvcCB1bml0IGFuZCBsZXZlbCB0byA0IG9uIDItMS4gVGhlIHN0YWdlLTIgYm9hcmQgaXMgS29idWtvIGluIGZyb250IG9mIFNlcmFwaGluZSBhbmQgWmlnZ3M7IGl0IGlzIG5vdCBtZWFudCB0byB3aW4sIG9ubHkgdG8gaG9sZCBoZWFsdGguXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIzXCIsXHJcbiAgICAgICAgcGxhbjogXCI1IG9uIDItNSBhbmQgc2xvdyByb2xsIGFib3ZlIDUwLiBEbyBub3QgbGV2ZWwgdG8gNiBvbiAzLTIg4oCUIHRoZSBjb21wJ3Mgd2hvbGUgZWNvbm9teSBpcyB0aGUgbGV2ZWwtNSBwb29sLiBTbGFtIFNob2ppbidzIG9uIFNlcmFwaGluZSBhcyBzb29uIGFzIHNoZSBpcyB0d28tc3Rhci5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjRcIixcclxuICAgICAgICBwbGFuOiBcIlN0YXkgYXQgNSBhbmQga2VlcCByb2xsaW5nIGZvciBTZXJhcGhpbmUsIFppZ2dzIGFuZCBLb2J1a28uIEdvIHRvIDYgb25seSB3aGVuIHR3byBvZiB0aGUgdGhyZWUgYXJlIHRocmVlLXN0YXIsIHRoZW4gdGFrZSB0aGUgZnJlZSBsZXZlbHMgYW5kIGFkZCBMdWx1IGFuZCBUcmlzdGFuYS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjUrXCIsXHJcbiAgICAgICAgcGxhbjogXCI4IGZvciBUZWVtbywgR2FyZW4gYW5kIFN3YWluLiBUZWVtbyBpcyB0aGUgSHlwZXJwb3AgY2FwLW91dCDigJQgaGlzIEh5cGUgTWFuIHRyYWl0IGJhbmtzIGV4dHJhIEh5cGUgd2hlbmV2ZXIgYSBIeXBlcnBvcCBjaGFtcGlvbiBkZWFscyBvciB0YWtlcyBkYW1hZ2Ug4oCUIGFuZCBsZXZlbCA5IGFkZHMgYm9kaWVzLCBub3QgYSBuZXcgYm9hcmQuXCIsXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfc2VyYXBoaW5lXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIiwgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV96aWdnc1wiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9HdWluc29vc1JhZ2VibGFkZVwiLCBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLCBcIlRGVF9JdGVtX0hleHRlY2hHdW5ibGFkZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9rb2J1a29cIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2tvYnVrb1wiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9nYXJlblwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zd2FpblwiLCByb3c6IDAsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zZXJhcGhpbmVcIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfemlnZ3NcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbHVsdVwiLCByb3c6IDMsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90cmlzdGFuYVwiLCByb3c6IDMsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90ZWVtb1wiLCByb3c6IDMsIGNvbDogNiB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9zZXJhcGhpbmVcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV96aWdnc1wiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0d1aW5zb29zUmFnZWJsYWRlXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fSGV4dGVjaEd1bmJsYWRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfa29idWtvXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9sdWx1XCIsIHN0YXI6IDMsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3RyaXN0YW5hXCIsIHN0YXI6IDMsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfdGVlbW9cIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ2FyZW5cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfc3dhaW5cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXHJcbiAgICAgIFwiU0VUMTlfc2VyYXBoaW5lXCIsXHJcbiAgICAgIFwiU0VUMTlfemlnZ3NcIixcclxuICAgICAgXCJTRVQxOV9rb2J1a29cIixcclxuICAgICAgXCJTRVQxOV9sdWx1XCIsXHJcbiAgICAgIFwiU0VUMTlfdHJpc3RhbmFcIixcclxuICAgIF0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X3RlZW1vXCIsIFwiU0VUMTlfZ2FyZW5cIiwgXCJTRVQxOV9zd2FpblwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IFNlcmFwaGluZSBhbmQgWmlnZ3MgYm90aCB3YW50IGEgY29tcGxldGVkIHRocmVlLWl0ZW0gc2V0LCBhbmQgdGhlIHJlcm9sbCBvbmx5IHBheXMgaWYgdGhleSBoYXZlIG9uZS5cIixcclxuICAgICAgXCJFY29uIHNlY29uZCDigJQgdGhlIGJvYXJkIGlzIGJvdWdodCBhdCBsZXZlbCA1LCBzbyBldmVyeSByb2xsIHNhdmVkIGlzIGEgY29weSBvZiBTZXJhcGhpbmUgb3IgWmlnZ3MuXCIsXHJcbiAgICAgIFwiT25lIGNvbWJhdCBhdWdtZW50IGZvciB0aGUgZnJvbnQgcm93OyBLb2J1a28gaXMgdGhlIG9ubHkgdW5pdCBzdGFuZGluZyBiZXR3ZWVuIHRoZSBjYXJyaWVzIGFuZCB0aGUgZmlnaHQuXCIsXHJcbiAgICAgIFwiRG8gbm90IHRha2UgYW4gYXVnbWVudCB0aGF0IG5lZWRzIGEgYnJlYWtwb2ludCB0aGUgbGV2ZWwtNSBib2FyZCBjYW5ub3QgcmVhY2guXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiSHlwZXJwb3AgaXMgd2hlcmUgdGhlIHNldCdzIHVubG9jayBtZWNoYW5pYyBiaXRlczogS29idWtvIGFuZCBUZWVtbyBhcmUgdW5sb2NrcyB0aGF0IHBheSB0aGUgYm9hcmQgZm9yIGhvbGRpbmcgdGhlIHRyYWl0LCB3aGljaCBpcyB3aHkgdGhpcyBpcyBhIGxldmVsLTUgcmVyb2xsIGZvciBaaWdncy4gT24gMTIgRGVjZW1iZXIgTW9iYWx5dGljcyBrZWVwcyBIeXBlIFRyYWluIGF0IFMsIGFuZCBpdCBpcyB0aGUgb25seSBsaXZlIGxpc3Qgd2l0aCBhIGxldHRlciBmb3IgdGhlIGJvYXJkOiBURlQgQWNhZGVteSBubyBsb25nZXIgbGlzdHMgSHlwZXJwb3AgYW5kIHRhY3RpY3MudG9vbHMgb3BlbnMgd2l0aCBCb2R5Z3VhcmQgSmF4LiBDb25zZW5zdXMgNC4wMCwgUywgb24gb25lIHNvdXJjZSDigJQgdGhlIGNhcmQgc2F5cyBvbmUgc291cmNlIGJlY2F1c2UgdGhlcmUgaXMgb25lLlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJQYXJrIGF0IDUgYW5kIHJvbGwuIEtvYnVrbyBob2xkcyB0aGUgZnJvbnQgd2l0aCBHYXJnb3lsZSdzLCBXYXJtb2cncyBhbmQgYSBTcGVjdHJhbCBHYXVudGxldDsgU2VyYXBoaW5lIHRha2VzIFNob2ppbidzLCBhIEpld2VsZWQgR2F1bnRsZXQgYW5kIE1vcmVsbG9ub21pY29uIGFuZCBpcyB0aGUgcHJpbWFyeSBjYXN0ZXI7IFppZ2dzIHRha2VzIHRoZSBhdHRhY2stc3BlZWQgbGluZSBhbmQgaXMgdGhlIHNlY29uZCBkYW1hZ2Ugc291cmNlLiBMdWx1IGFuZCBUcmlzdGFuYSBhcmUgYm9kaWVzIHRoYXQgZmluaXNoIHRoZSB0cmFpdCwgYW5kIFRlZW1vIGF0IDggaXMgdGhlIHVuaXQgdGhlIHdob2xlIHJlcm9sbCBpcyBwYXlpbmcgZm9yLlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIkxldmVsbGluZyB0byA2IG9uIDMtMiBpcyB0aGUgbWlzdGFrZSB0aGF0IGVuZHMgdGhlIGdhbWU6IHRoZSBwb29sIGF0IDUgaXMgdGhlIGNvbXAuIFRoZSBzZWNvbmQgaXMgaXRlbWlzaW5nIFppZ2dzIGJlZm9yZSBTZXJhcGhpbmUsIHdob3NlIHRocmVlLXN0YXIgY29tZXMgZmlyc3QgYW5kIHdob3NlIGNhc3QgaXMgd2hhdCB0aGUgYm9hcmQgaXMgYnVpbHQgYXJvdW5kLiBUaGUgdGhpcmQgaXMgY2hhc2luZyBUZWVtbyBhdCA4IHdoaWxlIFNlcmFwaGluZSBpcyBzdGlsbCB0d28tc3RhciDigJQgdGhlIGZpdmUtY29zdCBpcyB0aGUgY2FwLW91dCwgbm90IGEgc3Vic3RpdHV0ZSBmb3IgdGhlIHJlcm9sbC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcInByb2RpZ3ktbWFsemFoYXJcIixcclxuICAgIG5hbWU6IFwiUHJvZGlneSBNYWx6YWhhclwiLFxyXG4gICAgdGllcjogXCJBXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDIuNzUsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChNYWx6YXJ0KVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoUHJvZGlneSBNYWx6YWhhcilcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKE1hbHphaGFyIFJlcm9sbClcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKEFsdW5lKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiU2xvdyByb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGxldmVsLTcgc2xvdyByb2xsIGZvciB0aHJlZS1jb3N0IE1hbHphaGFyLCB3aXRoIGEgdHdvLXBpZWNlIEp1Z2dlcm5hdXQgZnJvbnQgYW5kIHRoZSA3LWNvc3QgQmFyb24gTmFzaG9yIGFzIHRoZSBzZWNvbmQgZGFtYWdlIHNvdXJjZS5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgNyBvbiA0LTEgYW5kIHNsb3cgcm9sbCBhYm92ZSA1MCBmb3IgTWFsemFoYXIsIEVra28gYW5kIEJyYXVtLiBEbyBub3QgZ28gOCB1bnRpbCBNYWx6YWhhciBpcyB0aHJlZS1zdGFyIG9yIHRoZSBwb29sIGlzIGdvbmU7IHRoZSBsZXZlbCBhZnRlciB0aGF0IGlzIDksIG5vdCA4LCBiZWNhdXNlIEJhcm9uIE5hc2hvciB0YWtlcyB0d28gdGVhbSBzbG90cy4gQmFyb24gY29tZXMgZnJvbSB0aGUgQ29tcG9zZXIgdW5sb2NrLCBub3QgdGhlIHNob3AuXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiWW91IGhvbGQgdHdvIE1hbHphaGFyIGJlZm9yZSA0LTE7IGhlIGlzIHRoZSBvbmx5IHVuaXQgb24gdGhlIGJvYXJkIHRoYXQgdHVybnMgZ29sZCBpbnRvIGRhbWFnZSwgYW5kIGEgbGV2ZWwtNyByb2xsIHdpdGhvdXQgaGltIGlzIGEgSnVnZ2VybmF1dCBib2FyZCB3aXRoIG5vIGNhcnJ5LlwiLFxyXG4gICAgICBcIlRoZSBDb21wb3NlciB1bmxvY2sgaXMgcmVhY2hhYmxlIOKAlCBjb2xsZWN0IGFsbCBmaXZlIE15c3RpY2FsIEluc3RydW1lbnRzIGFuZCBkZWFsIHRoZSByZXF1aXJlZCBkYW1hZ2Ugd2l0aCB5b3VyIHN0cm9uZ2VzdCBNYWx6YWhhciwgd2hpY2ggaXMgd2hhdCB1bmxvY2tzIHRoZSA3LWNvc3QgQmFyb24gTmFzaG9yLiBIZSBpcyB0aGUgYm9hcmQncyBzZWNvbmQgdGhyZWF0LCBub3QgYSBzaG9wIHVuaXQsIGFuZCBoZSB0YWtlcyB0d28gdGVhbSBzbG90cy5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCBjb250ZXN0aW5nIGEgc2Vjb25kIFByb2RpZ3kgcGxheWVyIGZvciBFa2tvIGFuZCBOZWVrbywgYm90aCBvZiB3aGljaCB0aGUgYm9hcmQgd2FudHMgdXBncmFkZWQuXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYXQgNyB3aXRoIHVuZGVyIDMwIGdvbGQsIE1hbHphaGFyIGlzIG9uZS1zdGFyIGFuZCB0d28gb3RoZXIgcGxheWVycyBob2xkIGNvcGllcy5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkNsYXNzaWMgSmhpbiDigJQgYSBsZXZlbC04IGJvYXJkIHdpdGggdHdvIHJhbmdlZCBjYXJyaWVzLCB3aGljaCBkb2VzIG5vdCBuZWVkIGEgdGhyZWUtY29zdCB0aHJlZS1zdGFyIHRvIGZ1bmN0aW9uLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIldpdGhvdXQgQmFyb24gTmFzaG9yIHRoZSBib2FyZCBpcyBhIHNpbmdsZS1jYXJyeSBzaGVsbDogTWFsemFoYXIncyBkYW1hZ2UgaXMgcmVhbCwgYnV0IGEgSnVnZ2VybmF1dCBmcm9udCB3aXRoIG9uZSBjYXN0ZXIgYmVoaW5kIGl0IGxvc2VzIHRvIGFueXRoaW5nIHRoYXQgcmVhY2hlcyB0aGUgYmFjayBsaW5lLiBUaGUgNy1jb3N0IGlzIHRoZSBkaWZmZXJlbmNlIGJldHdlZW4gYSB0b3AtNCBhbmQgYSB3aW4sIGFuZCBpdHMgdW5sb2NrIGlzIGEgY29tbWl0bWVudCBtYWRlIG92ZXIgdGhlIHdob2xlIGdhbWUuXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjJcIixcclxuICAgICAgICBwbGFuOiBcIlRha2UgUm9kIG9yIFRlYXIsIGhvbGQgTWFsemFoYXIgYW5kIE5lZWtvLCBsZXZlbCBvbiBjdXJ2ZS4gVGhlIHN0YWdlLTIgYm9hcmQgaXMgQnJhdW0gYW5kIE5lZWtvIGluIGZyb250IG9mIHdoYXRldmVyIGNhc3RlciB5b3UgaGF2ZS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yIGFuZCBkbyBub3Qgcm9sbC4gU2xhbSBTaG9qaW4ncyBvbiBBbHVuZSBpZiB5b3UgYWxyZWFkeSBoYXZlIGhlcjsgb3RoZXJ3aXNlIGhvbGQgY29tcG9uZW50cyBmb3IgTWFsemFoYXIgcmF0aGVyIHRoYW4gc3BlbmRpbmcgdGhlbSBvbiBhIHVuaXQgeW91IHdpbGwgc2VsbC5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjRcIixcclxuICAgICAgICBwbGFuOiBcIjcgb24gNC0xIHdpdGggNTArIGdvbGQsIHJvbGwgZm9yIE1hbHphaGFyLCBFa2tvIGFuZCBCcmF1bS4gU3RvcCB3aGVuIE1hbHphaGFyIGlzIHR3by1zdGFyIGFuZCB0aGUgZnJvbnQgcm93IGlzIHVwZ3JhZGVkLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNStcIixcclxuICAgICAgICBwbGFuOiBcIlN0YXkgYXQgNyBhbmQgZmluaXNoIHRoZSB0aHJlZS1zdGFycywgdGhlbiA5IGZvciBCYXJvbiBOYXNob3IgYW5kIERyLiBNdW5kbyDigJQgQmFyb24gb2NjdXBpZXMgdHdvIHRlYW0gc2xvdHMsIHNvIHRoZSBjb21wbGV0ZSBib2FyZCBuZWVkcyBsZXZlbCA5LiBUaGUgYm9hcmQncyBzZWNvbmQgZGFtYWdlIHNvdXJjZSBpcyB0aGUgNy1jb3N0OyBldmVyeXRoaW5nIGFmdGVyIGl0IGlzIGEgYm9keS5cIixcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9tYWx6YWhhclwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIiwgXCJURlRfSXRlbV9SYWJhZG9uc0RlYXRoY2FwXCIsIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9iYXJvbi1uYXNob3JcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fSW5maW5pdHlFZGdlXCIsIFwiVEZUX0l0ZW1fQmxvb2R0aGlyc3RlclwiLCBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2FsdW5lXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIiwgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZWtrb1wiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9TcGVjdHJhbEdhdW50bGV0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGF1Z21lbnRQcmlvcml0eTogW1wiSVRFTVNcIiwgXCJDT01CQVRcIiwgXCJFQ09OXCJdLFxyXG4gICAgcG9zaXRpb25pbmc6IFtcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZWtrb1wiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9icmF1bVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9iYXJvbi1uYXNob3JcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbmVla29cIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZHItbXVuZG9cIiwgcm93OiAxLCBjb2w6IDQgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWFsemFoYXJcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYWx1bmVcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbHV4XCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21hbHphaGFyXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fUmFiYWRvbnNEZWF0aGNhcFwiLCBcIlRGVF9JdGVtX1Bvd2VyR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9la2tvXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2FsdW5lXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLCBcIlRGVF9JdGVtX0FyY2hhbmdlbHNTdGFmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2Jhcm9uLW5hc2hvclwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9icmF1bVwiLCBzdGFyOiAzLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9uZWVrb1wiLCBzdGFyOiAzLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9sdXhcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZHItbXVuZG9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXHJcbiAgICAgIFwiU0VUMTlfbWFsemFoYXJcIixcclxuICAgICAgXCJTRVQxOV9la2tvXCIsXHJcbiAgICAgIFwiU0VUMTlfYWx1bmVcIixcclxuICAgICAgXCJTRVQxOV9iYXJvbi1uYXNob3JcIixcclxuICAgICAgXCJTRVQxOV9icmF1bVwiLFxyXG4gICAgXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfZHItbXVuZG9cIiwgXCJTRVQxOV9sdXhcIiwgXCJTRVQxOV9uZWVrb1wiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IE1hbHphaGFyIG5lZWRzIHRocmVlIGNvbXBsZXRlZCBpdGVtcyBiZWZvcmUgdGhlIHJvbGwgaXMgd29ydGggaXQsIGFuZCBFa2tvIG5lZWRzIGEgcmVhbCB0YW5rIGxpbmUuXCIsXHJcbiAgICAgIFwiQ29tYmF0IHNlY29uZCDigJQgdGhlIEp1Z2dlcm5hdXQgZnJvbnQgY29udmVydHMgc3RhdHMgaW50byB0aW1lLCB3aGljaCBpcyBhbGwgYSBzaW5nbGUtY2FycnkgYm9hcmQgbmVlZHMuXCIsXHJcbiAgICAgIFwiRWNvbiB0aGlyZCwgYW5kIG9ubHkgZnJvbSAyLTE7IHRoZSBnb2xkIHRoYXQgbWF0dGVycyBpcyBzcGVudCBhdCA3LlwiLFxyXG4gICAgICBcIlNraXAgYXVnbWVudHMgdGhhdCBwYXkgb3V0IG9uIGEgdHJhaXQgYnJlYWtwb2ludCB0aGUgYm9hcmQgZG9lcyBub3QgcmVhY2guXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiUHJvZGlneSBpcyB0aGUgc2V0J3MgbWFuYSBlbmdpbmUsIGFuZCBNYWx6YWhhciBpcyBpdHMgdGhyZWUtY29zdCBlbmdpbmU6IGZpdmUgUHJvZGlnaWVzIGdpdmUgdGhlIHRlYW0gTWFuYSBSZWdlbiBhbmQgaGVhbCB0aGUgbG93ZXN0LUhlYWx0aCBhbGx5IGZvciBhIHNoYXJlIG9mIFByb2RpZ3kgYWJpbGl0eSBkYW1hZ2UuIE9uIDEyIERlY2VtYmVyIFRGVCBBY2FkZW15IGhhcyBNYWx6YWhhciBQcm9kaWd5IGF0IEIsIGFuZCBubyBvdGhlciBsaXZlIGxpc3QgbGV0dGVycyB0aGlzIGJvYXJkLiBDb25zZW5zdXMgMi4wMCwgQi4gSXQgaXMgYWxzbyB0aGUgb25seSBib2FyZCBoZXJlIHRoYXQgY2FycmllcyBhIDctY29zdCB1bmxvY2s6IEJhcm9uIE5hc2hvciB0YWtlcyB0d28gdGVhbSBzbG90cywgc28gdGhlIGZpbmlzaGVkIGJvYXJkIGlzIGEgbGV2ZWwtOSBib2FyZC5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiUm9sbCBhdCA3IGZvciBNYWx6YWhhciBhbmQgRWtrbywgYW5kIHRyZWF0IEJyYXVtIGFzIHRoZSB0aGlyZCBzdGFyIHRoYXQgbWFrZXMgdGhlIGZyb250IGxlZ2FsLiBNYWx6YWhhciB0YWtlcyBhIEpld2VsZWQgR2F1bnRsZXQsIFJhYmFkb24ncyBhbmQgYSBHdWFyZGJyZWFrZXIgYW5kIGlzIHRoZSBvbmx5IHVuaXQgdGhhdCBoYXMgdG8gYmUgaXRlbWlzZWQ7IEFsdW5lIGhvbGRzIFNob2ppbidzIGFuZCB0aGUgc2Vjb25kIFByb2RpZ3kgaXRlbSBsaW5lOyBFa2tvIHRha2VzIHRoZSB0YW5rIGl0ZW1zIGJlY2F1c2UgaGUgYW5kIEJyYXVtIGFyZSB0aGUgYm9hcmQncyB0d28gSnVnZ2VybmF1dHMsIGFuZCB0aGF0IHBhaXIgaXMgd2hhdCBnaXZlcyB0aGUgZnJvbnQgaXRzIER1cmFiaWxpdHkuIE5lZWtvIGFuZCBMdXggYXJlIFByb2RpZ3kgYm9kaWVzLCBhbmQgQmFyb24gTmFzaG9yIGlzIHRoZSBzZWNvbmQgdGhyZWF0IG9uY2UgdGhlIENvbXBvc2VyIHVubG9jayBjb21wbGV0ZXMuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiUm9sbGluZyBhdCA2IGZvciBNYWx6YWhhciBpcyB0aGUgZmlyc3QgbWlzdGFrZSDigJQgdGhlIHBvb2wgYXQgNyBpcyB3aGVyZSBhIHRocmVlLWNvc3QgaXMgZm91bmQuIFRoZSBzZWNvbmQgaXMgaXRlbWlzaW5nIEFsdW5lIGJlZm9yZSBNYWx6YWhhciwgd2hvIGlzIHRoZSBjYXJyeSB0aGUgY29tcCBpcyBuYW1lZCBmb3IuIFRoZSB0aGlyZCBpcyB0cmVhdGluZyBCYXJvbiBOYXNob3IgYXMgb3B0aW9uYWw6IHdpdGhvdXQgdGhlIDctY29zdCB0aGUgYm9hcmQgaGFzIG9uZSBkYW1hZ2Ugc291cmNlLCBhbmQgYSBzaW5nbGUgZGl2ZSBlbmRzIHRoZSBmaWdodC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImZ1bGwtaW9uaWMtc3BhcmtcIixcclxuICAgIG5hbWU6IFwiRnVsbCBJb25pYyBTcGFya1wiLFxyXG4gICAgdGllcjogXCJCXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDIuMzMsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKElvbmljIFNwYXJrIEppbngpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoSW9uaWMgSWNvbnMpXCIsIHRpZXI6IFwiQlwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChWZXJ0aWNhbCBJb25pYyBTcGFyaylcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOFwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJNZWRpdW1cIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiU2V2ZW4gSW9uaWMgU3BhcmsgYm9kaWVzIHdpdGggSmlueCBiZWhpbmQgdGhlbSwgdXNpbmcgdGhlIHRyYWl0J3MgcGVybWFuZW50IGNvbnN1bWFibGUgdXBncmFkZSDigJQgdGhlIGxvbmdlciB0aGUgc2V2ZW4tcGllY2Ugc3RheXMgb24gdGhlIGJvYXJkLCB0aGUgbW9yZSBpdCBpcyB3b3J0aC5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA1IG9uIDItNSwgNiBvbiAzLTIsIDggb24gNC0yIHdpdGggZ29sZCB0byByb2xsLiBUaGUgdHJhaXQgaXMgZmllbGRlZCBhbmQgZmluaXNoZWQgYXQgODsgbGV2ZWwgOSBhZGRzIEd3ZW4gYW5kIGEgc2Vjb25kIEZyb250bWFuLCBub3QgYSBuZXcgYm9hcmQuXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiSW9uaWMgU3BhcmsgaGFzIGF0IGxlYXN0IHRocmVlIHVuaXRzIGluIHlvdXIgb3BlbmVyIOKAlCB0aGUgdHJhaXQgaXMgdGhlIHN0YXQgZW5naW5lIGFuZCB0aGVyZSBpcyBubyBzdWJzdGl0dXRlIGZvciBpdC5cIixcclxuICAgICAgXCJKaW54IGhhcyBhIEJvdyBvciBTd29yZCBiZWZvcmUgNC0yOyBzaGUgaXMgdGhlIG9ubHkgdW5pdCBvbiB0aGUgYm9hcmQgYnVpbHQgdG8gY29udmVydCBpdGVtcyBpbnRvIGRhbWFnZS5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCBjb21wZXRpbmcgd2l0aCBhIHNlY29uZCBJb25pYyBTcGFyayBwbGF5ZXIgZm9yIEVsaXNlIGFuZCBBbm5pZSwgYm90aCBvZiB3aGljaCB0aGUgYm9hcmQgd2FudHMgdXBncmFkZWQuXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYXQgNiB3aXRoIGZld2VyIHRoYW4gZm91ciBJb25pYyBTcGFyayB1bml0cyBhbmQgSmlueCBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkNsYXNzaWMgSmhpbiDigJQgYSBsZXZlbC04IGJvYXJkIHdpdGggYSBzaW5nbGUgcmFuZ2VkIGNhcnJ5IHRoYXQgZG9lcyBub3QgbmVlZCBhIHZlcnRpY2FsIHRvIGZ1bmN0aW9uLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlNldmVuIElvbmljIFNwYXJrIGlzIHRoZSBwb2ludCBvZiB0aGUgY29tcCwgbm90IGEgYm9udXM6IGF0IHNpeCBib2RpZXMgdGhlIHRyYWl0IGlzIGEgc3RhdCBsaW5lLCBhbmQgdGhlIGJvYXJkIGhhcyBubyBzZWNvbmQgdGhyZWF0IGJlaGluZCBKaW54LiBJZiB0aGUgc2V2ZW50aCB1bml0IGlzIG5vdCByZWFjaGFibGUgYXQgOCwgdGhpcyBpcyBub3QgYW4gQS10aWVyIGJvYXJkLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIyXCIsXHJcbiAgICAgICAgcGxhbjogXCJIb2xkIGV2ZXJ5IElvbmljIFNwYXJrIHVuaXQsIGxldmVsIG9uIGN1cnZlLCB0YWtlIEJvdyBvciBTd29yZCBmaXJzdC4gTGV2ZWwgNCBvbmx5IGlmIGl0IGFkZHMgYSBib2R5OyB0aGUgc3RhZ2UtMiBib2FyZCBpcyB0aHJlZSBJb25pYyBTcGFyayB1bml0cyBhbmQgbm90aGluZyBlbHNlLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiM1wiLFxyXG4gICAgICAgIHBsYW46IFwiNiBvbiAzLTIgYW5kIGRvIG5vdCByb2xsLiBTbGFtIEdhcmdveWxlJ3Mgb24gRWxpc2Ug4oCUIHNoZSBpcyB0aGUgZnJvbnRsaW5lIHRoZSB3aG9sZSB0cmFpdCBzdGFuZHMgYmVoaW5kIOKAlCBhbmQgbGV0IFl1bmFyYSBob2xkIEppbngncyBpdGVtcyB1bnRpbCBKaW54IGFycml2ZXMuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCI4IG9uIDQtMiwgcm9sbCBmb3IgSmlueCBhbmQgZm9yIHRoZSBmaWZ0aCwgc2l4dGggYW5kIHNldmVudGggSW9uaWMgU3BhcmsgdW5pdHMuIFN0b3Agd2hlbiB0aGUgc2V2ZW4tcGllY2UgaXMgZmllbGRlZCBhbmQgdGhlIGZyb250bGluZSBpcyB1cGdyYWRlZC5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjUrXCIsXHJcbiAgICAgICAgcGxhbjogXCJMZXZlbCA5IG9ubHkgZm9yIEd3ZW4sIHdobyBpcyB1bmxvY2tlZCBieSBjaGVlcmluZyBhcyBhbiBJb25pYyBTcGFyayBmYW4sIGFuZCBmb3IgdGhlIHNlY29uZCBGcm9udG1hbi4gVGhlIHRyYWl0J3MgdXBncmFkZSBpcyBhbHJlYWR5IHBlcm1hbmVudDsgdGhlcmUgaXMgbm8gcmVhc29uIHRvIGhvbGQgZ29sZCBhdCA4LlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2ppbnhcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX1Bvd2VyR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfc2h5dmFuYVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9TcGVjdHJhbEdhdW50bGV0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2F1cm9yYVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLCBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiQ09NQkFUXCIsIFwiRUNPTlwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2VsaXNlXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3RhcmljXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3NoeXZhbmFcIiwgcm93OiAwLCBjb2w6IDMgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfemFjXCIsIHJvdzogMCwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2d3ZW5cIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfamlueFwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9ncmF2ZXNcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYXVyb3JhXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X21pc3MtZm9ydHVuZVwiLCByb3c6IDMsIGNvbDogNSB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9zaHl2YW5hXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2ppbnhcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fSW5maW5pdHlFZGdlXCIsIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2F1cm9yYVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2VsaXNlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3RhcmljXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3phY1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9nd2VuXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2dyYXZlc1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9taXNzLWZvcnR1bmVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV9zaHl2YW5hXCIsIFwiU0VUMTlfamlueFwiLCBcIlNFVDE5X2F1cm9yYVwiLCBcIlNFVDE5X2VsaXNlXCIsIFwiU0VUMTlfdGFyaWNcIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcclxuICAgICAgXCJTRVQxOV96YWNcIixcclxuICAgICAgXCJTRVQxOV9nd2VuXCIsXHJcbiAgICAgIFwiU0VUMTlfZ3JhdmVzXCIsXHJcbiAgICAgIFwiU0VUMTlfbWlzcy1mb3J0dW5lXCIsXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtIGF1Z21lbnRzIGZpcnN0OiBKaW54IG5lZWRzIGEgcmVhbCB0aHJlZS1pdGVtIHNldCwgYW5kIHRoZSBmcm9udGxpbmUgd2FudHMgYSBzZWNvbmQgY29tcGxldGVkIHRhbmsgaXRlbS5cIixcclxuICAgICAgXCJPbmUgY29tYmF0IGF1Z21lbnQgaXMgZW5vdWdoIOKAlCB0aGUgdHJhaXQgYWxyZWFkeSBzdXBwbGllcyBzdGF0cywgYW5kIGEgc2Vjb25kIGRhbWFnZSBhdWdtZW50IGRvZXMgbm90aGluZyBmb3IgYSBib2FyZCB3aG9zZSBkYW1hZ2UgaXMgb25lIHVuaXQuXCIsXHJcbiAgICAgIFwiRWNvbiBvbmx5IGlmIGl0IGFycml2ZXMgYXQgMi0xLCBiZWNhdXNlIGV2ZXJ5dGhpbmcgdGhhdCBtYXR0ZXJzIGlzIGJvdWdodCBhdCA4LlwiLFxyXG4gICAgICBcIkRvIG5vdCB0YWtlIGFuIGF1Z21lbnQgdGhhdCByZXF1aXJlcyBhIHRyYWl0IGJyZWFrcG9pbnQgdGhpcyBib2FyZCBkb2VzIG5vdCByZWFjaC5cIixcclxuICAgIF0sXHJcbiAgICBub3Rlczoge1xyXG4gICAgICB3aHlOb3c6XHJcbiAgICAgICAgXCJUaGUgdHJhaXQgaXMgdGhlIHJlYXNvbjogYXQgc2V2ZW4gSW9uaWMgU3BhcmsgdW5pdHMgdGhlIGJvYXJkIHJlY2VpdmVzIGEgY29uc3VtYWJsZSB1cGdyYWRlIHRoYXQgaXMgcGVybWFuZW50LCBzbyBhIGJvYXJkIHRoYXQgaG9sZHMgdGhlIHNldmVuLXBpZWNlIGVhcmx5IGtlZXBzIHRoZSB2YWx1ZSBhZnRlciBpdCBmbGV4ZXMgYSB1bml0IG91dC4gT24gMTIgRGVjZW1iZXIgVEZUIEFjYWRlbXkgaGFzIElvbmljIFNwYXJrIGF0IEMgYW5kIG5vIG90aGVyIGxpdmUgbGlzdCBsZXR0ZXJzIGl0LiBDb25zZW5zdXMgMS4wMCwgQyDigJQgdGhlIGJvYXJkIGRpZCBub3QgbG9zZSBpdHMgbnVtYmVycywgdGhlIGxvYmJpZXMgYXJvdW5kIGl0IGZpbGxlZCB3aXRoIHN0cm9uZ2VyIG9uZXMuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBsYXkgaXQgYXMgYSBzdHJhaWdodCBmYXN0IDggdGhhdCBpcyBmaW5pc2hlZCB0aGUgbW9tZW50IHRoZSBzZXZlbi1waWVjZSBpcyBmaWVsZGVkLiBFbGlzZSBob2xkcyBHYXJnb3lsZSdzIGFuZCBpcyB0aGUgd2FsbDsgSmlueCB0YWtlcyB0aGUgYXR0YWNrIGl0ZW1zIGFuZCBpcyB0aGUgb25seSB1bml0IHRoYXQgaGFzIHRvIGJlIGl0ZW1pc2VkOyBZdW5hcmEgY2FycmllcyBKaW54J3MgaXRlbXMgdW50aWwgc2hlIGFycml2ZXMgYW5kIHN0YXlzIGFzIGEgYm9keSBhZnRlcndhcmRzLiBBdXJvcmEgc2l0cyBpbiB0aGUgc2Vjb25kIHJvdyBmb3IgcmFuZ2UsIGFuZCB0aGUgbWVsZWUgY2FycmllcyDigJQgR3dlbiwgR3JhdmVzIOKAlCBnbyB0byB0aGUgZWRnZXMgc28gdGhleSBhcmUgbm90IHRoZSBmaXJzdCB0aGluZyBhIGRpdmUgZmluZHMuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiVGhlIGZpcnN0IG1pc3Rha2UgaXMgcGxheWluZyBzaXggSW9uaWMgU3BhcmsgYW5kIHRyZWF0aW5nIHRoZSBzZXZlbnRoIGFzIGEgbHV4dXJ5OiB0aGUgdHJhaXQncyBwZXJtYW5lbnQgdXBncmFkZSBpcyB0aGUgY29tcC4gVGhlIHNlY29uZCBpcyByb2xsaW5nIHBhc3QgOCBmb3IgYSB0aHJlZS1zdGFyIG9uIGEgb25lLWNvc3Qgd2hlbiB0aGUgYm9hcmQncyBkYW1hZ2UgaXMgYSB0d28tY29zdCByYW5nZWQgY2FycnkgeW91IGhhdmUgbm90IGl0ZW1pc2VkLiBUaGUgdGhpcmQgaXMgbGV2ZWxsaW5nIHRvIDkgYmVmb3JlIEppbnggYW5kIHRoZSBmcm9udGxpbmUgYXJlIHVwZ3JhZGVkLCB3aGljaCB0cmFkZXMgdGhlIGJvYXJkIHlvdSBoYXZlIGZvciBhIEd3ZW4geW91IG1heSBub3QgZmluZC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImd1LWZlbmctZmFzdC05XCIsXHJcbiAgICBuYW1lOiBcIkd1IEZlbmcgRmFzdCA5XCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMi42NyxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcIk1vYmFseXRpY3MgKEd1IEZlbmcgR3Jvb3ZlKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoR3UgRmVuZyBYYXlhaClcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJURlQgQWNhZGVteSAoR3UgRmVuZywgc2l0dWF0aW9uYWwpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgIF0sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJGYXN0IDlcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiSGFyZFwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJHdSBGZW5nIHNjYWxlcyBvZmYgeW91ciBwbGF5ZXIgbGV2ZWwsIHNvIHRoZSBjb21wIGlzIGEgbGV2ZWwgcmFjZTogc3Vydml2ZSBvbiBhIEZyb250bWFuIGFuZCBIaXRtYWtlciBib2FyZCwgdGhlbiBjYXNoIHRoZSB0cmFpdCBpbiB3aXRoIHRocmVlIHVubG9ja2VkIGZpdmUtY29zdHMuXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCBvbiBjdXJ2ZSB0byA4IHdpdGhvdXQgcm9sbGluZywgdGFrZSB0aGUgbGV2ZWwtY2FwIHNjcm9sbCBhdCB0aGUgR3UgRmVuZyBmb3VyLXBpZWNlLCB0aGVuIDkgZm9yIHRoZSB1bmxvY2tlZCBmaXZlLWNvc3RzIGFuZCAxMCBpZiB0aGUgZWNvbm9teSBhbGxvd3MuIFRoZSBib2FyZCBpcyBhIGhvbGRpbmcgcGF0dGVybiB1bnRpbCB0aGVuLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIllvdSBhcmUgaGVhbHRoeSBlbm91Z2ggYXQgNC0yIHRvIHJlYWNoIDggd2l0aG91dCByb2xsaW5nIOKAlCB0aGUgY29tcCBoYXMgbm8gbWlkLWdhbWUgc3Bpa2UgdG8gc3RhYmlsaXNlIHdpdGguXCIsXHJcbiAgICAgIFwiWW91IGNhbiBmaWVsZCBGcm9udG1hbiBhbmQgSGl0bWFrZXIgYm9kaWVzIGZyb20gdGhlIGNoZWFwIHBvb2wgc28gdGhlIGxldmVsIDggYm9hcmQgaXMgbm90IGVtcHR5LlwiLFxyXG4gICAgICBcIllvdSBhY2NlcHQgYSBoYXJkIGNvbXA6IHRocmVlIG9mIHRoZSBmaW5hbCB1bml0cyBhcmUgdW5sb2NrZWQgZml2ZS1jb3N0cywgYW5kIG1pc3NpbmcgdGhlbSBsZWF2ZXMgYSBsZXZlbC05IGJvYXJkIHdpdGggbm8gY2FycnkuXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYmVsb3cgNDAgaGVhbHRoIGF0IDQtMiBhbmQgc3RpbGwgaGF2ZSBub3Qgc2VlbiBhIEd1IEZlbmcgdW5pdC5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkNsYXNzaWMgSmhpbiDigJQgYSBsZXZlbC04IGJvYXJkIHRoYXQgc3Bpa2VzIGltbWVkaWF0ZWx5IGluc3RlYWQgb2YgYXNraW5nIHlvdSB0byBzdXJ2aXZlIHRvIDkuXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiR3UgRmVuZydzIHdob2xlIHBheW9mZiBpcyB0aGUgbGV2ZWwsIHNvIGEgZ2FtZSB3aGVyZSB5b3UgY2Fubm90IHJlYWNoIDkgaXMgYSBnYW1lIHdoZXJlIHRoZSBjb21wIGhhcyBubyB3aW4gY29uZGl0aW9uLiBUaGUgZm91ci1waWVjZSBhbHNvIGFza3MgeW91IHRvIGNob29zZSBiZXR3ZWVuIHR3byBzY3JvbGxzLCBhbmQgdGhlIGxldmVsLWNhcCBzY3JvbGwgaXMgb25seSBjb3JyZWN0IGlmIHRoZSBlY29ub215IHN1cHBvcnRzIHRoZSBleHRyYSBsZXZlbHMuXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjJcIixcclxuICAgICAgICBwbGFuOiBcIkxldmVsIG9uIGN1cnZlIGFuZCBob2xkIEZyb250bWFuIGFuZCBIaXRtYWtlciB1bml0cy4gVGFrZSBUZWFyIG9yIFN3b3JkOyB0aGUgZWFybHkgYm9hcmQgaXMgSWxsYW9pIGFuZCBSZW5la3RvbiBpbiBmcm9udCBvZiBMdWNpYW4gYW5kIEV6cmVhbC5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yLCBzdGlsbCBubyByb2xsLiBTbGFtIFNob2ppbidzIG9uIEx1Y2lhbiDigJQgaGUgaXMgdGhlIHVuaXQgdGhhdCBrZWVwcyB5b3UgYWxpdmUgdW50aWwgdGhlIEd1IEZlbmcgdW5pdHMgYXJyaXZlLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNFwiLFxyXG4gICAgICAgIHBsYW46IFwiOCBvbiA0LTIgYW5kIHJvbGwgb25seSB0byBzdGFiaWxpc2U6IFp5cmEsIFd1a29uZyBhbmQgdGhlIEhpdG1ha2VyIGZvdXItcGllY2UuIERvIG5vdCBjaGFzZSB1cGdyYWRlcyB5b3Ugd2lsbCBzZWxsIGF0IDkuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI1K1wiLFxyXG4gICAgICAgIHBsYW46IFwiOSBmb3IgSmFubmEsIExlZSBTaW4gYW5kIHRoZSBHdSBGZW5nIGZvdXItcGllY2UsIHRoZW4gMTAgZm9yIHRoZSBsZXZlbC1jYXAgc2Nyb2xsIGlmIHRoZSBnb2xkIGlzIHRoZXJlLiBUaGlzIGlzIHRoZSBzdGFnZSB0aGUgY29tcCBpcyBidWlsdCBmb3IuXCIsXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbGVlLXNpblwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsIFwiVEZUX0l0ZW1fVGl0YW5zUmVzb2x2ZVwiLCBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2phbm5hXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9BZGFwdGl2ZUhlbG1cIiwgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfd3Vrb25nXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLCBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJFQ09OXCIsIFwiQ09NQkFUXCIsIFwiSVRFTVNcIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV93dWtvbmdcIiwgcm93OiAwLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZHItbXVuZG9cIiwgcm93OiAwLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xlb25hXCIsIHJvdzogMCwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xlZS1zaW5cIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfamFubmFcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYWx1bmVcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWlzcy1mb3J0dW5lXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3hheWFoXCIsIHJvdzogMywgY29sOiA1IH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2xlZS1zaW5cIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIiwgXCJURlRfSXRlbV9UaXRhbnNSZXNvbHZlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfamFubmFcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fQWRhcHRpdmVIZWxtXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfd3Vrb25nXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fUmVkZW1wdGlvblwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9taXNzLWZvcnR1bmVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZHItbXVuZG9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2FsdW5lXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3hheWFoXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfbGVlLXNpblwiLCBcIlNFVDE5X2phbm5hXCIsIFwiU0VUMTlfd3Vrb25nXCIsIFwiU0VUMTlfeGF5YWhcIiwgXCJTRVQxOV9kci1tdW5kb1wiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfbGVvbmFcIiwgXCJTRVQxOV9rc2FudGVcIiwgXCJTRVQxOV9hbHVuZVwiLCBcIlNFVDE5X21pc3MtZm9ydHVuZVwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiRWNvbiBmaXJzdCwgdW5hcG9sb2dldGljYWxseSDigJQgdGhlIGNvbXAgaXMgYSBsZXZlbCByYWNlIGFuZCBldmVyeSBnb2xkIGF1Z21lbnQgaXMgYSBsZXZlbC5cIixcclxuICAgICAgXCJDb21iYXQgc2Vjb25kLCBiZWNhdXNlIHRoZSBsZXZlbCA4IGJvYXJkIGhhcyB0byBzdXJ2aXZlIGxvbmcgZW5vdWdoIHRvIHJlYWNoIDkgd2l0aCBoZWFsdGguXCIsXHJcbiAgICAgIFwiSXRlbXMgbGFzdDogdHdvIGNvbXBsZXRlZCBpdGVtcyBvbiBMZWUgU2luIGFuZCBvbmUgcmVhbCBpdGVtIG9uIEphbm5hIGlzIGVub3VnaCB1bnRpbCB0aGUgZml2ZS1jb3N0cyBhcnJpdmUuXCIsXHJcbiAgICAgIFwiRG8gbm90IHRha2UgYW4gYXVnbWVudCB0aGF0IHBheXMgb3V0IG9uIGEgYm9hcmQgeW91IGFyZSBhYm91dCB0byByZXBsYWNlIGF0IDkuXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiR3UgRmVuZyBpcyB0aGUgb25seSB0cmFpdCBpbiBTZXQgMTkgdGhhdCBzY2FsZXMgb2ZmIHlvdXIgcGxheWVyIGxldmVsLCBhbmQgdGhlIGZvdXItcGllY2Ugb2ZmZXJzIGEgc2Nyb2xsIHRoYXQgcmFpc2VzIHRoZSBsZXZlbCBjYXAsIHdoaWNoIG1ha2VzIHRoaXMgdGhlIHNldCdzIGRlZGljYXRlZCBmYXN0IDkuIE9uIDEyIERlY2VtYmVyIFRGVCBBY2FkZW15IGZpbGVzIEd1IEZlbmcgdW5kZXIgaXRzIHNpdHVhdGlvbmFsIGxpc3QgYXQgQiwgYW5kIG5vIG90aGVyIGxpdmUgbGlzdCBsZXR0ZXJzIGl0LiBDb25zZW5zdXMgMi4wMCwgQi4gVGhlIHBheW9mZiBpcyByZWFsIGFuZCB0aGUgcGF0aCBpcyBzdGlsbCB1bmZvcmdpdmluZy5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiVHJlYXQgdGhlIGZpcnN0IGZvdXIgc3RhZ2VzIGFzIGEgc3Vydml2YWwgZXhlcmNpc2UuIFd1a29uZyBhbmQgRHIuIE11bmRvIGhvbGQgdGhlIGZyb250LCBMZWUgU2luIGlzIHRoZSBtZWxlZSBjYXJyeSBvbmNlIGhlIGlzIGZvdW5kLCBKYW5uYSBjYXJyaWVzIHRoZSBjYXN0ZXIgaXRlbXMsIGFuZCB0aGUgYmFjayBsaW5lIGV4aXN0cyB0byBzdG9wIHRoZSBib2FyZCBmcm9tIGJlaW5nIGEgc2luZ2xlLXRhcmdldCBjb21wLiBBdCA5IHRoZSB1bmxvY2tlZCBmaXZlLWNvc3RzIHRha2Ugb3ZlciwgYW5kIGF0IDEwIHRoZSBsZXZlbC1jYXAgc2Nyb2xsIHR1cm5zIHRoZSB0cmFpdCdzIHNjYWxpbmcgaW50byB0aGUgd2luIGNvbmRpdGlvbi5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJSb2xsaW5nIGF0IDggZm9yIHVwZ3JhZGVzIGlzIHRoZSBtaXN0YWtlIHRoYXQgZW5kcyB0aGUgZ2FtZTogdGhlIGNvbXAncyBlbnRpcmUgdmFsdWUgaXMgYXJyaXZpbmcgYXQgOSB3aXRoIGdvbGQuIFRoZSBzZWNvbmQgaXMgdGFraW5nIHRoZSB3cm9uZyBzY3JvbGwgYXQgdGhlIGZvdXItcGllY2Ug4oCUIHRoZSBsZXZlbCBjYXAgaXMgb25seSB3b3J0aCBpdCB3aGVuIHRoZSBlY29ub215IGlzIGFscmVhZHkgYWhlYWQuIFRoZSB0aGlyZCBpcyBpdGVtaXNpbmcgYSB1bml0IHlvdSBpbnRlbmQgdG8gcmVwbGFjZTsgTGVlIFNpbiBhbmQgSmFubmEgYXJlIHRoZSB0d28gdGhhdCBzdXJ2aXZlIGludG8gdGhlIGZpbmFsIGJvYXJkLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMTJcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwicmVuYXRhLWd1YXJkc1wiLFxyXG4gICAgbmFtZTogXCJSZW5hdGEgR3VhcmRzXCIsXHJcbiAgICB0aWVyOiBcIkNcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMCxcclxuICAgICAgc291cmNlczogW10sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJSZXJvbGxcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiTWVkaXVtXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIkEgbGV2ZWwtNiBCb2R5Z3VhcmQgcmVyb2xsIHdpdGggUmVuYXRhIEdsYXNjIGFzIHRoZSBjYXJyeTogdGhyZWUgdHdvLWNvc3QgdGhyZWUtc3RhcnMsIHNpeCBCb2R5Z3VhcmRzIGZvciB0aGUgQXJtb3IgYW5kIE1hZ2ljIFJlc2lzdCBicmVha3BvaW50LCBhbmQgb25lIGNhcnJ5IGJlaGluZCB0aGVtLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCB0aGVuIHNsb3cgcm9sbCBhYm92ZSA1MCBmb3IgUmVuYXRhIEdsYXNjLCBKYXggYW5kIE5hc3VzLiBHbyA3IGZvciBMZW9uYSBhbmQgSydTYW50ZSBvbmNlIHRoZSB0aHJlZS1zdGFycyBhcmUgZG9uZSBvciB0aGUgcG9vbCBpcyBkcnksIGFuZCA4IG9ubHkgaWYgdGhlIGxvYmJ5IGlzIHN0aWxsIGFsaXZlLiBMYSBDYXNpdGEgdGFncyB0aGlzIGNvbXAgRmFzdCA4LCBidXQgaXRzIG93biBib2FyZCBpcyBhIGxldmVsLTYgZmluYWwgYW5kIHRoZSB0aHJlZSB0d28tY29zdCB0aHJlZS1zdGFycyBhcmUgYm91Z2h0IGF0IDYg4oCUIHRoaXMgcGxhbiBmb2xsb3dzIHRoZSBib2FyZCBhbmQgTW9iYWx5dGljcycgbGV2ZWwtNiBzbG93IHJvbGwsIG5vdCB0aGUgdGFnLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIllvdSBjYW4gZmllbGQgYXQgbGVhc3QgdHdvIEJvZHlndWFyZHMgYmVmb3JlIDMtMiB3aXRob3V0IHJvbGxpbmcg4oCUIHRoYXQgaXMgdGhlIGZpcnN0IGJyZWFrcG9pbnQsIGFuZCB3aGlsZSBvbmUgbGl2ZXMgdGhlIHdob2xlIHRlYW0gaGFzIHRoZSBBcm1vciBhbmQgTWFnaWMgUmVzaXN0IGEgdHdvLWNvc3QgYm9hcmQgbmVlZHMgdG8gcmVhY2ggaXRzIHRocmVlLXN0YXJzLlwiLFxyXG4gICAgICBcIkpheCBpcyB1bmNvbnRlc3RlZCBvciB5b3UgaG9sZCB0d28gY29waWVzIGJ5IDMtNSDigJQgaGUgaXMgdGhlIGJvYXJkJ3MgbWVsZWUgZGFtYWdlIGFsb25nc2lkZSBSZW5hdGEsIGFuZCB0aGUgcmVyb2xsJ3MgZmlyc3QgdGFyZ2V0LlwiLFxyXG4gICAgICBcIllvdSBhY2NlcHQgYSBsZXZlbC02IGdhbWU6IHRoZSBjb21wIGNvbnZlcnRzIGdvbGQgaW50byBzdGFycywgbm90IGludG8gbGV2ZWxzLCBhbmQgYSBsZXZlbC04IGJvYXJkIHdpdGggb25lLXN0YXJzIGlzIGEgbG9zcy5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA2IHdpdGggdW5kZXIgMzAgZ29sZCwgSmF4IGlzIHN0aWxsIG9uZS1zdGFyIGFuZCB0d28gcGxheWVycyBob2xkIGNvcGllcy5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkZ1bGwgUG90ZW5jaWFsIEsvREEg4oCUIHRoZSBzYW1lIHJlcm9sbCBzaGFwZSBvbiBvbmUtY29zdHMsIHdoaWNoIGlzIGNoZWFwZXIgdG8gZmluaXNoIHdoZW4gdGhlIHR3by1jb3N0IHBvb2wgaXMgZ29uZS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaGlzIGlzIGEgcmVyb2xsIHRoYXQgbmVlZHMgdGhyZWUgdHdvLWNvc3QgdGhyZWUtc3RhcnMsIGFuZCBSZW5hdGEgaXMgdGhlIGNhcnJ5IHRob3NlIHN0YXJzIGFyZSBmb3IuIE1pc3NpbmcgSmF4IGxlYXZlcyBhIHdhbGwgd2l0aCBubyBzZWNvbmQgZGFtYWdlIHNvdXJjZTsgbWlzc2luZyBSZW5hdGEgbGVhdmVzIEpheCBhdHRhY2tpbmcgaW50byBhIGZpZ2h0IGhlIGNhbm5vdCBlbmQuIFRoZSBib2FyZCBpcyBBLXRpZXIgd2hlbiBpdCBoaXRzLCBhbmQgYSBzaXh0aC1wbGFjZSBib2FyZCB3aGVuIGl0IGRvZXMgbm90LlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIyXCIsXHJcbiAgICAgICAgcGxhbjogXCJUYWtlIENoYWluIG9yIEJlbHQgZmlyc3QsIGhvbGQgSmF4LCBOYXN1cyBhbmQgUmVuYXRhLCBhbmQgbGV2ZWwgb24gY3VydmUuIFRoZSBzdGFnZS0yIGJvYXJkIGlzIEpheCBhbmQgTmFzdXMgaW4gZnJvbnQgb2YgUmVuYXRhOyBpdCBpcyBtZWFudCB0byBob2xkIGhlYWx0aCwgbm90IHRvIHdpbi5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yIGFuZCBzdG9wIGxldmVsbGluZy4gU2xvdyByb2xsIGFib3ZlIDUwOyBldmVyeSBjb3B5IG9mIEpheCwgTmFzdXMgYW5kIFJlbmF0YSBpcyBhIHN0YXIgbGV2ZWwgdG93YXJkIHRoZSBib2FyZC4gU2xhbSBHdWFyZGlhbiBBbmdlbCBvbiBKYXggYXMgc29vbiBhcyBoZSBpcyB0d28tc3Rhci5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjRcIixcclxuICAgICAgICBwbGFuOiBcIlN0YXkgYXQgNiBhbmQga2VlcCByb2xsaW5nIHVudGlsIEpheCwgTmFzdXMgYW5kIFJlbmF0YSBhcmUgdGhyZWUtc3Rhciwgb3IgdGhlIHBvb2wgaXMgZHJ5LiBEbyBub3QgbGV2ZWwgdG8gc3RhYmlsaXNlIOKAlCB0aGUgYm9hcmQgaXMgdGhlIHJvbGwuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI1K1wiLFxyXG4gICAgICAgIHBsYW46IFwiNyBmb3IgTGVvbmEgYW5kIEsnU2FudGUsIGFuZCA4IG9ubHkgYWZ0ZXIgdGhlIHRocmVlLXN0YXJzLiBUaGUgZXh0cmEgYm9kaWVzIGFyZSBCb2R5Z3VhcmQgc3RhdHMsIG5vdCBhIG5ldyBwbGFuLlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3JlbmF0YS1nbGFzY1wiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fSGV4dGVjaEd1bmJsYWRlXCIsIFwiVEZUX0l0ZW1fQXJjaGFuZ2Vsc1N0YWZmXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2pheFwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsIFwiVEZUX0l0ZW1fVGl0YW5zUmVzb2x2ZVwiLCBcIlRGVF9JdGVtX01hZHJlZHNCbG9vZHJhem9yXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X25hc3VzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1JlZEJ1ZmZcIiwgXCJURlRfSXRlbV9Jb25pY1NwYXJrXCJdLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGF1Z21lbnRQcmlvcml0eTogW1wiSVRFTVNcIiwgXCJFQ09OXCIsIFwiQ09NQkFUXCJdLFxyXG4gICAgcG9zaXRpb25pbmc6IFtcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfamF4XCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X25hc3VzXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2tzYW50ZVwiLCByb3c6IDAsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9saWxsaWFcIiwgcm93OiAxLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbGVvbmFcIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfdGliYmVyc1wiLCByb3c6IDEsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9yZW5hdGEtZ2xhc2NcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfcmVuYXRhLWdsYXNjXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX0hleHRlY2hHdW5ibGFkZVwiLCBcIlRGVF9JdGVtX0FyY2hhbmdlbHNTdGFmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2pheFwiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0d1YXJkaWFuQW5nZWxcIiwgXCJURlRfSXRlbV9UaXRhbnNSZXNvbHZlXCIsIFwiVEZUX0l0ZW1fTWFkcmVkc0Jsb29kcmF6b3JcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9uYXN1c1wiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1JlZEJ1ZmZcIiwgXCJURlRfSXRlbV9Jb25pY1NwYXJrXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2tzYW50ZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9saWxsaWFcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfdGliYmVyc1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcclxuICAgICAgXCJTRVQxOV9yZW5hdGEtZ2xhc2NcIixcclxuICAgICAgXCJTRVQxOV9qYXhcIixcclxuICAgICAgXCJTRVQxOV9uYXN1c1wiLFxyXG4gICAgICBcIlNFVDE5X2xlb25hXCIsXHJcbiAgICAgIFwiU0VUMTlfa3NhbnRlXCIsXHJcbiAgICBdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV9saWxsaWFcIiwgXCJTRVQxOV90aWJiZXJzXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogSmF4IHdhbnRzIGEgY29tcGxldGVkIHRocmVlLWl0ZW0gc2V0IGFuZCBSZW5hdGEgd2FudHMgYSByZWFsIGNhc3RlciBsaW5lIGJlZm9yZSBhbnkgYXVnbWVudCBtYXR0ZXJzLlwiLFxyXG4gICAgICBcIkVjb24gc2Vjb25kLCBiZWNhdXNlIHRocmVlIHR3by1jb3N0IHRocmVlLXN0YXJzIGFyZSBib3VnaHQgd2l0aCByb2xscyByYXRoZXIgdGhhbiB3aXRoIGxldmVscy5cIixcclxuICAgICAgXCJPbmUgY29tYmF0IGF1Z21lbnQgZm9yIHRoZSBmcm9udCByb3cgaXMgdGhlIHRoaXJkIHByaW9yaXR5IOKAlCBpdCBhZGRzIHRvIHRoZSBBcm1vciBhbmQgTWFnaWMgUmVzaXN0IHRoZSBCb2R5Z3VhcmQgd2FsbCBhbHJlYWR5IGdpdmVzIHRoZSB3aG9sZSB0ZWFtLlwiLFxyXG4gICAgICBcIkRvIG5vdCB0YWtlIGFuIGF1Z21lbnQgdGhhdCBuZWVkcyBhIGJyZWFrcG9pbnQgdGhlIGxldmVsLTYgYm9hcmQgY2Fubm90IHJlYWNoLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIkJvZHlndWFyZCBpcyB0aGUgc2V0J3MgcmVzaXN0YW5jZSB0cmFpdDogd2hpbGUgYXQgbGVhc3Qgb25lIEJvZHlndWFyZCBsaXZlcyB0aGUgd2hvbGUgdGVhbSBnYWlucyBBcm1vciBhbmQgTWFnaWMgUmVzaXN0LCBhbmQgQm9keWd1YXJkcyBnYWluIG1vcmUsIHNvIHRoZSBmaW5pc2hlZCBib2FyZCBmaWVsZHMgc2l4IG9mIHRoZW0uIFJlbmF0YSBHbGFzYyBpcyBub3QgYSBCb2R5Z3VhcmQgaGVyc2VsZiAoc2hlIGlzIENob3Jlb2dyYXBoZXIgYW5kIENsYXNzaWNhbCk6IHRoZSB3YWxsIHByb3RlY3RzIGhlciwgYW5kIHNoZSBpcyB0aGUgdHdvLWNvc3QgY2FycnkgdGhlIGJvYXJkIGlzIGJ1aWx0IHRvIGtlZXAgYWxpdmUuIFRoZSAxMiBEZWNlbWJlciByZWFkIGxldHRlcnMgbm8gYm9hcmQgd2l0aCBSZW5hdGEgR2xhc2MgYXQgaXRzIGNlbnRyZSwgc28gdGhlIGNhcmQgcHJpbnRzIG5vbmUgcmF0aGVyIHRoYW4gY2FycnlpbmcgdGhlIG9sZCBBLiBUaGUgcGxhbiBpcyBzdGlsbCBhIGxldmVsLTYgcmVyb2xsOiB0aHJlZSB0d28tY29zdCB0aHJlZS1zdGFycyBhcmUgYm91Z2h0IGF0IDYsIGFuZCB0aGUgc3RlcHMgYWZ0ZXIgdGhhdCBhcmUgY2FwLW91dHMuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBhcmsgYXQgNiBhbmQgcm9sbCBmb3IgSmF4LCBOYXN1cyBhbmQgUmVuYXRhLiBKYXggdGFrZXMgR3VhcmRpYW4gQW5nZWwsIFRpdGFuJ3MgUmVzb2x2ZSBhbmQgTWFkcmVkJ3MgQmxvb2RyYXpvciBhbmQgaXMgdGhlIHByaW1hcnkgbWVsZWUgZGFtYWdlOyBSZW5hdGEgaG9sZHMgU2hvamluJ3MsIEhleHRlY2ggR3VuYmxhZGUgYW5kIEFyY2hhbmdlbCdzIFN0YWZmIGJlY2F1c2Ugc2hlIGlzIHRoZSBjYXJyeSB0aGUgY29tcCBpcyBuYW1lZCBmb3IgYW5kIHRoZSB1bml0IHdob3NlIGl0ZW1zIG1hdHRlciBtb3N0OyBOYXN1cyB0YWtlcyBHYXJnb3lsZSdzLCBSZWQgQnVmZiBhbmQgSW9uaWMgU3BhcmsgYW5kIGlzIG9uZSBvZiB0aGUgc2l4IEJvZHlndWFyZHMgaW4gZnJvbnQgb2YgaGVyLiBMZW9uYSwgSydTYW50ZSBhbmQgTGlsbGlhIGFyZSB0aGUgb3RoZXIgQm9keWd1YXJkIGJvZGllcywgYW5kIFRpYmJlcnMg4oCUIGl0c2VsZiBhbiB1bmxvY2sgdGhhdCBhc2tzIGZvciBhIHN0YXIgbGV2ZWwgYW5kIGl0ZW1zIG9uIEFubmllIOKAlCBpcyB0aGUgc2l4dGguXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiTGV2ZWxsaW5nIHBhc3QgNiBiZWZvcmUgdGhlIHRocmVlLXN0YXJzIGlzIHRoZSBtaXN0YWtlIHRoZSBjb21wIGNhbm5vdCBzdXJ2aXZlLiBUaGUgc2Vjb25kIGlzIGl0ZW1pc2luZyBOYXN1cyBmaXJzdCDigJQgaGUgaXMgdGhlIHdhbGwsIGJ1dCBKYXggYW5kIFJlbmF0YSBhcmUgdGhlIGRhbWFnZSBhbmQgdGhlIHJlYXNvbiB0aGUgYm9hcmQgd2lucy4gVGhlIHRoaXJkIGlzIHJvbGxpbmcgZm9yIGFsbCB0aHJlZSBhdCBvbmNlOiBmaW5pc2ggdGhlIG9uZSBub2JvZHkgZWxzZSBob2xkcywgd2hpY2ggaXMgdXN1YWxseSBSZW5hdGEuXCIsXHJcbiAgICB9LFxyXG4gICAgc3RhdHM6IG51bGwsXHJcbiAgICBwdWJsaXNoZWQ6IHRydWUsXHJcbiAgICB1cGRhdGVkQXQ6IFwiMjAyNi0xMi0xMlwiLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgc2x1ZzogXCJtYXgtaGVhcnRzdGVlbC1jYXBcIixcclxuICAgIG5hbWU6IFwiTWF4IEhlYXJ0c3RlZWwgQ2FwXCIsXHJcbiAgICB0aWVyOiBcIkJcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMS43NSxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoVmVydGljYWwgSGVhcnRzdGVlbCBBcGhlbGlvcylcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChIZWFydHN0ZWVsIEZhbiBDbHViKVwiLCB0aWVyOiBcIkNcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoSGVhcnRzdGVlbCBBcGhlbGlvcylcIiwgdGllcjogXCJDXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChIZWFydHN0ZWVsIFNldHQpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgIF0sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJGYXN0IDhcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiTWVkaXVtXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIlRoZSBIZWFydHN0ZWVsIHNldmVuLXBpZWNlIHdpdGggWW9uZSBhcyB0aGUgQmlhcyBjYXJyeTogZXZlcnkgbWVtYmVyIGhhbmRzIHRoZSB0ZWFtIGEgZGlmZmVyZW50IGJ1ZmYsIGFuZCB0aGUgYm9hcmQgaXMgYnVpbHQgdG8gc3Vydml2ZSBsb25nIGVub3VnaCBmb3IgdGhlIFNsYXllciBzaWRlIHRvIGNsb3NlLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMi4gVGhlIEhlYXJ0c3RlZWwgY29yZSBpcyBjaGVhcCDigJQgdHdvIG9uZS1jb3N0cyBhbmQgYSB0d28tY29zdCDigJQgc28gdGhlIGxldmVsLTggcm9sbCBpcyBhYm91dCBZb25lIGFuZCBLJ1NhbnRlLCBub3QgYWJvdXQgZmluZGluZyB0aGUgdHJhaXQuXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiWW91IGNhbiBmaWVsZCB0aHJlZSBIZWFydHN0ZWVsIHVuaXRzIGJlZm9yZSAzLTIgd2l0aG91dCByb2xsaW5nOyB0aGUgdHJhaXQncyBlYXJseSBidWZmcyBhcmUgd2hhdCBrZWVwIHlvdSBoZWFsdGh5IHRvIDguXCIsXHJcbiAgICAgIFwiWW9uZSBoYXMgYSBkZWZlbnNpdmUgb3IgaHlicmlkIGl0ZW0gbGluZSDigJQgaGUgaXMgYSBtZWxlZSBjYXJyeSBhbmQgZGllcyB0byBhIHNpbmdsZSBzdHVuIHdpdGhvdXQgb25lLlwiLFxyXG4gICAgICBcIllvdSBhY2NlcHQgdGhhdCB0aGUgQmlhcyBjaG9pY2UgaXMgYSBjb21taXRtZW50OiB0aGUgY2hhbXBpb24geW91IHBpY2sgZ2V0cyB0aGUgdGVhbSdzIHN0ZXJvaWQsIGFuZCB0aGUgYm9hcmQgaXMgYnVpbHQgYXJvdW5kIGl0LlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDggd2l0aCB1bmRlciAzMCBnb2xkIGFuZCBvbmx5IGZvdXIgSGVhcnRzdGVlbCB1bml0cy5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIlBlbnRha2lsbCBSZXJvbGwg4oCUIHRoZSBzYW1lIG1lbGVlLWNhcnJ5IHNoYXBlLCBjaGVhcGVyIHVuaXRzLCBhbmQgaXQgZG9lcyBub3QgbmVlZCBhIHNldmVuLXBpZWNlIHRvIGZ1bmN0aW9uLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlNpeCBvZiB0aGUgbmluZSB1bml0cyBzdGFuZCBpbiB0aGUgZnJvbnQgcm93LCBzbyB0aGlzIGJvYXJkIGlzIHRoZSBtb3N0IGV4cG9zZWQgY29tcCBpbiB0aGUgc2V0IHRvIGFyZWEgZGFtYWdlIGFuZCB0byBhbnl0aGluZyB0aGF0IHB1bmlzaGVzIGNsdW1waW5nLiBVbnRpbCBTZXQgMTkgbnVtYmVycyBleGlzdCB0aGVyZSBpcyBubyB3YXkgdG8ga25vdyB3aGV0aGVyIHRoZSBIZWFydHN0ZWVsIGJ1ZmZzIGFyZSBlbm91Z2ggdG8gcGF5IGZvciB0aGF0LlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIyXCIsXHJcbiAgICAgICAgcGxhbjogXCJIb2xkIFNldHQsIEtheW4gYW5kIEV6cmVhbCDigJQgdGhyZWUgSGVhcnRzdGVlbCBib2RpZXMgZnJvbSB0aHJlZSBkaWZmZXJlbnQgY29zdHMgaXMgdGhlIGNoZWFwZXN0IGFjdGl2YXRpb24gaW4gdGhlIHNldC4gVGFrZSB0YW5rIGNvbXBvbmVudHMgZmlyc3QuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIzXCIsXHJcbiAgICAgICAgcGxhbjogXCI2IG9uIDMtMiBhbmQgcGljayB0aGUgQmlhcy4gU2xhbSBhIGRlZmVuc2l2ZSBpdGVtIG9uIFlvbmUgaWYgeW91IGFscmVhZHkgaGF2ZSBoaW07IGlmIG5vdCwgaG9sZCB0aGUgY29tcG9uZW50cyByYXRoZXIgdGhhbiBzcGVuZGluZyB0aGVtIG9uIGEgdW5pdCB5b3Ugd2lsbCBzZWxsLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNFwiLFxyXG4gICAgICAgIHBsYW46IFwiOCBvbiA0LTIsIHJvbGwgZm9yIFlvbmUsIEsnU2FudGUgYW5kIHRoZSBmaWZ0aCBIZWFydHN0ZWVsIGJvZHkuIFN0b3Agd2hlbiBZb25lIGlzIHR3by1zdGFyIGFuZCB0aGUgZnJvbnQgcm93IGlzIHVwZ3JhZGVkLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNStcIixcclxuICAgICAgICBwbGFuOiBcIjkgZm9yIHRoZSBzZXZlbnRoIEhlYXJ0c3RlZWwgdW5pdCBhbmQgQXBoZWxpb3MsIHdobyBpcyB1bmxvY2tlZCBieSB1cGdyYWRpbmcgQWx1bmUgb3IgWW9uZS4gVGhlIGxhc3Qgc2xvdCBpcyBhIGJvZHksIG5vdCBhIG5ldyBwbGFuLlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3lvbmVcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsIFwiVEZUX0l0ZW1fR3VhcmRpYW5BbmdlbFwiLCBcIlRGVF9JdGVtX1F1aWNrc2lsdmVyXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2tzYW50ZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9TcGVjdHJhbEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fUmVkQnVmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9hbHVuZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsIFwiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIiwgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJDT01CQVRcIiwgXCJJVEVNU1wiLCBcIkVDT05cIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zZXR0XCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2theW5cIiwgcm93OiAwLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xlb25hXCIsIHJvdzogMCwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3lvbmVcIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYXBoZWxpb3NcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYWx1bmVcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbmVla29cIiwgcm93OiAzLCBjb2w6IDQgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZXpyZWFsXCIsIHJvdzogMywgY29sOiA1IH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3lvbmVcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9VbnN0YWJsZUNvbmNvY3Rpb25cIiwgXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsIFwiVEZUX0l0ZW1fUXVpY2tzaWx2ZXJcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfc2V0dFwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2FsdW5lXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsIFwiVEZUX0l0ZW1fQXJjaGFuZ2Vsc1N0YWZmXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXCJURlRfSXRlbV9UaGllZnNHbG92ZXNcIl0gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rYXluXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfa3NhbnRlXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiLCBcIlRGVF9JdGVtX1JlZEJ1ZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYXBoZWxpb3NcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbmVla29cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZXpyZWFsXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfeW9uZVwiLCBcIlNFVDE5X3NldHRcIiwgXCJTRVQxOV9rYXluXCIsIFwiU0VUMTlfa3NhbnRlXCIsIFwiU0VUMTlfYWx1bmVcIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X2xlb25hXCIsIFwiU0VUMTlfYXBoZWxpb3NcIiwgXCJTRVQxOV9uZWVrb1wiLCBcIlNFVDE5X2V6cmVhbFwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiQ29tYmF0IGZpcnN0OiB0aGUgSGVhcnRzdGVlbCBidWZmcyBhcmUgZmxhdCB0ZWFtIHN0YXRzLCBzbyBhbnl0aGluZyB0aGF0IG11bHRpcGxpZXMgdGhlbSBpcyB3b3J0aCBtb3JlIHRoYW4gYW5vdGhlciBpdGVtLlwiLFxyXG4gICAgICBcIkl0ZW1zIHNlY29uZCDigJQgWW9uZSBuZWVkcyBhIGRlZmVuc2l2ZSBsaW5lIGJlZm9yZSB0aGUgZGFtYWdlIGxpbmUsIGFuZCB0aGUgdGFuayBpdGVtcyBhcmUgc3ByZWFkIGFjcm9zcyB0aHJlZSB1bml0cyByYXRoZXIgdGhhbiBzdGFja2VkIG9uIG9uZS5cIixcclxuICAgICAgXCJFY29uIGlzIGEgZmFsbGJhY2suIFRoZSBjb21wJ3MgY2hlYXAgY29yZSBtZWFucyBnb2xkIGlzIG5vdCB0aGUgY29uc3RyYWludCBhdCA4OyBmaW5kaW5nIFlvbmUgaXMuXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG9ubHkgcGF5IG9mZiBhdCBhIHRyYWl0IGJyZWFrcG9pbnQgdGhlIHNldmVuLXBpZWNlIGRvZXMgbm90IHJlYWNoLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIkhlYXJ0c3RlZWwgaGFuZHMgZWFjaCBtZW1iZXIgYSBkaWZmZXJlbnQgYnVmZiDigJQgU2V0dCBoZWFsdGgsIEtheW4gYXR0YWNrIGRhbWFnZSwgSydTYW50ZSByZXNpc3RhbmNlcyDigJQgYW5kIHRocmVlIG1lbWJlcnMgdW5sb2NrIGEgQmlhcyB0aGF0IHNoYXJwZW5zIG9uZSBjaGFtcGlvbidzIGFiaWxpdHksIHdoaWNoIGlzIHdoeSB0aGUgY29tcCBidWlsZHMgYXJvdW5kIFlvbmUuIE9uIDEyIERlY2VtYmVyIFRGVCBBY2FkZW15IGhhcyBIZWFydHN0ZWVsIGF0IEMgYW5kIGZhbGxpbmcsIGFuZCBNb2JhbHl0aWNzIGhhcyBIZWFydHN0ZWVsIEZhbiBDbHViIGF0IEMuIENvbnNlbnN1cyAxLjAwLCBDLCBmcm9tIHR3byBsaXN0cyB0aGF0IGFncmVlLlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJVc2UgdGhlIGNoZWFwIEhlYXJ0c3RlZWwgY29yZSB0byBzdGF5IGhlYWx0aHksIHRoZW4gc3BlbmQgYXQgOCBvbiBZb25lIGFuZCB0aGUgZnJvbnRsaW5lLiBBbHVuZSBob2xkcyB0aGUgY2FzdGVyIGl0ZW1zIGJlY2F1c2Ugc2hlIGlzIHRoZSB1bml0IHRoYXQga2VlcHMgdGhlIGZyb250IHJvdyBhbGl2ZSBsb25nIGVub3VnaCBmb3IgWW9uZSB0byBnZXQgYSBzZWNvbmQgcm90YXRpb24sIGFuZCBLJ1NhbnRlIHRha2VzIHRoZSBidXJuIGFuZCB0aGUgdGFuayBsaW5lLiBUaGUgYmFjayBsaW5lIGlzIGRlbGliZXJhdGVseSBmb3VyIHVuaXRzIHdpZGUgc28gYSBzaW5nbGUgZGl2ZSBjYW5ub3QgcmVtb3ZlIGFsbCBvZiB0aGUgZGFtYWdlLlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIlRoZSB1c3VhbCBmYWlsdXJlIGlzIHNwZW5kaW5nIHRoZSBCaWFzIG9uIHRoZSB3cm9uZyBjaGFtcGlvbiDigJQgaXQgc2hvdWxkIGJlIHRoZSB1bml0IHlvdSBoYXZlIGl0ZW1pc2VkLCBub3QgdGhlIG9uZSB3aXRoIHRoZSBoaWdoZXN0IGNvc3QuIFRoZSBzZWNvbmQgaXMgZnJvbnQtbG9hZGluZyBhbGwgdGhyZWUgdGFuayBpdGVtcyBvbnRvIEsnU2FudGUgd2hpbGUgU2V0dCBhbmQgTGVvbmEgZGllIHRvIHRoZSBmaXJzdCBjYXN0LiBUaGUgdGhpcmQgaXMgcm9sbGluZyBhdCA3IGZvciBIZWFydHN0ZWVsIGJvZGllczogdGhlIHRyYWl0IGlzIGNoZWFwLCBhbmQgdGhlIGxldmVsIDggcm9sbCBpcyBmb3IgWW9uZS5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImNsYXNzaWMtamhpblwiLFxyXG4gICAgbmFtZTogXCJDbGFzc2ljIEpoaW5cIixcclxuICAgIHRpZXI6IFwiQVwiLFxyXG4gICAgY29uc2Vuc3VzOiB7XHJcbiAgICAgIHNjb3JlOiAzLFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoQ2xhc3NpY2FsIENhcm5hZ2UpXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0LmJ1aWxkIChDbGFzc2ljYWwgSmhpbilcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKENsYXNzaWNhbCBKaGluKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcIkVtYmxlbUNvbXAgKENsYXNzaWNhbCBUaHJlc2gpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChKaGluKVwiLCB0aWVyOiBcIkNcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiRmFzdCA4XCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGxldmVsLTggYm9hcmQgd2l0aCB0d28gcmFuZ2VkIGNhcnJpZXMgYW5kIGEgcmVhbCBmcm9udGxpbmU6IEpoaW4gb24gYXR0YWNrIGRhbWFnZSwgTWlzcyBGb3J0dW5lIG9uIHRoZSBzZWNvbmQgaXRlbSBsaW5lLCBhbmQgZW5vdWdoIGJvZGllcyB0aGF0IG5laXRoZXIgaGFzIHRvIHNvbG8gdGhlIGZpZ2h0LlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDMwKyBnb2xkLiBSb2xsIGF0IDggZm9yIEpoaW4gYW5kIHRoZSBmcm9udGxpbmUsIHRoZW4gc3RvcCDigJQgdGhlIGJvYXJkIGlzIGZpbmlzaGVkIGF0IDggYW5kIGxldmVsIDkgaXMgYSBsdXh1cnksIG5vdCBhIHBsYW4uXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiWW91IGhhdmUgYSBCb3cgb3IgU3dvcmQgbGluZSBmb3IgSmhpbiBiZWZvcmUgNC0yOyBoZSBpcyB0aGUgcHJpbWFyeSBkYW1hZ2UgYW5kIHRoZSBjb21wIGhhcyBubyBzZWNvbmQgc291cmNlIG9mIGl0IGlmIGhlIGlzIGl0ZW1sZXNzLlwiLFxyXG4gICAgICBcIllvdSBjYW4gZmllbGQgZm91ciBmcm9udGxpbmUgYm9kaWVzIGF0IDgsIGJlY2F1c2UgSmhpbiBuZWVkcyB0aW1lIHJhdGhlciB0aGFuIHByb3RlY3Rpb24uXCIsXHJcbiAgICAgIFwiVGhlIGxvYmJ5IGlzIG5vdCBmb3VyIGRlZXAgb24gSmhpbjsgdGhlIGNvbXAgaGFzIG5vIHN1YnN0aXR1dGUgY2FycnkgYXQgdGhlIHNhbWUgY29zdC5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA4IHdpdGggMzAgZ29sZCBhbmQgSmhpbiBpcyBvbmUtc3RhciB3aGlsZSB0d28gb3RoZXIgcGxheWVycyBob2xkIGNvcGllcy5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIk1heCBIZWFydHN0ZWVsIENhcCDigJQgdGhlIGZyb250bGluZSBvdmVybGFwcyBhbmQgYSBtZWxlZSBjYXJyeSBuZWVkcyBmZXdlciBjb3BpZXMgdG8gZnVuY3Rpb24uXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiVHdvIHJhbmdlZCBjYXJyaWVzIG9uIG9uZSBib2FyZCBtZWFucyBvbmUgZ29vZCBkaXZlIHJlbW92ZXMgbW9zdCBvZiB0aGUgZGFtYWdlLiBUaGUgY29tcCBpcyBhbHNvIHRoZSBtb3N0IGl0ZW0taHVuZ3J5IG9uIHRoaXMgcGFnZTogSmhpbiBhbmQgTWlzcyBGb3J0dW5lIGJvdGggd2FudCBjb21wbGV0ZWQgaXRlbXMsIGFuZCBhIGdhbWUgd2l0aCBvbmUgQm93IGxpbmUgaXMgYSBnYW1lIHdoZXJlIG9uZSBvZiB0aGVtIGlzIGEgYm9keS5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiMlwiLFxyXG4gICAgICAgIHBsYW46IFwiSG9sZCBUaHJlc2ggYW5kIE5hc3VzLCB0YWtlIEJvdyBmaXJzdCwgbGV2ZWwgb24gY3VydmUuIFRoZSBzdGFnZS0yIGJvYXJkIGlzIHdoYXRldmVyIGZyb250bGluZSB5b3UgaGF2ZSBwbHVzIGEgcGxhY2Vob2xkZXIgaG9sZGluZyBKaGluJ3MgaXRlbXMuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIzXCIsXHJcbiAgICAgICAgcGxhbjogXCI2IG9uIDMtMiwgbm8gcm9sbC4gU2xhbSBMYXN0IFdoaXNwZXIgb24gdGhlIHBsYWNlaG9sZGVyIGlmIHlvdSBhcmUgd2lubmluZzsgb3RoZXJ3aXNlIGhvbGQgdGhlIGNvbXBvbmVudHMgZm9yIEpoaW4uXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCI4IG9uIDQtMiB3aXRoIDMwIGdvbGQsIHJvbGwgZm9yIEpoaW4sIE1pc3MgRm9ydHVuZSBhbmQgdGhlIGZyb250IHJvdy4gU3RvcCB3aGVuIEpoaW4gaXMgdHdvLXN0YXIgYW5kIFRocmVzaCBoYXMgYSBjb21wbGV0ZWQgdGFuayBpdGVtLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNStcIixcclxuICAgICAgICBwbGFuOiBcIlN0YXkgYXQgOCBhbmQgYnV5IHVwZ3JhZGVzLiBMZXZlbCA5IGFkZHMgYSBib2R5IGFuZCBubyBuZXcgZGFtYWdlLCB3aGljaCBpcyB0aGUgd3JvbmcgdHJhZGUgZm9yIDgwIGdvbGQuXCIsXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfamhpblwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0hleHRlY2hHdW5ibGFkZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9taXNzLWZvcnR1bmVcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfdGhyZXNoXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLCBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX0Zyb3plbkhlYXJ0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3ZsYWRpbWlyXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIiwgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJJVEVNU1wiLCBcIkNPTUJBVFwiLCBcIkVDT05cIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90aHJlc2hcIiwgcm93OiAwLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbnVudS13aWxsdW1wXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X25hc3VzXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhbGlvXCIsIHJvdzogMCwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3N3YWluXCIsIHJvdzogMSwgY29sOiA1IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2poaW5cIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfdmxhZGltaXJcIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbHVjaWFuXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X21pc3MtZm9ydHVuZVwiLCByb3c6IDMsIGNvbDogNSB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9qaGluXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fTGFzdFdoaXNwZXJcIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9IZXh0ZWNoR3VuYmxhZGVcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV90aHJlc2hcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9Gcm96ZW5IZWFydFwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9uYXN1c1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3ZsYWRpbWlyXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIiwgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLCBcIlRGVF9JdGVtX0FyY2hhbmdlbHNTdGFmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9zd2FpblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21pc3MtZm9ydHVuZVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9EZWF0aGJsYWRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2x1Y2lhblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9udW51LXdpbGx1bXBcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ2FsaW9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV9qaGluXCIsIFwiU0VUMTlfdGhyZXNoXCIsIFwiU0VUMTlfbWlzcy1mb3J0dW5lXCIsIFwiU0VUMTlfbmFzdXNcIiwgXCJTRVQxOV9nYWxpb1wiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfdmxhZGltaXJcIiwgXCJTRVQxOV9zd2FpblwiLCBcIlNFVDE5X2x1Y2lhblwiLCBcIlNFVDE5X251bnUtd2lsbHVtcFwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IHRoZSBib2FyZCB3YW50cyBzaXggY29tcGxldGVkIGl0ZW1zIGFjcm9zcyB0d28gY2FycmllcyBiZWZvcmUgYW55IGF1Z21lbnQgbWF0dGVycy5cIixcclxuICAgICAgXCJPbmUgY29tYmF0IGF1Z21lbnQgZm9yIHRoZSBmcm9udCByb3csIGJlY2F1c2UgZm91ciBib2RpZXMgdGhhdCBzdXJ2aXZlIGEgY2FzdCBsb25nZXIgaXMgdGhlIHdob2xlIHBsYW4uXCIsXHJcbiAgICAgIFwiRWNvbiBpcyBhIGZhbGxiYWNrIGF0IDItMSBvbmx5OyB0aGUgY29tcCBpcyBmaW5pc2hlZCBhdCA4LlwiLFxyXG4gICAgICBcIkF2b2lkIGF1Z21lbnQgbGluZXMgdGhhdCByZXdhcmQgYSBzaW5nbGUgY2Fycnkg4oCUIGhhbGYgdGhpcyBib2FyZCdzIGRhbWFnZSBpcyB0aGUgc2Vjb25kIGFyY2hlci5cIixcclxuICAgIF0sXHJcbiAgICBub3Rlczoge1xyXG4gICAgICB3aHlOb3c6XHJcbiAgICAgICAgXCJTZXQgMTkncyBDbGFzc2ljYWwgbGluZSBnaXZlcyBhbiBhdHRhY2stZGFtYWdlIGNhcnJ5IGFuZCBhIGNhc3RlciBjYXJyeSBpbiB0aGUgc2FtZSBzaGVsbCwgd2hpY2ggbWFrZXMgSmhpbiB0aGUgbW9zdCBzdHJhaWdodGZvcndhcmQgbGV2ZWwtOCBib2FyZCBpbiB0aGUgc2V0OiBmcm9udGxpbmUsIHR3byBjYXJyaWVzLCBubyB2ZXJ0aWNhbCB0byBjaGFzZS4gT24gMTIgRGVjZW1iZXIgTW9iYWx5dGljcyBoYXMgQ2xhc3NpY2FsIENhcm5hZ2UgYXQgUy4gVEZUIEFjYWRlbXkgaGFzIGRyb3BwZWQgSmF6eiBKaGluIGZyb20gaXRzIGxpc3QgYW5kIHRhY3RpY3MudG9vbHMgZG9lcyBub3Qgc2hvdyB0aGUgYm9hcmQgaW4gaXRzIHRvcCBmaXZlLCBzbyB0aGlzIFMgc3RhbmRzIG9uIG9uZSBzb3VyY2UuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBsYXkgaXQgYXMgYSB0d28tY2FycnkgYm9hcmQsIG5vdCBhIEpoaW4gYm9hcmQuIEpoaW4gZ2V0cyBMYXN0IFdoaXNwZXIgYW5kIEluZmluaXR5IEVkZ2UgYmVjYXVzZSBoZSBuZWVkcyB0byBjdXQgdGhyb3VnaCB0aGUgZnJvbnQgcm93OyBNaXNzIEZvcnR1bmUgZ2V0cyB0aGUgc2Vjb25kIHBoeXNpY2FsIGxpbmU7IFZsYWRpbWlyIGhvbGRzIHRoZSBtYWdpYy1kYW1hZ2UgaXRlbXMgYW5kIHRoZSBzaHJlZC4gVGhyZXNoIGlzIHRoZSB0YW5rIHRoZSBib2FyZCBpcyBidWlsdCBhcm91bmQsIHdpdGggTnVudSwgTmFzdXMgYW5kIEdhbGlvIGFzIGJvZGllcyBpbiBmcm9udCBvZiB0aGUgY2Fycmllcy5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJUaGUgY29tbW9uIGVycm9yIGlzIGl0ZW1pc2luZyBvbmx5IEpoaW4gYW5kIGxlYXZpbmcgdGhlIHNlY29uZCBhcmNoZXIgaXRlbWxlc3MsIHdoaWNoIHR1cm5zIHRoZSBib2FyZCBpbnRvIGEgc2luZ2xlLXRhcmdldCBjb21wIHdpdGggYSB0YW5rLiBUaGUgc2Vjb25kIGlzIHJvbGxpbmcgcGFzdCA4IOKAlCB0aGUgY29tcCBoYXMgbm8gbGV2ZWwtOSBwYXlvZmYgYW5kIGV2ZXJ5IHJvbGwgYXQgOCBpcyBhIGNvcHkgb2YgSmhpbiBvciBUaHJlc2guIFRoZSB0aGlyZCBpcyBjbHVtcGluZyB0aGUgYmFjayBsaW5lIGluIG9uZSBjb3JuZXIsIHdoZXJlIGEgc2luZ2xlIGFyZWEgY2FzdCByZW1vdmVzIGJvdGggY2Fycmllcy5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImVuY29yZS1lenJlYWxcIixcclxuICAgIG5hbWU6IFwiRW5jb3JlIEV6cmVhbFwiLFxyXG4gICAgdGllcjogXCJDXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDEsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKEV6cmVhbClcIiwgdGllcjogXCJDXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChHdW5zIE4gRW5jb3JlcylcIiwgdGllcjogXCJDXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIlJlcm9sbFwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJNZWRpdW1cIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC02IHJlcm9sbCBmb3IgdGhyZWUgdHdvLWNvc3QgdGhyZWUtc3RhcnMg4oCUIEV6cmVhbCwgTHVjaWFuIGFuZCBOYXN1cyDigJQgdGhhdCBidXlzIGl0cyBlYXJseSBnYW1lIHdpdGggaXRlbXMgYW5kIGZpbmlzaGVzIG9uIGEgZm91cnRoIEVuY29yZSBib2R5IGF0IDguXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCA0IG9uIDItMSBhbmQgNiBvbiAzLTIsIHRoZW4gc2xvdyByb2xsIGFib3ZlIDUwIGdvbGQgZm9yIEV6cmVhbCwgTHVjaWFuIGFuZCBOYXN1cyB1bnRpbCBhbGwgdGhyZWUgYXJlIHRocmVlLXN0YXIuIExldmVsIDggb25seSBhZnRlciB0aGF0OiB0aGUgZm91cnRoIEVuY29yZSB1bml0LCBKaGluIG9yIFl1dW1pLCBpcyB0aGUgY2FwLW91dCBhbmQgbGV2ZWwgOSBpcyBhIGJvZHkgcmF0aGVyIHRoYW4gYSBuZXcgYm9hcmQuXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiRXpyZWFsIGlzIHR3by1zdGFyIGJlZm9yZSAzLTIgd2l0aCBhIEJsdWUgQnVmZiBvbiBoaW0g4oCUIHRoZSBjb21wJ3MgZWFybHkgZ2FtZSBpcyBvbmUgaXRlbWlzZWQgdHdvLWNvc3Qgd2lubmluZyByb3VuZHMsIGFuZCBhIGxldmVsLTYgcm9sbCB3aXRob3V0IGhpbSBpcyBhIGJvYXJkIHdpdGggbm8gZGFtYWdlLlwiLFxyXG4gICAgICBcIllvdSBjYW4gaG9sZCBOYXN1cyBwbHVzIGEgc2Vjb25kIEVuY29yZSB1bml0IHdpdGhvdXQgYnJlYWtpbmcgaW50ZXJlc3Q6IHRoZSByZXJvbGwgaXMgYm91Z2h0IGF0IDYsIHNvIGEgdGhpbiBiZW5jaCBpcyBhIGxvc3Qgc3RhZ2UuXCIsXHJcbiAgICAgIFwiWW91IGFyZSBub3QgdGhlIHRoaXJkIHBsYXllciBvbiBFenJlYWwuIHRmdC5uaW5qYSBtZWFzdXJlcyB0aGlzIGFzIHRoZSBtb3N0IHBsYXllZCBib2FyZCBvbiBQQkUsIGFuZCB0aHJlZSBwbGF5ZXJzIHJvbGxpbmcgb25lIHR3by1jb3N0IGF0IDYgZG8gbm90IGFsbCBmaW5pc2guXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYXQgNiB3aXRoIHVuZGVyIDMwIGdvbGQgYW5kIEV6cmVhbCBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkNsYXNzaWMgSmhpbiDigJQgYSBsZXZlbC04IGJvYXJkIHRoYXQgYnV5cyBpdHMgZGFtYWdlIHdpdGggbGV2ZWxzIGluc3RlYWQgb2Ygd2l0aCBhIHR3by1jb3N0IHJlcm9sbC5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaGUgYm9hcmQgaXMgdGhyZWUgdHdvLWNvc3QgdGhyZWUtc3RhcnMgb3IgaXQgaXMgbm90aGluZzogRXpyZWFsIGFuZCBMdWNpYW4gYXJlIHRoZSBvbmx5IHVuaXRzIHRoYXQgY29udmVydCBnb2xkIGludG8gZGFtYWdlLCBhbmQgYSBtaXNzZWQgdGhyZWUtc3RhciBsZWF2ZXMgYSBsZXZlbC04IGJvYXJkIG9mIGJvZGllcyBiZWhpbmQgYSBOYXN1cyB3aG8gY2Fubm90IGVuZCBhIGZpZ2h0LiBJdCBpcyBhbHNvIHRoZSBtb3N0IGNvbnRlc3RlZCByZXJvbGwgaW4gdGhlIHNldCwgc28gdGhlIHBvb2wgdGhpbnMgZXhhY3RseSB3aGVuIHRoZSBib2FyZCBuZWVkcyBpdC5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiMlwiLFxyXG4gICAgICAgIHBsYW46IFwiT3BlbiBvbiBFenJlYWwgYW5kIGl0ZW1pc2UgaGltIGltbWVkaWF0ZWx5IOKAlCBCbHVlIEJ1ZmYgZmlyc3QsIHRoZW4gdGhlIGRhbWFnZSBpdGVtLiBTZXR0IGFuZCBOYXN1cyBob2xkIHRoZSBmcm9udC4gVGhpcyBpcyBhIHdpbi1zdHJlYWsgb3BlbmVyLCBub3QgYSBsb3NlLXN0cmVhayBvbmUuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIzXCIsXHJcbiAgICAgICAgcGxhbjogXCI2IG9uIDMtMiBhbmQgcm9sbCBmb3IgdHdvLXN0YXIgdXBncmFkZXMsIHRoZW4gc2xvdyByb2xsIGFib3ZlIDUwLiBEbyBub3QgbGV2ZWwgdG8gNyB0byBzdGFiaWxpc2U6IHRoZSBwb29sIGF0IDYgaXMgd2hlcmUgYWxsIHRocmVlIHRocmVlLXN0YXJzIGxpdmUuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCJTdGF5IGF0IDYgYW5kIGZpbmlzaCBFenJlYWwsIEx1Y2lhbiBhbmQgTmFzdXMsIHRoZW4gdGFrZSB0aGUgZnJlZSBsZXZlbHMgYW5kIGFkZCBhIGZvdXJ0aCBFbmNvcmUgdW5pdC4gQW55IEVuY29yZSB3aWxsIGRvOyBKaGluIGFuZCBZdXVtaSBhcmUgdGhlIGJlc3QgdHdvLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNStcIixcclxuICAgICAgICBwbGFuOiBcIjggZm9yIHRoZSBzZWNvbmQgY2FycnkgYW5kIHRoZSBsYXN0IGZyb250bGluZSB1cGdyYWRlLiBMZWZ0b3ZlciBhdHRhY2sgZGFtYWdlIGdvZXMgb24gTHVjaWFuLCBhbmQgbGV2ZWwgOSBhZGRzIGEgYm9keSByYXRoZXIgdGhhbiBhIG5ldyBwbGFuLlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2V6cmVhbFwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9CbHVlQnVmZlwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbHVjaWFuXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0xhc3RXaGlzcGVyXCIsIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLCBcIlRGVF9JdGVtX1JlZEJ1ZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbmFzdXNcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X25hc3VzXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3NldHRcIiwgcm93OiAwLCBjb2w6IDQgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHJvdzogMSwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhbGlvXCIsIHJvdzogMSwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2V6cmVhbFwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sdWNpYW5cIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfamhpblwiLCByb3c6IDMsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV95dXVtaVwiLCByb3c6IDMsIGNvbDogNSB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9lenJlYWxcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9CbHVlQnVmZlwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9sdWNpYW5cIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiLCBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9SZWRCdWZmXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfbmFzdXNcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9TcGVjdHJhbEdhdW50bGV0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2poaW5cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfeXV1bWlcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ2FsaW9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3NldHRcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV9lenJlYWxcIiwgXCJTRVQxOV9sdWNpYW5cIiwgXCJTRVQxOV9uYXN1c1wiLCBcIlNFVDE5X2poaW5cIiwgXCJTRVQxOV95dXVtaVwiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfZ2FsaW9cIiwgXCJTRVQxOV9rc2FudGVcIiwgXCJTRVQxOV9zZXR0XCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogRXpyZWFsIG5lZWRzIHRocmVlIGNvbXBsZXRlZCBpdGVtcyBiZWZvcmUgdGhlIHJvbGwgaXMgd29ydGggaXQsIGFuZCB0aGUgcmVyb2xsIGlzIGEgcmFjZSBhZ2FpbnN0IHRoZSB0d28gcGxheWVycyBob2xkaW5nIGhpbS5cIixcclxuICAgICAgXCJFY29uIHNlY29uZCwgYmVjYXVzZSBhbGwgdGhyZWUgdGhyZWUtc3RhcnMgYXJlIGJvdWdodCB3aXRoIHJvbGxzIHJhdGhlciB0aGFuIHdpdGggbGV2ZWxzLlwiLFxyXG4gICAgICBcIkNvbWJhdCB0aGlyZCDigJQgdGhlIGJvYXJkJ3MgZGFtYWdlIGlzIHR3byByYW5nZWQgY2Fycmllcywgc28gYW55dGhpbmcgdGhhdCBhZGRzIHRpbWUgdG8gdGhlIGZpZ2h0IGlzIHdvcnRoIG1vcmUgdGhhbiBhIHRoaXJkIGl0ZW0uXCIsXHJcbiAgICAgIFwiRG8gbm90IHRha2UgYW4gYXVnbWVudCB0aGF0IHBheXMgb3V0IG9uIGEgdHJhaXQgYnJlYWtwb2ludCB0aGUgbGV2ZWwtNiBib2FyZCBjYW5ub3QgcmVhY2guXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiRW5jb3JlIGlzIGEgY2hlYXAgdmVydGljYWwgd2l0aCBhIG1lbGVlIGFuZCBhIHJhbmdlZCBjYXJyeSwgc28gdGhlIGJvYXJkIGlzIGEgdHdvLWNvc3QgcmVyb2xsIHRoYXQgZmluaXNoZXMgZWFybHkgYW5kIGRvZXMgbm90IG5lZWQgYSBmaXZlLWNvc3QuIE9uIDEyIERlY2VtYmVyIFRGVCBBY2FkZW15IGhhcyBFbmNvcmUgRXpyZWFsIGF0IEIsIGRvd24gZnJvbSB0aGUgUyBpdCBjYXJyaWVkIG9uIHRoZSBwcmUtbGF1bmNoIHJlYWQsIGFuZCBubyBvdGhlciBsaXZlIGxpc3QgbGV0dGVycyBpdC4gQ29uc2Vuc3VzIDIuMDAsIEIuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIldpbiB0aGUgZWFybHkgZ2FtZSB3aXRoIGFuIGl0ZW1pc2VkIEV6cmVhbCByYXRoZXIgdGhhbiBncmVlZGluZyBmb3IgYSBwZXJmZWN0IGJvYXJkLCB0aGVuIHJvbGwgYXQgNiBmb3IgRXpyZWFsLCBMdWNpYW4gYW5kIE5hc3VzIHRvZ2V0aGVyLiBFenJlYWwgdGFrZXMgQmx1ZSBCdWZmLCBJbmZpbml0eSBFZGdlIGFuZCBEZWF0aGJsYWRlIGFuZCBpcyB0aGUgdW5pdCB0aGF0IGhhcyB0byBiZSBpdGVtaXNlZDsgTHVjaWFuIHRha2VzIHRoZSBzZWNvbmQgYXR0YWNrLWRhbWFnZSBsaW5lIGFuZCBpcyB0aGUgcmVhc29uIHRoZSBib2FyZCBoYXMgdHdvIHRocmVhdHMgcmF0aGVyIHRoYW4gb25lOyBOYXN1cyBob2xkcyB0aGUgdGFuayBpdGVtcyBhbmQgaXMgdGhlIGZyb250IHRoZSByZXJvbGwgc3RhbmRzIGJlaGluZC4gU2V0dCBhbmQgR2FsaW8gYXJlIHRoZSBib2RpZXMgdGhhdCBtYWtlIHRoZSBsZXZlbC02IGJvYXJkIGxlZ2FsLCBhbmQgSmhpbiBvciBZdXVtaSBpcyB0aGUgZm91cnRoIEVuY29yZSB1bml0IGF0IDguXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiVGhlIGZpcnN0IG1pc3Rha2UgaXMgbGV2ZWxsaW5nIHBhc3QgNiBiZWZvcmUgdGhlIHRocmVlLXN0YXJzIOKAlCB0aGUgY29tcCBpcyBhIGxldmVsLTYgcG9vbC4gVGhlIHNlY29uZCBpcyBpdGVtaXNpbmcgTHVjaWFuIGJlZm9yZSBFenJlYWwsIHdob3NlIHRocmVlLXN0YXIgY29tZXMgZmlyc3QgYW5kIHdob3NlIGRhbWFnZSB0aGUgYm9hcmQgaXMgYnVpbHQgYXJvdW5kLiBUaGUgdGhpcmQgaXMgc2tpcHBpbmcgdGhlIGZyb250bGluZSBhdCA4IHRvIGFkZCBhIGZpZnRoIEVuY29yZSBib2R5OiB0aGUgYm9hcmQgd2FudHMgZm91ciBFbmNvcmUgdW5pdHMsIGFuZCB0aGUgcmVzdCBvZiB0aGUgZ29sZCBpcyBiZXR0ZXIgc3BlbnQgb24gdW5pdHMgdGhhdCBzdXJ2aXZlIGEgY2FzdC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTEyXCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImdvdGgtYmFkZGllXCIsXHJcbiAgICBuYW1lOiBcIkdvdGggQmFkZGllXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMi41LFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoTmluZSBhdCB0aGUgRGlzY28pXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChEci4gTXVuZG8pXCIsIHRpZXI6IFwiQlwiIH0sXHJcbiAgICAgIF0sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJGYXN0IDlcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiSGFyZFwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGZhc3QgOSBhcm91bmQgWmVyaTogWmVyaSBhbmQgU21lZWNoIGFyZSB0aGUgZGFtYWdlLCBEci4gTXVuZG8gYW5kIExlb25hIGFyZSB0aGUgd2FsbCwgYW5kIHRoZSBib2FyZCBpcyBvbmx5IGZpbmlzaGVkIG9uY2UgZWlnaHQgdHJhaXRzIGhhdmUgdW5sb2NrZWQgU21lZWNoLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgb24gY3VydmUgdGhyb3VnaCA3LCBza2lwIDggZW50aXJlbHkgd2hpbGUgaGVhbHRoeSwgYW5kIGdvIDkgb24gNS0xIG9yIDUtMiB3aXRoIDcwKyBnb2xkIGZvciB0aGUgcm9sbGRvd24uIFNtZWVjaCBpcyBhbiB1bmxvY2sg4oCUIGVpZ2h0IHRyYWl0cyBvbiB0aGUgYm9hcmQg4oCUIHJhdGhlciB0aGFuIGEgc2hvcCB1bml0LCBhbmQgbGV2ZWwgOSBpcyB3aGVyZSB0aGUgYm9hcmQgZXhpc3RzIGF0IGFsbC5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgYXJlIHdpbm5pbmcgc3RhZ2UgMiBhbmQgMyB3aXRoIHVwZ3JhZGVkIGNoZWFwIHVuaXRzLiBUaGUgY29tcCBza2lwcyBsZXZlbCA4LCBzbyBpdCBjYW5ub3QgYWZmb3JkIHRvIGFycml2ZSBhdCA1LTEgb24gNDAgaGVhbHRoLlwiLFxyXG4gICAgICBcIkRyLiBNdW5kbyBpcyByZWFjaGFibGUgYnkgNS0xOiB3aXRoIGEgSGVhbHRoIGxpbmUgaGUgaXMgdGhlIG9ubHkgdW5pdCB0aGF0IGhvbGRzIGEgZnJvbnQgbG9uZyBlbm91Z2ggZm9yIFplcmkgdG8gcmFtcC5cIixcclxuICAgICAgXCJZb3UgY2FuIGNvdW50IGVpZ2h0IHRyYWl0cyBmb3IgdGhlIFNtZWVjaCB1bmxvY2suIFdpdGhvdXQgaGltIHRoZSBib2FyZCBpcyBhIHNpbmdsZS1jYXJyeSBmYXN0IDksIGFuZCB0aGUgUyBiZWxvbmdzIHRvIHRoZSB2ZXJzaW9uIHdpdGggaGltLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGJlbG93IDQwIGhlYWx0aCBhdCA0LTUgYW5kIGhhdmUgbm90IHNlZW4gWmVyaS5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkVuY29yZSBFenJlYWwg4oCUIGEgcmVyb2xsIHRoYXQgc3Bpa2VzIGF0IDYgaW5zdGVhZCBvZiBhc2tpbmcgeW91IHRvIHN1cnZpdmUgdG8gNS0yLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlNraXBwaW5nIDggaXMgdGhlIGNvbXAuIEEgR290aCBCYWRkaWUgdGhhdCBsZXZlbHMgb24gY3VydmUgcmVhY2hlcyA5IGxhdGUsIHdpdGhvdXQgZ29sZCwgYW5kIHdpdGggdGhlIHNhbWUgYm9hcmQgZXZlcnlvbmUgZWxzZSBoYXM7IHRoZSBTIGJlbG9uZ3MgdG8gYSBib2FyZCB0aGF0IHNwZW50IGZvdXIgc3RhZ2VzIGJhbmtpbmcgZm9yIG9uZSByb2xsZG93biBhbmQgYXJyaXZlZCB3aXRoIHRoZSB1bmxvY2sgYWxyZWFkeSBjb3VudGVkLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIyXCIsXHJcbiAgICAgICAgcGxhbjogXCJQbGF5IGZvciBhIHdpbiBzdHJlYWsgYXJvdW5kIHlvdXIgc3Ryb25nZXN0IHVwZ3JhZGVkIHVuaXRzIGFuZCBzbGFtIHVzYWJsZSBTd29yZCBjb21wb25lbnRzIHJhdGhlciB0aGFuIHNhdmluZyB0aGVtLiBaZXJpJ3MgaXRlbXMgYXJlIHRoZSBwcmlvcml0eS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIk1haW50YWluIHRoZSBzdHJlYWsgYW5kIGxldmVsIG9uIGN1cnZlOiB0aGUgZ29hbCBpcyBzdGFnZSA0IGhlYWx0aHksIG5vdCBzdGFnZSAzIHN0cm9uZy4gVGFrZSBlY29uIGF1Z21lbnRzIGFuZCBob2xkIHdoYXRldmVyIGZyb250bGluZSB0aGUgc2hvcCBnaXZlcyB5b3UuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCJTYWMgdGhlIHN0YWdlIGlmIGl0IGJ1eXMgdGhlIGxldmVsIOKAlCA5IGJ5IDUtMSBvciA1LTIgd2l0aCA3MCsgZ29sZC4gTGVvbmEgb3IgR2FsaW8gaG9sZHMgdGhlIGZyb250IHVudGlsIERyLiBNdW5kbyBpcyB0d28tc3RhciwgYW5kIE51bnUgY2FycmllcyB0aGUgdXRpbGl0eSBpdGVtcy5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjUrXCIsXHJcbiAgICAgICAgcGxhbjogXCJSb2xsIGF0IDkgZm9yIERyLiBNdW5kbywgU21lZWNoIGFuZCB0aGUgbGFzdCB0cmFpdHMuIENvdW50IHRoZSBlaWdodCB0cmFpdHMgYmVmb3JlIHlvdSBzcGVuZCwgYmVjYXVzZSBTbWVlY2ggaXMgdGhlIGRpZmZlcmVuY2UgYmV0d2VlbiBhbiBTIGJvYXJkIGFuZCBhIGJvYXJkIG9mIGJvZGllcy5cIixcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV96ZXJpXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9kci1tdW5kb1wiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIiwgXCJURlRfSXRlbV9TcGVjdHJhbEdhdW50bGV0XCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3NtZWVjaFwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJFQ09OXCIsIFwiSVRFTVNcIiwgXCJDT01CQVRcIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9kci1tdW5kb1wiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sZW9uYVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9qYXhcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZ2FsaW9cIiwgcm93OiAxLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbnVudS13aWxsdW1wXCIsIHJvdzogMSwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZpXCIsIHJvdzogMSwgY29sOiA1IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3plcmlcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2JhcmRcIiwgcm93OiAzLCBjb2w6IDQgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfemVyaVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIiwgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2RyLW11bmRvXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3NtZWVjaFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV92aVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9udW51LXdpbGx1bXBcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbGVvbmFcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYmFyZFwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9nYWxpb1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9qYXhcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV96ZXJpXCIsIFwiU0VUMTlfZHItbXVuZG9cIiwgXCJTRVQxOV9zbWVlY2hcIiwgXCJTRVQxOV92aVwiLCBcIlNFVDE5X2xlb25hXCJdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV9udW51LXdpbGx1bXBcIiwgXCJTRVQxOV9iYXJkXCIsIFwiU0VUMTlfZ2FsaW9cIiwgXCJTRVQxOV9qYXhcIl0sXHJcbiAgICBhdWdtZW50czogW1xyXG4gICAgICBcIkVjb24gZmlyc3QgYW5kIHdpdGhvdXQgYXBvbG9neTogdGhlIGNvbXAgc2tpcHMgYSB3aG9sZSBsZXZlbCwgYW5kIGV2ZXJ5IGdvbGQgYXVnbWVudCBpcyBhIHR1cm4gb2YgaW50ZXJlc3QgaXQgZ2V0cyB0byBrZWVwLlwiLFxyXG4gICAgICBcIkl0ZW1zIHNlY29uZCDigJQgWmVyaSBuZWVkcyBhIHJlYWwgdGhyZWUtaXRlbSBzZXQgYmVmb3JlIHRoZSByb2xsZG93biwgYW5kIERyLiBNdW5kbyBuZWVkcyBhIHNlY29uZCBjb21wbGV0ZWQgdGFuayBpdGVtLlwiLFxyXG4gICAgICBcIkNvbWJhdCB0aGlyZCwgYmVjYXVzZSB0aGUgYm9hcmQgaGFzIHRoZSBkYW1hZ2UgYWxyZWFkeSBhbmQgbG9zZXMgb25seSB0byBmaWdodHMgdGhhdCBlbmQgYmVmb3JlIFplcmkncyBzZWNvbmQgY2FzdC5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgcGF5IG91dCBvbiBhIGJvYXJkIHlvdSBhcmUgYWJvdXQgdG8gcmVwbGFjZSBhdCA5LCBhbmQgc2tpcCBhbnl0aGluZyB0aGF0IHRyYXBzIHlvdSBhdCA4LlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIlRoaXMgaXMgdGhlIGJvYXJkIE1vYmFseXRpY3MgcmF0ZXMgaGlnaGVzdCBvbiBpdHMgU2V0IDE5IHBhZ2UsIGFuZCBpdCBpcyBhIGZhc3QgOTogWmVyaSBhbmQgU21lZWNoIGFyZSB0aGUgZGFtYWdlLCBEci4gTXVuZG8gYW5kIExlb25hIGFyZSB0aGUgd2FsbCwgYW5kIGVpZ2h0IHVubG9ja2VkIHRyYWl0cyBmaW5pc2ggU21lZWNoLiBPbiAxMiBEZWNlbWJlciBNb2JhbHl0aWNzIGhhcyBOaW5lIGF0IHRoZSBEaXNjbyBhdCBTLCBhbmQgVEZUIEFjYWRlbXkgbm8gbG9uZ2VyIGxpc3RzIEdvdGggQmFkZGllLiBDb25zZW5zdXMgNC4wMCwgUywgb24gb25lIHNvdXJjZS5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiVHJlYXQgdGhlIGZpcnN0IGZvdXIgc3RhZ2VzIGFzIGEgYmFuayByYXRoZXIgdGhhbiBhIGZpZ2h0OiB3aW4gd2l0aCB1cGdyYWRlZCBjaGVhcCB1bml0cywga2VlcCB0aGUgc3RyZWFrLCBhbmQgc3BlbmQgbm90aGluZyB0aGF0IGRvZXMgbm90IG1ha2UgWmVyaSBzdHJvbmdlci4gQXQgOSB0aGUgYm9hcmQgaXMgWmVyaSB3aXRoIHRoZSBhdHRhY2sgaXRlbXMsIFNtZWVjaCBhcyB0aGUgc2Vjb25kIG1lbGVlIHRocmVhdCBvbmNlIGVpZ2h0IHRyYWl0cyB1bmxvY2sgaGltLCBhbmQgRHIuIE11bmRvIGhvbGRpbmcgdGhlIGZyb250IHdpdGggTGVvbmEsIEdhbGlvIGFuZCBKYXggYXMgdGhlIGJvZGllcyBpbiBmcm9udCBvZiB0aGUgY2Fycmllcy4gVmkgYW5kIE51bnUgZmlsbCB0aGUgbGFzdCBzbG90czsgTnVudSB0YWtlcyB0aGUgdXRpbGl0eSBpdGVtcyBiZWNhdXNlIGhlIGlzIHRoZSBvbmUgdW5pdCB3aG9zZSBqb2IgaXMgbm90IGRhbWFnZS5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJUaGUgZmlyc3QgbWlzdGFrZSBpcyBsZXZlbGxpbmcgdG8gOCBvbiB0aGUgd2F5IHRvIDkg4oCUIHRoZSBjb21wJ3MgZW50aXJlIGVjb25vbXkgaXMgdGhlIHNraXBwZWQgbGV2ZWwsIGFuZCBhIEdvdGggQmFkZGllIHRoYXQgc3RvcHMgYXQgOCBoYXMgcGFpZCBmb3IgYSBmYXN0IDkgYW5kIGFycml2ZWQgd2l0aCBhIGxldmVsLTggYm9hcmQuIFRoZSBzZWNvbmQgaXMgaXRlbWlzaW5nIFNtZWVjaCBiZWZvcmUgWmVyaSwgd2hvc2UgZGFtYWdlIHRoZSBib2FyZCBpcyBidWlsdCBhcm91bmQuIFRoZSB0aGlyZCBpcyB0cmVhdGluZyB0aGUgU21lZWNoIHVubG9jayBhcyBhIGJvbnVzOiBlaWdodCB0cmFpdHMgaXMgYSBib2FyZC1idWlsZGluZyBjb25zdHJhaW50LCBhbmQgYSBib2FyZCB0aGF0IGNhbm5vdCBmaWVsZCB0aGVtIGlzIGEgZGlmZmVyZW50LCB3ZWFrZXIgY29tcC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcInNsYXllci12aWVnb1wiLFxyXG4gICAgbmFtZTogXCJTbGF5ZXIgVmllZ29cIixcclxuICAgIHRpZXI6IFwiQVwiLFxyXG4gICAgY29uc2Vuc3VzOiB7XHJcbiAgICAgIHNjb3JlOiAzLjMzLFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0LmJ1aWxkIChTbGF5ZXIgVmllZ28pXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChBbXVtdSBSZXJvbGwpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoU2xheWluIEFsaXZlKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGxldmVsLTcgcmVyb2xsIGZvciBWaWVnbyBhbmQgQnJpYXIsIHdpdGggQW11bXUgYW5kIFlvbmUgaG9sZGluZyBhIG1lbGVlIGZyb250IHdoaWxlIHRoZSBTbGF5ZXIgdHJhaXQgdHVybnMgZWFjaCBraWxsIGludG8gdGhlIG5leHQgb25lLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yIHdpdGhvdXQgcm9sbGluZywgNyBvbiA0LTEgYW5kIHNsb3cgcm9sbCBhYm92ZSA1MCBmb3IgVmllZ28sIEJyaWFyIGFuZCBBbXVtdS4gTGV2ZWwgOCBvbmx5IGFmdGVyIHRoZSB0aHJlZS1zdGFycywgYW5kIDkgb25seSBmb3IgYSBmaWZ0aCBTbGF5ZXIgYm9keSDigJQgdGhlIGJvYXJkIHdpbnMgb3IgbG9zZXMgYXQgNy5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaG9sZCB0d28gVmllZ28gYmVmb3JlIDQtMS4gSGUgaXMgdGhlIGNhcnJ5LCBhbmQgdGhlIGJvYXJkIGhhcyBubyBzdWJzdGl0dXRlIGZvciBoaW0gYXQgaGlzIGNvc3QuXCIsXHJcbiAgICAgIFwiQnJpYXIgaGFzIGFuIGl0ZW0gbGluZSBieSA0LTEg4oCUIHNoZSBpcyB0aGUgc2Vjb25kIGRhbWFnZSBzb3VyY2UsIGFuZCBhIFZpZWdvIGFsb25lIGRpZXMgdG8gdGhlIGZpcnN0IHN0dW4uXCIsXHJcbiAgICAgIFwiWW91IGFyZSB1bmNvbnRlc3RlZCBvbiB0aGUgdGhyZWUtY29zdCBwb29sLiBUd28gU2xheWVyIHJlcm9sbHMgY2Fubm90IGJvdGggZmluaXNoIFZpZWdvLCBhbmQgdGhlIGNvbXAgaGFzIG5vIHBpdm90LlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDcgd2l0aCB1bmRlciAzMCBnb2xkIGFuZCBWaWVnbyBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIlJlbmF0YSBHdWFyZHMg4oCUIGEgbGV2ZWwtNiByZXJvbGwgd2l0aCBjaGVhcGVyIHN0YXJzIGFuZCBhIEJvZHlndWFyZCB3YWxsIGluIGZyb250IG9mIGl0cyBjYXJyeS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJTbGF5ZXIgbmVlZHMgdGhlIGZpZ2h0IHRvIHJ1biBsb25nIGVub3VnaCBmb3IgaXRzIHJlc2V0cywgYW5kIGEgbWVsZWUgY2Fycnkgd2l0aCBubyByYW5nZWQgdGhyZWF0IGJlaGluZCBoaW0gaXMgdGhlIGZpcnN0IHRoaW5nIGEgY29ybmVyZWQgYm9hcmQga2lsbHMuIFdpdGhvdXQgQnJpYXIgaXRlbWlzZWQgdGhlIGNvbXAgaGFzIG9uZSBkYW1hZ2Ugc291cmNlIGFuZCBubyB3YXkgdG8gcmVhY2ggYSBiYWNrIGxpbmUsIHdoaWNoIGlzIHRoZSBzaGFwZSB0aGF0IGZpbmlzaGVzIHNpeHRoLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIyXCIsXHJcbiAgICAgICAgcGxhbjogXCJIb2xkIFZpZWdvLCBCcmlhciBhbmQgQW11bXUsIHRha2UgU3dvcmQgb3IgR2xvdmVzIGZpcnN0LCBhbmQgbGV2ZWwgb24gY3VydmUuIFRoZSBzdGFnZS0yIGJvYXJkIGlzIEFtdW11IGluIGZyb250IG9mIHdoYXRldmVyIG1lbGVlIGRhbWFnZSB5b3UgaGF2ZS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yIGFuZCBkbyBub3Qgcm9sbC4gU2xhbSBhIGRlZmVuc2l2ZSBpdGVtIG9uIEFtdW11IGFuZCBob2xkIGNvbXBvbmVudHMgZm9yIFZpZWdvIHJhdGhlciB0aGFuIHNwZW5kaW5nIHRoZW0gb24gYSB1bml0IHlvdSB3aWxsIHNlbGwuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI0XCIsXHJcbiAgICAgICAgcGxhbjogXCI3IG9uIDQtMSB3aXRoIDUwKyBnb2xkIGFuZCByb2xsIGZvciBWaWVnbywgQnJpYXIgYW5kIEFtdW11LiBTdG9wIHdoZW4gVmllZ28gaXMgdHdvLXN0YXIgYW5kIHRoZSBmcm9udCBpcyB1cGdyYWRlZDsgdGhhdCBpcyB0aGUgYm9hcmQgdGhhdCBjYXJyaWVzIHRoZSBzdGFnZS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjUrXCIsXHJcbiAgICAgICAgcGxhbjogXCJTdGF5IGF0IDcgYW5kIGZpbmlzaCB0aGUgdGhyZWUtc3RhcnMsIHRoZW4gdGFrZSA4IGZvciBZb25lIGFuZCBDYW1pbGxlLiBMZXZlbCA5IGlzIGEgZmlmdGggU2xheWVyIGJvZHksIG5vdCBhIG5ldyBwbGFuLlwiLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3ZpZWdvXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9UaXRhbnNSZXNvbHZlXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfYnJpYXJcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fR3VpbnNvb3NSYWdlYmxhZGVcIiwgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfYW11bXVcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiQ09NQkFUXCIsIFwiRUNPTlwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2FtdW11XCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhcmVuXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2JyaWFyXCIsIHJvdzogMSwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3lvbmVcIiwgcm93OiAxLCBjb2w6IDMgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfY2FtaWxsZVwiLCByb3c6IDEsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rYXluXCIsIHJvdzogMiwgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZpZWdvXCIsIHJvdzogMiwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3lhc3VvXCIsIHJvdzogMiwgY29sOiA0IH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3ZpZWdvXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fQmxvb2R0aGlyc3RlclwiLCBcIlRGVF9JdGVtX1RpdGFuc1Jlc29sdmVcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2JyaWFyXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR3VpbnNvb3NSYWdlYmxhZGVcIiwgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9hbXVtdVwiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLCBcIlRGVF9JdGVtX1NwZWN0cmFsR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV95b25lXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fVGl0YW5zUmVzb2x2ZVwiLCBcIlRGVF9JdGVtX0xhc3RXaGlzcGVyXCIsIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfeWFzdW9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfa2F5blwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9jYW1pbGxlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2dhcmVuXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfdmllZ29cIiwgXCJTRVQxOV9icmlhclwiLCBcIlNFVDE5X2FtdW11XCIsIFwiU0VUMTlfeW9uZVwiLCBcIlNFVDE5X3lhc3VvXCJdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV9rYXluXCIsIFwiU0VUMTlfY2FtaWxsZVwiLCBcIlNFVDE5X2dhcmVuXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogdHdvIG1lbGVlIGNhcnJpZXMgd2l0aCBmdWxsIGl0ZW0gbGluZXMgaXMgdGhlIGRpZmZlcmVuY2UgYmV0d2VlbiBhIHJlcm9sbCBhbmQgYSBib2FyZCBvZiBib2RpZXMuXCIsXHJcbiAgICAgIFwiQ29tYmF0IHNlY29uZCDigJQgdGhlIGNvbXAncyBkYW1hZ2UgaXMgZGVhbHQgaW4gdGhlIGZyb250IHJvd3MsIHNvIGFueXRoaW5nIHRoYXQgbWFrZXMgdGhvc2Ugcm93cyBzdXJ2aXZlIGxvbmdlciBpcyB3b3J0aCBtb3JlIHRoYW4gYSB0aGlyZCBpdGVtLlwiLFxyXG4gICAgICBcIkVjb24gdGhpcmQsIGFuZCBvbmx5IGZyb20gMi0xOiB0aGUgZ29sZCB0aGF0IG1hdHRlcnMgaXMgc3BlbnQgYXQgNy5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgcGF5IG91dCBvbiBhIGJhY2sgbGluZSB0aGlzIGJvYXJkIGRvZXMgbm90IGhhdmUuXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiU2xheWVyIGlzIHRoZSBzZXQncyBtZWxlZSB2ZXJ0aWNhbCwgYW5kIHRoaXMgaXMgaXRzIHJlcm9sbDogZWFjaCBraWxsIGZlZWRzIHRoZSBuZXh0IG9uZS4gT24gMTIgRGVjZW1iZXIgVEZUIEFjYWRlbXkgaGFzIFNsYXllciBWaWVnbyBhdCBCLCBhbmQgbm8gb3RoZXIgbGl2ZSBsaXN0IGxldHRlcnMgdGhlIGJvYXJkLiBDb25zZW5zdXMgMi4wMCwgQi5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiUm9sbCBhdCA3IGZvciBWaWVnbywgQnJpYXIgYW5kIEFtdW11LCBhbmQgdHJlYXQgWW9uZSBhbmQgQ2FtaWxsZSBhcyB0aGUgc2Vjb25kIHdhdmUgb25jZSB0aGUgc3RhcnMgYXJlIGRvbmUuIFZpZWdvIHRha2VzIHRoZSBtZWxlZSBicnVpc2VyIGxpbmUgYW5kIGlzIHRoZSBwcmltYXJ5OyBCcmlhciB0YWtlcyBhdHRhY2sgc3BlZWQgYW5kIHRoZSBzYW1lIHN1cnZpdmFiaWxpdHksIGJlY2F1c2Ugc2hlIGhhcyB0byBsaXZlIGxvbmcgZW5vdWdoIGZvciB0aGUgU2xheWVyIHJlc2V0cyB0byBtYXR0ZXI7IEFtdW11IGhvbGRzIHRoZSB0YW5rIGl0ZW1zIGFuZCBpcyB0aGUgZnJvbnQgdGhlIHdob2xlIGJvYXJkIHN0YW5kcyBiZWhpbmQuIFlhc3VvLCBLYXluIGFuZCBHYXJlbiBhcmUgdGhlIFNsYXllciBib2RpZXMgdGhhdCBtYWtlIHRoZSB0cmFpdCBsZWdhbC5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJSb2xsaW5nIGF0IDYgZm9yIGEgdGhyZWUtY29zdCBpcyB0aGUgZmlyc3QgbWlzdGFrZSDigJQgdGhlIHBvb2wgYXQgNyBpcyB3aGVyZSBWaWVnbyBpcyBmb3VuZC4gVGhlIHNlY29uZCBpcyBpdGVtaXNpbmcgWW9uZSBiZWZvcmUgQnJpYXIsIHdobyBpcyB0aGUgc2Vjb25kIGRhbWFnZSBzb3VyY2UgdGhlIGJvYXJkIGFjdHVhbGx5IG5lZWRzLiBUaGUgdGhpcmQgaXMgY2hhc2luZyBsZXZlbCA5IHdpdGggYSBvbmUtc3RhciBWaWVnbzogdGhlIGJvYXJkJ3Mgd2luIGNvbmRpdGlvbiBpcyB0aGUgdGhyZWUtc3RhciwgYW5kIGxldmVscyBidXkgYm9kaWVzIGl0IGNhbm5vdCB1c2UuXCIsXHJcbiAgICB9LFxyXG4gICAgc3RhdHM6IG51bGwsXHJcbiAgICBwdWJsaXNoZWQ6IHRydWUsXHJcbiAgICB1cGRhdGVkQXQ6IFwiMjAyNi0xMi0yNlwiLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgc2x1ZzogXCJqYXp6LWZyb250bGluZVwiLFxyXG4gICAgbmFtZTogXCJKYXp6IEZyb250bGluZVwiLFxyXG4gICAgdGllcjogXCJCXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDIuMzMsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKEphenogSmlueClcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKEphenogSmlueClcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChKYXp6IEZ1c2lvbilcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOVwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJIYXJkXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIkEgd2lkZSBsZXZlbC05IEphenogYm9hcmQ6IEdhbGlvLCBLJ1NhbnRlIGFuZCBUaHJlc2ggaG9sZCB0aGUgZnJvbnQgd2hpbGUgTWVsIGFuZCBMdWNpYW4gY2FycnksIGFuZCB0aGUgNy1jb3N0IFNtZWVjaCBhcnJpdmVzIG9uY2UgdGhlIGJvYXJkIGhhcyBlbm91Z2ggYWN0aXZlIHRyYWl0cy5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgOCBvbiA0LTIsIHRoZW4gOSBmb3IgU21lZWNoLiBSb2xsIGF0IDggb25seSBmb3IgTWVsLCBLJ1NhbnRlIGFuZCB0aGUgZnJvbnQgcm93OyB0aGUgZ29sZCBhZnRlciB0aGF0IGJlbG9uZ3MgdG8gbGV2ZWwgOSwgYmVjYXVzZSBTbWVlY2ggaXMgYSBDaGFzZSB1bmxvY2sgYW5kIG5vdCBhIHNob3AgdW5pdC5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgY2FuIHJlYWNoIDkgd2l0aCBoZWFsdGg6IFNtZWVjaCBpcyB1bmxvY2tlZCBieSBoaXMgQ2hhc2UgcXVlc3QgYXQgbGV2ZWwgOSwgc28gdGhlIGJvYXJkIHdpdGhvdXQgaGltIGlzIGEgbGV2ZWwtOCBib2FyZCB3aXRoIG9uZSBjYXJyeS5cIixcclxuICAgICAgXCJNZWwgb3IgTHVjaWFuIGlzIHR3by1zdGFyIGJ5IDQtMiDigJQgdGhlIGZyb250IGZvdXIgdW5pdHMgZGVhbCBhbG1vc3Qgbm8gZGFtYWdlLCBhbmQgb25lIHVwZ3JhZGVkIGNhcnJ5IGlzIHdoYXQga2VlcHMgdGhlIGJvYXJkIGFsaXZlIHRvIDkuXCIsXHJcbiAgICAgIFwiWW91IGNhbiBob2xkIHRocmVlIEphenogdW5pdHMgd2l0aG91dCBjdXR0aW5nIHRoZSBmcm9udCBsaW5lOiBHYWxpbywgTHVjaWFuIGFuZCBCYXJkIGFyZSB0aGUgY2hlYXAgdGhyZWUsIGFuZCBTbWVlY2ggaXMgdGhlIGZvdXJ0aCBvbmx5IGFmdGVyIHRoZSB1bmxvY2suXCIsXHJcbiAgICBdLFxyXG4gICAgYWJhbmRvbjoge1xyXG4gICAgICB3aGVuOiBcIllvdSBhcmUgYXQgOCB3aXRoIHVuZGVyIDMwIGdvbGQgYW5kIGZld2VyIHRoYW4gdGhyZWUgSmF6eiB1bml0cy5cIixcclxuICAgICAgaW5zdGVhZDpcclxuICAgICAgICBcIkNsYXNzaWMgSmhpbiDigJQgYSBsZXZlbC04IGJvYXJkIHRoYXQgcmVhY2hlcyB0d28gY2FycmllcyB3aXRob3V0IGEgNy1jb3N0IHVubG9jay5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaGUgYm9hcmQgaXMgZnJvbnQtbG9hZGVkOiBHYWxpbywgSydTYW50ZSwgVGhyZXNoIGFuZCBOYXN1cyBhcmUgYWxsIGZyb250IGxpbmUsIGFuZCBiZWZvcmUgTWVsIGlzIGl0ZW1pc2VkIHRoZXJlIGlzIG5vdGhpbmcgYmVoaW5kIHRoZW0uIEluIG91ciBvd24gY3Jhd2wgdGhlIEdhbGlvICsgU21lZWNoIGJvYXJkcyBhdmVyYWdlIDMuMTMgYW5kIHdpbiAyNS4zJSBvdmVyIDQsNjUzIGJvYXJkcywgYW5kIHRoZSBzdWJzZXQgdGhhdCBhbHNvIGhvbGRzIE1lbCBpcyBiZXR0ZXIgYXQgMy4wMiBvdmVyIDMsNDg4IOKAlCBzbyB0aGUgZm91cnRoIHNsb3QgaXMgZG9pbmcgcmVhbCB3b3JrLiBBIHZlcnNpb24gdGhhdCBtaXNzZXMgTWVsIGlzIGEgd2FsbCwgbm90IGEgY29tcC5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiMlwiLFxyXG4gICAgICAgIHBsYW46IFwiVGFrZSBSb2Qgb3IgR2xvdmVzIGZpcnN0LCBob2xkIEdhbGlvLCBMdWNpYW4gYW5kIEJhcmQsIGFuZCBsZXZlbCBvbiBjdXJ2ZS4gVGhlIHN0YWdlLTIgYm9hcmQgaXMgYSBmcm9udCBsaW5lIHBsdXMgd2hhdGV2ZXIgZGFtYWdlIHlvdSBvd247IGl0IGlzIG5vdCBtZWFudCB0byB3aW4uXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCIzXCIsXHJcbiAgICAgICAgcGxhbjogXCI2IG9uIDMtMiBhbmQgZG8gbm90IHJvbGwuIFNsYW0gYSB0YW5rIGl0ZW0gb24gR2FsaW8g4oCUIGhlIGlzIHRoZSBvbmx5IGJvZHkgYmV0d2VlbiB0aGUgY2FycmllcyBhbmQgdGhlIGZpZ2h0IHVudGlsIEsnU2FudGUgYXJyaXZlcy5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjRcIixcclxuICAgICAgICBwbGFuOiBcIjggb24gNC0yLCByb2xsIGZvciBNZWwsIEsnU2FudGUgYW5kIHRoZSBmcm9udCByb3csIGFuZCBzdG9wIHdoZW4gTWVsIGlzIHR3by1zdGFyLiBEbyBub3Qgcm9sbCBmb3IgU21lZWNoOiBoZSBpcyBub3QgaW4gdGhlIHBvb2wuXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBzdGFnZTogXCI1K1wiLFxyXG4gICAgICAgIHBsYW46IFwiOSBmb3IgU21lZWNoIG9uY2UgdGhlIGJvYXJkIGhhcyBlbm91Z2ggbm9uLXVuaXF1ZSB0cmFpdHMgZm9yIGhpcyBDaGFzZSBxdWVzdC4gVW50aWwgaGUgbGFuZHMsIHRoZSBib2FyZCBpcyBNZWwgYW5kIEx1Y2lhbiBiZWhpbmQgR2FsaW8sIGFuZCBldmVyeSBleHRyYSB0cmFpdCBvbiB0aGUgYm9hcmQgaXMgYm90aCBhIEphenogc3RhdCBhbmQgcHJvZ3Jlc3MgdG93YXJkIHRoZSB1bmxvY2suXCIsXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9tZWxcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIiwgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIiwgXCJURlRfSXRlbV9CbHVlQnVmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9rc2FudGVcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiQ09NQkFUXCIsIFwiRUNPTlwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhbGlvXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2tzYW50ZVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9uYXN1c1wiLCByb3c6IDAsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90aHJlc2hcIiwgcm93OiAwLCBjb2w6IDYgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsIHJvdzogMSwgY29sOiA2IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X21lbFwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sdWNpYW5cIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYmFyZFwiLCByb3c6IDMsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV92bGFkaW1pclwiLCByb3c6IDMsIGNvbDogNiB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9nYWxpb1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLCBcIlRGVF9JdGVtX1NwZWN0cmFsR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X25hc3VzXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3RocmVzaFwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3NtZWVjaFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21lbFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fQmx1ZUJ1ZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbHVjaWFuXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3ZsYWRpbWlyXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2JhcmRcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXHJcbiAgICAgIFwiU0VUMTlfZ2FsaW9cIixcclxuICAgICAgXCJTRVQxOV9zbWVlY2hcIixcclxuICAgICAgXCJTRVQxOV9tZWxcIixcclxuICAgICAgXCJTRVQxOV9sdWNpYW5cIixcclxuICAgICAgXCJTRVQxOV9rc2FudGVcIixcclxuICAgIF0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X2JhcmRcIiwgXCJTRVQxOV90aHJlc2hcIiwgXCJTRVQxOV9uYXN1c1wiLCBcIlNFVDE5X3ZsYWRpbWlyXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogTWVsIGFuZCBTbWVlY2ggYm90aCB3YW50IGEgY29tcGxldGVkIHRocmVlLWl0ZW0gc2V0LCBhbmQgdGhlIGJvYXJkIGhhcyBvbmx5IHR3byBkYW1hZ2UgdW5pdHMuXCIsXHJcbiAgICAgIFwiQ29tYmF0IHNlY29uZCDigJQgSmF6eiBhbHJlYWR5IGdpdmVzIHRoZSB0ZWFtIEhlYWx0aCBhbmQgRGFtYWdlIEFtcCBmb3IgZWFjaCBhY3RpdmUgdHJhaXQsIGFuZCBhIGNvbWJhdCBhdWdtZW50IG11bHRpcGxpZXMgYSBib2FyZCB0aGF0IGlzIHdpZGUgaW4gdHJhaXRzLlwiLFxyXG4gICAgICBcIkVjb24gdGhpcmQsIGJlY2F1c2UgdGhlIGNvbXAncyByZWFsIGNvc3QgaXMgcmVhY2hpbmcgOSBmb3IgU21lZWNoLlwiLFxyXG4gICAgICBcIkRvIG5vdCB0YWtlIGFuIGF1Z21lbnQgdGhhdCBuZWVkcyBhIHRyYWl0IHRoZSBib2FyZCBjYW5ub3Qga2VlcCBhY3RpdmUgYXQgOS5cIixcclxuICAgIF0sXHJcbiAgICBub3Rlczoge1xyXG4gICAgICB3aHlOb3c6XHJcbiAgICAgICAgXCJKYXp6IHBheXMgdGhlIHRlYW0gSGVhbHRoIGFuZCBEYW1hZ2UgQW1wIGZvciBlYWNoIGFjdGl2ZSB0cmFpdCBleGNlcHQgdW5pcXVlcywgc28gYSBib2FyZCB0aGF0IGlzIHdpZGUgaW4gdHJhaXRzIGdldHMgc3Ryb25nZXIgd2l0aG91dCBhIHZlcnRpY2FsLiBTbWVlY2ggaXMgdGhlIHNldCdzIEphenogNy1jb3N0IGFuZCBpcyB1bmxvY2tlZCBieSBoaXMgQ2hhc2UgcXVlc3Qg4oCUIGVub3VnaCBub24tdW5pcXVlIHRyYWl0cyBhY3RpdmUsIGF0IGxldmVsIDkg4oCUIHdoaWNoIGlzIHRoZSBzYW1lIHRyYWl0IGNvdW50IEphenogcGF5cyBmb3IsIHNvIHRoZSBib2FyZCBidWlsZHMgd2lkZSBpbnN0ZWFkIG9mIHRhbGwuIFRoZSAxMiBEZWNlbWJlciByZWFkIGhhcyBubyBsZXR0ZXIgZm9yIHRoaXMgZXhhY3QgdW5pdCBsaXN0OiBNb2JhbHl0aWNzIGxldHRlcnMgSmF6eiBGdXNpb24gKEppbngsIE1lbCwgU2h5dmFuYSwgU21lZWNoLCBHYWxpbywgQW5uaWUsIEx1Y2lhbiwgU2V0dCwgRWxpc2UsIFl1bmFyYSkgYW5kIFRGVCBBY2FkZW15IGxldHRlcnMgSmF6eiBKaW54IFl1dW1pIChNZWwsIFl1dW1pLCBKaW54LCBTbWVlY2gpIOKAlCBkaWZmZXJlbnQgYm9hcmRzLCBzbyB0aGUgY2FyZCBwcmludHMgbm8gbGV0dGVyLiBUaGUgY29tcCBpcyBoZXJlIG9uIG91ciBvd24gY3Jhd2w6IDQsNjUzIGJvYXJkcyB3aXRoIEdhbGlvIGFuZCBTbWVlY2gsIGF2ZXJhZ2UgMy4xMyBhbmQgMjUuMyUgd2lucywgc2V0IDE5IHBhdGNoIDE5LjEgb24gRVVXIGFuZCBLUiwgbWVhc3VyZWQgMTMgRGVjZW1iZXIgMjAyNi5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiUGxheSBpdCBhcyBhIHdpZGUgYm9hcmQsIG5vdCBhIHZlcnRpY2FsLiBHYWxpbywgSydTYW50ZSwgVGhyZXNoIGFuZCBOYXN1cyBob2xkIHRoZSBmcm9udDsgTWVsIHRha2VzIHRoZSBjYXN0ZXIgaXRlbXMgYW5kIGlzIHRoZSBwcmltYXJ5IGRhbWFnZTsgTHVjaWFuIGFuZCBCYXJkIGFyZSB0aGUgc2Vjb25kIGFuZCB0aGlyZCBKYXp6IGJvZGllcyBhbmQgYWxzbyBhZGQgSGl0bWFrZXIsIEVuY29yZSBhbmQgU3dpZnRzdHJpa2VyIGZvciBKYXp6IHRvIGNvdW50LiBTbWVlY2ggZ29lcyBvbiB0aGUgZWRnZSBvZiB0aGUgc2Vjb25kIHJvdyBvbmNlIGhpcyBxdWVzdCBjb21wbGV0ZXMg4oCUIGhlIGlzIHRoZSBtZWxlZSB0aHJlYXQgdGhhdCBwdW5pc2hlcyBhbnl0aGluZyB0aGF0IHdhbGtzIHBhc3QgdGhlIGZyb250IGxpbmUuIFRocmVlIEphenogaXMgdGhlIGJyZWFrcG9pbnQgdGhlIGxldmVsLTggYm9hcmQgY2FuIGhvbGQ7IHRoZSBmb3VydGggYm9keSBpcyBTbWVlY2gsIGFuZCBoZSBhcnJpdmVzIGF0IDkuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiUm9sbGluZyBhdCA4IGZvciBTbWVlY2ggaXMgdGhlIGZpcnN0IG1pc3Rha2U6IGhlIGlzIG5vdCBpbiB0aGUgc2hvcCwgYW5kIHRoZSBnb2xkIGlzIG5lZWRlZCBmb3IgbGV2ZWwgOS4gVGhlIHNlY29uZCBpcyBpdGVtaXNpbmcgTHVjaWFuIGJlZm9yZSBNZWwg4oCUIEx1Y2lhbiBpcyBhIHR3by1jb3N0IEphenogYm9keSwgYW5kIE1lbCBpcyB0aGUgdW5pdCB0aGUgYm9hcmQncyBkYW1hZ2UgcnVucyB0aHJvdWdoLiBUaGUgdGhpcmQgaXMga2VlcGluZyBhIG5hcnJvdyBib2FyZDogSmF6eiBwYXlzIHBlciBhY3RpdmUgdHJhaXQsIHNvIGN1dHRpbmcgQmFyZCBmb3IgYSBzZWNvbmQgY29weSBvZiBhIHVuaXQgYWxyZWFkeSBmaWVsZGVkIHRyYWRlcyByZWFsIHN0YXRzIGZvciBub3RoaW5nLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIC4uLnNldDE5TmV3Q29tcHMsXHJcbl07XHJcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQUEsSUFBQUEsY0FBQSxHQUFBQyxPQUFBO0FBR0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxNQUFNQyxVQUFrQixHQUFBQyxPQUFBLENBQUFELFVBQUEsR0FBRyxDQUNoQztFQUNFRSxJQUFJLEVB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