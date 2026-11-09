import { homeMarkdown, markdownHeaders } from "@/lib/agent-content";

// The Markdown homepage served at "/" and "/ar" to agents that send
// Accept: text/markdown (src/proxy.ts rewrites those requests here).
// Next.js replaces Vary on the HTML homepage, so a shared cache that ignored
// Vary could hand this Markdown to a browser: keep it out of shared caches.
// /index.md and /index.ar.md serve the same content and stay cacheable.
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteContext<"/api/markdown/[lang]">) {
  const { lang } = await params;
  const locale = lang === "ar" ? "ar" : "en";
  return new Response(homeMarkdown(locale), {
    headers: { ...markdownHeaders(locale), "Cache-Control": "private, no-cache" },
  });
}
