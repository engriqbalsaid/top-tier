import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { toArabicPath, toEnglishPath } from "@/i18n/slugs";
import { isServiceOfferedInArea } from "@/lib/service-area-rules";

// English lives at the root URLs (unchanged, so existing rankings stay put);
// Arabic lives under /ar with Arabic slugs. Both are served by the app/[lang]
// route tree, which routes by the English slugs:
//   /about            -> rewritten to /en/about
//   /ar/من-نحن        -> rewritten to /ar/about
//   /en/...           -> 308 to the clean English URL
//   /ar/about         -> 308 to the Arabic URL (one canonical URL per page)
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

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
