import assert from "node:assert/strict";
import test from "node:test";
import { filterGuides } from "@/app/guides/guide-finder";
import { guides } from "@/content/guides";

const cards = guides.map(guide => ({
  ...guide, group: "", keywords: guide.quickAnswer.join(" "),
}));

for (const [query, level, slug] of [
  ["contested reroll", "Gevorderd", "reroll-or-move-on"],
  ["betwiste reroll", "Gevorderd", "reroll-or-move-on"],
  ["weak board 4-2", "Beginner", "roll-or-level"],
  ["zwak bord 4-2", "Beginner", "roll-or-level"],
  ["Rod and Belt", "Beginner", "item-economy"],
  ["AP or AD", "Beginner", "opener-ap-or-ad"],
  ["levelen", "Beginner", "roll-or-level"],
] as const) {
  test(`gids zoeken: ${query} (${level})`, () => {
    const matches = filterGuides(cards, query, level);
    assert.ok(matches.some(card => card.slug === slug));
    const other = level === "Beginner" ? "Gevorderd" : "Beginner";
    assert.ok(!filterGuides(cards, query, other).some(card => card.slug === slug));
  });
}
