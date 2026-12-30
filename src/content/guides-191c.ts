import type { Guide, GuideBlock } from "./types";

const ARCHIVE = "Archive · Patch 19.1c · Not live advice. The sample covers 19.1 games, not just 19.1c.";

function basics(href: string, hrefLabel: string): GuideBlock {
  return {
    kind: "rows",
    items: [{ label: "Basics", icon: "book", text: "For the decision behind this example:", href, hrefLabel }],
  };
}

/**
 * Guides added 2026-12-15 for patch 19.1c (Set 19).
 *
 * Measurement scope is the crawl we have: Riot labels every game in it 19.1,
 * so these are 19.1 ladder games played under 19.1c rules, not a 19.1c-only
 * slice. The cards say so. Patch/tier reads are the 15 Dec 2026 19.1c sources
 * named in each guide. Everything else is judgement.
 */

const SET19_SOURCES: NonNullable<Guide["sources"]> = [
  { label: "tft.build Set 19 comps (19.1c)", href: "https://tft.build/comps/" },
  { label: "tft.ninja Set 19 comps (19.1c)", href: "https://tft.ninja/comps?e=live" },
  { label: "MID.GG Set 19 comps (19.1)", href: "https://mid.gg/tft/comps" },
  { label: "Mobalytics best comps (19.1c)", href: "https://mobalytics.gg/tft/guides/best-tft-comps" },
  { label: "lolchess v19.1c comps", href: "https://lolchess.gg/meta" },
  { label: "tactics.tools team compositions", href: "https://tactics.tools/team-compositions/all" },
];

const COMP_SCOPE =
  "19.1 ladder games · 19.1c rules · Master+ EUW+KR · comp_stats 15 Dec 2026 15:39";

