import type { Guide, GuideCategory } from "./types";
import { guides191c } from "./guides-191c";

/**
 * LONG-FORM GUIDES — written 2026-11-15.
 *
 * These follow docs/guide-standard.md: every claim is either measured or judgement
 * and the page says which, every guide names one situation in which it is wrong,
 * and none of them carries a stats payload — a guide whose value collapses when
 * `comp_stats` is empty is a table with prose around it.
 */
const baseGuides: Guide[] = [
  {
    slug: "reading-a-tier-list",
    title: "How to read a tier list",
    dek: "The letter at the top of every comp page is an average of other sites' letters, printed beside a sample you have to check. Here is how to read ours, and what to ignore.",
    answers: "Is this comp actually good, or does it just look it?",
    setNumber: 19,
    patch: "19.1c",
    category: "Basics",
    readingMinutes: 6,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Read the letter as consensus, not proof.** It is the mean of published tier lists, not a win rate.",
      "**Find n before you trust a rate:** under 100 boards is direction only.",
      "**Use top 4 for climbing and win rate for firsts.** Floor and ceiling are different comps.",
    ],
    stats: {
      scope: "Juggernaut Pyke example · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "5,806", detail: "Juggernaut Pyke boards" },
        { label: "Avg place", value: "4.43", detail: "n=5,806" },
        { label: "Top 4", value: "52.6%", detail: "n=5,806" },
        { label: "Win rate", value: "8.7%", detail: "13.4% pick share" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. The example stat cards quote our crawl comp_stats (Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39). The guide quotes no other measured numbers; the tier letters are averages of published lists, cited as sources, not measurements.",
    judgement:
      "The tier letters (averaged from the published tier lists), positioning, roll timing, and every recommendation on a comp page.",
    counterCase:
      "If you play below Diamond, this is mostly the wrong lens. The mistakes that decide those lobbies happen before comp choice matters — a strong board played badly loses to a mediocre board played well — and a tier list says nothing about either. The second case is a first-place bet: the ordering below deliberately favours the safe comp, so it is biased against the answer you want. Read win rate instead and ignore the order.",
    mistakes: [
      "Treating an S letter as a win rate.",
      "Reading a rate with no n, or with n under 100.",
      "Comparing average place across comps with very different sample sizes.",
      "Ignoring the source disagreement behind the letter.",
      "Playing a ceiling comp from 40 health.",
    ],
    // Every comp page prints a consensus letter and a sample, so this guide is the
    // method behind each of them.
    compSlugs: [
      "riftbeast-brambleback",
      "zyra-sprykin",
      "vanguard-alune",
      "maokai-draven",
      "adaptor-master-yi",
      "invoker-teemo",
      "solar-karma-reroll",
      "ahri-spellweavers",
      "elderwood-ezreal",
      "defender-rengar",
    ],
    sections: [
      {
        id: "letter",
        heading: "The letter is not a measurement",
        blocks: [
          {
            kind: "paragraph",
            text: "The letter on a comp page here is not ours. It is the mean of the published tier lists that cover the comp: S and S+ become 4, A becomes 3, B is 2, C is 1, D is 0, and a comp needs at least two sources before it is lettered at all. Every source's letter is printed next to the score, so the arithmetic can be audited instead of trusted.",
          },
          {
            kind: "paragraph",
            text: "So the letter tells you what a group of sites currently think. What it cannot tell you is whether any of them measured anything — some publish a rating with no sample behind it, and the same board travels under different names from one list to the next. Read the letter as a map of consensus, not as a result.",
          },
        ],
      },
      {
        id: "sample",
        heading: "Find the n before you read the rate",
        blocks: [
          {
            kind: "paragraph",
            text: "Every rate on this site prints the number of boards it came from. That is not decoration: top-4 over 40 boards moves several points on a single game, and top-4 over 4,000 barely moves at all. The distance between those two readings is the whole argument.",
          },
          {
            kind: "list",
            items: [
              "Under about 100 boards, read the direction and nothing else. The decimal is noise.",
              "In the hundreds, the rate is real, but one hot lobby can still move it.",
              "In the thousands, the number will survive next week's crawl.",
            ],
          },
          {
            kind: "paragraph",
            text: "It is also why the tier list is ordered by the Wilson 95% lower bound of the top-4 rate rather than the raw rate. A 40-board comp cannot outrank a 5,000-board one on a lucky week. That tilts the list towards the boring answer, on purpose.",
          },
        ],
      },
      {
        id: "floor-ceiling",
        heading: "Floor and ceiling are different comps",
        blocks: [
          {
            kind: "paragraph",
            text: "A tier letter is a claim about the ceiling. Two comps near the top of our own list are not the same product: one finishes at level 7 and wins by being ready before the lobby, the other is a health-management comp that reaches level 9 and converts those games into top-4s. Both are lettered S. Only one of them is right for you at 40 health.",
          },
          {
            kind: "paragraph",
            text: "Before you follow a letter, ask what it is claiming. A comp that top-4s from behind is a climbing comp — it does not need you to be ahead, it needs you to not be dead. A comp that only wins from ahead is a tournament comp: it needs the health you spent in stage 2. Playing the second one from 40 health is how you lose slowly while feeling certain you made the correct choice.",
          },
        ],
      },
      {
        id: "disagreement",
        heading: "Read the disagreement, not the average",
        blocks: [
          {
            kind: "paragraph",
            text: "The sites disagree, and the mean hides it. Where one source has a comp at B and seven have it at A or S, the interesting fact is not the score — it is that a source with a different method reached the opposite conclusion. The spread is the information; the average is only the summary of it.",
          },
          {
            kind: "paragraph",
            text: "Names matter for the same reason. The same board can travel under different names depending on who published it. A name match would count one comp several times and multiply its apparent support. Where we pooled a board, the published name is printed beside each letter so you can see which site meant what.",
          },
        ],
      },
      {
        id: "labels",
        heading: "What is measured here, and what is not",
        blocks: [
          {
            kind: "paragraph",
            text: "Measured: average placement, top-4, win rate, pick rate, contested-ness, and the size of every sample. Those come from full eight-player matches crawled from the EUW and KR ladders, and they carry their n wherever they appear.",
          },
          {
            kind: "paragraph",
            text: "Judgement: which comp to play, where each unit stands, when to roll, and what beats what. Positioning is authored — the match payload carries no board coordinates, so any site showing you a “most common position” is inferring it from array order or replacing it with taste. Augment advice here is ordered by category and never scored, because the corpus for this set has no augment rows to score. When a page states one of those as measured, treat it as a bug.",
          },
        ],
      },
    ],
  },
  {
    slug: "roll-or-level",
    title: "When to roll and when to level",
    dek: "One decision decides more games than the comp you pick, and almost nobody writes down the number they make it with. Here is the order to think about it, and the gold floors we use.",
    answers: "Do I spend gold on a level, or on rolling?",
    setNumber: 19,
    patch: "19.1c",
    category: "Leveling",
    readingMinutes: 5,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Level when the extra slot is worth more than the units you would roll for.**",
      "**Roll at 8 on 4-2 when your board is weak; stop at 20 gold.**",
      "**At 40 health and 30 gold, roll and take the top 4.**",
    ],
    stats: {
      scope: "19.1 crawl end states · 19.1 ladder games · 19.1c rules · 50,037 player-games · 6,263 matches",
      items: [
        { label: "Ended at level 8", value: "18,735", detail: "32.4% top 4 · 5.39 avg place" },
        { label: "Ended at level 9", value: "19,863", detail: "69.4% top 4 · 3.58 avg place" },
        { label: "Gold left at 8", value: "11.6", detail: "average gold unspent" },
        { label: "Gold left at 9", value: "6.4", detail: "average gold unspent" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. The stat cards come from 50,037 player-games in the 6,263 patch 19.1 matches we crawled. The roll timing, gold floors and health thresholds below are judgement.",
    judgement:
      "All of it — roll timing, gold floors and health thresholds. Written from games at Master and above on EUW.",
    counterCase:
      "In a slow lobby, or on a patch where a reroll comp is dominant, the correct play is often to sit at 6 and roll for three-stars, and none of the floors below apply. And if you have never tracked your gold at 4-2, the specific numbers matter far less than the habit of having one.",
    mistakes: [
      "Rolling and leveling in the same round, then arriving at 4-2 with neither.",
      "Rolling at 6 for a four-cost that is not in the pool yet.",
      "Leveling to 8 from 30 health with no gold to roll.",
      "Rolling for a three-star four-cost at 8.",
      "Treating a comp's average game as your game without checking your health.",
    ],
    // The comps whose plan turns on one gold decision: a level-9 payoff, a slow roll
    // that must not level, and the boards that roll at 7 rather than 8.
    compSlugs: [
      "riftbeast-brambleback",
      "zyra-sprykin",
      "vanguard-alune",
      "invoker-teemo",
      "defender-rengar",
    ],
    sections: [
      {
        id: "rule",
        heading: "The rule, before the detail",
        blocks: [
          {
            kind: "paragraph",
            text: "Level when the extra slot is worth more than the units you would find by rolling. Roll when the units you need are already in the pool at the level you are on and the board is dying. Every other case is one of those two with a reason attached.",
          },
          {
            kind: "paragraph",
            text: "The failure mode is doing both: half a level, half a roll, and arriving at 4-2 with a board that is neither upgraded nor a level ahead of the lobby. Pick one per round and commit. The cost of the wrong call is a placement; the cost of both is the game.",
          },
        ],
      },
      {
        id: "curve",
        heading: "Stage 2 and 3: buy the curve, hold the gold",
        blocks: [
          {
            kind: "paragraph",
            text: "The default curve is level 4 on 2-1, 5 on 2-5, 6 on 3-2. It exists because early levels are what hold your health without spending the gold you need at 4-2, and because a two-star one-cost in stage 2 is the cheapest board strength in the game.",
          },
          {
            kind: "list",
            items: [
              "Slam the item on 2-1 or 2-2. A component on the bench is not a decision you can postpone — the unit it belongs to may never arrive.",
              "Roll at 6 only when one upgrade flips a losing streak into a winning one, and stop with 10 gold. A deep roll at 6 is a commitment to a level-7 comp.",
              "3-2 is a level, not a board. If you are winning, take the level and keep the streak; if you are not, take the level and treat stage 3 as a health stage.",
            ],
          },
          {
            kind: "paragraph",
            text: "By 4-1 you should be able to answer one question: which level does this board finish on? A comp that finishes at 7 should not be racing to 9, and a comp that finishes at 9 should not be rolled for at 8.",
          },
        ],
      },
      {
        id: "decision",
        heading: "The 4-2 decision",
        blocks: [
          {
            kind: "paragraph",
            text: "There are two positions at 4-2 and they are different games: level 8 with 30 gold and 60 health, or level 7 with 50 gold and 40 health. Any guide that gives you one instruction for both is giving you the wrong instruction for one of them.",
          },
          {
            kind: "paragraph",
            text: "At 8 with 30 gold, roll until every unit on the board is two-star or is a trait body you have decided not to upgrade, then stop at 10 gold. That floor is not superstition: interest and the units you find while levelling pay for the rest of the game, and a board at 0 gold cannot buy the last upgrade it sees.",
          },
          {
            kind: "paragraph",
            text: "At 7 with 40 health, you are not going to 8 to stabilise. Stabilising at 7 with 30 gold buys a placement; going 8 with no gold buys sixth. Roll at 7 and take the top-4 the lobby is offering you.",
          },
        ],
      },
      {
        id: "budget",
        heading: "Health is the level budget, gold is the roll budget",
        blocks: [
          {
            kind: "paragraph",
            text: "Track the two resources separately instead of adding them up. 60 health and 20 gold is a levelling position: you can afford to be patient because you are not about to die. 30 health and 60 gold is a rolling position: you have the gold to fix the board and no time left to spend it.",
          },
          {
            kind: "paragraph",
            text: "The mistake is using the wrong resource in both cases — levelling from 30 health because “level 8 is the plan”, or rolling at 60 health because a unit is one copy short. A comp's plan is written for its average game. Your health tells you which game you are actually in.",
          },
        ],
      },
      {
        id: "bad-rolls",
        heading: "The rolls you should not take",
        blocks: [
          {
            kind: "paragraph",
            text: "Rolling at 8 for a three-star four-cost is the most expensive way to finish sixth: the odds are against you, the payoff is one unit, and the gold is worth two levels in the games where you are behind.",
          },
          {
            kind: "paragraph",
            text: "The other roll not to take is the structural one. If the board's win condition is a five-cost at level 9, no amount of rolling at 8 produces it — you are not unlucky, you are rolling for a unit that is not in your pool yet. Decide which of the two boards you are building before you start spending.",
          },
        ],
      },
    ],
  },
  {
    slug: "gold-income",
    title: "What a round of gold actually buys",
    dek: "Interest, streaks and XP are three ways of turning the same gold into a different board. Here is what each one pays, and the two numbers to check at 4-2.",
    answers: "Where is my gold going, and what is it buying?",
    setNumber: 19,
    patch: "19.1c",
    category: "Economy",
    readingMinutes: 7,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Interest pays 1 gold per 10 held, capped at 5 at 50.**",
      "**Break 50 at 4-2** to hit level 8 with 30+ gold.",
      "**Do not buy a loss streak with health** you need for levels.",
    ],
    stats: {
      scope: "19.1 crawl scope · 19.1 ladder games · 19.1c rules · 6,263 matches · 50,037 player-games",
      items: [
        { label: "Matches crawled", value: "6,263", detail: "patch 19.1 window" },
        { label: "Player-games", value: "50,037", detail: "all eight players per match" },
        { label: "Ended at level 8", value: "18,735", detail: "37.4% of player-games" },
        { label: "Ended at level 9+", value: "24,395", detail: "48.8% of player-games" },
      ],
    },
    measured:
      "The mechanics — interest of 1 gold per 10 held capped at 50, streak tiers of 1/2/3, 2 gold a roll, 4 gold for 4 XP — are Riot's rules, not measurements. The stat cards show the size of our 19.1 crawl (6,263 matches, 50,037 player-games; 19.1 ladder games, 19.1c rules, not a 19.1c-only slice).",
    judgement:
      "Every recommendation: when to hold, when to spend, and how to weigh health against gold.",
    counterCase:
      "This is the frame for a standard lobby where the plan is to reach level 8 with gold. In a reroll patch the correct economy is the opposite: you sit at 6 or 7 and roll for three-stars, interest above 50 is money you should already have spent, and a loss streak is a fine place to be because your spike arrives two stages earlier than theirs. The other case is a lobby where everyone is win-streaking — interest is then worth less than the health you saved by rolling, because you will not get the four rounds it needs to pay.",
    mistakes: [
      "Holding 50 with 35 health and calling it econ.",
      "Selling a bench pair to reach 50 and missing the upgrade.",
      "Thinking interest is the main income line; it is capped at 5.",
      "Treating a loss streak as free gold.",
      "Staying above 50 while the board is dying.",
    ],
    sources: [
      { label: "TFTSense — econ guide", href: "https://tftsense.gg/study-hall/tft-economy-guide" },
      { label: "SenseOS — gold, interest and streaks", href: "https://senseos.gg/guides/tft/gold-interest-and-streaks" },
    ],
    compSlugs: ["vanguard-alune", "zyra-sprykin", "riftbeast-brambleback", "defender-rengar"],
    sections: [
      {
        id: "income",
        heading: "The four lines of income",
        blocks: [
          {
            kind: "paragraph",
            text: "Every round pays you from four places: base income, interest on the gold you are holding, a bonus for a win or loss streak, and one gold for winning a player round. The gold hover next to the shop prints all four before you commit to anything, which makes it the cheapest place in the client to learn this.",
          },
          {
            kind: "paragraph",
            text: "Base income is the same for everyone, so it is not a decision. The other three are. Interest is a decision about holding, streak gold is a decision about how strong your board is allowed to be, and the win bonus is the reason a win is worth more than a loss on an identical round.",
          },
        ],
      },
      {
        id: "interest",
        heading: "Interest is a small share of your income, and that is the point",
        blocks: [
          {
            kind: "paragraph",
            text: "Interest pays 1 gold for every 10 you hold, capped at 5 at 50 gold. In a won round at 50 gold you are earning about 5 interest out of roughly 12 total; at 20 gold it is 2 out of 9. Sitting on gold is not the engine it is made out to be.",
          },
          {
            kind: "paragraph",
            text: "What makes it worth caring about is the ceiling, not the average: 5 gold a round for five rounds is 25 gold, which is most of a level-8 roll-down. The other half is the breakpoints. Ending a round on 38 gold pays 3; ending on 40 pays 4. Two gold buys a gold every round for the rest of the stage, so selling a bench unit you are not going to play to reach the next ten is usually correct.",
          },
          {
            kind: "paragraph",
            text: "Above 50, interest stops. That is why “stay above 50” is only half a rule — gold above 50 is doing nothing except waiting to be spent.",
          },
        ],
      },
      {
        id: "level-cost",
        heading: "A level and twenty-eight rolls cost the same",
        blocks: [
          {
            kind: "paragraph",
            text: "A roll is 2 gold. Buying XP is 4 gold for 4 XP, so reaching level 8 on 56 XP costs 56 gold — the same money as 28 rolls. That equivalence is the whole roll-or-level argument in one line: you are never choosing between being strong and being rich, you are choosing which of two purchases the board actually needs.",
          },
          {
            kind: "paragraph",
            text: "The asymmetry is that rolls are paid to the shop and never come back, while XP is paid to a number that stays. That is why the standard answer to “I am not sure” is to buy the level: a bad roll is gone, a level is still there next round.",
          },
        ],
      },
      {
        id: "streaks",
        heading: "Streak gold is paid in health",
        blocks: [
          {
            kind: "paragraph",
            text: "Win streaks and loss streaks pay the same: 1 gold for a run of two to four, 2 at five, 3 at six or more. A win also pays its own gold, which makes a win streak strictly better than the loss streak it replaces. Streak gold is worth the most in stage 2, because the same single gold compounds over more rounds and buys the board you stabilise on at 4-2.",
          },
          {
            kind: "paragraph",
            text: "The trap is treating a loss streak as free income. It is paid for in health, and health is the budget for levels. A five-loss streak that leaves you stabilising at 4-2 on 35 health has bought you gold you can only spend on placements.",
          },
        ],
      },
      {
        id: "benchmark",
        heading: "The only benchmark worth memorising",
        blocks: [
          {
            kind: "paragraph",
            text: "Track two numbers at 4-2, not one: health and gold. Level 8 with 50 gold and 60 health is a game where you choose between pushing 9 and rolling to a finished board. Level 8 with 50 gold and 35 health is the same gold and no choice at all — you roll, you take the top-4, and the level 9 you were saving for was never going to happen.",
          },
          {
            kind: "paragraph",
            text: "If you remember one thing from this page: at 4-2, gold above 30 with health below 40 is a mistake, and health above 60 with gold below 20 is a different mistake. Both are fixable in stage 3. Neither is fixable after the roll-down.",
          },
        ],
      },
    ],
  },
  {
    slug: "positioning-basics",
    title: "Positioning: three jobs and one scout",
    dek: "Rows are the easy part. The hard part is deciding what each fight is asking your board to do, and then moving one hex because of the answer.",
    answers: "Where does each unit stand, and why?",
    setNumber: 19,
    patch: "19.1c",
    category: "Basics",
    readingMinutes: 6,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Front two rows for tanks, back two for ranged carries.**",
      "**Give every unit a job:** tank, carry, or one cast.",
      "**Scout their carry, then move one hex.**",
    ],
    stats: {
      scope: "Rock Aurora example · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "2,577", detail: "Rock Aurora boards" },
        { label: "Avg place", value: "4.33", detail: "n=2,577" },
        { label: "Top 4", value: "54.8%", detail: "n=2,577" },
        { label: "Win rate", value: "12.5%", detail: "6.0% pick share" },
      ],
    },
    measured:
      "Positioning is judgement: the match payload carries no board coordinates, so any claim about where high-elo players stand would be inferred from array order. The example stat cards quote our crawl comp_stats (19.1 ladder games, 19.1c rules, not a 19.1c-only slice; 43,240 boards, computed 15 Dec 2026 15:39).",
    judgement: "All of it: rows, formations, scouting and the review question.",
    counterCase:
      "If the board is twenty gold behind theirs, no formation saves it — positioning decides close fights and does nothing for lost ones. The other case is the reverse of everything above: comps that win by stacking, with adjacency traits or aura items, want the clump, and spreading them for safety is the mistake.",
    mistakes: [
      "Frontlining a ranged carry because its range looks long enough.",
      "Spreading the frontline evenly like a fence.",
      "Keeping the same board every round without scouting.",
      "Moving four units at once instead of fixing the one that died.",
      "Clumping against area damage.",
    ],
    sources: [
      { label: "TFT Ninja — positioning basics", href: "https://tft.ninja/guides/positioning/basics" },
      {
        label: "Blitz — positioning fundamentals",
        href: "https://blitz.gg/tft/articles/tft-positioning-fundamentals-stop-throwing-away",
      },
    ],
    compSlugs: ["ahri-spellweavers", "solar-karma-reroll", "maokai-draven", "adaptor-master-yi"],
    sections: [
      {
        id: "rows",
        heading: "The two-row rule, and why it is not enough",
        blocks: [
          {
            kind: "paragraph",
            text: "Start with the rule that is never wrong: units that want to be hit go in the front two rows, units that want to attack go in the back two. Melee bodies in the back row walk into the fight late and usually alone. A ranged carry in the front row is a free kill.",
          },
          {
            kind: "paragraph",
            text: "Then notice that a board following that rule still loses. It loses to a diver that jumps the furthest unit, to an area spell that catches a clump, and to a carry that never gets in range because its own frontline died first. Rows get you to a functional board. The rest of positioning is answering those three failure modes, one at a time.",
          },
        ],
      },
      {
        id: "jobs",
        heading: "Three jobs, every round",
        blocks: [
          {
            kind: "paragraph",
            text: "Give every unit one of three jobs and the board stops being decoration. That produces a strong side and a weak side, and most players build neither:",
          },
          {
            kind: "list",
            items: [
              "The main tank takes the pressure that matters — not the most damage, the damage in front of their carry.",
              "The carry gets clean damage time. Range means nothing if pathing, crowd control or a dead frontline stops it attacking.",
              "The weak units still cast once. A utility unit that gets touched first does nothing; the same unit one hex back changes a fight.",
            ],
          },
          {
            kind: "paragraph",
            text: "Put the tank and the support you trust on the strong side, and the units that need a few seconds to cast on the weak side. A frontline spread evenly across the board like a fence is the most common way to waste a board you have already paid for.",
          },
        ],
      },
      {
        id: "shapes",
        heading: "Four shapes, and what each one is for",
        blocks: [
          {
            kind: "list",
            items: [
              "Corner: maximum distance from melee, and the enemy has to walk through your frontline to reach it. The worst choice against anything that jumps the furthest target.",
              "Tucked: the carry one hex off the corner with a body beside it. The default answer to divers, and the position most players never try because it looks untidy.",
              "Split: two damage threats in opposite corners so one area spell cannot catch both. Costs the adjacency bonuses some traits want — a trade, not an upgrade.",
              "Spread: everything separated, against area damage and multi-hit spells. Costs frontline integrity, so use it when the clump is what is killing you, not by default.",
            ],
          },
        ],
      },
      {
        id: "range",
        heading: "Range decides the row, not the tier list",
        blocks: [
          {
            kind: "paragraph",
            text: "Melee in the front two rows, ranged in the back two. That is not a stylistic preference; it is what the unit's attack range allows. A four-hex caster on the front row is a body, not a carry, and a melee unit tucked behind the carries is a unit that arrives after the fight is decided.",
          },
          {
            kind: "paragraph",
            text: "The exception is the unit whose job is to die usefully — the tank whose stun has to land before the carry is reachable. That unit belongs in front even when its range says otherwise.",
          },
        ],
      },
      {
        id: "scout",
        heading: "One scout, one hex",
        blocks: [
          {
            kind: "paragraph",
            text: "Open their board before you touch yours. You are looking for something specific: where their carry stands, what frontline is in front of it, and whether anything they have jumps the furthest target. Positioning becomes a skill at the moment it is answering a threat instead of arranging units tidily.",
          },
          {
            kind: "paragraph",
            text: "Then move something, even one hex. A board identical every round gets countered by anyone paying attention, and one hex is often the whole difference against a diver. Late in the game this is the only change you can make between two rounds, which makes it the cheapest improvement on the board.",
          },
        ],
      },
      {
        id: "review",
        heading: "The review question",
        blocks: [
          {
            kind: "paragraph",
            text: "After a loss, ask one question: what killed the carry, and when did that path open? If the answer is “after the side tank died”, fix the shell rather than the carry. If the answer is “one spell hit four units”, spread. If the answer is “the carry walked forward”, check its range and its target access. Three answers, three different fixes — which is why “position better” is not advice.",
          },
        ],
      },
    ],
  },
  {
    slug: "item-economy",
    title: "Items: slam, hold, or regret",
    dek: "An item built on 2-2 fights for the rest of the game. One built in stage 5 fights for four rounds. The whole art is knowing which of those you are doing.",
    answers: "Do I build the item now, or hold the components?",
    setNumber: 19,
    patch: "19.1c",
    category: "Items",
    readingMinutes: 6,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam one completed item by 2-2;** a component on the bench does nothing.",
      "**Tank items are the safest slam;** hold the wrong half of a best-in-slot.",
      "**Count what the recipe leaves behind** before you combine.",
    ],
    stats: {
      scope: "Juggernaut Pyke example · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "5,806", detail: "Juggernaut Pyke boards" },
        { label: "Avg place", value: "4.43", detail: "n=5,806" },
        { label: "Top 4", value: "52.6%", detail: "n=5,806" },
        { label: "Win rate", value: "8.7%", detail: "13.4% pick share" },
      ],
    },
    measured:
      "The item advice here is authored judgement; the example stat cards quote our crawl comp_stats (19.1 ladder games, 19.1c rules, not a 19.1c-only slice; 43,240 boards, Master+, EUW + KR, computed 15 Dec 2026 15:39). Board entity stats now carry item-unit samples, but this guide does not use them to rank items.",
    judgement: "Every slam, hold and priority call below.",
    counterCase:
      "If you are healthy and win-streaking with a comp that caps at 9, holding for best-in-slot is correct and slamming a mediocre item is the mistake, because you have the rounds to spare. The other case is a reroll comp: at 6 with three one-costs to upgrade, a completed item on a unit you will three-star is worth more than any plan for a four-cost you never buy.",
    mistakes: [
      "Holding three components to 4-2.",
      "Building the wrong half of a best-in-slot on a unit you will sell.",
      "Building a third damage item before the frontline has two items.",
      "Leaving components on a two-star one-cost you are about to cut.",
      "Combining without looking at the component the recipe leaves behind.",
    ],
    sources: [
      {
        label: "TFT Ninja — item strategy",
        href: "https://tft.ninja/guides/game-mechanics/items/item-strategy",
      },
      { label: "Bamboo Gaming — items", href: "https://www.bamboogaming.net/tft/items" },
    ],
    compSlugs: ["maokai-draven", "riftbeast-brambleback", "ahri-spellweavers", "solar-karma-reroll"],
    sections: [
      {
        id: "rounds",
        heading: "The value of an item is the rounds it fights",
        blocks: [
          {
            kind: "paragraph",
            text: "The reason to slam early is arithmetic: an item completed on 2-2 participates in most of your game, while an item completed on 5-1 participates in four fights. Two components on the bench are not an item — they are a plan you have not committed to.",
          },
          {
            kind: "paragraph",
            text: "That cuts both ways. A component you hold because it is the wrong half of a best-in-slot is doing exactly as much as a component you never found. Holding is a decision, not a neutral state.",
          },
        ],
      },
      {
        id: "slam",
        heading: "Slam when the game is asking for it",
        blocks: [
          {
            kind: "list",
            items: [
              "You are losing fights by a small margin and one completed item flips them.",
              "It starts or preserves a win streak — streak gold plus health is worth more than a perfect recipe.",
              "The item is good on almost anything, so the slam costs you no flexibility.",
              "It is stage 2 or early stage 3. Early slams get the most rounds, which is when the decision is worth the most.",
            ],
          },
          {
            kind: "paragraph",
            text: "Tank items are the cheapest slam on the board. A completed tank item is useful in every comp and on nearly every frontline unit, which is why the standard opening is to build the frontline first and hold damage components for whoever the game gives you.",
          },
        ],
      },
      {
        id: "hold",
        heading: "Hold when the components are the point",
        blocks: [
          {
            kind: "list",
            items: [
              "You know which carry is coming and one component is decisive for it — the Bow that makes Guinsoo's, the Tear that makes Blue Buff.",
              "The board is temporary and the item would lock onto a unit you are about to sell.",
              "The component is flexible and the next carousel or PvE round decides what it should become.",
            ],
          },
          {
            kind: "paragraph",
            text: "The difference between a hold and a hoard is whether you can name the item you are waiting for and the unit that will hold it. If you cannot name both, you are hoarding.",
          },
        ],
      },
      {
        id: "board",
        heading: "Build the board, not the carry",
        blocks: [
          {
            kind: "paragraph",
            text: "A three-item carry behind a one-item frontline loses to the reverse, because the carry never gets the seconds it needs. Once the main carry has two items and the tank has two, the next question is not “third carry item” but “what does this board not have yet” — shred against tanks, anti-heal against healing, mana on the second caster.",
          },
          {
            kind: "paragraph",
            text: "Utility is the last thing most lobbies build and the first thing that decides a stage-4 fight. A shred item on a unit that casts twice is worth more than a third damage item on a unit that already kills what it touches.",
          },
        ],
      },
      {
        id: "holder",
        heading: "Who holds it before the carry exists",
        blocks: [
          {
            kind: "paragraph",
            text: "Components have to live somewhere, and the wrong somewhere costs you the transition. Put them on a unit you will sell — a spare ranged body, an extra melee frontliner — and the item comes back when you sell it. Put them on a unit the comp keeps and the item stays there, which is fine only if that unit is also a real holder.",
          },
          {
            kind: "paragraph",
            text: "The practical version: slam Guinsoo's on the first ranged unit that can stack it, then move it to the four-cost when it arrives. Never leave three components on a two-star one-cost you are about to cut for board space.",
          },
        ],
      },
      {
        id: "leftover",
        heading: "Count the components you have left",
        blocks: [
          {
            kind: "paragraph",
            text: "The component left over after a slam decides your next two rounds. Two Bows and a Cloak is a different game from two Bows and a Tear, and the second is a carry item for a carry you do not have yet. Before combining, look at what the recipe leaves behind, not only at what it builds.",
          },
          {
            kind: "paragraph",
            text: "That is the item economy argument in one habit: every slam is a choice about your next slam.",
          },
        ],
      },
    ],
  },
  {
    slug: "ap-flex-fast-8-9",
    title: "AP flex fast 8/9: slam Rod, hit 8, hold 9 as a choice",
    dek: "Slam a completed caster item by 2-2, play the strongest AP opener, level 8 on 4-2 (or 5-1 at the latest), and land Ahri, Kayle or Aurora. Go 9 only with gold left.",
    answers: "Which AP board do I commit to after slamming AP items, and when do I level to 8 and 9?",
    setNumber: 19,
    patch: "19.1c",
    category: "Leveling",
    readingMinutes: 5,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam a completed AP item by 2-2** and play your strongest AP opener.",
      "**Level 8 on 4-2 with 30+ gold** and roll for Ahri, Kayle or Aurora. Stop at 20 gold.",
      "**Go 9 only with 50+ gold and 60+ health.** Otherwise stay 8 and upgrade.",
    ],
    stats: {
      scope: "Choreographer Ahri · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "4,991", detail: "Choreographer Ahri boards" },
        { label: "Avg place", value: "4.66", detail: "n=4,991" },
        { label: "Top 4", value: "47.2%", detail: "n=4,991" },
        { label: "Win rate", value: "11.3%", detail: "11.5% pick share" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. Our crawl comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: average place, top-4, win rate and pick share, each with its n. Source letters and placements: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, Mobalytics, MID.GG, lolchess and tactics.tools, as published.",
    judgement:
      "Slam and hold rules, level timings, board choice at 8, the 9 decision, pivots, common mistakes and the sample board.",
    counterCase:
      "If you open Sword or Bow with no Rod or Tear, this is the wrong guide: play AD flex. And if you arrive at 4-2 under 35 health with under 30 gold, the level-8 roll is a top-4 stopper — drop the 9 plan. In a lobby with three Ahri players, the measured AP sample is contested; pick Aurora or Kayle instead.",
    mistakes: [
      "Rolling at 6 or 7 for a four-cost. The four-cost pool is at 8.",
      "Slamming an AD item to use a Sword. Hold it and check the AD guide at 3-2.",
      "Itemising Alune before Ahri on Choreographer Ahri; Ahri is the carry the board is named for.",
      "Going 9 with a one-star carry and 20 gold: level-8 upgrades beat a level-9 body.",
      "Holding three components until 4-2. One completed item fights for five stages.",
    ],
    sources: [
      { label: "tft.build Set 19 comps (19.1c)", href: "https://tft.build/comps/" },
      { label: "tft.ninja Set 19 comps (19.1c)", href: "https://tft.ninja/comps?e=live" },
      { label: "MID.GG Set 19 comps (19.1)", href: "https://mid.gg/tft/comps" },
      { label: "Mobalytics best comps (19.1c)", href: "https://mobalytics.gg/tft/guides/best-tft-comps" },
      { label: "lolchess v19.1c comps", href: "https://lolchess.gg/meta" },
      { label: "tactics.tools team compositions", href: "https://tactics.tools/team-compositions/all" },
    ],
    compSlugs: [
      "choreographer-ahri",
      "swiftstriker-kayle",
      "rock-aurora",
      "classical-vladimir",
      "jazz-frontline",
      "full-ionic-spark",
    ],
    sections: [
      {
        id: "answers",
        heading: "The six answers",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "WHAT",
                icon: "target",
                tone: "accent",
                text: "A level-8 AP board built from slammed Rod and Tear items. Land Ahri, Kayle or Aurora; level 9 is a bonus, not the plan.",
              },
              {
                label: "PLAY IF",
                icon: "check",
                tone: "good",
                text: "You hold a Rod or Tear on 2-1, are 50+ health at 3-2, and can level 8 on 4-2 with 30+ gold.",
              },
              {
                label: "SKIP IF",
                icon: "arrow",
                tone: "bad",
                text: "Sword/Bow start with no Rod or Tear, or 4-2 with under 30 gold and under 40 health.",
              },
              {
                label: "FIRST SLAM",
                icon: "swords",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin"],
                text: "Slam Jeweled Gauntlet (Rod + Gloves) or Spear of Shojin (Sword + Tear) on the first 2-star ranged caster.",
              },
              {
                label: "DECISION",
                icon: "coin",
                text: "Level 8 on 4-2. Roll to 20 gold. Stay at 8 unless you have 50+ gold and 60+ health; then level 9 on 5-1 or 5-2.",
              },
              {
                label: "CAP",
                icon: "star",
                text: "9 adds a 5-cost (Vladimir, Pyke, Gwen) or a second legend. At 8, a two-star carry and two-star front is a finished top-4 board.",
              },
            ],
          },
        ],
      },
      {
        id: "slam",
        heading: "What to slam, what to hold",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "ROD",
                icon: "flask",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_Morellonomicon", "TFT_Item_ArchangelsStaff"],
                text: "Rod + Gloves = Jeweled Gauntlet; Rod + Belt = Morellonomicon; Rod + Tear = Archangel's Staff. Slam the first completed one on 2-2.",
              },
              {
                label: "TEAR",
                icon: "flask",
                items: ["TFT_Item_SpearOfShojin", "TFT_Item_ArchangelsStaff", "TFT_Item_BlueBuff"],
                text: "Tear + Sword = Spear of Shojin; Tear + Rod = Archangel's Staff; Tear + Tear = Blue Buff. All three fit Ahri, Alune and Aurora.",
              },
              {
                label: "GLOVES",
                icon: "swords",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_PowerGauntlet"],
                text: "Gloves + Rod = Jeweled Gauntlet. Gloves also builds Striker's Flail, the third item on Ahri and Kayle.",
              },
              {
                label: "BOW",
                icon: "swords",
                items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_JeweledGauntlet"],
                text: "Bow + Rod = Guinsoo's Rageblade: the one Bow slam that is AP, and the Kayle opener. Hold a lone Bow if you have no Rod.",
              },
              {
                label: "HOLD",
                icon: "clock",
                items: ["TFT_Item_JeweledGauntlet"],
                text: "A second Rod with no Gloves or Tear. Wait for the carry: Ahri wants Jeweled Gauntlet + Shojin + Striker's Flail.",
              },
              {
                label: "DON'T",
                icon: "bolt",
                tone: "bad",
                text: "Do not slam Deathblade or Last Whisper to spend a Sword. A Sword with no Tear is a hold, not an AP item.",
              },
            ],
          },
        ],
      },
      {
        id: "early",
        heading: "What to play early",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "2-1 BOARD",
                icon: "users",
                units: ["SET19_annie", "SET19_renekton", "SET19_sett", "SET19_taric"],
                text: "Play the strongest 4 units. These four are the early board named by tft.build for Choreographer Ahri.",
              },
              {
                label: "HOLD",
                icon: "check",
                units: ["SET19_annie", "SET19_swain", "SET19_galio", "SET19_taric", "SET19_renekton"],
                text: "Hold Annie, Swain, Galio, Taric and Renekton. Sell one-costs without a pair at 2-5.",
              },
              {
                label: "HOLDER",
                icon: "swords",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin"],
                text: "Put the first AP item on a ranged 2-star you will sell (Annie, Lucian, Ezreal). Do not put it on a unit you keep unless it is the real carry.",
              },
              {
                label: "TRAP",
                icon: "bolt",
                tone: "bad",
                text: "Rolling at 6 or 7 for a 4-cost. Every AP board here is bought at 8.",
              },
            ],
          },
        ],
      },
      {
        id: "tempo",
        heading: "Level on tempo",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "2-1", icon: "arrow", text: "Level 4. Slam one completed item by 2-2. Keep pairs; do not roll." },
              { label: "2-5", icon: "arrow", text: "Level 5. Keep 10+ gold. No roll." },
              { label: "3-2", icon: "arrow", text: "Level 6. Keep 30+ gold. No roll; this is the health stage." },
              { label: "3-5", icon: "arrow", text: "Level 7 on 3-5 or 3-6. Still no roll: rolling at 7 delays 8." },
              { label: "4-2", icon: "coin", tone: "accent", text: "Level 8 with 30+ gold. Roll to 20 gold until your carry and two front units are two-star." },
              { label: "LATE 8", icon: "clock", text: "If you are 70+ health on a win streak, 8 on 5-1 is the latest. Never later. A low-health 4-2 levels 8 and rolls now." },
              { label: "5-1", icon: "star", text: "Level 9 on 5-1 or 5-2 only with 50+ gold and 60+ health. Otherwise stay 8 and upgrade." },
            ],
          },
        ],
      },
      {
        id: "at8",
        heading: "What you can land at 8",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "choreographer-ahri",
                when: "At 8",
                note: "**Measured:** 4.66 avg, 47.2% top 4, 11.3% win, 11.5% of 43,240 boards (n=4,991). Source: tft.build S; MID.GG S (Ahri & Leona). **Judgement:** primary AP flex. Ahri + Alune behind Garen, Leona and K'Sante.",
              },
              {
                slug: "swiftstriker-kayle",
                when: "At 8",
                note: "**Measured:** 4.16 avg, 57.2% top 4, 10.3% win, 7.5% pick (n=3,243). Source: tft.build S; MID.GG S (Kayle). **Judgement:** best AP ceiling. Kayle, Mel and Locke behind Yorick, Galio and Swain.",
              },
              {
                slug: "rock-aurora",
                when: "At 8",
                note: "**Measured:** 4.33 avg, 54.8% top 4, 12.5% win, 6.0% pick (n=2,577). Source: Mobalytics S (Backline Bangers); tft.build B (Renegade Aurora); tft.ninja B. **Judgement:** least contested AP board when Ahri is gone.",
              },
              {
                slug: "classical-vladimir",
                when: "At 8, 9",
                note: "**Measured:** 4.54 avg, 48.1% top 4, 12.7% win, 7.0% pick (n=3,027). Source: MID.GG S (Vladimir); tft.ninja A. **Judgement:** the AP/AD bridge. Pick it when items split and Jhin holds the Sword items.",
              },
            ],
          },
        ],
      },
      {
        id: "at9",
        heading: "What to add at 9",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "9",
                icon: "star",
                tone: "accent",
                text: "Level 9 on 5-1 or 5-2 with 50+ gold. Roll at 9 down to 30 gold for 5-costs and legend upgrades.",
              },
              {
                label: "VLADIMIR",
                icon: "spark",
                units: ["SET19_vladimir"],
                text: "Classical Vladimir: the 5-cost second carry. Hold Vladimir while rolling 8 if you are healthy and planning 9.",
              },
              {
                label: "PYKE",
                icon: "spark",
                units: ["SET19_pyke", "SET19_smeech"],
                text: "Rock Aurora / Jazz: Pyke adds a 5-cost threat; Smeech is the 7-cost unlock for wide Jazz boards.",
              },
              {
                label: "GWEN",
                icon: "spark",
                units: ["SET19_gwen"],
                text: "Ionic Spark: Gwen is the cap-out if seven Ionic Spark is already fielded. Do not chase her without the seven-piece.",
              },
              {
                label: "JAZZ 9",
                icon: "users",
                units: ["SET19_mel", "SET19_smeech"],
                text: "Jazz Frontline: Mel + Smeech at 9. **Measured:** 4.38 avg, 52.4% top 4, 11.6% win (n=2,513). Source: our crawl shape, B.",
              },
              {
                label: "STAY 8",
                icon: "shield",
                tone: "good",
                text: "If 9 costs your last 30 gold while your carry is one-star, stay at 8 and roll. Level 9 with a one-star carry is the most common way to lose with this guide.",
              },
            ],
          },
        ],
      },
      {
        id: "commit",
        heading: "Before you commit",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "ITEMS", icon: "swords", text: "By 4-1 you need two completed AP items. One completed item is not enough to choose a carry." },
              { label: "COPIES", icon: "target", text: "Two copies of a 4-cost carry decides the roll: Ahri, Kayle or Aurora. No copies means take the cheaper board." },
              { label: "LOBBY", icon: "users", text: "Count Ahri players. Two or more on Ahri means Aurora or Kayle is the better roll." },
              { label: "SOURCE SPLIT", icon: "info", text: "Sources disagree: MID.GG rates Ahri and Vladimir S, tft.build rates Choreographer Ahri S, and Mobalytics files Ahri's Groove at C. Our crawl has Ahri at 4.66 (n=4,991) and Kayle at 4.16 (n=3,243)." },
            ],
          },
        ],
      },
      {
        id: "pivot",
        heading: "Pivot rules",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "3-2 NO AP", icon: "arrow", tone: "bad", text: "No Rod or Tear completed item by 3-2: switch to AD flex.", href: "/guides/ad-flex-fast-8-9", hrefLabel: "AD guide" },
              { label: "4-1 CONTESTED", icon: "arrow", text: "Below 50 health and your carry is contested: move to Rock Aurora or a cheaper caster board, not a dry roll for Ahri." },
              { label: "4-2 MISS", icon: "arrow", text: "Roll misses the carry: take the first two-star AP carry you see (Alune, Mel, Aurora), stop at 20 gold, and drop the 9 plan." },
              { label: "4-5 LOW", icon: "arrow", text: "One-star carry and 0 gold: stay 8, roll only after the next carousel or augment. 9 is gone." },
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
              compSlug: "choreographer-ahri",
              title: "Choreographer Ahri · level 8 on 4-2",
              note: "Target: Ahri and Alune two-star, Garen and Leona holding the front, roll to 20 gold. Items and stars as authored on the comp page.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "ad-flex-fast-8-9",
    title: "AD flex fast 8/9: slam Sword and Bow, hit 8, then 9",
    dek: "Slam Infinity Edge, Last Whisper or Guinsoo's early, keep your health to level 8 on 4-2, and pick the physical board your items open: Vayne/Pyke, Jhin, Kayle or Jinx. Zeri and Smeech are the 9 cap.",
    answers: "Which AD board do I commit to after slamming physical items, and when do I level to 8 and 9?",
    setNumber: 19,
    patch: "19.1c",
    category: "Leveling",
    readingMinutes: 5,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Slam Infinity Edge, Last Whisper or Guinsoo's by 2-2.**",
      "**Level 8 on 4-2 with 30+ gold** and roll for Vayne/Pyke, Jhin, Kayle or Jinx.",
      "**Go 9 only with 50+ gold and 60+ health.** Zeri and Smeech are the cap.",
    ],
    stats: {
      scope: "Juggernaut Pyke · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "5,806", detail: "Juggernaut Pyke boards" },
        { label: "Avg place", value: "4.43", detail: "n=5,806" },
        { label: "Top 4", value: "52.6%", detail: "n=5,806" },
        { label: "Win rate", value: "8.7%", detail: "13.4% pick share" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. Our crawl comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: average place, top-4, win rate and pick share, each with its n. Source letters and placements: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, Mobalytics, MID.GG, lolchess and tactics.tools, as published.",
    judgement:
      "Slam and hold rules, level timings, board choice at 8, the 9 and fast-9 decisions, pivots, common mistakes and the sample board.",
    counterCase:
      "If you open Rod + Tear with no Sword or Bow, this is the wrong guide: play AP flex. And if the lobby is three Vayne/Pyke players deep, the measured AD sample is contested; Classic Jhin at 38.6% top 4 (n=448) is not a safe fallback — Ionic Spark Jinx or Kayle is. A fast 9 with 0 gold is not a fast 9.",
    mistakes: [
      "Rolling at 7 for Vayne, Jhin or Pyke. The pool is at 8.",
      "Building Guinsoo's for Jhin. Jhin wants Infinity Edge + Last Whisper + Deathblade; Guinsoo's is Vayne, Jinx or Kayle.",
      "Holding two Swords instead of slamming Infinity Edge or Deathblade by 2-2.",
      "Forcing 9 on 30 gold with a one-star carry.",
      "Treating Classic Jhin's tft.build S as a free top 4: our crawl has it at 5.05 avg and 38.6% top 4 (n=448), below average.",
    ],
    sources: [
      { label: "tft.build Set 19 comps (19.1c)", href: "https://tft.build/comps/" },
      { label: "tft.ninja Set 19 comps (19.1c)", href: "https://tft.ninja/comps?e=live" },
      { label: "MID.GG Set 19 comps (19.1)", href: "https://mid.gg/tft/comps" },
      { label: "Mobalytics best comps (19.1c)", href: "https://mobalytics.gg/tft/guides/best-tft-comps" },
      { label: "lolchess v19.1c comps", href: "https://lolchess.gg/meta" },
      { label: "tactics.tools team compositions", href: "https://tactics.tools/team-compositions/all" },
    ],
    compSlugs: [
      "juggernaut-vayne-pyke",
      "classic-jhin",
      "swiftstriker-kayle",
      "full-ionic-spark",
      "goth-baddie",
      "smeech-operator",
      "gu-feng-fast-9",
      "jazz-frontline",
    ],
    sections: [
      {
        id: "answers",
        heading: "The six answers",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "WHAT",
                icon: "target",
                tone: "accent",
                text: "A level-8 AD board from slammed Sword and Bow items. Flex Vayne/Pyke, Jhin, Kayle or Jinx at 8; Zeri and Smeech are the 9 cap.",
              },
              {
                label: "PLAY IF",
                icon: "check",
                tone: "good",
                text: "You hold B.F. Sword, Bow or Gloves on 2-1 and can level 8 on 4-2 with 30+ gold.",
              },
              {
                label: "SKIP IF",
                icon: "arrow",
                tone: "bad",
                text: "Rod/Tear opener with no Bow or Sword by 3-2, or under 30 health at 4-1.",
              },
              {
                label: "FIRST SLAM",
                icon: "swords",
                items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper"],
                text: "Slam Infinity Edge (Sword + Sword) or Last Whisper (Bow + Gloves) on the first 2-star ranged AD holder.",
              },
              {
                label: "DECISION",
                icon: "coin",
                text: "Level 8 on 4-2. Roll to 20 gold. Go 9 on 5-1 or 5-2 only with 50+ gold and 60+ health; fast-9 comps skip the 8 roll from 70+ health.",
              },
              {
                label: "CAP",
                icon: "star",
                text: "9 adds Zeri + Smeech, Dr. Mundo or Gu Feng five-costs. Jhin, Vayne and Jinx are finished at 8.",
              },
            ],
          },
        ],
      },
      {
        id: "slam",
        heading: "What to slam, what to hold",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "SWORD",
                icon: "swords",
                items: ["TFT_Item_InfinityEdge", "TFT_Item_Deathblade"],
                text: "Sword + Sword = Infinity Edge or Deathblade. Both are Jhin and Zeri items; slam one by 2-2.",
              },
              {
                label: "BOW",
                icon: "swords",
                items: ["TFT_Item_LastWhisper", "TFT_Item_GuinsoosRageblade", "TFT_Item_RunaansHurricane"],
                text: "Bow + Gloves = Last Whisper; Bow + Rod = Guinsoo's Rageblade; Bow + Cloak = Kraken's Fury. Vayne, Jinx and Kayle want Guinsoo's plus one of the other two.",
              },
              {
                label: "GLOVES",
                icon: "swords",
                items: ["TFT_Item_LastWhisper", "TFT_Item_UnstableConcoction"],
                text: "Gloves + Bow = Last Whisper. Gloves + Tear = Hand of Justice for Pyke and Graves.",
              },
              {
                label: "HOLD",
                icon: "clock",
                items: ["TFT_Item_InfinityEdge"],
                text: "A lone Sword with no second Sword or Gloves: hold for Infinity Edge. Sword + Tear makes Shojin for an AP pivot.",
              },
              {
                label: "HOLD",
                icon: "clock",
                items: ["TFT_Item_LastWhisper"],
                text: "A second Bow after Guinsoo's: Last Whisper is the bigger upgrade than a second attack-speed item.",
              },
              {
                label: "DON'T",
                icon: "bolt",
                tone: "bad",
                text: "Do not hold all components to 4-2. One completed item by 2-2 fights for five stages.",
              },
            ],
          },
        ],
      },
      {
        id: "early",
        heading: "What to play early",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "2-1 BOARD",
                icon: "users",
                units: ["SET19_olaf", "SET19_gnar", "SET19_camille", "SET19_viego"],
                text: "Play the strongest 4 units. tft.build names Olaf, Viego, Camille and Gnar for the Rock Vayne opener.",
              },
              {
                label: "HOLD",
                icon: "check",
                units: ["SET19_olaf", "SET19_gnar", "SET19_camille", "SET19_lucian", "SET19_ezreal"],
                text: "Hold Olaf, Gnar, Camille and cheap ranged AD holders (Lucian, Ezreal). Sell one-costs without a pair at 2-5.",
              },
              {
                label: "HOLDER",
                icon: "swords",
                items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_GuinsoosRageblade"],
                text: "Put AD items on a 2-star unit you will sell at 8. Do not put three components on a one-cost you keep.",
              },
              {
                label: "TRAP",
                icon: "bolt",
                tone: "bad",
                text: "Rolling at 7 for a 4-cost. The pool is at 8.",
              },
            ],
          },
        ],
      },
      {
        id: "tempo",
        heading: "Level on tempo",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "2-1", icon: "arrow", text: "Level 4. Slam one completed item by 2-2. Keep pairs; do not roll." },
              { label: "2-5", icon: "arrow", text: "Level 5. Keep 10+ gold. No roll." },
              { label: "3-2", icon: "arrow", text: "Level 6. Keep 30+ gold. No roll; this is the health stage." },
              { label: "3-5", icon: "arrow", text: "Level 7 on 3-5 or 3-6. Still no roll: rolling at 7 delays 8." },
              { label: "4-2", icon: "coin", tone: "accent", text: "Level 8 with 30+ gold. Roll to 20 gold until your carry and two front units are two-star." },
              { label: "LATE 8", icon: "clock", text: "If you are 70+ health on a win streak, 8 on 5-1 is the latest. Never later. A low-health 4-2 levels 8 and rolls now." },
              { label: "FAST 9", icon: "star", text: "Skip the 8 roll only from 70+ health and 50+ gold at 4-2; level 9 on 5-1 or 5-2 and roll 50+ gold. Mobalytics shows 9 on 5-2 with 20+ gold; tft.build Swiftstriker Zeri shows 9 on 5-1." },
            ],
          },
        ],
      },
      {
        id: "at8",
        heading: "What you can land at 8",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "juggernaut-vayne-pyke",
                when: "At 8",
                note: "**Measured:** 4.43 avg, 52.6% top 4, 8.7% win, 13.4% of 43,240 boards (n=5,806). Source: tft.build A (Juggernaut Vayne); MID.GG A (Pyke). **Judgement:** primary AD flex. Vayne + Pyke behind Zac, Olaf and Yorick.",
              },
              {
                slug: "classic-jhin",
                when: "At 8",
                note: "**Measured:** 5.05 avg, 38.6% top 4, 13.2% win, 1.0% pick (n=448). Source: tft.build S (Classical Jhin); tft.ninja as published. **Judgement:** the S and our small sample disagree; n=448 is thin, so read the direction only.",
              },
              {
                slug: "swiftstriker-kayle",
                when: "At 8",
                note: "**Measured:** 4.16 avg, 57.2% top 4, 10.3% win (n=3,243). Source: tft.build S; MID.GG S (Kayle). **Judgement:** the shared AP/AD line; Guinsoo's makes it the best Bow-into-Rod board.",
              },
              {
                slug: "full-ionic-spark",
                when: "At 8",
                note: "**Measured:** 4.72 avg, 43.8% top 4, 10.7% win, 2.7% pick (n=1,161). Source: tft.build A (Ionic Spark Jinx); tft.ninja B. **Judgement:** play it only when you have 5+ Ionic Spark units early.",
              },
              {
                slug: "max-heartsteel-cap",
                when: "At 8",
                note: "**Measured:** 5.06 avg, 38.4% top 4, 4.8% win, 1.2% pick (n=523). Source: B; tft.ninja B (Vertical Heartsteel Aphelios). **Judgement:** only from a Heartsteel opener; not a default AD flex.",
              },
            ],
          },
        ],
      },
      {
        id: "at9",
        heading: "What to add at 9",
        blocks: [
          {
            kind: "comps",
            items: [
              {
                slug: "goth-baddie",
                when: "At 9",
                note: "**Measured:** 4.28 avg, 52.5% top 4, 23.6% win, 2.3% pick (n=999). Source: Mobalytics A (Nine at the Disco, AD Fast 9); tft.build C (Swiftstriker Zeri). **Judgement:** Zeri + Smeech + Dr. Mundo at 9; skip 8 from 70+ health.",
              },
              {
                slug: "smeech-operator",
                when: "At 9",
                note: "**Measured:** 4.60 avg, 44.2% top 4, 23.7% win, 0.6% pick (n=278). Source: Mobalytics S (Smeech Operator); tft.build A (Jazz Jinx); MID.GG B (Dr. Mundo). **Judgement:** high roll, low floor; n=278 is small.",
              },
              {
                slug: "gu-feng-fast-9",
                when: "At 9",
                note: "**Measured:** 4.06 avg, 57.1% top 4, 18.7% win, 2.1% pick (n=925). Source: tft.build B Fast 9 (Gu Feng Xayah); tft.build shows 9 on 5-2. **Judgement:** play Gu Feng when you open its traits and have 70+ health.",
              },
              {
                slug: "jazz-frontline",
                when: "At 9",
                note: "**Measured:** 4.38 avg, 52.4% top 4, 11.6% win, 5.8% pick (n=2,513). Source: B; our crawl shape. **Judgement:** Mel + Smeech; roll 8 lightly for Mel and the front, then 9.",
              },
            ],
          },
          {
            kind: "rows",
            items: [
              {
                label: "STAY 8",
                icon: "shield",
                tone: "good",
                text: "If 9 costs your last 30 gold and your carry is one-star, stay at 8 and roll. Jhin, Vayne and Jinx finish at 8.",
              },
            ],
          },
        ],
      },
      {
        id: "commit",
        heading: "Before you commit",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "ITEMS", icon: "swords", text: "By 4-1 you need two AD items. Jhin: Infinity Edge + Last Whisper; Vayne: Guinsoo's + Last Whisper or Kraken's Fury; Jinx: Guinsoo's + Infinity Edge." },
              { label: "COPIES", icon: "target", text: "Two copies of a 4-cost carry decides the roll: Vayne, Jhin, Jinx or Kayle." },
              { label: "LOBBY", icon: "users", text: "Count Vayne/Pyke players. Two or more means Kayle or Ionic Spark Jinx is the better roll." },
              { label: "SOURCE SPLIT", icon: "info", text: "Sources split: tft.build rates Classical Jhin and Swiftstriker Kayle S, and our crawl has Classic Jhin at 5.05 (n=448) against Swiftstriker Kayle at 4.16 (n=3,243)." },
            ],
          },
        ],
      },
      {
        id: "pivot",
        heading: "Pivot rules",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "3-2 NO AD", icon: "arrow", tone: "bad", text: "No Sword or Bow completed item by 3-2: switch to AP flex.", href: "/guides/ap-flex-fast-8-9", hrefLabel: "AP guide" },
              { label: "4-1 CONTESTED", icon: "arrow", text: "Below 50 health and Vayne/Pyke is contested: play Classic Jhin or Kayle. Keep the AD items, change the board." },
              { label: "4-2 MISS", icon: "arrow", text: "Roll misses Vayne and Pyke: put items on the first two-star AD 4-cost (Jinx, Graves, Miss Fortune), stop at 20 gold, drop 9." },
              { label: "4-5 LOW", icon: "arrow", text: "One-star carry and 0 gold: stay 8 and roll after the next carousel; 9 is gone." },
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
    slug: "opener-ap-or-ad",
    title: "Read your opener: AP or AD at 2-1",
    dek: "A short check from your first components to your 3-2 shop. Slam the item that fits both sides when you can, and choose AP flex or AD flex at 3-2, not at 2-1.",
    answers: "Which flex side do my opening items open, AP or AD?",
    setNumber: 19,
    patch: "19.1c",
    category: "Basics",
    readingMinutes: 3,
    updatedAt: "2026-12-15",
    quickAnswer: [
      "**Read your first two components at 2-1**, but pick AP or AD at 3-2.",
      "**Slam a tank or flexible item** when the opener does not clearly pick a side.",
      "**Use the 3-2 shop and pairs** to decide; the choice costs no gold.",
    ],
    stats: {
      scope: "Swiftstriker Kayle example · 19.1 ladder games · 19.1c rules · comp_stats 15 Dec 2026 15:39",
      items: [
        { label: "Games (n)", value: "3,243", detail: "Swiftstriker Kayle boards" },
        { label: "Avg place", value: "4.16", detail: "shared AP/AD board" },
        { label: "Top 4", value: "57.2%", detail: "n=3,243" },
        { label: "Win rate", value: "10.3%", detail: "n=3,243" },
      ],
    },
    measured:
      "19.1 ladder games, 19.1c rules — Riot labels all these games 19.1, so this is not a 19.1c-only slice. Our crawl comp_stats, Master+, EUW + KR, 43,240 boards, computed 15 Dec 2026 15:39: the AP/AD board averages, top-4 and win rates quoted, each with n. Source letters: the 15 Dec 2026 19.1c read of tft.build, tft.ninja, Mobalytics, MID.GG, lolchess and tactics.tools. Judgement: the item-to-side rules and the 3-2 flip.",
    judgement:
      "The mapping from components to AP or AD, the hold and slam calls, and when to change your mind at 3-2.",
    counterCase:
      "This guide is wrong when an emblem, hero augment or a two-star 3-cost carry decides the board before items do. Play the board the game gave you. If your items are split, this guide only tells you what to slam; it does not promise a side.",
    mistakes: [
      "Choosing AP or AD at 2-1 before your 3-2 shop.",
      "Slamming a side-only item when a tank item keeps both sides open.",
      "Rolling at 3-2 to find your side.",
      "Ignoring a two-star 3-cost because it does not match your first item.",
    ],
    sources: [
      { label: "tft.build Set 19 comps (19.1c)", href: "https://tft.build/comps/" },
      { label: "tft.ninja Set 19 comps (19.1c)", href: "https://tft.ninja/comps?e=live" },
      { label: "MID.GG Set 19 comps (19.1)", href: "https://mid.gg/tft/comps" },
      { label: "Mobalytics best comps (19.1c)", href: "https://mobalytics.gg/tft/guides/best-tft-comps" },
      { label: "lolchess v19.1c comps", href: "https://lolchess.gg/meta" },
      { label: "tactics.tools team compositions", href: "https://tactics.tools/team-compositions/all" },
    ],
    compSlugs: [
      "choreographer-ahri",
      "juggernaut-vayne-pyke",
      "rock-aurora",
      "full-ionic-spark",
    ],
    sections: [
      {
        id: "read",
        heading: "The 2-1 read",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "AP",
                icon: "flask",
                tone: "accent",
                items: ["TFT_Item_JeweledGauntlet", "TFT_Item_SpearOfShojin", "TFT_Item_Morellonomicon"],
                text: "Rod or Tear first: Jeweled Gauntlet (Rod + Gloves), Spear of Shojin (Sword + Tear), Morellonomicon (Rod + Belt), Archangel's Staff (Rod + Tear) or Blue Buff (Tear + Tear).",
              },
              {
                label: "AD",
                icon: "swords",
                tone: "accent",
                items: ["TFT_Item_InfinityEdge", "TFT_Item_LastWhisper", "TFT_Item_GuinsoosRageblade"],
                text: "Sword or Bow first: Infinity Edge (Sword + Sword), Last Whisper (Bow + Gloves), Deathblade (Sword + Sword) or Guinsoo's Rageblade (Bow + Rod).",
              },
              {
                label: "BOTH",
                icon: "layers",
                tone: "good",
                items: ["TFT_Item_GuinsoosRageblade", "TFT_Item_PowerGauntlet"],
                text: "Guinsoo's and Striker's Flail fit both sides. Slam one and decide at 3-2; do not pick a side at 2-1.",
              },
              {
                label: "TANK",
                icon: "shield",
                text: "Chain, Cloak or Belt with no damage pair: slam a tank item (Gargoyle Stoneplate, Warmog's Armor) and keep both sides open.",
              },
            ],
          },
        ],
      },
      {
        id: "check",
        heading: "The 3-2 check",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "STAY AP", icon: "flask", text: "Two Rod/Tear items or a second AP component, plus an Annie/Alune/Ahri or Galio/Swain/Aurora pair. Play AP flex.", href: "/guides/ap-flex-fast-8-9", hrefLabel: "AP guide" },
              { label: "STAY AD", icon: "swords", text: "Two Sword/Bow items or a second Bow component, plus a 2-star Olaf/Gnar/Camille or Lucian/Ezreal holder. Play AD flex.", href: "/guides/ad-flex-fast-8-9", hrefLabel: "AD guide" },
              { label: "FLIP", icon: "arrow", tone: "bad", text: "Your 2-1 item is Guinsoo's or Striker's Flail and the 3-2 shop gives a pair on the other side. Play the side with the 2-star holder; no gold is lost." },
              { label: "NO ROLL", icon: "clock", text: "3-2 is still a level, not a roll. Level 6 and keep 30+ gold; the choice costs nothing." },
            ],
          },
        ],
      },
      {
        id: "evidence",
        heading: "What our crawl says at 8",
        blocks: [
          {
            kind: "rows",
            items: [
              {
                label: "AP",
                icon: "chart",
                text: "**Measured:** Choreographer Ahri 4.66 avg, 47.2% top 4 (n=4,991); Swiftstriker Kayle 4.16, 57.2% (n=3,243); Rock Aurora 4.33, 54.8% (n=2,577). Source: tft.build rates Choreographer Ahri and Swiftstriker Kayle S.",
              },
              {
                label: "AD",
                icon: "chart",
                text: "**Measured:** Juggernaut Pyke 4.43 avg, 52.6% top 4 (n=5,806); Classic Jhin 5.05, 38.6% (n=448); Ionic Spark Jinx 4.72, 43.8% (n=1,161). Source: tft.build rates Classical Jhin S and Juggernaut Vayne A; n=448 for Jhin is thin.",
              },
              {
                label: "9",
                icon: "star",
                text: "**Measured:** Goth Baddie 4.28 avg, 52.5% top 4 (n=999); Gu Feng Fast 9 4.06, 57.1% (n=925); Smeech Operator 4.60, 44.2% (n=278). Source: Mobalytics rates Smeech Operator S and Nine at the Disco A.",
              },
            ],
          },
        ],
      },
      {
        id: "next",
        heading: "Where to go next",
        blocks: [
          {
            kind: "rows",
            items: [
              { label: "AP", icon: "arrow", text: "Full plan, slams and sample board: AP flex fast 8/9.", href: "/guides/ap-flex-fast-8-9", hrefLabel: "AP guide" },
              { label: "AD", icon: "arrow", text: "Full plan, slams and sample board: AD flex fast 8/9.", href: "/guides/ad-flex-fast-8-9", hrefLabel: "AD guide" },
              { label: "WRONG", icon: "bolt", tone: "bad", text: "If an emblem, augment or 2-star 3-cost decides your board at 3-2, follow that instead of the item read." },
            ],
          },
        ],
      },
    ],
  },
];

const CATEGORY_ORDER: GuideCategory[] = ["Leveling", "Items", "Comps", "Economy", "Basics"];

/** Ordered for the index and previous/next links: grouped by category. */
export const guides: Guide[] = [...baseGuides, ...guides191c].sort(
  (a, b) => CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category),
);

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}
