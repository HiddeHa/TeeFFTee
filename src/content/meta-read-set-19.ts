/**
 * THE 17 DECEMBER 2026 READ OF THE SET 19 META — PATCH 19.1.
 *
 * The ranking on /meta is measured from our own crawl (EUW + KR Master+ boards,
 * patch 19.1): Wilson 95% lower bound of the top-4 rate, with games, average
 * place, top-4 and win rate shown on every card. `metaBriefs` keeps the editor's
 * card data (goal, win condition, early-game units and plan). The `rating` field
 * is only the fallback when a comp has no sample; the page computes the live band
 * from the aggregate.
 *
 * `externalReads` is the check against other sites. Only reads that still showed
 * patch 19.1 on 17 December are counted in the agreement label: EmblemComp
 * (updated 15 Dec), MID.GG (updated 12 Dec), PivotTFT (updated 17 Dec) and the
 * 19.1c read of TFT Academy. tactics.tools publishes placement, not letters.
 * tft.ninja, Mobalytics, tft.build and Hex & Roll had moved to patch 19.2 during
 * the check, so they are listed as next-patch checks only.
 */
export type MetaSourceSite = {
  name: string;
  url: string;
  asOf: string;
  publishes: "letters" | "placement";
  note: string;
};

export const metaRead = {
  asOf: "2026-12-17",
  patch: "19.1",
  sites: [
    {
      name: "EmblemComp",
      url: "https://emblemcomp.gg/tier-list",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Patch 19.1; 36 comps; page updated 15 Dec.",
    },
    {
      name: "MID.GG",
      url: "https://mid.gg/tft/comps",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Patch 19.1; 28 comps; page updated 12 Dec, 1.29M games.",
    },
    {
      name: "PivotTFT",
      url: "https://www.pivottft.com/comps",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Patch 19.1; 28 comps; updated 17 Dec.",
    },
    {
      name: "tactics.tools",
      url: "https://tactics.tools/team-compositions/all",
      asOf: "2026-12-17",
      publishes: "placement",
      note: "Patch 19.1d; top 5 by placement; no letters.",
    },
    {
      name: "TFT Academy",
      url: "https://tftacademy.com/tierlist/comps",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Read on 19.1c (no S tier); page moved to 19.2 during the check.",
    },
    {
      name: "Hex & Roll",
      url: "https://www.hexandroll.com/en/comps/",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "19.1c read had R&B Sona at S; page now shows 19.2.",
    },
    {
      name: "tft.ninja",
      url: "https://tft.ninja/comps?e=live",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Now shows patch 19.2; next-patch check only.",
    },
    {
      name: "Mobalytics",
      url: "https://mobalytics.gg/tft/guides/best-tft-comps",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Patch 19.2, updated 17 Dec; next-patch check only.",
    },
    {
      name: "tft.build",
      url: "https://tft.build/comps/",
      asOf: "2026-12-17",
      publishes: "letters",
      note: "Patch 19.2, updated 17 Dec; next-patch check only.",
    },
  ] satisfies MetaSourceSite[],
};

/** One other site's read of a comp, mapped to our board when names differ. */
export type ExternalRead = {
  site: string;
  tier?: string;
  placement?: number;
  /** Naming difference or mapping note. */
  note?: string;
};

