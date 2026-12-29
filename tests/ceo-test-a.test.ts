import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("docs/ceo-test-a.md bevat minstens drie regels", () => {
  const text = readFileSync("docs/ceo-test-a.md", "utf8");
  const lines = text.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();
  assert.ok(lines.length >= 3, `Minstens 3 regels verwacht, ${lines.length} gevonden`);
});
