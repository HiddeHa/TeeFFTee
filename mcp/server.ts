/**
 * TFT Coach — MCP JSON-RPC server (Streamable HTTP, stateless).
 *
 * Mounted at `/api/mcp` by `src/app/api/mcp/route.ts`. No SDK dependency is
 * needed: the MCP surface used here is JSON-RPC 2.0 over a single POST route,
 * which is the Streamable HTTP transport without sessions or server push.
 *
 * Supported methods: initialize, notifications/* (accepted with 202), ping,
 * tools/list, tools/call.
 */
import {
  errorResult,
  getComp,
  howToUse,
  itemStats,
  listComps,
  ToolError,
  traitStats,
  unitStats,
  type ToolResult,
} from "./data";
import {
  DEFAULT_PATCH,
  DOCS_PATH,
  MCP_PATH,
  MEASURED_WORDING,
  RULES_LABEL,
  SERVER_NAME,
  SERVER_TITLE,
  SERVER_VERSION,
  SET_NUMBER,
  SAMPLE_PROMPT,
} from "./constants";

export type JsonRpcId = string | number | null;

export type JsonRpcResponse = {
  jsonrpc: "2.0";
  id: JsonRpcId;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
};

type ToolDefinition = {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: {
    readOnlyHint: boolean;
    destructiveHint: boolean;
    idempotentHint: boolean;
    openWorldHint: boolean;
  };
};

const READ_ONLY = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
} as const;

