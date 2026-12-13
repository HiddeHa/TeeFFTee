/**
 * THE 12 DECEMBER 2026 READ OF THE SET 19 COMP LISTS.
 *
 * The letters on /meta used to be a pre-launch read of PBE boards. Set 19 has
 * been live since 2 December, so the page was re-read against the three lists
 * that publish Set 19 comps today:
 *
 *  - TFT Academy — set 19 comp tier list, patch 19.1b. No S: its top band is A.
 *  - Mobalytics — set 19 team comps, cards stamped 19.1 (several still 18.7).
 *  - tactics.tools — set 19 team compositions, labelled 19.1d. It publishes
 *    average placement, top-4 and win rates, not letter tiers, so nothing from
 *    tactics.tools is averaged into a letter here. Its placements are printed
 *    as published, in `placementPicks`.
 *
 * Two kinds of entry live in this file:
 *
 *  - `sitePicks` — boards a list letters that this site has no guide for. They
 *    carry the site's own name for the board, its letter, the units that site
 *    printed, and the link to it. Nothing is added to them: no items, no
 *    position, no stage plan, because none of that was published.
 *  - `placementPicks` — the top of tactics.tools' Set 19 page by average
 *    placement, with its numbers as printed.
 *
 * A board already covered by a guide on this site is not repeated here: its
 * letters live on the comp in `comps-set-19.ts`, so one board carries one card.
 */
export type MetaSourceSite = {
  name: string;
  url: string;
  asOf: string;
  publishes: "letters" | "placement";
  note: string;
};

export const metaRead = {
  asOf: "2026-12-12",
  patch: "19.1",
  sites: [
    {
      name: "TFT Academy",
      url: "https://tftacademy.com/tierlist/comps/set19",
      asOf: "2026-12-12",
      publishes: "letters",
      note: "Patch 19.1b. Top band is A; the site states that no comp qualifies for S.",
    },
    {
      name: "Mobalytics",
      url: "https://mobalytics.gg/tft/set19/team-comps",
      asOf: "2026-12-12",
      publishes: "letters",
      note: "Set 19 team comps. Card version stamps are mixed, so treat one card's freshness as unknown.",
    },
    {
      name: "tactics.tools",
      url: "https://tactics.tools/team-compositions/all",
      asOf: "2026-12-12",
      publishes: "placement",
      note: "Set 19 data on its 19.1d label. No letter tiers, so it adds no letter to any average.",
    },
  ] satisfies MetaSourceSite[],
};

/** One board a list letters that has no guide on this site. */
export type SitePick = {
  /** Site name, as printed on the card. */
  site: string;
  /** The site's own name for the board, verbatim. */
  name: string;
  /** The site's letter, verbatim. */
  tier: string;
  /** The units that site printed, as names. Empty when the site named none. */
  units: string[];
  /** The trait line the site printed, when it printed one. */
  traits: string | null;
  url: string;
};

