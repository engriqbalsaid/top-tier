"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/context";

// WebMCP (https://github.com/webmachinelearning/webmcp): registers tools with
// in-browser AI agents through navigator.modelContext, so an agent helping a
// visitor can look up services and contact details or send a quote request
// without scraping the page. The lookups call our MCP server (/api/mcp), so no
// site data is added to the browser bundle. Does nothing in browsers without
// WebMCP.

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: Record<string, boolean>;
  execute: (input: Record<string, unknown>) => Promise<{ content: { type: "text"; text: string }[]; isError?: boolean }>;
}

interface ModelContext {
  registerTool?: (tool: WebMcpTool) => unknown;
  unregisterTool?: (name: string) => void;
}

const text = (value: string, isError = false) => ({ content: [{ type: "text" as const, text: value }], isError });

async function callServerTool(name: string, args: Record<string, unknown>) {
  const response = await fetch("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name, arguments: args } }),
  });
  const reply = await response.json();
  if (reply.error) return text(reply.error.message, true);
  return reply.result;
}

const localeProperty = {
  locale: { type: "string", enum: ["en", "ar"], description: "Answer language. Defaults to the page language." },
};

export function WebMcpTools() {
  const locale = useLocale();

  useEffect(() => {
    const modelContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!modelContext?.registerTool) return;

    const withLocale = (input: Record<string, unknown>) => ({ ...input, locale: input.locale ?? locale });
    const tools: WebMcpTool[] = [
      {
        name: "list_services",
        description: "List the property maintenance, repair and renovation services Top Tier Technical Services offers in Dubai, with page links.",
        inputSchema: { type: "object", properties: { ...localeProperty } },
        annotations: { readOnlyHint: true },
        execute: (input) => callServerTool("list_services", withLocale(input)),
      },
      {
        name: "get_service",
        description: "Get details of one service (overview, problems it fixes, what is included). Use a slug from list_services.",
        inputSchema: {
          type: "object",
          properties: { slug: { type: "string", description: "Service slug from list_services." }, ...localeProperty },
          required: ["slug"],
        },
        annotations: { readOnlyHint: true },
        execute: (input) => callServerTool("get_service", withLocale(input)),
      },
      {
        name: "get_contact_info",
        description: "Get the phone number, WhatsApp link, email, address and opening hours of Top Tier Technical Services.",
        inputSchema: { type: "object", properties: { ...localeProperty } },
        annotations: { readOnlyHint: true },
        execute: (input) => callServerTool("get_contact_info", withLocale(input)),
      },
      {
        name: "request_quote",
        description:
          "Send a quote request to Top Tier Technical Services on the visitor's behalf. Only call this after the visitor has confirmed their name, phone number, the service and a description of the job. The team replies by phone or WhatsApp.",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string", description: "Visitor's full name." },
            phone: { type: "string", description: "Visitor's phone or WhatsApp number, ideally with country code (e.g. +971...)." },
            service: { type: "string", description: "Service needed, e.g. a title from list_services, or \"Not sure / Multiple services\"." },
            description: { type: "string", description: "What needs doing, the property type and the area in Dubai." },
          },
          required: ["name", "phone", "service", "description"],
        },
        execute: async (input) => {
          const fields = ["name", "phone", "service", "description"] as const;
          const body = Object.fromEntries(fields.map((key) => [key, String(input[key] ?? "").trim()]));
          if (fields.some((key) => !body[key])) return text("name, phone, service and description are all required.", true);
          if (locale === "ar") body.description += "\n(Language: Arabic, submitted from the Arabic site)";
          const response = await fetch("/api/quote", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });
          if (!response.ok) return text("The quote request could not be sent. Ask the visitor to use WhatsApp or call instead.", true);
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({ event: "webmcp_quote_request", service_name: body.service, page_path: window.location.pathname });
          return text("Quote request sent. The team will contact the visitor by phone or WhatsApp to confirm the scope and price.");
        },
      },
    ];

    for (const tool of tools) {
      try {
        modelContext.registerTool(tool);
      } catch (error) {
        console.warn(`WebMCP: could not register ${tool.name}`, error);
      }
    }
    return () => {
      for (const tool of tools) {
        try {
          modelContext.unregisterTool?.(tool.name);
        } catch {}
      }
    };
  }, [locale]);

  return null;
}
