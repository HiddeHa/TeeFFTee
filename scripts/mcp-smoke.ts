/**
 * Real MCP client smoke check for the deployed TFT Coach endpoint.
 *
 *   npx tsx scripts/mcp-smoke.ts [url]
 *
 * Uses the official Model Context Protocol SDK client over Streamable HTTP.
 * Run `npm run mcp:smoke`; the URL defaults to the production endpoint.
 */
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url =
  process.argv[2] ?? "https://site-1900fe11ad604367a670f605b0e64000.freebuff.page/api/mcp";

function textOf(result: unknown): string {
  const content = (result as { content?: { type: string; text?: string }[] }).content;
  return (content ?? [])
    .filter((entry) => entry.type === "text" && typeof entry.text === "string")
    .map((entry) => entry.text)
    .join("\n");
}

async function main() {
  console.log(`Connecting to ${url}`);
  const client = new Client({ name: "tft-coach-smoke", version: "1.0.0" });
  const transport = new StreamableHTTPClientTransport(new URL(url));
  await client.connect(transport);
  console.log("Connected:", client.getServerVersion());

  const tools = await client.listTools();
  console.log("Tools:", tools.tools.map((tool) => tool.name).join(", "));

  const how = await client.callTool({ name: "how_to_use", arguments: {} });
  console.log("\n--- how_to_use ---\n" + textOf(how));

  // Sample prompt flow: "I have Ahri 2 and two belts at 4-1, what should I play?"
  const comps = await client.callTool({ name: "list_comps", arguments: { minGames: 20 } });
  console.log("\n--- list_comps ---\n" + textOf(comps).split("\n").slice(0, 6).join("\n"));

  const comp = await client.callTool({
    name: "get_comp",
    arguments: { name: "Choreographer Ahri" },
  });
  console.log("\n--- get_comp(Choreographer Ahri) ---\n" + textOf(comp).slice(0, 1800));

  const unit = await client.callTool({ name: "unit_stats", arguments: { name: "Ahri" } });
  console.log("\n--- unit_stats(Ahri) ---\n" + textOf(unit).slice(0, 900));

  const item = await client.callTool({ name: "item_stats", arguments: { name: "Warmog's Armor" } });
  console.log("\n--- item_stats(Warmog's Armor) ---\n" + textOf(item).slice(0, 700));

  const trait = await client.callTool({ name: "trait_stats", arguments: { name: "Juggernaut" } });
  console.log("\n--- trait_stats(Juggernaut) ---\n" + textOf(trait).slice(0, 700));

  const bad = await client.callTool({ name: "unit_stats", arguments: { name: "NotAChampion" } });
  console.log("\n--- unit_stats(NotAChampion) ---");
  console.log("isError:", bad.isError, "|", textOf(bad));

  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
