import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test, { after } from "node:test";

import { getDb, useHttpDriver } from "../src/db/client";

import { handleMcpRequest, handleRpc, type JsonRpcResponse } from "../mcp/server";
import type { ToolResult } from "../mcp/data";

/**
 * TFT Coach tests.
 *
 * Protocol tests run everywhere. DB-backed tool tests use the site's driver
 * selection (TCP on Node by default) and close the TCP pool after the suite.
 * Without DATABASE_URL (CI has no database) those tests skip cleanly.
 */
function loadDatabaseUrl(): boolean {
  if (process.env.DATABASE_URL) return true;
  for (const file of [".env", ".env.local"]) {
    if (!existsSync(file)) continue;
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const match = /^\s*DATABASE_URL\s*=\s*(.+?)\s*$/.exec(line);
      if (match?.[1]) {
        process.env.DATABASE_URL = match[1].replace(/^["']|["']$/g, "");
        return true;
      }
    }
  }
  return false;
}

const hasDatabase = loadDatabaseUrl();
if (hasDatabase && !useHttpDriver()) {
  after(async () => {
    // getDb's shared query type omits the postgres.js client.
    const db = getDb() as ReturnType<typeof getDb> & { $client: import("postgres").Sql };
    await db.$client.end();
  });
}

const dbSkip = hasDatabase ? false : "DATABASE_URL is not set; DB-backed MCP tests skipped";

async function rpcTool(name: string, args: Record<string, unknown>): Promise<ToolResult> {
  const response = await handleRpc({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name, arguments: args },
  });
  assert.ok(response, "tools/call must return a response");
  assert.equal(response.error, undefined, `unexpected RPC error: ${response.error?.message}`);
  const result = response.result as ToolResult;
  assert.ok(Array.isArray(result.content) && result.content.length > 0, "result has text content");
  return result;
}

function structured(result: ToolResult): Record<string, any> {
  return (result.structuredContent ?? {}) as Record<string, any>;
}

/* -------------------------------------------------------------------------- */
/* Protocol                                                                   */
/* -------------------------------------------------------------------------- */

test("initialize returns tools capability, instructions and the measured wording", async () => {
  const response = await handleRpc({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "mcp-test", version: "1.0.0" },
    },
  });
  assert.ok(response?.result);
  const result = response.result as Record<string, any>;
  assert.equal(result.protocolVersion, "2025-06-18");
  assert.equal(result.serverInfo.name, "tft-coach");
  assert.equal(result.serverInfo.title, "TFT Coach");
  assert.ok(result.capabilities.tools);
  assert.match(result.instructions, /how many games/i);
  assert.match(result.instructions, /19\.2 ladder games, 19\.2 rules/);
  assert.match(result.instructions, /Augments/i);
});

test("tools/list returns the six version 1 tools with input schemas", async () => {
  const response = await handleRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.ok(response?.result);
  const tools = (response.result as { tools: { name: string; inputSchema: unknown }[] }).tools;
  const names = tools.map((tool) => tool.name).sort();
  assert.deepEqual(names, [
    "get_comp",
    "how_to_use",
    "item_stats",
    "list_comps",
    "trait_stats",
    "unit_stats",
  ]);
  for (const tool of tools) {
    assert.equal((tool.inputSchema as { type?: string }).type, "object");
  }
});

test("HTTP endpoint handles POST, notifications, GET and parse errors", async () => {
  const initResponse = await handleMcpRequest(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: "init-1",
        method: "initialize",
        params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "http-test", version: "1" } },
      }),
    }),
  );
  assert.equal(initResponse.status, 200);
  const initBody = (await initResponse.json()) as JsonRpcResponse;
  assert.equal(initBody.id, "init-1");
  assert.ok(initBody.result);

  const notification = await handleMcpRequest(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    }),
  );
  assert.equal(notification.status, 202);

  const getResponse = await handleMcpRequest(
    new Request("http://localhost/api/mcp", { method: "GET" }),
  );
  assert.equal(getResponse.status, 405);

  const badJson = await handleMcpRequest(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{not json",
    }),
  );
  assert.equal(badJson.status, 400);
  const parseError = (await badJson.json()) as JsonRpcResponse;
  assert.equal(parseError.error?.code, -32700);
});

test("unknown method and unknown tool return clear JSON-RPC errors", async () => {
  const methodResponse = await handleRpc({ jsonrpc: "2.0", id: 3, method: "does/not-exist" });
  assert.equal(methodResponse?.error?.code, -32601);
  assert.match(methodResponse?.error?.message ?? "", /Method not found/);

  const toolResponse = await handleRpc({
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: { name: "not_a_tool", arguments: {} },
  });
  assert.equal(toolResponse?.error?.code, -32602);
  assert.match(toolResponse?.error?.message ?? "", /Unknown tool/);
});

/* -------------------------------------------------------------------------- */
/* DB-backed tools                                                            */
/* -------------------------------------------------------------------------- */

