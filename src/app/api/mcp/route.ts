import { handleMcpMessage } from "@/lib/mcp-server";

// MCP endpoint (Streamable HTTP transport, stateless). Every POST carries a
// JSON-RPC message (or a batch) and gets a JSON reply; there is no session and
// no server-to-client stream, so GET is not supported.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id",
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => undefined);
  if (body === undefined) {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: cors });
  }

  const replies = (Array.isArray(body) ? body : [body]).map(handleMcpMessage).filter((reply) => reply !== undefined);
  if (replies.length === 0) return new Response(null, { status: 202, headers: cors });
  return Response.json(Array.isArray(body) ? replies : replies[0], { headers: cors });
}

export function GET() {
  return new Response("This MCP server does not offer a server-to-client stream. Send JSON-RPC messages with POST.", {
    status: 405,
    headers: { ...cors, Allow: "POST, OPTIONS" },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: cors });
}