export const TOOLS: ToolDefinition[] = [
  {
    name: "list_comps",
    title: "List comps",
    description:
      `List the best Set ${SET_NUMBER} comps measured on the ladder, with name, pick rate, win rate, average placement and games. Optional patch (default ${DEFAULT_PATCH}) and minimum games (default 20). Sorted by average placement. Every row states its games; measured cards use "${MEASURED_WORDING}".`,
    inputSchema: {
      type: "object",
      properties: {
        patch: {
          type: "string",
          description: `Patch label, for example ${DEFAULT_PATCH}. Defaults to the current patch with Set 19 comp data.`,
        },
        minGames: {
          type: "integer",
          minimum: 0,
          description: "Only include comps with at least this many games. Defaults to 20.",
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "get_comp",
    title: "Get comp",
    description:
      `Get one Set ${SET_NUMBER} comp by name or slug: units, items per unit, traits, leveling notes and the measured cards (games, average placement, top 4, win rate, pick rate). Unknown names return a clear error. Measured cards use "${MEASURED_WORDING}". Augments are not included in version 1.`,
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: 'Comp name or slug, for example "Choreographer Ahri" or "juggernaut-vayne-pyke".',
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "unit_stats",
    title: "Unit stats",
    description:
      `Get ladder stats for one Set ${SET_NUMBER} unit: average placement, games, top 4/win/pick rates and the best items by average placement (each with its games). Unknown names return a clear error. Measured cards use "${MEASURED_WORDING}".`,
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: 'Champion name or Riot id, for example "Ahri" or "SET19_ahri".',
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "item_stats",
    title: "Item stats",
    description:
      `Get ladder stats for one Set ${SET_NUMBER} item: average placement, games (item appearances), boards, pick rate and the units that finish best with it. Unknown names return a clear error. Measured cards use "${MEASURED_WORDING}".`,
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: 'Item name or id, for example "Guinsoo\'s Rageblade" or "TFT_Item_JeweledGauntlet".',
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "trait_stats",
    title: "Trait stats",
    description:
      `Get ladder stats for one Set ${SET_NUMBER} trait: average placement, games, average activation tier and the most common units on boards with that trait active. Unknown names return a clear error. Measured cards use "${MEASURED_WORDING}".`,
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: 'Trait name or id, for example "Juggernaut", "K/DA" or "SET19_juggernaut".',
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: "how_to_use",
    title: "How to use TFT Coach",
    description:
      `Short guide to the TFT Coach tools, the answer rules and the current patch (Set ${SET_NUMBER}, patch ${DEFAULT_PATCH}, ${RULES_LABEL} rules).`,
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
];

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const LATEST_PROTOCOL_VERSION = "2025-06-18";

const SERVER_INSTRUCTIONS = [
  `TFT Coach is TeeFFTee's read-only Set ${SET_NUMBER} TFT meta server (patch ${DEFAULT_PATCH}, ${RULES_LABEL} rules, Master+ · EUW + KR).`,
  "Call the tools for measured ladder numbers instead of relying on memory.",
  "Every answer must state how many games it is based on (each tool result carries the sample).",
  `Measured cards keep the site's wording: "${MEASURED_WORDING}".`,
  "Never invent numbers. If a tool returns no sample or an error, say so.",
  "Unknown comp, unit, item or trait names return a clear error; use a valid name or call list_comps.",
  "Augments are empty in the data and are not included in version 1.",
  `Sample prompt: "${SAMPLE_PROMPT}"`,
].join(" ");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidId(value: unknown): value is JsonRpcId {
  return (
    value === null ||
    typeof value === "string" ||
    (typeof value === "number" && Number.isFinite(value))
  );
}

function rpcResult(id: JsonRpcId, result: unknown): JsonRpcResponse {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id: JsonRpcId, code: number, message: string): JsonRpcResponse {
  return { jsonrpc: "2.0", id, error: { code, message } };
}

/** Strip anything that could leak a connection string into a public error. */
function sanitizeError(message: string): string {
  return message
    .replace(/postgres(?:ql)?:\/\/[^\s"']+/gi, "postgres://[redacted]")
    .replace(/npg_[A-Za-z0-9]+/g, "npg_[redacted]")
    .slice(0, 200);
}

export async function callTool(name: string, rawArgs: unknown): Promise<ToolResult> {
  if (!TOOLS.some((tool) => tool.name === name)) {
    return errorResult(
      `Unknown tool "${name}". Available tools: ${TOOLS.map((tool) => tool.name).join(", ")}.`,
    );
  }
  const args = isRecord(rawArgs) ? rawArgs : {};

  try {
    switch (name) {
      case "list_comps":
        return await listComps(args);
      case "get_comp":
        return await getComp(args);
      case "unit_stats":
        return await unitStats(args);
      case "item_stats":
        return await itemStats(args);
      case "trait_stats":
        return await traitStats(args);
      case "how_to_use":
        return await howToUse();
      default:
        return errorResult(`Unknown tool "${name}".`);
    }
  } catch (error) {
    if (error instanceof ToolError) {
      return errorResult(error.message);
    }
    console.error(
      `[mcp] tool ${name} failed: ${error instanceof Error ? error.message : String(error)}`,
    );
    return errorResult(
      `Could not read the TFT data right now: ${sanitizeError(error instanceof Error ? error.message : String(error))}`,
    );
  }
}

/**
 * Handle one JSON-RPC message. Returns null for notifications (no response).
 */
export async function handleRpc(message: unknown): Promise<JsonRpcResponse | null> {
  if (!isRecord(message)) {
    return rpcError(null, -32600, "Invalid Request: expected a JSON-RPC 2.0 object.");
  }

  const { id, method, params } = message;
  const hasId = "id" in message;
  const isNotification = !hasId;

  if (message.jsonrpc !== "2.0" || typeof method !== "string") {
    return rpcError(isValidId(id) ? id : null, -32600, 'Invalid Request: expected jsonrpc "2.0" and a string method.');
  }

  if (isNotification) {
    // notifications/initialized and any other notification need no response.
    return null;
  }

  if (!isValidId(id)) {
    return rpcError(null, -32600, "Invalid Request: id must be a string, number or null.");
  }

  switch (method) {
    case "initialize": {
      const requested =
        isRecord(params) && typeof params.protocolVersion === "string"
          ? params.protocolVersion
          : undefined;
      const protocolVersion =
        requested && PROTOCOL_VERSIONS.includes(requested)
          ? requested
          : LATEST_PROTOCOL_VERSION;
      return rpcResult(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SERVER_NAME, title: SERVER_TITLE, version: SERVER_VERSION },
        instructions: SERVER_INSTRUCTIONS,
      });
    }

    case "ping":
      return rpcResult(id, {});

    case "tools/list":
      return rpcResult(id, { tools: TOOLS });

    case "tools/call": {
      if (!isRecord(params) || typeof params.name !== "string" || params.name.trim().length === 0) {
        return rpcError(id, -32602, 'Invalid params: expected { name: string, arguments?: object }.');
      }
      const toolName = params.name.trim();
      if (!TOOLS.some((tool) => tool.name === toolName)) {
        return rpcError(
          id,
          -32602,
          `Unknown tool "${toolName}". Available tools: ${TOOLS.map((tool) => tool.name).join(", ")}.`,
        );
      }
      const result = await callTool(toolName, params.arguments);
      return rpcResult(id, result);
    }

    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

const BASE_HEADERS: Record<string, string> = {
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, GET, OPTIONS",
  "access-control-allow-headers": "content-type, accept, mcp-protocol-version, mcp-session-id",
};

function jsonResponse(body: unknown, status: number, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...BASE_HEADERS, "content-type": "application/json", ...extraHeaders },
  });
}

/**
 * Streamable HTTP transport entry point.
 *
 * POST carries JSON-RPC messages and receives a JSON response (or 202 for a
 * notification). GET/DELETE return 405: this server is stateless and has no
 * server-initiated stream. OPTIONS answers CORS preflight.
 */
export async function handleMcpRequest(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: BASE_HEADERS });
  }

  if (request.method === "GET" || request.method === "DELETE") {
    return jsonResponse(
      {
        error: `TFT Coach is a stateless Streamable HTTP MCP server. Send JSON-RPC POST requests to ${MCP_PATH}. Docs: ${DOCS_PATH}`,
      },
      405,
      { allow: "POST, OPTIONS" },
    );
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: `Method ${request.method} is not allowed.` }, 405, {
      allow: "POST, OPTIONS",
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: request body must be valid JSON." } },
      400,
    );
  }

  if (Array.isArray(body)) {
    return jsonResponse(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid Request: JSON-RPC batches are not supported." },
      },
      400,
    );
  }

  const response = await handleRpc(body);
  if (response === null) {
    return new Response(null, { status: 202, headers: BASE_HEADERS });
  }
  return jsonResponse(response, 200);
}