test("how_to_use returns the current patch, guide and augment notice", { skip: dbSkip }, async () => {
  const result = await rpcTool("how_to_use", {});
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.currentPatch, "19.2");
  assert.equal(data.augmentsIncluded, false);
  assert.equal(data.measuredWording, "19.2 ladder games, 19.2 rules");
  assert.ok(typeof data.data?.study?.boards === "number" && data.data.study.boards > 0);
  const text = result.content[0]!.text;
  assert.match(text, /current patch 19\.2/i);
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);
  assert.match(text, /games/i);
  assert.match(text, /I have Ahri 2 and two belts at 4-1, what should I play\?/);
});

test("list_comps returns measured comps with games, rates and wording", { skip: dbSkip }, async () => {
  const result = await rpcTool("list_comps", { minGames: 20 });
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.patch, "19.2");
  assert.ok(data.comps.length > 0, "at least one comp with 20+ games");
  assert.equal(data.measuredCard.wording, "19.2 ladder games, 19.2 rules");
  for (const comp of data.comps as Record<string, any>[]) {
    assert.equal(typeof comp.name, "string");
    assert.ok(comp.games >= 20, `${comp.name} respects minGames`);
    assert.ok(comp.avgPlacement >= 1 && comp.avgPlacement <= 8);
    assert.ok(comp.winRatePercent >= 0 && comp.winRatePercent <= 100);
    assert.ok(comp.pickRatePercent >= 0 && comp.pickRatePercent <= 100);
  }
  const pyke = (data.comps as Record<string, any>[]).find((comp) => comp.name === "Juggernaut Pyke");
  assert.ok(pyke, "Juggernaut Pyke is in the measured comp list");
  assert.ok(data.totalGamesListed >= pyke.games);
  const text = result.content[0]!.text;
  assert.match(text, /games/i);
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);

  // A higher minimum filters the list; default matches minGames 20. The live
  // 60-match corpus has comps above 40 games, but none at 200 yet.
  const bigger = await rpcTool("list_comps", { minGames: 40 });
  const biggerData = structured(bigger);
  assert.ok((biggerData.comps as Record<string, any>[]).length > 0);
  assert.ok((biggerData.comps as Record<string, any>[]).length < (data.comps as any[]).length);
  for (const comp of biggerData.comps as Record<string, any>[]) {
    assert.ok(comp.games >= 40);
  }
  const defaults = structured(await rpcTool("list_comps", {}));
  assert.equal(defaults.minGames, 20);
});

test("get_comp returns units, items, traits, leveling notes and measured cards", { skip: dbSkip }, async () => {
  const result = await rpcTool("get_comp", { name: "Choreographer Ahri" });
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.comp.name, "Choreographer Ahri");
  assert.equal(data.comp.setNumber, 19);

  const units = data.units as Record<string, any>[];
  assert.ok(units.length >= 8);
  const ahri = units.find((unit) => unit.name === "Ahri");
  assert.ok(ahri, "Ahri is on the board");
  assert.equal(ahri.id, "SET19_ahri");
  assert.ok(
    (ahri.items as { name: string | null }[]).some((item) => item.name === "Jeweled Gauntlet"),
    "Ahri holds Jeweled Gauntlet",
  );
  const garen = units.find((unit) => unit.name === "Garen");
  assert.ok(garen, "Garen is on the board");
  assert.ok(
    (garen.itemPriority as { name: string | null }[]).some((item) => item.name === "Warmog's Armor"),
    "Garen priority includes Warmog's Armor (two belts)",
  );

  const traits = data.traits as { name: string; units: number; breakpoints: number[] }[];
  assert.ok(traits.some((trait) => trait.name === "Choreographer"));
  assert.ok(traits.every((trait) => trait.units >= 1 && Array.isArray(trait.breakpoints)));

  assert.ok(typeof data.leveling.notes === "string" && data.leveling.notes.length > 20);
  assert.ok(Array.isArray(data.leveling.stages) && data.leveling.stages.length === 4);
  assert.equal(data.augments, null);

  const measured = data.measured as Record<string, any>;
  assert.ok(measured, "measured card exists");
  assert.equal(measured.wording, "19.2 ladder games, 19.2 rules");
  assert.ok(measured.games > 0);
  assert.ok(measured.avgPlacement >= 1 && measured.avgPlacement <= 8);
  assert.ok(Array.isArray(measured.cards) && measured.cards.length >= 4);
  assert.match(measured.scope, /19\.2 ladder games, 19\.2 rules/);

  const text = result.content[0]!.text;
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);
  assert.match(text, /games/);
  assert.match(text, /Choreographer/);
  assert.match(text, /Warmog/);

  // Slug and lowercase name resolve to the same comp.
  const bySlug = await rpcTool("get_comp", { name: "choreographer-ahri" });
  assert.equal(structured(bySlug).comp.name, "Choreographer Ahri");
  const byLower = await rpcTool("get_comp", { name: "juggernaut pyke" });
  assert.equal(structured(byLower).comp.name, "Juggernaut Pyke");
});

