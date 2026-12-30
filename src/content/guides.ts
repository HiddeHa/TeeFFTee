import type { Guide, GuideSection } from "./types";
import { guides191c } from "./guides-191c";

const riot = {
  label: "Riot · 19.2 including the December 18 update",
  href: "https://teamfighttactics.leagueoflegends.com/en-us/news/game-updates/teamfight-tactics-patch-19-2/",
};
const odds = { label: "TFT Analytics · Set 19 shop odds (19.1 data)", href: "https://tftanalytics.com/en/tools/roll-odds" };

function step(id: string, heading: string, text: string): GuideSection {
  return { id, heading, blocks: [{ kind: "paragraph", text }] };
}

function lesson(guide: Omit<Guide, "setNumber" | "patch" | "updatedAt" | "readingMinutes" | "measured"> & {
  evidence: NonNullable<Guide["evidence"]>;
  lesson: NonNullable<Guide["lesson"]>;
  exercise: string;
}): Guide {
  const { exercise, ...content } = guide;
  return {
    sources: [riot], ...content, setNumber: 19, patch: "19.2", updatedAt: "2026-12-30", readingMinutes: 2,
    sections: [...content.sections, step("practice", "Try it next game", exercise)],
  };
}

const baseGuides = [
  lesson({
    slug: "item-economy", category: "Items", title: "Make an item now or wait?",
    lesson: { level: "Beginner", moment: "2-1 → 2-5", objective: "Name a holder and the recipe you give up." },
    answers: "I have a Rod and a Belt. Do I wait for Gloves?",
    dek: "Watch which enemies survive before spending your Rod.",
    quickAnswer: [
      "If several enemies heal through your damage, make Morellonomicon on a unit that hits them early.",
      "If you already reduce healing and win comfortably, save Rod for Jeweled Gauntlet. Decide again at 2-5 or after a heavy loss, whichever comes first.",
    ],
    stats: { scope: "Set 19 recipes · not a ranking", items: [
      { label: "Morellonomicon", value: "Rod + Belt" }, { label: "Red Buff", value: "Bow + Bow" },
    ] },
    evidence: [{ label: "Item recipes", text: "TFT Analytics lists these recipes, not win rates. End boards cannot tell us when an item was made." }],
    judgement: "I spend the Rod when the next fight needs healing reduction more than my future caster needs damage.",
    sections: [
      step("rounds", "Watch one fight", "At 2-1 your tank survives, but three opponents refill their health. Waiting for Gloves costs you another fight without healing reduction. Check which of your units actually hits those targets."),
      step("slam", "Pick a way to apply the effect", "Rod + Belt works on a caster who hits a group. With two Bows instead, try Red Buff on a ranged attacker who keeps hitting the healing tank. Two Bows spent now leave none for your next attack-speed item."),
      step("hold", "Set a deadline", "If Gloves arrive and your caster needs damage, combine them with Rod. If they do not, check the next opponent at 2-5 instead of waiting another stage by default."),
      step("board", "When the tank falls first", "If the enemy barely heals and your tank dies before the first spell, use the Belt for defence instead. A damage item cannot help a caster who never casts."),
      step("holder", "Move the item without losing a unit", "Use a two-star caster you can replace. Buy the replacement before selling the holder, or use an item remover if the holder still matters."),
      step("leftover", "Spend the next component elsewhere", "If Morellonomicon already reaches the right enemies, keep a fresh Bow for your carry rather than paying twice to cover the same tank."),
    ],
    mistakes: ["Choosing a holder who dies before hitting the target.", "Saving every component for a unit you do not own."],
    counterCase: "If the only healer stands outside your caster’s reach, switch sides or change holders before spending the Rod.",
    exercise: "Before combining, name the alternative recipe. After combat, check whether your holder reached the healing target before it recovered.",
    sources: ["morellonomicon", "red-buff"].map(name => ({ label: `TFT Analytics · ${name} (19.2)`, href: `https://tftanalytics.com/en/items/${name}` })),
    compSlugs: ["rock-aurora", "juggernaut-ashe"],
  }),
  lesson({
    slug: "opener-ap-or-ad", category: "Basics", title: "Choose a caster, an attacker or neither",
    lesson: { level: "Beginner", moment: "2-1 → 5-1", objective: "Choose a damage route and abandon a failed transition." },
    answers: "Does my first component lock me into a comp?",
    dek: "Use your first upgrade to carry items while you look for a stronger replacement.",
    quickAnswer: ["Match a completed item to a unit you can field now. One Bow or Rod is not a commitment.", "At 3-2, check upgrades and rivals. At 4-2, keep your current carry if the replacement makes you weaker."],
    stats: { scope: "Practice checkpoints, not mandatory level timings", items: [{ label: "Choose a holder", value: "2-1" }, { label: "Scout", value: "3-2" }, { label: "Compare boards", value: "4-2" }] },
    evidence: [{ label: "Practice example", text: "These are example shops, not observations of which opening wins more often." }],
    judgement: "I want both a usable item and a unit that can use it before choosing a route.",
    sections: [
      step("read", "No clear direction", "You have a Bow, a Belt and a two-star tank. Play the tank with your strongest back row. Build defence if the tank melts; keep the Bow until you see another component. Do not sell a pair to buy a speculative carry."),
      step("check", "Scout at 3-2", "Look at enemy items and benches. Two players collecting your target make a switch more attractive. A single copy holding items is weaker evidence than several copies on the bench."),
      step("ap", "AP: move spell items to Ahri", "Rod + Gloves makes Jeweled Gauntlet. Give it to an upgraded spell user. If Alune holds it and still contributes, keep her and use a remover when Ahri is ready. Without a remover, give Ahri a fresh mana item and leave the damage item on Alune."),
      step("ad", "AD: keep attacking while you look for Vayne", "With Bow + Rod and a ranged attacker, try Guinsoo’s Rageblade. If Vayne is missing at level 8, keep the upgraded attacker behind your tanks. Buy another ranged pair instead of selling the holder for a one-star replacement."),
      step("evidence", "Test the switch", "Compare the next fight with the last: did the new carry keep attacking or casting until the tank fell? If not, fix protection before buying a second damage dealer."),
      step("next", "Stage 5: stay or level", "Stay at 8 if you still need a tank upgrade. Save for 9 only if fights are close or won and you can name the unit you will add."),
    ],
    mistakes: ["Selling the holder before finding a replacement.", "Treating a single component as a full build."],
    counterCase: "A natural two-star carry with matching items is a reason to commit early, even if you planned the other route.",
    exercise: "At 2-1 name two possible holders. At 3-2 write down which upgrade or rival changed your decision. At 4-2 check whether the replacement is actually ready.",
    compSlugs: ["choreographer-ahri", "juggernaut-vayne-pyke"],
  }),
  lesson({
    slug: "reroll-or-move-on", category: "Leveling", title: "Chase three stars or move on?",
    lesson: { level: "Gevorderd", moment: "3-2 → 4-2", objective: "Pick a shop level and set a stop condition before refreshing." },
    answers: "When do I stop rolling for Jax?",
    dek: "Two players open with a Jax pair and a Bloodthirster. Only one should keep rolling for Jax.",
    quickAnswer: ["For a two-cost like Jax, look at level 6. For a three-cost, look at 7. Check the shop odds before buying XP.", "Six copies and winning? Roll spare gold. Still a pair with two rivals and heavy losses? Stop chasing three stars and buy upgrades you can field now."],
    stats: { scope: "Set 19 · 19.1 reference per shop slot, not the chance of a specific champion. Check the live shop for changes.", items: [
      { label: "Two-cost at 6", value: "40%", detail: "30% at 7" }, { label: "Three-cost at 7", value: "40%", detail: "25% at 6" },
    ] },
    evidence: [
      { label: "External shop odds", text: "TFT Analytics dates these odds to 19.1. Copies held by rivals leave fewer in the shared pool." },
      { label: "Patch fact · Riot", text: "Riot weakened Jax again on December 18." },
      { label: "Measured by TeeFFTee", boards: 43240, text: "19.1 · Master+ · EUW + KR · 15 December. These final boards show neither missed shops nor the effect of the later Jax change." },
    ],
    judgement: "Copy counts below are examples. Health, nearby upgrades and competition decide how long to keep trying.",
    sections: [
      step("entry", "Stage 2: try Jax without committing", "Field Jax beside Nasus so the tank takes first contact. Keep an upgraded backliner for damage. A Jax pair plus Bloodthirster is a reason to scout at 3-2, not a reason to spend all your gold."),
      step("evidence", "External ratings: why not force Bodyguard Jax?", "On 29 December TFT Academy rated JAXDD A while tft.build rated Bodyguard Jax S. The variants may differ and the latter window includes games before the 18 December nerf."),
      step("shop", "First, check the price", "At 3-2 both players reach level 6. A two-cost search favours staying here. If your main target costs three instead, save for level 7 while stable. A higher chance of the right price still does not guarantee the right name."),
      step("slow", "A: six copies, no rival, winning", "Keep Bloodthirster on Jax. Buy Jax and finish your Nasus pair for a stronger front. Slow roll means spending only surplus gold: with 56 and a 50 reserve, allow two refreshes and one two-cost purchase. Stop earlier if buying a pair uses the budget."),
      step("stop", "End the chase", "Once Jax reaches three stars, stop refreshing for him. Save XP money for an extra defender unless another key upgrade is one copy away. At 4-2 scout again: if still at six with two new rivals and losing heavily, switch to plan B."),
      step("exit", "B: two copies, two rivals, losing badly", "Buy the third Nasus in the shop and field him. Keep Bloodthirster on Jax temporarily. Stop refreshing once the tank and a damage dealer are two-star. Save for an extra unit; transfer the item to an upgraded melee carry when you can replace Jax."),
    ],
    mistakes: ["Buying XP before checking the target price.", "Spending the last purchase gold on a refresh."],
    counterCase: "With eight copies and one loss left, the reserve no longer protects you. Spend now for the last copy or any immediate upgrade, even with a rival.",
    exercise: "Before rolling, count your copies and rivals. Say which purchase ends the search. At 4-2 record why you stayed or left.",
    sources: [odds, riot, { label: "TFT Academy · JAXDD (29 Dec snapshot)", href: "https://tftacademy.com/" }, { label: "tft.build · Bodyguard Jax (16–29 Dec)", href: "https://tft.build/comps/" }], compSlugs: ["bodyguard-jax", "juggernaut-ashe"],
  }),
  lesson({
    slug: "roll-or-level", category: "Leveling", title: "Refresh the shop or buy XP?",
    lesson: { level: "Beginner", moment: "3-2 → 4-2", objective: "Compare an extra unit with a pair you can finish." },
    answers: "My board is losing at 4-2. Do I still go to level 8?",
    dek: "Check what the next level actually puts on your board.",
    quickAnswer: ["If an extra defender can play immediately and protect your carry, buy the level. If the slot would stay empty, look for upgrades instead.", "Stop rolling when your tank survives long enough for your carry to cast again. Do not turn a rescue roll into a three-star chase."],
    stats: { scope: "Example budget, not a spending target", items: [{ label: "Wallet", value: "14 gold" }, { label: "Keep for a three-cost", value: "3 gold" }, { label: "At most", value: "5 refreshes" }] },
    evidence: [{ label: "Worked example", text: "A normal refresh costs two gold. With 11 available for refreshes, five cost 10 and six cost 12." }],
    judgement: "I buy the guaranteed defender over a speculative shop if it solves the loss.",
    sections: [
      step("rule", "Find the cause", "At 4-2 you have lost twice with four enemies alive. Your front collapses before the second spell. Look for defence, not another damage item."),
      step("curve", "Buy a slot", "You can afford level 8 and already own an upgraded defender. Level and field it. If you would spend everything to add a weak unit, compare your pairs first."),
      step("decision", "Roll for two stars", "At level 7 with two three-cost pairs and no useful eighth unit, refresh for either upgrade. Buy the tank first if both appear and you cannot afford both."),
      step("budget", "Pause after the upgrade", "Once the tank upgrades, play a fight. If the carry gets the second spell and only one enemy survives, rebuild gold. A reroll plan is different: it deliberately stays at the target price’s best shop level for three stars."),
      step("at-eight", "Already at 8? Set a stop before rolling", "At 4-2 with 32 gold and a four-cost tank pair, keep 20 in reserve if you can afford another loss. Allow four refreshes and four gold for the purchase. Stop on the upgrade or the fourth miss. If another upgraded tank appears first, field it instead of chasing the original name."),
      step("nine", "At 5-1, price the ninth unit", "After two close fights or wins, name the unit you will field. Buy level 9 if you can also afford that unit. If the fight still ends before your second cast, stay at 8 and fix the front. After the game, check whether you spent past your stop or bought an empty slot."),
      step("bad-rolls", "Missed both pairs?", "At the budget limit, field your strongest available defender and move it into the enemy’s attack path. Do not refresh away the gold to buy a hit."),
    ],
    mistakes: ["Leveling with nobody to add.", "Rolling for a single name when two pairs solve the loss."],
    counterCase: "If the next loss eliminates you, buy any upgrade you can play now instead of waiting a round to test one change.",
    exercise: "Before pressing XP, name the extra unit. Before refreshing, name two upgrades. Check how many spells your carry casts after the change.",
    sources: [odds], compSlugs: ["classic-jhin", "choreographer-ahri"],
  }),
  lesson({
    slug: "strongest-board", category: "Basics", title: "Upgrade your tank or add a trait?",
    lesson: { level: "Beginner", moment: "2-1 → 3-2", objective: "Use one fight to choose a unit and an augment." },
    answers: "At the same health, when do I take combat power instead of gold?",
    dek: "Watch the first unit to fall and count how many enemies survive.",
    quickAnswer: ["If your front falls before your carry casts again, field the two-star tank over a one-star trait filler.", "At 3-2 take immediate defence if the front still collapses. Take economy if you already win and can name your next purchase."],
    stats: { scope: "Two practice boards, not match statistics", items: [{ label: "Both players", value: "70 HP" }, { label: "Augment choice", value: "3-2" }] },
    evidence: [
      { label: "Practice example", text: "Both fights are hypothetical. Our end-of-game boards do not show which augment you passed up." },
      { label: "Patch fact · Riot", text: "Riot reduced Annie’s two-star shield from 375 to 350 AP on 18 December." },
    ],
    judgement: "I test whether Annie buys another cast rather than assuming an old tier rating still predicts the fight.",
    sections: [
      step("front", "2-1: test the upgrade", "Put two-star Annie in front of the enemy attackers. Keep the one-star trait unit on your bench. If the carry now casts twice but several enemies survive, give the next damage item to the carry instead of adding another tank."),
      step("combat", "3-2: losing with four enemies alive", "At 70 HP your tank dies before the second cast. Pick a defensive augment that applies to your equipped tank now. Check its conditions first. If the tank survives but the enemy heals back up, stop adding defence."),
      step("economy", "3-2: winning at the same HP", "Your tank survives and you win twice. Take gold to reach level 6 and add the benched trait unit. If the next fight is a wide loss, spend on the tank pair in your shop before saving for another level."),
    ],
    mistakes: ["Replacing an upgraded tank just to light up a trait.", "Choosing gold by HP alone."],
    counterCase: "If the trait shields the whole team and your back row dies first, try the trait unit instead. A tougher tank alone will not protect that row.",
    exercise: "Before 3-2 note who died first. Pick an augment and check whether that unit survived longer next fight.",
    sources: [riot], compSlugs: ["juggernaut-ashe"],
  }),
  lesson({
    slug: "gold-income", category: "Economy", title: "Keep interest or buy the upgrade?",
    lesson: { level: "Beginner", moment: "2-1 → 3-2", objective: "Calculate the interest lost on a purchase." },
    answers: "At 20 gold, should I buy the third copy of my tank?",
    dek: "Compare one gold of interest with the next fight, not the whole game.",
    quickAnswer: ["Buy the third copy if the upgrade goes straight onto a struggling board. Skip a speculative bench unit if it costs interest.", "Give up a streak when protecting it takes repeated refreshes with no clear upgrade."],
    stats: { scope: "Standard interest only, before other income or modifiers", items: [{ label: "20 gold", value: "+2" }, { label: "18 gold", value: "+1" }] },
    evidence: [{ label: "Worked example", text: "Standard interest pays one per full ten gold up to five. This example excludes streaks and combat rewards." }],
    judgement: "I accept one less interest payment to get a tank upgrade that could prevent a heavy loss.",
    sections: [
      step("income", "Separate income from savings", "Your next payout includes more than interest. Hover the gold indicator and isolate the interest line before comparing purchases."),
      step("interest", "Spend two at 20", "Two copies of your frontline unit are waiting. Buy the third for two gold and play the upgrade. At 18 you would earn one less interest if nothing else changes."),
      step("level-cost", "Compare at 22", "The same purchase leaves 20. Interest stays at two. Check the balance again before buying XP: its cost can push you below the threshold too."),
      step("streaks", "Let the streak end", "On a win streak, take the certain upgrade rather than rolling for a perfect shop. On a loss streak, stop deliberately weakening the board when several enemies keep surviving. Field the tank even if you might win."),
      step("benchmark", "Check at 3-2", "If fights are close, save toward the next ten. If the tank still collapses immediately, spend on another defender instead of aiming for a fixed balance."),
    ],
    mistakes: ["Counting streak gold as guaranteed interest.", "Selling the active tank to reach a multiple of ten."],
    counterCase: "If your economy augment changes the interest cap or thresholds, use its tooltip and the income preview instead of this table.",
    exercise: "Predict the interest before and after a purchase. Compare with the income preview and explain any difference.",
    compSlugs: ["gu-feng-fast-9", "bodyguard-jax"],
  }),
  lesson({
    slug: "positioning-basics", category: "Basics", title: "Keep your carry alive for another cast",
    lesson: { level: "Beginner", moment: "Voor gevecht", objective: "Move one unit in response to a specific threat." },
    answers: "Why does my back row die while my tank is still alive?",
    dek: "Trace the first hit on your carry before swapping the whole board.",
    quickAnswer: ["Put a defender in the approach lane and separate your carry from nearby targets of area damage.", "If the first hit bypasses the tank, scout the attacker’s ability before moving again."],
    stats: { scope: "Aurora jump distance in hexes · Riot 19.2, not attack range", items: [{ label: "Before", value: "10" }, { label: "19.2", value: "4" }] },
    evidence: [{ label: "Patch fact · Riot", text: "Riot reduced Aurora’s jump distance from ten hexes to four. This is not a rule for other champions." }],
    judgement: "I test one move at a time so I can tell whether it changed the first target.",
    sections: [
      step("rows", "Start with the path", "Your ranged carry stands back right. An enemy walks down the open right edge. Move a defender toward that edge and keep the carry behind it."),
      step("jobs", "Watch the defender", "If the defender walks away before contact, move it closer to the incoming enemy. Check the actual first target, not just the starting tiles."),
      step("shapes", "Separate splash targets", "If one spell hits both damage dealers, move the secondary dealer to the other side. Keep the main carry protected."),
      step("range", "Check a short jump", "An old diagram may assume Aurora can cross the board. With a four-hex jump, trace her possible landing area from her position at cast time. Do not assume the opposite corner is always safe."),
      step("scout", "Before the timer ends", "Check two possible opponents. If both attack the same side, protect that lane first. If their threats differ, keep a defender central."),
      step("review", "Stop moving when the problem changes", "If the carry now casts twice but the enemy tank survives, look at damage and items rather than swapping sides again."),
    ],
    mistakes: ["Clumping both carries behind one tank against area damage.", "Treating a jump distance as spell range."],
    counterCase: "Against a spell that targets the farthest unit, the back corner can invite the first hit. Try a spare unit farther away than your carry.",
    exercise: "Predict who gets hit first, move one defender and count your carry’s casts. Check the prediction against the same opponent.",
    sources: [riot], compSlugs: ["rock-aurora", "classic-jhin"],
  }),
  lesson({
    slug: "reading-a-tier-list", category: "Basics", title: "When two tier lists disagree",
    lesson: { level: "Beginner", moment: "Voor de match", objective: "Compare dates, variants and sample sizes before choosing a comp." },
    answers: "One site says Jax is S and another says A. Should I force him?",
    dek: "Check whether the lists even describe the same team and patch window.",
    quickAnswer: ["Do not force Jax from a letter. Check the units, dates and ranks behind each rating.", "If the sample spans a balance change, use the comp as a candidate, not a prediction. Drop it if your items and shops point elsewhere."],
    stats: { scope: "Editorial snapshots on 29 December 2026 · not our match results", items: [{ label: "tft.build · Bodyguard Jax", value: "S" }, { label: "TFT Academy · JAXDD", value: "A" }] },
    evidence: [
      { label: "External ratings", text: "The tft.build window covered December 16–29. We do not have a comparable post-change sample for both variants." },
      { label: "Patch fact · Riot", text: "Riot weakened Jax on December 18, partway through that window." },
    ],
    judgement: "I would shortlist both, then check the actual carries and items before treating them as the same plan.",
    sections: [
      step("letter", "Read the label", "A letter is a rating, not your probability of finishing top four. Check whether it comes from editors or match results."),
      step("sample", "Find the denominator", "The tft.build snapshot covered 15,396 Diamond+ games across KR, EUW and NA. That is not 15,396 Jax boards. Look for the count on the comp itself."),
      step("floor-ceiling", "Compare the same outcome", "A comp that wins more often can still finish outside the top four more often. Compare top-four rates with top-four rates, not first-place rates."),
      step("disagreement", "Check the lineup", "Compare the main carry, tank and roll level. If one team uses Jax as a supporting unit, its result cannot settle whether to chase a three-star Jax carry."),
      step("labels", "When the sample is missing", "Treat missing data as unknown, not zero. With no early copies and two rivals, play your upgraded alternative rather than chasing the higher letter."),
    ],
    mistakes: ["Using all games as the sample for one team.", "Calling a mixed date window post-change data."],
    counterCase: "If both samples match on patch, rank and lineup, and your opening fits both, comparable results can break the tie.",
    exercise: "Pick two lists and record their dates, carry and board count. Mark missing fields unknown and name one reason to skip the higher-rated team.",
    sources: [riot, { label: "tft.build · rotating list", href: "https://tft.build/comps/" }, { label: "TFT Academy · rotating list", href: "https://tftacademy.com/" }], compSlugs: ["bodyguard-jax"],
  }),
];

// Comp recommendations and the sitemap use only the active collection.
export const guides: Guide[] = baseGuides;
export const archivedGuides = guides191c;

export function guideEvidence(guide: Guide) {
  return guide.evidence?.map(entry => ({
    label: entry.label === "Measured by TeeFFTee"
      ? `${entry.label} · n=${entry.boards.toLocaleString("en-US")} boards`
      : entry.label,
    text: entry.text,
  })) ?? [{ label: "Measured", text: guide.measured }];
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug) ?? archivedGuides.find((guide) => guide.slug === slug);
}