export const guides191c: Guide[] = [
  {
    slug: "fast-9-when-to-go",
    title: "Fast 9: when to skip 8 and when to stop",
    dek: `${ARCHIVE} The Gu Feng example shows when a stable board could afford level 9.`,
    answers: "When is it correct to skip the level-8 roll and go 9?",
    setNumber: 19,
    patch: "19.1c",
    category: "Leveling",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Skip the 8 roll only from 70+ health with 50+ gold at 4-2.**",
      "**Level 9 on 5-1 or 5-2 with 50+ gold**, then roll for the cap units.",
      "**Stay 8 and roll** if your carry is one-star or you are under 50 health.",
    ],
    stats: {
      scope: "Gu Feng Fast 9 · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "925", detail: "Gu Feng Fast 9 boards" },
        { label: "Avg place", value: "4.06", detail: "best Fast-9 sample" },
        { label: "Top 4", value: "57.1%", detail: "n=925" },
        { label: "Win rate", value: "18.7%", detail: "n=925" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. Our crawl comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: Fast-9 board averages, top-4 and win rates, each with n. End-of-game level counts come from 50,037 player-games in the 6,263 patch 19.1 matches we crawled. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools, as published.",
    judgement:
      "The gold and health gates for skipping 8, the 5-1/5-2 timing, which Fast-9 board to choose, the pivots and the sample board.",
    counterCase:
      "If you are 90 health but hold no Fast-9 traits and no cap-item components, level 8 is still better. Fast 9 without a capped board is just level 9 with one-star units. In a lobby where three players are already Fast 9, the five-costs are gone: take the level-8 roll.",
    mistakes: [
      "Skipping 8 from 50 health: the 9 plan dies before it starts.",
      "Level 9 with 20 gold and a one-star carry.",
      "Rolling at 7 to stabilise, then still trying to go 9.",
      "Planning level 10: 10 is a result, not a plan.",
      "Forcing Gu Feng without its four-piece or level-cap scroll.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "gu-feng-fast-9",
      "goth-baddie",
      "smeech-operator",
      "jazz-frontline",
      "classical-vladimir",
    ],
    sections: [
      {
        id: "check",
        heading: "The 4-2 check",
        blocks: [
          basics("/guides/roll-or-level#curve", "When to buy XP"),
          {
            kind: "rows",
            items: [
              {
                label: "GO 9",
                icon: "check",
                tone: "good",
                text: "**70+ health and 50+ gold** at 4-2. Skip the level-8 roll; level 9 on 5-1 or 5-2.",
              },
              {
                label: "STAY 8",
                icon: "coin",
                tone: "accent",
                text: "**Under 70 health or under 50 gold.** Level 8, roll to 20 gold, and take the top 4.",
              },
              {
                label: "BOARD",
                icon: "layers",
                text: "A Fast-9 board already: **Gu Feng, Goth Baddie, Smeech Operator or Jazz**. These want the level, not a level-8 roll.",
              },
              {
                label: "NEVER",
                icon: "bolt",
                tone: "bad",
                text: "Level 9 with a **one-star carry and 20 gold**. That board loses to a finished level-8 board.",
              },
            ],
          },
        ],
      },
      {
        id: "boards",
        heading: "Fast-9 boards we can measure",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "gu-feng-fast-9",
                when: "At 9/10",
                note: "**Measured:** 4.06 avg, 57.1% top 4, 18.7% win, 2.1% pick (n=925). Source: tft.build B Fast 9; Mobalytics. **Judgement:** best measured Fast-9 sample; starts from the Gu Feng four-piece and level-cap scroll.",
              },
              {
                slug: "goth-baddie",
                when: "At 9",
                note: "**Measured:** 4.28 avg, 52.5% top 4, 23.6% win, 2.3% pick (n=999). Source: Mobalytics A (Nine at the Disco, AD Fast 9). **Judgement:** Zeri + Smeech + Dr. Mundo at 9; skip 8 from 70+ health.",
              },
              {
                slug: "smeech-operator",
                when: "At 9",
                note: "**Measured:** 4.60 avg, 44.2% top 4, 23.7% win, 0.6% pick (n=278). Source: Mobalytics S; tft.build A. **Judgement:** high roll, low floor; n=278 is thin.",
              },
              {
                slug: "jazz-frontline",
                when: "8 then 9",
                note: "**Measured:** 4.38 avg, 52.4% top 4, 11.6% win, 5.8% pick (n=2,513). **Judgement:** roll 8 lightly for Mel and the front, then 9 for Smeech.",
              },
              {
                slug: "classical-vladimir",
                when: "At 8/9",
                note: "**Measured:** 4.54 avg, 48.1% top 4, 12.7% win, 7.0% pick (n=3,027). **Judgement:** AP/AD bridge if you hit 9 with mixed Rod and Sword items.",
              },
            ],
          },
        ],
      },
      {
        id: "end-levels",
        heading: "Where boards ended",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "LEVEL 8",
                icon: "chart",
                text: "**Measured:** 18,735 player-games ended at 8 — 32.4% top 4, 5.39 avg place, 11.6 gold left on average. This is where boards ended, not a target.",
              },
              {
                label: "LEVEL 9",
                icon: "chart",
                tone: "accent",
                text: "**Measured:** 19,863 ended at 9 — 69.4% top 4, 3.58 avg, 6.4 gold left. Strong boards live longer, so this is not proof that level 9 causes top 4.",
              },
              {
                label: "LEVEL 10",
                icon: "chart",
                text: "**Measured:** 4,520 ended at 10 — 93.6% top 4, 2.03 avg. The rich games go to 10; do not plan for it.",
              },
            ],
          },
        ],
      },
      {
        id: "tempo",
        heading: "Level on tempo to 9",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "2-1", icon: "arrow", text: "Level 4. Slam one completed item by 2-2. Do not roll." },
              { label: "2-5", icon: "arrow", text: "Level 5. Keep 10+ gold." },
              { label: "3-2", icon: "arrow", text: "Level 6. Keep 30+ gold. No roll." },
              { label: "3-5", icon: "arrow", text: "Level 7 on 3-5 or 3-6. Still no roll." },
              {
                label: "4-2",
                icon: "coin",
                tone: "accent",
                text: "**Hold gold.** Take level 8 only if it is free; do not roll. Check the 4-2 gate above.",
              },
              {
                label: "5-1",
                icon: "star",
                tone: "good",
                text: "**Level 9 with 50+ gold.** Roll to 20 gold for the five-cost cap and two-star carries.",
              },
            ],
          },
        ],
      },
      {
        id: "cap",
        heading: "What to add at 9",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "GU FENG",
                icon: "spark",
                units: ["SET19_lee-sin", "SET19_janna", "SET19_xayah"],
                text: "Gu Feng Fast 9: the level-cap scroll and unlocked five-costs are the payoff. Hold the core pieces while levelling.",
              },
              {
                label: "ZERI",
                icon: "spark",
                units: ["SET19_zeri", "SET19_smeech", "SET19_dr-mundo"],
                text: "Goth Baddie and Smeech Operator: 9 is the first level where Zeri, Smeech and Dr. Mundo exist together.",
              },
              {
                label: "VLADIMIR",
                icon: "spark",
                units: ["SET19_vladimir", "SET19_jhin"],
                text: "Classical Vladimir: the mixed-damage cap when your Rod and Sword items split.",
              },
              {
                label: "STAY 8",
                icon: "shield",
                tone: "bad",
                text: "If 9 costs your last 30 gold while the carry is one-star, stay 8 and roll.",
              },
            ],
          },
        ],
      },
      {
        id: "board",
        heading: "Sample level-9 board",
        blocks: [
          {
            kind: "board",
            board: {
              compSlug: "gu-feng-fast-9",
              title: "Gu Feng Fast 9 · level 9 target",
              note: "Target: Gu Feng level-cap scroll online, two-star carries, roll at 9 to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "econ-streaks-19-1c",
    title: "Economy and streaks for 19.1c fast 8/9",
    dek: `${ARCHIVE} These examples weigh streak gold against the health lost while saving.`,
    answers: "When do I hold 50 gold, and when does a streak cost more than it pays?",
    setNumber: 19,
    patch: "19.1c",
    category: "Economy",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Hold 50 gold only while 60+ health.**",
      "**Break 50 at 4-2** to reach level 8 with 30+ gold and roll.",
      "**Never buy a loss streak with health** you need for levels.",
    ],
    stats: {
      scope: "19.1 crawl end states · 19.1 ladder games · 19.1c rules · 50,037 player-games · 6,263 matches",
      items: [
        { label: "Ended at level 8", value: "18,735", detail: "32.4% top 4 · 5.39 avg place" },
        { label: "Ended at level 9", value: "19,863", detail: "69.4% top 4 · 3.58 avg place" },
        { label: "Gold left at 8", value: "11.6", detail: "average gold unspent · level-8 endings" },
        { label: "Gold left at 9", value: "6.4", detail: "average gold unspent · level-9 endings" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. End-of-game level and gold counts from 50,037 player-games in the 6,263 patch 19.1 matches we crawled (EUW + KR). Board stats from comp_stats, 43,240 boards, Master+, computed 15 Dec 2026 15:39; board entity stats computed 15 Dec 2026 15:51. Interest and streak tiers are Riot's client rules, not our data. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement:
      "Every recommendation: when to hold, when to break 50, streak decisions and the 4-2 thresholds.",
    counterCase:
      "In a reroll lobby you sit at 6 or 7 and roll above 50: gold above 50 is wasted, and a loss streak is fine because your spike is earlier. In a lobby where everyone win-streaks, holding to 50 is losing health for gold you will not live to spend.",
    mistakes: [
      "Holding 50 with 35 health and calling it econ.",
      "Rolling for pairs at level 6 in stage 3 and missing 4-2.",
      "Selling board strength to force a loss streak.",
      "Ending the 4-2 roll on 3 gold instead of 10.",
      "Leaving 50 gold unspent at 4-2 while the board dies.",
    ],
    sources: SET19_SOURCES,
    compSlugs: ["choreographer-ahri", "juggernaut-vayne-pyke", "gu-feng-fast-9"],
    sections: [
      {
        id: "levers",
        heading: "The three levers",
        blocks: [
          basics("/guides/gold-income#streaks", "When to let a streak end"),
          {
            kind: "rows",
            items: [
              {
                label: "INTEREST",
                icon: "coin",
                text: "**1 gold per 10 held, capped at 5 at 50.** Gold above 50 earns nothing.",
              },
              {
                label: "STREAK",
                icon: "flame",
                text: "**2-4: 1 gold; 5: 2 gold; 6+: 3 gold.** A win streak pays the same and adds the win gold.",
              },
              {
                label: "HEALTH",
                icon: "shield",
                text: "**Health is the level budget.** A loss streak buys gold with health.",
              },
            ],
          },
        ],
      },
      {
        id: "hold",
        heading: "When to hold 50",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "HOLD",
                icon: "check",
                tone: "good",
                text: "**60+ health and 50+ gold:** take interest, keep pairs, do not roll before 4-2.",
              },
              {
                label: "BREAK",
                icon: "coin",
                tone: "accent",
                text: "**At 4-2, break 50** to reach level 8 with 30+ gold and roll. A board at 0 gold cannot buy the upgrade it sees.",
              },
              {
                label: "STOP AT",
                icon: "target",
                text: "**10 gold after the 4-2 roll.** Interest starts again next round.",
              },
            ],
          },
        ],
      },
      {
        id: "streaks",
        heading: "Streak decisions",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "WIN",
                icon: "flame",
                tone: "good",
                text: "A win streak in stage 2 is the best gold in the game: it pays gold and keeps health.",
              },
              {
                label: "LOSE",
                icon: "bolt",
                tone: "bad",
                text: "A planned 5-loss streak from 90 health is fine; from 55 health it costs the level-8 roll.",
              },
              {
                label: "PAIR",
                icon: "users",
                text: "Play your strongest board unless a loss streak has already started. Never sell board strength to start one.",
              },
            ],
          },
        ],
      },
      {
        id: "benchmark",
        heading: "The 4-2 benchmark",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "GOOD",
                icon: "check",
                tone: "good",
                text: "**Level 8, 60+ health, 30+ gold:** roll to 20, then decide on 9.",
              },
              {
                label: "THIN",
                icon: "clock",
                tone: "accent",
                text: "**Level 8, 40 health, under 20 gold:** roll now and take the top 4.",
              },
              {
                label: "LATE",
                icon: "arrow",
                text: "Under 40 health at 4-1: level 8 on 4-2 still, but no 9 plan.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "roll-or-hold-at-8",
    title: "Roll to 20 or hold at 8? The 4-2 check",
    dek: `${ARCHIVE} The 4-2 check compared rolling for upgrades with saving for level 9.`,
    answers: "At level 8, do I roll my gold now or hold it for level 9?",
    setNumber: 19,
    patch: "19.1c",
    category: "Leveling",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Roll to 20 gold at 4-2** if your carry or two front units are one-star.",
      "**Stop at 20 gold** once the carry and two front units are two-star.",
      "**Hold for 9 only from 70+ health with 50+ gold.**",
    ],
    stats: {
      scope: "Juggernaut Pyke example · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "5,806", detail: "Juggernaut Pyke boards" },
        { label: "Avg place", value: "4.43", detail: "n=5,806" },
        { label: "Top 4", value: "52.6%", detail: "n=5,806" },
        { label: "Win rate", value: "8.7%", detail: "13.4% pick share · n=5,806" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: Juggernaut Pyke 5,806 games, 4.43 avg, 52.6% top 4, 8.7% win, 13.4% pick; Gu Feng Fast 9 925 games, 4.06 avg, 57.1% top 4, 18.7% win. End-of-game levels from 50,037 player-games in the 6,263 patch 19.1 matches we crawled. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement:
      "The 4-2 thresholds, when to hold for 9, the stop rules and the sample board.",
    counterCase:
      "If your carry and frontline are already two-star at 4-2, rolling to 20 is wrong even at 40 health: take the free level 8 and hold. Roll only after a loss. The check is the board state, not the health number alone.",
    mistakes: [
      "Rolling to 0 gold at 4-2 instead of stopping at 20.",
      "Rolling past a two-star carry for a three-star four-cost.",
      "Rolling at 7 to stabilise and then missing level 8.",
      "Holding gold at 30 health while the carry is one-star.",
      "Level 9 with a one-star carry and 20 gold.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "juggernaut-vayne-pyke",
      "swiftstriker-kayle",
      "rock-aurora",
      "gu-feng-fast-9",
      "goth-baddie",
    ],
    sections: [
      {
        id: "check",
        heading: "The 4-2 check",
        blocks: [
          basics("/guides/roll-or-level#budget", "When to stop rolling"),
          {
            kind: "rows",
            items: [
              {
                label: "ROLL",
                icon: "coin",
                tone: "accent",
                text: "**Carry one-star or two front units one-star:** roll at 8 to 20 gold until the carry and two front units are two-star.",
              },
              {
                label: "STOP",
                icon: "check",
                tone: "good",
                text: "**Carry and two front units two-star:** stop at 20 gold. Do not roll for a three-star four-cost.",
              },
              {
                label: "NEXT ROUND",
                icon: "clock",
                text: "**Still one-star after 20 gold:** stop. Roll again after the carousel or augment, not now.",
              },
              {
                label: "HOLD",
                icon: "shield",
                text: "**70+ health and 50+ gold:** take the level 8, roll nothing, and check whether 9 is live.",
              },
            ],
          },
        ],
      },
      {
        id: "boards",
        heading: "What the measured boards look like",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "juggernaut-vayne-pyke",
                when: "At 8",
                note: "**Measured:** 4.43 avg, 52.6% top 4, 8.7% win, 13.4% pick (n=5,806). **Judgement:** most-played board; roll here when Vayne and Pyke are open.",
              },
              {
                slug: "swiftstriker-kayle",
                when: "At 8",
                note: "**Measured:** 4.16 avg, 57.2% top 4, 10.3% win, 7.5% pick (n=3,243). **Judgement:** best supported Fast 8 top-4 sample; stop once Kayle is two-star.",
              },
              {
                slug: "rock-aurora",
                when: "At 8",
                note: "**Measured:** 4.33 avg, 54.8% top 4, 12.5% win, 6.0% pick (n=2,577). **Judgement:** least contested AP roll at 8.",
              },
              {
                slug: "gu-feng-fast-9",
                when: "At 9",
                note: "**Measured:** 4.06 avg, 57.1% top 4, 18.7% win (n=925). **Judgement:** hold gold for this only from 70+ health and 50+ gold.",
              },
              {
                slug: "goth-baddie",
                when: "At 9",
                note: "**Measured:** 4.28 avg, 52.5% top 4, 23.6% win (n=999). **Judgement:** skip 8 when your board is already Zeri/Smeech traits.",
              },
            ],
          },
        ],
      },
      {
        id: "targets",
        heading: "What finished looks like at 8",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "CARRY",
                icon: "star",
                tone: "accent",
                text: "One two-star four-cost carry with three items. One-star carry after 20 gold means stop and wait for the next income round.",
              },
              {
                label: "FRONT",
                icon: "shield",
                text: "Two two-star front units with at least two completed tank items between them.",
              },
              {
                label: "3-STAR",
                icon: "bolt",
                tone: "bad",
                text: "Do not roll for a three-star four-cost at 8. The gold is worth more at 9 or in the next upgrade.",
              },
            ],
          },
        ],
      },
      {
        id: "board",
        heading: "Sample level-8 board",
        blocks: [
          {
            kind: "board",
            board: {
              compSlug: "juggernaut-vayne-pyke",
              title: "Juggernaut Pyke · level 8 on 4-2",
              note: "Target: Vayne and Pyke two-star, Zac holding the front, roll to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "item-slam-priority",
    title: "Item slam priority: AP, AD or tank first",
    dek: `${ARCHIVE} Seeing an item on a final board does not tell us when to build it.`,
    answers: "Which item do I build first from my opening components?",
    setNumber: 19,
    patch: "19.1c",
    category: "Items",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam a tank item or a flexible item first** when your components do not form a clear damage pair.",
      "**Build AP from Rod/Tear and AD from Sword/Bow** only when you have the pair.",
      "**Hold a lone Sword or Bow** for the carry instead of forcing an item.",
    ],
    stats: {
      scope: "Item presence · 19.1 ladder games · 19.1c rules · board entity stats, 50,381 boards, computed 15 Dec 2026 15:51",
      items: [
        { label: "Gargoyle", value: "34,634", detail: "boards · 51.5% top 4 · 44,353 copies" },
        { label: "Shojin", value: "23,164", detail: "boards · 55.1% top 4 · 27,966 copies" },
        { label: "Jeweled Gauntlet", value: "21,746", detail: "boards · 54.6% top 4 · 26,002 copies" },
        { label: "Infinity Edge", value: "18,638", detail: "boards · 52.5% top 4 · 20,887 copies" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. Our board entity stats over 6,306 matches and 50,381 boards (patch 19.1, computed 15 Dec 2026 15:51): presence and top-4 rates of the items named, with boards and copies shown. This is correlation, not proof that an item causes a win: strong boards hold more completed items. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement:
      "The slam and hold order, which recipe to build first, the holder rules and the 2-2 timing.",
    counterCase:
      "If you are healthy and win-streaking on a level-9 board, holding for best-in-slot is correct and slamming a mediocre item is the mistake. In a reroll comp, a completed item on a three-star one-cost beats a plan for a four-cost you never buy.",
    mistakes: [
      "Holding three components to 4-2: one completed item fights for five stages.",
      "Building a lone Sword into Deathblade on an AP opener.",
      "Leaving a completed item on a unit you will sell at 8.",
      "Building a third damage item before the frontline has two completed items.",
      "Reading item top-4 rates as proof that the item wins games.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "choreographer-ahri",
      "juggernaut-vayne-pyke",
      "swiftstriker-kayle",
      "classical-vladimir",
    ],
    sections: [
      {
        id: "order",
        heading: "The slam order",
        blocks: [
          basics("/guides/item-economy", "Make an item now or wait?"),
          {
            kind: "rows",
            items: [
              {
                label: "TANK FIRST",
                icon: "shield",
                items: [
                  "TFT_Item_GargoyleStoneplate",
                  "TFT_Item_WarmogsArmor",
                  "TFT_Item_Crownguard",
                ],
                text: "Tank items fit every board and every front unit. Slam one on 2-2 when you can.",
              },
              {
                label: "AP PAIR",
                icon: "flask",
                items: [
                  "TFT_Item_JeweledGauntlet",
                  "TFT_Item_SpearOfShojin",
                  "TFT_Item_Morellonomicon",
                ],
                text: "Jeweled Gauntlet or Spear of Shojin on 2-2. Both fit Ahri, Kayle, Aurora and Vladimir.",
              },
              {
                label: "AD PAIR",
                icon: "swords",
                items: [
                  "TFT_Item_InfinityEdge",
                  "TFT_Item_LastWhisper",
                  "TFT_Item_GuinsoosRageblade",
                ],
                text: "Infinity Edge or Last Whisper on 2-2. Guinsoo's is the shared Bow + Rod opener.",
              },
              {
                label: "HOLD",
                icon: "clock",
                items: ["TFT_Item_Deathblade", "TFT_Item_JeweledGauntlet"],
                text: "A lone Sword with no second Sword or Gloves is a hold. A lone Bow with no Rod or Gloves is a hold.",
              },
              {
                label: "DON'T",
                icon: "bolt",
                tone: "bad",
                text: "Do not build AD on an AP opener to spend a Sword, or AP on an AD opener to spend a Rod.",
              },
            ],
          },
        ],
      },
      {
        id: "sides",
        heading: "AP, AD or tank: what each opener wants",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "AP",
                icon: "flask",
                tone: "accent",
                items: [
                  "TFT_Item_JeweledGauntlet",
                  "TFT_Item_SpearOfShojin",
                  "TFT_Item_Morellonomicon",
                  "TFT_Item_ArchangelsStaff",
                ],
                text: "Rod or Tear: Jeweled Gauntlet, Shojin, Morellonomicon, Archangel's. Follow the AP flex guide.",
                href: "/guides/opener-ap-or-ad#ap",
                hrefLabel: "AP guide",
              },
              {
                label: "AD",
                icon: "swords",
                tone: "accent",
                items: [
                  "TFT_Item_InfinityEdge",
                  "TFT_Item_LastWhisper",
                  "TFT_Item_GuinsoosRageblade",
                  "TFT_Item_RunaansHurricane",
                ],
                text: "Sword or Bow: Infinity Edge, Last Whisper, Guinsoo's, Kraken's Fury. Follow the AD flex guide.",
                href: "/guides/opener-ap-or-ad#ad",
                hrefLabel: "AD guide",
              },
              {
                label: "TANK",
                icon: "shield",
                items: [
                  "TFT_Item_GargoyleStoneplate",
                  "TFT_Item_WarmogsArmor",
                  "TFT_Item_Crownguard",
                  "TFT_Item_Redemption",
                ],
                text: "Chain, Cloak or Belt with no damage pair: slam a tank item and keep both sides open.",
              },
              {
                label: "FLEX",
                icon: "layers",
                tone: "good",
                items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_PowerGauntlet"],
                text: "Guinsoo's and Striker's Flail fit AP and AD. Slam one and decide at 3-2.",
              },
            ],
          },
        ],
      },
      {
        id: "sample",
        heading: "What the item sample says",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "GARGOYLE",
                icon: "chart",
                text: "**Measured:** 34,634 boards, 51.5% top 4, 4.41 avg (n=44,353 copies). Most-played completed item in the sample.",
              },
              {
                label: "SHOJIN",
                icon: "chart",
                text: "**Measured:** 23,164 boards, 55.1% top 4, 4.21 avg (n=27,966). On Ahri: 3,111 boards, 52.8% top 4 (n=3,249).",
              },
              {
                label: "JEWELED",
                icon: "chart",
                text: "**Measured:** 21,746 boards, 54.6% top 4, 4.26 avg (n=26,002). On Ahri: 4,166 boards, 50.7% top 4 (n=4,233).",
              },
              {
                label: "INFINITY",
                icon: "chart",
                text: "**Measured:** 18,638 boards, 52.5% top 4, 4.35 avg (n=20,887). On Vayne: 2,429 boards, 54.2% top 4 (n=2,437).",
              },
              {
                label: "WARNING",
                icon: "info",
                tone: "bad",
                text: "**Correlation only.** Completed items sit on stronger boards. Do not read a top-4 rate as the item winning games.",
              },
            ],
          },
        ],
      },
      {
        id: "holders",
        heading: "Who holds it before the carry",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "HOLDER",
                icon: "users",
                units: ["SET19_annie", "SET19_lucian"],
                text: "Put early AP items on a ranged caster you will sell; put early AD items on a ranged physical holder you will sell.",
              },
              {
                label: "MOVE",
                icon: "arrow",
                text: "Sell the holder at 8 and move the item to the real carry. Never leave three components on a one-cost you will cut.",
              },
              {
                label: "FRONT",
                icon: "shield",
                text: "Once the carry has two items and the tank has two, build utility: shred or anti-heal before a third damage item.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "comps-at-8-19-1c",
    title: "Best level-8 boards in 19.1c, measured",
    dek: `${ARCHIVE} This table compares level-8 boards in the 15 December 2026 snapshot.`,
    answers: "Which level-8 boards performed best in that sample?",
    setNumber: 19,
    patch: "19.1c",
    category: "Comps",
    readingMinutes: 5,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Play the board your items and copies open:** Kayle, Vayne/Pyke or Aurora.",
      "**Check n before the rate.** A high win rate on a small sample is not a safe climb.",
      "**Check pick rate for contest:** Vayne/Pyke and Ahri are the most contested boards.",
    ],
    stats: {
      scope: "Swiftstriker Kayle · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "3,243", detail: "Swiftstriker Kayle boards" },
        { label: "Avg place", value: "4.16", detail: "best supported Fast 8" },
        { label: "Top 4", value: "57.2%", detail: "n=3,243" },
        { label: "Win rate", value: "10.3%", detail: "n=3,243" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: average place, top-4, win rate and pick share, each with n. Source letters: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools, as published.",
    judgement:
      "Which board to pick at 8, how to weigh the source letters, and the pivot advice.",
    counterCase:
      "Low-n boards look better than they are: Smeech Operator has the highest win rate (23.7%, n=278) and the lowest pick rate (0.6%). Classic Jhin sits at 5.05 avg and 38.6% top 4 (n=448), so a high letter is not a safe default.",
    mistakes: [
      "Reading win rate without n: Smeech's 23.7% comes from n=278.",
      "Treating Classic Jhin's letter as a safe board: 38.6% top 4 on n=448.",
      "Forcing Ahri when two players are already on it.",
      "Comparing boards with very different n without checking pick rate.",
      "Playing a Fast-9 board at 8: Gu Feng needs level 9.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "swiftstriker-kayle",
      "juggernaut-vayne-pyke",
      "rock-aurora",
      "choreographer-ahri",
      "gu-feng-fast-9",
      "goth-baddie",
      "smeech-operator",
      "classic-jhin",
    ],
    sections: [
      {
        id: "top",
        heading: "The measured boards",
        blocks: [
          basics("/guides/reading-a-tier-list#sample", "How to check the sample size"),
          {
            kind: "comps",
            items: [
              {
                slug: "swiftstriker-kayle",
                when: "At 8",
                note: "**Measured:** 4.16 avg, 57.2% top 4, 10.3% win, 7.5% pick (n=3,243). **Judgement:** best supported Fast 8 board; opens from Guinsoo's + AP items.",
              },
              {
                slug: "juggernaut-vayne-pyke",
                when: "At 8",
                note: "**Measured:** 4.43 avg, 52.6% top 4, 8.7% win, 13.4% pick (n=5,806). **Judgement:** most-played board; strong when Vayne and Pyke are open.",
              },
              {
                slug: "rock-aurora",
                when: "At 8",
                note: "**Measured:** 4.33 avg, 54.8% top 4, 12.5% win, 6.0% pick (n=2,577). **Judgement:** lower contest; good second AP board when Ahri is gone.",
              },
              {
                slug: "gu-feng-fast-9",
                when: "At 9",
                note: "**Measured:** 4.06 avg, 57.1% top 4, 18.7% win, 2.1% pick (n=925). **Judgement:** only from a healthy Fast 9, not an 8 roll.",
              },
              {
                slug: "goth-baddie",
                when: "At 9",
                note: "**Measured:** 4.28 avg, 52.5% top 4, 23.6% win, 2.3% pick (n=999). **Judgement:** Fast-9 Zeri/Smeech cap.",
              },
              {
                slug: "smeech-operator",
                when: "At 9",
                note: "**Measured:** 4.60 avg, 44.2% top 4, 23.7% win, 0.6% pick (n=278). **Judgement:** high roll, thin sample.",
              },
              {
                slug: "classic-jhin",
                when: "At 8",
                note: "**Measured:** 5.05 avg, 38.6% top 4, 13.2% win, 1.0% pick (n=448). **Judgement:** below-average sample; not a safe default.",
              },
              {
                slug: "max-heartsteel-cap",
                when: "At 8",
                note: "**Measured:** 5.06 avg, 38.4% top 4, 4.8% win, 1.2% pick (n=523). **Judgement:** only from a Heartsteel opener.",
              },
            ],
          },
        ],
      },
      {
        id: "ap-ad",
        heading: "AP or AD at 8?",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "AP",
                icon: "flask",
                text: "**Choreographer Ahri** (n=4,991): 4.66 avg, 47.2% top 4, 11.3% win. Most-played AP board; contested.",
              },
              {
                label: "AP",
                icon: "flask",
                tone: "good",
                text: "**Swiftstriker Kayle** (n=3,243): 4.16 avg, 57.2% top 4, 10.3% win. Best supported AP top-4 sample.",
              },
              {
                label: "AD",
                icon: "swords",
                text: "**Juggernaut Pyke** (n=5,806): 4.43 avg, 52.6% top 4, 8.7% win. Shares Guinsoo's with AP.",
              },
              {
                label: "MIXED",
                icon: "layers",
                text: "**Classical Vladimir** (n=3,027): 4.54 avg, 48.1% top 4, 12.7% win. Play when Rod and Sword items split.",
              },
            ],
          },
        ],
      },
      {
        id: "read",
        heading: "How to read the numbers",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "N FIRST",
                icon: "chart",
                text: "Under 1,000 games, read the direction only; decimals move on one lobby.",
              },
              {
                label: "PICK",
                icon: "users",
                text: "High pick means contest: Vayne/Pyke 13.4% and Ahri 11.5% of boards; Aurora 6.0% is easier to hit.",
              },
              {
                label: "AVG",
                icon: "target",
                text: "Top 4 is the climbing stat; win rate is the ceiling. Ahri wins 11.3% with 47.2% top 4; Goth Baddie wins 23.6% with 52.5%.",
              },
            ],
          },
        ],
      },
      {
        id: "board",
        heading: "Sample level-8 board",
        blocks: [
          {
            kind: "board",
            board: {
              compSlug: "swiftstriker-kayle",
              title: "Swiftstriker Kayle · level 8 on 4-2",
              note: "Target: Kayle and Locke two-star, Yorick holding the front, roll to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "how-to-play-choreographer-ahri",
    title: "Choreographer Ahri: the level-8 AP board",
    dek: `${ARCHIVE} This AP example paired Ahri with Garen and Leona.`,
    answers: "How do I play Choreographer Ahri at level 8?",
    setNumber: 19,
    patch: "19.1c",
    category: "Comps",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam Rod/Tear items by 2-2** and play the strongest AP opener.",
      "**Level 8 on 4-2** with 30+ gold and roll for Ahri and Garen.",
      "**Stop at 20 gold.** Pivot to Kayle or Aurora if Ahri is contested.",
    ],
    stats: {
      scope: "Choreographer Ahri · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "4,991", detail: "Ahri boards" },
        { label: "Avg place", value: "4.66", detail: "n=4,991" },
        { label: "Top 4", value: "47.2%", detail: "n=4,991" },
        { label: "Win rate", value: "11.3%", detail: "11.5% pick share" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: 4,991 Ahri boards, 4.66 avg, 47.2% top 4, 11.3% win, 11.5% pick. Board entity stats, 50,381 boards, computed 15 Dec 2026 15:51: Ahri item samples with boards. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement:
      "Item order, level timing, positioning, pivots, mistakes and the sample board.",
    counterCase:
      "If two or more players are on Ahri, or you have only one Ahri copy at 4-2 with a dry roll, play Swiftstriker Kayle or Rock Aurora instead. Ahri's measured 47.2% top 4 is below Kayle's 57.2% on n=3,243.",
    mistakes: [
      "Itemising Alune before Ahri.",
      "Rolling at 7 for Ahri; the four-cost pool is at 8.",
      "Going 9 with a one-star Ahri and 20 gold.",
      "Playing Ahri into two Ahri players.",
      "Putting Garen in the back row because he is a two-cost.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "choreographer-ahri",
      "swiftstriker-kayle",
      "rock-aurora",
      "classical-vladimir",
    ],
    sections: [
      {
        id: "plan",
        heading: "The plan in five rows",
        blocks: [
          basics("/guides/opener-ap-or-ad#ap", "How to move spell items to Ahri"),
          {
            kind: "rows",
            items: [
              {
                label: "WHAT",
                icon: "target",
                tone: "accent",
                text: "Ahri two-star with three items behind Garen, Leona and K'Sante, with Alune as the second caster.",
              },
              {
                label: "ITEMS",
                icon: "swords",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_PowerGauntlet"],
                text: "Ahri: Jeweled Gauntlet + Spear of Shojin + Striker's Flail or Rabadon's.",
              },
              {
                label: "TIMING",
                icon: "clock",
                text: "Level 4 on 2-1, 6 on 3-2, 7 on 3-5, **8 on 4-2 with 30+ gold.**",
              },
              {
                label: "ROLL",
                icon: "coin",
                tone: "accent",
                text: "Roll at 8 until Ahri and Garen are two-star, then stop at 20 gold.",
              },
              {
                label: "PIVOT",
                icon: "arrow",
                text: "Ahri contested or missing: move to **Swiftstriker Kayle** or **Rock Aurora** and keep the AP items.",
              },
            ],
          },
        ],
      },
      {
        id: "items",
        heading: "Items, with the measured Ahri sample",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "JEWELED",
                icon: "flask",
                items: ["TFT_Item_JeweledGauntlet"],
                text: "**Measured:** on 4,166 Ahri boards, 50.7% top 4, 4.49 avg (n=4,233). **Judgement:** first item.",
              },
              {
                label: "SHOJIN",
                icon: "flask",
                items: ["TFT_Item_SpearOfShojin"],
                text: "**Measured:** on 3,111 Ahri boards, 52.8% top 4, 4.36 avg (n=3,249). **Judgement:** mana item; build second.",
              },
              {
                label: "FLAIL",
                icon: "swords",
                items: ["TFT_Item_PowerGauntlet"],
                text: "**Measured:** on 1,319 Ahri boards, 52.5% top 4, 4.46 avg (n=1,322). **Judgement:** third item or Rabadon's.",
              },
              {
                label: "GAREN",
                icon: "shield",
                items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_WarmogsArmor", "TFT_Item_SteraksGage"],
                text: "**Judgement:** Garen takes two tank items; Gargoyle and Warmog's are the common pair.",
              },
            ],
          },
        ],
      },
      {
        id: "board",
        heading: "Level-8 board",
        blocks: [
          {
            kind: "board",
            board: {
              compSlug: "choreographer-ahri",
              title: "Choreographer Ahri · level 8 on 4-2",
              note: "Target: Ahri and Alune two-star, Garen and Leona on the front, roll to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
      {
        id: "tempo",
        heading: "Tempo and pivots",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "2-1", icon: "arrow", text: "Level 4. Slam one AP item by 2-2." },
              { label: "3-2", icon: "arrow", text: "Level 6. Keep 30+ gold; do not roll." },
              { label: "4-2", icon: "coin", tone: "accent", text: "Level 8. Roll to 20 gold for Ahri and Garen." },
              {
                label: "MISS",
                icon: "arrow",
                tone: "bad",
                text: "No Ahri copies after the roll: take the first two-star AP carry and pivot to Kayle or Aurora at 8.",
              },
              {
                label: "5-1",
                icon: "star",
                text: "Level 9 only with 50+ gold and 60+ health. Otherwise stay 8 and upgrade.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "how-to-play-juggernaut-vayne-pyke",
    title: "Juggernaut Pyke: the level-8 AD board",
    dek: `${ARCHIVE} This AD example paired Vayne and Pyke behind Zac.`,
    answers: "How do I play Juggernaut Vayne and Pyke at level 8?",
    setNumber: 19,
    patch: "19.1c",
    category: "Comps",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam Guinsoo's or Last Whisper by 2-2** and play the strongest AD opener.",
      "**Level 8 on 4-2** with 30+ gold and roll for Vayne and Pyke.",
      "**Stop at 20 gold.** If Vayne/Pyke is contested, pivot to Kayle or Aurora.",
    ],
    stats: {
      scope: "Juggernaut Pyke · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "5,806", detail: "Vayne/Pyke boards" },
        { label: "Avg place", value: "4.43", detail: "n=5,806" },
        { label: "Top 4", value: "52.6%", detail: "n=5,806" },
        { label: "Win rate", value: "8.7%", detail: "13.4% pick share" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: 5,806 boards, 4.43 avg, 52.6% top 4, 8.7% win, 13.4% pick. Board entity stats, 50,381 boards, computed 15 Dec 2026 15:51: Vayne and Pyke item samples. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement:
      "Item priority, level timing, positioning, pivots and the sample board.",
    counterCase:
      "The board is contested: 13.4% of boards in our sample play it. If two players are on Vayne/Pyke and you have one copy at 4-2, play Swiftstriker Kayle or Rock Aurora instead.",
    mistakes: [
      "Building Guinsoo's for Jhin instead of Vayne.",
      "Rolling at 7 for Vayne or Pyke; the pool is at 8.",
      "Skipping Pyke's defensive item.",
      "Level 9 with a one-star Vayne.",
      "Ignoring the contest count at 4-2.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "juggernaut-vayne-pyke",
      "swiftstriker-kayle",
      "rock-aurora",
      "classic-jhin",
    ],
    sections: [
      {
        id: "plan",
        heading: "The plan in five rows",
        blocks: [
          basics("/guides/opener-ap-or-ad#ad", "Who holds items while you look for Vayne?"),
          {
            kind: "rows",
            items: [
              {
                label: "WHAT",
                icon: "target",
                tone: "accent",
                text: "Vayne and Pyke two-star with three items behind Zac, Olaf and Yorick.",
              },
              {
                label: "ITEMS",
                icon: "swords",
                items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_LastWhisper", "TFT_Item_RunaansHurricane"],
                text: "Vayne: Guinsoo's + Kraken's Fury + Last Whisper. Pyke: Edge of Night or Hand of Justice + one damage item.",
              },
              {
                label: "TIMING",
                icon: "clock",
                text: "Level 4 on 2-1, 6 on 3-2, 7 on 3-5, **8 on 4-2 with 30+ gold.**",
              },
              {
                label: "ROLL",
                icon: "coin",
                tone: "accent",
                text: "Roll at 8 until Vayne and Pyke are two-star, then stop at 20 gold.",
              },
              {
                label: "PIVOT",
                icon: "arrow",
                text: "Vayne contested or missing: keep the AD items and play **Classic Jhin**, **Kayle** or **Aurora**.",
              },
            ],
          },
        ],
      },
      {
        id: "items",
        heading: "Items, with the measured Vayne and Pyke samples",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "GUINSOO",
                icon: "swords",
                items: ["TFT_Item_GuinsoosRageblade"],
                text: "**Measured:** on 5,669 Vayne boards, 52.5% top 4, 4.43 avg (n=5,804). **Judgement:** first item.",
              },
              {
                label: "KRAKEN",
                icon: "swords",
                items: ["TFT_Item_RunaansHurricane"],
                text: "**Measured:** on 3,337 Vayne boards, 55.2% top 4, 4.30 avg (n=3,615). **Judgement:** second item.",
              },
              {
                label: "LAST WHISPER",
                icon: "swords",
                items: ["TFT_Item_LastWhisper"],
                text: "**Measured:** on 2,801 Vayne boards, 52.9% top 4, 4.40 avg (n=2,802).",
              },
              {
                label: "PYKE",
                icon: "swords",
                items: ["TFT_Item_GuardianAngel", "TFT_Item_UnstableConcoction"],
                text: "**Measured:** Edge of Night on 1,643 Pyke boards, 67.3% top 4, 3.76 avg (n=1,644); Hand of Justice on 1,072 boards, 71.5% top 4 (n=1,134). **Judgement:** Pyke takes one defensive and one damage item.",
              },
              {
                label: "ZAC",
                icon: "shield",
                items: ["TFT_Item_GargoyleStoneplate", "TFT_Item_Redemption", "TFT_Item_WarmogsArmor"],
                text: "**Judgement:** Zac gets the tank items; Gargoyle and Spirit Visage first.",
              },
            ],
          },
        ],
      },
      {
        id: "board",
        heading: "Level-8 board",
        blocks: [
          {
            kind: "board",
            board: {
              compSlug: "juggernaut-vayne-pyke",
              title: "Juggernaut Pyke · level 8 on 4-2",
              note: "Target: Vayne and Pyke two-star, Zac on the front, roll to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
      {
        id: "tempo",
        heading: "Tempo and pivots",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "2-1", icon: "arrow", text: "Level 4. Slam one AD item by 2-2." },
              { label: "3-2", icon: "arrow", text: "Level 6. Keep 30+ gold; do not roll." },
              { label: "4-2", icon: "coin", tone: "accent", text: "Level 8. Roll to 20 gold for Vayne and Pyke." },
              {
                label: "CONTEST",
                icon: "users",
                tone: "bad",
                text: "Two or more Vayne/Pyke players: move to Classic Jhin or Kayle before rolling deep.",
              },
              {
                label: "5-1",
                icon: "star",
                text: "Level 9 only with 50+ gold and 60+ health. Otherwise stay 8 and upgrade.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "fast-8-9-mistakes",
    title: "Five mistakes in fast 8/9",
    dek: `${ARCHIVE} Five examples show how a Fast 8 or Fast 9 plan could go wrong.`,
    answers: "What are the five mistakes that lose fast 8/9 games most often?",
    setNumber: 19,
    patch: "19.1c",
    category: "Basics",
    readingMinutes: 4,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Fix the order:** slam one item, level on curve, roll at 8, stop at 20 gold.",
      "**Do not go 9** without 50+ gold and 60+ health.",
      "**Check n before the rate**; a small sample is not a safe climb.",
    ],
    stats: {
      scope: "19.1 crawl scope · 19.1 ladder games · 19.1c rules · 6,263 matches · 50,037 player-games · 43,240 comp boards",
      items: [
        { label: "Matches crawled", value: "6,263", detail: "patch 19.1 window · EUW + KR" },
        { label: "Player-games", value: "50,037", detail: "all eight players per match" },
        { label: "Ended at 9+", value: "48.8%", detail: "24,395 of 50,037 · 9, 10 or 11" },
        { label: "Top 4 at level 9", value: "69.4%", detail: "n=19,863 · survivorship, not proof" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. comp_stats 43,240 boards (Master+, EUW + KR, computed 15 Dec 2026 15:39) and 50,037 player-games in 6,263 matches (computed 15 Dec 2026 15:51). Examples quote n with every rate. Source lines: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, MID.GG, Mobalytics, lolchess and tactics.tools.",
    judgement: "The list of mistakes and every fix.",
    counterCase:
      "If you are 90 health with 60 gold at 4-2 and a two-star board, pushing 9 is not a mistake; it is the correct play. Rules of thumb break when the game is already won.",
    mistakes: [
      "**Rolling too early:** at 6 or 7 for a four-cost. The pool is at 8.",
      "**Leveling too late:** arriving at 4-2 under 30 gold. Level 5 on 2-5, 6 on 3-2, 7 on 3-5.",
      "**Forcing a contested board:** count copies and players, then pivot to the open side.",
      "**Greeding 9:** level 9 with a one-star carry and 20 gold. Stay 8 and roll to 20.",
      "**Reading small n:** a 23.7% win rate on n=278 is not a safe climb.",
    ],
    sources: SET19_SOURCES,
    compSlugs: [
      "choreographer-ahri",
      "juggernaut-vayne-pyke",
      "swiftstriker-kayle",
      "gu-feng-fast-9",
      "classic-jhin",
    ],
    sections: [
      {
        id: "fix",
        heading: "The fix in one line",
        blocks: [
          basics("/guides/roll-or-level#bad-rolls", "What to do after missing your upgrades"),
          {
            kind: "rows",
            items: [
              {
                label: "ORDER",
                icon: "check",
                tone: "good",
                text: "**Slam one item by 2-2, level on curve, roll at 8 to 20 gold, go 9 only from strength.**",
              },
              {
                label: "CHECK",
                icon: "target",
                text: "Before every roll, name the unit you are rolling for and the gold floor you will stop at.",
              },
            ],
          },
        ],
      },
      {
        id: "samples",
        heading: "What the mistakes cost in our sample",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "choreographer-ahri",
                when: "Contested",
                note: "**Measured:** 4.66 avg, 47.2% top 4, 11.3% win, 11.5% pick (n=4,991). **Judgement:** forcing Ahri into two Ahri players is the contest mistake.",
              },
              {
                slug: "swiftstriker-kayle",
                when: "Best top 4",
                note: "**Measured:** 4.16 avg, 57.2% top 4, 10.3% win, 7.5% pick (n=3,243). **Judgement:** the open AP board when Ahri is gone.",
              },
              {
                slug: "juggernaut-vayne-pyke",
                when: "Most played",
                note: "**Measured:** 4.43 avg, 52.6% top 4, 8.7% win, 13.4% pick (n=5,806). **Judgement:** strong, but the contest count matters.",
              },
              {
                slug: "gu-feng-fast-9",
                when: "Fast 9",
                note: "**Measured:** 4.06 avg, 57.1% top 4, 18.7% win, 2.1% pick (n=925). **Judgement:** do not roll 8 for this; go 9 only from 70+ health.",
              },
              {
                slug: "classic-jhin",
                when: "Small n",
                note: "**Measured:** 5.05 avg, 38.6% top 4, 13.2% win, 1.0% pick (n=448). **Judgement:** a letter is not a safe board when the sample is below average.",
              },
            ],
          },
        ],
      },
      {
        id: "review",
        heading: "Review one round",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "GOLD",
                icon: "coin",
                text: "What was my gold at 4-2? Under 30 means the level curve was late.",
              },
              {
                label: "LEVEL",
                icon: "arrow",
                text: "Did I roll at 6 or 7? Was the roll for a four-cost that is not in the pool yet?",
              },
              {
                label: "BOARD",
                icon: "users",
                text: "Did I pivot when the carry was contested, or did I roll dry into two other players?",
              },
            ],
          },
        ],
      },
    ],
  },
];
