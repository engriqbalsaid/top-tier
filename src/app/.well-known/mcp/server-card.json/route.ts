import { siteConfig } from "@/lib/site-config";
import {
  MCP_ENDPOINT,
  MCP_INSTRUCTIONS,
  MCP_SERVER_NAME,
  MCP_SERVER_TITLE,
  MCP_SERVER_VERSION,
  SUPPORTED_PROTOCOL_VERSIONS,
  mcpTools,
} from "@/lib/mcp-server";

// MCP Server Card (SEP-1649): lets agents discover our MCP server, how to reach
// it and what it offers before connecting.
export const dynamic = "force-static";

export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    name: MCP_SERVER_NAME,
    title: MCP_SERVER_TITLE,
    description: `${siteConfig.description} ${MCP_INSTRUCTIONS}`,
    websiteUrl: siteConfig.url,
    serverInfo: { name: MCP_SERVER_NAME, title: MCP_SERVER_TITLE, version: MCP_SERVER_VERSION },
    protocolVersion: SUPPORTED_PROTOCOL_VERSIONS[0],
    supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
    endpoint: MCP_ENDPOINT,
    transport: { type: "streamable-http", url: MCP_ENDPOINT },
    remotes: [{ type: "streamable-http", url: MCP_ENDPOINT }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false, schemes: [] },
    instructions: MCP_INSTRUCTIONS,
    tools: mcpTools.map(({ name, title, description }) => ({ name, title, description })),
    contact: { email: siteConfig.email, url: `${siteConfig.url}/contact` },
  };

  return Response.json(card, {
    headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}