export const externalReads: Record<string, ExternalRead[]> = {
  "r-and-b-sona": [
    { site: "TFT Academy", tier: "A", note: "19.1c: Sona Max Cap." },
    { site: "Hex & Roll", tier: "S", note: "19.1c: R&B Sona; page now shows 19.2." },
  ],
  "renegade-qiyana": [
    { site: "EmblemComp", tier: "A", note: "Renegade Qiyana." },
    { site: "MID.GG", tier: "B", note: "Published as Evelynn." },
    { site: "PivotTFT", tier: "B", note: "K/DA Evelynn Reroll." },
    { site: "tactics.tools", placement: 4.28, note: "K/DA Qiyana & Evelynn." },
  ],
  "swiftstriker-kayle": [
    { site: "EmblemComp", tier: "S" },
    { site: "MID.GG", tier: "S", note: "Published as Kayle." },
    { site: "PivotTFT", tier: "B", note: "Rock Kayle." },
  ],
  "gu-feng-fast-9": [
    { site: "EmblemComp", tier: "B", note: "Gu Feng Xayah." },
    { site: "PivotTFT", tier: "B", note: "Gu Feng Xayah." },
    { site: "TFT Academy", tier: "A", note: "19.1c: Gu Feng." },
  ],
  "bodyguard-jax": [
    { site: "EmblemComp", tier: "S" },
    { site: "MID.GG", tier: "C", note: "Jax; lighter board without Seraphine and Vi." },
    { site: "PivotTFT", tier: "S", note: "Bodyguard Jax Reroll." },
    { site: "tactics.tools", placement: 4.17, note: "Bodyguard Jax & Seraphine." },
  ],
  "rock-aurora": [
    { site: "EmblemComp", tier: "A", note: "Renegade Aurora." },
    { site: "MID.GG", tier: "B", note: "Published as Alistar." },
    { site: "PivotTFT", tier: "B", note: "Rock Aurora." },
    { site: "tactics.tools", placement: 4.25, note: "Rock Aurora & Alistar." },
  ],
  "juggernaut-vayne-pyke": [
    { site: "EmblemComp", tier: "A", note: "Juggernaut Vayne." },
    { site: "MID.GG", tier: "A", note: "Published as Pyke." },
    { site: "PivotTFT", tier: "B", note: "Juggernaut Vayne." },
    { site: "tactics.tools", placement: 4.31, note: "Juggernaut Vayne & Zac." },
  ],
  "juggernaut-ashe": [
    { site: "EmblemComp", tier: "S" },
    { site: "MID.GG", tier: "C", note: "Annie; MID.GG's Zac variant is A." },
    { site: "PivotTFT", tier: "X", note: "Beach Pop Ashe Reroll; situational." },
  ],
  "slayer-viego": [
    { site: "EmblemComp", tier: "A" },
    { site: "MID.GG", tier: "S", note: "Published as Yasuo; same Slayer shell." },
    { site: "PivotTFT", tier: "C", note: "Slayer Briar Reroll." },
  ],
  "trickshot-draven": [
    { site: "EmblemComp", tier: "A", note: "Trickshot Draven; Illbeats Draven is A too." },
    { site: "MID.GG", tier: "A", note: "Published as Braum." },
    { site: "PivotTFT", tier: "S", note: "Trickshot Draven Reroll; Illbeats is B." },
  ],
  "jazz-frontline": [
    { site: "EmblemComp", tier: "A", note: "Closest is Jazz Jinx, a variant." },
  ],
  "choreographer-ahri": [
    { site: "EmblemComp", tier: "A" },
    { site: "MID.GG", tier: "S", note: "Ahri & Leona." },
    { site: "PivotTFT", tier: "B", note: "K/DA Ahri." },
  ],
  "classical-vladimir": [
    { site: "EmblemComp", tier: "A", note: "Classical Thresh." },
    { site: "MID.GG", tier: "S", note: "Published as Vladimir." },
    { site: "PivotTFT", tier: "B", note: "Classical Jhin." },
  ],
  "goth-baddie": [
    { site: "EmblemComp", tier: "B", note: "Swiftstriker Zeri, a variant." },
    { site: "MID.GG", tier: "B", note: "Published as Dr. Mundo." },
    { site: "PivotTFT", tier: "C", note: "Swiftstriker Zeri." },
  ],
  "classic-jhin": [
    { site: "MID.GG", tier: "C", note: "Published as Jhin." },
    { site: "PivotTFT", tier: "B", note: "Classical Jhin, a variant." },
  ],
  "pentakill-reroll": [
    { site: "EmblemComp", tier: "B", note: "Pentakill Kayle." },
    { site: "MID.GG", tier: "B", note: "Published as Mordekaiser." },
    { site: "PivotTFT", tier: "C", note: "Pentakill Kayle." },
  ],
  "hyperpop-reroll": [
    { site: "EmblemComp", tier: "A", note: "Hyperpop Kobuko." },
    { site: "MID.GG", tier: "A", note: "Published as Teemo." },
    { site: "PivotTFT", tier: "B", note: "Hyperpop Ziggs Reroll." },
  ],
  "full-ionic-spark": [
    { site: "EmblemComp", tier: "A", note: "Ionic Spark Jinx." },
    { site: "MID.GG", tier: "A", note: "Published as Jinx." },
    { site: "PivotTFT", tier: "C", note: "Ionic Spark Jinx." },
  ],
  "full-potencial-kda": [
    { site: "EmblemComp", tier: "B", note: "K/DA Lillia, a variant." },
    { site: "MID.GG", tier: "C", note: "Akali & Lillia." },
    { site: "PivotTFT", tier: "C", note: "K/DA Akali Reroll." },
  ],
  "kda-seraphine": [
    { site: "EmblemComp", tier: "B", note: "K/DA Seraphine." },
  ],
  "prodigy-malzahar": [
    { site: "EmblemComp", tier: "B" },
    { site: "MID.GG", tier: "A", note: "Published as Alune." },
    { site: "PivotTFT", tier: "C", note: "Prodigy Malzahar." },
  ],
  "smeech-operator": [
    { site: "EmblemComp", tier: "B", note: "Swiftstriker Zeri, a variant." },
    { site: "MID.GG", tier: "B", note: "Published as Dr. Mundo." },
    { site: "PivotTFT", tier: "C", note: "Swiftstriker Zeri." },
  ],
  "max-heartsteel-cap": [
    { site: "EmblemComp", tier: "A", note: "Heartsteel Sett." },
    { site: "MID.GG", tier: "C", note: "Published as Aphelios." },
    { site: "PivotTFT", tier: "C", note: "Heartsteel Aphelios." },
  ],
  "renata-guards": [],
  "encore-ezreal": [
    { site: "MID.GG", tier: "C", note: "Published as Ezreal." },
    { site: "PivotTFT", tier: "C", note: "Encore Ezreal Reroll." },
  ],
};

