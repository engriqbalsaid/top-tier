import { homeMarkdown, markdownHeaders } from "@/lib/agent-content";

// Markdown version of the English homepage. Also served at "/" when an agent
// sends Accept: text/markdown (see src/proxy.ts).
export const revalidate = 3600;

export function GET() {
  return new Response(homeMarkdown("en"), { headers: markdownHeaders("en") });
}