export const sitePicks: SitePick[] = [
  {
    site: "TFT Academy",
    name: "Ashe Lulu",
    tier: "A",
    units: ["Ashe", "Lulu", "Ziggs", "Taliyah"],
    traits: "Beach Pop, Swiftstriker — two-cost reroll",
    url: "https://tftacademy.com/tierlist/comps/set-19-ashe-lulu",
  },
  {
    site: "TFT Academy",
    name: "Jazz Jinx Yuumi",
    tier: "B",
    units: ["Mel", "Yuumi", "Jinx", "Smeech"],
    traits: "Jazz, Illbeats, Arcanist",
    url: "https://tftacademy.com/tierlist/comps/set-19-ionic-spazz",
  },
  {
    site: "TFT Academy",
    name: "DIEGO",
    tier: "B",
    units: ["Draven", "Viego"],
    traits: "Trickshot — Draven and Viego reroll",
    url: "https://tftacademy.com/tierlist/comps/set-19-draven-viego",
  },
  {
    site: "TFT Academy",
    name: "Sad Senna",
    tier: "B",
    units: ["Senna"],
    traits: "True Damage, three or more",
    url: "https://tftacademy.com/tierlist/comps/set-19-sad-senna",
  },
  {
    site: "TFT Academy",
    name: "Xayah Flex",
    tier: "B",
    units: ["Xayah"],
    traits: "Jazz flex board",
    url: "https://tftacademy.com/tierlist/comps/set-19-xayah-flex",
  },
  {
    site: "Mobalytics",
    name: "Jazz Fusion",
    tier: "S",
    units: ["Jinx", "Mel", "Shyvana", "Smeech", "Galio", "Annie", "Lucian", "Sett", "Elise", "Yunara"],
    traits: "Jazz 3, Ionic Spark 3, Juggernaut 2, Illbeats 2",
    url: "https://mobalytics.gg/tft/set19/comps-guide/jazz-fusion-3McGknhoBOMTXefjVY7jnk67fCz",
  },
  {
    site: "Mobalytics",
    name: "Ahri's Groove",
    tier: "S",
    units: ["Ahri", "Garen", "Mel", "Smeech", "K'Sante", "Swain", "Viego", "Neeko", "Ekko", "Gragas", "Lillia"],
    traits: "Choreographer 3, Bodyguard 2, Jazz 2, Slayer 2",
    url: "https://mobalytics.gg/tft/set19/comps-guide/choreo-queens-3MgjdkPOPhxQejh5m5EGhZueab5",
  },
  {
    site: "Mobalytics",
    name: "The Axe Factor",
    tier: "S",
    units: ["Olaf"],
    traits: "Trickshot 4, Pentakill 3, Illbeats 2, Juggernaut 2",
    url: "https://mobalytics.gg/tft/set19/comps-guide/the-axe-factor-3MbvKf1q9WhMOQnHuPHBgvSX9ff",
  },
];

/**
 * tactics.tools' Set 19 page, in its own order, with its own numbers. Platinum+
 * scope, as printed. No letters, so these rows never enter a tier band.
 */
export type PlacementPick = {
  site: string;
  name: string;
  units: string[];
  avgPlace: number;
  top4: string;
  win: string;
  playRate: string;
  url: string;
};

export const placementPicks: PlacementPick[] = [
  {
    site: "tactics.tools",
    name: "Bodyguard Jax & Seraphine",
    units: ["Kennen", "Jax", "Nasus", "Seraphine", "K'Sante", "Vi", "Lillia", "Leona"],
    avgPlace: 4.17,
    top4: "54.8%",
    win: "21.0%",
    playRate: "0.33",
    url: "https://tactics.tools/team-compositions/all",
  },
  {
    site: "tactics.tools",
    name: "Beach Pop Ashe & Annie",
    units: ["Taric", "Ziggs", "Annie", "Ashe", "Lulu", "Syndra", "Zac", "Renekton"],
    avgPlace: 4.25,
    top4: "56.5%",
    win: "8.15%",
    playRate: "0.15",
    url: "https://tactics.tools/team-compositions/all",
  },
  {
    site: "tactics.tools",
    name: "Rock Aurora & Alistar",
    units: ["Bard", "Galio", "Swain", "Alistar", "Aurora", "Locke", "Mel", "Pyke"],
    avgPlace: 4.25,
    top4: "56.3%",
    win: "10.8%",
    playRate: "0.38",
    url: "https://tactics.tools/team-compositions/all",
  },
  {
    site: "tactics.tools",
    name: "K/DA Qiyana & Evelynn",
    units: ["Kennen", "Qiyana", "Ekko", "Evelynn", "K'Sante", "Aurora", "Graves", "Pyke"],
    avgPlace: 4.28,
    top4: "54.3%",
    win: "11.9%",
    playRate: "0.28",
    url: "https://tactics.tools/team-compositions/all",
  },
  {
    site: "tactics.tools",
    name: "Juggernaut Vayne & Zac",
    units: ["Olaf", "Vayne", "Yorick", "Gnar", "Taric", "Graves", "Zac", "Pyke"],
    avgPlace: 4.31,
    top4: "55.4%",
    win: "9.07%",
    playRate: "0.76",
    url: "https://tactics.tools/team-compositions/all",
  },
];

/** Letter to the band it falls in, using the same cuts the comp scores use. */
export const LETTER_SCORE: Record<string, number> = { "S+": 4, S: 4, A: 3, B: 2, C: 1, D: 0 };
