import type { Comp } from "./types";

/**
 * SET 19 COMPS — live read 2026-12-12; Set 19 is live on patch 19.1 since 2026-12-02.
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
export const set19Comps: Comp[] = [
  {
    slug: "full-potencial-kda",
    name: "Full Potencial K/DA",
    tier: "C",
    consensus: {
      score: 0,
      sources: [],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "K/DA counts total star levels rather than bodies, so three three-star one-costs reach the trait's first breakpoint on their own — the cheapest vertical in the set.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then stop at 6 and roll above 50 gold for Lillia, Neeko and Gragas until all three are three-star. Go to 8 only after the reroll is done.",
    preconditions: [
      "You have at least two copies each of Lillia and Neeko before 3-2 — the comp's breakpoint is stars, not units.",
      "You are the only K/DA reroll in the lobby; three one-costs contested by two players do not both finish.",
      "You can hold at 6 without bleeding out, which means a functional frontline by 3-5.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold and Lillia is still one-star.",
      instead:
        "Pentakill Reroll — the same reroll shape with cheaper upgrades and a melee carry that does not need three stars to function.",
    },
    counterCase:
      "K/DA's breakpoints are sums of star levels, so a comp that misses three-stars has paid the cost of a reroll without reaching the trait. The S belongs to the finished board, not to the attempt: two three-stars is a B board at best, and the comp has no way to convert gold into stars once the pool is thin.",
    stages: [
      {
        stage: "2",
        plan: "Hold Lillia, Neeko and Gragas; take Gloves or Tear first. Level 4 only if it adds a body — the stage-2 board is three K/DA units and a tank.",
      },
      {
        stage: "3",
        plan: "6 on 3-2, then stop levelling. Roll above 50 gold; every copy of Lillia, Neeko and Gragas is a star level toward the breakpoint.",
      },
      {
        stage: "4",
        plan: "Stay at 6 and keep rolling above 50 until all three are three-star. Do not level to 'stabilise' — the board is the reroll.",
      },
      {
        stage: "5+",
        plan: "8 for Akali and Ahri once the three-stars are done, and 9 only if the pool is dry and the board is already winning.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_neeko",
        chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff", "TFT_Item_HextechGunblade"],
      },
      {
        unitId: "SET19_gragas",
        chain: ["TFT_Item_WarmogsArmor", "TFT_Item_NightHarvester", "TFT_Item_GargoyleStoneplate"],
      },
      {
        unitId: "SET19_lillia",
        chain: ["TFT_Item_ThiefsGloves"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_gragas", row: 0, col: 1 },
      { unitId: "SET19_garen", row: 0, col: 2 },
      { unitId: "SET19_leona", row: 0, col: 3 },
      { unitId: "SET19_akali-kda", row: 0, col: 4 },
      { unitId: "SET19_lillia", row: 1, col: 5 },
      { unitId: "SET19_neeko", row: 3, col: 0 },
      { unitId: "SET19_ahri", row: 3, col: 2 },
      { unitId: "SET19_yuumi", row: 3, col: 4 },
      { unitId: "SET19_alune", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_lillia",
        star: 3,
        items: ["TFT_Item_ThiefsGloves"],
      },
      {
        id: "SET19_neeko",
        star: 3,
        items: ["TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff", "TFT_Item_HextechGunblade"],
      },
      {
        id: "SET19_gragas",
        star: 3,
        items: ["TFT_Item_WarmogsArmor", "TFT_Item_NightHarvester", "TFT_Item_GargoyleStoneplate"],
      },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_akali-kda", star: 2, items: [] },
      { id: "SET19_yuumi", star: 2, items: [] },
      { id: "SET19_ahri", star: 2, items: [] },
      { id: "SET19_alune", star: 2, items: [] },
      { id: "SET19_garen", star: 2, items: [] },
    ],
    coreUnits: ["SET19_lillia", "SET19_neeko", "SET19_gragas", "SET19_akali-kda", "SET19_ahri"],
    flexUnits: ["SET19_leona", "SET19_yuumi", "SET19_alune", "SET19_garen"],
    augments: [
      "Items first: Neeko needs a completed three-item set to justify a three-star reroll.",
      "Econ second, because the reroll is the plan and every roll saved is a copy earned.",
      "A combat augment for the front row is the third priority — Gragas is the wall.",
      "Do not take an augment that pays out on a trait breakpoint the star sum does not reach.",
    ],
    notes: {
      whyNow:
        "K/DA counts star levels rather than bodies, so three three-star one-costs reach the first breakpoint without a four-cost — the cheapest vertical in the set. The 12 December read letters no board with Lillia, Neeko and Gragas as its carries: Mobalytics has K/DA World Tour and tactics.tools has K/DA Qiyana and Evelynn, and both are different unit lists. A letter for other units is not a letter for this board, so the card prints none.",
      howToPlay:
        "Park at 6 and reroll. Lillia and Neeko are the two that matter; Gragas is the third star and the frontline. Neeko takes the caster items because she is the only unit on the board that converts gold into damage, and Gragas takes Night Harvester and Gargoyle's so the wall survives long enough for her to cast twice. Akali, Ahri and the rest are bodies until the reroll is finished.",
      mistakes:
        "Levelling past 6 before the three-stars is the mistake the comp cannot survive. The second is spreading copies across all three units when one of them is contested — finish the one nobody else holds. The third is itemising a four-cost you found at 8 before Neeko, whose star level is the win condition.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "hyperpop-reroll",
    name: "Hyperpop Reroll",
    tier: "S",
    consensus: {
      score: 4,
      sources: [{ source: "Mobalytics (Hype Train)", tier: "S" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Slow roll",
    difficulty: "Easy",
    summary:
      "A level-5 slow roll for Seraphine and Ziggs, behind a Kobuko wall, that buys three-stars instead of levels while its unlocks come online.",
    leveling:
      "Level 4 on 2-1, 5 on 2-5, then slow roll above 50 gold for Seraphine, Ziggs and Kobuko. Do not level to 6 until at least two of them are three-star or the pool is dry; then go 8 for Teemo, Garen and Swain. The board is finished at 8, not 9.",
    preconditions: [
      "Seraphine or Ziggs is two-star before 3-2; the comp's damage is the pair, and a level-5 roll with neither is a lost stage.",
      "Kobuko is uncontested or you already hold three copies — he is the only Hyperpop frontline, and a contested Kobuko means no wall.",
      "You accept staying at 5 while the lobby levels: the board wins by having three-stars when everyone else has levels.",
    ],
    abandon: {
      when: "You are at 5 with under 30 gold and neither Seraphine nor Ziggs is two-star.",
      instead:
        "Full Potencial K/DA — a level-6 reroll that also counts stars, but its one-costs are cheaper to finish than two two-cost Hyperpop carries.",
    },
    counterCase:
      "Hyperpop is a level-5 reroll with two two-cost carries, so a lobby that holds Seraphine and Ziggs leaves a board of one-stars behind a Kobuko. There is no level-8 pivot: Teemo and Swain are the cap-out, not a second plan.",
    stages: [
      {
        stage: "2",
        plan: "Take Tear or Rod first, hold every Hyperpop unit and level to 4 on 2-1. The stage-2 board is Kobuko in front of Seraphine and Ziggs; it is not meant to win, only to hold health.",
      },
      {
        stage: "3",
        plan: "5 on 2-5 and slow roll above 50. Do not level to 6 on 3-2 — the comp's whole economy is the level-5 pool. Slam Shojin's on Seraphine as soon as she is two-star.",
      },
      {
        stage: "4",
        plan: "Stay at 5 and keep rolling for Seraphine, Ziggs and Kobuko. Go to 6 only when two of the three are three-star, then take the free levels and add Lulu and Tristana.",
      },
      {
        stage: "5+",
        plan: "8 for Teemo, Garen and Swain. Teemo is the Hyperpop cap-out — his Hype Man trait banks extra Hype whenever a Hyperpop champion deals or takes damage — and level 9 adds bodies, not a new board.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_seraphine",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"],
      },
      {
        unitId: "SET19_ziggs",
        chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_HextechGunblade"],
      },
      {
        unitId: "SET19_kobuko",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_kobuko", row: 0, col: 1 },
      { unitId: "SET19_garen", row: 0, col: 3 },
      { unitId: "SET19_swain", row: 0, col: 5 },
      { unitId: "SET19_seraphine", row: 1, col: 2 },
      { unitId: "SET19_ziggs", row: 3, col: 0 },
      { unitId: "SET19_lulu", row: 3, col: 2 },
      { unitId: "SET19_tristana", row: 3, col: 4 },
      { unitId: "SET19_teemo", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_seraphine",
        star: 3,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"],
      },
      {
        id: "SET19_ziggs",
        star: 3,
        items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_HextechGunblade"],
      },
      {
        id: "SET19_kobuko",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      { id: "SET19_lulu", star: 3, items: [] },
      { id: "SET19_tristana", star: 3, items: [] },
      {
        id: "SET19_teemo",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"],
      },
      { id: "SET19_garen", star: 2, items: [] },
      { id: "SET19_swain", star: 2, items: [] },
    ],
    coreUnits: [
      "SET19_seraphine",
      "SET19_ziggs",
      "SET19_kobuko",
      "SET19_lulu",
      "SET19_tristana",
    ],
    flexUnits: ["SET19_teemo", "SET19_garen", "SET19_swain"],
    augments: [
      "Items first: Seraphine and Ziggs both want a completed three-item set, and the reroll only pays if they have one.",
      "Econ second — the board is bought at level 5, so every roll saved is a copy of Seraphine or Ziggs.",
      "One combat augment for the front row; Kobuko is the only unit standing between the carries and the fight.",
      "Do not take an augment that needs a breakpoint the level-5 board cannot reach.",
    ],
    notes: {
      whyNow:
        "Hyperpop is where the set's unlock mechanic bites: Kobuko and Teemo are unlocks that pay the board for holding the trait, which is why this is a level-5 reroll for Ziggs. On 12 December Mobalytics keeps Hype Train at S, and it is the only live list with a letter for the board: TFT Academy no longer lists Hyperpop and tactics.tools opens with Bodyguard Jax. Consensus 4.00, S, on one source — the card says one source because there is one.",
      howToPlay:
        "Park at 5 and roll. Kobuko holds the front with Gargoyle's, Warmog's and a Spectral Gauntlet; Seraphine takes Shojin's, a Jeweled Gauntlet and Morellonomicon and is the primary caster; Ziggs takes the attack-speed line and is the second damage source. Lulu and Tristana are bodies that finish the trait, and Teemo at 8 is the unit the whole reroll is paying for.",
      mistakes:
        "Levelling to 6 on 3-2 is the mistake that ends the game: the pool at 5 is the comp. The second is itemising Ziggs before Seraphine, whose three-star comes first and whose cast is what the board is built around. The third is chasing Teemo at 8 while Seraphine is still two-star — the five-cost is the cap-out, not a substitute for the reroll.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "prodigy-malzahar",
    name: "Prodigy Malzahar",
    tier: "B",
    consensus: {
      score: 2,
      sources: [{ source: "TFT Academy (Malzahar Prodigy)", tier: "B" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Slow roll",
    difficulty: "Medium",
    summary:
      "A level-7 slow roll for three-cost Malzahar, with a two-piece Juggernaut front and the 7-cost Baron Nashor as the second damage source.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 7 on 4-1 and slow roll above 50 for Malzahar, Ekko and Braum. Do not go 8 until Malzahar is three-star or the pool is gone; the level after that is 9, not 8, because Baron Nashor takes two team slots. Baron comes from the Composer unlock, not the shop.",
    preconditions: [
      "You hold two Malzahar before 4-1; he is the only unit on the board that turns gold into damage, and a level-7 roll without him is a Juggernaut board with no carry.",
      "The Composer unlock is reachable — collect all five Mystical Instruments and deal the required damage with your strongest Malzahar, which is what unlocks the 7-cost Baron Nashor. He is the board's second threat, not a shop unit, and he takes two team slots.",
      "You are not contesting a second Prodigy player for Ekko and Neeko, both of which the board wants upgraded.",
    ],
    abandon: {
      when: "You are at 7 with under 30 gold, Malzahar is one-star and two other players hold copies.",
      instead:
        "Classic Jhin — a level-8 board with two ranged carries, which does not need a three-cost three-star to function.",
    },
    counterCase:
      "Without Baron Nashor the board is a single-carry shell: Malzahar's damage is real, but a Juggernaut front with one caster behind it loses to anything that reaches the back line. The 7-cost is the difference between a top-4 and a win, and its unlock is a commitment made over the whole game.",
    stages: [
      {
        stage: "2",
        plan: "Take Rod or Tear, hold Malzahar and Neeko, level on curve. The stage-2 board is Braum and Neeko in front of whatever caster you have.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and do not roll. Slam Shojin's on Alune if you already have her; otherwise hold components for Malzahar rather than spending them on a unit you will sell.",
      },
      {
        stage: "4",
        plan: "7 on 4-1 with 50+ gold, roll for Malzahar, Ekko and Braum. Stop when Malzahar is two-star and the front row is upgraded.",
      },
      {
        stage: "5+",
        plan: "Stay at 7 and finish the three-stars, then 9 for Baron Nashor and Dr. Mundo — Baron occupies two team slots, so the complete board needs level 9. The board's second damage source is the 7-cost; everything after it is a body.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_malzahar",
        chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"],
      },
      {
        unitId: "SET19_baron-nashor",
        chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_alune",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"],
      },
      {
        unitId: "SET19_ekko",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_ekko", row: 0, col: 1 },
      { unitId: "SET19_braum", row: 0, col: 3 },
      { unitId: "SET19_baron-nashor", row: 0, col: 5 },
      { unitId: "SET19_neeko", row: 1, col: 2 },
      { unitId: "SET19_dr-mundo", row: 1, col: 4 },
      { unitId: "SET19_malzahar", row: 3, col: 0 },
      { unitId: "SET19_alune", row: 3, col: 2 },
      { unitId: "SET19_lux", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_malzahar",
        star: 3,
        items: ["TFT_Item_JeweledGauntlet", "TFT_Item_RabadonsDeathcap", "TFT_Item_PowerGauntlet"],
      },
      {
        id: "SET19_ekko",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        id: "SET19_alune",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"],
      },
      {
        id: "SET19_baron-nashor",
        star: 2,
        items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      { id: "SET19_braum", star: 3, items: [] },
      { id: "SET19_neeko", star: 3, items: [] },
      { id: "SET19_lux", star: 2, items: [] },
      { id: "SET19_dr-mundo", star: 2, items: [] },
    ],
    coreUnits: [
      "SET19_malzahar",
      "SET19_ekko",
      "SET19_alune",
      "SET19_baron-nashor",
      "SET19_braum",
    ],
    flexUnits: ["SET19_dr-mundo", "SET19_lux", "SET19_neeko"],
    augments: [
      "Items first: Malzahar needs three completed items before the roll is worth it, and Ekko needs a real tank line.",
      "Combat second — the Juggernaut front converts stats into time, which is all a single-carry board needs.",
      "Econ third, and only from 2-1; the gold that matters is spent at 7.",
      "Skip augments that pay out on a trait breakpoint the board does not reach.",
    ],
    notes: {
      whyNow:
        "Prodigy is the set's mana engine, and Malzahar is its three-cost engine: five Prodigies give the team Mana Regen and heal the lowest-Health ally for a share of Prodigy ability damage. On 12 December TFT Academy has Malzahar Prodigy at B, and no other live list letters this board. Consensus 2.00, B. It is also the only board here that carries a 7-cost unlock: Baron Nashor takes two team slots, so the finished board is a level-9 board.",
      howToPlay:
        "Roll at 7 for Malzahar and Ekko, and treat Braum as the third star that makes the front legal. Malzahar takes a Jeweled Gauntlet, Rabadon's and a Guardbreaker and is the only unit that has to be itemised; Alune holds Shojin's and the second Prodigy item line; Ekko takes the tank items because he and Braum are the board's two Juggernauts, and that pair is what gives the front its Durability. Neeko and Lux are Prodigy bodies, and Baron Nashor is the second threat once the Composer unlock completes.",
      mistakes:
        "Rolling at 6 for Malzahar is the first mistake — the pool at 7 is where a three-cost is found. The second is itemising Alune before Malzahar, who is the carry the comp is named for. The third is treating Baron Nashor as optional: without the 7-cost the board has one damage source, and a single dive ends the fight.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "full-ionic-spark",
    name: "Full Ionic Spark",
    tier: "C",
    consensus: {
      score: 1,
      sources: [{ source: "TFT Academy (Ionic Spark)", tier: "C" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "Seven Ionic Spark bodies with Jinx behind them, using the trait's permanent consumable upgrade — the longer the seven-piece stays on the board, the more it is worth.",
    leveling:
      "Level 4 on 2-1, 5 on 2-5, 6 on 3-2, 8 on 4-2 with gold to roll. The trait is fielded and finished at 8; level 9 adds Gwen and a second Frontman, not a new board.",
    preconditions: [
      "Ionic Spark has at least three units in your opener — the trait is the stat engine and there is no substitute for it.",
      "Jinx has a Bow or Sword before 4-2; she is the only unit on the board built to convert items into damage.",
      "You are not competing with a second Ionic Spark player for Elise and Annie, both of which the board wants upgraded.",
    ],
    abandon: {
      when: "You are at 6 with fewer than four Ionic Spark units and Jinx is still one-star.",
      instead:
        "Classic Jhin — a level-8 board with a single ranged carry that does not need a vertical to function.",
    },
    counterCase:
      "Seven Ionic Spark is the point of the comp, not a bonus: at six bodies the trait is a stat line, and the board has no second threat behind Jinx. If the seventh unit is not reachable at 8, this is not an A-tier board.",
    stages: [
      {
        stage: "2",
        plan: "Hold every Ionic Spark unit, level on curve, take Bow or Sword first. Level 4 only if it adds a body; the stage-2 board is three Ionic Spark units and nothing else.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and do not roll. Slam Gargoyle's on Elise — she is the frontline the whole trait stands behind — and let Yunara hold Jinx's items until Jinx arrives.",
      },
      {
        stage: "4",
        plan: "8 on 4-2, roll for Jinx and for the fifth, sixth and seventh Ionic Spark units. Stop when the seven-piece is fielded and the frontline is upgraded.",
      },
      {
        stage: "5+",
        plan: "Level 9 only for Gwen, who is unlocked by cheering as an Ionic Spark fan, and for the second Frontman. The trait's upgrade is already permanent; there is no reason to hold gold at 8.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_jinx",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet"],
      },
      {
        unitId: "SET19_shyvana",
        chain: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_SpectralGauntlet"],
      },
      {
        unitId: "SET19_aurora",
        chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_elise", row: 0, col: 1 },
      { unitId: "SET19_taric", row: 0, col: 2 },
      { unitId: "SET19_shyvana", row: 0, col: 3 },
      { unitId: "SET19_zac", row: 0, col: 4 },
      { unitId: "SET19_gwen", row: 1, col: 5 },
      { unitId: "SET19_jinx", row: 3, col: 0 },
      { unitId: "SET19_graves", row: 3, col: 2 },
      { unitId: "SET19_aurora", row: 3, col: 4 },
      { unitId: "SET19_miss-fortune", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_shyvana",
        star: 2,
        items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_SpectralGauntlet"],
      },
      {
        id: "SET19_jinx",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_PowerGauntlet"],
      },
      {
        id: "SET19_aurora",
        star: 2,
        items: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"],
      },
      { id: "SET19_elise", star: 2, items: [] },
      { id: "SET19_taric", star: 2, items: [] },
      { id: "SET19_zac", star: 2, items: [] },
      { id: "SET19_gwen", star: 2, items: [] },
      { id: "SET19_graves", star: 2, items: [] },
      { id: "SET19_miss-fortune", star: 2, items: [] },
    ],
    coreUnits: ["SET19_shyvana", "SET19_jinx", "SET19_aurora", "SET19_elise", "SET19_taric"],
    flexUnits: [
      "SET19_zac",
      "SET19_gwen",
      "SET19_graves",
      "SET19_miss-fortune",
    ],
    augments: [
      "Item augments first: Jinx needs a real three-item set, and the frontline wants a second completed tank item.",
      "One combat augment is enough — the trait already supplies stats, and a second damage augment does nothing for a board whose damage is one unit.",
      "Econ only if it arrives at 2-1, because everything that matters is bought at 8.",
      "Do not take an augment that requires a trait breakpoint this board does not reach.",
    ],
    notes: {
      whyNow:
        "The trait is the reason: at seven Ionic Spark units the board receives a consumable upgrade that is permanent, so a board that holds the seven-piece early keeps the value after it flexes a unit out. On 12 December TFT Academy has Ionic Spark at C and no other live list letters it. Consensus 1.00, C — the board did not lose its numbers, the lobbies around it filled with stronger ones.",
      howToPlay:
        "Play it as a straight fast 8 that is finished the moment the seven-piece is fielded. Elise holds Gargoyle's and is the wall; Jinx takes the attack items and is the only unit that has to be itemised; Yunara carries Jinx's items until she arrives and stays as a body afterwards. Aurora sits in the second row for range, and the melee carries — Gwen, Graves — go to the edges so they are not the first thing a dive finds.",
      mistakes:
        "The first mistake is playing six Ionic Spark and treating the seventh as a luxury: the trait's permanent upgrade is the comp. The second is rolling past 8 for a three-star on a one-cost when the board's damage is a two-cost ranged carry you have not itemised. The third is levelling to 9 before Jinx and the frontline are upgraded, which trades the board you have for a Gwen you may not find.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "gu-feng-fast-9",
    name: "Gu Feng Fast 9",
    tier: "B",
    consensus: {
      score: 2,
      sources: [{ source: "TFT Academy (Gu Feng, situational)", tier: "B" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 9",
    difficulty: "Hard",
    summary:
      "Gu Feng scales off your player level, so the comp is a level race: survive on a Frontman and Hitmaker board, then cash the trait in with three unlocked five-costs.",
    leveling:
      "Level on curve to 8 without rolling, take the level-cap scroll at the Gu Feng four-piece, then 9 for the unlocked five-costs and 10 if the economy allows. The board is a holding pattern until then.",
    preconditions: [
      "You are healthy enough at 4-2 to reach 8 without rolling — the comp has no mid-game spike to stabilise with.",
      "You can field Frontman and Hitmaker bodies from the cheap pool so the level 8 board is not empty.",
      "You accept a hard comp: three of the final units are unlocked five-costs, and missing them leaves a level-9 board with no carry.",
    ],
    abandon: {
      when: "You are below 40 health at 4-2 and still have not seen a Gu Feng unit.",
      instead:
        "Classic Jhin — a level-8 board that spikes immediately instead of asking you to survive to 9.",
    },
    counterCase:
      "Gu Feng's whole payoff is the level, so a game where you cannot reach 9 is a game where the comp has no win condition. The four-piece also asks you to choose between two scrolls, and the level-cap scroll is only correct if the economy supports the extra levels.",
    stages: [
      {
        stage: "2",
        plan: "Level on curve and hold Frontman and Hitmaker units. Take Tear or Sword; the early board is Illaoi and Renekton in front of Lucian and Ezreal.",
      },
      {
        stage: "3",
        plan: "6 on 3-2, still no roll. Slam Shojin's on Lucian — he is the unit that keeps you alive until the Gu Feng units arrive.",
      },
      {
        stage: "4",
        plan: "8 on 4-2 and roll only to stabilise: Zyra, Wukong and the Hitmaker four-piece. Do not chase upgrades you will sell at 9.",
      },
      {
        stage: "5+",
        plan: "9 for Janna, Lee Sin and the Gu Feng four-piece, then 10 for the level-cap scroll if the gold is there. This is the stage the comp is built for.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_lee-sin",
        chain: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_janna",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_AdaptiveHelm", "TFT_Item_JeweledGauntlet"],
      },
      {
        unitId: "SET19_wukong",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"],
      },
    ],
    augmentPriority: ["ECON", "COMBAT", "ITEMS"],
    positioning: [
      { unitId: "SET19_wukong", row: 0, col: 1 },
      { unitId: "SET19_dr-mundo", row: 0, col: 2 },
      { unitId: "SET19_ksante", row: 0, col: 3 },
      { unitId: "SET19_leona", row: 0, col: 4 },
      { unitId: "SET19_lee-sin", row: 1, col: 5 },
      { unitId: "SET19_janna", row: 3, col: 0 },
      { unitId: "SET19_alune", row: 3, col: 2 },
      { unitId: "SET19_miss-fortune", row: 3, col: 4 },
      { unitId: "SET19_xayah", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_lee-sin",
        star: 2,
        items: ["TFT_Item_Bloodthirster", "TFT_Item_SteraksGage", "TFT_Item_TitansResolve"],
      },
      {
        id: "SET19_janna",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_AdaptiveHelm", "TFT_Item_JeweledGauntlet"],
      },
      { id: "SET19_leona", star: 2, items: [] },
      {
        id: "SET19_wukong",
        star: 2,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"],
      },
      { id: "SET19_miss-fortune", star: 2, items: [] },
      { id: "SET19_dr-mundo", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_alune", star: 2, items: [] },
      { id: "SET19_xayah", star: 2, items: [] },
    ],
    coreUnits: ["SET19_lee-sin", "SET19_janna", "SET19_wukong", "SET19_xayah", "SET19_dr-mundo"],
    flexUnits: ["SET19_leona", "SET19_ksante", "SET19_alune", "SET19_miss-fortune"],
    augments: [
      "Econ first, unapologetically — the comp is a level race and every gold augment is a level.",
      "Combat second, because the level 8 board has to survive long enough to reach 9 with health.",
      "Items last: two completed items on Lee Sin and one real item on Janna is enough until the five-costs arrive.",
      "Do not take an augment that pays out on a board you are about to replace at 9.",
    ],
    notes: {
      whyNow:
        "Gu Feng is the only trait in Set 19 that scales off your player level, and the four-piece offers a scroll that raises the level cap, which makes this the set's dedicated fast 9. On 12 December TFT Academy files Gu Feng under its situational list at B, and no other live list letters it. Consensus 2.00, B. The payoff is real and the path is still unforgiving.",
      howToPlay:
        "Treat the first four stages as a survival exercise. Wukong and Dr. Mundo hold the front, Lee Sin is the melee carry once he is found, Janna carries the caster items, and the back line exists to stop the board from being a single-target comp. At 9 the unlocked five-costs take over, and at 10 the level-cap scroll turns the trait's scaling into the win condition.",
      mistakes:
        "Rolling at 8 for upgrades is the mistake that ends the game: the comp's entire value is arriving at 9 with gold. The second is taking the wrong scroll at the four-piece — the level cap is only worth it when the economy is already ahead. The third is itemising a unit you intend to replace; Lee Sin and Janna are the two that survive into the final board.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "renata-guards",
    name: "Renata Guards",
    tier: "C",
    consensus: {
      score: 0,
      sources: [],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "A level-6 Bodyguard reroll with Renata Glasc as the carry: three two-cost three-stars, six Bodyguards for the Armor and Magic Resist breakpoint, and one carry behind them.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Renata Glasc, Jax and Nasus. Go 7 for Leona and K'Sante once the three-stars are done or the pool is dry, and 8 only if the lobby is still alive. La Casita tags this comp Fast 8, but its own board is a level-6 final and the three two-cost three-stars are bought at 6 — this plan follows the board and Mobalytics' level-6 slow roll, not the tag.",
    preconditions: [
      "You can field at least two Bodyguards before 3-2 without rolling — that is the first breakpoint, and while one lives the whole team has the Armor and Magic Resist a two-cost board needs to reach its three-stars.",
      "Jax is uncontested or you hold two copies by 3-5 — he is the board's melee damage alongside Renata, and the reroll's first target.",
      "You accept a level-6 game: the comp converts gold into stars, not into levels, and a level-8 board with one-stars is a loss.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold, Jax is still one-star and two players hold copies.",
      instead:
        "Full Potencial K/DA — the same reroll shape on one-costs, which is cheaper to finish when the two-cost pool is gone.",
    },
    counterCase:
      "This is a reroll that needs three two-cost three-stars, and Renata is the carry those stars are for. Missing Jax leaves a wall with no second damage source; missing Renata leaves Jax attacking into a fight he cannot end. The board is A-tier when it hits, and a sixth-place board when it does not.",
    stages: [
      {
        stage: "2",
        plan: "Take Chain or Belt first, hold Jax, Nasus and Renata, and level on curve. The stage-2 board is Jax and Nasus in front of Renata; it is meant to hold health, not to win.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and stop levelling. Slow roll above 50; every copy of Jax, Nasus and Renata is a star level toward the board. Slam Guardian Angel on Jax as soon as he is two-star.",
      },
      {
        stage: "4",
        plan: "Stay at 6 and keep rolling until Jax, Nasus and Renata are three-star, or the pool is dry. Do not level to stabilise — the board is the roll.",
      },
      {
        stage: "5+",
        plan: "7 for Leona and K'Sante, and 8 only after the three-stars. The extra bodies are Bodyguard stats, not a new plan.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_renata-glasc",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_HextechGunblade", "TFT_Item_ArchangelsStaff"],
      },
      {
        unitId: "SET19_jax",
        chain: ["TFT_Item_GuardianAngel", "TFT_Item_TitansResolve", "TFT_Item_MadredsBloodrazor"],
      },
      {
        unitId: "SET19_nasus",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_IonicSpark"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_jax", row: 0, col: 1 },
      { unitId: "SET19_nasus", row: 0, col: 3 },
      { unitId: "SET19_ksante", row: 0, col: 5 },
      { unitId: "SET19_lillia", row: 1, col: 0 },
      { unitId: "SET19_leona", row: 1, col: 2 },
      { unitId: "SET19_tibbers", row: 1, col: 4 },
      { unitId: "SET19_renata-glasc", row: 3, col: 2 },
    ],
    board: [
      {
        id: "SET19_renata-glasc",
        star: 3,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_HextechGunblade", "TFT_Item_ArchangelsStaff"],
      },
      {
        id: "SET19_jax",
        star: 3,
        items: ["TFT_Item_GuardianAngel", "TFT_Item_TitansResolve", "TFT_Item_MadredsBloodrazor"],
      },
      {
        id: "SET19_nasus",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff", "TFT_Item_IonicSpark"],
      },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_lillia", star: 2, items: [] },
      { id: "SET19_tibbers", star: 2, items: [] },
    ],
    coreUnits: [
      "SET19_renata-glasc",
      "SET19_jax",
      "SET19_nasus",
      "SET19_leona",
      "SET19_ksante",
    ],
    flexUnits: ["SET19_lillia", "SET19_tibbers"],
    augments: [
      "Items first: Jax wants a completed three-item set and Renata wants a real caster line before any augment matters.",
      "Econ second, because three two-cost three-stars are bought with rolls rather than with levels.",
      "One combat augment for the front row is the third priority — it adds to the Armor and Magic Resist the Bodyguard wall already gives the whole team.",
      "Do not take an augment that needs a breakpoint the level-6 board cannot reach.",
    ],
    notes: {
      whyNow:
        "Bodyguard is the set's resistance trait: while at least one Bodyguard lives the whole team gains Armor and Magic Resist, and Bodyguards gain more, so the finished board fields six of them. Renata Glasc is not a Bodyguard herself (she is Choreographer and Classical): the wall protects her, and she is the two-cost carry the board is built to keep alive. The 12 December read letters no board with Renata Glasc at its centre, so the card prints none rather than carrying the old A. The plan is still a level-6 reroll: three two-cost three-stars are bought at 6, and the steps after that are cap-outs.",
      howToPlay:
        "Park at 6 and roll for Jax, Nasus and Renata. Jax takes Guardian Angel, Titan's Resolve and Madred's Bloodrazor and is the primary melee damage; Renata holds Shojin's, Hextech Gunblade and Archangel's Staff because she is the carry the comp is named for and the unit whose items matter most; Nasus takes Gargoyle's, Red Buff and Ionic Spark and is one of the six Bodyguards in front of her. Leona, K'Sante and Lillia are the other Bodyguard bodies, and Tibbers — itself an unlock that asks for a star level and items on Annie — is the sixth.",
      mistakes:
        "Levelling past 6 before the three-stars is the mistake the comp cannot survive. The second is itemising Nasus first — he is the wall, but Jax and Renata are the damage and the reason the board wins. The third is rolling for all three at once: finish the one nobody else holds, which is usually Renata.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "max-heartsteel-cap",
    name: "Max Heartsteel Cap",
    tier: "C",
    consensus: {
      score: 1,
      sources: [
        { source: "TFT Academy (Heartsteel)", tier: "C" },
        { source: "Mobalytics (Heartsteel Fan Club)", tier: "C" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "The Heartsteel seven-piece with Yone as the Bias carry: every member hands the team a different buff, and the board is built to survive long enough for the Slayer side to close.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2. The Heartsteel core is cheap — two one-costs and a two-cost — so the level-8 roll is about Yone and K'Sante, not about finding the trait.",
    preconditions: [
      "You can field three Heartsteel units before 3-2 without rolling; the trait's early buffs are what keep you healthy to 8.",
      "Yone has a defensive or hybrid item line — he is a melee carry and dies to a single stun without one.",
      "You accept that the Bias choice is a commitment: the champion you pick gets the team's steroid, and the board is built around it.",
    ],
    abandon: {
      when: "You are at 8 with under 30 gold and only four Heartsteel units.",
      instead:
        "Pentakill Reroll — the same melee-carry shape, cheaper units, and it does not need a seven-piece to function.",
    },
    counterCase:
      "Six of the nine units stand in the front row, so this board is the most exposed comp in the set to area damage and to anything that punishes clumping. Until Set 19 numbers exist there is no way to know whether the Heartsteel buffs are enough to pay for that.",
    stages: [
      {
        stage: "2",
        plan: "Hold Sett, Kayn and Ezreal — three Heartsteel bodies from three different costs is the cheapest activation in the set. Take tank components first.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and pick the Bias. Slam a defensive item on Yone if you already have him; if not, hold the components rather than spending them on a unit you will sell.",
      },
      {
        stage: "4",
        plan: "8 on 4-2, roll for Yone, K'Sante and the fifth Heartsteel body. Stop when Yone is two-star and the front row is upgraded.",
      },
      {
        stage: "5+",
        plan: "9 for the seventh Heartsteel unit and Aphelios, who is unlocked by upgrading Alune or Yone. The last slot is a body, not a new plan.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_yone",
        chain: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"],
      },
      {
        unitId: "SET19_ksante",
        chain: ["TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"],
      },
      {
        unitId: "SET19_alune",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_ArchangelsStaff"],
      },
    ],
    augmentPriority: ["COMBAT", "ITEMS", "ECON"],
    positioning: [
      { unitId: "SET19_sett", row: 0, col: 1 },
      { unitId: "SET19_kayn", row: 0, col: 2 },
      { unitId: "SET19_ksante", row: 0, col: 3 },
      { unitId: "SET19_leona", row: 0, col: 4 },
      { unitId: "SET19_yone", row: 1, col: 5 },
      { unitId: "SET19_aphelios", row: 3, col: 0 },
      { unitId: "SET19_alune", row: 3, col: 2 },
      { unitId: "SET19_neeko", row: 3, col: 4 },
      { unitId: "SET19_ezreal", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_yone",
        star: 2,
        items: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Quicksilver"],
      },
      { id: "SET19_sett", star: 2, items: [] },
      {
        id: "SET19_alune",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv", "TFT_Item_ArchangelsStaff"],
      },
      { id: "SET19_leona", star: 2, items: ["TFT_Item_ThiefsGloves"] },
      { id: "SET19_kayn", star: 2, items: [] },
      {
        id: "SET19_ksante",
        star: 2,
        items: ["TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet", "TFT_Item_RedBuff"],
      },
      { id: "SET19_aphelios", star: 2, items: [] },
      { id: "SET19_neeko", star: 2, items: [] },
      { id: "SET19_ezreal", star: 2, items: [] },
    ],
    coreUnits: ["SET19_yone", "SET19_sett", "SET19_kayn", "SET19_ksante", "SET19_alune"],
    flexUnits: ["SET19_leona", "SET19_aphelios", "SET19_neeko", "SET19_ezreal"],
    augments: [
      "Combat first: the Heartsteel buffs are flat team stats, so anything that multiplies them is worth more than another item.",
      "Items second — Yone needs a defensive line before the damage line, and the tank items are spread across three units rather than stacked on one.",
      "Econ is a fallback. The comp's cheap core means gold is not the constraint at 8; finding Yone is.",
      "Skip augments that only pay off at a trait breakpoint the seven-piece does not reach.",
    ],
    notes: {
      whyNow:
        "Heartsteel hands each member a different buff — Sett health, Kayn attack damage, K'Sante resistances — and three members unlock a Bias that sharpens one champion's ability, which is why the comp builds around Yone. On 12 December TFT Academy has Heartsteel at C and falling, and Mobalytics has Heartsteel Fan Club at C. Consensus 1.00, C, from two lists that agree.",
      howToPlay:
        "Use the cheap Heartsteel core to stay healthy, then spend at 8 on Yone and the frontline. Alune holds the caster items because she is the unit that keeps the front row alive long enough for Yone to get a second rotation, and K'Sante takes the burn and the tank line. The back line is deliberately four units wide so a single dive cannot remove all of the damage.",
      mistakes:
        "The usual failure is spending the Bias on the wrong champion — it should be the unit you have itemised, not the one with the highest cost. The second is front-loading all three tank items onto K'Sante while Sett and Leona die to the first cast. The third is rolling at 7 for Heartsteel bodies: the trait is cheap, and the level 8 roll is for Yone.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "classic-jhin",
    name: "Classic Jhin",
    tier: "S",
    consensus: {
      score: 4,
      sources: [{ source: "Mobalytics (Classical Carnage)", tier: "S" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "A level-8 board with two ranged carries and a real frontline: Jhin on attack damage, Miss Fortune on the second item line, and enough bodies that neither has to solo the fight.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll at 8 for Jhin and the frontline, then stop — the board is finished at 8 and level 9 is a luxury, not a plan.",
    preconditions: [
      "You have a Bow or Sword line for Jhin before 4-2; he is the primary damage and the comp has no second source of it if he is itemless.",
      "You can field four frontline bodies at 8, because Jhin needs time rather than protection.",
      "The lobby is not four deep on Jhin; the comp has no substitute carry at the same cost.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and Jhin is one-star while two other players hold copies.",
      instead:
        "Max Heartsteel Cap — the frontline overlaps and a melee carry needs fewer copies to function.",
    },
    counterCase:
      "Two ranged carries on one board means one good dive removes most of the damage. The comp is also the most item-hungry on this page: Jhin and Miss Fortune both want completed items, and a game with one Bow line is a game where one of them is a body.",
    stages: [
      {
        stage: "2",
        plan: "Hold Thresh and Nasus, take Bow first, level on curve. The stage-2 board is whatever frontline you have plus a placeholder holding Jhin's items.",
      },
      {
        stage: "3",
        plan: "6 on 3-2, no roll. Slam Last Whisper on the placeholder if you are winning; otherwise hold the components for Jhin.",
      },
      {
        stage: "4",
        plan: "8 on 4-2 with 30 gold, roll for Jhin, Miss Fortune and the front row. Stop when Jhin is two-star and Thresh has a completed tank item.",
      },
      {
        stage: "5+",
        plan: "Stay at 8 and buy upgrades. Level 9 adds a body and no new damage, which is the wrong trade for 80 gold.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_jhin",
        chain: ["TFT_Item_LastWhisper", "TFT_Item_InfinityEdge", "TFT_Item_HextechGunblade"],
      },
      {
        unitId: "SET19_miss-fortune",
        chain: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"],
      },
      {
        unitId: "SET19_thresh",
        chain: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"],
      },
      {
        unitId: "SET19_vladimir",
        chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_thresh", row: 0, col: 1 },
      { unitId: "SET19_nunu-willump", row: 0, col: 2 },
      { unitId: "SET19_nasus", row: 0, col: 3 },
      { unitId: "SET19_galio", row: 0, col: 4 },
      { unitId: "SET19_swain", row: 1, col: 5 },
      { unitId: "SET19_jhin", row: 3, col: 0 },
      { unitId: "SET19_vladimir", row: 3, col: 2 },
      { unitId: "SET19_lucian", row: 3, col: 4 },
      { unitId: "SET19_miss-fortune", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_jhin",
        star: 2,
        items: ["TFT_Item_LastWhisper", "TFT_Item_InfinityEdge", "TFT_Item_HextechGunblade"],
      },
      {
        id: "SET19_thresh",
        star: 2,
        items: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_FrozenHeart"],
      },
      { id: "SET19_nasus", star: 2, items: [] },
      {
        id: "SET19_vladimir",
        star: 2,
        items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"],
      },
      { id: "SET19_swain", star: 2, items: [] },
      {
        id: "SET19_miss-fortune",
        star: 2,
        items: ["TFT_Item_SpearOfShojin", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"],
      },
      { id: "SET19_lucian", star: 2, items: [] },
      { id: "SET19_nunu-willump", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
    ],
    coreUnits: ["SET19_jhin", "SET19_thresh", "SET19_miss-fortune", "SET19_nasus", "SET19_galio"],
    flexUnits: ["SET19_vladimir", "SET19_swain", "SET19_lucian", "SET19_nunu-willump"],
    augments: [
      "Items first: the board wants six completed items across two carries before any augment matters.",
      "One combat augment for the front row, because four bodies that survive a cast longer is the whole plan.",
      "Econ is a fallback at 2-1 only; the comp is finished at 8.",
      "Avoid augment lines that reward a single carry — half this board's damage is the second archer.",
    ],
    notes: {
      whyNow:
        "Set 19's Classical line gives an attack-damage carry and a caster carry in the same shell, which makes Jhin the most straightforward level-8 board in the set: frontline, two carries, no vertical to chase. On 12 December Mobalytics has Classical Carnage at S. TFT Academy has dropped Jazz Jhin from its list and tactics.tools does not show the board in its top five, so this S stands on one source.",
      howToPlay:
        "Play it as a two-carry board, not a Jhin board. Jhin gets Last Whisper and Infinity Edge because he needs to cut through the front row; Miss Fortune gets the second physical line; Vladimir holds the magic-damage items and the shred. Thresh is the tank the board is built around, with Nunu, Nasus and Galio as bodies in front of the carries.",
      mistakes:
        "The common error is itemising only Jhin and leaving the second archer itemless, which turns the board into a single-target comp with a tank. The second is rolling past 8 — the comp has no level-9 payoff and every roll at 8 is a copy of Jhin or Thresh. The third is clumping the back line in one corner, where a single area cast removes both carries.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "pentakill-reroll",
    name: "Pentakill Reroll",
    tier: "C",
    consensus: {
      score: 0,
      sources: [],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Easy",
    summary:
      "A Pentakill seven-piece built on two three-cost rerolls: Olaf and Gnar are the carries, and Yorick is the wall the trait executes behind.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll at 6 and 7 for Olaf and Gnar. Level 8 only once both are three-star or the pool is gone.",
    preconditions: [
      "You have two copies of Olaf or Gnar before 3-5 — the comp has no other carry.",
      "You are not contesting a second Pentakill player; two rerolls on the same three-costs cannot both finish.",
      "Yorick's tank items are already on the board by 4-1, because the carries need a wall to execute behind.",
    ],
    abandon: {
      when: "You are at 7 with 30 gold and neither Olaf nor Gnar is two-star.",
      instead:
        "Full Potencial K/DA — an easier reroll with one-cost three-stars, which is a much cheaper way to spend the same gold.",
    },
    counterCase:
      "This is the lowest-rated comp on the page, and the reason is structural: it is a reroll that needs two three-cost carries. Missing either one leaves a board with a frontline and no execution, which is exactly the shape that finishes sixth.",
    stages: [
      {
        stage: "2",
        plan: "Hold every Pentakill unit and take Bow or Sword. The stage-2 board is Olaf and Taric in front of Karthus, and it is not meant to win.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and slow roll above 50 for Olaf. Slam Bloodthirster and Titan's Resolve as soon as he is two-star.",
      },
      {
        stage: "4",
        plan: "Stay at 7 and roll for Gnar and Yorick. Yorick takes the burn and the tank items; Gnar takes the attack-speed line.",
      },
      {
        stage: "5+",
        plan: "8 for the seventh Pentakill unit only after Olaf and Gnar are three-star. The trait's execution is the payoff, not the last body.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_olaf",
        chain: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_gnar",
        chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Deathblade", "TFT_Item_LastWhisper"],
      },
      {
        unitId: "SET19_yorick",
        chain: ["TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate", "TFT_Item_RedBuff"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_olaf", row: 0, col: 1 },
      { unitId: "SET19_viego", row: 0, col: 2 },
      { unitId: "SET19_yorick", row: 0, col: 3 },
      { unitId: "SET19_camille", row: 0, col: 4 },
      { unitId: "SET19_swain", row: 1, col: 5 },
      { unitId: "SET19_gnar", row: 3, col: 0 },
      { unitId: "SET19_karthus", row: 3, col: 2 },
      { unitId: "SET19_yuumi", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_olaf",
        star: 3,
        items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
      },
      { id: "SET19_karthus", star: 2, items: [] },
      { id: "SET19_viego", star: 2, items: [] },
      {
        id: "SET19_yorick",
        star: 2,
        items: ["TFT_Item_RedBuff", "TFT_Item_WarmogsArmor", "TFT_Item_GargoyleStoneplate"],
      },
      { id: "SET19_swain", star: 2, items: [] },
      { id: "SET19_camille", star: 2, items: [] },
      {
        id: "SET19_gnar",
        star: 3,
        items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Deathblade", "TFT_Item_LastWhisper"],
      },
      { id: "SET19_yuumi", star: 2, items: [] },
    ],
    coreUnits: ["SET19_olaf", "SET19_gnar", "SET19_yorick", "SET19_karthus", "SET19_viego"],
    flexUnits: ["SET19_swain", "SET19_camille", "SET19_yuumi"],
    augments: [
      "Items first: two carries with full item lines is the difference between a reroll and a board of bodies.",
      "Econ second, because both three-stars are bought with rolls rather than with levels.",
      "One defensive augment for Yorick is worth more than a third damage augment for Gnar.",
      "Skip anything that requires a trait breakpoint the seven-piece does not reach.",
    ],
    notes: {
      whyNow:
        "Pentakill executes low-health enemies and turns them into ghouls, so the trait gets better the longer a fight runs — which is why the comp wants a tank with real items and two carries behind it. The 12 December read letters no Pentakill reroll: Mobalytics' The Axe Factor is Olaf's Trickshot shell, not this board, and TFT Academy and tactics.tools list neither. The card prints no letter.",
      howToPlay:
        "Reroll at 6 and 7 for Olaf and Gnar, and treat Yorick as the unit that makes the comp legal: he holds the burn and the tank line while the carries stack. Olaf takes the melee item line and is the primary; Gnar takes attack speed and last-hits the trait's execution window. The back line is deliberately thin — this board wins in the front four rows or not at all.",
      mistakes:
        "Rolling for both carries at once is the classic reroll error — finish the one nobody else is holding. The second is itemising Gnar before Olaf, whose three-star comes first and hits harder. The third is levelling to 8 for the seventh Pentakill body before either carry is three-star, which pays for a trait body with the gold that was meant to buy the carry.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "encore-ezreal",
    name: "Encore Ezreal",
    tier: "B",
    consensus: {
      score: 2,
      sources: [{ source: "TFT Academy (Encore Ezreal)", tier: "B" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "A level-6 reroll for three two-cost three-stars — Ezreal, Lucian and Nasus — that buys its early game with items and finishes on a fourth Encore body at 8.",
    leveling:
      "Level 4 on 2-1 and 6 on 3-2, then slow roll above 50 gold for Ezreal, Lucian and Nasus until all three are three-star. Level 8 only after that: the fourth Encore unit, Jhin or Yuumi, is the cap-out and level 9 is a body rather than a new board.",
    preconditions: [
      "Ezreal is two-star before 3-2 with a Blue Buff on him — the comp's early game is one itemised two-cost winning rounds, and a level-6 roll without him is a board with no damage.",
      "You can hold Nasus plus a second Encore unit without breaking interest: the reroll is bought at 6, so a thin bench is a lost stage.",
      "You are not the third player on Ezreal. tft.ninja measures this as the most played board on PBE, and three players rolling one two-cost at 6 do not all finish.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold and Ezreal is still one-star.",
      instead:
        "Classic Jhin — a level-8 board that buys its damage with levels instead of with a two-cost reroll.",
    },
    counterCase:
      "The board is three two-cost three-stars or it is nothing: Ezreal and Lucian are the only units that convert gold into damage, and a missed three-star leaves a level-8 board of bodies behind a Nasus who cannot end a fight. It is also the most contested reroll in the set, so the pool thins exactly when the board needs it.",
    stages: [
      {
        stage: "2",
        plan: "Open on Ezreal and itemise him immediately — Blue Buff first, then the damage item. Sett and Nasus hold the front. This is a win-streak opener, not a lose-streak one.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and roll for two-star upgrades, then slow roll above 50. Do not level to 7 to stabilise: the pool at 6 is where all three three-stars live.",
      },
      {
        stage: "4",
        plan: "Stay at 6 and finish Ezreal, Lucian and Nasus, then take the free levels and add a fourth Encore unit. Any Encore will do; Jhin and Yuumi are the best two.",
      },
      {
        stage: "5+",
        plan: "8 for the second carry and the last frontline upgrade. Leftover attack damage goes on Lucian, and level 9 adds a body rather than a new plan.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_ezreal",
        chain: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"],
      },
      {
        unitId: "SET19_lucian",
        chain: ["TFT_Item_LastWhisper", "TFT_Item_SpearOfShojin", "TFT_Item_RedBuff"],
      },
      {
        unitId: "SET19_nasus",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_nasus", row: 0, col: 2 },
      { unitId: "SET19_sett", row: 0, col: 4 },
      { unitId: "SET19_ksante", row: 1, col: 1 },
      { unitId: "SET19_galio", row: 1, col: 3 },
      { unitId: "SET19_ezreal", row: 3, col: 0 },
      { unitId: "SET19_lucian", row: 3, col: 2 },
      { unitId: "SET19_jhin", row: 3, col: 4 },
      { unitId: "SET19_yuumi", row: 3, col: 5 },
    ],
    board: [
      {
        id: "SET19_ezreal",
        star: 3,
        items: ["TFT_Item_BlueBuff", "TFT_Item_InfinityEdge", "TFT_Item_Deathblade"],
      },
      {
        id: "SET19_lucian",
        star: 3,
        items: ["TFT_Item_LastWhisper", "TFT_Item_SpearOfShojin", "TFT_Item_RedBuff"],
      },
      {
        id: "SET19_nasus",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      { id: "SET19_jhin", star: 2, items: [] },
      { id: "SET19_yuumi", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_sett", star: 2, items: [] },
    ],
    coreUnits: ["SET19_ezreal", "SET19_lucian", "SET19_nasus", "SET19_jhin", "SET19_yuumi"],
    flexUnits: ["SET19_galio", "SET19_ksante", "SET19_sett"],
    augments: [
      "Items first: Ezreal needs three completed items before the roll is worth it, and the reroll is a race against the two players holding him.",
      "Econ second, because all three three-stars are bought with rolls rather than with levels.",
      "Combat third — the board's damage is two ranged carries, so anything that adds time to the fight is worth more than a third item.",
      "Do not take an augment that pays out on a trait breakpoint the level-6 board cannot reach.",
    ],
    notes: {
      whyNow:
        "Encore is a cheap vertical with a melee and a ranged carry, so the board is a two-cost reroll that finishes early and does not need a five-cost. On 12 December TFT Academy has Encore Ezreal at B, down from the S it carried on the pre-launch read, and no other live list letters it. Consensus 2.00, B.",
      howToPlay:
        "Win the early game with an itemised Ezreal rather than greeding for a perfect board, then roll at 6 for Ezreal, Lucian and Nasus together. Ezreal takes Blue Buff, Infinity Edge and Deathblade and is the unit that has to be itemised; Lucian takes the second attack-damage line and is the reason the board has two threats rather than one; Nasus holds the tank items and is the front the reroll stands behind. Sett and Galio are the bodies that make the level-6 board legal, and Jhin or Yuumi is the fourth Encore unit at 8.",
      mistakes:
        "The first mistake is levelling past 6 before the three-stars — the comp is a level-6 pool. The second is itemising Lucian before Ezreal, whose three-star comes first and whose damage the board is built around. The third is skipping the frontline at 8 to add a fifth Encore body: the board wants four Encore units, and the rest of the gold is better spent on units that survive a cast.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "goth-baddie",
    name: "Goth Baddie",
    tier: "S",
    consensus: {
      score: 4,
      sources: [{ source: "Mobalytics (Nine at the Disco)", tier: "S" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 9",
    difficulty: "Hard",
    summary:
      "A fast 9 around Zeri: Zeri and Smeech are the damage, Dr. Mundo and Leona are the wall, and the board is only finished once eight traits have unlocked Smeech.",
    leveling:
      "Level on curve through 7, skip 8 entirely while healthy, and go 9 on 5-1 or 5-2 with 70+ gold for the rolldown. Smeech is an unlock — eight traits on the board — rather than a shop unit, and level 9 is where the board exists at all.",
    preconditions: [
      "You are winning stage 2 and 3 with upgraded cheap units. The comp skips level 8, so it cannot afford to arrive at 5-1 on 40 health.",
      "Dr. Mundo is reachable by 5-1: with a Health line he is the only unit that holds a front long enough for Zeri to ramp.",
      "You can count eight traits for the Smeech unlock. Without him the board is a single-carry fast 9, and the S belongs to the version with him.",
    ],
    abandon: {
      when: "You are below 40 health at 4-5 and have not seen Zeri.",
      instead:
        "Encore Ezreal — a reroll that spikes at 6 instead of asking you to survive to 5-2.",
    },
    counterCase:
      "Skipping 8 is the comp. A Goth Baddie that levels on curve reaches 9 late, without gold, and with the same board everyone else has; the S belongs to a board that spent four stages banking for one rolldown and arrived with the unlock already counted.",
    stages: [
      {
        stage: "2",
        plan: "Play for a win streak around your strongest upgraded units and slam usable Sword components rather than saving them. Zeri's items are the priority.",
      },
      {
        stage: "3",
        plan: "Maintain the streak and level on curve: the goal is stage 4 healthy, not stage 3 strong. Take econ augments and hold whatever frontline the shop gives you.",
      },
      {
        stage: "4",
        plan: "Sac the stage if it buys the level — 9 by 5-1 or 5-2 with 70+ gold. Leona or Galio holds the front until Dr. Mundo is two-star, and Nunu carries the utility items.",
      },
      {
        stage: "5+",
        plan: "Roll at 9 for Dr. Mundo, Smeech and the last traits. Count the eight traits before you spend, because Smeech is the difference between an S board and a board of bodies.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_zeri",
        chain: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"],
      },
      {
        unitId: "SET19_dr-mundo",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        unitId: "SET19_smeech",
        chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
    ],
    augmentPriority: ["ECON", "ITEMS", "COMBAT"],
    positioning: [
      { unitId: "SET19_dr-mundo", row: 0, col: 1 },
      { unitId: "SET19_leona", row: 0, col: 3 },
      { unitId: "SET19_jax", row: 0, col: 5 },
      { unitId: "SET19_galio", row: 1, col: 1 },
      { unitId: "SET19_nunu-willump", row: 1, col: 3 },
      { unitId: "SET19_vi", row: 1, col: 5 },
      { unitId: "SET19_zeri", row: 3, col: 0 },
      { unitId: "SET19_smeech", row: 3, col: 2 },
      { unitId: "SET19_bard", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_zeri",
        star: 2,
        items: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"],
      },
      {
        id: "SET19_dr-mundo",
        star: 2,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        id: "SET19_smeech",
        star: 2,
        items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      { id: "SET19_vi", star: 2, items: [] },
      { id: "SET19_nunu-willump", star: 2, items: [] },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_bard", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_jax", star: 2, items: [] },
    ],
    coreUnits: ["SET19_zeri", "SET19_dr-mundo", "SET19_smeech", "SET19_vi", "SET19_leona"],
    flexUnits: ["SET19_nunu-willump", "SET19_bard", "SET19_galio", "SET19_jax"],
    augments: [
      "Econ first and without apology: the comp skips a whole level, and every gold augment is a turn of interest it gets to keep.",
      "Items second — Zeri needs a real three-item set before the rolldown, and Dr. Mundo needs a second completed tank item.",
      "Combat third, because the board has the damage already and loses only to fights that end before Zeri's second cast.",
      "Skip augments that pay out on a board you are about to replace at 9, and skip anything that traps you at 8.",
    ],
    notes: {
      whyNow:
        "This is the board Mobalytics rates highest on its Set 19 page, and it is a fast 9: Zeri and Smeech are the damage, Dr. Mundo and Leona are the wall, and eight unlocked traits finish Smeech. On 12 December Mobalytics has Nine at the Disco at S, and TFT Academy no longer lists Goth Baddie. Consensus 4.00, S, on one source.",
      howToPlay:
        "Treat the first four stages as a bank rather than a fight: win with upgraded cheap units, keep the streak, and spend nothing that does not make Zeri stronger. At 9 the board is Zeri with the attack items, Smeech as the second melee threat once eight traits unlock him, and Dr. Mundo holding the front with Leona, Galio and Jax as the bodies in front of the carries. Vi and Nunu fill the last slots; Nunu takes the utility items because he is the one unit whose job is not damage.",
      mistakes:
        "The first mistake is levelling to 8 on the way to 9 — the comp's entire economy is the skipped level, and a Goth Baddie that stops at 8 has paid for a fast 9 and arrived with a level-8 board. The second is itemising Smeech before Zeri, whose damage the board is built around. The third is treating the Smeech unlock as a bonus: eight traits is a board-building constraint, and a board that cannot field them is a different, weaker comp.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "slayer-viego",
    name: "Slayer Viego",
    tier: "B",
    consensus: {
      score: 2,
      sources: [{ source: "TFT Academy (Slayer Viego)", tier: "B" }],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "A level-7 reroll for Viego and Briar, with Amumu and Yone holding a melee front while the Slayer trait turns each kill into the next one.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2 without rolling, 7 on 4-1 and slow roll above 50 for Viego, Briar and Amumu. Level 8 only after the three-stars, and 9 only for a fifth Slayer body — the board wins or loses at 7.",
    preconditions: [
      "You hold two Viego before 4-1. He is the carry, and the board has no substitute for him at his cost.",
      "Briar has an item line by 4-1 — she is the second damage source, and a Viego alone dies to the first stun.",
      "You are uncontested on the three-cost pool. Two Slayer rerolls cannot both finish Viego, and the comp has no pivot.",
    ],
    abandon: {
      when: "You are at 7 with under 30 gold and Viego is still one-star.",
      instead:
        "Renata Guards — a level-6 reroll with cheaper stars and a Bodyguard wall in front of its carry.",
    },
    counterCase:
      "Slayer needs the fight to run long enough for its resets, and a melee carry with no ranged threat behind him is the first thing a cornered board kills. Without Briar itemised the comp has one damage source and no way to reach a back line, which is the shape that finishes sixth.",
    stages: [
      {
        stage: "2",
        plan: "Hold Viego, Briar and Amumu, take Sword or Gloves first, and level on curve. The stage-2 board is Amumu in front of whatever melee damage you have.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and do not roll. Slam a defensive item on Amumu and hold components for Viego rather than spending them on a unit you will sell.",
      },
      {
        stage: "4",
        plan: "7 on 4-1 with 50+ gold and roll for Viego, Briar and Amumu. Stop when Viego is two-star and the front is upgraded; that is the board that carries the stage.",
      },
      {
        stage: "5+",
        plan: "Stay at 7 and finish the three-stars, then take 8 for Yone and Camille. Level 9 is a fifth Slayer body, not a new plan.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_viego",
        chain: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_briar",
        chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_amumu",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_amumu", row: 0, col: 1 },
      { unitId: "SET19_garen", row: 0, col: 3 },
      { unitId: "SET19_briar", row: 1, col: 1 },
      { unitId: "SET19_yone", row: 1, col: 3 },
      { unitId: "SET19_camille", row: 1, col: 5 },
      { unitId: "SET19_kayn", row: 2, col: 0 },
      { unitId: "SET19_viego", row: 2, col: 2 },
      { unitId: "SET19_yasuo", row: 2, col: 4 },
    ],
    board: [
      {
        id: "SET19_viego",
        star: 3,
        items: ["TFT_Item_Bloodthirster", "TFT_Item_TitansResolve", "TFT_Item_SteraksGage"],
      },
      {
        id: "SET19_briar",
        star: 3,
        items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      {
        id: "SET19_amumu",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        id: "SET19_yone",
        star: 2,
        items: ["TFT_Item_TitansResolve", "TFT_Item_LastWhisper", "TFT_Item_SteraksGage"],
      },
      { id: "SET19_yasuo", star: 2, items: [] },
      { id: "SET19_kayn", star: 2, items: [] },
      { id: "SET19_camille", star: 2, items: [] },
      { id: "SET19_garen", star: 2, items: [] },
    ],
    coreUnits: ["SET19_viego", "SET19_briar", "SET19_amumu", "SET19_yone", "SET19_yasuo"],
    flexUnits: ["SET19_kayn", "SET19_camille", "SET19_garen"],
    augments: [
      "Items first: two melee carries with full item lines is the difference between a reroll and a board of bodies.",
      "Combat second — the comp's damage is dealt in the front rows, so anything that makes those rows survive longer is worth more than a third item.",
      "Econ third, and only from 2-1: the gold that matters is spent at 7.",
      "Skip augments that pay out on a back line this board does not have.",
    ],
    notes: {
      whyNow:
        "Slayer is the set's melee vertical, and this is its reroll: each kill feeds the next one. On 12 December TFT Academy has Slayer Viego at B, and no other live list letters the board. Consensus 2.00, B.",
      howToPlay:
        "Roll at 7 for Viego, Briar and Amumu, and treat Yone and Camille as the second wave once the stars are done. Viego takes the melee bruiser line and is the primary; Briar takes attack speed and the same survivability, because she has to live long enough for the Slayer resets to matter; Amumu holds the tank items and is the front the whole board stands behind. Yasuo, Kayn and Garen are the Slayer bodies that make the trait legal.",
      mistakes:
        "Rolling at 6 for a three-cost is the first mistake — the pool at 7 is where Viego is found. The second is itemising Yone before Briar, who is the second damage source the board actually needs. The third is chasing level 9 with a one-star Viego: the board's win condition is the three-star, and levels buy bodies it cannot use.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-12",
  },
  {
    slug: "jazz-frontline",
    name: "Jazz Frontline",
    tier: "C",
    consensus: {
      score: 0,
      sources: [],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 9",
    difficulty: "Hard",
    summary:
      "A wide level-9 Jazz board: Galio, K'Sante and Thresh hold the front while Mel and Lucian carry, and the 7-cost Smeech arrives once the board has enough active traits.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2, then 9 for Smeech. Roll at 8 only for Mel, K'Sante and the front row; the gold after that belongs to level 9, because Smeech is a Chase unlock and not a shop unit.",
    preconditions: [
      "You can reach 9 with health: Smeech is unlocked by his Chase quest at level 9, so the board without him is a level-8 board with one carry.",
      "Mel or Lucian is two-star by 4-2 — the front four units deal almost no damage, and one upgraded carry is what keeps the board alive to 9.",
      "You can hold three Jazz units without cutting the front line: Galio, Lucian and Bard are the cheap three, and Smeech is the fourth only after the unlock.",
    ],
    abandon: {
      when: "You are at 8 with under 30 gold and fewer than three Jazz units.",
      instead:
        "Classic Jhin — a level-8 board that reaches two carries without a 7-cost unlock.",
    },
    counterCase:
      "The board is front-loaded: Galio, K'Sante, Thresh and Nasus are all front line, and before Mel is itemised there is nothing behind them. In our own crawl the Galio + Smeech boards average 3.13 and win 25.3% over 4,653 boards, and the subset that also holds Mel is better at 3.02 over 3,488 — so the fourth slot is doing real work. A version that misses Mel is a wall, not a comp.",
    stages: [
      {
        stage: "2",
        plan: "Take Rod or Gloves first, hold Galio, Lucian and Bard, and level on curve. The stage-2 board is a front line plus whatever damage you own; it is not meant to win.",
      },
      {
        stage: "3",
        plan: "6 on 3-2 and do not roll. Slam a tank item on Galio — he is the only body between the carries and the fight until K'Sante arrives.",
      },
      {
        stage: "4",
        plan: "8 on 4-2, roll for Mel, K'Sante and the front row, and stop when Mel is two-star. Do not roll for Smeech: he is not in the pool.",
      },
      {
        stage: "5+",
        plan: "9 for Smeech once the board has enough non-unique traits for his Chase quest. Until he lands, the board is Mel and Lucian behind Galio, and every extra trait on the board is both a Jazz stat and progress toward the unlock.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_smeech",
        chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_mel",
        chain: ["TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff"],
      },
      {
        unitId: "SET19_ksante",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_galio", row: 0, col: 1 },
      { unitId: "SET19_ksante", row: 0, col: 3 },
      { unitId: "SET19_nasus", row: 0, col: 4 },
      { unitId: "SET19_thresh", row: 0, col: 6 },
      { unitId: "SET19_smeech", row: 1, col: 6 },
      { unitId: "SET19_mel", row: 3, col: 0 },
      { unitId: "SET19_lucian", row: 3, col: 2 },
      { unitId: "SET19_bard", row: 3, col: 4 },
      { unitId: "SET19_vladimir", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_galio",
        star: 2,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_nasus", star: 2, items: [] },
      { id: "SET19_thresh", star: 2, items: [] },
      {
        id: "SET19_smeech",
        star: 2,
        items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"],
      },
      {
        id: "SET19_mel",
        star: 2,
        items: ["TFT_Item_Morellonomicon", "TFT_Item_JeweledGauntlet", "TFT_Item_BlueBuff"],
      },
      { id: "SET19_lucian", star: 2, items: [] },
      { id: "SET19_vladimir", star: 2, items: [] },
      { id: "SET19_bard", star: 2, items: [] },
    ],
    coreUnits: [
      "SET19_galio",
      "SET19_smeech",
      "SET19_mel",
      "SET19_lucian",
      "SET19_ksante",
    ],
    flexUnits: ["SET19_bard", "SET19_thresh", "SET19_nasus", "SET19_vladimir"],
    augments: [
      "Items first: Mel and Smeech both want a completed three-item set, and the board has only two damage units.",
      "Combat second — Jazz already gives the team Health and Damage Amp for each active trait, and a combat augment multiplies a board that is wide in traits.",
      "Econ third, because the comp's real cost is reaching 9 for Smeech.",
      "Do not take an augment that needs a trait the board cannot keep active at 9.",
    ],
    notes: {
      whyNow:
        "Jazz pays the team Health and Damage Amp for each active trait except uniques, so a board that is wide in traits gets stronger without a vertical. Smeech is the set's Jazz 7-cost and is unlocked by his Chase quest — enough non-unique traits active, at level 9 — which is the same trait count Jazz pays for, so the board builds wide instead of tall. The 12 December read has no letter for this exact unit list: Mobalytics letters Jazz Fusion (Jinx, Mel, Shyvana, Smeech, Galio, Annie, Lucian, Sett, Elise, Yunara) and TFT Academy letters Jazz Jinx Yuumi (Mel, Yuumi, Jinx, Smeech) — different boards, so the card prints no letter. The comp is here on our own crawl: 4,653 boards with Galio and Smeech, average 3.13 and 25.3% wins, set 19 patch 19.1 on EUW and KR, measured 13 December 2026.",
      howToPlay:
        "Play it as a wide board, not a vertical. Galio, K'Sante, Thresh and Nasus hold the front; Mel takes the caster items and is the primary damage; Lucian and Bard are the second and third Jazz bodies and also add Hitmaker, Encore and Swiftstriker for Jazz to count. Smeech goes on the edge of the second row once his quest completes — he is the melee threat that punishes anything that walks past the front line. Three Jazz is the breakpoint the level-8 board can hold; the fourth body is Smeech, and he arrives at 9.",
      mistakes:
        "Rolling at 8 for Smeech is the first mistake: he is not in the shop, and the gold is needed for level 9. The second is itemising Lucian before Mel — Lucian is a two-cost Jazz body, and Mel is the unit the board's damage runs through. The third is keeping a narrow board: Jazz pays per active trait, so cutting Bard for a second copy of a unit already fielded trades real stats for nothing.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-13",
  },
];
