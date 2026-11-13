import { llmsSection } from "@/lib/agent-content";

// Arabic llms.txt: the same site map as /llms.txt with Arabic titles and URLs.
export const revalidate = 3600;

export function GET() {
  return new Response(llmsSection("ar").join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Language": "ar-AE" },
  });
}
