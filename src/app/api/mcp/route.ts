import { handleMcpRequest } from "../../../../mcp/server";

/**
 * TFT Coach — public read-only MCP endpoint (Streamable HTTP, stateless).
 * See /mcp for setup instructions and `mcp/` for the server code.
 */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function POST(request: Request) {
  return handleMcpRequest(request);
}

export async function GET(request: Request) {
  return handleMcpRequest(request);
}

export async function DELETE(request: Request) {
  return handleMcpRequest(request);
}

export async function OPTIONS(request: Request) {
  return handleMcpRequest(request);
}
