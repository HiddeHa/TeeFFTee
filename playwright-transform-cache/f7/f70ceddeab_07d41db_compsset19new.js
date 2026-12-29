// 5e24fa289e8d22e4970644c6876f601c855ef1a7
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.set19NewComps = void 0;
/**
 * SET 19 COMP EXPANSION — 19.1c read, 15 December 2026.
 *
 * Eleven new boards plus the updated Pentakill Kayle board. Ratings are the
 * editor's call on the 19.1c read of tft.build, tft.ninja, Mobalytics, MID.GG,
 * EmblemComp and TFT Academy, with the source letters kept on each comp.
 */
const set19NewComps = exports.set19NewComps = [{
  slug: "juggernaut-vayne-pyke",
  name: "Juggernaut Pyke",
  tier: "A",
  consensus: {
    score: 2.6,
    sources: [{
      source: "MID.GG (Pyke)",
      tier: "A"
    }, {
      source: "tft.ninja (Juggernaut Vayne)",
      tier: "A"
    }, {
      source: "tft.build (Juggernaut Vayne)",
      tier: "A"
    }, {
      source: "EmblemComp (Juggernaut Vayne)",
      tier: "A"
    }, {
      source: "Mobalytics (We Will Rock You)",
      tier: "C"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "A wide level-8 Juggernaut board: Vayne and Pyke share the damage, Zac and Olaf hold the front, and the Rock and Trickshot traits fill the last slots.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Vayne, Pyke and Zac, then stop. Level 9 only adds a body.",
  preconditions: ["Vayne has a Bow or Sword item line before 4-2.", "You can field four Juggernaut units at 8 without rolling.", "You are not the third player on Vayne and Pyke."],
  abandon: {
    when: "You are at 8 with 30 gold and neither Vayne nor Pyke is two-star.",
    instead: "Classical Vladimir — a two-carry level-8 board with a cheaper frontline."
  },
  counterCase: "The board needs both Vayne and Pyke upgraded. A one-star Pyke leaves Vayne as the only real damage, and a Vayne without Last Whisper cannot cut a tank front.",
  stages: [{
    stage: "2",
    plan: "Hold Olaf, Vayne, Yorick and Gnar. Take Bow or Sword first."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Vayne's first item on a placeholder."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Vayne, Pyke, Zac and the Juggernaut front."
  }, {
    stage: "5+",
    plan: "Stay at 8 and upgrade. 9 adds Twisted Fate or a second five-cost."
  }],
  itemPriority: [{
    unitId: "SET19_vayne",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_LastWhisper"]
  }, {
    unitId: "SET19_pyke",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_GuardianAngel", "TFT_Item_UnstableConcoction"]
  }, {
    unitId: "SET19_zac",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"]
  }, {
    unitId: "SET19_graves",
    chain: ["TFT_Item_UnstableConcoction", "TFT_Item_SteraksGage", "TFT_Item_PowerGauntlet"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_olaf",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_yorick",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_zac",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_taric",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_pyke",
    row: 1,
    col: 1
  }, {
    unitId: "SET19_gnar",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_vayne",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_graves",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_twisted-fate",
    row: 3,
    col: 4
  }],
  board: [{
    id: "SET19_vayne",
    star: 2,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane", "TFT_Item_LastWhisper"]
  }, {
    id: "SET19_pyke",
    star: 2,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_GuardianAngel", "TFT_Item_UnstableConcoction"]
  }, {
    id: "SET19_zac",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"]
  }, {
    id: "SET19_graves",
    star: 2,
    items: ["TFT_Item_UnstableConcoction", "TFT_Item_SteraksGage", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_olaf",
    star: 2,
    items: []
  }, {
    id: "SET19_yorick",
    star: 2,
    items: []
  }, {
    id: "SET19_gnar",
    star: 2,
    items: []
  }, {
    id: "SET19_taric",
    star: 2,
    items: []
  }, {
    id: "SET19_twisted-fate",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_vayne", "SET19_pyke", "SET19_zac", "SET19_olaf", "SET19_graves"],
  flexUnits: ["SET19_gnar", "SET19_yorick", "SET19_taric", "SET19_twisted-fate"],
  augments: ["Items first: Vayne needs three completed items to carry.", "One combat augment for the Juggernaut front.", "Econ only from 2-1 and only if it helps reach 8 on time.", "Skip augments that need level 9 to pay out."],
  notes: {
    whyNow: "Pyke appears on roughly one in four ladder boards, and this is the largest uncovered board around him: MID.GG rates Pyke A on 757k boards (4.11 average, 59% top 4), tft.ninja rates Juggernaut Vayne A (4.16 average, 6.2% play), and tft.build and EmblemComp also rate it A. Mobalytics files a similar shell at C, which is why this sits at A rather than S.",
    howToPlay: "Roll at 8 for Vayne, Pyke and the Juggernaut wall. Vayne holds the attack-speed and shred items, Pyke is the second threat with bruiser items, Zac is the tank, and Graves and Twisted Fate fill the trait slots in the back.",
    mistakes: "Itemising Pyke before Vayne is the first mistake. The second is rolling for a three-star on a four-cost instead of buying level 9. The third is fielding a one-star Pyke and calling the board finished."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-15"
}, {
  slug: "choreographer-ahri",
  name: "Choreographer Ahri",
  tier: "A",
  consensus: {
    score: 2.8,
    sources: [{
      source: "MID.GG (Ahri & Leona)",
      tier: "S"
    }, {
      source: "tft.build (Choreographer Ahri)",
      tier: "S"
    }, {
      source: "EmblemComp (Choreographer Ahri)",
      tier: "A"
    }, {
      source: "tft.ninja (Choreographer Ahri)",
      tier: "B"
    }, {
      source: "Mobalytics (Ahri's Groove)",
      tier: "C"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "Ahri with a full caster item line behind Garen, Leona and K'Sante, with Alune as the second magic source and three more four-costs filling the level-8 board.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 40 gold. Roll for Ahri, Garen and Alune, then decide whether to stay at 8 or go 9.",
  preconditions: ["Ahri has a Rod or Tear start.", "You can field Garen and Leona by 4-2 without rolling.", "You are not the fourth player on Ahri."],
  abandon: {
    when: "You are at 8 with 30 gold and Ahri is still one-star.",
    instead: "Classical Vladimir — a caster carry with a cheaper item line."
  },
  counterCase: "Ahri is the most played four-cost in the patch. A contested roll at 8 leaves a one-star carry behind a good front, which is a top-6 board. The tier belongs to a two-star Ahri.",
  stages: [{
    stage: "2",
    plan: "Hold Leona, Garen and Alune. Take Rod or Tear."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Ahri's first item on Alune if you own her."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Ahri, Garen and the front row."
  }, {
    stage: "5+",
    plan: "Stay at 8 and upgrade, or 9 for a second legend."
  }],
  itemPriority: [{
    unitId: "SET19_ahri",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_garen",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_SteraksGage", "TFT_Item_WarmogsArmor"]
  }, {
    unitId: "SET19_alune",
    chain: ["TFT_Item_AdaptiveHelm", "TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"]
  }, {
    unitId: "SET19_leona",
    chain: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_garen",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_viego",
    row: 1,
    col: 0
  }, {
    unitId: "SET19_yone",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_malzahar",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_ahri",
    row: 3,
    col: 1
  }, {
    unitId: "SET19_alune",
    row: 3,
    col: 3
  }],
  board: [{
    id: "SET19_ahri",
    star: 2,
    items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_garen",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_SteraksGage", "TFT_Item_WarmogsArmor"]
  }, {
    id: "SET19_alune",
    star: 2,
    items: ["TFT_Item_AdaptiveHelm", "TFT_Item_Morellonomicon", "TFT_Item_StatikkShiv"]
  }, {
    id: "SET19_leona",
    star: 2,
    items: ["TFT_Item_Crownguard", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"]
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_malzahar",
    star: 2,
    items: []
  }, {
    id: "SET19_yone",
    star: 2,
    items: []
  }, {
    id: "SET19_viego",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_ahri", "SET19_garen", "SET19_alune", "SET19_leona", "SET19_ksante"],
  flexUnits: ["SET19_malzahar", "SET19_yone", "SET19_viego"],
  augments: ["Items first: Ahri needs three completed items.", "Econ second — the board is bought at 8.", "One frontline combat augment for Garen and Leona.", "Skip augments that need a trait breakpoint this board does not reach."],
  notes: {
    whyNow: "Ahri is one of the most played carries of 19.1c. MID.GG rates Ahri & Leona S on 452k boards (3.90 average, 62% top 4), tft.build rates Choreographer Ahri S, EmblemComp A (4.43 average, 8.47% pick) and tft.ninja B (4.14 average, 4.5% play). Mobalytics files Ahri's Groove at C, so the lists split. The blend lands at A.",
    howToPlay: "Play for level 8 on time and roll for Ahri, Garen and Alune. Ahri takes Jeweled Gauntlet, Shojin and Striker's Flail; Garen and Leona hold the front with tank items; Alune carries Void Staff and Morellonomicon as the second magic source.",
    mistakes: "Rolling at 7 for Ahri is the first mistake. The second is itemising Alune before Ahri. The third is forgetting Garen: without his frontline the caster back line dies to the first dive."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "juggernaut-ashe",
  name: "Juggernaut Ashe",
  tier: "S",
  consensus: {
    score: 3.6,
    sources: [{
      source: "tft.build (Juggernaut Ashe)",
      tier: "S"
    }, {
      source: "EmblemComp (Juggernaut Ashe)",
      tier: "S"
    }, {
      source: "tft.ninja (Ashe Reroll)",
      tier: "S"
    }, {
      source: "TFT Academy (Ashe Lulu)",
      tier: "A"
    }, {
      source: "Mobalytics (Pop and Volley)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary: "A level-6 two-cost reroll: three-star Ashe and Annie with Lulu behind them, Zac and Yorick holding the front, and three cheap trait bodies filling the last slots.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 gold for Ashe, Annie and Lulu. Go 8 only after two of the three are three-star.",
  preconditions: ["You hold two Ashe before 3-2.", "You are not contesting another Ashe reroll.", "You can field a cheap Juggernaut or Beach Pop front by 3-2."],
  abandon: {
    when: "You are at 6 with under 30 gold and Ashe is still one-star.",
    instead: "Bodyguard Jax — a level-6 reroll with cheaper upgrades and the same shape."
  },
  counterCase: "Three two-cost three-stars are the win condition. Missing Ashe leaves an itemised Annie with no ranged damage; missing Annie leaves Ashe with no front to stand behind.",
  stages: [{
    stage: "2",
    plan: "Hold Ashe, Annie, Lulu and Taric. Take Bow or Sword first."
  }, {
    stage: "3",
    plan: "6 on 3-2 and stop levelling. Slow roll above 50."
  }, {
    stage: "4",
    plan: "Stay at 6 and finish Ashe, Annie and Lulu three-star."
  }, {
    stage: "5+",
    plan: "8 for Zac, Yorick and the last Juggernaut bodies."
  }],
  itemPriority: [{
    unitId: "SET19_ashe",
    chain: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"]
  }, {
    unitId: "SET19_annie",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"]
  }, {
    unitId: "SET19_lulu",
    chain: ["TFT_Item_ArchangelsStaff", "TFT_Item_BlueBuff", "TFT_Item_SpearOfShojin"]
  }, {
    unitId: "SET19_zac",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_RapidFireCannon"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_taric",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_zac",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_yorick",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_annie",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_ashe",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_lulu",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_ziggs",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_syndra",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_ashe",
    star: 3,
    items: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"]
  }, {
    id: "SET19_annie",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_WarmogsArmor"]
  }, {
    id: "SET19_lulu",
    star: 3,
    items: ["TFT_Item_ArchangelsStaff", "TFT_Item_BlueBuff", "TFT_Item_SpearOfShojin"]
  }, {
    id: "SET19_taric",
    star: 3,
    items: []
  }, {
    id: "SET19_zac",
    star: 2,
    items: []
  }, {
    id: "SET19_yorick",
    star: 2,
    items: []
  }, {
    id: "SET19_ziggs",
    star: 2,
    items: []
  }, {
    id: "SET19_syndra",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_ashe", "SET19_annie", "SET19_lulu", "SET19_taric", "SET19_zac"],
  flexUnits: ["SET19_yorick", "SET19_ziggs", "SET19_syndra"],
  augments: ["Items first: Ashe needs three completed items.", "Econ second: the reroll is the plan.", "One combat augment for the front row.", "Skip augments that need a trait breakpoint the level-6 board misses."],
  notes: {
    whyNow: "Ashe is one of the strongest and most consistent boards on 19.1c: tft.build and EmblemComp rate Juggernaut Ashe S, tft.ninja rates Ashe Reroll S, and TFT Academy and Mobalytics put the board at A. The level-6 reroll finishes early and does not need a five-cost.",
    howToPlay: "Park at 6 and roll for Ashe, Annie, Lulu and Taric. Ashe takes the attack-damage line, Annie holds the tank items behind Lulu's shields, and Zac and Yorick are the Juggernaut bodies that arrive at 8.",
    mistakes: "Levelling to 7 before the three-stars is the first mistake. Itemising Ziggs or Syndra before Ashe is the second. The third is rolling for three units at once instead of finishing the uncontested one."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "swiftstriker-kayle",
  name: "Swiftstriker Kayle",
  tier: "S",
  consensus: {
    score: 3.75,
    sources: [{
      source: "tft.build (Swiftstriker Kayle)",
      tier: "S"
    }, {
      source: "EmblemComp (Swiftstriker Kayle)",
      tier: "S"
    }, {
      source: "MID.GG (Kayle)",
      tier: "S"
    }, {
      source: "tft.ninja (Swiftstriker Kayle)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "Kayle on the attack-speed line with Locke and Mel as the second and third threats, Yorick as the wall, and Smeech as the level-9 cap-out.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Kayle, Locke and Yorick. Go 9 only when the core is two-star.",
  preconditions: ["Kayle has a Bow start.", "You can field Yorick or a real tank by 4-2.", "You are not the third player on Kayle."],
  abandon: {
    when: "You are at 8 with 30 gold and Kayle is still one-star.",
    instead: "Classical Vladimir — another level-8 board with a single magic carry."
  },
  counterCase: "Kayle needs time to scale. A board that arrives at 8 without a tank line dies before she reaches her second item breakpoint, and the S belongs to the finished board.",
  stages: [{
    stage: "2",
    plan: "Hold Olaf, Kayle, Swain and Bard. Take Bow first."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Guinsoo's on a placeholder."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Kayle, Locke, Mel and Yorick."
  }, {
    stage: "5+",
    plan: "9 for Smeech and the last legend."
  }],
  itemPriority: [{
    unitId: "SET19_kayle",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_locke",
    chain: ["TFT_Item_GuardianAngel", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    unitId: "SET19_mel",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"]
  }, {
    unitId: "SET19_yorick",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_olaf",
    row: 0,
    col: 0
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_yorick",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_swain",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_smeech",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_kayle",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_mel",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_locke",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_bard",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_kayle",
    star: 2,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_locke",
    star: 2,
    items: ["TFT_Item_GuardianAngel", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    id: "SET19_mel",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"]
  }, {
    id: "SET19_yorick",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"]
  }, {
    id: "SET19_olaf",
    star: 2,
    items: []
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }, {
    id: "SET19_smeech",
    star: 2,
    items: []
  }, {
    id: "SET19_bard",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_kayle", "SET19_locke", "SET19_mel", "SET19_yorick", "SET19_smeech"],
  flexUnits: ["SET19_olaf", "SET19_galio", "SET19_swain", "SET19_bard"],
  augments: ["Items first: Kayle needs three completed items.", "Combat second: the board scales with fight length.", "Econ only from 2-1 to reach 8.", "Skip augments that need a trait breakpoint this board misses."],
  notes: {
    whyNow: "Swiftstriker Kayle is one of the top boards of 19.1c: tft.build and EmblemComp rate it S (EmblemComp has 4.27 average), MID.GG rates Kayle S (4.06 average over 252k boards) and tft.ninja puts it at A (4.03 average, 4.1% play).",
    howToPlay: "Fast 8 and roll for Kayle, Locke and Mel behind Yorick, Olaf and Galio. Kayle takes Guinsoo's, Jeweled Gauntlet and Striker's Flail; Yorick holds the tank line; Smeech is the level-9 cap-out.",
    mistakes: "Rolling at 7 is the first mistake. The second is skipping a real tank to field another damage unit. The third is going 9 before Kayle and Yorick are two-star."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "bodyguard-jax",
  name: "Bodyguard Jax",
  tier: "S",
  consensus: {
    score: 3.75,
    sources: [{
      source: "tft.ninja (Jax Reroll)",
      tier: "S"
    }, {
      source: "EmblemComp (Bodyguard Jax)",
      tier: "S"
    }, {
      source: "Mobalytics (SeraGuards)",
      tier: "S"
    }, {
      source: "tft.build (Bodyguard Jax)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary: "A level-6 reroll for three two-cost three-stars: Jax and Seraphine carry, Nasus is the wall, and six Bodyguards give the whole team resistances.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Jax, Nasus and Seraphine. Go 8 after two of the three are three-star.",
  preconditions: ["You hold two Jax before 3-2.", "You can field two Bodyguards before rolling.", "You are not the third player on Jax."],
  abandon: {
    when: "You are at 6 with under 30 gold and Jax is still one-star.",
    instead: "Juggernaut Ashe — the same level-6 reroll shape on uncontested two-costs."
  },
  counterCase: "Three two-cost three-stars or nothing. Missing Jax leaves a wall with no damage; missing Seraphine leaves Jax attacking into a fight he cannot finish.",
  stages: [{
    stage: "2",
    plan: "Hold Jax, Nasus, Seraphine and Kennen. Take Sword or Belt."
  }, {
    stage: "3",
    plan: "6 on 3-2 and stop. Slow roll above 50 for Jax, Nasus and Seraphine."
  }, {
    stage: "4",
    plan: "Stay at 6 until the three-stars are done."
  }, {
    stage: "5+",
    plan: "8 for Vi, Leona and the last Bodyguards."
  }],
  itemPriority: [{
    unitId: "SET19_jax",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_SpearOfShojin", "TFT_Item_TitansResolve"]
  }, {
    unitId: "SET19_nasus",
    chain: ["TFT_Item_Crownguard", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"]
  }, {
    unitId: "SET19_seraphine",
    chain: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"]
  }, {
    unitId: "SET19_vi",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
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
    unitId: "SET19_kennen",
    row: 1,
    col: 0
  }, {
    unitId: "SET19_leona",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_vi",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_seraphine",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_lillia",
    row: 3,
    col: 4
  }],
  board: [{
    id: "SET19_jax",
    star: 3,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_SpearOfShojin", "TFT_Item_TitansResolve"]
  }, {
    id: "SET19_nasus",
    star: 3,
    items: ["TFT_Item_Crownguard", "TFT_Item_Redemption", "TFT_Item_GargoyleStoneplate"]
  }, {
    id: "SET19_seraphine",
    star: 3,
    items: ["TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"]
  }, {
    id: "SET19_kennen",
    star: 3,
    items: []
  }, {
    id: "SET19_lillia",
    star: 3,
    items: []
  }, {
    id: "SET19_vi",
    star: 2,
    items: []
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_jax", "SET19_nasus", "SET19_seraphine", "SET19_vi", "SET19_leona"],
  flexUnits: ["SET19_ksante", "SET19_kennen", "SET19_lillia"],
  augments: ["Items first: Jax needs three completed items and Seraphine needs a caster line.", "Econ second: the three-stars are bought with rolls.", "One combat augment for the Bodyguard front.", "Skip augments that need a trait breakpoint the level-6 board misses."],
  notes: {
    whyNow: "Bodyguard Jax is rated S by tft.ninja (Jax Reroll), EmblemComp (4.28 average over 47.8k games) and Mobalytics (SeraGuards), and A by tft.build. Seraphine and Nasus on the same roll make it one of the most reliable rerolls in the patch.",
    howToPlay: "Park at 6 and roll for Jax, Nasus, Seraphine and the cheap Bodyguard bodies. Jax takes Bloodthirster, Shojin and Titan's Resolve; Nasus holds Crownguard and Spirit Visage; Seraphine carries Morello and Void Staff behind them.",
    mistakes: "Levelling to 7 before the three-stars is the first mistake. Itemising Nasus before Jax is the second. The third is chasing Kennen and Lillia three-star when Vi and Leona are the better level-8 bodies."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "renegade-qiyana",
  name: "Renegade Qiyana",
  tier: "A",
  consensus: {
    score: 2.8,
    sources: [{
      source: "tft.build (Renegade Qiyana)",
      tier: "A"
    }, {
      source: "tft.ninja (Qiyana Reroll)",
      tier: "A"
    }, {
      source: "EmblemComp (Renegade Qiyana)",
      tier: "A"
    }, {
      source: "Mobalytics (Deadly Duet)",
      tier: "A"
    }, {
      source: "MID.GG (Evelynn)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "A level-6 and 7 reroll for Qiyana, Evelynn and Ekko, with Gragas as the wall and Graves as the fourth damage source once the board reaches 8.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then slow roll for Qiyana and Evelynn. Go 7 on 4-1 to finish the three-costs, then 8 for Graves and Leona.",
  preconditions: ["You hold two Qiyana before 3-2.", "Gragas or another real tank is two-star by 3-5.", "You are not contesting another Qiyana reroll."],
  abandon: {
    when: "You are at 7 with 30 gold and Qiyana is still one-star.",
    instead: "K/DA Seraphine — a level-6 reroll on cheaper units with the same trait shell."
  },
  counterCase: "Qiyana and Evelynn are both three-cost three-stars. Missing either leaves a board with one damage source and no way to reach the back line.",
  stages: [{
    stage: "2",
    plan: "Hold Qiyana, Gragas, Evelynn and Kennen. Take Sword or Gloves."
  }, {
    stage: "3",
    plan: "6 on 3-2 and roll above 50 for Qiyana and Evelynn."
  }, {
    stage: "4",
    plan: "7 on 4-1 and keep rolling for the three-stars."
  }, {
    stage: "5+",
    plan: "8 for Graves, Leona and K'Sante."
  }],
  itemPriority: [{
    unitId: "SET19_qiyana",
    chain: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Deathblade"]
  }, {
    unitId: "SET19_evelynn",
    chain: ["TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    unitId: "SET19_gragas",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_SpectralGauntlet"]
  }, {
    unitId: "SET19_graves",
    chain: ["TFT_Item_SteraksGage", "TFT_Item_UnstableConcoction", "TFT_Item_LastWhisper"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_gragas",
    row: 0,
    col: 0
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_ekko",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_ksante",
    row: 0,
    col: 6
  }, {
    unitId: "SET19_evelynn",
    row: 1,
    col: 1
  }, {
    unitId: "SET19_kennen",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_qiyana",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_graves",
    row: 3,
    col: 2
  }],
  board: [{
    id: "SET19_qiyana",
    star: 3,
    items: ["TFT_Item_UnstableConcoction", "TFT_Item_GuardianAngel", "TFT_Item_Deathblade"]
  }, {
    id: "SET19_evelynn",
    star: 3,
    items: ["TFT_Item_RabadonsDeathcap", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    id: "SET19_gragas",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_ekko",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"]
  }, {
    id: "SET19_kennen",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }, {
    id: "SET19_graves",
    star: 2,
    items: []
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_qiyana", "SET19_evelynn", "SET19_gragas", "SET19_ekko", "SET19_kennen"],
  flexUnits: ["SET19_ksante", "SET19_graves", "SET19_leona"],
  augments: ["Items first: Qiyana and Evelynn both need completed items.", "Econ second: the reroll is the plan.", "One combat augment for Gragas and Ekko.", "Skip augments that need a trait breakpoint this board misses."],
  notes: {
    whyNow: "Qiyana is a consistent reroll on 19.1c: tft.build, tft.ninja (3.95 average, 2.5% play), EmblemComp (4.37 average) and Mobalytics (Deadly Duet) all rate it A, while MID.GG has the Evelynn core at B.",
    howToPlay: "Roll at 6 and 7 for Qiyana, Evelynn and Ekko. Qiyana takes Hand of Justice, Edge of Night and Deathblade; Evelynn takes the caster line; Gragas holds the tank items; Graves and Leona are the level-8 additions.",
    mistakes: "Rolling at 6 for Evelynn is the first mistake: the pool at 7 is where the three-costs live. Itemising Graves before Qiyana is the second. The third is slowing the roll by levelling to 8 before the three-stars are done."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "rock-aurora",
  name: "Rock Aurora",
  tier: "A",
  consensus: {
    score: 2.6,
    sources: [{
      source: "Mobalytics (Backline Bangers)",
      tier: "S"
    }, {
      source: "EmblemComp (Renegade Aurora)",
      tier: "A"
    }, {
      source: "tft.ninja (Rock Aurora)",
      tier: "B"
    }, {
      source: "tft.build (Renegade Aurora)",
      tier: "B"
    }, {
      source: "MID.GG (Alistar)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "A wide level-8 board around Aurora, Locke and Mel, with Alistar and Galio as the front and Pyke as the level-9 flex threat.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Aurora, Locke, Alistar and Mel, then stop.",
  preconditions: ["You have a Rod or Tear for Aurora.", "Alistar is reachable at 8.", "You are not the fourth player on Aurora and Mel."],
  abandon: {
    when: "You are at 8 with 30 gold and Aurora is still one-star.",
    instead: "Classical Vladimir — a caster carry on a cheaper level-8 shell."
  },
  counterCase: "The board has three four-cost carries and no single one of them wins alone. A roll that misses two of Aurora, Locke and Mel leaves an expensive frontline with no damage.",
  stages: [{
    stage: "2",
    plan: "Hold Galio, Swain, Bard and Aurora. Take Rod or Tear."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Aurora's first item on a placeholder."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Aurora, Locke, Alistar and Mel."
  }, {
    stage: "5+",
    plan: "9 for Pyke and the last legend."
  }],
  itemPriority: [{
    unitId: "SET19_aurora",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"]
  }, {
    unitId: "SET19_alistar",
    chain: ["TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"]
  }, {
    unitId: "SET19_locke",
    chain: ["TFT_Item_GuardianAngel", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    unitId: "SET19_mel",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_alistar",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_swain",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_pyke",
    row: 1,
    col: 3
  }, {
    unitId: "SET19_aurora",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_mel",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_locke",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_bard",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_aurora",
    star: 2,
    items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_StatikkShiv"]
  }, {
    id: "SET19_alistar",
    star: 2,
    items: ["TFT_Item_FrozenHeart", "TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption"]
  }, {
    id: "SET19_locke",
    star: 2,
    items: ["TFT_Item_GuardianAngel", "TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction"]
  }, {
    id: "SET19_mel",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }, {
    id: "SET19_bard",
    star: 2,
    items: []
  }, {
    id: "SET19_pyke",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_aurora", "SET19_alistar", "SET19_locke", "SET19_mel", "SET19_galio"],
  flexUnits: ["SET19_swain", "SET19_bard", "SET19_pyke"],
  augments: ["Items first: Aurora, Locke and Mel all want completed items.", "Combat second: the board wins long fights.", "Econ only from 2-1 to reach 8.", "Skip augments that need level 9 to pay out."],
  notes: {
    whyNow: "Rock Aurora sits in the upper half of the 19.1c meta: Mobalytics rates Backline Bangers S, EmblemComp rates Renegade Aurora A (4.39 average), and tft.ninja, tft.build and MID.GG put it at B. tactics.tools also lists it third by average placement (4.25).",
    howToPlay: "Fast 8 and roll for Aurora, Locke, Mel, Alistar and Galio. Alistar holds Protector's Vow and tank items, Aurora carries the caster line, and Locke and Mel are the second and third threats. Pyke is the level-9 addition.",
    mistakes: "Rolling at 7 for a four-cost is the first mistake. The second is skipping Alistar for a third damage unit. The third is itemising Locke before Aurora."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-15"
}, {
  slug: "smeech-operator",
  name: "Smeech Operator",
  tier: "A",
  consensus: {
    score: 2.75,
    sources: [{
      source: "Mobalytics (Smeech Operator)",
      tier: "S"
    }, {
      source: "tft.build (Jazz Jinx)",
      tier: "A"
    }, {
      source: "MID.GG (Dr. Mundo)",
      tier: "B"
    }, {
      source: "tft.ninja (Jazz Jinx)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary: "A fast 9 around Zeri and Smeech: Dr. Mundo and Leona hold the front, eight unlocked traits finish Smeech, and Zeri is the ranged carry behind them.",
  leveling: "Level on curve through 7, skip 8, and go 9 on 5-1 or 5-2 with 70+ gold. Roll at 9 for Zeri, Dr. Mundo and Smeech.",
  preconditions: ["You are healthy enough to skip level 8.", "You can count eight traits for the Smeech unlock.", "You have a Sword or Bow line for Zeri before 5-1."],
  abandon: {
    when: "You are below 40 health at 4-5 and have not seen Zeri.",
    instead: "Juggernaut Ashe — a level-6 reroll that spikes now instead of at 9."
  },
  counterCase: "The comp skips a whole level. A fast 9 that arrives late and poor is a level-8 board with a level-9 price, and without Smeech it has one ranged carry.",
  stages: [{
    stage: "2",
    plan: "Play for a win streak around Jax, Leona, Galio and Zeri. Slam usable items."
  }, {
    stage: "3",
    plan: "Keep the streak and level on curve. Hold the cheap Jazz and Juggernaut bodies."
  }, {
    stage: "4",
    plan: "Sac the stage if it buys level 9. Roll nothing before 9."
  }, {
    stage: "5+",
    plan: "Roll at 9 for Zeri, Dr. Mundo, Smeech and the last traits."
  }],
  itemPriority: [{
    unitId: "SET19_zeri",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_SpearOfShojin", "TFT_Item_LastWhisper"]
  }, {
    unitId: "SET19_smeech",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_dr-mundo",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }],
  augmentPriority: ["ECON", "ITEMS", "COMBAT"],
  positioning: [{
    unitId: "SET19_leona",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_jax",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_dr-mundo",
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
    id: "SET19_smeech",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_Bloodthirster", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_dr-mundo",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    id: "SET19_leona",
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
  }, {
    id: "SET19_nunu-willump",
    star: 2,
    items: []
  }, {
    id: "SET19_vi",
    star: 2,
    items: []
  }, {
    id: "SET19_bard",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_zeri", "SET19_smeech", "SET19_dr-mundo", "SET19_leona", "SET19_galio"],
  flexUnits: ["SET19_jax", "SET19_nunu-willump", "SET19_bard", "SET19_vi"],
  augments: ["Econ first: the comp skips a level.", "Items second: Zeri needs a full three-item set.", "Combat third: the board has the damage already.", "Skip augments that trap you at level 8."],
  notes: {
    whyNow: "Mobalytics rates Smeech Operator S. tft.build rates Jazz Jinx A, tft.ninja B and MID.GG Dr. Mundo B (4.42 average over 414k boards). The Jazz shell is one of the highest win-share shapes in the patch.",
    howToPlay: "Play for a win streak, skip level 8 and roll at 9. Zeri takes Infinity Edge, Shojin and Last Whisper; Smeech takes the melee bruiser line once eight traits unlock him; Dr. Mundo is the main tank with Leona, Galio and Jax in front.",
    mistakes: "Levelling to 8 on the way to 9 is the first mistake. Itemising Smeech before Zeri is the second. The third is rolling before 9 instead of arriving with gold."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "classical-vladimir",
  name: "Classical Vladimir",
  tier: "A",
  consensus: {
    score: 3.33,
    sources: [{
      source: "MID.GG (Vladimir)",
      tier: "S"
    }, {
      source: "EmblemComp (Classical Thresh)",
      tier: "A"
    }, {
      source: "tft.ninja (Classical Jhin)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "A two-carry Classical board around Vladimir and Jhin, with Thresh and Galio in front, Mel on the second caster line and Lucian as the cheap trait body.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Vladimir, Jhin and Thresh, then stop.",
  preconditions: ["You have a Rod or Tear for Vladimir.", "Thresh or Galio is two-star by 4-2.", "You are not the fourth player on Jhin."],
  abandon: {
    when: "You are at 8 with 30 gold and neither Vladimir nor Jhin is two-star.",
    instead: "Jazz Frontline — a level-8 flex board that does not depend on a five-cost."
  },
  counterCase: "Vladimir is a five-cost. A level-8 roll that misses him leaves Jhin as the only real damage and turns the board into a weaker Classic Jhin.",
  stages: [{
    stage: "2",
    plan: "Hold Thresh, Nasus, Vladimir and Jhin. Take Rod or Sword."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Jhin's first item on Lucian."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Jhin, Thresh, Mel and Vladimir."
  }, {
    stage: "5+",
    plan: "Stay at 8 and upgrade, or 9 for the last legend."
  }],
  itemPriority: [{
    unitId: "SET19_vladimir",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"]
  }, {
    unitId: "SET19_jhin",
    chain: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_Deathblade"]
  }, {
    unitId: "SET19_thresh",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"]
  }, {
    unitId: "SET19_mel",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_thresh",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_nasus",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_ksante",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_vladimir",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_jhin",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_mel",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_lucian",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_vladimir",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_jhin",
    star: 2,
    items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_Deathblade"]
  }, {
    id: "SET19_thresh",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"]
  }, {
    id: "SET19_mel",
    star: 2,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }, {
    id: "SET19_galio",
    star: 2,
    items: []
  }, {
    id: "SET19_nasus",
    star: 2,
    items: []
  }, {
    id: "SET19_lucian",
    star: 2,
    items: []
  }, {
    id: "SET19_ksante",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_vladimir", "SET19_jhin", "SET19_mel", "SET19_thresh", "SET19_galio"],
  flexUnits: ["SET19_nasus", "SET19_lucian", "SET19_ksante"],
  augments: ["Items first: Vladimir and Jhin both want completed items.", "Combat second for the front row.", "Econ only from 2-1 to reach 8.", "Skip augments that need a trait breakpoint this board misses."],
  notes: {
    whyNow: "MID.GG rates Vladimir S on 684k boards (4.00 average, 59% top 4, 6.6% of boards). EmblemComp rates Classical Thresh A (4.33 average) and tft.ninja rates the Classical shell A. The board shares pieces with Classic Jhin, which is why the two sit next to each other.",
    howToPlay: "Fast 8 for Jhin, Thresh, Mel and Vladimir. Vladimir takes Void Staff, Morello and Archangel's; Jhin takes Infinity Edge, Last Whisper and Deathblade; Thresh holds the tank line and Mel is the second caster.",
    mistakes: "Itemising only Jhin is the first mistake. The second is rolling past 8 for a five-cost three-star. The third is skipping Thresh upgrades to chase Vladimir at 9."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "trickshot-draven",
  name: "Trickshot Draven",
  tier: "A",
  consensus: {
    score: 3.25,
    sources: [{
      source: "Mobalytics (Draven n Bass)",
      tier: "S"
    }, {
      source: "tft.ninja (Draven Reroll)",
      tier: "A"
    }, {
      source: "tft.build (Trickshot Draven)",
      tier: "A"
    }, {
      source: "MID.GG (Braum)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Easy",
  summary: "A level-7 reroll around three-star Draven and Kai'Sa, with Braum and Illaoi as the wall and Swain, Olaf and Yuumi filling the trait slots.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 7 on 4-1 and slow roll above 50 for Draven, Braum and Kai'Sa. Level 8 only after Draven is three-star.",
  preconditions: ["You hold two Draven before 4-1.", "Braum or Illaoi is two-star by 4-1.", "You are not contesting another Draven reroll."],
  abandon: {
    when: "You are at 7 with 30 gold and Draven is still one-star.",
    instead: "Juggernaut Ashe — a cheaper reroll on two-costs with the same attack-damage shape."
  },
  counterCase: "The board is a three-cost reroll with one main carry. Missing Draven's three-star leaves Kai'Sa as the only damage, and a level-8 board with one itemised carry is a top-6 board.",
  stages: [{
    stage: "2",
    plan: "Hold Draven, Braum, Vayne and Olaf. Take Sword or Bow."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Draven's first item on Vayne."
  }, {
    stage: "4",
    plan: "7 on 4-1. Slow roll for Draven, Braum and Kai'Sa."
  }, {
    stage: "5+",
    plan: "8 for Swain, Yuumi and the last Trickshot body."
  }],
  itemPriority: [{
    unitId: "SET19_draven",
    chain: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"]
  }, {
    unitId: "SET19_braum",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"]
  }, {
    unitId: "SET19_kaisa",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_olaf",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_braum",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_illaoi",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_swain",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_draven",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_kaisa",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_vayne",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_yuumi",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_draven",
    star: 3,
    items: ["TFT_Item_Deathblade", "TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"]
  }, {
    id: "SET19_braum",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_Crownguard"]
  }, {
    id: "SET19_kaisa",
    star: 3,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon"]
  }, {
    id: "SET19_illaoi",
    star: 2,
    items: []
  }, {
    id: "SET19_vayne",
    star: 2,
    items: []
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }, {
    id: "SET19_olaf",
    star: 2,
    items: []
  }, {
    id: "SET19_yuumi",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_draven", "SET19_braum", "SET19_kaisa", "SET19_illaoi", "SET19_vayne"],
  flexUnits: ["SET19_swain", "SET19_olaf", "SET19_yuumi"],
  augments: ["Items first: Draven needs three completed items.", "Econ second: the reroll is the plan.", "One combat augment for Braum and Illaoi.", "Skip augments that need a trait breakpoint this board misses."],
  notes: {
    whyNow: "Mobalytics rates Draven n Bass S, tft.ninja rates Draven Reroll A (3.88 average, 2.2% win share), tft.build rates Trickshot Draven A and MID.GG rates Braum A (4.27 average).",
    howToPlay: "Slow roll at 7 for Draven, Braum and Kai'Sa. Draven takes Deathblade, Infinity Edge and Last Whisper; Braum holds the tank line; Kai'Sa is the second damage source with Guinsoo's and a caster item.",
    mistakes: "Rolling at 6 for a three-cost is the first mistake. The second is itemising Kai'Sa before Draven. The third is levelling to 8 before the three-stars are done."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "kda-seraphine",
  name: "K/DA Seraphine",
  tier: "A",
  consensus: {
    score: 3,
    sources: [{
      source: "tft.ninja (Seraphine Reroll)",
      tier: "S"
    }, {
      source: "Mobalytics (K/DA Rising Stars)",
      tier: "A"
    }, {
      source: "tft.build (K/DA Seraphine)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Reroll",
  difficulty: "Medium",
  summary: "A level-6 reroll for three-star Seraphine and Neeko, with Gragas and Lillia as the third star, Evelynn on the second caster line and Akali as the level-8 cap-out.",
  leveling: "Level 4 on 2-1, 6 on 3-2, then slow roll above 50 for Seraphine, Neeko and Gragas. Go 8 for Akali and Leona after the three-stars.",
  preconditions: ["You hold two Neeko before 3-2.", "Seraphine is two-star before rolling.", "You are not contesting another K/DA reroll."],
  abandon: {
    when: "You are at 6 with under 30 gold and Neeko is still one-star.",
    instead: "Bodyguard Jax — a level-6 reroll with cheaper upgrades and a real frontline."
  },
  counterCase: "Three one-cost and two-cost three-stars are the engine. Missing Neeko leaves the trait short of its breakpoint and Seraphine without a front.",
  stages: [{
    stage: "2",
    plan: "Hold Seraphine, Neeko, Gragas and Lillia. Take Tear or Rod."
  }, {
    stage: "3",
    plan: "6 on 3-2 and stop. Slow roll above 50."
  }, {
    stage: "4",
    plan: "Stay at 6 until Seraphine, Neeko and Gragas are three-star."
  }, {
    stage: "5+",
    plan: "8 for Akali (K/DA), Leona and Evelynn."
  }],
  itemPriority: [{
    unitId: "SET19_seraphine",
    chain: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }, {
    unitId: "SET19_neeko",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_gragas",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    unitId: "SET19_evelynn",
    chain: ["TFT_Item_JeweledGauntlet", "TFT_Item_UnstableConcoction", "TFT_Item_SpearOfShojin"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_gragas",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_ekko",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_akali-kda",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_evelynn",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_seraphine",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_neeko",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_lillia",
    row: 3,
    col: 4
  }],
  board: [{
    id: "SET19_seraphine",
    star: 3,
    items: ["TFT_Item_StatikkShiv", "TFT_Item_Morellonomicon", "TFT_Item_SpearOfShojin"]
  }, {
    id: "SET19_neeko",
    star: 3,
    items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_gragas",
    star: 3,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    id: "SET19_lillia",
    star: 3,
    items: []
  }, {
    id: "SET19_akali-kda",
    star: 2,
    items: []
  }, {
    id: "SET19_leona",
    star: 2,
    items: []
  }, {
    id: "SET19_ekko",
    star: 2,
    items: []
  }, {
    id: "SET19_evelynn",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_seraphine", "SET19_neeko", "SET19_gragas", "SET19_lillia", "SET19_evelynn"],
  flexUnits: ["SET19_akali-kda", "SET19_leona", "SET19_ekko"],
  augments: ["Items first: Seraphine and Neeko both need completed items.", "Econ second: the three-stars are bought with rolls.", "One combat augment for the front row.", "Skip augments that need a trait breakpoint the level-6 board misses."],
  notes: {
    whyNow: "tft.ninja rates Seraphine Reroll S (3.47 average, 2.3% play, 25% win rate), Mobalytics rates K/DA Rising Stars A and tft.build rates K/DA Seraphine B. The board is stronger than the Full Potencial K/DA reroll on the same trait.",
    howToPlay: "Park at 6 and roll for Seraphine, Neeko and Gragas. Seraphine takes Void Staff, Morello and Shojin; Neeko takes Jeweled Gauntlet and Striker's Flail; Gragas holds the tank items. Akali and Leona arrive at 8.",
    mistakes: "Levelling to 7 before the three-stars is the first mistake. Itemising Lillia before Neeko is the second. The third is rolling for Akali at 6: she is a five-cost."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}, {
  slug: "pentakill-reroll",
  name: "Pentakill Kayle",
  tier: "B",
  consensus: {
    score: 2,
    sources: [{
      source: "tft.ninja (Vertical Pentakill Kayle)",
      tier: "B"
    }, {
      source: "Mobalytics (Mosh Pit Mayhem)",
      tier: "B"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 8",
  difficulty: "Medium",
  summary: "A level-8 Pentakill board with Kayle as the ranged carry, Mordekaiser as the second threat and Yorick as the wall, with Karthus and the cheap Pentakill bodies filling the trait.",
  leveling: "Level 4 on 2-1, 6 on 3-2, 8 on 4-2 with 30+ gold. Roll for Kayle, Mordekaiser and Yorick, then stop.",
  preconditions: ["You have a Bow for Kayle.", "You can field Olaf, Karthus and Annie early without losing the front.", "You are not the third player on Kayle."],
  abandon: {
    when: "You are at 8 with 30 gold and Kayle is still one-star.",
    instead: "Juggernaut Ashe — a level-6 reroll on the same attack-damage items."
  },
  counterCase: "Pentakill wants a long fight and Kayle wants time to scale. A board with no real tank dies before either payoff arrives, and the B reflects that the capped board is stronger than the average one.",
  stages: [{
    stage: "2",
    plan: "Hold Olaf, Karthus, Annie and Yorick. Take Bow or Sword."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Guinsoo's on a placeholder."
  }, {
    stage: "4",
    plan: "8 on 4-2. Roll for Kayle, Mordekaiser, Yorick and Karthus."
  }, {
    stage: "5+",
    plan: "9 for Smeech and the last Pentakill body."
  }],
  itemPriority: [{
    unitId: "SET19_kayle",
    chain: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"]
  }, {
    unitId: "SET19_mordekaiser",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel"]
  }, {
    unitId: "SET19_yorick",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    unitId: "SET19_karthus",
    chain: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"]
  }],
  augmentPriority: ["ITEMS", "COMBAT", "ECON"],
  positioning: [{
    unitId: "SET19_olaf",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_mordekaiser",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_yorick",
    row: 0,
    col: 5
  }, {
    unitId: "SET19_swain",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_viego",
    row: 1,
    col: 4
  }, {
    unitId: "SET19_kayle",
    row: 3,
    col: 0
  }, {
    unitId: "SET19_karthus",
    row: 3,
    col: 2
  }, {
    unitId: "SET19_locke",
    row: 3,
    col: 4
  }, {
    unitId: "SET19_gnar",
    row: 3,
    col: 6
  }],
  board: [{
    id: "SET19_kayle",
    star: 2,
    items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"]
  }, {
    id: "SET19_mordekaiser",
    star: 2,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_GuinsoosRageblade", "TFT_Item_GuardianAngel"]
  }, {
    id: "SET19_yorick",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_Redemption"]
  }, {
    id: "SET19_karthus",
    star: 2,
    items: ["TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet", "TFT_Item_ArchangelsStaff"]
  }, {
    id: "SET19_olaf",
    star: 2,
    items: []
  }, {
    id: "SET19_gnar",
    star: 2,
    items: []
  }, {
    id: "SET19_viego",
    star: 2,
    items: []
  }, {
    id: "SET19_swain",
    star: 2,
    items: []
  }, {
    id: "SET19_locke",
    star: 2,
    items: []
  }],
  coreUnits: ["SET19_kayle", "SET19_mordekaiser", "SET19_yorick", "SET19_karthus", "SET19_olaf"],
  flexUnits: ["SET19_gnar", "SET19_viego", "SET19_swain", "SET19_locke"],
  augments: ["Items first: Kayle and Mordekaiser both need completed items.", "Combat second: Pentakill wants long fights.", "Econ only from 2-1 to reach 8.", "Skip augments that need a trait breakpoint this board misses."],
  notes: {
    whyNow: "The 19.1c read replaces the old Olaf and Gnar reroll with the board the ladder actually plays: tft.ninja rates Vertical Pentakill Kayle B (4.03 average, 3.1% play), Mobalytics rates Mosh Pit Mayhem B, and TFT Codex has Pentakill Kayle & Yorick at S.",
    howToPlay: "Fast 8 and roll for Kayle, Mordekaiser and Yorick. Kayle takes Guinsoo's, Jeweled Gauntlet and Striker's Flail; Mordekaiser takes Bloodthirster, Guinsoo's and Edge of Night; Yorick holds the tank line; Karthus is the second caster.",
    mistakes: "Rolling at 7 for a four-cost is the first mistake. The second is skipping Yorick's tank items to itemise Karthus. The third is going 9 before Kayle and Mordekaiser are two-star."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-15"
}, {
  slug: "r-and-b-sona",
  name: "R&B Sona",
  tier: "A",
  consensus: {
    score: 3,
    sources: [{
      source: "TFT Academy (Sona Max Cap, 19.1c)",
      tier: "A"
    }]
  },
  setNumber: 19,
  patch: "19.1",
  playstyle: "Fast 9",
  difficulty: "Hard",
  summary: "A level-9/10 cap-out around the 7-cost Sona: Mel and Rell hold the R&B link, Dr. Mundo and Smeech carry the front, and Sona's items convert the board into a win condition.",
  leveling: "Level on curve to 8, keep health, then go 9 and 10. Roll at 9 for Mel, Rell and Dr. Mundo, then finish at 10 for Sona once the Collab unlock is ready. Do not reroll before 9.",
  preconditions: ["You are healthy enough at 4-2 to reach level 9 without rolling.", "You can hold Mel and Rell for the R&B link; Mel is the main damage before Sona arrives.", "You accept a hard comp: Sona is a 7-cost unlock and the board is not finished without her."],
  abandon: {
    when: "You are below 40 health at 4-2 and have not seen Mel or Dr. Mundo.",
    instead: "Classical Vladimir — a level-8 board that spikes sooner and needs no 7-cost."
  },
  counterCase: "Without Sona the board is a strong level-9 shell, not the top board our crawl shows: Sona or Rakan boards average 2.45 over 2,825 Master+ boards, but the 7-cost has to arrive. A game that never unlocks Sona is a top-4 attempt, not a win.",
  stages: [{
    stage: "2",
    plan: "Level on curve and hold Leona, Galio and K'Sante. Take Tear or Rod for Sona."
  }, {
    stage: "3",
    plan: "6 on 3-2, no roll. Slam Adaptive Helm on a placeholder caster if you are winning."
  }, {
    stage: "4",
    plan: "8 on 4-2, roll only to stabilise. Hold Mel, Rell and Dr. Mundo; do not chase upgrades you will sell."
  }, {
    stage: "5+",
    plan: "9 for Mel, Rell and Dr. Mundo, then 10 for Sona and the Collab unlock. Sona takes Adaptive Helm, Blue Buff and Jeweled Gauntlet."
  }],
  itemPriority: [{
    unitId: "SET19_sona",
    chain: ["TFT_Item_AdaptiveHelm", "TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"]
  }, {
    unitId: "SET19_mel",
    chain: ["TFT_Item_Morellonomicon", "DA_VoidStaff", "TFT_Item_SpearOfShojin"]
  }, {
    unitId: "SET19_dr-mundo",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    unitId: "SET19_smeech",
    chain: ["TFT_Item_Bloodthirster", "TFT_Item_InfinityEdge", "TFT_Item_SteraksGage"]
  }, {
    unitId: "SET19_rell",
    chain: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_RedBuff"]
  }],
  augmentPriority: ["ITEMS", "ECON", "COMBAT"],
  positioning: [{
    unitId: "SET19_rell",
    row: 0,
    col: 0
  }, {
    unitId: "SET19_dr-mundo",
    row: 0,
    col: 1
  }, {
    unitId: "SET19_leona",
    row: 0,
    col: 2
  }, {
    unitId: "SET19_galio",
    row: 0,
    col: 3
  }, {
    unitId: "SET19_rakan",
    row: 0,
    col: 4
  }, {
    unitId: "SET19_ksante",
    row: 1,
    col: 2
  }, {
    unitId: "SET19_smeech",
    row: 1,
    col: 5
  }, {
    unitId: "SET19_sona",
    row: 3,
    col: 1
  }, {
    unitId: "SET19_mel",
    row: 3,
    col: 3
  }],
  board: [{
    id: "SET19_sona",
    star: 2,
    items: ["TFT_Item_AdaptiveHelm", "TFT_Item_BlueBuff", "TFT_Item_JeweledGauntlet"]
  }, {
    id: "SET19_dr-mundo",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SpectralGauntlet"]
  }, {
    id: "SET19_smeech",
    star: 2,
    items: ["TFT_Item_Bloodthirster", "TFT_Item_InfinityEdge", "TFT_Item_SteraksGage"]
  }, {
    id: "SET19_mel",
    star: 2,
    items: ["TFT_Item_Morellonomicon", "DA_VoidStaff", "TFT_Item_SpearOfShojin"]
  }, {
    id: "SET19_rell",
    star: 2,
    items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Crownguard", "TFT_Item_RedBuff"]
  }, {
    id: "SET19_rakan",
    star: 2,
    items: []
  }, {
    id: "SET19_leona",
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
  }],
  coreUnits: ["SET19_sona", "SET19_rell"],
  flexUnits: ["SET19_mel", "SET19_dr-mundo", "SET19_smeech", "SET19_rakan", "SET19_leona", "SET19_galio", "SET19_ksante"],
  definingTrait: "SET19_r-b",
  augments: ["Items first: Sona needs three completed items, and Mel needs a real caster line before any augment pays.", "Econ second: the board is a race to level 9 and 10, so gold is a level.", "One combat augment for the front row — Dr. Mundo and Rell are what buy Sona time to cast.", "Skip augments that pay out before 9; this board's power spike is late."],
  notes: {
    whyNow: "Our own crawl found this board before the 19.1 lists did: Sona or Rakan boards average 2.45 over 2,825 Master+ boards in our 17 December read (86.5% top 4, 41.3% wins). TFT Academy files Sona Max Cap at A on 19.1c; EmblemComp and MID.GG do not list a Sona board at all. The data says it is the strongest late-game shape in the patch, so it joins the list as a data pick.",
    howToPlay: "Play the level curve and hold the R&B pair. Sona takes Adaptive Helm, Blue Buff and Jeweled Gauntlet; Mel takes Morellonomicon, Void Staff and Shojin; Dr. Mundo and Rell hold Gargoyle's, Warmog's and Crownguard; Smeech takes the attack-damage line. Leona, Galio, K'Sante and Rakan are the front-row bodies that keep Sona alive.",
    mistakes: "Rolling below 9 for Sona is the first mistake: she is a 7-cost unlock, not a shop unit. The second is itemising Mel before Sona when both are present. The third is buying level 9 with a one-star front line — Mel, Rell and Dr. Mundo have to be upgraded before the level pays."
  },
  stats: null,
  published: true,
  updatedAt: "2026-12-26"
}];
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJzZXQxOU5ld0NvbXBzIiwiZXhwb3J0cyIsInNsdWciLCJuYW1lIiwidGllciIsImNvbnNlbnN1cyIsInNjb3JlIiwic291cmNlcyIsInNvdXJjZSIsInNldE51bWJlciIsInBhdGNoIiwicGxheXN0eWxlIiwiZGlmZmljdWx0eSIsInN1bW1hcnkiLCJsZXZlbGluZyIsInByZWNvbmRpdGlvbnMiLCJhYmFuZG9uIiwid2hlbiIsImluc3RlYWQiLCJjb3VudGVyQ2FzZSIsInN0YWdlcyIsInN0YWdlIiwicGxhbiIsIml0ZW1Qcmlvcml0eSIsInVuaXRJZCIsImNoYWluIiwiYXVnbWVudFByaW9yaXR5IiwicG9zaXRpb25pbmciLCJyb3ciLCJjb2wiLCJib2FyZCIsImlkIiwic3RhciIsIml0ZW1zIiwiY29yZVVuaXRzIiwiZmxleFVuaXRzIiwiYXVnbWVudHMiLCJub3RlcyIsIndoeU5vdyIsImhvd1RvUGxheSIsIm1pc3Rha2VzIiwic3RhdHMiLCJwdWJsaXNoZWQiLCJ1cGRhdGVkQXQiLCJkZWZpbmluZ1RyYWl0Il0sInNvdXJjZXMiOlsiY29tcHMtc2V0LTE5LW5ldy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IENvbXAgfSBmcm9tIFwiLi90eXBlc1wiO1xyXG5cclxuLyoqXHJcbiAqIFNFVCAxOSBDT01QIEVYUEFOU0lPTiDigJQgMTkuMWMgcmVhZCwgMTUgRGVjZW1iZXIgMjAyNi5cclxuICpcclxuICogRWxldmVuIG5ldyBib2FyZHMgcGx1cyB0aGUgdXBkYXRlZCBQZW50YWtpbGwgS2F5bGUgYm9hcmQuIFJhdGluZ3MgYXJlIHRoZVxyXG4gKiBlZGl0b3IncyBjYWxsIG9uIHRoZSAxOS4xYyByZWFkIG9mIHRmdC5idWlsZCwgdGZ0Lm5pbmphLCBNb2JhbHl0aWNzLCBNSUQuR0csXHJcbiAqIEVtYmxlbUNvbXAgYW5kIFRGVCBBY2FkZW15LCB3aXRoIHRoZSBzb3VyY2UgbGV0dGVycyBrZXB0IG9uIGVhY2ggY29tcC5cclxuICovXHJcbmV4cG9ydCBjb25zdCBzZXQxOU5ld0NvbXBzOiBDb21wW10gPSBbXHJcbiAge1xyXG4gICAgc2x1ZzogXCJqdWdnZXJuYXV0LXZheW5lLXB5a2VcIixcclxuICAgIG5hbWU6IFwiSnVnZ2VybmF1dCBQeWtlXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMi42LFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChQeWtlKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoSnVnZ2VybmF1dCBWYXluZSlcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKEp1Z2dlcm5hdXQgVmF5bmUpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiRW1ibGVtQ29tcCAoSnVnZ2VybmF1dCBWYXluZSlcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChXZSBXaWxsIFJvY2sgWW91KVwiLCB0aWVyOiBcIkNcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiRmFzdCA4XCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIHdpZGUgbGV2ZWwtOCBKdWdnZXJuYXV0IGJvYXJkOiBWYXluZSBhbmQgUHlrZSBzaGFyZSB0aGUgZGFtYWdlLCBaYWMgYW5kIE9sYWYgaG9sZCB0aGUgZnJvbnQsIGFuZCB0aGUgUm9jayBhbmQgVHJpY2tzaG90IHRyYWl0cyBmaWxsIHRoZSBsYXN0IHNsb3RzLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDMwKyBnb2xkLiBSb2xsIGZvciBWYXluZSwgUHlrZSBhbmQgWmFjLCB0aGVuIHN0b3AuIExldmVsIDkgb25seSBhZGRzIGEgYm9keS5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJWYXluZSBoYXMgYSBCb3cgb3IgU3dvcmQgaXRlbSBsaW5lIGJlZm9yZSA0LTIuXCIsXHJcbiAgICAgIFwiWW91IGNhbiBmaWVsZCBmb3VyIEp1Z2dlcm5hdXQgdW5pdHMgYXQgOCB3aXRob3V0IHJvbGxpbmcuXCIsXHJcbiAgICAgIFwiWW91IGFyZSBub3QgdGhlIHRoaXJkIHBsYXllciBvbiBWYXluZSBhbmQgUHlrZS5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA4IHdpdGggMzAgZ29sZCBhbmQgbmVpdGhlciBWYXluZSBub3IgUHlrZSBpcyB0d28tc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDogXCJDbGFzc2ljYWwgVmxhZGltaXIg4oCUIGEgdHdvLWNhcnJ5IGxldmVsLTggYm9hcmQgd2l0aCBhIGNoZWFwZXIgZnJvbnRsaW5lLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlRoZSBib2FyZCBuZWVkcyBib3RoIFZheW5lIGFuZCBQeWtlIHVwZ3JhZGVkLiBBIG9uZS1zdGFyIFB5a2UgbGVhdmVzIFZheW5lIGFzIHRoZSBvbmx5IHJlYWwgZGFtYWdlLCBhbmQgYSBWYXluZSB3aXRob3V0IExhc3QgV2hpc3BlciBjYW5ub3QgY3V0IGEgdGFuayBmcm9udC5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJIb2xkIE9sYWYsIFZheW5lLCBZb3JpY2sgYW5kIEduYXIuIFRha2UgQm93IG9yIFN3b3JkIGZpcnN0LlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiM1wiLCBwbGFuOiBcIjYgb24gMy0yLCBubyByb2xsLiBTbGFtIFZheW5lJ3MgZmlyc3QgaXRlbSBvbiBhIHBsYWNlaG9sZGVyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNFwiLCBwbGFuOiBcIjggb24gNC0yLiBSb2xsIGZvciBWYXluZSwgUHlrZSwgWmFjIGFuZCB0aGUgSnVnZ2VybmF1dCBmcm9udC5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjUrXCIsIHBsYW46IFwiU3RheSBhdCA4IGFuZCB1cGdyYWRlLiA5IGFkZHMgVHdpc3RlZCBGYXRlIG9yIGEgc2Vjb25kIGZpdmUtY29zdC5cIiB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3ZheW5lXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VpbnNvb3NSYWdlYmxhZGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUnVuYWFuc0h1cnJpY2FuZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfcHlrZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VhcmRpYW5BbmdlbFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9VbnN0YWJsZUNvbmNvY3Rpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3phY1wiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZ3JhdmVzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1Vuc3RhYmxlQ29uY29jdGlvblwiLCBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCIsIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiQ09NQkFUXCIsIFwiRUNPTlwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X29sYWZcIiwgcm93OiAwLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfeW9yaWNrXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3phY1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90YXJpY1wiLCByb3c6IDAsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9weWtlXCIsIHJvdzogMSwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2duYXJcIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfdmF5bmVcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZ3JhdmVzXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3R3aXN0ZWQtZmF0ZVwiLCByb3c6IDMsIGNvbDogNCB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV92YXluZVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VpbnNvb3NSYWdlYmxhZGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUnVuYWFuc0h1cnJpY2FuZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9weWtlXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1YXJkaWFuQW5nZWxcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3phY1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2dyYXZlc1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX1Vuc3RhYmxlQ29uY29jdGlvblwiLCBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCIsIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9vbGFmXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3lvcmlja1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9nbmFyXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3RhcmljXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3R3aXN0ZWQtZmF0ZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcIlNFVDE5X3ZheW5lXCIsIFwiU0VUMTlfcHlrZVwiLCBcIlNFVDE5X3phY1wiLCBcIlNFVDE5X29sYWZcIiwgXCJTRVQxOV9ncmF2ZXNcIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X2duYXJcIiwgXCJTRVQxOV95b3JpY2tcIiwgXCJTRVQxOV90YXJpY1wiLCBcIlNFVDE5X3R3aXN0ZWQtZmF0ZVwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IFZheW5lIG5lZWRzIHRocmVlIGNvbXBsZXRlZCBpdGVtcyB0byBjYXJyeS5cIixcclxuICAgICAgXCJPbmUgY29tYmF0IGF1Z21lbnQgZm9yIHRoZSBKdWdnZXJuYXV0IGZyb250LlwiLFxyXG4gICAgICBcIkVjb24gb25seSBmcm9tIDItMSBhbmQgb25seSBpZiBpdCBoZWxwcyByZWFjaCA4IG9uIHRpbWUuXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG5lZWQgbGV2ZWwgOSB0byBwYXkgb3V0LlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIlB5a2UgYXBwZWFycyBvbiByb3VnaGx5IG9uZSBpbiBmb3VyIGxhZGRlciBib2FyZHMsIGFuZCB0aGlzIGlzIHRoZSBsYXJnZXN0IHVuY292ZXJlZCBib2FyZCBhcm91bmQgaGltOiBNSUQuR0cgcmF0ZXMgUHlrZSBBIG9uIDc1N2sgYm9hcmRzICg0LjExIGF2ZXJhZ2UsIDU5JSB0b3AgNCksIHRmdC5uaW5qYSByYXRlcyBKdWdnZXJuYXV0IFZheW5lIEEgKDQuMTYgYXZlcmFnZSwgNi4yJSBwbGF5KSwgYW5kIHRmdC5idWlsZCBhbmQgRW1ibGVtQ29tcCBhbHNvIHJhdGUgaXQgQS4gTW9iYWx5dGljcyBmaWxlcyBhIHNpbWlsYXIgc2hlbGwgYXQgQywgd2hpY2ggaXMgd2h5IHRoaXMgc2l0cyBhdCBBIHJhdGhlciB0aGFuIFMuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlJvbGwgYXQgOCBmb3IgVmF5bmUsIFB5a2UgYW5kIHRoZSBKdWdnZXJuYXV0IHdhbGwuIFZheW5lIGhvbGRzIHRoZSBhdHRhY2stc3BlZWQgYW5kIHNocmVkIGl0ZW1zLCBQeWtlIGlzIHRoZSBzZWNvbmQgdGhyZWF0IHdpdGggYnJ1aXNlciBpdGVtcywgWmFjIGlzIHRoZSB0YW5rLCBhbmQgR3JhdmVzIGFuZCBUd2lzdGVkIEZhdGUgZmlsbCB0aGUgdHJhaXQgc2xvdHMgaW4gdGhlIGJhY2suXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiSXRlbWlzaW5nIFB5a2UgYmVmb3JlIFZheW5lIGlzIHRoZSBmaXJzdCBtaXN0YWtlLiBUaGUgc2Vjb25kIGlzIHJvbGxpbmcgZm9yIGEgdGhyZWUtc3RhciBvbiBhIGZvdXItY29zdCBpbnN0ZWFkIG9mIGJ1eWluZyBsZXZlbCA5LiBUaGUgdGhpcmQgaXMgZmllbGRpbmcgYSBvbmUtc3RhciBQeWtlIGFuZCBjYWxsaW5nIHRoZSBib2FyZCBmaW5pc2hlZC5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTE1XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImNob3Jlb2dyYXBoZXItYWhyaVwiLFxyXG4gICAgbmFtZTogXCJDaG9yZW9ncmFwaGVyIEFocmlcIixcclxuICAgIHRpZXI6IFwiQVwiLFxyXG4gICAgY29uc2Vuc3VzOiB7XHJcbiAgICAgIHNjb3JlOiAyLjgsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKEFocmkgJiBMZW9uYSlcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKENob3Jlb2dyYXBoZXIgQWhyaSlcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChDaG9yZW9ncmFwaGVyIEFocmkpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChDaG9yZW9ncmFwaGVyIEFocmkpXCIsIHRpZXI6IFwiQlwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoQWhyaSdzIEdyb292ZSlcIiwgdGllcjogXCJDXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOFwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJNZWRpdW1cIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQWhyaSB3aXRoIGEgZnVsbCBjYXN0ZXIgaXRlbSBsaW5lIGJlaGluZCBHYXJlbiwgTGVvbmEgYW5kIEsnU2FudGUsIHdpdGggQWx1bmUgYXMgdGhlIHNlY29uZCBtYWdpYyBzb3VyY2UgYW5kIHRocmVlIG1vcmUgZm91ci1jb3N0cyBmaWxsaW5nIHRoZSBsZXZlbC04IGJvYXJkLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDQwIGdvbGQuIFJvbGwgZm9yIEFocmksIEdhcmVuIGFuZCBBbHVuZSwgdGhlbiBkZWNpZGUgd2hldGhlciB0byBzdGF5IGF0IDggb3IgZ28gOS5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJBaHJpIGhhcyBhIFJvZCBvciBUZWFyIHN0YXJ0LlwiLFxyXG4gICAgICBcIllvdSBjYW4gZmllbGQgR2FyZW4gYW5kIExlb25hIGJ5IDQtMiB3aXRob3V0IHJvbGxpbmcuXCIsXHJcbiAgICAgIFwiWW91IGFyZSBub3QgdGhlIGZvdXJ0aCBwbGF5ZXIgb24gQWhyaS5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA4IHdpdGggMzAgZ29sZCBhbmQgQWhyaSBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDogXCJDbGFzc2ljYWwgVmxhZGltaXIg4oCUIGEgY2FzdGVyIGNhcnJ5IHdpdGggYSBjaGVhcGVyIGl0ZW0gbGluZS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJBaHJpIGlzIHRoZSBtb3N0IHBsYXllZCBmb3VyLWNvc3QgaW4gdGhlIHBhdGNoLiBBIGNvbnRlc3RlZCByb2xsIGF0IDggbGVhdmVzIGEgb25lLXN0YXIgY2FycnkgYmVoaW5kIGEgZ29vZCBmcm9udCwgd2hpY2ggaXMgYSB0b3AtNiBib2FyZC4gVGhlIHRpZXIgYmVsb25ncyB0byBhIHR3by1zdGFyIEFocmkuXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAgeyBzdGFnZTogXCIyXCIsIHBsYW46IFwiSG9sZCBMZW9uYSwgR2FyZW4gYW5kIEFsdW5lLiBUYWtlIFJvZCBvciBUZWFyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiM1wiLCBwbGFuOiBcIjYgb24gMy0yLCBubyByb2xsLiBTbGFtIEFocmkncyBmaXJzdCBpdGVtIG9uIEFsdW5lIGlmIHlvdSBvd24gaGVyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNFwiLCBwbGFuOiBcIjggb24gNC0yLiBSb2xsIGZvciBBaHJpLCBHYXJlbiBhbmQgdGhlIGZyb250IHJvdy5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjUrXCIsIHBsYW46IFwiU3RheSBhdCA4IGFuZCB1cGdyYWRlLCBvciA5IGZvciBhIHNlY29uZCBsZWdlbmQuXCIgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9haHJpXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZ2FyZW5cIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3RlcmFrc0dhZ2VcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9hbHVuZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0FkYXB0aXZlSGVsbVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbGVvbmFcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhcmVuXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2tzYW50ZVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sZW9uYVwiLCByb3c6IDAsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV92aWVnb1wiLCByb3c6IDEsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV95b25lXCIsIHJvdzogMSwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X21hbHphaGFyXCIsIHJvdzogMSwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2FocmlcIiwgcm93OiAzLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYWx1bmVcIiwgcm93OiAzLCBjb2w6IDMgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfYWhyaVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9nYXJlblwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9hbHVuZVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQWRhcHRpdmVIZWxtXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2xlb25hXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rc2FudGVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbWFsemFoYXJcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfeW9uZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV92aWVnb1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcIlNFVDE5X2FocmlcIiwgXCJTRVQxOV9nYXJlblwiLCBcIlNFVDE5X2FsdW5lXCIsIFwiU0VUMTlfbGVvbmFcIiwgXCJTRVQxOV9rc2FudGVcIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X21hbHphaGFyXCIsIFwiU0VUMTlfeW9uZVwiLCBcIlNFVDE5X3ZpZWdvXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogQWhyaSBuZWVkcyB0aHJlZSBjb21wbGV0ZWQgaXRlbXMuXCIsXHJcbiAgICAgIFwiRWNvbiBzZWNvbmQg4oCUIHRoZSBib2FyZCBpcyBib3VnaHQgYXQgOC5cIixcclxuICAgICAgXCJPbmUgZnJvbnRsaW5lIGNvbWJhdCBhdWdtZW50IGZvciBHYXJlbiBhbmQgTGVvbmEuXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG5lZWQgYSB0cmFpdCBicmVha3BvaW50IHRoaXMgYm9hcmQgZG9lcyBub3QgcmVhY2guXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiQWhyaSBpcyBvbmUgb2YgdGhlIG1vc3QgcGxheWVkIGNhcnJpZXMgb2YgMTkuMWMuIE1JRC5HRyByYXRlcyBBaHJpICYgTGVvbmEgUyBvbiA0NTJrIGJvYXJkcyAoMy45MCBhdmVyYWdlLCA2MiUgdG9wIDQpLCB0ZnQuYnVpbGQgcmF0ZXMgQ2hvcmVvZ3JhcGhlciBBaHJpIFMsIEVtYmxlbUNvbXAgQSAoNC40MyBhdmVyYWdlLCA4LjQ3JSBwaWNrKSBhbmQgdGZ0Lm5pbmphIEIgKDQuMTQgYXZlcmFnZSwgNC41JSBwbGF5KS4gTW9iYWx5dGljcyBmaWxlcyBBaHJpJ3MgR3Jvb3ZlIGF0IEMsIHNvIHRoZSBsaXN0cyBzcGxpdC4gVGhlIGJsZW5kIGxhbmRzIGF0IEEuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBsYXkgZm9yIGxldmVsIDggb24gdGltZSBhbmQgcm9sbCBmb3IgQWhyaSwgR2FyZW4gYW5kIEFsdW5lLiBBaHJpIHRha2VzIEpld2VsZWQgR2F1bnRsZXQsIFNob2ppbiBhbmQgU3RyaWtlcidzIEZsYWlsOyBHYXJlbiBhbmQgTGVvbmEgaG9sZCB0aGUgZnJvbnQgd2l0aCB0YW5rIGl0ZW1zOyBBbHVuZSBjYXJyaWVzIFZvaWQgU3RhZmYgYW5kIE1vcmVsbG9ub21pY29uIGFzIHRoZSBzZWNvbmQgbWFnaWMgc291cmNlLlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIlJvbGxpbmcgYXQgNyBmb3IgQWhyaSBpcyB0aGUgZmlyc3QgbWlzdGFrZS4gVGhlIHNlY29uZCBpcyBpdGVtaXNpbmcgQWx1bmUgYmVmb3JlIEFocmkuIFRoZSB0aGlyZCBpcyBmb3JnZXR0aW5nIEdhcmVuOiB3aXRob3V0IGhpcyBmcm9udGxpbmUgdGhlIGNhc3RlciBiYWNrIGxpbmUgZGllcyB0byB0aGUgZmlyc3QgZGl2ZS5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcImp1Z2dlcm5hdXQtYXNoZVwiLFxyXG4gICAgbmFtZTogXCJKdWdnZXJuYXV0IEFzaGVcIixcclxuICAgIHRpZXI6IFwiU1wiLFxyXG4gICAgY29uc2Vuc3VzOiB7XHJcbiAgICAgIHNjb3JlOiAzLjYsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKEp1Z2dlcm5hdXQgQXNoZSlcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChKdWdnZXJuYXV0IEFzaGUpXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChBc2hlIFJlcm9sbClcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJURlQgQWNhZGVteSAoQXNoZSBMdWx1KVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcIk1vYmFseXRpY3MgKFBvcCBhbmQgVm9sbGV5KVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIkVhc3lcIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC02IHR3by1jb3N0IHJlcm9sbDogdGhyZWUtc3RhciBBc2hlIGFuZCBBbm5pZSB3aXRoIEx1bHUgYmVoaW5kIHRoZW0sIFphYyBhbmQgWW9yaWNrIGhvbGRpbmcgdGhlIGZyb250LCBhbmQgdGhyZWUgY2hlYXAgdHJhaXQgYm9kaWVzIGZpbGxpbmcgdGhlIGxhc3Qgc2xvdHMuXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCA0IG9uIDItMSwgNiBvbiAzLTIsIHRoZW4gc2xvdyByb2xsIGFib3ZlIDUwIGdvbGQgZm9yIEFzaGUsIEFubmllIGFuZCBMdWx1LiBHbyA4IG9ubHkgYWZ0ZXIgdHdvIG9mIHRoZSB0aHJlZSBhcmUgdGhyZWUtc3Rhci5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaG9sZCB0d28gQXNoZSBiZWZvcmUgMy0yLlwiLFxyXG4gICAgICBcIllvdSBhcmUgbm90IGNvbnRlc3RpbmcgYW5vdGhlciBBc2hlIHJlcm9sbC5cIixcclxuICAgICAgXCJZb3UgY2FuIGZpZWxkIGEgY2hlYXAgSnVnZ2VybmF1dCBvciBCZWFjaCBQb3AgZnJvbnQgYnkgMy0yLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDYgd2l0aCB1bmRlciAzMCBnb2xkIGFuZCBBc2hlIGlzIHN0aWxsIG9uZS1zdGFyLlwiLFxyXG4gICAgICBpbnN0ZWFkOiBcIkJvZHlndWFyZCBKYXgg4oCUIGEgbGV2ZWwtNiByZXJvbGwgd2l0aCBjaGVhcGVyIHVwZ3JhZGVzIGFuZCB0aGUgc2FtZSBzaGFwZS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaHJlZSB0d28tY29zdCB0aHJlZS1zdGFycyBhcmUgdGhlIHdpbiBjb25kaXRpb24uIE1pc3NpbmcgQXNoZSBsZWF2ZXMgYW4gaXRlbWlzZWQgQW5uaWUgd2l0aCBubyByYW5nZWQgZGFtYWdlOyBtaXNzaW5nIEFubmllIGxlYXZlcyBBc2hlIHdpdGggbm8gZnJvbnQgdG8gc3RhbmQgYmVoaW5kLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHsgc3RhZ2U6IFwiMlwiLCBwbGFuOiBcIkhvbGQgQXNoZSwgQW5uaWUsIEx1bHUgYW5kIFRhcmljLiBUYWtlIEJvdyBvciBTd29yZCBmaXJzdC5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjNcIiwgcGxhbjogXCI2IG9uIDMtMiBhbmQgc3RvcCBsZXZlbGxpbmcuIFNsb3cgcm9sbCBhYm92ZSA1MC5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjRcIiwgcGxhbjogXCJTdGF5IGF0IDYgYW5kIGZpbmlzaCBBc2hlLCBBbm5pZSBhbmQgTHVsdSB0aHJlZS1zdGFyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNStcIiwgcGxhbjogXCI4IGZvciBaYWMsIFlvcmljayBhbmQgdGhlIGxhc3QgSnVnZ2VybmF1dCBib2RpZXMuXCIgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9hc2hlXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9hbm5pZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2x1bHVcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQmx1ZUJ1ZmZcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfemFjXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmFwaWRGaXJlQ2Fubm9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3RhcmljXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3phY1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV95b3JpY2tcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYW5uaWVcIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfYXNoZVwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sdWx1XCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ppZ2dzXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3N5bmRyYVwiLCByb3c6IDMsIGNvbDogNiB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9hc2hlXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fRGVhdGhibGFkZVwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0xhc3RXaGlzcGVyXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfYW5uaWVcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfbHVsdVwiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQXJjaGFuZ2Vsc1N0YWZmXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0JsdWVCdWZmXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3RhcmljXCIsIHN0YXI6IDMsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3phY1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV95b3JpY2tcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfemlnZ3NcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfc3luZHJhXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfYXNoZVwiLCBcIlNFVDE5X2FubmllXCIsIFwiU0VUMTlfbHVsdVwiLCBcIlNFVDE5X3RhcmljXCIsIFwiU0VUMTlfemFjXCJdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV95b3JpY2tcIiwgXCJTRVQxOV96aWdnc1wiLCBcIlNFVDE5X3N5bmRyYVwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IEFzaGUgbmVlZHMgdGhyZWUgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkVjb24gc2Vjb25kOiB0aGUgcmVyb2xsIGlzIHRoZSBwbGFuLlwiLFxyXG4gICAgICBcIk9uZSBjb21iYXQgYXVnbWVudCBmb3IgdGhlIGZyb250IHJvdy5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgbmVlZCBhIHRyYWl0IGJyZWFrcG9pbnQgdGhlIGxldmVsLTYgYm9hcmQgbWlzc2VzLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIkFzaGUgaXMgb25lIG9mIHRoZSBzdHJvbmdlc3QgYW5kIG1vc3QgY29uc2lzdGVudCBib2FyZHMgb24gMTkuMWM6IHRmdC5idWlsZCBhbmQgRW1ibGVtQ29tcCByYXRlIEp1Z2dlcm5hdXQgQXNoZSBTLCB0ZnQubmluamEgcmF0ZXMgQXNoZSBSZXJvbGwgUywgYW5kIFRGVCBBY2FkZW15IGFuZCBNb2JhbHl0aWNzIHB1dCB0aGUgYm9hcmQgYXQgQS4gVGhlIGxldmVsLTYgcmVyb2xsIGZpbmlzaGVzIGVhcmx5IGFuZCBkb2VzIG5vdCBuZWVkIGEgZml2ZS1jb3N0LlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJQYXJrIGF0IDYgYW5kIHJvbGwgZm9yIEFzaGUsIEFubmllLCBMdWx1IGFuZCBUYXJpYy4gQXNoZSB0YWtlcyB0aGUgYXR0YWNrLWRhbWFnZSBsaW5lLCBBbm5pZSBob2xkcyB0aGUgdGFuayBpdGVtcyBiZWhpbmQgTHVsdSdzIHNoaWVsZHMsIGFuZCBaYWMgYW5kIFlvcmljayBhcmUgdGhlIEp1Z2dlcm5hdXQgYm9kaWVzIHRoYXQgYXJyaXZlIGF0IDguXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiTGV2ZWxsaW5nIHRvIDcgYmVmb3JlIHRoZSB0aHJlZS1zdGFycyBpcyB0aGUgZmlyc3QgbWlzdGFrZS4gSXRlbWlzaW5nIFppZ2dzIG9yIFN5bmRyYSBiZWZvcmUgQXNoZSBpcyB0aGUgc2Vjb25kLiBUaGUgdGhpcmQgaXMgcm9sbGluZyBmb3IgdGhyZWUgdW5pdHMgYXQgb25jZSBpbnN0ZWFkIG9mIGZpbmlzaGluZyB0aGUgdW5jb250ZXN0ZWQgb25lLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwic3dpZnRzdHJpa2VyLWtheWxlXCIsXHJcbiAgICBuYW1lOiBcIlN3aWZ0c3RyaWtlciBLYXlsZVwiLFxyXG4gICAgdGllcjogXCJTXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDMuNzUsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKFN3aWZ0c3RyaWtlciBLYXlsZSlcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChTd2lmdHN0cmlrZXIgS2F5bGUpXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChLYXlsZSlcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKFN3aWZ0c3RyaWtlciBLYXlsZSlcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOFwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJNZWRpdW1cIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiS2F5bGUgb24gdGhlIGF0dGFjay1zcGVlZCBsaW5lIHdpdGggTG9ja2UgYW5kIE1lbCBhcyB0aGUgc2Vjb25kIGFuZCB0aGlyZCB0aHJlYXRzLCBZb3JpY2sgYXMgdGhlIHdhbGwsIGFuZCBTbWVlY2ggYXMgdGhlIGxldmVsLTkgY2FwLW91dC5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgOCBvbiA0LTIgd2l0aCAzMCsgZ29sZC4gUm9sbCBmb3IgS2F5bGUsIExvY2tlIGFuZCBZb3JpY2suIEdvIDkgb25seSB3aGVuIHRoZSBjb3JlIGlzIHR3by1zdGFyLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIktheWxlIGhhcyBhIEJvdyBzdGFydC5cIixcclxuICAgICAgXCJZb3UgY2FuIGZpZWxkIFlvcmljayBvciBhIHJlYWwgdGFuayBieSA0LTIuXCIsXHJcbiAgICAgIFwiWW91IGFyZSBub3QgdGhlIHRoaXJkIHBsYXllciBvbiBLYXlsZS5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA4IHdpdGggMzAgZ29sZCBhbmQgS2F5bGUgaXMgc3RpbGwgb25lLXN0YXIuXCIsXHJcbiAgICAgIGluc3RlYWQ6IFwiQ2xhc3NpY2FsIFZsYWRpbWlyIOKAlCBhbm90aGVyIGxldmVsLTggYm9hcmQgd2l0aCBhIHNpbmdsZSBtYWdpYyBjYXJyeS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJLYXlsZSBuZWVkcyB0aW1lIHRvIHNjYWxlLiBBIGJvYXJkIHRoYXQgYXJyaXZlcyBhdCA4IHdpdGhvdXQgYSB0YW5rIGxpbmUgZGllcyBiZWZvcmUgc2hlIHJlYWNoZXMgaGVyIHNlY29uZCBpdGVtIGJyZWFrcG9pbnQsIGFuZCB0aGUgUyBiZWxvbmdzIHRvIHRoZSBmaW5pc2hlZCBib2FyZC5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJIb2xkIE9sYWYsIEtheWxlLCBTd2FpbiBhbmQgQmFyZC4gVGFrZSBCb3cgZmlyc3QuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCIzXCIsIHBsYW46IFwiNiBvbiAzLTIsIG5vIHJvbGwuIFNsYW0gR3VpbnNvbydzIG9uIGEgcGxhY2Vob2xkZXIuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI0XCIsIHBsYW46IFwiOCBvbiA0LTIuIFJvbGwgZm9yIEtheWxlLCBMb2NrZSwgTWVsIGFuZCBZb3JpY2suXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI1K1wiLCBwbGFuOiBcIjkgZm9yIFNtZWVjaCBhbmQgdGhlIGxhc3QgbGVnZW5kLlwiIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfa2F5bGVcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWluc29vc1JhZ2VibGFkZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbG9ja2VcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9VbnN0YWJsZUNvbmNvY3Rpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X21lbFwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3lvcmlja1wiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJJVEVNU1wiLCBcIkNPTUJBVFwiLCBcIkVDT05cIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9vbGFmXCIsIHJvdzogMCwgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dhbGlvXCIsIHJvdzogMCwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3lvcmlja1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zd2FpblwiLCByb3c6IDAsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zbWVlY2hcIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa2F5bGVcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWVsXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xvY2tlXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2JhcmRcIiwgcm93OiAzLCBjb2w6IDYgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfa2F5bGVcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1aW5zb29zUmFnZWJsYWRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Qb3dlckdhdW50bGV0XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2xvY2tlXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9VbnN0YWJsZUNvbmNvY3Rpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfbWVsXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3lvcmlja1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9vbGFmXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2dhbGlvXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3N3YWluXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3NtZWVjaFwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9iYXJkXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfa2F5bGVcIiwgXCJTRVQxOV9sb2NrZVwiLCBcIlNFVDE5X21lbFwiLCBcIlNFVDE5X3lvcmlja1wiLCBcIlNFVDE5X3NtZWVjaFwiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfb2xhZlwiLCBcIlNFVDE5X2dhbGlvXCIsIFwiU0VUMTlfc3dhaW5cIiwgXCJTRVQxOV9iYXJkXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogS2F5bGUgbmVlZHMgdGhyZWUgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkNvbWJhdCBzZWNvbmQ6IHRoZSBib2FyZCBzY2FsZXMgd2l0aCBmaWdodCBsZW5ndGguXCIsXHJcbiAgICAgIFwiRWNvbiBvbmx5IGZyb20gMi0xIHRvIHJlYWNoIDguXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG5lZWQgYSB0cmFpdCBicmVha3BvaW50IHRoaXMgYm9hcmQgbWlzc2VzLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIlN3aWZ0c3RyaWtlciBLYXlsZSBpcyBvbmUgb2YgdGhlIHRvcCBib2FyZHMgb2YgMTkuMWM6IHRmdC5idWlsZCBhbmQgRW1ibGVtQ29tcCByYXRlIGl0IFMgKEVtYmxlbUNvbXAgaGFzIDQuMjcgYXZlcmFnZSksIE1JRC5HRyByYXRlcyBLYXlsZSBTICg0LjA2IGF2ZXJhZ2Ugb3ZlciAyNTJrIGJvYXJkcykgYW5kIHRmdC5uaW5qYSBwdXRzIGl0IGF0IEEgKDQuMDMgYXZlcmFnZSwgNC4xJSBwbGF5KS5cIixcclxuICAgICAgaG93VG9QbGF5OlxyXG4gICAgICAgIFwiRmFzdCA4IGFuZCByb2xsIGZvciBLYXlsZSwgTG9ja2UgYW5kIE1lbCBiZWhpbmQgWW9yaWNrLCBPbGFmIGFuZCBHYWxpby4gS2F5bGUgdGFrZXMgR3VpbnNvbydzLCBKZXdlbGVkIEdhdW50bGV0IGFuZCBTdHJpa2VyJ3MgRmxhaWw7IFlvcmljayBob2xkcyB0aGUgdGFuayBsaW5lOyBTbWVlY2ggaXMgdGhlIGxldmVsLTkgY2FwLW91dC5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJSb2xsaW5nIGF0IDcgaXMgdGhlIGZpcnN0IG1pc3Rha2UuIFRoZSBzZWNvbmQgaXMgc2tpcHBpbmcgYSByZWFsIHRhbmsgdG8gZmllbGQgYW5vdGhlciBkYW1hZ2UgdW5pdC4gVGhlIHRoaXJkIGlzIGdvaW5nIDkgYmVmb3JlIEtheWxlIGFuZCBZb3JpY2sgYXJlIHR3by1zdGFyLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwiYm9keWd1YXJkLWpheFwiLFxyXG4gICAgbmFtZTogXCJCb2R5Z3VhcmQgSmF4XCIsXHJcbiAgICB0aWVyOiBcIlNcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMy43NSxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoSmF4IFJlcm9sbClcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChCb2R5Z3VhcmQgSmF4KVwiLCB0aWVyOiBcIlNcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcIk1vYmFseXRpY3MgKFNlcmFHdWFyZHMpXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0LmJ1aWxkIChCb2R5Z3VhcmQgSmF4KVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIkVhc3lcIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC02IHJlcm9sbCBmb3IgdGhyZWUgdHdvLWNvc3QgdGhyZWUtc3RhcnM6IEpheCBhbmQgU2VyYXBoaW5lIGNhcnJ5LCBOYXN1cyBpcyB0aGUgd2FsbCwgYW5kIHNpeCBCb2R5Z3VhcmRzIGdpdmUgdGhlIHdob2xlIHRlYW0gcmVzaXN0YW5jZXMuXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCA0IG9uIDItMSwgNiBvbiAzLTIsIHRoZW4gc2xvdyByb2xsIGFib3ZlIDUwIGZvciBKYXgsIE5hc3VzIGFuZCBTZXJhcGhpbmUuIEdvIDggYWZ0ZXIgdHdvIG9mIHRoZSB0aHJlZSBhcmUgdGhyZWUtc3Rhci5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaG9sZCB0d28gSmF4IGJlZm9yZSAzLTIuXCIsXHJcbiAgICAgIFwiWW91IGNhbiBmaWVsZCB0d28gQm9keWd1YXJkcyBiZWZvcmUgcm9sbGluZy5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCB0aGUgdGhpcmQgcGxheWVyIG9uIEpheC5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA2IHdpdGggdW5kZXIgMzAgZ29sZCBhbmQgSmF4IGlzIHN0aWxsIG9uZS1zdGFyLlwiLFxyXG4gICAgICBpbnN0ZWFkOiBcIkp1Z2dlcm5hdXQgQXNoZSDigJQgdGhlIHNhbWUgbGV2ZWwtNiByZXJvbGwgc2hhcGUgb24gdW5jb250ZXN0ZWQgdHdvLWNvc3RzLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlRocmVlIHR3by1jb3N0IHRocmVlLXN0YXJzIG9yIG5vdGhpbmcuIE1pc3NpbmcgSmF4IGxlYXZlcyBhIHdhbGwgd2l0aCBubyBkYW1hZ2U7IG1pc3NpbmcgU2VyYXBoaW5lIGxlYXZlcyBKYXggYXR0YWNraW5nIGludG8gYSBmaWdodCBoZSBjYW5ub3QgZmluaXNoLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHsgc3RhZ2U6IFwiMlwiLCBwbGFuOiBcIkhvbGQgSmF4LCBOYXN1cywgU2VyYXBoaW5lIGFuZCBLZW5uZW4uIFRha2UgU3dvcmQgb3IgQmVsdC5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjNcIiwgcGxhbjogXCI2IG9uIDMtMiBhbmQgc3RvcC4gU2xvdyByb2xsIGFib3ZlIDUwIGZvciBKYXgsIE5hc3VzIGFuZCBTZXJhcGhpbmUuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI0XCIsIHBsYW46IFwiU3RheSBhdCA2IHVudGlsIHRoZSB0aHJlZS1zdGFycyBhcmUgZG9uZS5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjUrXCIsIHBsYW46IFwiOCBmb3IgVmksIExlb25hIGFuZCB0aGUgbGFzdCBCb2R5Z3VhcmRzLlwiIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfamF4XCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQmxvb2R0aGlyc3RlclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1RpdGFuc1Jlc29sdmVcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X25hc3VzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0Nyb3duZ3VhcmRcIiwgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3NlcmFwaGluZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3ZpXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2pheFwiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9uYXN1c1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rc2FudGVcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa2VubmVuXCIsIHJvdzogMSwgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xlb25hXCIsIHJvdzogMSwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZpXCIsIHJvdzogMSwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3NlcmFwaGluZVwiLCByb3c6IDMsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9saWxsaWFcIiwgcm93OiAzLCBjb2w6IDQgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfamF4XCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVGl0YW5zUmVzb2x2ZVwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9uYXN1c1wiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0Nyb3duZ3VhcmRcIiwgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfc2VyYXBoaW5lXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rZW5uZW5cIiwgc3RhcjogMywgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbGlsbGlhXCIsIHN0YXI6IDMsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3ZpXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2tzYW50ZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcIlNFVDE5X2pheFwiLCBcIlNFVDE5X25hc3VzXCIsIFwiU0VUMTlfc2VyYXBoaW5lXCIsIFwiU0VUMTlfdmlcIiwgXCJTRVQxOV9sZW9uYVwiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfa3NhbnRlXCIsIFwiU0VUMTlfa2VubmVuXCIsIFwiU0VUMTlfbGlsbGlhXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogSmF4IG5lZWRzIHRocmVlIGNvbXBsZXRlZCBpdGVtcyBhbmQgU2VyYXBoaW5lIG5lZWRzIGEgY2FzdGVyIGxpbmUuXCIsXHJcbiAgICAgIFwiRWNvbiBzZWNvbmQ6IHRoZSB0aHJlZS1zdGFycyBhcmUgYm91Z2h0IHdpdGggcm9sbHMuXCIsXHJcbiAgICAgIFwiT25lIGNvbWJhdCBhdWdtZW50IGZvciB0aGUgQm9keWd1YXJkIGZyb250LlwiLFxyXG4gICAgICBcIlNraXAgYXVnbWVudHMgdGhhdCBuZWVkIGEgdHJhaXQgYnJlYWtwb2ludCB0aGUgbGV2ZWwtNiBib2FyZCBtaXNzZXMuXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiQm9keWd1YXJkIEpheCBpcyByYXRlZCBTIGJ5IHRmdC5uaW5qYSAoSmF4IFJlcm9sbCksIEVtYmxlbUNvbXAgKDQuMjggYXZlcmFnZSBvdmVyIDQ3LjhrIGdhbWVzKSBhbmQgTW9iYWx5dGljcyAoU2VyYUd1YXJkcyksIGFuZCBBIGJ5IHRmdC5idWlsZC4gU2VyYXBoaW5lIGFuZCBOYXN1cyBvbiB0aGUgc2FtZSByb2xsIG1ha2UgaXQgb25lIG9mIHRoZSBtb3N0IHJlbGlhYmxlIHJlcm9sbHMgaW4gdGhlIHBhdGNoLlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJQYXJrIGF0IDYgYW5kIHJvbGwgZm9yIEpheCwgTmFzdXMsIFNlcmFwaGluZSBhbmQgdGhlIGNoZWFwIEJvZHlndWFyZCBib2RpZXMuIEpheCB0YWtlcyBCbG9vZHRoaXJzdGVyLCBTaG9qaW4gYW5kIFRpdGFuJ3MgUmVzb2x2ZTsgTmFzdXMgaG9sZHMgQ3Jvd25ndWFyZCBhbmQgU3Bpcml0IFZpc2FnZTsgU2VyYXBoaW5lIGNhcnJpZXMgTW9yZWxsbyBhbmQgVm9pZCBTdGFmZiBiZWhpbmQgdGhlbS5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJMZXZlbGxpbmcgdG8gNyBiZWZvcmUgdGhlIHRocmVlLXN0YXJzIGlzIHRoZSBmaXJzdCBtaXN0YWtlLiBJdGVtaXNpbmcgTmFzdXMgYmVmb3JlIEpheCBpcyB0aGUgc2Vjb25kLiBUaGUgdGhpcmQgaXMgY2hhc2luZyBLZW5uZW4gYW5kIExpbGxpYSB0aHJlZS1zdGFyIHdoZW4gVmkgYW5kIExlb25hIGFyZSB0aGUgYmV0dGVyIGxldmVsLTggYm9kaWVzLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwicmVuZWdhZGUtcWl5YW5hXCIsXHJcbiAgICBuYW1lOiBcIlJlbmVnYWRlIFFpeWFuYVwiLFxyXG4gICAgdGllcjogXCJBXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDIuOCxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoUmVuZWdhZGUgUWl5YW5hKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoUWl5YW5hIFJlcm9sbClcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChSZW5lZ2FkZSBRaXlhbmEpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoRGVhZGx5IER1ZXQpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTUlELkdHIChFdmVseW5uKVwiLCB0aWVyOiBcIkJcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGxldmVsLTYgYW5kIDcgcmVyb2xsIGZvciBRaXlhbmEsIEV2ZWx5bm4gYW5kIEVra28sIHdpdGggR3JhZ2FzIGFzIHRoZSB3YWxsIGFuZCBHcmF2ZXMgYXMgdGhlIGZvdXJ0aCBkYW1hZ2Ugc291cmNlIG9uY2UgdGhlIGJvYXJkIHJlYWNoZXMgOC5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgdGhlbiBzbG93IHJvbGwgZm9yIFFpeWFuYSBhbmQgRXZlbHlubi4gR28gNyBvbiA0LTEgdG8gZmluaXNoIHRoZSB0aHJlZS1jb3N0cywgdGhlbiA4IGZvciBHcmF2ZXMgYW5kIExlb25hLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIllvdSBob2xkIHR3byBRaXlhbmEgYmVmb3JlIDMtMi5cIixcclxuICAgICAgXCJHcmFnYXMgb3IgYW5vdGhlciByZWFsIHRhbmsgaXMgdHdvLXN0YXIgYnkgMy01LlwiLFxyXG4gICAgICBcIllvdSBhcmUgbm90IGNvbnRlc3RpbmcgYW5vdGhlciBRaXlhbmEgcmVyb2xsLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDcgd2l0aCAzMCBnb2xkIGFuZCBRaXlhbmEgaXMgc3RpbGwgb25lLXN0YXIuXCIsXHJcbiAgICAgIGluc3RlYWQ6IFwiSy9EQSBTZXJhcGhpbmUg4oCUIGEgbGV2ZWwtNiByZXJvbGwgb24gY2hlYXBlciB1bml0cyB3aXRoIHRoZSBzYW1lIHRyYWl0IHNoZWxsLlwiLFxyXG4gICAgfSxcclxuICAgIGNvdW50ZXJDYXNlOlxyXG4gICAgICBcIlFpeWFuYSBhbmQgRXZlbHlubiBhcmUgYm90aCB0aHJlZS1jb3N0IHRocmVlLXN0YXJzLiBNaXNzaW5nIGVpdGhlciBsZWF2ZXMgYSBib2FyZCB3aXRoIG9uZSBkYW1hZ2Ugc291cmNlIGFuZCBubyB3YXkgdG8gcmVhY2ggdGhlIGJhY2sgbGluZS5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJIb2xkIFFpeWFuYSwgR3JhZ2FzLCBFdmVseW5uIGFuZCBLZW5uZW4uIFRha2UgU3dvcmQgb3IgR2xvdmVzLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiM1wiLCBwbGFuOiBcIjYgb24gMy0yIGFuZCByb2xsIGFib3ZlIDUwIGZvciBRaXlhbmEgYW5kIEV2ZWx5bm4uXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI0XCIsIHBsYW46IFwiNyBvbiA0LTEgYW5kIGtlZXAgcm9sbGluZyBmb3IgdGhlIHRocmVlLXN0YXJzLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNStcIiwgcGxhbjogXCI4IGZvciBHcmF2ZXMsIExlb25hIGFuZCBLJ1NhbnRlLlwiIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfcWl5YW5hXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1YXJkaWFuQW5nZWxcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fRGVhdGhibGFkZVwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZXZlbHlublwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JhYmFkb25zRGVhdGhjYXBcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1Vuc3RhYmxlQ29uY29jdGlvblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZ3JhZ2FzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZ3JhdmVzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCIsIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsIFwiVEZUX0l0ZW1fTGFzdFdoaXNwZXJcIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJJVEVNU1wiLCBcIkVDT05cIiwgXCJDT01CQVRcIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9ncmFnYXNcIiwgcm93OiAwLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbGVvbmFcIiwgcm93OiAwLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZWtrb1wiLCByb3c6IDAsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rc2FudGVcIiwgcm93OiAwLCBjb2w6IDYgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZXZlbHlublwiLCByb3c6IDEsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rZW5uZW5cIiwgcm93OiAxLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfcWl5YW5hXCIsIHJvdzogMywgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dyYXZlc1wiLCByb3c6IDMsIGNvbDogMiB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9xaXlhbmFcIixcclxuICAgICAgICBzdGFyOiAzLFxyXG4gICAgICAgIGl0ZW1zOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1Vuc3RhYmxlQ29uY29jdGlvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfZXZlbHlublwiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmFiYWRvbnNEZWF0aGNhcFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2dyYWdhc1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9la2tvXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmVkZW1wdGlvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2tlbm5lblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rc2FudGVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ3JhdmVzXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfcWl5YW5hXCIsIFwiU0VUMTlfZXZlbHlublwiLCBcIlNFVDE5X2dyYWdhc1wiLCBcIlNFVDE5X2Vra29cIiwgXCJTRVQxOV9rZW5uZW5cIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X2tzYW50ZVwiLCBcIlNFVDE5X2dyYXZlc1wiLCBcIlNFVDE5X2xlb25hXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogUWl5YW5hIGFuZCBFdmVseW5uIGJvdGggbmVlZCBjb21wbGV0ZWQgaXRlbXMuXCIsXHJcbiAgICAgIFwiRWNvbiBzZWNvbmQ6IHRoZSByZXJvbGwgaXMgdGhlIHBsYW4uXCIsXHJcbiAgICAgIFwiT25lIGNvbWJhdCBhdWdtZW50IGZvciBHcmFnYXMgYW5kIEVra28uXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG5lZWQgYSB0cmFpdCBicmVha3BvaW50IHRoaXMgYm9hcmQgbWlzc2VzLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIlFpeWFuYSBpcyBhIGNvbnNpc3RlbnQgcmVyb2xsIG9uIDE5LjFjOiB0ZnQuYnVpbGQsIHRmdC5uaW5qYSAoMy45NSBhdmVyYWdlLCAyLjUlIHBsYXkpLCBFbWJsZW1Db21wICg0LjM3IGF2ZXJhZ2UpIGFuZCBNb2JhbHl0aWNzIChEZWFkbHkgRHVldCkgYWxsIHJhdGUgaXQgQSwgd2hpbGUgTUlELkdHIGhhcyB0aGUgRXZlbHlubiBjb3JlIGF0IEIuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlJvbGwgYXQgNiBhbmQgNyBmb3IgUWl5YW5hLCBFdmVseW5uIGFuZCBFa2tvLiBRaXlhbmEgdGFrZXMgSGFuZCBvZiBKdXN0aWNlLCBFZGdlIG9mIE5pZ2h0IGFuZCBEZWF0aGJsYWRlOyBFdmVseW5uIHRha2VzIHRoZSBjYXN0ZXIgbGluZTsgR3JhZ2FzIGhvbGRzIHRoZSB0YW5rIGl0ZW1zOyBHcmF2ZXMgYW5kIExlb25hIGFyZSB0aGUgbGV2ZWwtOCBhZGRpdGlvbnMuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiUm9sbGluZyBhdCA2IGZvciBFdmVseW5uIGlzIHRoZSBmaXJzdCBtaXN0YWtlOiB0aGUgcG9vbCBhdCA3IGlzIHdoZXJlIHRoZSB0aHJlZS1jb3N0cyBsaXZlLiBJdGVtaXNpbmcgR3JhdmVzIGJlZm9yZSBRaXlhbmEgaXMgdGhlIHNlY29uZC4gVGhlIHRoaXJkIGlzIHNsb3dpbmcgdGhlIHJvbGwgYnkgbGV2ZWxsaW5nIHRvIDggYmVmb3JlIHRoZSB0aHJlZS1zdGFycyBhcmUgZG9uZS5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuICB7XHJcbiAgICBzbHVnOiBcInJvY2stYXVyb3JhXCIsXHJcbiAgICBuYW1lOiBcIlJvY2sgQXVyb3JhXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMi42LFxyXG4gICAgICBzb3VyY2VzOiBbXHJcbiAgICAgICAgeyBzb3VyY2U6IFwiTW9iYWx5dGljcyAoQmFja2xpbmUgQmFuZ2VycylcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJFbWJsZW1Db21wIChSZW5lZ2FkZSBBdXJvcmEpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChSb2NrIEF1cm9yYSlcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKFJlbmVnYWRlIEF1cm9yYSlcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKEFsaXN0YXIpXCIsIHRpZXI6IFwiQlwiIH0sXHJcbiAgICAgIF0sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJGYXN0IDhcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiTWVkaXVtXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIkEgd2lkZSBsZXZlbC04IGJvYXJkIGFyb3VuZCBBdXJvcmEsIExvY2tlIGFuZCBNZWwsIHdpdGggQWxpc3RhciBhbmQgR2FsaW8gYXMgdGhlIGZyb250IGFuZCBQeWtlIGFzIHRoZSBsZXZlbC05IGZsZXggdGhyZWF0LlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDMwKyBnb2xkLiBSb2xsIGZvciBBdXJvcmEsIExvY2tlLCBBbGlzdGFyIGFuZCBNZWwsIHRoZW4gc3RvcC5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaGF2ZSBhIFJvZCBvciBUZWFyIGZvciBBdXJvcmEuXCIsXHJcbiAgICAgIFwiQWxpc3RhciBpcyByZWFjaGFibGUgYXQgOC5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCB0aGUgZm91cnRoIHBsYXllciBvbiBBdXJvcmEgYW5kIE1lbC5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBhdCA4IHdpdGggMzAgZ29sZCBhbmQgQXVyb3JhIGlzIHN0aWxsIG9uZS1zdGFyLlwiLFxyXG4gICAgICBpbnN0ZWFkOiBcIkNsYXNzaWNhbCBWbGFkaW1pciDigJQgYSBjYXN0ZXIgY2Fycnkgb24gYSBjaGVhcGVyIGxldmVsLTggc2hlbGwuXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiVGhlIGJvYXJkIGhhcyB0aHJlZSBmb3VyLWNvc3QgY2FycmllcyBhbmQgbm8gc2luZ2xlIG9uZSBvZiB0aGVtIHdpbnMgYWxvbmUuIEEgcm9sbCB0aGF0IG1pc3NlcyB0d28gb2YgQXVyb3JhLCBMb2NrZSBhbmQgTWVsIGxlYXZlcyBhbiBleHBlbnNpdmUgZnJvbnRsaW5lIHdpdGggbm8gZGFtYWdlLlwiLFxyXG4gICAgc3RhZ2VzOiBbXHJcbiAgICAgIHsgc3RhZ2U6IFwiMlwiLCBwbGFuOiBcIkhvbGQgR2FsaW8sIFN3YWluLCBCYXJkIGFuZCBBdXJvcmEuIFRha2UgUm9kIG9yIFRlYXIuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCIzXCIsIHBsYW46IFwiNiBvbiAzLTIsIG5vIHJvbGwuIFNsYW0gQXVyb3JhJ3MgZmlyc3QgaXRlbSBvbiBhIHBsYWNlaG9sZGVyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNFwiLCBwbGFuOiBcIjggb24gNC0yLiBSb2xsIGZvciBBdXJvcmEsIExvY2tlLCBBbGlzdGFyIGFuZCBNZWwuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI1K1wiLCBwbGFuOiBcIjkgZm9yIFB5a2UgYW5kIHRoZSBsYXN0IGxlZ2VuZC5cIiB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2F1cm9yYVwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9hbGlzdGFyXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fRnJvemVuSGVhcnRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2xvY2tlXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VhcmRpYW5BbmdlbFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9tZWxcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiQ09NQkFUXCIsIFwiRUNPTlwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2FsaXN0YXJcIiwgcm93OiAwLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZ2FsaW9cIiwgcm93OiAwLCBjb2w6IDMgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc3dhaW5cIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfcHlrZVwiLCByb3c6IDEsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9hdXJvcmFcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWVsXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xvY2tlXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2JhcmRcIiwgcm93OiAzLCBjb2w6IDYgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfYXVyb3JhXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9hbGlzdGFyXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9Gcm96ZW5IZWFydFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmVkZW1wdGlvblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9sb2NrZVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VhcmRpYW5BbmdlbFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fVW5zdGFibGVDb25jb2N0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21lbFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ2FsaW9cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfc3dhaW5cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYmFyZFwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9weWtlXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfYXVyb3JhXCIsIFwiU0VUMTlfYWxpc3RhclwiLCBcIlNFVDE5X2xvY2tlXCIsIFwiU0VUMTlfbWVsXCIsIFwiU0VUMTlfZ2FsaW9cIl0sXHJcbiAgICBmbGV4VW5pdHM6IFtcIlNFVDE5X3N3YWluXCIsIFwiU0VUMTlfYmFyZFwiLCBcIlNFVDE5X3B5a2VcIl0sXHJcbiAgICBhdWdtZW50czogW1xyXG4gICAgICBcIkl0ZW1zIGZpcnN0OiBBdXJvcmEsIExvY2tlIGFuZCBNZWwgYWxsIHdhbnQgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkNvbWJhdCBzZWNvbmQ6IHRoZSBib2FyZCB3aW5zIGxvbmcgZmlnaHRzLlwiLFxyXG4gICAgICBcIkVjb24gb25seSBmcm9tIDItMSB0byByZWFjaCA4LlwiLFxyXG4gICAgICBcIlNraXAgYXVnbWVudHMgdGhhdCBuZWVkIGxldmVsIDkgdG8gcGF5IG91dC5cIixcclxuICAgIF0sXHJcbiAgICBub3Rlczoge1xyXG4gICAgICB3aHlOb3c6XHJcbiAgICAgICAgXCJSb2NrIEF1cm9yYSBzaXRzIGluIHRoZSB1cHBlciBoYWxmIG9mIHRoZSAxOS4xYyBtZXRhOiBNb2JhbHl0aWNzIHJhdGVzIEJhY2tsaW5lIEJhbmdlcnMgUywgRW1ibGVtQ29tcCByYXRlcyBSZW5lZ2FkZSBBdXJvcmEgQSAoNC4zOSBhdmVyYWdlKSwgYW5kIHRmdC5uaW5qYSwgdGZ0LmJ1aWxkIGFuZCBNSUQuR0cgcHV0IGl0IGF0IEIuIHRhY3RpY3MudG9vbHMgYWxzbyBsaXN0cyBpdCB0aGlyZCBieSBhdmVyYWdlIHBsYWNlbWVudCAoNC4yNSkuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIkZhc3QgOCBhbmQgcm9sbCBmb3IgQXVyb3JhLCBMb2NrZSwgTWVsLCBBbGlzdGFyIGFuZCBHYWxpby4gQWxpc3RhciBob2xkcyBQcm90ZWN0b3IncyBWb3cgYW5kIHRhbmsgaXRlbXMsIEF1cm9yYSBjYXJyaWVzIHRoZSBjYXN0ZXIgbGluZSwgYW5kIExvY2tlIGFuZCBNZWwgYXJlIHRoZSBzZWNvbmQgYW5kIHRoaXJkIHRocmVhdHMuIFB5a2UgaXMgdGhlIGxldmVsLTkgYWRkaXRpb24uXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiUm9sbGluZyBhdCA3IGZvciBhIGZvdXItY29zdCBpcyB0aGUgZmlyc3QgbWlzdGFrZS4gVGhlIHNlY29uZCBpcyBza2lwcGluZyBBbGlzdGFyIGZvciBhIHRoaXJkIGRhbWFnZSB1bml0LiBUaGUgdGhpcmQgaXMgaXRlbWlzaW5nIExvY2tlIGJlZm9yZSBBdXJvcmEuXCIsXHJcbiAgICB9LFxyXG4gICAgc3RhdHM6IG51bGwsXHJcbiAgICBwdWJsaXNoZWQ6IHRydWUsXHJcbiAgICB1cGRhdGVkQXQ6IFwiMjAyNi0xMi0xNVwiLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgc2x1ZzogXCJzbWVlY2gtb3BlcmF0b3JcIixcclxuICAgIG5hbWU6IFwiU21lZWNoIE9wZXJhdG9yXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMi43NSxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcIk1vYmFseXRpY3MgKFNtZWVjaCBPcGVyYXRvcilcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKEphenogSmlueClcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKERyLiBNdW5kbylcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKEphenogSmlueClcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOVwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJIYXJkXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIkEgZmFzdCA5IGFyb3VuZCBaZXJpIGFuZCBTbWVlY2g6IERyLiBNdW5kbyBhbmQgTGVvbmEgaG9sZCB0aGUgZnJvbnQsIGVpZ2h0IHVubG9ja2VkIHRyYWl0cyBmaW5pc2ggU21lZWNoLCBhbmQgWmVyaSBpcyB0aGUgcmFuZ2VkIGNhcnJ5IGJlaGluZCB0aGVtLlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgb24gY3VydmUgdGhyb3VnaCA3LCBza2lwIDgsIGFuZCBnbyA5IG9uIDUtMSBvciA1LTIgd2l0aCA3MCsgZ29sZC4gUm9sbCBhdCA5IGZvciBaZXJpLCBEci4gTXVuZG8gYW5kIFNtZWVjaC5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgYXJlIGhlYWx0aHkgZW5vdWdoIHRvIHNraXAgbGV2ZWwgOC5cIixcclxuICAgICAgXCJZb3UgY2FuIGNvdW50IGVpZ2h0IHRyYWl0cyBmb3IgdGhlIFNtZWVjaCB1bmxvY2suXCIsXHJcbiAgICAgIFwiWW91IGhhdmUgYSBTd29yZCBvciBCb3cgbGluZSBmb3IgWmVyaSBiZWZvcmUgNS0xLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGJlbG93IDQwIGhlYWx0aCBhdCA0LTUgYW5kIGhhdmUgbm90IHNlZW4gWmVyaS5cIixcclxuICAgICAgaW5zdGVhZDogXCJKdWdnZXJuYXV0IEFzaGUg4oCUIGEgbGV2ZWwtNiByZXJvbGwgdGhhdCBzcGlrZXMgbm93IGluc3RlYWQgb2YgYXQgOS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaGUgY29tcCBza2lwcyBhIHdob2xlIGxldmVsLiBBIGZhc3QgOSB0aGF0IGFycml2ZXMgbGF0ZSBhbmQgcG9vciBpcyBhIGxldmVsLTggYm9hcmQgd2l0aCBhIGxldmVsLTkgcHJpY2UsIGFuZCB3aXRob3V0IFNtZWVjaCBpdCBoYXMgb25lIHJhbmdlZCBjYXJyeS5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJQbGF5IGZvciBhIHdpbiBzdHJlYWsgYXJvdW5kIEpheCwgTGVvbmEsIEdhbGlvIGFuZCBaZXJpLiBTbGFtIHVzYWJsZSBpdGVtcy5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjNcIiwgcGxhbjogXCJLZWVwIHRoZSBzdHJlYWsgYW5kIGxldmVsIG9uIGN1cnZlLiBIb2xkIHRoZSBjaGVhcCBKYXp6IGFuZCBKdWdnZXJuYXV0IGJvZGllcy5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjRcIiwgcGxhbjogXCJTYWMgdGhlIHN0YWdlIGlmIGl0IGJ1eXMgbGV2ZWwgOS4gUm9sbCBub3RoaW5nIGJlZm9yZSA5LlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNStcIiwgcGxhbjogXCJSb2xsIGF0IDkgZm9yIFplcmksIERyLiBNdW5kbywgU21lZWNoIGFuZCB0aGUgbGFzdCB0cmFpdHMuXCIgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV96ZXJpXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSW5maW5pdHlFZGdlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTGFzdFdoaXNwZXJcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3NtZWVjaFwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0ZXJha3NHYWdlXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9kci1tdW5kb1wiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9XYXJtb2dzQXJtb3JcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmVkZW1wdGlvblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJFQ09OXCIsIFwiSVRFTVNcIiwgXCJDT01CQVRcIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sZW9uYVwiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9nYWxpb1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9qYXhcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZHItbXVuZG9cIiwgcm93OiAxLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbnVudS13aWxsdW1wXCIsIHJvdzogMSwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZpXCIsIHJvdzogMSwgY29sOiA1IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3plcmlcIiwgcm93OiAzLCBjb2w6IDAgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2JhcmRcIiwgcm93OiAzLCBjb2w6IDQgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfemVyaVwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSW5maW5pdHlFZGdlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTGFzdFdoaXNwZXJcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfc21lZWNoXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQmxvb2R0aGlyc3RlclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9kci1tdW5kb1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9sZW9uYVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9nYWxpb1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9qYXhcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfbnVudS13aWxsdW1wXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3ZpXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2JhcmRcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV96ZXJpXCIsIFwiU0VUMTlfc21lZWNoXCIsIFwiU0VUMTlfZHItbXVuZG9cIiwgXCJTRVQxOV9sZW9uYVwiLCBcIlNFVDE5X2dhbGlvXCJdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV9qYXhcIiwgXCJTRVQxOV9udW51LXdpbGx1bXBcIiwgXCJTRVQxOV9iYXJkXCIsIFwiU0VUMTlfdmlcIl0sXHJcbiAgICBhdWdtZW50czogW1xyXG4gICAgICBcIkVjb24gZmlyc3Q6IHRoZSBjb21wIHNraXBzIGEgbGV2ZWwuXCIsXHJcbiAgICAgIFwiSXRlbXMgc2Vjb25kOiBaZXJpIG5lZWRzIGEgZnVsbCB0aHJlZS1pdGVtIHNldC5cIixcclxuICAgICAgXCJDb21iYXQgdGhpcmQ6IHRoZSBib2FyZCBoYXMgdGhlIGRhbWFnZSBhbHJlYWR5LlwiLFxyXG4gICAgICBcIlNraXAgYXVnbWVudHMgdGhhdCB0cmFwIHlvdSBhdCBsZXZlbCA4LlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIk1vYmFseXRpY3MgcmF0ZXMgU21lZWNoIE9wZXJhdG9yIFMuIHRmdC5idWlsZCByYXRlcyBKYXp6IEppbnggQSwgdGZ0Lm5pbmphIEIgYW5kIE1JRC5HRyBEci4gTXVuZG8gQiAoNC40MiBhdmVyYWdlIG92ZXIgNDE0ayBib2FyZHMpLiBUaGUgSmF6eiBzaGVsbCBpcyBvbmUgb2YgdGhlIGhpZ2hlc3Qgd2luLXNoYXJlIHNoYXBlcyBpbiB0aGUgcGF0Y2guXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBsYXkgZm9yIGEgd2luIHN0cmVhaywgc2tpcCBsZXZlbCA4IGFuZCByb2xsIGF0IDkuIFplcmkgdGFrZXMgSW5maW5pdHkgRWRnZSwgU2hvamluIGFuZCBMYXN0IFdoaXNwZXI7IFNtZWVjaCB0YWtlcyB0aGUgbWVsZWUgYnJ1aXNlciBsaW5lIG9uY2UgZWlnaHQgdHJhaXRzIHVubG9jayBoaW07IERyLiBNdW5kbyBpcyB0aGUgbWFpbiB0YW5rIHdpdGggTGVvbmEsIEdhbGlvIGFuZCBKYXggaW4gZnJvbnQuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiTGV2ZWxsaW5nIHRvIDggb24gdGhlIHdheSB0byA5IGlzIHRoZSBmaXJzdCBtaXN0YWtlLiBJdGVtaXNpbmcgU21lZWNoIGJlZm9yZSBaZXJpIGlzIHRoZSBzZWNvbmQuIFRoZSB0aGlyZCBpcyByb2xsaW5nIGJlZm9yZSA5IGluc3RlYWQgb2YgYXJyaXZpbmcgd2l0aCBnb2xkLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwiY2xhc3NpY2FsLXZsYWRpbWlyXCIsXHJcbiAgICBuYW1lOiBcIkNsYXNzaWNhbCBWbGFkaW1pclwiLFxyXG4gICAgdGllcjogXCJBXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDMuMzMsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKFZsYWRpbWlyKVwiLCB0aWVyOiBcIlNcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcIkVtYmxlbUNvbXAgKENsYXNzaWNhbCBUaHJlc2gpXCIsIHRpZXI6IFwiQVwiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChDbGFzc2ljYWwgSmhpbilcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgXSxcclxuICAgIH0sXHJcbiAgICBzZXROdW1iZXI6IDE5LFxyXG4gICAgcGF0Y2g6IFwiMTkuMVwiLFxyXG4gICAgcGxheXN0eWxlOiBcIkZhc3QgOFwiLFxyXG4gICAgZGlmZmljdWx0eTogXCJNZWRpdW1cIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSB0d28tY2FycnkgQ2xhc3NpY2FsIGJvYXJkIGFyb3VuZCBWbGFkaW1pciBhbmQgSmhpbiwgd2l0aCBUaHJlc2ggYW5kIEdhbGlvIGluIGZyb250LCBNZWwgb24gdGhlIHNlY29uZCBjYXN0ZXIgbGluZSBhbmQgTHVjaWFuIGFzIHRoZSBjaGVhcCB0cmFpdCBib2R5LlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDMwKyBnb2xkLiBSb2xsIGZvciBWbGFkaW1pciwgSmhpbiBhbmQgVGhyZXNoLCB0aGVuIHN0b3AuXCIsXHJcbiAgICBwcmVjb25kaXRpb25zOiBbXHJcbiAgICAgIFwiWW91IGhhdmUgYSBSb2Qgb3IgVGVhciBmb3IgVmxhZGltaXIuXCIsXHJcbiAgICAgIFwiVGhyZXNoIG9yIEdhbGlvIGlzIHR3by1zdGFyIGJ5IDQtMi5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCB0aGUgZm91cnRoIHBsYXllciBvbiBKaGluLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDggd2l0aCAzMCBnb2xkIGFuZCBuZWl0aGVyIFZsYWRpbWlyIG5vciBKaGluIGlzIHR3by1zdGFyLlwiLFxyXG4gICAgICBpbnN0ZWFkOiBcIkphenogRnJvbnRsaW5lIOKAlCBhIGxldmVsLTggZmxleCBib2FyZCB0aGF0IGRvZXMgbm90IGRlcGVuZCBvbiBhIGZpdmUtY29zdC5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJWbGFkaW1pciBpcyBhIGZpdmUtY29zdC4gQSBsZXZlbC04IHJvbGwgdGhhdCBtaXNzZXMgaGltIGxlYXZlcyBKaGluIGFzIHRoZSBvbmx5IHJlYWwgZGFtYWdlIGFuZCB0dXJucyB0aGUgYm9hcmQgaW50byBhIHdlYWtlciBDbGFzc2ljIEpoaW4uXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAgeyBzdGFnZTogXCIyXCIsIHBsYW46IFwiSG9sZCBUaHJlc2gsIE5hc3VzLCBWbGFkaW1pciBhbmQgSmhpbi4gVGFrZSBSb2Qgb3IgU3dvcmQuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCIzXCIsIHBsYW46IFwiNiBvbiAzLTIsIG5vIHJvbGwuIFNsYW0gSmhpbidzIGZpcnN0IGl0ZW0gb24gTHVjaWFuLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNFwiLCBwbGFuOiBcIjggb24gNC0yLiBSb2xsIGZvciBKaGluLCBUaHJlc2gsIE1lbCBhbmQgVmxhZGltaXIuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI1K1wiLCBwbGFuOiBcIlN0YXkgYXQgOCBhbmQgdXBncmFkZSwgb3IgOSBmb3IgdGhlIGxhc3QgbGVnZW5kLlwiIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfdmxhZGltaXJcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2poaW5cIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTGFzdFdoaXNwZXJcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fRGVhdGhibGFkZVwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfdGhyZXNoXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQ3Jvd25ndWFyZFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfbWVsXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJJVEVNU1wiLCBcIkNPTUJBVFwiLCBcIkVDT05cIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV90aHJlc2hcIiwgcm93OiAwLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZ2FsaW9cIiwgcm93OiAwLCBjb2w6IDMgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbmFzdXNcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfa3NhbnRlXCIsIHJvdzogMSwgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZsYWRpbWlyXCIsIHJvdzogMywgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2poaW5cIiwgcm93OiAzLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWVsXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2x1Y2lhblwiLCByb3c6IDMsIGNvbDogNiB9LFxyXG4gICAgXSxcclxuICAgIGJvYXJkOiBbXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV92bGFkaW1pclwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3RhdGlra1NoaXZcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQXJjaGFuZ2Vsc1N0YWZmXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2poaW5cIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9EZWF0aGJsYWRlXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3RocmVzaFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQ3Jvd25ndWFyZFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICBpZDogXCJTRVQxOV9tZWxcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2dhbGlvXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X25hc3VzXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2x1Y2lhblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rc2FudGVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV92bGFkaW1pclwiLCBcIlNFVDE5X2poaW5cIiwgXCJTRVQxOV9tZWxcIiwgXCJTRVQxOV90aHJlc2hcIiwgXCJTRVQxOV9nYWxpb1wiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfbmFzdXNcIiwgXCJTRVQxOV9sdWNpYW5cIiwgXCJTRVQxOV9rc2FudGVcIl0sXHJcbiAgICBhdWdtZW50czogW1xyXG4gICAgICBcIkl0ZW1zIGZpcnN0OiBWbGFkaW1pciBhbmQgSmhpbiBib3RoIHdhbnQgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkNvbWJhdCBzZWNvbmQgZm9yIHRoZSBmcm9udCByb3cuXCIsXHJcbiAgICAgIFwiRWNvbiBvbmx5IGZyb20gMi0xIHRvIHJlYWNoIDguXCIsXHJcbiAgICAgIFwiU2tpcCBhdWdtZW50cyB0aGF0IG5lZWQgYSB0cmFpdCBicmVha3BvaW50IHRoaXMgYm9hcmQgbWlzc2VzLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcIk1JRC5HRyByYXRlcyBWbGFkaW1pciBTIG9uIDY4NGsgYm9hcmRzICg0LjAwIGF2ZXJhZ2UsIDU5JSB0b3AgNCwgNi42JSBvZiBib2FyZHMpLiBFbWJsZW1Db21wIHJhdGVzIENsYXNzaWNhbCBUaHJlc2ggQSAoNC4zMyBhdmVyYWdlKSBhbmQgdGZ0Lm5pbmphIHJhdGVzIHRoZSBDbGFzc2ljYWwgc2hlbGwgQS4gVGhlIGJvYXJkIHNoYXJlcyBwaWVjZXMgd2l0aCBDbGFzc2ljIEpoaW4sIHdoaWNoIGlzIHdoeSB0aGUgdHdvIHNpdCBuZXh0IHRvIGVhY2ggb3RoZXIuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIkZhc3QgOCBmb3IgSmhpbiwgVGhyZXNoLCBNZWwgYW5kIFZsYWRpbWlyLiBWbGFkaW1pciB0YWtlcyBWb2lkIFN0YWZmLCBNb3JlbGxvIGFuZCBBcmNoYW5nZWwnczsgSmhpbiB0YWtlcyBJbmZpbml0eSBFZGdlLCBMYXN0IFdoaXNwZXIgYW5kIERlYXRoYmxhZGU7IFRocmVzaCBob2xkcyB0aGUgdGFuayBsaW5lIGFuZCBNZWwgaXMgdGhlIHNlY29uZCBjYXN0ZXIuXCIsXHJcbiAgICAgIG1pc3Rha2VzOlxyXG4gICAgICAgIFwiSXRlbWlzaW5nIG9ubHkgSmhpbiBpcyB0aGUgZmlyc3QgbWlzdGFrZS4gVGhlIHNlY29uZCBpcyByb2xsaW5nIHBhc3QgOCBmb3IgYSBmaXZlLWNvc3QgdGhyZWUtc3Rhci4gVGhlIHRoaXJkIGlzIHNraXBwaW5nIFRocmVzaCB1cGdyYWRlcyB0byBjaGFzZSBWbGFkaW1pciBhdCA5LlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMjZcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwidHJpY2tzaG90LWRyYXZlblwiLFxyXG4gICAgbmFtZTogXCJUcmlja3Nob3QgRHJhdmVuXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMy4yNSxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcIk1vYmFseXRpY3MgKERyYXZlbiBuIEJhc3MpXCIsIHRpZXI6IFwiU1wiIH0sXHJcbiAgICAgICAgeyBzb3VyY2U6IFwidGZ0Lm5pbmphIChEcmF2ZW4gUmVyb2xsKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5idWlsZCAoVHJpY2tzaG90IERyYXZlbilcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNSUQuR0cgKEJyYXVtKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIkVhc3lcIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC03IHJlcm9sbCBhcm91bmQgdGhyZWUtc3RhciBEcmF2ZW4gYW5kIEthaSdTYSwgd2l0aCBCcmF1bSBhbmQgSWxsYW9pIGFzIHRoZSB3YWxsIGFuZCBTd2FpbiwgT2xhZiBhbmQgWXV1bWkgZmlsbGluZyB0aGUgdHJhaXQgc2xvdHMuXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCA0IG9uIDItMSwgNiBvbiAzLTIsIDcgb24gNC0xIGFuZCBzbG93IHJvbGwgYWJvdmUgNTAgZm9yIERyYXZlbiwgQnJhdW0gYW5kIEthaSdTYS4gTGV2ZWwgOCBvbmx5IGFmdGVyIERyYXZlbiBpcyB0aHJlZS1zdGFyLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIllvdSBob2xkIHR3byBEcmF2ZW4gYmVmb3JlIDQtMS5cIixcclxuICAgICAgXCJCcmF1bSBvciBJbGxhb2kgaXMgdHdvLXN0YXIgYnkgNC0xLlwiLFxyXG4gICAgICBcIllvdSBhcmUgbm90IGNvbnRlc3RpbmcgYW5vdGhlciBEcmF2ZW4gcmVyb2xsLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDcgd2l0aCAzMCBnb2xkIGFuZCBEcmF2ZW4gaXMgc3RpbGwgb25lLXN0YXIuXCIsXHJcbiAgICAgIGluc3RlYWQ6IFwiSnVnZ2VybmF1dCBBc2hlIOKAlCBhIGNoZWFwZXIgcmVyb2xsIG9uIHR3by1jb3N0cyB3aXRoIHRoZSBzYW1lIGF0dGFjay1kYW1hZ2Ugc2hhcGUuXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiVGhlIGJvYXJkIGlzIGEgdGhyZWUtY29zdCByZXJvbGwgd2l0aCBvbmUgbWFpbiBjYXJyeS4gTWlzc2luZyBEcmF2ZW4ncyB0aHJlZS1zdGFyIGxlYXZlcyBLYWknU2EgYXMgdGhlIG9ubHkgZGFtYWdlLCBhbmQgYSBsZXZlbC04IGJvYXJkIHdpdGggb25lIGl0ZW1pc2VkIGNhcnJ5IGlzIGEgdG9wLTYgYm9hcmQuXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAgeyBzdGFnZTogXCIyXCIsIHBsYW46IFwiSG9sZCBEcmF2ZW4sIEJyYXVtLCBWYXluZSBhbmQgT2xhZi4gVGFrZSBTd29yZCBvciBCb3cuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCIzXCIsIHBsYW46IFwiNiBvbiAzLTIsIG5vIHJvbGwuIFNsYW0gRHJhdmVuJ3MgZmlyc3QgaXRlbSBvbiBWYXluZS5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjRcIiwgcGxhbjogXCI3IG9uIDQtMS4gU2xvdyByb2xsIGZvciBEcmF2ZW4sIEJyYXVtIGFuZCBLYWknU2EuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI1K1wiLCBwbGFuOiBcIjggZm9yIFN3YWluLCBZdXVtaSBhbmQgdGhlIGxhc3QgVHJpY2tzaG90IGJvZHkuXCIgfSxcclxuICAgIF0sXHJcbiAgICBpdGVtUHJpb3JpdHk6IFtcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9kcmF2ZW5cIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fRGVhdGhibGFkZVwiLCBcIlRGVF9JdGVtX0luZmluaXR5RWRnZVwiLCBcIlRGVF9JdGVtX0xhc3RXaGlzcGVyXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2JyYXVtXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQ3Jvd25ndWFyZFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfa2Fpc2FcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWluc29vc1JhZ2VibGFkZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGF1Z21lbnRQcmlvcml0eTogW1wiSVRFTVNcIiwgXCJFQ09OXCIsIFwiQ09NQkFUXCJdLFxyXG4gICAgcG9zaXRpb25pbmc6IFtcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfb2xhZlwiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9icmF1bVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9pbGxhb2lcIiwgcm93OiAwLCBjb2w6IDUgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc3dhaW5cIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfZHJhdmVuXCIsIHJvdzogMywgY29sOiAwIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2thaXNhXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3ZheW5lXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3l1dW1pXCIsIHJvdzogMywgY29sOiA2IH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2RyYXZlblwiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0RlYXRoYmxhZGVcIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9MYXN0V2hpc3BlclwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2JyYXVtXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUmVkZW1wdGlvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2thaXNhXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWluc29vc1JhZ2VibGFkZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2lsbGFvaVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV92YXluZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9zd2FpblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9vbGFmXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X3l1dW1pXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgXSxcclxuICAgIGNvcmVVbml0czogW1wiU0VUMTlfZHJhdmVuXCIsIFwiU0VUMTlfYnJhdW1cIiwgXCJTRVQxOV9rYWlzYVwiLCBcIlNFVDE5X2lsbGFvaVwiLCBcIlNFVDE5X3ZheW5lXCJdLFxyXG4gICAgZmxleFVuaXRzOiBbXCJTRVQxOV9zd2FpblwiLCBcIlNFVDE5X29sYWZcIiwgXCJTRVQxOV95dXVtaVwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IERyYXZlbiBuZWVkcyB0aHJlZSBjb21wbGV0ZWQgaXRlbXMuXCIsXHJcbiAgICAgIFwiRWNvbiBzZWNvbmQ6IHRoZSByZXJvbGwgaXMgdGhlIHBsYW4uXCIsXHJcbiAgICAgIFwiT25lIGNvbWJhdCBhdWdtZW50IGZvciBCcmF1bSBhbmQgSWxsYW9pLlwiLFxyXG4gICAgICBcIlNraXAgYXVnbWVudHMgdGhhdCBuZWVkIGEgdHJhaXQgYnJlYWtwb2ludCB0aGlzIGJvYXJkIG1pc3Nlcy5cIixcclxuICAgIF0sXHJcbiAgICBub3Rlczoge1xyXG4gICAgICB3aHlOb3c6XHJcbiAgICAgICAgXCJNb2JhbHl0aWNzIHJhdGVzIERyYXZlbiBuIEJhc3MgUywgdGZ0Lm5pbmphIHJhdGVzIERyYXZlbiBSZXJvbGwgQSAoMy44OCBhdmVyYWdlLCAyLjIlIHdpbiBzaGFyZSksIHRmdC5idWlsZCByYXRlcyBUcmlja3Nob3QgRHJhdmVuIEEgYW5kIE1JRC5HRyByYXRlcyBCcmF1bSBBICg0LjI3IGF2ZXJhZ2UpLlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJTbG93IHJvbGwgYXQgNyBmb3IgRHJhdmVuLCBCcmF1bSBhbmQgS2FpJ1NhLiBEcmF2ZW4gdGFrZXMgRGVhdGhibGFkZSwgSW5maW5pdHkgRWRnZSBhbmQgTGFzdCBXaGlzcGVyOyBCcmF1bSBob2xkcyB0aGUgdGFuayBsaW5lOyBLYWknU2EgaXMgdGhlIHNlY29uZCBkYW1hZ2Ugc291cmNlIHdpdGggR3VpbnNvbydzIGFuZCBhIGNhc3RlciBpdGVtLlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIlJvbGxpbmcgYXQgNiBmb3IgYSB0aHJlZS1jb3N0IGlzIHRoZSBmaXJzdCBtaXN0YWtlLiBUaGUgc2Vjb25kIGlzIGl0ZW1pc2luZyBLYWknU2EgYmVmb3JlIERyYXZlbi4gVGhlIHRoaXJkIGlzIGxldmVsbGluZyB0byA4IGJlZm9yZSB0aGUgdGhyZWUtc3RhcnMgYXJlIGRvbmUuXCIsXHJcbiAgICB9LFxyXG4gICAgc3RhdHM6IG51bGwsXHJcbiAgICBwdWJsaXNoZWQ6IHRydWUsXHJcbiAgICB1cGRhdGVkQXQ6IFwiMjAyNi0xMi0yNlwiLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgc2x1ZzogXCJrZGEtc2VyYXBoaW5lXCIsXHJcbiAgICBuYW1lOiBcIksvREEgU2VyYXBoaW5lXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMyxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcInRmdC5uaW5qYSAoU2VyYXBoaW5lIFJlcm9sbClcIiwgdGllcjogXCJTXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChLL0RBIFJpc2luZyBTdGFycylcIiwgdGllcjogXCJBXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQuYnVpbGQgKEsvREEgU2VyYXBoaW5lKVwiLCB0aWVyOiBcIkJcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiUmVyb2xsXCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIk1lZGl1bVwiLFxyXG4gICAgc3VtbWFyeTpcclxuICAgICAgXCJBIGxldmVsLTYgcmVyb2xsIGZvciB0aHJlZS1zdGFyIFNlcmFwaGluZSBhbmQgTmVla28sIHdpdGggR3JhZ2FzIGFuZCBMaWxsaWEgYXMgdGhlIHRoaXJkIHN0YXIsIEV2ZWx5bm4gb24gdGhlIHNlY29uZCBjYXN0ZXIgbGluZSBhbmQgQWthbGkgYXMgdGhlIGxldmVsLTggY2FwLW91dC5cIixcclxuICAgIGxldmVsaW5nOlxyXG4gICAgICBcIkxldmVsIDQgb24gMi0xLCA2IG9uIDMtMiwgdGhlbiBzbG93IHJvbGwgYWJvdmUgNTAgZm9yIFNlcmFwaGluZSwgTmVla28gYW5kIEdyYWdhcy4gR28gOCBmb3IgQWthbGkgYW5kIExlb25hIGFmdGVyIHRoZSB0aHJlZS1zdGFycy5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgaG9sZCB0d28gTmVla28gYmVmb3JlIDMtMi5cIixcclxuICAgICAgXCJTZXJhcGhpbmUgaXMgdHdvLXN0YXIgYmVmb3JlIHJvbGxpbmcuXCIsXHJcbiAgICAgIFwiWW91IGFyZSBub3QgY29udGVzdGluZyBhbm90aGVyIEsvREEgcmVyb2xsLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDYgd2l0aCB1bmRlciAzMCBnb2xkIGFuZCBOZWVrbyBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDogXCJCb2R5Z3VhcmQgSmF4IOKAlCBhIGxldmVsLTYgcmVyb2xsIHdpdGggY2hlYXBlciB1cGdyYWRlcyBhbmQgYSByZWFsIGZyb250bGluZS5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJUaHJlZSBvbmUtY29zdCBhbmQgdHdvLWNvc3QgdGhyZWUtc3RhcnMgYXJlIHRoZSBlbmdpbmUuIE1pc3NpbmcgTmVla28gbGVhdmVzIHRoZSB0cmFpdCBzaG9ydCBvZiBpdHMgYnJlYWtwb2ludCBhbmQgU2VyYXBoaW5lIHdpdGhvdXQgYSBmcm9udC5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJIb2xkIFNlcmFwaGluZSwgTmVla28sIEdyYWdhcyBhbmQgTGlsbGlhLiBUYWtlIFRlYXIgb3IgUm9kLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiM1wiLCBwbGFuOiBcIjYgb24gMy0yIGFuZCBzdG9wLiBTbG93IHJvbGwgYWJvdmUgNTAuXCIgfSxcclxuICAgICAgeyBzdGFnZTogXCI0XCIsIHBsYW46IFwiU3RheSBhdCA2IHVudGlsIFNlcmFwaGluZSwgTmVla28gYW5kIEdyYWdhcyBhcmUgdGhyZWUtc3Rhci5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjUrXCIsIHBsYW46IFwiOCBmb3IgQWthbGkgKEsvREEpLCBMZW9uYSBhbmQgRXZlbHlubi5cIiB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X3NlcmFwaGluZVwiLFxyXG4gICAgICAgIGNoYWluOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1N0YXRpa2tTaGl2XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X25lZWtvXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1NwZWFyT2ZTaG9qaW5cIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fUG93ZXJHYXVudGxldFwiLFxyXG4gICAgICAgIF0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfZ3JhZ2FzXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9ldmVseW5uXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1Vuc3RhYmxlQ29uY29jdGlvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgIF0sXHJcbiAgICBhdWdtZW50UHJpb3JpdHk6IFtcIklURU1TXCIsIFwiRUNPTlwiLCBcIkNPTUJBVFwiXSxcclxuICAgIHBvc2l0aW9uaW5nOiBbXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2dyYWdhc1wiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sZW9uYVwiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9la2tvXCIsIHJvdzogMCwgY29sOiA1IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2FrYWxpLWtkYVwiLCByb3c6IDEsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9ldmVseW5uXCIsIHJvdzogMSwgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3NlcmFwaGluZVwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9uZWVrb1wiLCByb3c6IDMsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9saWxsaWFcIiwgcm93OiAzLCBjb2w6IDQgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfc2VyYXBoaW5lXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9TdGF0aWtrU2hpdlwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Nb3JlbGxvbm9taWNvblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X25lZWtvXCIsXHJcbiAgICAgICAgc3RhcjogMyxcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Qb3dlckdhdW50bGV0XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2dyYWdhc1wiLFxyXG4gICAgICAgIHN0YXI6IDMsXHJcbiAgICAgICAgaXRlbXM6IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9SZWRlbXB0aW9uXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9saWxsaWFcIiwgc3RhcjogMywgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfYWthbGkta2RhXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2xlb25hXCIsIHN0YXI6IDIsIGl0ZW1zOiBbXSB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X2Vra29cIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZXZlbHlublwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcIlNFVDE5X3NlcmFwaGluZVwiLCBcIlNFVDE5X25lZWtvXCIsIFwiU0VUMTlfZ3JhZ2FzXCIsIFwiU0VUMTlfbGlsbGlhXCIsIFwiU0VUMTlfZXZlbHlublwiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfYWthbGkta2RhXCIsIFwiU0VUMTlfbGVvbmFcIiwgXCJTRVQxOV9la2tvXCJdLFxyXG4gICAgYXVnbWVudHM6IFtcclxuICAgICAgXCJJdGVtcyBmaXJzdDogU2VyYXBoaW5lIGFuZCBOZWVrbyBib3RoIG5lZWQgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkVjb24gc2Vjb25kOiB0aGUgdGhyZWUtc3RhcnMgYXJlIGJvdWdodCB3aXRoIHJvbGxzLlwiLFxyXG4gICAgICBcIk9uZSBjb21iYXQgYXVnbWVudCBmb3IgdGhlIGZyb250IHJvdy5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgbmVlZCBhIHRyYWl0IGJyZWFrcG9pbnQgdGhlIGxldmVsLTYgYm9hcmQgbWlzc2VzLlwiLFxyXG4gICAgXSxcclxuICAgIG5vdGVzOiB7XHJcbiAgICAgIHdoeU5vdzpcclxuICAgICAgICBcInRmdC5uaW5qYSByYXRlcyBTZXJhcGhpbmUgUmVyb2xsIFMgKDMuNDcgYXZlcmFnZSwgMi4zJSBwbGF5LCAyNSUgd2luIHJhdGUpLCBNb2JhbHl0aWNzIHJhdGVzIEsvREEgUmlzaW5nIFN0YXJzIEEgYW5kIHRmdC5idWlsZCByYXRlcyBLL0RBIFNlcmFwaGluZSBCLiBUaGUgYm9hcmQgaXMgc3Ryb25nZXIgdGhhbiB0aGUgRnVsbCBQb3RlbmNpYWwgSy9EQSByZXJvbGwgb24gdGhlIHNhbWUgdHJhaXQuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIlBhcmsgYXQgNiBhbmQgcm9sbCBmb3IgU2VyYXBoaW5lLCBOZWVrbyBhbmQgR3JhZ2FzLiBTZXJhcGhpbmUgdGFrZXMgVm9pZCBTdGFmZiwgTW9yZWxsbyBhbmQgU2hvamluOyBOZWVrbyB0YWtlcyBKZXdlbGVkIEdhdW50bGV0IGFuZCBTdHJpa2VyJ3MgRmxhaWw7IEdyYWdhcyBob2xkcyB0aGUgdGFuayBpdGVtcy4gQWthbGkgYW5kIExlb25hIGFycml2ZSBhdCA4LlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIkxldmVsbGluZyB0byA3IGJlZm9yZSB0aGUgdGhyZWUtc3RhcnMgaXMgdGhlIGZpcnN0IG1pc3Rha2UuIEl0ZW1pc2luZyBMaWxsaWEgYmVmb3JlIE5lZWtvIGlzIHRoZSBzZWNvbmQuIFRoZSB0aGlyZCBpcyByb2xsaW5nIGZvciBBa2FsaSBhdCA2OiBzaGUgaXMgYSBmaXZlLWNvc3QuXCIsXHJcbiAgICB9LFxyXG4gICAgc3RhdHM6IG51bGwsXHJcbiAgICBwdWJsaXNoZWQ6IHRydWUsXHJcbiAgICB1cGRhdGVkQXQ6IFwiMjAyNi0xMi0yNlwiLFxyXG4gIH0sXHJcbiAge1xyXG4gICAgc2x1ZzogXCJwZW50YWtpbGwtcmVyb2xsXCIsXHJcbiAgICBuYW1lOiBcIlBlbnRha2lsbCBLYXlsZVwiLFxyXG4gICAgdGllcjogXCJCXCIsXHJcbiAgICBjb25zZW5zdXM6IHtcclxuICAgICAgc2NvcmU6IDIsXHJcbiAgICAgIHNvdXJjZXM6IFtcclxuICAgICAgICB7IHNvdXJjZTogXCJ0ZnQubmluamEgKFZlcnRpY2FsIFBlbnRha2lsbCBLYXlsZSlcIiwgdGllcjogXCJCXCIgfSxcclxuICAgICAgICB7IHNvdXJjZTogXCJNb2JhbHl0aWNzIChNb3NoIFBpdCBNYXloZW0pXCIsIHRpZXI6IFwiQlwiIH0sXHJcbiAgICAgIF0sXHJcbiAgICB9LFxyXG4gICAgc2V0TnVtYmVyOiAxOSxcclxuICAgIHBhdGNoOiBcIjE5LjFcIixcclxuICAgIHBsYXlzdHlsZTogXCJGYXN0IDhcIixcclxuICAgIGRpZmZpY3VsdHk6IFwiTWVkaXVtXCIsXHJcbiAgICBzdW1tYXJ5OlxyXG4gICAgICBcIkEgbGV2ZWwtOCBQZW50YWtpbGwgYm9hcmQgd2l0aCBLYXlsZSBhcyB0aGUgcmFuZ2VkIGNhcnJ5LCBNb3JkZWthaXNlciBhcyB0aGUgc2Vjb25kIHRocmVhdCBhbmQgWW9yaWNrIGFzIHRoZSB3YWxsLCB3aXRoIEthcnRodXMgYW5kIHRoZSBjaGVhcCBQZW50YWtpbGwgYm9kaWVzIGZpbGxpbmcgdGhlIHRyYWl0LlwiLFxyXG4gICAgbGV2ZWxpbmc6XHJcbiAgICAgIFwiTGV2ZWwgNCBvbiAyLTEsIDYgb24gMy0yLCA4IG9uIDQtMiB3aXRoIDMwKyBnb2xkLiBSb2xsIGZvciBLYXlsZSwgTW9yZGVrYWlzZXIgYW5kIFlvcmljaywgdGhlbiBzdG9wLlwiLFxyXG4gICAgcHJlY29uZGl0aW9uczogW1xyXG4gICAgICBcIllvdSBoYXZlIGEgQm93IGZvciBLYXlsZS5cIixcclxuICAgICAgXCJZb3UgY2FuIGZpZWxkIE9sYWYsIEthcnRodXMgYW5kIEFubmllIGVhcmx5IHdpdGhvdXQgbG9zaW5nIHRoZSBmcm9udC5cIixcclxuICAgICAgXCJZb3UgYXJlIG5vdCB0aGUgdGhpcmQgcGxheWVyIG9uIEtheWxlLlwiLFxyXG4gICAgXSxcclxuICAgIGFiYW5kb246IHtcclxuICAgICAgd2hlbjogXCJZb3UgYXJlIGF0IDggd2l0aCAzMCBnb2xkIGFuZCBLYXlsZSBpcyBzdGlsbCBvbmUtc3Rhci5cIixcclxuICAgICAgaW5zdGVhZDogXCJKdWdnZXJuYXV0IEFzaGUg4oCUIGEgbGV2ZWwtNiByZXJvbGwgb24gdGhlIHNhbWUgYXR0YWNrLWRhbWFnZSBpdGVtcy5cIixcclxuICAgIH0sXHJcbiAgICBjb3VudGVyQ2FzZTpcclxuICAgICAgXCJQZW50YWtpbGwgd2FudHMgYSBsb25nIGZpZ2h0IGFuZCBLYXlsZSB3YW50cyB0aW1lIHRvIHNjYWxlLiBBIGJvYXJkIHdpdGggbm8gcmVhbCB0YW5rIGRpZXMgYmVmb3JlIGVpdGhlciBwYXlvZmYgYXJyaXZlcywgYW5kIHRoZSBCIHJlZmxlY3RzIHRoYXQgdGhlIGNhcHBlZCBib2FyZCBpcyBzdHJvbmdlciB0aGFuIHRoZSBhdmVyYWdlIG9uZS5cIixcclxuICAgIHN0YWdlczogW1xyXG4gICAgICB7IHN0YWdlOiBcIjJcIiwgcGxhbjogXCJIb2xkIE9sYWYsIEthcnRodXMsIEFubmllIGFuZCBZb3JpY2suIFRha2UgQm93IG9yIFN3b3JkLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiM1wiLCBwbGFuOiBcIjYgb24gMy0yLCBubyByb2xsLiBTbGFtIEd1aW5zb28ncyBvbiBhIHBsYWNlaG9sZGVyLlwiIH0sXHJcbiAgICAgIHsgc3RhZ2U6IFwiNFwiLCBwbGFuOiBcIjggb24gNC0yLiBSb2xsIGZvciBLYXlsZSwgTW9yZGVrYWlzZXIsIFlvcmljayBhbmQgS2FydGh1cy5cIiB9LFxyXG4gICAgICB7IHN0YWdlOiBcIjUrXCIsIHBsYW46IFwiOSBmb3IgU21lZWNoIGFuZCB0aGUgbGFzdCBQZW50YWtpbGwgYm9keS5cIiB9LFxyXG4gICAgXSxcclxuICAgIGl0ZW1Qcmlvcml0eTogW1xyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2theWxlXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fR3VpbnNvb3NSYWdlYmxhZGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1Bvd2VyR2F1bnRsZXRcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X21vcmRla2Fpc2VyXCIsXHJcbiAgICAgICAgY2hhaW46IFtcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fQmxvb2R0aGlyc3RlclwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWluc29vc1JhZ2VibGFkZVwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9HdWFyZGlhbkFuZ2VsXCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV95b3JpY2tcIixcclxuICAgICAgICBjaGFpbjogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2thcnRodXNcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fQmx1ZUJ1ZmZcIiwgXCJURlRfSXRlbV9KZXdlbGVkR2F1bnRsZXRcIiwgXCJURlRfSXRlbV9BcmNoYW5nZWxzU3RhZmZcIl0sXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgYXVnbWVudFByaW9yaXR5OiBbXCJJVEVNU1wiLCBcIkNPTUJBVFwiLCBcIkVDT05cIl0sXHJcbiAgICBwb3NpdGlvbmluZzogW1xyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9vbGFmXCIsIHJvdzogMCwgY29sOiAxIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X21vcmRla2Fpc2VyXCIsIHJvdzogMCwgY29sOiAzIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3lvcmlja1wiLCByb3c6IDAsIGNvbDogNSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9zd2FpblwiLCByb3c6IDEsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV92aWVnb1wiLCByb3c6IDEsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rYXlsZVwiLCByb3c6IDMsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rYXJ0aHVzXCIsIHJvdzogMywgY29sOiAyIH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2xvY2tlXCIsIHJvdzogMywgY29sOiA0IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X2duYXJcIiwgcm93OiAzLCBjb2w6IDYgfSxcclxuICAgIF0sXHJcbiAgICBib2FyZDogW1xyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfa2F5bGVcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1aW5zb29zUmFnZWJsYWRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiLFxyXG4gICAgICAgICAgXCJURlRfSXRlbV9Qb3dlckdhdW50bGV0XCIsXHJcbiAgICAgICAgXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21vcmRla2Fpc2VyXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9CbG9vZHRoaXJzdGVyXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1aW5zb29zUmFnZWJsYWRlXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX0d1YXJkaWFuQW5nZWxcIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfeW9yaWNrXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1xyXG4gICAgICAgICAgXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIixcclxuICAgICAgICAgIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsXHJcbiAgICAgICAgICBcIlRGVF9JdGVtX1JlZGVtcHRpb25cIixcclxuICAgICAgICBdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgaWQ6IFwiU0VUMTlfa2FydGh1c1wiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0JsdWVCdWZmXCIsIFwiVEZUX0l0ZW1fSmV3ZWxlZEdhdW50bGV0XCIsIFwiVEZUX0l0ZW1fQXJjaGFuZ2Vsc1N0YWZmXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7IGlkOiBcIlNFVDE5X29sYWZcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICAgIHsgaWQ6IFwiU0VUMTlfZ25hclwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV92aWVnb1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9zd2FpblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9sb2NrZVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgIF0sXHJcbiAgICBjb3JlVW5pdHM6IFtcIlNFVDE5X2theWxlXCIsIFwiU0VUMTlfbW9yZGVrYWlzZXJcIiwgXCJTRVQxOV95b3JpY2tcIiwgXCJTRVQxOV9rYXJ0aHVzXCIsIFwiU0VUMTlfb2xhZlwiXSxcclxuICAgIGZsZXhVbml0czogW1wiU0VUMTlfZ25hclwiLCBcIlNFVDE5X3ZpZWdvXCIsIFwiU0VUMTlfc3dhaW5cIiwgXCJTRVQxOV9sb2NrZVwiXSxcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IEtheWxlIGFuZCBNb3JkZWthaXNlciBib3RoIG5lZWQgY29tcGxldGVkIGl0ZW1zLlwiLFxyXG4gICAgICBcIkNvbWJhdCBzZWNvbmQ6IFBlbnRha2lsbCB3YW50cyBsb25nIGZpZ2h0cy5cIixcclxuICAgICAgXCJFY29uIG9ubHkgZnJvbSAyLTEgdG8gcmVhY2ggOC5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgbmVlZCBhIHRyYWl0IGJyZWFrcG9pbnQgdGhpcyBib2FyZCBtaXNzZXMuXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiVGhlIDE5LjFjIHJlYWQgcmVwbGFjZXMgdGhlIG9sZCBPbGFmIGFuZCBHbmFyIHJlcm9sbCB3aXRoIHRoZSBib2FyZCB0aGUgbGFkZGVyIGFjdHVhbGx5IHBsYXlzOiB0ZnQubmluamEgcmF0ZXMgVmVydGljYWwgUGVudGFraWxsIEtheWxlIEIgKDQuMDMgYXZlcmFnZSwgMy4xJSBwbGF5KSwgTW9iYWx5dGljcyByYXRlcyBNb3NoIFBpdCBNYXloZW0gQiwgYW5kIFRGVCBDb2RleCBoYXMgUGVudGFraWxsIEtheWxlICYgWW9yaWNrIGF0IFMuXCIsXHJcbiAgICAgIGhvd1RvUGxheTpcclxuICAgICAgICBcIkZhc3QgOCBhbmQgcm9sbCBmb3IgS2F5bGUsIE1vcmRla2Fpc2VyIGFuZCBZb3JpY2suIEtheWxlIHRha2VzIEd1aW5zb28ncywgSmV3ZWxlZCBHYXVudGxldCBhbmQgU3RyaWtlcidzIEZsYWlsOyBNb3JkZWthaXNlciB0YWtlcyBCbG9vZHRoaXJzdGVyLCBHdWluc29vJ3MgYW5kIEVkZ2Ugb2YgTmlnaHQ7IFlvcmljayBob2xkcyB0aGUgdGFuayBsaW5lOyBLYXJ0aHVzIGlzIHRoZSBzZWNvbmQgY2FzdGVyLlwiLFxyXG4gICAgICBtaXN0YWtlczpcclxuICAgICAgICBcIlJvbGxpbmcgYXQgNyBmb3IgYSBmb3VyLWNvc3QgaXMgdGhlIGZpcnN0IG1pc3Rha2UuIFRoZSBzZWNvbmQgaXMgc2tpcHBpbmcgWW9yaWNrJ3MgdGFuayBpdGVtcyB0byBpdGVtaXNlIEthcnRodXMuIFRoZSB0aGlyZCBpcyBnb2luZyA5IGJlZm9yZSBLYXlsZSBhbmQgTW9yZGVrYWlzZXIgYXJlIHR3by1zdGFyLlwiLFxyXG4gICAgfSxcclxuICAgIHN0YXRzOiBudWxsLFxyXG4gICAgcHVibGlzaGVkOiB0cnVlLFxyXG4gICAgdXBkYXRlZEF0OiBcIjIwMjYtMTItMTVcIixcclxuICB9LFxyXG4gIHtcclxuICAgIHNsdWc6IFwici1hbmQtYi1zb25hXCIsXHJcbiAgICBuYW1lOiBcIlImQiBTb25hXCIsXHJcbiAgICB0aWVyOiBcIkFcIixcclxuICAgIGNvbnNlbnN1czoge1xyXG4gICAgICBzY29yZTogMyxcclxuICAgICAgc291cmNlczogW1xyXG4gICAgICAgIHsgc291cmNlOiBcIlRGVCBBY2FkZW15IChTb25hIE1heCBDYXAsIDE5LjFjKVwiLCB0aWVyOiBcIkFcIiB9LFxyXG4gICAgICBdLFxyXG4gICAgfSxcclxuICAgIHNldE51bWJlcjogMTksXHJcbiAgICBwYXRjaDogXCIxOS4xXCIsXHJcbiAgICBwbGF5c3R5bGU6IFwiRmFzdCA5XCIsXHJcbiAgICBkaWZmaWN1bHR5OiBcIkhhcmRcIixcclxuICAgIHN1bW1hcnk6XHJcbiAgICAgIFwiQSBsZXZlbC05LzEwIGNhcC1vdXQgYXJvdW5kIHRoZSA3LWNvc3QgU29uYTogTWVsIGFuZCBSZWxsIGhvbGQgdGhlIFImQiBsaW5rLCBEci4gTXVuZG8gYW5kIFNtZWVjaCBjYXJyeSB0aGUgZnJvbnQsIGFuZCBTb25hJ3MgaXRlbXMgY29udmVydCB0aGUgYm9hcmQgaW50byBhIHdpbiBjb25kaXRpb24uXCIsXHJcbiAgICBsZXZlbGluZzpcclxuICAgICAgXCJMZXZlbCBvbiBjdXJ2ZSB0byA4LCBrZWVwIGhlYWx0aCwgdGhlbiBnbyA5IGFuZCAxMC4gUm9sbCBhdCA5IGZvciBNZWwsIFJlbGwgYW5kIERyLiBNdW5kbywgdGhlbiBmaW5pc2ggYXQgMTAgZm9yIFNvbmEgb25jZSB0aGUgQ29sbGFiIHVubG9jayBpcyByZWFkeS4gRG8gbm90IHJlcm9sbCBiZWZvcmUgOS5cIixcclxuICAgIHByZWNvbmRpdGlvbnM6IFtcclxuICAgICAgXCJZb3UgYXJlIGhlYWx0aHkgZW5vdWdoIGF0IDQtMiB0byByZWFjaCBsZXZlbCA5IHdpdGhvdXQgcm9sbGluZy5cIixcclxuICAgICAgXCJZb3UgY2FuIGhvbGQgTWVsIGFuZCBSZWxsIGZvciB0aGUgUiZCIGxpbms7IE1lbCBpcyB0aGUgbWFpbiBkYW1hZ2UgYmVmb3JlIFNvbmEgYXJyaXZlcy5cIixcclxuICAgICAgXCJZb3UgYWNjZXB0IGEgaGFyZCBjb21wOiBTb25hIGlzIGEgNy1jb3N0IHVubG9jayBhbmQgdGhlIGJvYXJkIGlzIG5vdCBmaW5pc2hlZCB3aXRob3V0IGhlci5cIixcclxuICAgIF0sXHJcbiAgICBhYmFuZG9uOiB7XHJcbiAgICAgIHdoZW46IFwiWW91IGFyZSBiZWxvdyA0MCBoZWFsdGggYXQgNC0yIGFuZCBoYXZlIG5vdCBzZWVuIE1lbCBvciBEci4gTXVuZG8uXCIsXHJcbiAgICAgIGluc3RlYWQ6IFwiQ2xhc3NpY2FsIFZsYWRpbWlyIOKAlCBhIGxldmVsLTggYm9hcmQgdGhhdCBzcGlrZXMgc29vbmVyIGFuZCBuZWVkcyBubyA3LWNvc3QuXCIsXHJcbiAgICB9LFxyXG4gICAgY291bnRlckNhc2U6XHJcbiAgICAgIFwiV2l0aG91dCBTb25hIHRoZSBib2FyZCBpcyBhIHN0cm9uZyBsZXZlbC05IHNoZWxsLCBub3QgdGhlIHRvcCBib2FyZCBvdXIgY3Jhd2wgc2hvd3M6IFNvbmEgb3IgUmFrYW4gYm9hcmRzIGF2ZXJhZ2UgMi40NSBvdmVyIDIsODI1IE1hc3RlcisgYm9hcmRzLCBidXQgdGhlIDctY29zdCBoYXMgdG8gYXJyaXZlLiBBIGdhbWUgdGhhdCBuZXZlciB1bmxvY2tzIFNvbmEgaXMgYSB0b3AtNCBhdHRlbXB0LCBub3QgYSB3aW4uXCIsXHJcbiAgICBzdGFnZXM6IFtcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjJcIixcclxuICAgICAgICBwbGFuOiBcIkxldmVsIG9uIGN1cnZlIGFuZCBob2xkIExlb25hLCBHYWxpbyBhbmQgSydTYW50ZS4gVGFrZSBUZWFyIG9yIFJvZCBmb3IgU29uYS5cIixcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YWdlOiBcIjNcIixcclxuICAgICAgICBwbGFuOiBcIjYgb24gMy0yLCBubyByb2xsLiBTbGFtIEFkYXB0aXZlIEhlbG0gb24gYSBwbGFjZWhvbGRlciBjYXN0ZXIgaWYgeW91IGFyZSB3aW5uaW5nLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNFwiLFxyXG4gICAgICAgIHBsYW46IFwiOCBvbiA0LTIsIHJvbGwgb25seSB0byBzdGFiaWxpc2UuIEhvbGQgTWVsLCBSZWxsIGFuZCBEci4gTXVuZG87IGRvIG5vdCBjaGFzZSB1cGdyYWRlcyB5b3Ugd2lsbCBzZWxsLlwiLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhZ2U6IFwiNStcIixcclxuICAgICAgICBwbGFuOiBcIjkgZm9yIE1lbCwgUmVsbCBhbmQgRHIuIE11bmRvLCB0aGVuIDEwIGZvciBTb25hIGFuZCB0aGUgQ29sbGFiIHVubG9jay4gU29uYSB0YWtlcyBBZGFwdGl2ZSBIZWxtLCBCbHVlIEJ1ZmYgYW5kIEpld2VsZWQgR2F1bnRsZXQuXCIsXHJcbiAgICAgIH0sXHJcbiAgICBdLFxyXG4gICAgaXRlbVByaW9yaXR5OiBbXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfc29uYVwiLFxyXG4gICAgICAgIGNoYWluOiBbXCJURlRfSXRlbV9BZGFwdGl2ZUhlbG1cIiwgXCJURlRfSXRlbV9CbHVlQnVmZlwiLCBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9tZWxcIixcclxuICAgICAgICBjaGFpbjogW1wiVEZUX0l0ZW1fTW9yZWxsb25vbWljb25cIiwgXCJEQV9Wb2lkU3RhZmZcIiwgXCJURlRfSXRlbV9TcGVhck9mU2hvamluXCJdLFxyXG4gICAgICB9LFxyXG4gICAgICB7XHJcbiAgICAgICAgdW5pdElkOiBcIlNFVDE5X2RyLW11bmRvXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX1dhcm1vZ3NBcm1vclwiLCBcIlRGVF9JdGVtX1NwZWN0cmFsR2F1bnRsZXRcIl0sXHJcbiAgICAgIH0sXHJcbiAgICAgIHtcclxuICAgICAgICB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIHVuaXRJZDogXCJTRVQxOV9yZWxsXCIsXHJcbiAgICAgICAgY2hhaW46IFtcIlRGVF9JdGVtX0dhcmdveWxlU3RvbmVwbGF0ZVwiLCBcIlRGVF9JdGVtX0Nyb3duZ3VhcmRcIiwgXCJURlRfSXRlbV9SZWRCdWZmXCJdLFxyXG4gICAgICB9LFxyXG4gICAgXSxcclxuICAgIGF1Z21lbnRQcmlvcml0eTogW1wiSVRFTVNcIiwgXCJFQ09OXCIsIFwiQ09NQkFUXCJdLFxyXG4gICAgcG9zaXRpb25pbmc6IFtcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfcmVsbFwiLCByb3c6IDAsIGNvbDogMCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9kci1tdW5kb1wiLCByb3c6IDAsIGNvbDogMSB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9sZW9uYVwiLCByb3c6IDAsIGNvbDogMiB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9nYWxpb1wiLCByb3c6IDAsIGNvbDogMyB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9yYWthblwiLCByb3c6IDAsIGNvbDogNCB9LFxyXG4gICAgICB7IHVuaXRJZDogXCJTRVQxOV9rc2FudGVcIiwgcm93OiAxLCBjb2w6IDIgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfc21lZWNoXCIsIHJvdzogMSwgY29sOiA1IH0sXHJcbiAgICAgIHsgdW5pdElkOiBcIlNFVDE5X3NvbmFcIiwgcm93OiAzLCBjb2w6IDEgfSxcclxuICAgICAgeyB1bml0SWQ6IFwiU0VUMTlfbWVsXCIsIHJvdzogMywgY29sOiAzIH0sXHJcbiAgICBdLFxyXG4gICAgYm9hcmQ6IFtcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3NvbmFcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9BZGFwdGl2ZUhlbG1cIiwgXCJURlRfSXRlbV9CbHVlQnVmZlwiLCBcIlRGVF9JdGVtX0pld2VsZWRHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X2RyLW11bmRvXCIsXHJcbiAgICAgICAgc3RhcjogMixcclxuICAgICAgICBpdGVtczogW1wiVEZUX0l0ZW1fR2FyZ295bGVTdG9uZXBsYXRlXCIsIFwiVEZUX0l0ZW1fV2FybW9nc0FybW9yXCIsIFwiVEZUX0l0ZW1fU3BlY3RyYWxHYXVudGxldFwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3NtZWVjaFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX0Jsb29kdGhpcnN0ZXJcIiwgXCJURlRfSXRlbV9JbmZpbml0eUVkZ2VcIiwgXCJURlRfSXRlbV9TdGVyYWtzR2FnZVwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X21lbFwiLFxyXG4gICAgICAgIHN0YXI6IDIsXHJcbiAgICAgICAgaXRlbXM6IFtcIlRGVF9JdGVtX01vcmVsbG9ub21pY29uXCIsIFwiREFfVm9pZFN0YWZmXCIsIFwiVEZUX0l0ZW1fU3BlYXJPZlNob2ppblwiXSxcclxuICAgICAgfSxcclxuICAgICAge1xyXG4gICAgICAgIGlkOiBcIlNFVDE5X3JlbGxcIixcclxuICAgICAgICBzdGFyOiAyLFxyXG4gICAgICAgIGl0ZW1zOiBbXCJURlRfSXRlbV9HYXJnb3lsZVN0b25lcGxhdGVcIiwgXCJURlRfSXRlbV9Dcm93bmd1YXJkXCIsIFwiVEZUX0l0ZW1fUmVkQnVmZlwiXSxcclxuICAgICAgfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9yYWthblwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9sZW9uYVwiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9nYWxpb1wiLCBzdGFyOiAyLCBpdGVtczogW10gfSxcclxuICAgICAgeyBpZDogXCJTRVQxOV9rc2FudGVcIiwgc3RhcjogMiwgaXRlbXM6IFtdIH0sXHJcbiAgICBdLFxyXG4gICAgY29yZVVuaXRzOiBbXCJTRVQxOV9zb25hXCIsIFwiU0VUMTlfcmVsbFwiXSxcclxuICAgIGZsZXhVbml0czogW1xyXG4gICAgICBcIlNFVDE5X21lbFwiLFxyXG4gICAgICBcIlNFVDE5X2RyLW11bmRvXCIsXHJcbiAgICAgIFwiU0VUMTlfc21lZWNoXCIsXHJcbiAgICAgIFwiU0VUMTlfcmFrYW5cIixcclxuICAgICAgXCJTRVQxOV9sZW9uYVwiLFxyXG4gICAgICBcIlNFVDE5X2dhbGlvXCIsXHJcbiAgICAgIFwiU0VUMTlfa3NhbnRlXCIsXHJcbiAgICBdLFxyXG4gICAgZGVmaW5pbmdUcmFpdDogXCJTRVQxOV9yLWJcIixcclxuICAgIGF1Z21lbnRzOiBbXHJcbiAgICAgIFwiSXRlbXMgZmlyc3Q6IFNvbmEgbmVlZHMgdGhyZWUgY29tcGxldGVkIGl0ZW1zLCBhbmQgTWVsIG5lZWRzIGEgcmVhbCBjYXN0ZXIgbGluZSBiZWZvcmUgYW55IGF1Z21lbnQgcGF5cy5cIixcclxuICAgICAgXCJFY29uIHNlY29uZDogdGhlIGJvYXJkIGlzIGEgcmFjZSB0byBsZXZlbCA5IGFuZCAxMCwgc28gZ29sZCBpcyBhIGxldmVsLlwiLFxyXG4gICAgICBcIk9uZSBjb21iYXQgYXVnbWVudCBmb3IgdGhlIGZyb250IHJvdyDigJQgRHIuIE11bmRvIGFuZCBSZWxsIGFyZSB3aGF0IGJ1eSBTb25hIHRpbWUgdG8gY2FzdC5cIixcclxuICAgICAgXCJTa2lwIGF1Z21lbnRzIHRoYXQgcGF5IG91dCBiZWZvcmUgOTsgdGhpcyBib2FyZCdzIHBvd2VyIHNwaWtlIGlzIGxhdGUuXCIsXHJcbiAgICBdLFxyXG4gICAgbm90ZXM6IHtcclxuICAgICAgd2h5Tm93OlxyXG4gICAgICAgIFwiT3VyIG93biBjcmF3bCBmb3VuZCB0aGlzIGJvYXJkIGJlZm9yZSB0aGUgMTkuMSBsaXN0cyBkaWQ6IFNvbmEgb3IgUmFrYW4gYm9hcmRzIGF2ZXJhZ2UgMi40NSBvdmVyIDIsODI1IE1hc3RlcisgYm9hcmRzIGluIG91ciAxNyBEZWNlbWJlciByZWFkICg4Ni41JSB0b3AgNCwgNDEuMyUgd2lucykuIFRGVCBBY2FkZW15IGZpbGVzIFNvbmEgTWF4IENhcCBhdCBBIG9uIDE5LjFjOyBFbWJsZW1Db21wIGFuZCBNSUQuR0cgZG8gbm90IGxpc3QgYSBTb25hIGJvYXJkIGF0IGFsbC4gVGhlIGRhdGEgc2F5cyBpdCBpcyB0aGUgc3Ryb25nZXN0IGxhdGUtZ2FtZSBzaGFwZSBpbiB0aGUgcGF0Y2gsIHNvIGl0IGpvaW5zIHRoZSBsaXN0IGFzIGEgZGF0YSBwaWNrLlwiLFxyXG4gICAgICBob3dUb1BsYXk6XHJcbiAgICAgICAgXCJQbGF5IHRoZSBsZXZlbCBjdXJ2ZSBhbmQgaG9sZCB0aGUgUiZCIHBhaXIuIFNvbmEgdGFrZXMgQWRhcHRpdmUgSGVsbSwgQmx1ZSBCdWZmIGFuZCBKZXdlbGVkIEdhdW50bGV0OyBNZWwgdGFrZXMgTW9yZWxsb25vbWljb24sIFZvaWQgU3RhZmYgYW5kIFNob2ppbjsgRHIuIE11bmRvIGFuZCBSZWxsIGhvbGQgR2FyZ295bGUncywgV2FybW9nJ3MgYW5kIENyb3duZ3VhcmQ7IFNtZWVjaCB0YWtlcyB0aGUgYXR0YWNrLWRhbWFnZSBsaW5lLiBMZW9uYSwgR2FsaW8sIEsnU2FudGUgYW5kIFJha2FuIGFyZSB0aGUgZnJvbnQtcm93IGJvZGllcyB0aGF0IGtlZXAgU29uYSBhbGl2ZS5cIixcclxuICAgICAgbWlzdGFrZXM6XHJcbiAgICAgICAgXCJSb2xsaW5nIGJlbG93IDkgZm9yIFNvbmEgaXMgdGhlIGZpcnN0IG1pc3Rha2U6IHNoZSBpcyBhIDctY29zdCB1bmxvY2ssIG5vdCBhIHNob3AgdW5pdC4gVGhlIHNlY29uZCBpcyBpdGVtaXNpbmcgTWVsIGJlZm9yZSBTb25hIHdoZW4gYm90aCBhcmUgcHJlc2VudC4gVGhlIHRoaXJkIGlzIGJ1eWluZyBsZXZlbCA5IHdpdGggYSBvbmUtc3RhciBmcm9udCBsaW5lIOKAlCBNZWwsIFJlbGwgYW5kIERyLiBNdW5kbyBoYXZlIHRvIGJlIHVwZ3JhZGVkIGJlZm9yZSB0aGUgbGV2ZWwgcGF5cy5cIixcclxuICAgIH0sXHJcbiAgICBzdGF0czogbnVsbCxcclxuICAgIHB1Ymxpc2hlZDogdHJ1ZSxcclxuICAgIHVwZGF0ZWRBdDogXCIyMDI2LTEyLTI2XCIsXHJcbiAgfSxcclxuXTtcclxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLE1BQU1BLGFBQXFCLEdBQUFDLE9BQUEsQ0FBQUQsYUFBQSxHQUFHLENBQ25DO0VBQ0VFLElBQUksRUFBRSx1QkFBdUI7RUFDN0JDLElBQUksRUFBRSxpQkFBaUI7RUFDdkJDLElBQUksRUFBRSxHQUFHO0VBQ1RDLFNBQVMsRUFBRTtJQUNUQyxLQUFLLEVBQUUsR0FBRztJQUNWQyxPQUFPLEVBQUUsQ0FDUDtNQUFFQyxNQUFNLEVBQUUsZUFBZTtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3RDO01BQUVJLE1BQU0sRUFBRSw4QkFBOEI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNyRDtNQUFFSSxNQUFNLEVBQUUsOEJBQThCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDckQ7TUFBRUksTUFBTSxFQUFFLCtCQUErQjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3REO01BQUVJLE1BQU0sRUFBRSwrQkFBK0I7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUUxRCxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsUUFBUTtFQUNwQkMsT0FBTyxFQUNMLHVKQUF1SjtFQUN6SkMsUUFBUSxFQUNOLHNIQUFzSDtFQUN4SEMsYUFBYSxFQUFFLENBQ2IsZ0RBQWdELEVBQ2hELDJEQUEyRCxFQUMzRCxpREFBaUQsQ0FDbEQ7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSxtRUFBbUU7SUFDekVDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULCtKQUErSjtFQUNqS0MsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQThELENBQUMsRUFDbkY7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQStELENBQUMsRUFDcEY7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQWdFLENBQUMsRUFDckY7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQW9FLENBQUMsQ0FDM0Y7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLDRCQUE0QixFQUM1QiwyQkFBMkIsRUFDM0Isc0JBQXNCO0VBRTFCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsWUFBWTtJQUNwQkMsS0FBSyxFQUFFLENBQ0wsd0JBQXdCLEVBQ3hCLHdCQUF3QixFQUN4Qiw2QkFBNkI7RUFFakMsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxXQUFXO0lBQ25CQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IscUJBQXFCLEVBQ3JCLHVCQUF1QjtFQUUzQixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUFDLDZCQUE2QixFQUFFLHNCQUFzQixFQUFFLHdCQUF3QjtFQUN6RixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxZQUFZO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDeEM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsV0FBVztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3ZDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsb0JBQW9CO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDakQ7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLGFBQWE7SUFDakJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDRCQUE0QixFQUM1QiwyQkFBMkIsRUFDM0Isc0JBQXNCO0VBRTFCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsd0JBQXdCLEVBQ3hCLHdCQUF3QixFQUN4Qiw2QkFBNkI7RUFFakMsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxXQUFXO0lBQ2ZDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixxQkFBcUIsRUFDckIsdUJBQXVCO0VBRTNCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsY0FBYztJQUNsQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMsNkJBQTZCLEVBQUUsc0JBQXNCLEVBQUUsd0JBQXdCO0VBQ3pGLENBQUMsRUFDRDtJQUFFRixFQUFFLEVBQUUsWUFBWTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3hDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDMUM7SUFBRUYsRUFBRSxFQUFFLFlBQVk7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN4QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxvQkFBb0I7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxDQUNqRDtFQUNEQyxTQUFTLEVBQUUsQ0FBQyxhQUFhLEVBQUUsWUFBWSxFQUFFLFdBQVcsRUFBRSxZQUFZLEVBQUUsY0FBYyxDQUFDO0VBQ25GQyxTQUFTLEVBQUUsQ0FBQyxZQUFZLEVBQUUsY0FBYyxFQUFFLGFBQWEsRUFBRSxvQkFBb0IsQ0FBQztFQUM5RUMsUUFBUSxFQUFFLENBQ1IsMERBQTBELEVBQzFELDhDQUE4QyxFQUM5QywwREFBMEQsRUFDMUQsNkNBQTZDLENBQzlDO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osbVdBQW1XO0lBQ3JXQyxTQUFTLEVBQ1AsK05BQStOO0lBQ2pPQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxHQUFHO0lBQ1ZDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSx1QkFBdUI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUM5QztNQUFFSSxNQUFNLEVBQUUsZ0NBQWdDO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDdkQ7TUFBRUksTUFBTSxFQUFFLGlDQUFpQztNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3hEO01BQUVJLE1BQU0sRUFBRSxnQ0FBZ0M7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUN2RDtNQUFFSSxNQUFNLEVBQUUsNEJBQTRCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUM7RUFFdkQsQ0FBQztFQUNESyxTQUFTLEVBQUUsRUFBRTtFQUNiQyxLQUFLLEVBQUUsTUFBTTtFQUNiQyxTQUFTLEVBQUUsUUFBUTtFQUNuQkMsVUFBVSxFQUFFLFFBQVE7RUFDcEJDLE9BQU8sRUFDTCwrSkFBK0o7RUFDaktDLFFBQVEsRUFDTiw0SEFBNEg7RUFDOUhDLGFBQWEsRUFBRSxDQUNiLCtCQUErQixFQUMvQix1REFBdUQsRUFDdkQsd0NBQXdDLENBQ3pDO0VBQ0RDLE9BQU8sRUFBRTtJQUNQQyxJQUFJLEVBQUUsdURBQXVEO0lBQzdEQyxPQUFPLEVBQUU7RUFDWCxDQUFDO0VBQ0RDLFdBQVcsRUFDVCxpTEFBaUw7RUFDbkxDLE1BQU0sRUFBRSxDQUNOO0lBQUVDLEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFpRCxDQUFDLEVBQ3RFO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFxRSxDQUFDLEVBQzFGO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFvRCxDQUFDLEVBQ3pFO0lBQUVELEtBQUssRUFBRSxJQUFJO0lBQUVDLElBQUksRUFBRTtFQUFtRCxDQUFDLENBQzFFO0VBQ0RDLFlBQVksRUFBRSxDQUNaO0lBQ0VDLE1BQU0sRUFBRSxZQUFZO0lBQ3BCQyxLQUFLLEVBQUUsQ0FDTCwwQkFBMEIsRUFDMUIsd0JBQXdCLEVBQ3hCLHdCQUF3QjtFQUU1QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixzQkFBc0IsRUFDdEIsdUJBQXVCO0VBRTNCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsYUFBYTtJQUNyQkMsS0FBSyxFQUFFLENBQ0wsdUJBQXVCLEVBQ3ZCLHlCQUF5QixFQUN6QixzQkFBc0I7RUFFMUIsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxhQUFhO0lBQ3JCQyxLQUFLLEVBQUUsQ0FDTCxxQkFBcUIsRUFDckIsNkJBQTZCLEVBQzdCLHFCQUFxQjtFQUV6QixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsZ0JBQWdCO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDNUM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLENBQzFDO0VBQ0RDLEtBQUssRUFBRSxDQUNMO0lBQ0VDLEVBQUUsRUFBRSxZQUFZO0lBQ2hCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCwwQkFBMEIsRUFDMUIsd0JBQXdCLEVBQ3hCLHdCQUF3QjtFQUU1QixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLGFBQWE7SUFDakJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixzQkFBc0IsRUFDdEIsdUJBQXVCO0VBRTNCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsdUJBQXVCLEVBQ3ZCLHlCQUF5QixFQUN6QixzQkFBc0I7RUFFMUIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxhQUFhO0lBQ2pCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCxxQkFBcUIsRUFDckIsNkJBQTZCLEVBQzdCLHFCQUFxQjtFQUV6QixDQUFDLEVBQ0Q7SUFBRUYsRUFBRSxFQUFFLGNBQWM7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUMxQztJQUFFRixFQUFFLEVBQUUsZ0JBQWdCO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDNUM7SUFBRUYsRUFBRSxFQUFFLFlBQVk7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN4QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLENBQzFDO0VBQ0RDLFNBQVMsRUFBRSxDQUFDLFlBQVksRUFBRSxhQUFhLEVBQUUsYUFBYSxFQUFFLGFBQWEsRUFBRSxjQUFjLENBQUM7RUFDdEZDLFNBQVMsRUFBRSxDQUFDLGdCQUFnQixFQUFFLFlBQVksRUFBRSxhQUFhLENBQUM7RUFDMURDLFFBQVEsRUFBRSxDQUNSLGdEQUFnRCxFQUNoRCx5Q0FBeUMsRUFDekMsbURBQW1ELEVBQ25ELHVFQUF1RSxDQUN4RTtFQUNEQyxLQUFLLEVBQUU7SUFDTEMsTUFBTSxFQUNKLGdVQUFnVTtJQUNsVUMsU0FBUyxFQUNQLCtPQUErTztJQUNqUEMsUUFBUSxFQUNOO0VBQ0osQ0FBQztFQUNEQyxLQUFLLEVBQUUsSUFBSTtFQUNYQyxTQUFTLEVBQUUsSUFBSTtFQUNmQyxTQUFTLEVBQUU7QUFDYixDQUFDLEVBQ0Q7RUFDRXpDLElBQUksRUFBRSxpQkFBaUI7RUFDdkJDLElBQUksRUFBRSxpQkFBaUI7RUFDdkJDLElBQUksRUFBRSxHQUFHO0VBQ1RDLFNBQVMsRUFBRTtJQUNUQyxLQUFLLEVBQUUsR0FBRztJQUNWQyxPQUFPLEVBQUUsQ0FDUDtNQUFFQyxNQUFNLEVBQUUsNkJBQTZCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDcEQ7TUFBRUksTUFBTSxFQUFFLDhCQUE4QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3JEO01BQUVJLE1BQU0sRUFBRSx5QkFBeUI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNoRDtNQUFFSSxNQUFNLEVBQUUseUJBQXlCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDaEQ7TUFBRUksTUFBTSxFQUFFLDZCQUE2QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDO0VBRXhELENBQUM7RUFDREssU0FBUyxFQUFFLEVBQUU7RUFDYkMsS0FBSyxFQUFFLE1BQU07RUFDYkMsU0FBUyxFQUFFLFFBQVE7RUFDbkJDLFVBQVUsRUFBRSxNQUFNO0VBQ2xCQyxPQUFPLEVBQ0wsb0tBQW9LO0VBQ3RLQyxRQUFRLEVBQ04sbUlBQW1JO0VBQ3JJQyxhQUFhLEVBQUUsQ0FDYiwrQkFBK0IsRUFDL0IsNkNBQTZDLEVBQzdDLDZEQUE2RCxDQUM5RDtFQUNEQyxPQUFPLEVBQUU7SUFDUEMsSUFBSSxFQUFFLDZEQUE2RDtJQUNuRUMsT0FBTyxFQUFFO0VBQ1gsQ0FBQztFQUNEQyxXQUFXLEVBQ1QseUtBQXlLO0VBQzNLQyxNQUFNLEVBQUUsQ0FDTjtJQUFFQyxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBNkQsQ0FBQyxFQUNsRjtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBbUQsQ0FBQyxFQUN4RTtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBd0QsQ0FBQyxFQUM3RTtJQUFFRCxLQUFLLEVBQUUsSUFBSTtJQUFFQyxJQUFJLEVBQUU7RUFBb0QsQ0FBQyxDQUMzRTtFQUNEQyxZQUFZLEVBQUUsQ0FDWjtJQUNFQyxNQUFNLEVBQUUsWUFBWTtJQUNwQkMsS0FBSyxFQUFFLENBQUMscUJBQXFCLEVBQUUsdUJBQXVCLEVBQUUsc0JBQXNCO0VBQ2hGLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsYUFBYTtJQUNyQkMsS0FBSyxFQUFFLENBQUMsNkJBQTZCLEVBQUUscUJBQXFCLEVBQUUsdUJBQXVCO0VBQ3ZGLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsWUFBWTtJQUNwQkMsS0FBSyxFQUFFLENBQ0wsMEJBQTBCLEVBQzFCLG1CQUFtQixFQUNuQix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxXQUFXO0lBQ25CQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IscUJBQXFCLEVBQ3JCLDBCQUEwQjtFQUU5QixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFdBQVc7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN2QztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxDQUMzQztFQUNEQyxLQUFLLEVBQUUsQ0FDTDtJQUNFQyxFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMscUJBQXFCLEVBQUUsdUJBQXVCLEVBQUUsc0JBQXNCO0VBQ2hGLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMsNkJBQTZCLEVBQUUscUJBQXFCLEVBQUUsdUJBQXVCO0VBQ3ZGLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsMEJBQTBCLEVBQzFCLG1CQUFtQixFQUNuQix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLFdBQVc7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN2QztJQUFFRixFQUFFLEVBQUUsY0FBYztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQzFDO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGNBQWM7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxDQUMzQztFQUNEQyxTQUFTLEVBQUUsQ0FBQyxZQUFZLEVBQUUsYUFBYSxFQUFFLFlBQVksRUFBRSxhQUFhLEVBQUUsV0FBVyxDQUFDO0VBQ2xGQyxTQUFTLEVBQUUsQ0FBQyxjQUFjLEVBQUUsYUFBYSxFQUFFLGNBQWMsQ0FBQztFQUMxREMsUUFBUSxFQUFFLENBQ1IsZ0RBQWdELEVBQ2hELHNDQUFzQyxFQUN0Qyx1Q0FBdUMsRUFDdkMsc0VBQXNFLENBQ3ZFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osdVFBQXVRO0lBQ3pRQyxTQUFTLEVBQ1AseU1BQXlNO0lBQzNNQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxJQUFJO0lBQ1hDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSxnQ0FBZ0M7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUN2RDtNQUFFSSxNQUFNLEVBQUUsaUNBQWlDO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDeEQ7TUFBRUksTUFBTSxFQUFFLGdCQUFnQjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3ZDO01BQUVJLE1BQU0sRUFBRSxnQ0FBZ0M7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUUzRCxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsUUFBUTtFQUNwQkMsT0FBTyxFQUNMLDJJQUEySTtFQUM3SUMsUUFBUSxFQUNOLDBIQUEwSDtFQUM1SEMsYUFBYSxFQUFFLENBQ2Isd0JBQXdCLEVBQ3hCLDZDQUE2QyxFQUM3Qyx3Q0FBd0MsQ0FDekM7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSx3REFBd0Q7SUFDOURDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULHVLQUF1SztFQUN6S0MsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQW9ELENBQUMsRUFDekU7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXNELENBQUMsRUFDM0U7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQW1ELENBQUMsRUFDeEU7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQW9DLENBQUMsQ0FDM0Q7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLDRCQUE0QixFQUM1QiwwQkFBMEIsRUFDMUIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsYUFBYTtJQUNyQkMsS0FBSyxFQUFFLENBQ0wsd0JBQXdCLEVBQ3hCLDBCQUEwQixFQUMxQiw2QkFBNkI7RUFFakMsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxXQUFXO0lBQ25CQyxLQUFLLEVBQUUsQ0FDTCxzQkFBc0IsRUFDdEIsd0JBQXdCLEVBQ3hCLHlCQUF5QjtFQUU3QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixxQkFBcUIsRUFDckIsdUJBQXVCO0VBRTNCLENBQUMsQ0FDRjtFQUNEQyxlQUFlLEVBQUUsQ0FBQyxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sQ0FBQztFQUM1Q0MsV0FBVyxFQUFFLENBQ1g7SUFBRUgsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFdBQVc7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN2QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxZQUFZO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDekM7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLGFBQWE7SUFDakJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDRCQUE0QixFQUM1QiwwQkFBMEIsRUFDMUIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsd0JBQXdCLEVBQ3hCLDBCQUEwQixFQUMxQiw2QkFBNkI7RUFFakMsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxXQUFXO0lBQ2ZDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLHNCQUFzQixFQUN0Qix3QkFBd0IsRUFDeEIseUJBQXlCO0VBRTdCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsY0FBYztJQUNsQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsNkJBQTZCLEVBQzdCLHFCQUFxQixFQUNyQix1QkFBdUI7RUFFM0IsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxZQUFZO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDeEM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDMUM7SUFBRUYsRUFBRSxFQUFFLFlBQVk7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxDQUN6QztFQUNEQyxTQUFTLEVBQUUsQ0FBQyxhQUFhLEVBQUUsYUFBYSxFQUFFLFdBQVcsRUFBRSxjQUFjLEVBQUUsY0FBYyxDQUFDO0VBQ3RGQyxTQUFTLEVBQUUsQ0FBQyxZQUFZLEVBQUUsYUFBYSxFQUFFLGFBQWEsRUFBRSxZQUFZLENBQUM7RUFDckVDLFFBQVEsRUFBRSxDQUNSLGlEQUFpRCxFQUNqRCxvREFBb0QsRUFDcEQsZ0NBQWdDLEVBQ2hDLCtEQUErRCxDQUNoRTtFQUNEQyxLQUFLLEVBQUU7SUFDTEMsTUFBTSxFQUNKLG9PQUFvTztJQUN0T0MsU0FBUyxFQUNQLGlNQUFpTTtJQUNuTUMsUUFBUSxFQUNOO0VBQ0osQ0FBQztFQUNEQyxLQUFLLEVBQUUsSUFBSTtFQUNYQyxTQUFTLEVBQUUsSUFBSTtFQUNmQyxTQUFTLEVBQUU7QUFDYixDQUFDLEVBQ0Q7RUFDRXpDLElBQUksRUFBRSxlQUFlO0VBQ3JCQyxJQUFJLEVBQUUsZUFBZTtFQUNyQkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxJQUFJO0lBQ1hDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSx3QkFBd0I7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUMvQztNQUFFSSxNQUFNLEVBQUUsNEJBQTRCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDbkQ7TUFBRUksTUFBTSxFQUFFLHlCQUF5QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ2hEO01BQUVJLE1BQU0sRUFBRSwyQkFBMkI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUV0RCxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsTUFBTTtFQUNsQkMsT0FBTyxFQUNMLGtKQUFrSjtFQUNwSkMsUUFBUSxFQUNOLDZIQUE2SDtFQUMvSEMsYUFBYSxFQUFFLENBQ2IsOEJBQThCLEVBQzlCLDhDQUE4QyxFQUM5QyxzQ0FBc0MsQ0FDdkM7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSw0REFBNEQ7SUFDbEVDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULHdKQUF3SjtFQUMxSkMsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQTZELENBQUMsRUFDbEY7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXNFLENBQUMsRUFDM0Y7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQTRDLENBQUMsRUFDakU7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQTJDLENBQUMsQ0FDbEU7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLFdBQVc7SUFDbkJDLEtBQUssRUFBRSxDQUNMLHdCQUF3QixFQUN4Qix3QkFBd0IsRUFDeEIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsYUFBYTtJQUNyQkMsS0FBSyxFQUFFLENBQUMscUJBQXFCLEVBQUUscUJBQXFCLEVBQUUsNkJBQTZCO0VBQ3JGLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsaUJBQWlCO0lBQ3pCQyxLQUFLLEVBQUUsQ0FDTCx5QkFBeUIsRUFDekIsd0JBQXdCLEVBQ3hCLHNCQUFzQjtFQUUxQixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLFVBQVU7SUFDbEJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3Qix1QkFBdUIsRUFDdkIscUJBQXFCO0VBRXpCLENBQUMsQ0FDRjtFQUNEQyxlQUFlLEVBQUUsQ0FBQyxPQUFPLEVBQUUsTUFBTSxFQUFFLFFBQVEsQ0FBQztFQUM1Q0MsV0FBVyxFQUFFLENBQ1g7SUFBRUgsTUFBTSxFQUFFLFdBQVc7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN2QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxVQUFVO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDdEM7SUFBRUwsTUFBTSxFQUFFLGlCQUFpQjtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzdDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDM0M7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLFdBQVc7SUFDZkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsd0JBQXdCLEVBQ3hCLHdCQUF3QixFQUN4Qix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxhQUFhO0lBQ2pCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FBQyxxQkFBcUIsRUFBRSxxQkFBcUIsRUFBRSw2QkFBNkI7RUFDckYsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxpQkFBaUI7SUFDckJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLHlCQUF5QixFQUN6Qix3QkFBd0IsRUFDeEIsc0JBQXNCO0VBRTFCLENBQUMsRUFDRDtJQUFFRixFQUFFLEVBQUUsY0FBYztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQzFDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDMUM7SUFBRUYsRUFBRSxFQUFFLFVBQVU7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN0QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsQ0FDM0M7RUFDREMsU0FBUyxFQUFFLENBQUMsV0FBVyxFQUFFLGFBQWEsRUFBRSxpQkFBaUIsRUFBRSxVQUFVLEVBQUUsYUFBYSxDQUFDO0VBQ3JGQyxTQUFTLEVBQUUsQ0FBQyxjQUFjLEVBQUUsY0FBYyxFQUFFLGNBQWMsQ0FBQztFQUMzREMsUUFBUSxFQUFFLENBQ1IsaUZBQWlGLEVBQ2pGLHFEQUFxRCxFQUNyRCw2Q0FBNkMsRUFDN0Msc0VBQXNFLENBQ3ZFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osNk9BQTZPO0lBQy9PQyxTQUFTLEVBQ1AsbU9BQW1PO0lBQ3JPQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLGlCQUFpQjtFQUN2QkMsSUFBSSxFQUFFLGlCQUFpQjtFQUN2QkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxHQUFHO0lBQ1ZDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSw2QkFBNkI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNwRDtNQUFFSSxNQUFNLEVBQUUsMkJBQTJCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDbEQ7TUFBRUksTUFBTSxFQUFFLDhCQUE4QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3JEO01BQUVJLE1BQU0sRUFBRSwwQkFBMEI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNqRDtNQUFFSSxNQUFNLEVBQUUsa0JBQWtCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUM7RUFFN0MsQ0FBQztFQUNESyxTQUFTLEVBQUUsRUFBRTtFQUNiQyxLQUFLLEVBQUUsTUFBTTtFQUNiQyxTQUFTLEVBQUUsUUFBUTtFQUNuQkMsVUFBVSxFQUFFLFFBQVE7RUFDcEJDLE9BQU8sRUFDTCwrSUFBK0k7RUFDakpDLFFBQVEsRUFDTixzSUFBc0k7RUFDeElDLGFBQWEsRUFBRSxDQUNiLGlDQUFpQyxFQUNqQyxpREFBaUQsRUFDakQsK0NBQStDLENBQ2hEO0VBQ0RDLE9BQU8sRUFBRTtJQUNQQyxJQUFJLEVBQUUseURBQXlEO0lBQy9EQyxPQUFPLEVBQUU7RUFDWCxDQUFDO0VBQ0RDLFdBQVcsRUFDVCw2SUFBNkk7RUFDL0lDLE1BQU0sRUFBRSxDQUNOO0lBQUVDLEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFpRSxDQUFDLEVBQ3RGO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFxRCxDQUFDLEVBQzFFO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFpRCxDQUFDLEVBQ3RFO0lBQUVELEtBQUssRUFBRSxJQUFJO0lBQUVDLElBQUksRUFBRTtFQUFtQyxDQUFDLENBQzFEO0VBQ0RDLFlBQVksRUFBRSxDQUNaO0lBQ0VDLE1BQU0sRUFBRSxjQUFjO0lBQ3RCQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0Isd0JBQXdCLEVBQ3hCLHFCQUFxQjtFQUV6QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGVBQWU7SUFDdkJDLEtBQUssRUFBRSxDQUNMLDJCQUEyQixFQUMzQiwwQkFBMEIsRUFDMUIsNkJBQTZCO0VBRWpDLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsY0FBYztJQUN0QkMsS0FBSyxFQUFFLENBQ0wsNkJBQTZCLEVBQzdCLHFCQUFxQixFQUNyQiwyQkFBMkI7RUFFL0IsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxjQUFjO0lBQ3RCQyxLQUFLLEVBQUUsQ0FBQyxzQkFBc0IsRUFBRSw2QkFBNkIsRUFBRSxzQkFBc0I7RUFDdkYsQ0FBQyxDQUNGO0VBQ0RDLGVBQWUsRUFBRSxDQUFDLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxDQUFDO0VBQzVDQyxXQUFXLEVBQUUsQ0FDWDtJQUFFSCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxlQUFlO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDM0M7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDM0M7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLGNBQWM7SUFDbEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3Qix3QkFBd0IsRUFDeEIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsZUFBZTtJQUNuQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsMkJBQTJCLEVBQzNCLDBCQUEwQixFQUMxQiw2QkFBNkI7RUFFakMsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxjQUFjO0lBQ2xCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IscUJBQXFCLEVBQ3JCLDJCQUEyQjtFQUUvQixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLFlBQVk7SUFDaEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixxQkFBcUIsRUFDckIsdUJBQXVCO0VBRTNCLENBQUMsRUFDRDtJQUFFRixFQUFFLEVBQUUsY0FBYztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQzFDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDMUM7SUFBRUYsRUFBRSxFQUFFLGNBQWM7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUMxQztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLENBQzFDO0VBQ0RDLFNBQVMsRUFBRSxDQUFDLGNBQWMsRUFBRSxlQUFlLEVBQUUsY0FBYyxFQUFFLFlBQVksRUFBRSxjQUFjLENBQUM7RUFDMUZDLFNBQVMsRUFBRSxDQUFDLGNBQWMsRUFBRSxjQUFjLEVBQUUsYUFBYSxDQUFDO0VBQzFEQyxRQUFRLEVBQUUsQ0FDUiw0REFBNEQsRUFDNUQsc0NBQXNDLEVBQ3RDLHlDQUF5QyxFQUN6QywrREFBK0QsQ0FDaEU7RUFDREMsS0FBSyxFQUFFO0lBQ0xDLE1BQU0sRUFDSix1TUFBdU07SUFDek1DLFNBQVMsRUFDUCxtTkFBbU47SUFDck5DLFFBQVEsRUFDTjtFQUNKLENBQUM7RUFDREMsS0FBSyxFQUFFLElBQUk7RUFDWEMsU0FBUyxFQUFFLElBQUk7RUFDZkMsU0FBUyxFQUFFO0FBQ2IsQ0FBQyxFQUNEO0VBQ0V6QyxJQUFJLEVBQUUsYUFBYTtFQUNuQkMsSUFBSSxFQUFFLGFBQWE7RUFDbkJDLElBQUksRUFBRSxHQUFHO0VBQ1RDLFNBQVMsRUFBRTtJQUNUQyxLQUFLLEVBQUUsR0FBRztJQUNWQyxPQUFPLEVBQUUsQ0FDUDtNQUFFQyxNQUFNLEVBQUUsK0JBQStCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDdEQ7TUFBRUksTUFBTSxFQUFFLDhCQUE4QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3JEO01BQUVJLE1BQU0sRUFBRSx5QkFBeUI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNoRDtNQUFFSSxNQUFNLEVBQUUsNkJBQTZCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDcEQ7TUFBRUksTUFBTSxFQUFFLGtCQUFrQjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDO0VBRTdDLENBQUM7RUFDREssU0FBUyxFQUFFLEVBQUU7RUFDYkMsS0FBSyxFQUFFLE1BQU07RUFDYkMsU0FBUyxFQUFFLFFBQVE7RUFDbkJDLFVBQVUsRUFBRSxRQUFRO0VBQ3BCQyxPQUFPLEVBQ0wsNkhBQTZIO0VBQy9IQyxRQUFRLEVBQ04sdUdBQXVHO0VBQ3pHQyxhQUFhLEVBQUUsQ0FDYixvQ0FBb0MsRUFDcEMsNEJBQTRCLEVBQzVCLGtEQUFrRCxDQUNuRDtFQUNEQyxPQUFPLEVBQUU7SUFDUEMsSUFBSSxFQUFFLHlEQUF5RDtJQUMvREMsT0FBTyxFQUFFO0VBQ1gsQ0FBQztFQUNEQyxXQUFXLEVBQ1QsMktBQTJLO0VBQzdLQyxNQUFNLEVBQUUsQ0FDTjtJQUFFQyxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBd0QsQ0FBQyxFQUM3RTtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBZ0UsQ0FBQyxFQUNyRjtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBcUQsQ0FBQyxFQUMxRTtJQUFFRCxLQUFLLEVBQUUsSUFBSTtJQUFFQyxJQUFJLEVBQUU7RUFBa0MsQ0FBQyxDQUN6RDtFQUNEQyxZQUFZLEVBQUUsQ0FDWjtJQUNFQyxNQUFNLEVBQUUsY0FBYztJQUN0QkMsS0FBSyxFQUFFLENBQ0wsMEJBQTBCLEVBQzFCLHdCQUF3QixFQUN4QixzQkFBc0I7RUFFMUIsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxlQUFlO0lBQ3ZCQyxLQUFLLEVBQUUsQ0FDTCxzQkFBc0IsRUFDdEIsNkJBQTZCLEVBQzdCLHFCQUFxQjtFQUV6QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLHdCQUF3QixFQUN4QiwwQkFBMEIsRUFDMUIsNkJBQTZCO0VBRWpDLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsV0FBVztJQUNuQkMsS0FBSyxFQUFFLENBQ0wsc0JBQXNCLEVBQ3RCLHlCQUF5QixFQUN6Qix3QkFBd0I7RUFFNUIsQ0FBQyxDQUNGO0VBQ0RDLGVBQWUsRUFBRSxDQUFDLE9BQU8sRUFBRSxRQUFRLEVBQUUsTUFBTSxDQUFDO0VBQzVDQyxXQUFXLEVBQUUsQ0FDWDtJQUFFSCxNQUFNLEVBQUUsZUFBZTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzNDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLFdBQVc7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN2QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxZQUFZO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDekM7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLGNBQWM7SUFDbEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDBCQUEwQixFQUMxQix3QkFBd0IsRUFDeEIsc0JBQXNCO0VBRTFCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsZUFBZTtJQUNuQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsc0JBQXNCLEVBQ3RCLDZCQUE2QixFQUM3QixxQkFBcUI7RUFFekIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxhQUFhO0lBQ2pCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCx3QkFBd0IsRUFDeEIsMEJBQTBCLEVBQzFCLDZCQUE2QjtFQUVqQyxDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLFdBQVc7SUFDZkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsc0JBQXNCLEVBQ3RCLHlCQUF5QixFQUN6Qix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsWUFBWTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3hDO0lBQUVGLEVBQUUsRUFBRSxZQUFZO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsQ0FDekM7RUFDREMsU0FBUyxFQUFFLENBQUMsY0FBYyxFQUFFLGVBQWUsRUFBRSxhQUFhLEVBQUUsV0FBVyxFQUFFLGFBQWEsQ0FBQztFQUN2RkMsU0FBUyxFQUFFLENBQUMsYUFBYSxFQUFFLFlBQVksRUFBRSxZQUFZLENBQUM7RUFDdERDLFFBQVEsRUFBRSxDQUNSLDhEQUE4RCxFQUM5RCw0Q0FBNEMsRUFDNUMsZ0NBQWdDLEVBQ2hDLDZDQUE2QyxDQUM5QztFQUNEQyxLQUFLLEVBQUU7SUFDTEMsTUFBTSxFQUNKLCtQQUErUDtJQUNqUUMsU0FBUyxFQUNQLDROQUE0TjtJQUM5TkMsUUFBUSxFQUNOO0VBQ0osQ0FBQztFQUNEQyxLQUFLLEVBQUUsSUFBSTtFQUNYQyxTQUFTLEVBQUUsSUFBSTtFQUNmQyxTQUFTLEVBQUU7QUFDYixDQUFDLEVBQ0Q7RUFDRXpDLElBQUksRUFBRSxpQkFBaUI7RUFDdkJDLElBQUksRUFBRSxpQkFBaUI7RUFDdkJDLElBQUksRUFBRSxHQUFHO0VBQ1RDLFNBQVMsRUFBRTtJQUNUQyxLQUFLLEVBQUUsSUFBSTtJQUNYQyxPQUFPLEVBQUUsQ0FDUDtNQUFFQyxNQUFNLEVBQUUsOEJBQThCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDckQ7TUFBRUksTUFBTSxFQUFFLHVCQUF1QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQzlDO01BQUVJLE1BQU0sRUFBRSxvQkFBb0I7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUMzQztNQUFFSSxNQUFNLEVBQUUsdUJBQXVCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUM7RUFFbEQsQ0FBQztFQUNESyxTQUFTLEVBQUUsRUFBRTtFQUNiQyxLQUFLLEVBQUUsTUFBTTtFQUNiQyxTQUFTLEVBQUUsUUFBUTtFQUNuQkMsVUFBVSxFQUFFLE1BQU07RUFDbEJDLE9BQU8sRUFDTCxxSkFBcUo7RUFDdkpDLFFBQVEsRUFDTixtSEFBbUg7RUFDckhDLGFBQWEsRUFBRSxDQUNiLHlDQUF5QyxFQUN6QyxtREFBbUQsRUFDbkQsbURBQW1ELENBQ3BEO0VBQ0RDLE9BQU8sRUFBRTtJQUNQQyxJQUFJLEVBQUUsd0RBQXdEO0lBQzlEQyxPQUFPLEVBQUU7RUFDWCxDQUFDO0VBQ0RDLFdBQVcsRUFDVCx3SkFBd0o7RUFDMUpDLE1BQU0sRUFBRSxDQUNOO0lBQUVDLEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUE4RSxDQUFDLEVBQ25HO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUFpRixDQUFDLEVBQ3RHO0lBQUVELEtBQUssRUFBRSxHQUFHO0lBQUVDLElBQUksRUFBRTtFQUEyRCxDQUFDLEVBQ2hGO0lBQUVELEtBQUssRUFBRSxJQUFJO0lBQUVDLElBQUksRUFBRTtFQUE2RCxDQUFDLENBQ3BGO0VBQ0RDLFlBQVksRUFBRSxDQUNaO0lBQ0VDLE1BQU0sRUFBRSxZQUFZO0lBQ3BCQyxLQUFLLEVBQUUsQ0FDTCx1QkFBdUIsRUFDdkIsd0JBQXdCLEVBQ3hCLHNCQUFzQjtFQUUxQixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUNMLHVCQUF1QixFQUN2Qix3QkFBd0IsRUFDeEIsc0JBQXNCO0VBRTFCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsZ0JBQWdCO0lBQ3hCQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IsdUJBQXVCLEVBQ3ZCLHFCQUFxQjtFQUV6QixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsTUFBTSxFQUFFLE9BQU8sRUFBRSxRQUFRLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsV0FBVztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3ZDO0lBQUVMLE1BQU0sRUFBRSxnQkFBZ0I7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUM1QztJQUFFTCxNQUFNLEVBQUUsb0JBQW9CO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDaEQ7SUFBRUwsTUFBTSxFQUFFLFVBQVU7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN0QztJQUFFTCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxDQUN6QztFQUNEQyxLQUFLLEVBQUUsQ0FDTDtJQUNFQyxFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsdUJBQXVCLEVBQ3ZCLHdCQUF3QixFQUN4QixzQkFBc0I7RUFFMUIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxjQUFjO0lBQ2xCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCx1QkFBdUIsRUFDdkIsd0JBQXdCLEVBQ3hCLHNCQUFzQjtFQUUxQixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLGdCQUFnQjtJQUNwQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsNkJBQTZCLEVBQzdCLHVCQUF1QixFQUN2QixxQkFBcUI7RUFFekIsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsV0FBVztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3ZDO0lBQUVGLEVBQUUsRUFBRSxvQkFBb0I7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUNoRDtJQUFFRixFQUFFLEVBQUUsVUFBVTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3RDO0lBQUVGLEVBQUUsRUFBRSxZQUFZO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsQ0FDekM7RUFDREMsU0FBUyxFQUFFLENBQUMsWUFBWSxFQUFFLGNBQWMsRUFBRSxnQkFBZ0IsRUFBRSxhQUFhLEVBQUUsYUFBYSxDQUFDO0VBQ3pGQyxTQUFTLEVBQUUsQ0FBQyxXQUFXLEVBQUUsb0JBQW9CLEVBQUUsWUFBWSxFQUFFLFVBQVUsQ0FBQztFQUN4RUMsUUFBUSxFQUFFLENBQ1IscUNBQXFDLEVBQ3JDLGlEQUFpRCxFQUNqRCxpREFBaUQsRUFDakQseUNBQXlDLENBQzFDO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osME1BQTBNO0lBQzVNQyxTQUFTLEVBQ1Asd09BQXdPO0lBQzFPQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLG9CQUFvQjtFQUMxQkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxJQUFJO0lBQ1hDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSxtQkFBbUI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUMxQztNQUFFSSxNQUFNLEVBQUUsK0JBQStCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDdEQ7TUFBRUksTUFBTSxFQUFFLDRCQUE0QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDO0VBRXZELENBQUM7RUFDREssU0FBUyxFQUFFLEVBQUU7RUFDYkMsS0FBSyxFQUFFLE1BQU07RUFDYkMsU0FBUyxFQUFFLFFBQVE7RUFDbkJDLFVBQVUsRUFBRSxRQUFRO0VBQ3BCQyxPQUFPLEVBQ0wseUpBQXlKO0VBQzNKQyxRQUFRLEVBQ04sa0dBQWtHO0VBQ3BHQyxhQUFhLEVBQUUsQ0FDYixzQ0FBc0MsRUFDdEMscUNBQXFDLEVBQ3JDLHdDQUF3QyxDQUN6QztFQUNEQyxPQUFPLEVBQUU7SUFDUEMsSUFBSSxFQUFFLHNFQUFzRTtJQUM1RUMsT0FBTyxFQUFFO0VBQ1gsQ0FBQztFQUNEQyxXQUFXLEVBQ1QsNklBQTZJO0VBQy9JQyxNQUFNLEVBQUUsQ0FDTjtJQUFFQyxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBNEQsQ0FBQyxFQUNqRjtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBdUQsQ0FBQyxFQUM1RTtJQUFFRCxLQUFLLEVBQUUsR0FBRztJQUFFQyxJQUFJLEVBQUU7RUFBcUQsQ0FBQyxFQUMxRTtJQUFFRCxLQUFLLEVBQUUsSUFBSTtJQUFFQyxJQUFJLEVBQUU7RUFBbUQsQ0FBQyxDQUMxRTtFQUNEQyxZQUFZLEVBQUUsQ0FDWjtJQUNFQyxNQUFNLEVBQUUsZ0JBQWdCO0lBQ3hCQyxLQUFLLEVBQUUsQ0FDTCxzQkFBc0IsRUFDdEIseUJBQXlCLEVBQ3pCLDBCQUEwQjtFQUU5QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLFlBQVk7SUFDcEJDLEtBQUssRUFBRSxDQUNMLHVCQUF1QixFQUN2QixzQkFBc0IsRUFDdEIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsY0FBYztJQUN0QkMsS0FBSyxFQUFFLENBQ0wsNkJBQTZCLEVBQzdCLHFCQUFxQixFQUNyQixxQkFBcUI7RUFFekIsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxXQUFXO0lBQ25CQyxLQUFLLEVBQUUsQ0FDTCxzQkFBc0IsRUFDdEIseUJBQXlCLEVBQ3pCLHdCQUF3QjtFQUU1QixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsT0FBTyxFQUFFLFFBQVEsRUFBRSxNQUFNLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGdCQUFnQjtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzVDO0lBQUVMLE1BQU0sRUFBRSxZQUFZO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDeEM7SUFBRUwsTUFBTSxFQUFFLFdBQVc7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN2QztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLENBQzNDO0VBQ0RDLEtBQUssRUFBRSxDQUNMO0lBQ0VDLEVBQUUsRUFBRSxnQkFBZ0I7SUFDcEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLHNCQUFzQixFQUN0Qix5QkFBeUIsRUFDekIsMEJBQTBCO0VBRTlCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsdUJBQXVCLEVBQ3ZCLHNCQUFzQixFQUN0QixxQkFBcUI7RUFFekIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxjQUFjO0lBQ2xCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IscUJBQXFCLEVBQ3JCLHFCQUFxQjtFQUV6QixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLFdBQVc7SUFDZkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsc0JBQXNCLEVBQ3RCLHlCQUF5QixFQUN6Qix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsY0FBYztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQzFDO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsQ0FDM0M7RUFDREMsU0FBUyxFQUFFLENBQUMsZ0JBQWdCLEVBQUUsWUFBWSxFQUFFLFdBQVcsRUFBRSxjQUFjLEVBQUUsYUFBYSxDQUFDO0VBQ3ZGQyxTQUFTLEVBQUUsQ0FBQyxhQUFhLEVBQUUsY0FBYyxFQUFFLGNBQWMsQ0FBQztFQUMxREMsUUFBUSxFQUFFLENBQ1IsMkRBQTJELEVBQzNELGtDQUFrQyxFQUNsQyxnQ0FBZ0MsRUFDaEMsK0RBQStELENBQ2hFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0oseVFBQXlRO0lBQzNRQyxTQUFTLEVBQ1AsZ05BQWdOO0lBQ2xOQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLGtCQUFrQjtFQUN4QkMsSUFBSSxFQUFFLGtCQUFrQjtFQUN4QkMsSUFBSSxFQUFFLEdBQUc7RUFDVEMsU0FBUyxFQUFFO0lBQ1RDLEtBQUssRUFBRSxJQUFJO0lBQ1hDLE9BQU8sRUFBRSxDQUNQO01BQUVDLE1BQU0sRUFBRSw0QkFBNEI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQyxFQUNuRDtNQUFFSSxNQUFNLEVBQUUsMkJBQTJCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDbEQ7TUFBRUksTUFBTSxFQUFFLDhCQUE4QjtNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3JEO01BQUVJLE1BQU0sRUFBRSxnQkFBZ0I7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUUzQyxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsTUFBTTtFQUNsQkMsT0FBTyxFQUNMLDRJQUE0STtFQUM5SUMsUUFBUSxFQUNOLGtJQUFrSTtFQUNwSUMsYUFBYSxFQUFFLENBQ2IsaUNBQWlDLEVBQ2pDLHFDQUFxQyxFQUNyQywrQ0FBK0MsQ0FDaEQ7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSx5REFBeUQ7SUFDL0RDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULG1MQUFtTDtFQUNyTEMsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXlELENBQUMsRUFDOUU7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXdELENBQUMsRUFDN0U7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQW9ELENBQUMsRUFDekU7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQWtELENBQUMsQ0FDekU7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUFDLHFCQUFxQixFQUFFLHVCQUF1QixFQUFFLHNCQUFzQjtFQUNoRixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixxQkFBcUIsRUFDckIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsYUFBYTtJQUNyQkMsS0FBSyxFQUFFLENBQ0wsNEJBQTRCLEVBQzVCLDBCQUEwQixFQUMxQix5QkFBeUI7RUFFN0IsQ0FBQyxDQUNGO0VBQ0RDLGVBQWUsRUFBRSxDQUFDLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxDQUFDO0VBQzVDQyxXQUFXLEVBQUUsQ0FDWDtJQUFFSCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDMUM7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLGNBQWM7SUFDbEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUFDLHFCQUFxQixFQUFFLHVCQUF1QixFQUFFLHNCQUFzQjtFQUNoRixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLGFBQWE7SUFDakJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3QixxQkFBcUIsRUFDckIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsNEJBQTRCLEVBQzVCLDBCQUEwQixFQUMxQix5QkFBeUI7RUFFN0IsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxjQUFjO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDMUM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxZQUFZO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDeEM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxDQUMxQztFQUNEQyxTQUFTLEVBQUUsQ0FBQyxjQUFjLEVBQUUsYUFBYSxFQUFFLGFBQWEsRUFBRSxjQUFjLEVBQUUsYUFBYSxDQUFDO0VBQ3hGQyxTQUFTLEVBQUUsQ0FBQyxhQUFhLEVBQUUsWUFBWSxFQUFFLGFBQWEsQ0FBQztFQUN2REMsUUFBUSxFQUFFLENBQ1Isa0RBQWtELEVBQ2xELHNDQUFzQyxFQUN0QywwQ0FBMEMsRUFDMUMsK0RBQStELENBQ2hFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osK0tBQStLO0lBQ2pMQyxTQUFTLEVBQ1AsdU1BQXVNO0lBQ3pNQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLGVBQWU7RUFDckJDLElBQUksRUFBRSxnQkFBZ0I7RUFDdEJDLElBQUksRUFBRSxHQUFHO0VBQ1RDLFNBQVMsRUFBRTtJQUNUQyxLQUFLLEVBQUUsQ0FBQztJQUNSQyxPQUFPLEVBQUUsQ0FDUDtNQUFFQyxNQUFNLEVBQUUsOEJBQThCO01BQUVKLElBQUksRUFBRTtJQUFJLENBQUMsRUFDckQ7TUFBRUksTUFBTSxFQUFFLGdDQUFnQztNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQ3ZEO01BQUVJLE1BQU0sRUFBRSw0QkFBNEI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUV2RCxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsUUFBUTtFQUNwQkMsT0FBTyxFQUNMLG9LQUFvSztFQUN0S0MsUUFBUSxFQUNOLG9JQUFvSTtFQUN0SUMsYUFBYSxFQUFFLENBQ2IsZ0NBQWdDLEVBQ2hDLHVDQUF1QyxFQUN2Qyw2Q0FBNkMsQ0FDOUM7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSw4REFBOEQ7SUFDcEVDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULCtJQUErSTtFQUNqSkMsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQThELENBQUMsRUFDbkY7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXlDLENBQUMsRUFDOUQ7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQThELENBQUMsRUFDbkY7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQXlDLENBQUMsQ0FDaEU7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLGlCQUFpQjtJQUN6QkMsS0FBSyxFQUFFLENBQ0wsc0JBQXNCLEVBQ3RCLHlCQUF5QixFQUN6Qix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxhQUFhO0lBQ3JCQyxLQUFLLEVBQUUsQ0FDTCwwQkFBMEIsRUFDMUIsd0JBQXdCLEVBQ3hCLHdCQUF3QjtFQUU1QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3Qix1QkFBdUIsRUFDdkIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsZUFBZTtJQUN2QkMsS0FBSyxFQUFFLENBQ0wsMEJBQTBCLEVBQzFCLDZCQUE2QixFQUM3Qix3QkFBd0I7RUFFNUIsQ0FBQyxDQUNGO0VBQ0RDLGVBQWUsRUFBRSxDQUFDLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxDQUFDO0VBQzVDQyxXQUFXLEVBQUUsQ0FDWDtJQUFFSCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzFDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsaUJBQWlCO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDN0M7SUFBRUwsTUFBTSxFQUFFLGVBQWU7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMzQztJQUFFTCxNQUFNLEVBQUUsaUJBQWlCO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDN0M7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsY0FBYztJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLENBQzNDO0VBQ0RDLEtBQUssRUFBRSxDQUNMO0lBQ0VDLEVBQUUsRUFBRSxpQkFBaUI7SUFDckJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLHNCQUFzQixFQUN0Qix5QkFBeUIsRUFDekIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsMEJBQTBCLEVBQzFCLHdCQUF3QixFQUN4Qix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxjQUFjO0lBQ2xCQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FDTCw2QkFBNkIsRUFDN0IsdUJBQXVCLEVBQ3ZCLHFCQUFxQjtFQUV6QixDQUFDLEVBQ0Q7SUFBRUYsRUFBRSxFQUFFLGNBQWM7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUMxQztJQUFFRixFQUFFLEVBQUUsaUJBQWlCO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDN0M7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsWUFBWTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3hDO0lBQUVGLEVBQUUsRUFBRSxlQUFlO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsQ0FDNUM7RUFDREMsU0FBUyxFQUFFLENBQUMsaUJBQWlCLEVBQUUsYUFBYSxFQUFFLGNBQWMsRUFBRSxjQUFjLEVBQUUsZUFBZSxDQUFDO0VBQzlGQyxTQUFTLEVBQUUsQ0FBQyxpQkFBaUIsRUFBRSxhQUFhLEVBQUUsWUFBWSxDQUFDO0VBQzNEQyxRQUFRLEVBQUUsQ0FDUiw2REFBNkQsRUFDN0QscURBQXFELEVBQ3JELHVDQUF1QyxFQUN2QyxzRUFBc0UsQ0FDdkU7RUFDREMsS0FBSyxFQUFFO0lBQ0xDLE1BQU0sRUFDSixxT0FBcU87SUFDdk9DLFNBQVMsRUFDUCxpTkFBaU47SUFDbk5DLFFBQVEsRUFDTjtFQUNKLENBQUM7RUFDREMsS0FBSyxFQUFFLElBQUk7RUFDWEMsU0FBUyxFQUFFLElBQUk7RUFDZkMsU0FBUyxFQUFFO0FBQ2IsQ0FBQyxFQUNEO0VBQ0V6QyxJQUFJLEVBQUUsa0JBQWtCO0VBQ3hCQyxJQUFJLEVBQUUsaUJBQWlCO0VBQ3ZCQyxJQUFJLEVBQUUsR0FBRztFQUNUQyxTQUFTLEVBQUU7SUFDVEMsS0FBSyxFQUFFLENBQUM7SUFDUkMsT0FBTyxFQUFFLENBQ1A7TUFBRUMsTUFBTSxFQUFFLHNDQUFzQztNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDLEVBQzdEO01BQUVJLE1BQU0sRUFBRSw4QkFBOEI7TUFBRUosSUFBSSxFQUFFO0lBQUksQ0FBQztFQUV6RCxDQUFDO0VBQ0RLLFNBQVMsRUFBRSxFQUFFO0VBQ2JDLEtBQUssRUFBRSxNQUFNO0VBQ2JDLFNBQVMsRUFBRSxRQUFRO0VBQ25CQyxVQUFVLEVBQUUsUUFBUTtFQUNwQkMsT0FBTyxFQUNMLG1MQUFtTDtFQUNyTEMsUUFBUSxFQUNOLHNHQUFzRztFQUN4R0MsYUFBYSxFQUFFLENBQ2IsMkJBQTJCLEVBQzNCLHVFQUF1RSxFQUN2RSx3Q0FBd0MsQ0FDekM7RUFDREMsT0FBTyxFQUFFO0lBQ1BDLElBQUksRUFBRSx3REFBd0Q7SUFDOURDLE9BQU8sRUFBRTtFQUNYLENBQUM7RUFDREMsV0FBVyxFQUNULHFNQUFxTTtFQUN2TUMsTUFBTSxFQUFFLENBQ047SUFBRUMsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQTJELENBQUMsRUFDaEY7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQXNELENBQUMsRUFDM0U7SUFBRUQsS0FBSyxFQUFFLEdBQUc7SUFBRUMsSUFBSSxFQUFFO0VBQTZELENBQUMsRUFDbEY7SUFBRUQsS0FBSyxFQUFFLElBQUk7SUFBRUMsSUFBSSxFQUFFO0VBQTRDLENBQUMsQ0FDbkU7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLGFBQWE7SUFDckJDLEtBQUssRUFBRSxDQUNMLDRCQUE0QixFQUM1QiwwQkFBMEIsRUFDMUIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsbUJBQW1CO0lBQzNCQyxLQUFLLEVBQUUsQ0FDTCx3QkFBd0IsRUFDeEIsNEJBQTRCLEVBQzVCLHdCQUF3QjtFQUU1QixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUNMLDZCQUE2QixFQUM3Qix1QkFBdUIsRUFDdkIscUJBQXFCO0VBRXpCLENBQUMsRUFDRDtJQUNFRCxNQUFNLEVBQUUsZUFBZTtJQUN2QkMsS0FBSyxFQUFFLENBQUMsbUJBQW1CLEVBQUUsMEJBQTBCLEVBQUUsMEJBQTBCO0VBQ3JGLENBQUMsQ0FDRjtFQUNEQyxlQUFlLEVBQUUsQ0FBQyxPQUFPLEVBQUUsUUFBUSxFQUFFLE1BQU0sQ0FBQztFQUM1Q0MsV0FBVyxFQUFFLENBQ1g7SUFBRUgsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN4QztJQUFFTCxNQUFNLEVBQUUsbUJBQW1CO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDL0M7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsZUFBZTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzNDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLFlBQVk7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxDQUN6QztFQUNEQyxLQUFLLEVBQUUsQ0FDTDtJQUNFQyxFQUFFLEVBQUUsYUFBYTtJQUNqQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsNEJBQTRCLEVBQzVCLDBCQUEwQixFQUMxQix3QkFBd0I7RUFFNUIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxtQkFBbUI7SUFDdkJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUNMLHdCQUF3QixFQUN4Qiw0QkFBNEIsRUFDNUIsd0JBQXdCO0VBRTVCLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsY0FBYztJQUNsQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQ0wsNkJBQTZCLEVBQzdCLHVCQUF1QixFQUN2QixxQkFBcUI7RUFFekIsQ0FBQyxFQUNEO0lBQ0VGLEVBQUUsRUFBRSxlQUFlO0lBQ25CQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FBQyxtQkFBbUIsRUFBRSwwQkFBMEIsRUFBRSwwQkFBMEI7RUFDckYsQ0FBQyxFQUNEO0lBQUVGLEVBQUUsRUFBRSxZQUFZO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDeEM7SUFBRUYsRUFBRSxFQUFFLFlBQVk7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN4QztJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxDQUMxQztFQUNEQyxTQUFTLEVBQUUsQ0FBQyxhQUFhLEVBQUUsbUJBQW1CLEVBQUUsY0FBYyxFQUFFLGVBQWUsRUFBRSxZQUFZLENBQUM7RUFDOUZDLFNBQVMsRUFBRSxDQUFDLFlBQVksRUFBRSxhQUFhLEVBQUUsYUFBYSxFQUFFLGFBQWEsQ0FBQztFQUN0RUMsUUFBUSxFQUFFLENBQ1IsK0RBQStELEVBQy9ELDZDQUE2QyxFQUM3QyxnQ0FBZ0MsRUFDaEMsK0RBQStELENBQ2hFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osMlBBQTJQO0lBQzdQQyxTQUFTLEVBQ1AseU9BQXlPO0lBQzNPQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsRUFDRDtFQUNFekMsSUFBSSxFQUFFLGNBQWM7RUFDcEJDLElBQUksRUFBRSxVQUFVO0VBQ2hCQyxJQUFJLEVBQUUsR0FBRztFQUNUQyxTQUFTLEVBQUU7SUFDVEMsS0FBSyxFQUFFLENBQUM7SUFDUkMsT0FBTyxFQUFFLENBQ1A7TUFBRUMsTUFBTSxFQUFFLG1DQUFtQztNQUFFSixJQUFJLEVBQUU7SUFBSSxDQUFDO0VBRTlELENBQUM7RUFDREssU0FBUyxFQUFFLEVBQUU7RUFDYkMsS0FBSyxFQUFFLE1BQU07RUFDYkMsU0FBUyxFQUFFLFFBQVE7RUFDbkJDLFVBQVUsRUFBRSxNQUFNO0VBQ2xCQyxPQUFPLEVBQ0wsNktBQTZLO0VBQy9LQyxRQUFRLEVBQ04sZ0xBQWdMO0VBQ2xMQyxhQUFhLEVBQUUsQ0FDYixpRUFBaUUsRUFDakUseUZBQXlGLEVBQ3pGLDRGQUE0RixDQUM3RjtFQUNEQyxPQUFPLEVBQUU7SUFDUEMsSUFBSSxFQUFFLG9FQUFvRTtJQUMxRUMsT0FBTyxFQUFFO0VBQ1gsQ0FBQztFQUNEQyxXQUFXLEVBQ1QsK09BQStPO0VBQ2pQQyxNQUFNLEVBQUUsQ0FDTjtJQUNFQyxLQUFLLEVBQUUsR0FBRztJQUNWQyxJQUFJLEVBQUU7RUFDUixDQUFDLEVBQ0Q7SUFDRUQsS0FBSyxFQUFFLEdBQUc7SUFDVkMsSUFBSSxFQUFFO0VBQ1IsQ0FBQyxFQUNEO0lBQ0VELEtBQUssRUFBRSxHQUFHO0lBQ1ZDLElBQUksRUFBRTtFQUNSLENBQUMsRUFDRDtJQUNFRCxLQUFLLEVBQUUsSUFBSTtJQUNYQyxJQUFJLEVBQUU7RUFDUixDQUFDLENBQ0Y7RUFDREMsWUFBWSxFQUFFLENBQ1o7SUFDRUMsTUFBTSxFQUFFLFlBQVk7SUFDcEJDLEtBQUssRUFBRSxDQUFDLHVCQUF1QixFQUFFLG1CQUFtQixFQUFFLDBCQUEwQjtFQUNsRixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLFdBQVc7SUFDbkJDLEtBQUssRUFBRSxDQUFDLHlCQUF5QixFQUFFLGNBQWMsRUFBRSx3QkFBd0I7RUFDN0UsQ0FBQyxFQUNEO0lBQ0VELE1BQU0sRUFBRSxnQkFBZ0I7SUFDeEJDLEtBQUssRUFBRSxDQUFDLDZCQUE2QixFQUFFLHVCQUF1QixFQUFFLDJCQUEyQjtFQUM3RixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLGNBQWM7SUFDdEJDLEtBQUssRUFBRSxDQUFDLHdCQUF3QixFQUFFLHVCQUF1QixFQUFFLHNCQUFzQjtFQUNuRixDQUFDLEVBQ0Q7SUFDRUQsTUFBTSxFQUFFLFlBQVk7SUFDcEJDLEtBQUssRUFBRSxDQUFDLDZCQUE2QixFQUFFLHFCQUFxQixFQUFFLGtCQUFrQjtFQUNsRixDQUFDLENBQ0Y7RUFDREMsZUFBZSxFQUFFLENBQUMsT0FBTyxFQUFFLE1BQU0sRUFBRSxRQUFRLENBQUM7RUFDNUNDLFdBQVcsRUFBRSxDQUNYO0lBQUVILE1BQU0sRUFBRSxZQUFZO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDeEM7SUFBRUwsTUFBTSxFQUFFLGdCQUFnQjtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQzVDO0lBQUVMLE1BQU0sRUFBRSxhQUFhO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDekM7SUFBRUwsTUFBTSxFQUFFLGFBQWE7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUN6QztJQUFFTCxNQUFNLEVBQUUsYUFBYTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3pDO0lBQUVMLE1BQU0sRUFBRSxjQUFjO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsRUFDMUM7SUFBRUwsTUFBTSxFQUFFLGNBQWM7SUFBRUksR0FBRyxFQUFFLENBQUM7SUFBRUMsR0FBRyxFQUFFO0VBQUUsQ0FBQyxFQUMxQztJQUFFTCxNQUFNLEVBQUUsWUFBWTtJQUFFSSxHQUFHLEVBQUUsQ0FBQztJQUFFQyxHQUFHLEVBQUU7RUFBRSxDQUFDLEVBQ3hDO0lBQUVMLE1BQU0sRUFBRSxXQUFXO0lBQUVJLEdBQUcsRUFBRSxDQUFDO0lBQUVDLEdBQUcsRUFBRTtFQUFFLENBQUMsQ0FDeEM7RUFDREMsS0FBSyxFQUFFLENBQ0w7SUFDRUMsRUFBRSxFQUFFLFlBQVk7SUFDaEJDLElBQUksRUFBRSxDQUFDO0lBQ1BDLEtBQUssRUFBRSxDQUFDLHVCQUF1QixFQUFFLG1CQUFtQixFQUFFLDBCQUEwQjtFQUNsRixDQUFDLEVBQ0Q7SUFDRUYsRUFBRSxFQUFFLGdCQUFnQjtJQUNwQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMsNkJBQTZCLEVBQUUsdUJBQXVCLEVBQUUsMkJBQTJCO0VBQzdGLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsY0FBYztJQUNsQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMsd0JBQXdCLEVBQUUsdUJBQXVCLEVBQUUsc0JBQXNCO0VBQ25GLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsV0FBVztJQUNmQyxJQUFJLEVBQUUsQ0FBQztJQUNQQyxLQUFLLEVBQUUsQ0FBQyx5QkFBeUIsRUFBRSxjQUFjLEVBQUUsd0JBQXdCO0VBQzdFLENBQUMsRUFDRDtJQUNFRixFQUFFLEVBQUUsWUFBWTtJQUNoQkMsSUFBSSxFQUFFLENBQUM7SUFDUEMsS0FBSyxFQUFFLENBQUMsNkJBQTZCLEVBQUUscUJBQXFCLEVBQUUsa0JBQWtCO0VBQ2xGLENBQUMsRUFDRDtJQUFFRixFQUFFLEVBQUUsYUFBYTtJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLEVBQ3pDO0lBQUVGLEVBQUUsRUFBRSxhQUFhO0lBQUVDLElBQUksRUFBRSxDQUFDO0lBQUVDLEtBQUssRUFBRTtFQUFHLENBQUMsRUFDekM7SUFBRUYsRUFBRSxFQUFFLGFBQWE7SUFBRUMsSUFBSSxFQUFFLENBQUM7SUFBRUMsS0FBSyxFQUFFO0VBQUcsQ0FBQyxFQUN6QztJQUFFRixFQUFFLEVBQUUsY0FBYztJQUFFQyxJQUFJLEVBQUUsQ0FBQztJQUFFQyxLQUFLLEVBQUU7RUFBRyxDQUFDLENBQzNDO0VBQ0RDLFNBQVMsRUFBRSxDQUFDLFlBQVksRUFBRSxZQUFZLENBQUM7RUFDdkNDLFNBQVMsRUFBRSxDQUNULFdBQVcsRUFDWCxnQkFBZ0IsRUFDaEIsY0FBYyxFQUNkLGFBQWEsRUFDYixhQUFhLEVBQ2IsYUFBYSxFQUNiLGNBQWMsQ0FDZjtFQUNEUyxhQUFhLEVBQUUsV0FBVztFQUMxQlIsUUFBUSxFQUFFLENBQ1IsMEdBQTBHLEVBQzFHLHlFQUF5RSxFQUN6RSwyRkFBMkYsRUFDM0Ysd0VBQXdFLENBQ3pFO0VBQ0RDLEtBQUssRUFBRTtJQUNMQyxNQUFNLEVBQ0osb1hBQW9YO0lBQ3RYQyxTQUFTLEVBQ1AseVVBQXlVO0lBQzNVQyxRQUFRLEVBQ047RUFDSixDQUFDO0VBQ0RDLEtBQUssRUFBRSxJQUFJO0VBQ1hDLFNBQVMsRUFBRSxJQUFJO0VBQ2ZDLFNBQVMsRUFBRTtBQUNiLENBQUMsQ0FDRiIsImlnbm9yZUxpc3QiOltdfQ==