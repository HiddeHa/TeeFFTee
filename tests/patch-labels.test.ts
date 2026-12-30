import assert from "node:assert/strict";
import test from "node:test";

import { editorialSourceLabel } from "@/components/comp-filters";
import { site } from "@/content/site";
import type { CompListItem } from "@/lib/data";

function comp(slug: string, patch: string): CompListItem {
  return {
    slug,
    name: slug,
    tier: "A",
    patch,
    visibleStats: null,
  } as unknown as CompListItem;
}

test("audited comps carry the current-patch review label", () => {
  assert.equal(
    editorialSourceLabel(comp("renegade-qiyana", "19.1")),
    `${site.currentPatch} review (S/S · tactics.tools 3.99 avg)`,
  );
});

test("non-audited comps keep the patch of their source read, marked as a read", () => {
  const label = editorialSourceLabel(comp("some-comp", "19.1"));
  assert.equal(label, "19.1 read");
  assert.ok(!label.includes(`${site.currentPatch} review`));
});
