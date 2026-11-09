import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { toArabicPath, toEnglishPath } from "@/i18n/slugs";
import { isServiceOfferedInArea } from "@/lib/service-area-rules";

// Agents that ask for Markdown (Accept: text/markdown) get the Markdown homepage
// instead of HTML; browsers never send text/markdown, so they are unaffected.
function wantsMarkdown(request: NextRequest): boolean {
  const accept = request.headers.get("accept") ?? "";
  return accept.split(",").some((part) => {
    const [type, ...params] = part.trim().toLowerCase().split(";");
    if (type.trim() !== "text/markdown") return false;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    return !q || Number(q.slice(2)) > 0;
  });
}

// RFC 8288 Link header advertising the machine-readable versions of the site.
function homeLinks(markdownPath: string): string {
  return [
    `<${markdownPath}>; rel="alternate"; type="text/markdown"`,
    `</llms.txt>; rel="describedby"; type="text/plain"`,
    `</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"`,
    `</sitemap.xml>; rel="sitemap"; type="application/xml"`,
  ].join(", ");
}

// The homepage (English "/" or Arabic "/ar"): Markdown for agents that ask for
// it, otherwise the normal page, both with the Link header.
function homepage(request: NextRequest, locale: "en" | "ar"): NextResponse {
  const markdownPath = locale === "ar" ? "/index.ar.md" : "/index.md";
  const url = request.nextUrl.clone();
  if (wantsMarkdown(request)) {
    url.pathname = `/api/markdown/${locale}`;
  } else {
    url.pathname = locale === "ar" ? "/ar" : "/en";
  }
  const response = NextResponse.rewrite(url);
  response.headers.set("Link", homeLinks(markdownPath));
  return response;
}

// English lives at the root URLs (unchanged, so existing rankings stay put);
// Arabic lives under /ar with Arabic slugs. Both are served by the app/[lang]
// route tree, which routes by the English slugs:
//   /about            -> rewritten to /en/about
//   /ar/من-نحن        -> rewritten to /ar/about
//   /en/...           -> 308 to the clean English URL
//   /ar/about         -> 308 to the Arabic URL (one canonical URL per page)
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") return homepage(request, "en");
  if (pathname === "/ar" || pathname === "/ar/") return homepage(request, "ar");

  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const rest = pathname.slice(3) || "/";
    let decoded = rest;
    try {
      decoded = decodeURIComponent(rest);
    } catch {}
    const arabic = toArabicPath(toEnglishPath(rest));
    if (decoded !== arabic) {
      // English (or mixed) slugs under /ar: send to the Arabic URL.
      const url = request.nextUrl.clone();
      url.pathname = encodeURI(`/ar${arabic === "/" ? "" : arabic}`) || "/ar";
      return NextResponse.redirect(url, 308);
    }
    const english = toEnglishPath(rest);
    // Removed service + area pages: next.config.ts redirects the English URLs,
    // and the Arabic ones (Arabic slugs) go to the Arabic service page here.
    const [, section, service, area] = english.split("/");
    if (section === "services" && service && area && !isServiceOfferedInArea(service, area)) {
      const url = request.nextUrl.clone();
      url.pathname = encodeURI(`/ar${toArabicPath(`/services/${service}`)}`);
      return NextResponse.redirect(url, 308);
    }
    if (english === decoded) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = `/ar${english}`;
    return NextResponse.rewrite(url);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension
  // (sitemap.xml, robots.txt, llms.txt, images, icons).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
