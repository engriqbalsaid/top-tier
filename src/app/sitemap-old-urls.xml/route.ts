import { OLD_URLS_SITEMAP_PATHS } from "@/lib/old-urls-sitemap";
import { siteConfig } from "@/lib/site-config";

// Temporary sitemap of old URLs that now redirect (see src/lib/old-urls-sitemap.ts), so Google
// recrawls them and moves each page's canonical to its current URL. Not linked from the main
// sitemap; listed in robots.txt and submitted in Search Console. Remove together with that file.
export const dynamic = "force-static";

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const urls = OLD_URLS_SITEMAP_PATHS.map((path) => `<url>\n<loc>${escapeXml(`${siteConfig.url}${encodeURI(path)}`)}</loc>\n</url>`);
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
