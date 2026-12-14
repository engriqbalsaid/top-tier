import { siteConfig } from "@/lib/site-config";

// robots.txt as a route handler (not app/robots.ts) so it can carry the
// Content-Signal directive (https://contentsignals.org), which Next's
// MetadataRoute.Robots type has no field for.
//   search   - may be indexed and shown in search results (with links/snippets)
//   ai-input - may be used as live input to AI answers (RAG, grounding, agents)
//   ai-train - may NOT be used to train or fine-tune AI models
export const dynamic = "force-static";

export function GET() {
  const body = [
    "# Content signals: https://contentsignals.org",
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    // AI search and assistant bots that fetch a page to answer a user's question (not to
    // train models). Named explicitly so they are clearly welcome; the signal keeps the
    // training opt-out. Training crawlers (GPTBot, ClaudeBot, CCBot...) fall under "*".
    "User-agent: OAI-SearchBot",
    "User-agent: ChatGPT-User",
    "User-agent: PerplexityBot",
    "User-agent: Perplexity-User",
    "User-agent: Claude-SearchBot",
    "User-agent: Claude-User",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    // Temporary: old URLs that redirect, so Google recrawls them (src/lib/old-urls-sitemap.ts).
    `Sitemap: ${siteConfig.url}/sitemap-old-urls.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
