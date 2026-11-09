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
    `Sitemap: ${siteConfig.url}/sitemap.xml`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
