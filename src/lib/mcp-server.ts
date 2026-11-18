import { siteConfig } from "@/lib/site-config";
import { services, getServiceBySlug } from "@/lib/services-data";
import { generalFaqs } from "@/lib/faq-data";
import { contactInfo, serviceList } from "@/lib/agent-content";
import { localizePath, type Locale } from "@/i18n/config";
import { localize } from "@/i18n/translate";
import { stripRichText } from "@/lib/rich-text";

// A small, read-only MCP server (Streamable HTTP transport, stateless, JSON
// responses) that lets AI agents look up our services, contact details and
// FAQs. It is served at /api/mcp and described by the Server Card at
// /.well-known/mcp/server-card.json. It never writes anything: quotes still go
// through the website form, WhatsApp or a phone call.

export const MCP_SERVER_NAME = "toptiertechservices";
export const MCP_SERVER_TITLE = siteConfig.name;
export const MCP_SERVER_VERSION = "1.0.0";
export const MCP_ENDPOINT = `${siteConfig.url}/api/mcp`;
export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const MCP_INSTRUCTIONS =
  "Look up the Dubai property maintenance services offered by Top Tier Technical Services, their contact details, opening hours and FAQs. Pass locale \"ar\" for Arabic answers. To book or get a quote, send the customer to the contact page, WhatsApp or the phone number from get_contact_info.";

const localeInput = {
  locale: {
    type: "string",
    enum: ["en", "ar"],
    description: "Language of the answer: \"en\" (English, default) or \"ar\" (Arabic).",
  },
};

export const mcpTools = [
  {
    name: "list_services",
    title: "List services",
    description: "List every maintenance, repair and renovation service offered in Dubai, with a short description and page URL.",
    inputSchema: { type: "object", properties: { ...localeInput }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_service",
    title: "Get service details",
    description: "Get the details of one service: overview, common problems it fixes, what is included and how the work is done.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: services.map((service) => service.slug),
          description: "Service slug, as returned by list_services.",
        },
        ...localeInput,
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_contact_info",
    title: "Get contact details",
    description: "Get the phone number, WhatsApp link, email, address, opening hours and trade licence number.",
    inputSchema: { type: "object", properties: { ...localeInput }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "get_faqs",
    title: "Get FAQs",
    description: "Get answers to common questions about coverage, quotations, emergencies and maintenance contracts.",
    inputSchema: { type: "object", properties: { ...localeInput }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
] as const;

type JsonRpcId = string | number | null;
interface JsonRpcRequest {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown>;
}

const ok = (id: JsonRpcId, result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: JsonRpcId, code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

function toolResult(data: unknown) {
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    structuredContent: data,
    isError: false,
  };
}

function callTool(name: string, args: Record<string, unknown>) {
  const locale: Locale = args.locale === "ar" ? "ar" : "en";
  switch (name) {
    case "list_services":
      return toolResult({ services: serviceList(locale) });
    case "get_service": {
      const found = typeof args.slug === "string" ? getServiceBySlug(args.slug) : undefined;
      if (!found) {
        return { content: [{ type: "text", text: `Unknown service slug. Call list_services for valid slugs.` }], isError: true };
      }
      const service = localize(locale, found);
      return toolResult({
        slug: service.slug,
        title: service.title,
        description: service.description,
        overview: service.overview,
        problems: service.problems,
        included: service.included,
        approach: service.approach,
        url: `${siteConfig.url}${localizePath(`/services/${service.slug}`, locale)}`,
      });
    }
    case "get_contact_info":
      return toolResult(contactInfo(locale));
    case "get_faqs":
      return toolResult({ faqs: localize(locale, generalFaqs).map((faq) => ({ ...faq, answer: stripRichText(faq.answer) })) });
    default:
      return null;
  }
}

// Handles one JSON-RPC message. Returns undefined for notifications (no reply).
export function handleMcpMessage(message: JsonRpcRequest) {
  const isNotification = message.id === undefined;
  const id = message.id ?? null;
  if (message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return isNotification ? undefined : fail(id, -32600, "Invalid Request");
  }
  if (isNotification) return undefined;

  const params = message.params ?? {};
  switch (message.method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return ok(id, {
        protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: MCP_SERVER_NAME, title: MCP_SERVER_TITLE, version: MCP_SERVER_VERSION, websiteUrl: siteConfig.url },
        instructions: MCP_INSTRUCTIONS,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: mcpTools });
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const args = (params.arguments ?? {}) as Record<string, unknown>;
      const result = callTool(name, args);
      return result ? ok(id, result) : fail(id, -32602, `Unknown tool: ${name}`);
    }
    default:
      return fail(id, -32601, `Method not found: ${message.method}`);
  }
}
