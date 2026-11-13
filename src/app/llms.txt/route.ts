import { llmsSection } from "@/lib/agent-content";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants
// and answer engines, listing what we do and where the detail lives. The spec
// allows one H1 per file, so this file is English only; the Arabic version is
// /llms.ar.txt and is linked from the Optional section.
// Hourly, so scheduled blog articles are listed on their publish date.
export const revalidate = 3600;

export function GET() {
  return new Response(llmsSection("en").join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
