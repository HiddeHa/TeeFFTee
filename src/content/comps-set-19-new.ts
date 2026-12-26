import type { Comp } from "./types";

/**
 * SET 19 COMP EXPANSION — 19.1c read, 15 December 2026.
 *
 * Eleven new boards plus the updated Pentakill Kayle board. Ratings are the
 * editor's call on the 19.1c read of tft.build, tft.ninja, Mobalytics, MID.GG,
 * EmblemComp and TFT Academy, with the source letters kept on each comp.
 */
export const set19NewComps: Comp[] = [
  {
    slug: "juggernaut-vayne-pyke",
    name: "Juggernaut Pyke",
    tier: "A",
    consensus: {
      score: 2.6,
      sources: [
        { source: "MID.GG (Pyke)", tier: "A" },
        { source: "tft.ninja (Juggernaut Vayne)", tier: "A" },
        { source: "tft.build (Juggernaut Vayne)", tier: "A" },
        { source: "EmblemComp (Juggernaut Vayne)", tier: "A" },
        { source: "Mobalytics (We Will Rock You)", tier: "C" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "A wide level-8 Juggernaut board: Vayne and Pyke share the damage, Zac and Olaf hold the front, and the Rock and Trickshot traits fill the last slots.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Vayne, Pyke and Zac, then stop. Level 9 only adds a body.",
    preconditions: [
      "Vayne has a Bow or Sword item line before 4-2.",
      "You can field four Juggernaut units at 8 without rolling.",
      "You are not the third player on Vayne and Pyke.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and neither Vayne nor Pyke is two-star.",
      instead: "Classical Vladimir — a two-carry level-8 board with a cheaper frontline.",
    },
    counterCase:
      "The board needs both Vayne and Pyke upgraded. A one-star Pyke leaves Vayne as the only real damage, and a Vayne without Last Whisper cannot cut a tank front.",
    stages: [
      { stage: "2", plan: "Hold Olaf, Vayne, Yorick and Gnar. Take Bow or Sword first." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Vayne's first item on a placeholder." },
      { stage: "4", plan: "8 on 4-2. Roll for Vayne, Pyke, Zac and the Juggernaut front." },
      { stage: "5+", plan: "Stay at 8 and upgrade. 9 adds Twisted Fate or a second five-cost." },
    ],
    itemPriority: [
      {
        unitId: "SET19_vayne",
        chain: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_RunaansHurricane",
          "TFT_Item_LastWhisper",
        ],
      },
      {
        unitId: "SET19_pyke",
        chain: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_GuardianAngel",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        unitId: "SET19_zac",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_WarmogsArmor",
        ],
      },
      {
        unitId: "SET19_graves",
        chain: ["TFT_Item_UnstableConcoction", "TFT_Item_SteraksGage", "TFT_Item_PowerGauntlet"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_olaf", row: 0, col: 1 },
      { unitId: "SET19_yorick", row: 0, col: 2 },
      { unitId: "SET19_zac", row: 0, col: 3 },
      { unitId: "SET19_taric", row: 0, col: 4 },
      { unitId: "SET19_pyke", row: 1, col: 1 },
      { unitId: "SET19_gnar", row: 1, col: 5 },
      { unitId: "SET19_vayne", row: 3, col: 0 },
      { unitId: "SET19_graves", row: 3, col: 2 },
      { unitId: "SET19_twisted-fate", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_vayne",
        star: 2,
        items: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_RunaansHurricane",
          "TFT_Item_LastWhisper",
        ],
      },
      {
        id: "SET19_pyke",
        star: 2,
        items: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_GuardianAngel",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        id: "SET19_zac",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_WarmogsArmor",
        ],
      },
      {
        id: "SET19_graves",
        star: 2,
        items: ["TFT_Item_UnstableConcoction", "TFT_Item_SteraksGage", "TFT_Item_PowerGauntlet"],
      },
      { id: "SET19_olaf", star: 2, items: [] },
      { id: "SET19_yorick", star: 2, items: [] },
      { id: "SET19_gnar", star: 2, items: [] },
      { id: "SET19_taric", star: 2, items: [] },
      { id: "SET19_twisted-fate", star: 2, items: [] },
    ],
    coreUnits: ["SET19_vayne", "SET19_pyke", "SET19_zac", "SET19_olaf", "SET19_graves"],
    flexUnits: ["SET19_gnar", "SET19_yorick", "SET19_taric", "SET19_twisted-fate"],
    augments: [
      "Items first: Vayne needs three completed items to carry.",
      "One combat augment for the Juggernaut front.",
      "Econ only from 2-1 and only if it helps reach 8 on time.",
      "Skip augments that need level 9 to pay out.",
    ],
    notes: {
      whyNow:
        "Pyke appears on roughly one in four ladder boards, and this is the largest uncovered board around him: MID.GG rates Pyke A on 757k boards (4.11 average, 59% top 4), tft.ninja rates Juggernaut Vayne A (4.16 average, 6.2% play), and tft.build and EmblemComp also rate it A. Mobalytics files a similar shell at C, which is why this sits at A rather than S.",
      howToPlay:
        "Roll at 8 for Vayne, Pyke and the Juggernaut wall. Vayne holds the attack-speed and shred items, Pyke is the second threat with bruiser items, Zac is the tank, and Graves and Twisted Fate fill the trait slots in the back.",
      mistakes:
        "Itemising Pyke before Vayne is the first mistake. The second is rolling for a three-star on a four-cost instead of buying level 9. The third is fielding a one-star Pyke and calling the board finished.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-15",
  },
  {
    slug: "choreographer-ahri",
    name: "Choreographer Ahri",
    tier: "A",
    consensus: {
      score: 2.8,
      sources: [
        { source: "MID.GG (Ahri & Leona)", tier: "S" },
        { source: "tft.build (Choreographer Ahri)", tier: "S" },
        { source: "EmblemComp (Choreographer Ahri)", tier: "A" },
        { source: "tft.ninja (Choreographer Ahri)", tier: "B" },
        { source: "Mobalytics (Ahri's Groove)", tier: "C" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "Ahri with a full caster item line behind Garen, Leona and K'Sante, with Alune as the second magic source and three more four-costs filling the level-8 board.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 40 gold. Roll for Ahri, Garen and Alune, then decide whether to stay at 8 or go 9.",
    preconditions: [
      "Ahri has a Rod or Tear start.",
      "You can field Garen and Leona by 4-2 without rolling.",
      "You are not the fourth player on Ahri.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and Ahri is still one-star.",
      instead: "Classical Vladimir — a caster carry with a cheaper item line.",
    },
    counterCase:
      "Ahri is the most played four-cost in the patch. A contested roll at 8 leaves a one-star carry behind a good front, which is a top-6 board. The tier belongs to a two-star Ahri.",
    stages: [
      { stage: "2", plan: "Hold Leona, Garen and Alune. Take Rod or Tear." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Ahri's first item on Alune if you own her." },
      { stage: "4", plan: "8 on 4-2. Roll for Ahri, Garen and the front row." },
      { stage: "5+", plan: "Stay at 8 and upgrade, or 9 for a second legend." },
    ],
    itemPriority: [
      {
        unitId: "SET19_ahri",
        chain: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        unitId: "SET19_garen",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_SteraksGage",
          "TFT_Item_WarmogsArmor",
        ],
      },
      {
        unitId: "SET19_alune",
        chain: [
          "TFT_Item_AdaptiveHelm",
          "TFT_Item_Morellonomicon",
          "TFT_Item_StatikkShiv",
        ],
      },
      {
        unitId: "SET19_leona",
        chain: [
          "TFT_Item_Crownguard",
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_garen", row: 0, col: 1 },
      { unitId: "SET19_ksante", row: 0, col: 3 },
      { unitId: "SET19_leona", row: 0, col: 5 },
      { unitId: "SET19_viego", row: 1, col: 0 },
      { unitId: "SET19_yone", row: 1, col: 2 },
      { unitId: "SET19_malzahar", row: 1, col: 4 },
      { unitId: "SET19_ahri", row: 3, col: 1 },
      { unitId: "SET19_alune", row: 3, col: 3 },
    ],
    board: [
      {
        id: "SET19_ahri",
        star: 2,
        items: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        id: "SET19_garen",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_SteraksGage",
          "TFT_Item_WarmogsArmor",
        ],
      },
      {
        id: "SET19_alune",
        star: 2,
        items: [
          "TFT_Item_AdaptiveHelm",
          "TFT_Item_Morellonomicon",
          "TFT_Item_StatikkShiv",
        ],
      },
      {
        id: "SET19_leona",
        star: 2,
        items: [
          "TFT_Item_Crownguard",
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
        ],
      },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_malzahar", star: 2, items: [] },
      { id: "SET19_yone", star: 2, items: [] },
      { id: "SET19_viego", star: 2, items: [] },
    ],
    coreUnits: ["SET19_ahri", "SET19_garen", "SET19_alune", "SET19_leona", "SET19_ksante"],
    flexUnits: ["SET19_malzahar", "SET19_yone", "SET19_viego"],
    augments: [
      "Items first: Ahri needs three completed items.",
      "Econ second — the board is bought at 8.",
      "One frontline combat augment for Garen and Leona.",
      "Skip augments that need a trait breakpoint this board does not reach.",
    ],
    notes: {
      whyNow:
        "Ahri is one of the most played carries of 19.1c. MID.GG rates Ahri & Leona S on 452k boards (3.90 average, 62% top 4), tft.build rates Choreographer Ahri S, EmblemComp A (4.43 average, 8.47% pick) and tft.ninja B (4.14 average, 4.5% play). Mobalytics files Ahri's Groove at C, so the lists split. The blend lands at A.",
      howToPlay:
        "Play for level 8 on time and roll for Ahri, Garen and Alune. Ahri takes Jeweled Gauntlet, Shojin and Striker's Flail; Garen and Leona hold the front with tank items; Alune carries Void Staff and Morellonomicon as the second magic source.",
      mistakes:
        "Rolling at 7 for Ahri is the first mistake. The second is itemising Alune before Ahri. The third is forgetting Garen: without his frontline the caster back line dies to the first dive.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "juggernaut-ashe",
    name: "Juggernaut Ashe",
    tier: "S",
    consensus: {
      score: 3.6,
      sources: [
        { source: "tft.build (Juggernaut Ashe)", tier: "S" },
        { source: "EmblemComp (Juggernaut Ashe)", tier: "S" },
        { source: "tft.ninja (Ashe Reroll)", tier: "S" },
        { source: "TFT Academy (Ashe Lulu)", tier: "A" },
        { source: "Mobalytics (Pop and Volley)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Easy",
    summary:
      "A level-6 two-cost reroll: three-star Ashe and Annie with Lulu behind them, Zac and Yorick holding the front, and three cheap trait bodies filling the last slots.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 gold for Ashe, Annie and Lulu. Go 8 only after two of the three are three-star.",
    preconditions: [
      "You hold two Ashe before 3-2.",
      "You are not contesting another Ashe reroll.",
      "You can field a cheap Juggernaut or Beach Pop front by 3-2.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold and Ashe is still one-star.",
      instead: "Bodyguard Jax — a level-6 reroll with cheaper upgrades and the same shape.",
    },
    counterCase:
      "Three two-cost three-stars are the win condition. Missing Ashe leaves an itemised Annie with no ranged damage; missing Annie leaves Ashe with no front to stand behind.",
    stages: [
      { stage: "2", plan: "Hold Ashe, Annie, Lulu and Taric. Take Bow or Sword first." },
      { stage: "3", plan: "6 on 3-2 and stop levelling. Slow roll above 50." },
      { stage: "4", plan: "Stay at 6 and finish Ashe, Annie and Lulu three-star." },
      { stage: "5+", plan: "8 for Zac, Yorick and the last Juggernaut bodies." },
    ],
    itemPriority: [
      {
        unitId: "SET19_ashe",
        chain: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
      },
      {
        unitId: "SET19_annie",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"],
      },
      {
        unitId: "SET19_lulu",
        chain: [
          "TFT_Item_ArchangelsStaff",
          "TFT_Item_BlueBuff",
          "TFT_Item_SpearOfShojin",
        ],
      },
      {
        unitId: "SET19_zac",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_RapidFireCannon",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_taric", row: 0, col: 1 },
      { unitId: "SET19_zac", row: 0, col: 3 },
      { unitId: "SET19_yorick", row: 0, col: 5 },
      { unitId: "SET19_annie", row: 1, col: 2 },
      { unitId: "SET19_ashe", row: 3, col: 0 },
      { unitId: "SET19_lulu", row: 3, col: 2 },
      { unitId: "SET19_ziggs", row: 3, col: 4 },
      { unitId: "SET19_syndra", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_ashe",
        star: 3,
        items: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
      },
      {
        id: "SET19_annie",
        star: 3,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"],
      },
      {
        id: "SET19_lulu",
        star: 3,
        items: [
          "TFT_Item_ArchangelsStaff",
          "TFT_Item_BlueBuff",
          "TFT_Item_SpearOfShojin",
        ],
      },
      { id: "SET19_taric", star: 3, items: [] },
      { id: "SET19_zac", star: 2, items: [] },
      { id: "SET19_yorick", star: 2, items: [] },
      { id: "SET19_ziggs", star: 2, items: [] },
      { id: "SET19_syndra", star: 2, items: [] },
    ],
    coreUnits: ["SET19_ashe", "SET19_annie", "SET19_lulu", "SET19_taric", "SET19_zac"],
    flexUnits: ["SET19_yorick", "SET19_ziggs", "SET19_syndra"],
    augments: [
      "Items first: Ashe needs three completed items.",
      "Econ second: the reroll is the plan.",
      "One combat augment for the front row.",
      "Skip augments that need a trait breakpoint the level-6 board misses.",
    ],
    notes: {
      whyNow:
        "Ashe is one of the strongest and most consistent boards on 19.1c: tft.build and EmblemComp rate Juggernaut Ashe S, tft.ninja rates Ashe Reroll S, and TFT Academy and Mobalytics put the board at A. The level-6 reroll finishes early and does not need a five-cost.",
      howToPlay:
        "Park at 6 and roll for Ashe, Annie, Lulu and Taric. Ashe takes the attack-damage line, Annie holds the tank items behind Lulu's shields, and Zac and Yorick are the Juggernaut bodies that arrive at 8.",
      mistakes:
        "Levelling to 7 before the three-stars is the first mistake. Itemising Ziggs or Syndra before Ashe is the second. The third is rolling for three units at once instead of finishing the uncontested one.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "swiftstriker-kayle",
    name: "Swiftstriker Kayle",
    tier: "S",
    consensus: {
      score: 3.75,
      sources: [
        { source: "tft.build (Swiftstriker Kayle)", tier: "S" },
        { source: "EmblemComp (Swiftstriker Kayle)", tier: "S" },
        { source: "MID.GG (Kayle)", tier: "S" },
        { source: "tft.ninja (Swiftstriker Kayle)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "Kayle on the attack-speed line with Locke and Mel as the second and third threats, Yorick as the wall, and Smeech as the level-9 cap-out.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Kayle, Locke and Yorick. Go 9 only when the core is two-star.",
    preconditions: [
      "Kayle has a Bow start.",
      "You can field Yorick or a real tank by 4-2.",
      "You are not the third player on Kayle.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and Kayle is still one-star.",
      instead: "Classical Vladimir — another level-8 board with a single magic carry.",
    },
    counterCase:
      "Kayle needs time to scale. A board that arrives at 8 without a tank line dies before she reaches her second item breakpoint, and the S belongs to the finished board.",
    stages: [
      { stage: "2", plan: "Hold Olaf, Kayle, Swain and Bard. Take Bow first." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Guinsoo's on a placeholder." },
      { stage: "4", plan: "8 on 4-2. Roll for Kayle, Locke, Mel and Yorick." },
      { stage: "5+", plan: "9 for Smeech and the last legend." },
    ],
    itemPriority: [
      {
        unitId: "SET19_kayle",
        chain: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        unitId: "SET19_locke",
        chain: [
          "TFT_Item_GuardianAngel",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        unitId: "SET19_mel",
        chain: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_Morellonomicon",
        ],
      },
      {
        unitId: "SET19_yorick",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_WarmogsArmor",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_olaf", row: 0, col: 0 },
      { unitId: "SET19_galio", row: 0, col: 2 },
      { unitId: "SET19_yorick", row: 0, col: 3 },
      { unitId: "SET19_swain", row: 0, col: 5 },
      { unitId: "SET19_smeech", row: 1, col: 5 },
      { unitId: "SET19_kayle", row: 3, col: 0 },
      { unitId: "SET19_mel", row: 3, col: 2 },
      { unitId: "SET19_locke", row: 3, col: 4 },
      { unitId: "SET19_bard", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_kayle",
        star: 2,
        items: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        id: "SET19_locke",
        star: 2,
        items: [
          "TFT_Item_GuardianAngel",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        id: "SET19_mel",
        star: 2,
        items: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_Morellonomicon",
        ],
      },
      {
        id: "SET19_yorick",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_WarmogsArmor",
        ],
      },
      { id: "SET19_olaf", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_swain", star: 2, items: [] },
      { id: "SET19_smeech", star: 2, items: [] },
      { id: "SET19_bard", star: 2, items: [] },
    ],
    coreUnits: ["SET19_kayle", "SET19_locke", "SET19_mel", "SET19_yorick", "SET19_smeech"],
    flexUnits: ["SET19_olaf", "SET19_galio", "SET19_swain", "SET19_bard"],
    augments: [
      "Items first: Kayle needs three completed items.",
      "Combat second: the board scales with fight length.",
      "Econ only from 2-1 to reach 8.",
      "Skip augments that need a trait breakpoint this board misses.",
    ],
    notes: {
      whyNow:
        "Swiftstriker Kayle is one of the top boards of 19.1c: tft.build and EmblemComp rate it S (EmblemComp has 4.27 average), MID.GG rates Kayle S (4.06 average over 252k boards) and tft.ninja puts it at A (4.03 average, 4.1% play).",
      howToPlay:
        "Fast 8 and roll for Kayle, Locke and Mel behind Yorick, Olaf and Galio. Kayle takes Guinsoo's, Jeweled Gauntlet and Striker's Flail; Yorick holds the tank line; Smeech is the level-9 cap-out.",
      mistakes:
        "Rolling at 7 is the first mistake. The second is skipping a real tank to field another damage unit. The third is going 9 before Kayle and Yorick are two-star.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "bodyguard-jax",
    name: "Bodyguard Jax",
    tier: "S",
    consensus: {
      score: 3.75,
      sources: [
        { source: "tft.ninja (Jax Reroll)", tier: "S" },
        { source: "EmblemComp (Bodyguard Jax)", tier: "S" },
        { source: "Mobalytics (SeraGuards)", tier: "S" },
        { source: "tft.build (Bodyguard Jax)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Easy",
    summary:
      "A level-6 reroll for three two-cost three-stars: Jax and Seraphine carry, Nasus is the wall, and six Bodyguards give the whole team resistances.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Jax, Nasus and Seraphine. Go 8 after two of the three are three-star.",
    preconditions: [
      "You hold two Jax before 3-2.",
      "You can field two Bodyguards before rolling.",
      "You are not the third player on Jax.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold and Jax is still one-star.",
      instead: "Juggernaut Ashe — the same level-6 reroll shape on uncontested two-costs.",
    },
    counterCase:
      "Three two-cost three-stars or nothing. Missing Jax leaves a wall with no damage; missing Seraphine leaves Jax attacking into a fight he cannot finish.",
    stages: [
      { stage: "2", plan: "Hold Jax, Nasus, Seraphine and Kennen. Take Sword or Belt." },
      { stage: "3", plan: "6 on 3-2 and stop. Slow roll above 50 for Jax, Nasus and Seraphine." },
      { stage: "4", plan: "Stay at 6 until the three-stars are done." },
      { stage: "5+", plan: "8 for Vi, Leona and the last Bodyguards." },
    ],
    itemPriority: [
      {
        unitId: "SET19_jax",
        chain: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_TitansResolve",
        ],
      },
      {
        unitId: "SET19_nasus",
        chain: ["TFT_Item_Crownguard", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"],
      },
      {
        unitId: "SET19_seraphine",
        chain: [
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_StatikkShiv",
        ],
      },
      {
        unitId: "SET19_vi",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_jax", row: 0, col: 1 },
      { unitId: "SET19_nasus", row: 0, col: 3 },
      { unitId: "SET19_ksante", row: 0, col: 5 },
      { unitId: "SET19_kennen", row: 1, col: 0 },
      { unitId: "SET19_leona", row: 1, col: 2 },
      { unitId: "SET19_vi", row: 1, col: 4 },
      { unitId: "SET19_seraphine", row: 3, col: 2 },
      { unitId: "SET19_lillia", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_jax",
        star: 3,
        items: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_TitansResolve",
        ],
      },
      {
        id: "SET19_nasus",
        star: 3,
        items: ["TFT_Item_Crownguard", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"],
      },
      {
        id: "SET19_seraphine",
        star: 3,
        items: [
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_StatikkShiv",
        ],
      },
      { id: "SET19_kennen", star: 3, items: [] },
      { id: "SET19_lillia", star: 3, items: [] },
      { id: "SET19_vi", star: 2, items: [] },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
    ],
    coreUnits: ["SET19_jax", "SET19_nasus", "SET19_seraphine", "SET19_vi", "SET19_leona"],
    flexUnits: ["SET19_ksante", "SET19_kennen", "SET19_lillia"],
    augments: [
      "Items first: Jax needs three completed items and Seraphine needs a caster line.",
      "Econ second: the three-stars are bought with rolls.",
      "One combat augment for the Bodyguard front.",
      "Skip augments that need a trait breakpoint the level-6 board misses.",
    ],
    notes: {
      whyNow:
        "Bodyguard Jax is rated S by tft.ninja (Jax Reroll), EmblemComp (4.28 average over 47.8k games) and Mobalytics (SeraGuards), and A by tft.build. Seraphine and Nasus on the same roll make it one of the most reliable rerolls in the patch.",
      howToPlay:
        "Park at 6 and roll for Jax, Nasus, Seraphine and the cheap Bodyguard bodies. Jax takes Bloodthirster, Shojin and Titan's Resolve; Nasus holds Crownguard and Spirit Visage; Seraphine carries Morello and Void Staff behind them.",
      mistakes:
        "Levelling to 7 before the three-stars is the first mistake. Itemising Nasus before Jax is the second. The third is chasing Kennen and Lillia three-star when Vi and Leona are the better level-8 bodies.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "renegade-qiyana",
    name: "Renegade Qiyana",
    tier: "A",
    consensus: {
      score: 2.8,
      sources: [
        { source: "tft.build (Renegade Qiyana)", tier: "A" },
        { source: "tft.ninja (Qiyana Reroll)", tier: "A" },
        { source: "EmblemComp (Renegade Qiyana)", tier: "A" },
        { source: "Mobalytics (Deadly Duet)", tier: "A" },
        { source: "MID.GG (Evelynn)", tier: "B" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "A level-6 and 7 reroll for Qiyana, Evelynn and Ekko, with Gragas as the wall and Graves as the fourth damage source once the board reaches 8.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll for Qiyana and Evelynn. Go 7 on 4-1 to finish the three-costs, then 8 for Graves and Leona.",
    preconditions: [
      "You hold two Qiyana before 3-2.",
      "Gragas or another real tank is two-star by 3-5.",
      "You are not contesting another Qiyana reroll.",
    ],
    abandon: {
      when: "You are at 7 with 30 gold and Qiyana is still one-star.",
      instead: "K/DA Seraphine — a level-6 reroll on cheaper units with the same trait shell.",
    },
    counterCase:
      "Qiyana and Evelynn are both three-cost three-stars. Missing either leaves a board with one damage source and no way to reach the back line.",
    stages: [
      { stage: "2", plan: "Hold Qiyana, Gragas, Evelynn and Kennen. Take Sword or Gloves." },
      { stage: "3", plan: "6 on 3-2 and roll above 50 for Qiyana and Evelynn." },
      { stage: "4", plan: "7 on 4-1 and keep rolling for the three-stars." },
      { stage: "5+", plan: "8 for Graves, Leona and K'Sante." },
    ],
    itemPriority: [
      {
        unitId: "SET19_qiyana",
        chain: [
          "TFT_Item_UnstableConcoction",
          "TFT_Item_GuardianAngel",
          "TFT_Item_Deathblade",
        ],
      },
      {
        unitId: "SET19_evelynn",
        chain: [
          "TFT_Item_RabadonsDeathcap",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        unitId: "SET19_gragas",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_SpectralGauntlet",
        ],
      },
      {
        unitId: "SET19_graves",
        chain: ["TFT_Item_SteraksGage", "TFT_Item_UnstableConcoction", "TFT_Item_LastWhisper"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_gragas", row: 0, col: 0 },
      { unitId: "SET19_leona", row: 0, col: 2 },
      { unitId: "SET19_ekko", row: 0, col: 4 },
      { unitId: "SET19_ksante", row: 0, col: 6 },
      { unitId: "SET19_evelynn", row: 1, col: 1 },
      { unitId: "SET19_kennen", row: 1, col: 5 },
      { unitId: "SET19_qiyana", row: 3, col: 0 },
      { unitId: "SET19_graves", row: 3, col: 2 },
    ],
    board: [
      {
        id: "SET19_qiyana",
        star: 3,
        items: [
          "TFT_Item_UnstableConcoction",
          "TFT_Item_GuardianAngel",
          "TFT_Item_Deathblade",
        ],
      },
      {
        id: "SET19_evelynn",
        star: 3,
        items: [
          "TFT_Item_RabadonsDeathcap",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        id: "SET19_gragas",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_SpectralGauntlet",
        ],
      },
      {
        id: "SET19_ekko",
        star: 3,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_WarmogsArmor",
        ],
      },
      { id: "SET19_kennen", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
      { id: "SET19_graves", star: 2, items: [] },
      { id: "SET19_leona", star: 2, items: [] },
    ],
    coreUnits: ["SET19_qiyana", "SET19_evelynn", "SET19_gragas", "SET19_ekko", "SET19_kennen"],
    flexUnits: ["SET19_ksante", "SET19_graves", "SET19_leona"],
    augments: [
      "Items first: Qiyana and Evelynn both need completed items.",
      "Econ second: the reroll is the plan.",
      "One combat augment for Gragas and Ekko.",
      "Skip augments that need a trait breakpoint this board misses.",
    ],
    notes: {
      whyNow:
        "Qiyana is a consistent reroll on 19.1c: tft.build, tft.ninja (3.95 average, 2.5% play), EmblemComp (4.37 average) and Mobalytics (Deadly Duet) all rate it A, while MID.GG has the Evelynn core at B.",
      howToPlay:
        "Roll at 6 and 7 for Qiyana, Evelynn and Ekko. Qiyana takes Hand of Justice, Edge of Night and Deathblade; Evelynn takes the caster line; Gragas holds the tank items; Graves and Leona are the level-8 additions.",
      mistakes:
        "Rolling at 6 for Evelynn is the first mistake: the pool at 7 is where the three-costs live. Itemising Graves before Qiyana is the second. The third is slowing the roll by levelling to 8 before the three-stars are done.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "rock-aurora",
    name: "Rock Aurora",
    tier: "A",
    consensus: {
      score: 2.6,
      sources: [
        { source: "Mobalytics (Backline Bangers)", tier: "S" },
        { source: "EmblemComp (Renegade Aurora)", tier: "A" },
        { source: "tft.ninja (Rock Aurora)", tier: "B" },
        { source: "tft.build (Renegade Aurora)", tier: "B" },
        { source: "MID.GG (Alistar)", tier: "B" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "A wide level-8 board around Aurora, Locke and Mel, with Alistar and Galio as the front and Pyke as the level-9 flex threat.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Aurora, Locke, Alistar and Mel, then stop.",
    preconditions: [
      "You have a Rod or Tear for Aurora.",
      "Alistar is reachable at 8.",
      "You are not the fourth player on Aurora and Mel.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and Aurora is still one-star.",
      instead: "Classical Vladimir — a caster carry on a cheaper level-8 shell.",
    },
    counterCase:
      "The board has three four-cost carries and no single one of them wins alone. A roll that misses two of Aurora, Locke and Mel leaves an expensive frontline with no damage.",
    stages: [
      { stage: "2", plan: "Hold Galio, Swain, Bard and Aurora. Take Rod or Tear." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Aurora's first item on a placeholder." },
      { stage: "4", plan: "8 on 4-2. Roll for Aurora, Locke, Alistar and Mel." },
      { stage: "5+", plan: "9 for Pyke and the last legend." },
    ],
    itemPriority: [
      {
        unitId: "SET19_aurora",
        chain: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_StatikkShiv",
        ],
      },
      {
        unitId: "SET19_alistar",
        chain: [
          "TFT_Item_FrozenHeart",
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
        ],
      },
      {
        unitId: "SET19_locke",
        chain: [
          "TFT_Item_GuardianAngel",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        unitId: "SET19_mel",
        chain: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_alistar", row: 0, col: 1 },
      { unitId: "SET19_galio", row: 0, col: 3 },
      { unitId: "SET19_swain", row: 0, col: 5 },
      { unitId: "SET19_pyke", row: 1, col: 3 },
      { unitId: "SET19_aurora", row: 3, col: 0 },
      { unitId: "SET19_mel", row: 3, col: 2 },
      { unitId: "SET19_locke", row: 3, col: 4 },
      { unitId: "SET19_bard", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_aurora",
        star: 2,
        items: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_StatikkShiv",
        ],
      },
      {
        id: "SET19_alistar",
        star: 2,
        items: [
          "TFT_Item_FrozenHeart",
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
        ],
      },
      {
        id: "SET19_locke",
        star: 2,
        items: [
          "TFT_Item_GuardianAngel",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
        ],
      },
      {
        id: "SET19_mel",
        star: 2,
        items: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_swain", star: 2, items: [] },
      { id: "SET19_bard", star: 2, items: [] },
      { id: "SET19_pyke", star: 2, items: [] },
    ],
    coreUnits: ["SET19_aurora", "SET19_alistar", "SET19_locke", "SET19_mel", "SET19_galio"],
    flexUnits: ["SET19_swain", "SET19_bard", "SET19_pyke"],
    augments: [
      "Items first: Aurora, Locke and Mel all want completed items.",
      "Combat second: the board wins long fights.",
      "Econ only from 2-1 to reach 8.",
      "Skip augments that need level 9 to pay out.",
    ],
    notes: {
      whyNow:
        "Rock Aurora sits in the upper half of the 19.1c meta: Mobalytics rates Backline Bangers S, EmblemComp rates Renegade Aurora A (4.39 average), and tft.ninja, tft.build and MID.GG put it at B. tactics.tools also lists it third by average placement (4.25).",
      howToPlay:
        "Fast 8 and roll for Aurora, Locke, Mel, Alistar and Galio. Alistar holds Protector's Vow and tank items, Aurora carries the caster line, and Locke and Mel are the second and third threats. Pyke is the level-9 addition.",
      mistakes:
        "Rolling at 7 for a four-cost is the first mistake. The second is skipping Alistar for a third damage unit. The third is itemising Locke before Aurora.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-15",
  },
  {
    slug: "smeech-operator",
    name: "Smeech Operator",
    tier: "A",
    consensus: {
      score: 2.75,
      sources: [
        { source: "Mobalytics (Smeech Operator)", tier: "S" },
        { source: "tft.build (Jazz Jinx)", tier: "A" },
        { source: "MID.GG (Dr. Mundo)", tier: "B" },
        { source: "tft.ninja (Jazz Jinx)", tier: "B" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 9",
    difficulty: "Hard",
    summary:
      "A fast 9 around Zeri and Smeech: Dr. Mundo and Leona hold the front, eight unlocked traits finish Smeech, and Zeri is the ranged carry behind them.",
    leveling:
      "Level on curve through 7, skip 8, and go 9 on 5-1 or 5-2 with 70+ gold. Roll at 9 for Zeri, Dr. Mundo and Smeech.",
    preconditions: [
      "You are healthy enough to skip level 8.",
      "You can count eight traits for the Smeech unlock.",
      "You have a Sword or Bow line for Zeri before 5-1.",
    ],
    abandon: {
      when: "You are below 40 health at 4-5 and have not seen Zeri.",
      instead: "Juggernaut Ashe — a level-6 reroll that spikes now instead of at 9.",
    },
    counterCase:
      "The comp skips a whole level. A fast 9 that arrives late and poor is a level-8 board with a level-9 price, and without Smeech it has one ranged carry.",
    stages: [
      { stage: "2", plan: "Play for a win streak around Jax, Leona, Galio and Zeri. Slam usable items." },
      { stage: "3", plan: "Keep the streak and level on curve. Hold the cheap Jazz and Juggernaut bodies." },
      { stage: "4", plan: "Sac the stage if it buys level 9. Roll nothing before 9." },
      { stage: "5+", plan: "Roll at 9 for Zeri, Dr. Mundo, Smeech and the last traits." },
    ],
    itemPriority: [
      {
        unitId: "SET19_zeri",
        chain: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_LastWhisper",
        ],
      },
      {
        unitId: "SET19_smeech",
        chain: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_Bloodthirster",
          "TFT_Item_SteraksGage",
        ],
      },
      {
        unitId: "SET19_dr-mundo",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
    ],
    augmentPriority: ["ECON", "ITEMS", "COMBAT"],
    positioning: [
      { unitId: "SET19_leona", row: 0, col: 1 },
      { unitId: "SET19_galio", row: 0, col: 3 },
      { unitId: "SET19_jax", row: 0, col: 5 },
      { unitId: "SET19_dr-mundo", row: 1, col: 1 },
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
        items: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_LastWhisper",
        ],
      },
      {
        id: "SET19_smeech",
        star: 2,
        items: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_Bloodthirster",
          "TFT_Item_SteraksGage",
        ],
      },
      {
        id: "SET19_dr-mundo",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_jax", star: 2, items: [] },
      { id: "SET19_nunu-willump", star: 2, items: [] },
      { id: "SET19_vi", star: 2, items: [] },
      { id: "SET19_bard", star: 2, items: [] },
    ],
    coreUnits: ["SET19_zeri", "SET19_smeech", "SET19_dr-mundo", "SET19_leona", "SET19_galio"],
    flexUnits: ["SET19_jax", "SET19_nunu-willump", "SET19_bard", "SET19_vi"],
    augments: [
      "Econ first: the comp skips a level.",
      "Items second: Zeri needs a full three-item set.",
      "Combat third: the board has the damage already.",
      "Skip augments that trap you at level 8.",
    ],
    notes: {
      whyNow:
        "Mobalytics rates Smeech Operator S. tft.build rates Jazz Jinx A, tft.ninja B and MID.GG Dr. Mundo B (4.42 average over 414k boards). The Jazz shell is one of the highest win-share shapes in the patch.",
      howToPlay:
        "Play for a win streak, skip level 8 and roll at 9. Zeri takes Infinity Edge, Shojin and Last Whisper; Smeech takes the melee bruiser line once eight traits unlock him; Dr. Mundo is the main tank with Leona, Galio and Jax in front.",
      mistakes:
        "Levelling to 8 on the way to 9 is the first mistake. Itemising Smeech before Zeri is the second. The third is rolling before 9 instead of arriving with gold.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "classical-vladimir",
    name: "Classical Vladimir",
    tier: "A",
    consensus: {
      score: 3.33,
      sources: [
        { source: "MID.GG (Vladimir)", tier: "S" },
        { source: "EmblemComp (Classical Thresh)", tier: "A" },
        { source: "tft.ninja (Classical Jhin)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "A two-carry Classical board around Vladimir and Jhin, with Thresh and Galio in front, Mel on the second caster line and Lucian as the cheap trait body.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Vladimir, Jhin and Thresh, then stop.",
    preconditions: [
      "You have a Rod or Tear for Vladimir.",
      "Thresh or Galio is two-star by 4-2.",
      "You are not the fourth player on Jhin.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and neither Vladimir nor Jhin is two-star.",
      instead: "Jazz Frontline — a level-8 flex board that does not depend on a five-cost.",
    },
    counterCase:
      "Vladimir is a five-cost. A level-8 roll that misses him leaves Jhin as the only real damage and turns the board into a weaker Classic Jhin.",
    stages: [
      { stage: "2", plan: "Hold Thresh, Nasus, Vladimir and Jhin. Take Rod or Sword." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Jhin's first item on Lucian." },
      { stage: "4", plan: "8 on 4-2. Roll for Jhin, Thresh, Mel and Vladimir." },
      { stage: "5+", plan: "Stay at 8 and upgrade, or 9 for the last legend." },
    ],
    itemPriority: [
      {
        unitId: "SET19_vladimir",
        chain: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_ArchangelsStaff",
        ],
      },
      {
        unitId: "SET19_jhin",
        chain: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_LastWhisper",
          "TFT_Item_Deathblade",
        ],
      },
      {
        unitId: "SET19_thresh",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_Crownguard",
        ],
      },
      {
        unitId: "SET19_mel",
        chain: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_thresh", row: 0, col: 1 },
      { unitId: "SET19_galio", row: 0, col: 3 },
      { unitId: "SET19_nasus", row: 0, col: 5 },
      { unitId: "SET19_ksante", row: 1, col: 2 },
      { unitId: "SET19_vladimir", row: 3, col: 0 },
      { unitId: "SET19_jhin", row: 3, col: 2 },
      { unitId: "SET19_mel", row: 3, col: 4 },
      { unitId: "SET19_lucian", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_vladimir",
        star: 2,
        items: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_ArchangelsStaff",
        ],
      },
      {
        id: "SET19_jhin",
        star: 2,
        items: [
          "TFT_Item_InfinityEdge",
          "TFT_Item_LastWhisper",
          "TFT_Item_Deathblade",
        ],
      },
      {
        id: "SET19_thresh",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_Crownguard",
        ],
      },
      {
        id: "SET19_mel",
        star: 2,
        items: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_nasus", star: 2, items: [] },
      { id: "SET19_lucian", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
    ],
    coreUnits: ["SET19_vladimir", "SET19_jhin", "SET19_mel", "SET19_thresh", "SET19_galio"],
    flexUnits: ["SET19_nasus", "SET19_lucian", "SET19_ksante"],
    augments: [
      "Items first: Vladimir and Jhin both want completed items.",
      "Combat second for the front row.",
      "Econ only from 2-1 to reach 8.",
      "Skip augments that need a trait breakpoint this board misses.",
    ],
    notes: {
      whyNow:
        "MID.GG rates Vladimir S on 684k boards (4.00 average, 59% top 4, 6.6% of boards). EmblemComp rates Classical Thresh A (4.33 average) and tft.ninja rates the Classical shell A. The board shares pieces with Classic Jhin, which is why the two sit next to each other.",
      howToPlay:
        "Fast 8 for Jhin, Thresh, Mel and Vladimir. Vladimir takes Void Staff, Morello and Archangel's; Jhin takes Infinity Edge, Last Whisper and Deathblade; Thresh holds the tank line and Mel is the second caster.",
      mistakes:
        "Itemising only Jhin is the first mistake. The second is rolling past 8 for a five-cost three-star. The third is skipping Thresh upgrades to chase Vladimir at 9.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "trickshot-draven",
    name: "Trickshot Draven",
    tier: "A",
    consensus: {
      score: 3.25,
      sources: [
        { source: "Mobalytics (Draven n Bass)", tier: "S" },
        { source: "tft.ninja (Draven Reroll)", tier: "A" },
        { source: "tft.build (Trickshot Draven)", tier: "A" },
        { source: "MID.GG (Braum)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Easy",
    summary:
      "A level-7 reroll around three-star Draven and Kai'Sa, with Braum and Illaoi as the wall and Swain, Olaf and Yuumi filling the trait slots.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 7 on 4-1 and slow roll above 50 for Draven, Braum and Kai'Sa. Level 8 only after Draven is three-star.",
    preconditions: [
      "You hold two Draven before 4-1.",
      "Braum or Illaoi is two-star by 4-1.",
      "You are not contesting another Draven reroll.",
    ],
    abandon: {
      when: "You are at 7 with 30 gold and Draven is still one-star.",
      instead: "Juggernaut Ashe — a cheaper reroll on two-costs with the same attack-damage shape.",
    },
    counterCase:
      "The board is a three-cost reroll with one main carry. Missing Draven's three-star leaves Kai'Sa as the only damage, and a level-8 board with one itemised carry is a top-6 board.",
    stages: [
      { stage: "2", plan: "Hold Draven, Braum, Vayne and Olaf. Take Sword or Bow." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Draven's first item on Vayne." },
      { stage: "4", plan: "7 on 4-1. Slow roll for Draven, Braum and Kai'Sa." },
      { stage: "5+", plan: "8 for Swain, Yuumi and the last Trickshot body." },
    ],
    itemPriority: [
      {
        unitId: "SET19_draven",
        chain: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
      },
      {
        unitId: "SET19_braum",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_Crownguard",
        ],
      },
      {
        unitId: "SET19_kaisa",
        chain: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_Morellonomicon",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_olaf", row: 0, col: 1 },
      { unitId: "SET19_braum", row: 0, col: 3 },
      { unitId: "SET19_illaoi", row: 0, col: 5 },
      { unitId: "SET19_swain", row: 1, col: 2 },
      { unitId: "SET19_draven", row: 3, col: 0 },
      { unitId: "SET19_kaisa", row: 3, col: 2 },
      { unitId: "SET19_vayne", row: 3, col: 4 },
      { unitId: "SET19_yuumi", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_draven",
        star: 3,
        items: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
      },
      {
        id: "SET19_braum",
        star: 3,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_Redemption",
          "TFT_Item_Crownguard",
        ],
      },
      {
        id: "SET19_kaisa",
        star: 3,
        items: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_Morellonomicon",
        ],
      },
      { id: "SET19_illaoi", star: 2, items: [] },
      { id: "SET19_vayne", star: 2, items: [] },
      { id: "SET19_swain", star: 2, items: [] },
      { id: "SET19_olaf", star: 2, items: [] },
      { id: "SET19_yuumi", star: 2, items: [] },
    ],
    coreUnits: ["SET19_draven", "SET19_braum", "SET19_kaisa", "SET19_illaoi", "SET19_vayne"],
    flexUnits: ["SET19_swain", "SET19_olaf", "SET19_yuumi"],
    augments: [
      "Items first: Draven needs three completed items.",
      "Econ second: the reroll is the plan.",
      "One combat augment for Braum and Illaoi.",
      "Skip augments that need a trait breakpoint this board misses.",
    ],
    notes: {
      whyNow:
        "Mobalytics rates Draven n Bass S, tft.ninja rates Draven Reroll A (3.88 average, 2.2% win share), tft.build rates Trickshot Draven A and MID.GG rates Braum A (4.27 average).",
      howToPlay:
        "Slow roll at 7 for Draven, Braum and Kai'Sa. Draven takes Deathblade, Infinity Edge and Last Whisper; Braum holds the tank line; Kai'Sa is the second damage source with Guinsoo's and a caster item.",
      mistakes:
        "Rolling at 6 for a three-cost is the first mistake. The second is itemising Kai'Sa before Draven. The third is levelling to 8 before the three-stars are done.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "kda-seraphine",
    name: "K/DA Seraphine",
    tier: "A",
    consensus: {
      score: 3,
      sources: [
        { source: "tft.ninja (Seraphine Reroll)", tier: "S" },
        { source: "Mobalytics (K/DA Rising Stars)", tier: "A" },
        { source: "tft.build (K/DA Seraphine)", tier: "B" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Reroll",
    difficulty: "Medium",
    summary:
      "A level-6 reroll for three-star Seraphine and Neeko, with Gragas and Lillia as the third star, Evelynn on the second caster line and Akali as the level-8 cap-out.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Seraphine, Neeko and Gragas. Go 8 for Akali and Leona after the three-stars.",
    preconditions: [
      "You hold two Neeko before 3-2.",
      "Seraphine is two-star before rolling.",
      "You are not contesting another K/DA reroll.",
    ],
    abandon: {
      when: "You are at 6 with under 30 gold and Neeko is still one-star.",
      instead: "Bodyguard Jax — a level-6 reroll with cheaper upgrades and a real frontline.",
    },
    counterCase:
      "Three one-cost and two-cost three-stars are the engine. Missing Neeko leaves the trait short of its breakpoint and Seraphine without a front.",
    stages: [
      { stage: "2", plan: "Hold Seraphine, Neeko, Gragas and Lillia. Take Tear or Rod." },
      { stage: "3", plan: "6 on 3-2 and stop. Slow roll above 50." },
      { stage: "4", plan: "Stay at 6 until Seraphine, Neeko and Gragas are three-star." },
      { stage: "5+", plan: "8 for Akali (K/DA), Leona and Evelynn." },
    ],
    itemPriority: [
      {
        unitId: "SET19_seraphine",
        chain: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
      {
        unitId: "SET19_neeko",
        chain: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        unitId: "SET19_gragas",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
      {
        unitId: "SET19_evelynn",
        chain: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_UnstableConcoction",
          "TFT_Item_SpearOfShojin",
        ],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_gragas", row: 0, col: 1 },
      { unitId: "SET19_leona", row: 0, col: 3 },
      { unitId: "SET19_ekko", row: 0, col: 5 },
      { unitId: "SET19_akali-kda", row: 1, col: 2 },
      { unitId: "SET19_evelynn", row: 1, col: 4 },
      { unitId: "SET19_seraphine", row: 3, col: 0 },
      { unitId: "SET19_neeko", row: 3, col: 2 },
      { unitId: "SET19_lillia", row: 3, col: 4 },
    ],
    board: [
      {
        id: "SET19_seraphine",
        star: 3,
        items: [
          "TFT_Item_StatikkShiv",
          "TFT_Item_Morellonomicon",
          "TFT_Item_SpearOfShojin",
        ],
      },
      {
        id: "SET19_neeko",
        star: 3,
        items: [
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_SpearOfShojin",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        id: "SET19_gragas",
        star: 3,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
      { id: "SET19_lillia", star: 3, items: [] },
      { id: "SET19_akali-kda", star: 2, items: [] },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_ekko", star: 2, items: [] },
      { id: "SET19_evelynn", star: 2, items: [] },
    ],
    coreUnits: ["SET19_seraphine", "SET19_neeko", "SET19_gragas", "SET19_lillia", "SET19_evelynn"],
    flexUnits: ["SET19_akali-kda", "SET19_leona", "SET19_ekko"],
    augments: [
      "Items first: Seraphine and Neeko both need completed items.",
      "Econ second: the three-stars are bought with rolls.",
      "One combat augment for the front row.",
      "Skip augments that need a trait breakpoint the level-6 board misses.",
    ],
    notes: {
      whyNow:
        "tft.ninja rates Seraphine Reroll S (3.47 average, 2.3% play, 25% win rate), Mobalytics rates K/DA Rising Stars A and tft.build rates K/DA Seraphine B. The board is stronger than the Full Potencial K/DA reroll on the same trait.",
      howToPlay:
        "Park at 6 and roll for Seraphine, Neeko and Gragas. Seraphine takes Void Staff, Morello and Shojin; Neeko takes Jeweled Gauntlet and Striker's Flail; Gragas holds the tank items. Akali and Leona arrive at 8.",
      mistakes:
        "Levelling to 7 before the three-stars is the first mistake. Itemising Lillia before Neeko is the second. The third is rolling for Akali at 6: she is a five-cost.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
  {
    slug: "pentakill-reroll",
    name: "Pentakill Kayle",
    tier: "B",
    consensus: {
      score: 2,
      sources: [
        { source: "tft.ninja (Vertical Pentakill Kayle)", tier: "B" },
        { source: "Mobalytics (Mosh Pit Mayhem)", tier: "B" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 8",
    difficulty: "Medium",
    summary:
      "A level-8 Pentakill board with Kayle as the ranged carry, Mordekaiser as the second threat and Yorick as the wall, with Karthus and the cheap Pentakill bodies filling the trait.",
    leveling:
      "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Kayle, Mordekaiser and Yorick, then stop.",
    preconditions: [
      "You have a Bow for Kayle.",
      "You can field Olaf, Karthus and Annie early without losing the front.",
      "You are not the third player on Kayle.",
    ],
    abandon: {
      when: "You are at 8 with 30 gold and Kayle is still one-star.",
      instead: "Juggernaut Ashe — a level-6 reroll on the same attack-damage items.",
    },
    counterCase:
      "Pentakill wants a long fight and Kayle wants time to scale. A board with no real tank dies before either payoff arrives, and the B reflects that the capped board is stronger than the average one.",
    stages: [
      { stage: "2", plan: "Hold Olaf, Karthus, Annie and Yorick. Take Bow or Sword." },
      { stage: "3", plan: "6 on 3-2, no roll. Slam Guinsoo's on a placeholder." },
      { stage: "4", plan: "8 on 4-2. Roll for Kayle, Mordekaiser, Yorick and Karthus." },
      { stage: "5+", plan: "9 for Smeech and the last Pentakill body." },
    ],
    itemPriority: [
      {
        unitId: "SET19_kayle",
        chain: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        unitId: "SET19_mordekaiser",
        chain: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_GuardianAngel",
        ],
      },
      {
        unitId: "SET19_yorick",
        chain: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
      {
        unitId: "SET19_karthus",
        chain: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"],
      },
    ],
    augmentPriority: ["ITEMS", "COMBAT", "ECON"],
    positioning: [
      { unitId: "SET19_olaf", row: 0, col: 1 },
      { unitId: "SET19_mordekaiser", row: 0, col: 3 },
      { unitId: "SET19_yorick", row: 0, col: 5 },
      { unitId: "SET19_swain", row: 1, col: 2 },
      { unitId: "SET19_viego", row: 1, col: 4 },
      { unitId: "SET19_kayle", row: 3, col: 0 },
      { unitId: "SET19_karthus", row: 3, col: 2 },
      { unitId: "SET19_locke", row: 3, col: 4 },
      { unitId: "SET19_gnar", row: 3, col: 6 },
    ],
    board: [
      {
        id: "SET19_kayle",
        star: 2,
        items: [
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_JeweledGauntlet",
          "TFT_Item_PowerGauntlet",
        ],
      },
      {
        id: "SET19_mordekaiser",
        star: 2,
        items: [
          "TFT_Item_Bloodthirster",
          "TFT_Item_GuinsoosRageblade",
          "TFT_Item_GuardianAngel",
        ],
      },
      {
        id: "SET19_yorick",
        star: 2,
        items: [
          "TFT_Item_GargoyleStoneplate",
          "TFT_Item_WarmogsArmor",
          "TFT_Item_Redemption",
        ],
      },
      {
        id: "SET19_karthus",
        star: 2,
        items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"],
      },
      { id: "SET19_olaf", star: 2, items: [] },
      { id: "SET19_gnar", star: 2, items: [] },
      { id: "SET19_viego", star: 2, items: [] },
      { id: "SET19_swain", star: 2, items: [] },
      { id: "SET19_locke", star: 2, items: [] },
    ],
    coreUnits: ["SET19_kayle", "SET19_mordekaiser", "SET19_yorick", "SET19_karthus", "SET19_olaf"],
    flexUnits: ["SET19_gnar", "SET19_viego", "SET19_swain", "SET19_locke"],
    augments: [
      "Items first: Kayle and Mordekaiser both need completed items.",
      "Combat second: Pentakill wants long fights.",
      "Econ only from 2-1 to reach 8.",
      "Skip augments that need a trait breakpoint this board misses.",
    ],
    notes: {
      whyNow:
        "The 19.1c read replaces the old Olaf and Gnar reroll with the board the ladder actually plays: tft.ninja rates Vertical Pentakill Kayle B (4.03 average, 3.1% play), Mobalytics rates Mosh Pit Mayhem B, and TFT Codex has Pentakill Kayle & Yorick at S.",
      howToPlay:
        "Fast 8 and roll for Kayle, Mordekaiser and Yorick. Kayle takes Guinsoo's, Jeweled Gauntlet and Striker's Flail; Mordekaiser takes Bloodthirster, Guinsoo's and Edge of Night; Yorick holds the tank line; Karthus is the second caster.",
      mistakes:
        "Rolling at 7 for a four-cost is the first mistake. The second is skipping Yorick's tank items to itemise Karthus. The third is going 9 before Kayle and Mordekaiser are two-star.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-15",
  },
  {
    slug: "r-and-b-sona",
    name: "R&B Sona",
    tier: "A",
    consensus: {
      score: 3,
      sources: [
        { source: "TFT Academy (Sona Max Cap, 19.1c)", tier: "A" },
      ],
    },
    setNumber: 19,
    patch: "19.1",
    playstyle: "Fast 9",
    difficulty: "Hard",
    summary:
      "A level-9/10 cap-out around the 7-cost Sona: Mel and Rell hold the R&B link, Dr. Mundo and Smeech carry the front, and Sona's items convert the board into a win condition.",
    leveling:
      "Level on curve to 8, keep health, then go 9 and 10. Roll at 9 for Mel, Rell and Dr. Mundo, then finish at 10 for Sona once the Collab unlock is ready. Do not reroll before 9.",
    preconditions: [
      "You are healthy enough at 4-2 to reach level 9 without rolling.",
      "You can hold Mel and Rell for the R&B link; Mel is the main damage before Sona arrives.",
      "You accept a hard comp: Sona is a 7-cost unlock and the board is not finished without her.",
    ],
    abandon: {
      when: "You are below 40 health at 4-2 and have not seen Mel or Dr. Mundo.",
      instead: "Classical Vladimir — a level-8 board that spikes sooner and needs no 7-cost.",
    },
    counterCase:
      "Without Sona the board is a strong level-9 shell, not the top board our crawl shows: Sona or Rakan boards average 2.45 over 2,825 Master+ boards, but the 7-cost has to arrive. A game that never unlocks Sona is a top-4 attempt, not a win.",
    stages: [
      {
        stage: "2",
        plan: "Level on curve and hold Leona, Galio and K'Sante. Take Tear or Rod for Sona.",
      },
      {
        stage: "3",
        plan: "6 on 3-2, no roll. Slam Adaptive Helm on a placeholder caster if you are winning.",
      },
      {
        stage: "4",
        plan: "8 on 4-2, roll only to stabilise. Hold Mel, Rell and Dr. Mundo; do not chase upgrades you will sell.",
      },
      {
        stage: "5+",
        plan: "9 for Mel, Rell and Dr. Mundo, then 10 for Sona and the Collab unlock. Sona takes Adaptive Helm, Blue Buff and Jeweled Gauntlet.",
      },
    ],
    itemPriority: [
      {
        unitId: "SET19_sona",
        chain: ["TFT_Item_AdaptiveHelm", "TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"],
      },
      {
        unitId: "SET19_mel",
        chain: ["TFT_Item_Morellonomicon", "DA_VoidStaff", "TFT_Item_SpearOfShojin"],
      },
      {
        unitId: "SET19_dr-mundo",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        unitId: "SET19_smeech",
        chain: ["TFT_Item_Bloodthirster", "TFT_Item_InfinityEdge", "TFT_Item_SteraksGage"],
      },
      {
        unitId: "SET19_rell",
        chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_RedBuff"],
      },
    ],
    augmentPriority: ["ITEMS", "ECON", "COMBAT"],
    positioning: [
      { unitId: "SET19_rell", row: 0, col: 0 },
      { unitId: "SET19_dr-mundo", row: 0, col: 1 },
      { unitId: "SET19_leona", row: 0, col: 2 },
      { unitId: "SET19_galio", row: 0, col: 3 },
      { unitId: "SET19_rakan", row: 0, col: 4 },
      { unitId: "SET19_ksante", row: 1, col: 2 },
      { unitId: "SET19_smeech", row: 1, col: 5 },
      { unitId: "SET19_sona", row: 3, col: 1 },
      { unitId: "SET19_mel", row: 3, col: 3 },
    ],
    board: [
      {
        id: "SET19_sona",
        star: 2,
        items: ["TFT_Item_AdaptiveHelm", "TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"],
      },
      {
        id: "SET19_dr-mundo",
        star: 2,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"],
      },
      {
        id: "SET19_smeech",
        star: 2,
        items: ["TFT_Item_Bloodthirster", "TFT_Item_InfinityEdge", "TFT_Item_SteraksGage"],
      },
      {
        id: "SET19_mel",
        star: 2,
        items: ["TFT_Item_Morellonomicon", "DA_VoidStaff", "TFT_Item_SpearOfShojin"],
      },
      {
        id: "SET19_rell",
        star: 2,
        items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_RedBuff"],
      },
      { id: "SET19_rakan", star: 2, items: [] },
      { id: "SET19_leona", star: 2, items: [] },
      { id: "SET19_galio", star: 2, items: [] },
      { id: "SET19_ksante", star: 2, items: [] },
    ],
    coreUnits: ["SET19_sona", "SET19_rell"],
    flexUnits: [
      "SET19_mel",
      "SET19_dr-mundo",
      "SET19_smeech",
      "SET19_rakan",
      "SET19_leona",
      "SET19_galio",
      "SET19_ksante",
    ],
    definingTrait: "SET19_r-b",
    augments: [
      "Items first: Sona needs three completed items, and Mel needs a real caster line before any augment pays.",
      "Econ second: the board is a race to level 9 and 10, so gold is a level.",
      "One combat augment for the front row — Dr. Mundo and Rell are what buy Sona time to cast.",
      "Skip augments that pay out before 9; this board's power spike is late.",
    ],
    notes: {
      whyNow:
        "Our own crawl found this board before the 19.1 lists did: Sona or Rakan boards average 2.45 over 2,825 Master+ boards in our 17 December read (86.5% top 4, 41.3% wins). TFT Academy files Sona Max Cap at A on 19.1c; EmblemComp and MID.GG do not list a Sona board at all. The data says it is the strongest late-game shape in the patch, so it joins the list as a data pick.",
      howToPlay:
        "Play the level curve and hold the R&B pair. Sona takes Adaptive Helm, Blue Buff and Jeweled Gauntlet; Mel takes Morellonomicon, Void Staff and Shojin; Dr. Mundo and Rell hold Gargoyle's, Warmog's and Crownguard; Smeech takes the attack-damage line. Leona, Galio, K'Sante and Rakan are the front-row bodies that keep Sona alive.",
      mistakes:
        "Rolling below 9 for Sona is the first mistake: she is a 7-cost unlock, not a shop unit. The second is itemising Mel before Sona when both are present. The third is buying level 9 with a one-star front line — Mel, Rell and Dr. Mundo have to be upgraded before the level pays.",
    },
    stats: null,
    published: true,
    updatedAt: "2026-12-26",
  },
];
