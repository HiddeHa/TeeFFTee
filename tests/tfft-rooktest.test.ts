import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("docs/tfft-rooktest.md exists and contains the word kubus", () => {
  const text = readFileSync("docs/tfft-rooktest.md", "utf8");
  assert.match(text, /\bkubus\b/i);
});