export type CompGoal = "first" | "top4";

/** One comp's card: the fallback rating, goal, win condition and early game. */
export type MetaBrief = {
  rating: "S" | "A" | "B" | "C";
  goal: CompGoal;
  winCondition: string;
  /** Set 19 unit ids shown as the early-game opener. */
  earlyUnits: string[];
  /** Short level / reroll plan. */
  earlyPlan: string;
};

export const metaBriefs: Record<string, MetaBrief> = {
  "full-potencial-kda": {
    rating: "C",
    goal: "top4",
    winCondition: "Neeko 3★ with Blue Buff + Jeweled Gauntlet",
    earlyUnits: ["SET19_lillia", "SET19_neeko", "SET19_gragas", "SET19_ahri"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "hyperpop-reroll": {
    rating: "C",
    goal: "first",
    winCondition: "Seraphine & Ziggs 3★ behind Kobuko",
    earlyUnits: ["SET19_seraphine", "SET19_ziggs", "SET19_kobuko", "SET19_lulu"],
    earlyPlan: "Lv 5 slow roll · 2-5",
  },
  "prodigy-malzahar": {
    rating: "C",
    goal: "top4",
    winCondition: "Malzahar 3★ + Baron Nashor unlock",
    earlyUnits: ["SET19_malzahar", "SET19_neeko", "SET19_braum", "SET19_alune"],
    earlyPlan: "Lv 7 slow roll · 4-1",
  },
  "full-ionic-spark": {
    rating: "C",
    goal: "top4",
    winCondition: "7 Ionic Spark + Jinx 3 items",
    earlyUnits: ["SET19_elise", "SET19_jinx", "SET19_shyvana", "SET19_taric"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "gu-feng-fast-9": {
    rating: "S",
    goal: "first",
    winCondition: "Level 9/10 + Gu Feng level-cap scroll",
    earlyUnits: ["SET19_illaoi", "SET19_renekton", "SET19_lucian", "SET19_ezreal"],
    earlyPlan: "Fast 9 · no roll to 8",
  },
  "renata-guards": {
    rating: "C",
    goal: "top4",
    winCondition: "Renata + Jax + Nasus 3★",
    earlyUnits: ["SET19_jax", "SET19_nasus", "SET19_renata-glasc", "SET19_lillia"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "max-heartsteel-cap": {
    rating: "C",
    goal: "top4",
    winCondition: "Heartsteel 7 + itemised Aphelios / Yone",
    earlyUnits: ["SET19_sett", "SET19_kayn", "SET19_ezreal", "SET19_yone"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "classic-jhin": {
    rating: "B",
    goal: "top4",
    winCondition: "Jhin + Miss Fortune 2★ with 3 items each",
    earlyUnits: ["SET19_thresh", "SET19_nasus", "SET19_vladimir", "SET19_jhin"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "pentakill-reroll": {
    rating: "B",
    goal: "first",
    winCondition: "Kayle 2★ with 3 items + Mordekaiser front",
    earlyUnits: ["SET19_olaf", "SET19_karthus", "SET19_yorick", "SET19_kayle"],
    earlyPlan: "Fast 8 · roll for Kayle",
  },
  "encore-ezreal": {
    rating: "C",
    goal: "top4",
    winCondition: "Ezreal + Lucian 3★ at level 6",
    earlyUnits: ["SET19_ezreal", "SET19_lucian", "SET19_nasus", "SET19_sett"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "goth-baddie": {
    rating: "B",
    goal: "first",
    winCondition: "Level 9 + Zeri & Smeech 2★",
    earlyUnits: ["SET19_zeri", "SET19_dr-mundo", "SET19_leona", "SET19_jax"],
    earlyPlan: "Fast 9 · skip 8",
  },
  "slayer-viego": {
    rating: "B",
    goal: "top4",
    winCondition: "Viego + Briar 3★ at level 7",
    earlyUnits: ["SET19_viego", "SET19_briar", "SET19_amumu", "SET19_yone"],
    earlyPlan: "Lv 7 reroll · 4-1",
  },
  "jazz-frontline": {
    rating: "B",
    goal: "first",
    winCondition: "Level 9 + Smeech unlock behind Mel",
    earlyUnits: ["SET19_galio", "SET19_mel", "SET19_lucian", "SET19_bard"],
    earlyPlan: "Fast 9 · roll 8 then 9",
  },
  "juggernaut-vayne-pyke": {
    rating: "A",
    goal: "top4",
    winCondition: "Vayne + Pyke 2★ with 3 items",
    earlyUnits: ["SET19_olaf", "SET19_vayne", "SET19_yorick", "SET19_gnar"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "choreographer-ahri": {
    rating: "B",
    goal: "first",
    winCondition: "Ahri 2★ with 3 items behind Garen",
    earlyUnits: ["SET19_leona", "SET19_garen", "SET19_alune", "SET19_ahri"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "juggernaut-ashe": {
    rating: "A",
    goal: "top4",
    winCondition: "Ashe + Annie 3★ at level 6",
    earlyUnits: ["SET19_ashe", "SET19_lulu", "SET19_annie", "SET19_taric"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "swiftstriker-kayle": {
    rating: "A",
    goal: "first",
    winCondition: "Kayle 2★ with 3 items + Smeech",
    earlyUnits: ["SET19_olaf", "SET19_kayle", "SET19_swain", "SET19_bard"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "bodyguard-jax": {
    rating: "A",
    goal: "top4",
    winCondition: "Jax + Seraphine 3★ at level 6",
    earlyUnits: ["SET19_jax", "SET19_nasus", "SET19_seraphine", "SET19_kennen"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "renegade-qiyana": {
    rating: "S",
    goal: "top4",
    winCondition: "Qiyana + Evelynn 3★",
    earlyUnits: ["SET19_qiyana", "SET19_gragas", "SET19_evelynn", "SET19_kennen"],
    earlyPlan: "Lv 6–7 reroll",
  },
  "rock-aurora": {
    rating: "A",
    goal: "top4",
    winCondition: "Aurora + Locke 2★ behind Alistar",
    earlyUnits: ["SET19_galio", "SET19_swain", "SET19_bard", "SET19_aurora"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "smeech-operator": {
    rating: "C",
    goal: "first",
    winCondition: "Level 9 + Zeri & Smeech 2★",
    earlyUnits: ["SET19_jax", "SET19_leona", "SET19_galio", "SET19_zeri"],
    earlyPlan: "Fast 9 · skip 8",
  },
  "classical-vladimir": {
    rating: "B",
    goal: "first",
    winCondition: "Vladimir + Jhin 2★ at 8/9",
    earlyUnits: ["SET19_thresh", "SET19_nasus", "SET19_vladimir", "SET19_jhin"],
    earlyPlan: "Fast 8 · roll 4-2",
  },
  "trickshot-draven": {
    rating: "B",
    goal: "top4",
    winCondition: "Draven 3★ at level 7",
    earlyUnits: ["SET19_draven", "SET19_braum", "SET19_vayne", "SET19_olaf"],
    earlyPlan: "Lv 7 reroll · 4-1",
  },
  "kda-seraphine": {
    rating: "C",
    goal: "top4",
    winCondition: "Seraphine + Neeko 3★ at level 6",
    earlyUnits: ["SET19_seraphine", "SET19_neeko", "SET19_gragas", "SET19_lillia"],
    earlyPlan: "Lv 6 reroll · 3-2",
  },
  "r-and-b-sona": {
    rating: "S",
    goal: "first",
    winCondition: "Sona + Rell with 3 items on Sona",
    earlyUnits: ["SET19_leona", "SET19_ksante", "SET19_galio", "SET19_garen"],
    earlyPlan: "Fast 9–10 · Sona cap",
  },
};
