import { llmsSection } from "@/lib/agent-content";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants
// and answer engines, listing what we do and where the detail lives. The site is
// bilingual, so an Arabic section follows the English one.
// Hourly, so scheduled blog articles are listed on their publish date.
export const revalidate = 3600;

export function GET() {
  const lines = [
    ...llmsSection("en"),
    "",
    "---",
    "",
    "# النسخة العربية (Arabic version)",
    "",
    ...llmsSection("ar"),
  ];

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