test("unit_stats returns average placement, games and best items", { skip: dbSkip }, async () => {
  const result = await rpcTool("unit_stats", { name: "Ahri" });
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.unit.name, "Ahri");
  assert.equal(data.unit.id, "SET19_ahri");
  assert.ok(data.games > 0);
  assert.ok(data.avgPlacement >= 1 && data.avgPlacement <= 8);
  const bestItems = data.bestItems as Record<string, any>[];
  assert.ok(bestItems.length > 0, "Ahri has measured items");
  for (const item of bestItems) {
    assert.equal(typeof item.name, "string");
    assert.ok(item.games >= 15);
    assert.ok(item.avgPlacement >= 1 && item.avgPlacement <= 8);
  }
  assert.equal(data.measured.wording, "19.2 ladder games, 19.2 rules");
  const text = result.content[0]!.text;
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);
  assert.match(text, /games/);

  const byId = await rpcTool("unit_stats", { name: "SET19_vayne" });
  assert.equal(structured(byId).unit.name, "Vayne");
});

test("item_stats returns average placement, games and boards", { skip: dbSkip }, async () => {
  const result = await rpcTool("item_stats", { name: "Guinsoo's Rageblade" });
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.item.id, "TFT_Item_GuinsoosRageblade");
  assert.equal(data.item.name, "Guinsoo's Rageblade");
  assert.ok(data.games > 0);
  assert.ok(data.boards > 0);
  assert.ok(data.avgPlacement >= 1 && data.avgPlacement <= 8);
  assert.equal(data.measured.wording, "19.2 ladder games, 19.2 rules");
  assert.match(data.measured.scope, /19\.2 ladder games, 19\.2 rules/);
  const text = result.content[0]!.text;
  assert.match(text, /games/);
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);

  // Punctuation-insensitive name lookup and exact id lookup.
  const noApostrophe = await rpcTool("item_stats", { name: "Guinsoos Rageblade" });
  assert.equal(structured(noApostrophe).item.id, "TFT_Item_GuinsoosRageblade");
  const byId = await rpcTool("item_stats", { name: "TFT_Item_JeweledGauntlet" });
  assert.equal(structured(byId).item.name, "Jeweled Gauntlet");
});

test("trait_stats returns average placement, games and common units", { skip: dbSkip }, async () => {
  const result = await rpcTool("trait_stats", { name: "Juggernaut" });
  assert.notEqual(result.isError, true);
  const data = structured(result);
  assert.equal(data.trait.id, "SET19_juggernaut");
  assert.equal(data.trait.name, "Juggernaut");
  assert.deepEqual(data.trait.breakpoints, [2, 4, 6]);
  assert.ok(data.games > 0);
  assert.ok(data.avgPlacement >= 1 && data.avgPlacement <= 8);
  assert.ok(data.avgTier !== null && data.avgTier >= 1);
  const commonUnits = data.commonUnits as Record<string, any>[];
  assert.ok(commonUnits.length > 0, "common units are measured from the crawl");
  for (const unit of commonUnits) {
    assert.equal(typeof unit.name, "string");
    assert.ok(unit.boards > 0);
  }
  assert.equal(data.measured.wording, "19.2 ladder games, 19.2 rules");
  const text = result.content[0]!.text;
  assert.match(text, /games/);
  assert.match(text, /19\.2 ladder games, 19\.2 rules/);

  const kda = await rpcTool("trait_stats", { name: "K/DA" });
  assert.equal(structured(kda).trait.id, "SET19_kda");
});

test("unknown names and bad input give clean errors, not invented data", { skip: dbSkip }, async () => {
  const badComp = await rpcTool("get_comp", { name: "Not A Real Comp" });
  assert.equal(badComp.isError, true);
  assert.match(badComp.content[0]!.text, /Unknown comp/);
  assert.match(badComp.content[0]!.text, /list_comps/);

  const badUnit = await rpcTool("unit_stats", { name: "NotAChampion" });
  assert.equal(badUnit.isError, true);
  assert.match(badUnit.content[0]!.text, /Unknown unit/);

  const badItem = await rpcTool("item_stats", { name: "Definitely Not An Item" });
  assert.equal(badItem.isError, true);
  assert.match(badItem.content[0]!.text, /Unknown item/);

  const badTrait = await rpcTool("trait_stats", { name: "Definitely Not A Trait" });
  assert.equal(badTrait.isError, true);
  assert.match(badTrait.content[0]!.text, /Unknown trait/);

  const missingName = await rpcTool("get_comp", {});
  assert.equal(missingName.isError, true);
  assert.match(missingName.content[0]!.text, /required/);

  const badMinGames = await rpcTool("list_comps", { minGames: -1 });
  assert.equal(badMinGames.isError, true);
  assert.match(badMinGames.content[0]!.text, /minGames/);

  const fractionalMinGames = await rpcTool("list_comps", { minGames: 1.5 });
  assert.equal(fractionalMinGames.isError, true);
  assert.match(fractionalMinGames.content[0]!.text, /minGames/);

  const badPatch = await rpcTool("list_comps", { patch: "99.9" });
  assert.equal(badPatch.isError, true);
  assert.match(badPatch.content[0]!.text, /Unknown patch/);
});
