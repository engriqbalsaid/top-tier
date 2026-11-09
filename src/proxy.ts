import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { toArabicPath, toEnglishPath, toInternalServicePath, toPublicServicePath } from "@/i18n/slugs";

// English lives at the root URLs (unchanged, so existing rankings stay put);
// Arabic lives under /ar with Arabic slugs. Both are served by the app/[lang]
// route tree, which routes by the English slugs:
//   /about            -> rewritten to /en/about
//   /services/x-dubai -> rewritten to /en/services/x (English service URLs end in -dubai)
//   /services/x       -> 301 to /services/x-dubai (the old URL)
//   /ar/من-نحن        -> rewritten to /ar/about
//   /en/...           -> 308 to the clean English URL
//   /ar/about         -> 308 to the Arabic URL (one canonical URL per page)
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/ar" || pathname.startsWith("/ar/")) {
    const rest = toInternalServicePath(pathname.slice(3) || "/");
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
    if (english === decoded) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = `/ar${english}`;
    return NextResponse.rewrite(url);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = toPublicServicePath(pathname.slice(3) || "/");
    return NextResponse.redirect(url, 308);
  }

  // Old service URLs (/services/villa-maintenance/...) move permanently to the
  // -dubai URLs. Every old URL has exactly one new URL, so rankings carry over.
  const publicPath = toPublicServicePath(pathname);
  if (publicPath !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = publicPath;
    return NextResponse.redirect(url, 301);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${toInternalServicePath(pathname)}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals and anything with a file extension
  // (sitemap.xml, robots.txt, llms.txt, images, icons).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
