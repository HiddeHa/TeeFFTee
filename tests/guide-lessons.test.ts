import assert from "node:assert/strict";
import test from "node:test";
import config from "../next.config";
import { comps } from "../src/content/comps";
import { archivedGuides, getGuide, guides } from "../src/content/guides";

test("acht historische gidsen blijven bereikbaar buiten actuele aanbevelingen", () => {
  assert.equal(archivedGuides.length, 8);
  assert.ok(guides.every(guide => guide.patch !== "19.1c"));
  for (const guide of archivedGuides) {
    assert.equal(getGuide(guide.slug), guide);
    assert.equal(guide.patch, "19.1c");
    assert.ok(guide.sources?.length && guide.updatedAt && guide.stats.scope.includes("19.1"));
  }
});

test("basislessen hebben een oefening en verwijzen naar Set 19", () => {
  for (const slug of ["strongest-board", "item-economy", "opener-ap-or-ad", "reroll-or-move-on", "roll-or-level", "gold-income", "positioning-basics", "reading-a-tier-list"]) {
    const guide = getGuide(slug);
    assert.ok(guide?.lesson?.objective, slug);
    assert.ok(guide.sections.some(section => section.id === "practice"), slug);
    assert.ok(guide.compSlugs.length, slug);
    for (const ref of guide.compSlugs) {
      assert.equal(comps.find(comp => comp.slug === ref)?.setNumber, 19, ref);
    }
  }
  assert.equal(new Set(guides.map(guide => guide.slug)).size, guides.length);
});

test("oude flex-URL’s wijzen naar de juiste sectie van de opener", async () => {
  const redirects = await config.redirects?.();
  for (const route of ["ap", "ad"]) {
    const redirect = redirects?.find(entry => entry.source === `/guides/${route}-flex-fast-8-9`);
    assert.equal(redirect?.destination, `/guides/opener-ap-or-ad#${route}`);
    assert.ok(getGuide("opener-ap-or-ad")?.sections.some(section => section.id === route));
  }
});
