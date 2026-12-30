import assert from "node:assert/strict";
import test from "node:test";
import { filterGuides } from "@/app/guides/guide-finder";
import { archivedGuides, guides } from "@/content/guides";

// The same card shape the guides page feeds the finder: category as group,
// the quick answer as searchable keyword text.
const cards = guides.map(guide => ({
  ...guide, group: guide.category, keywords: guide.quickAnswer.join(" "),
}));

// Regression: the questions readers actually typed. Editorially added search
// terms belong here, so a lost term fails the suite instead of the search box.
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

test("gids zoeken: vraagwoorden en opvulwoorden blokkeren de match niet", () => {
  assert.ok(filterGuides(cards, "what should I do when my board is weak", "").some(card => card.slug === "roll-or-level"));
  assert.deepEqual(filterGuides(cards, "the and of", "").length, cards.length);
});

test("gids zoeken: archived guides stay out of the current cards", () => {
  const archivedSlugs = new Set(archivedGuides.map(guide => guide.slug));
  assert.ok(archivedGuides.length > 0);
  assert.ok(cards.every(card => !archivedSlugs.has(card.slug)));
});
