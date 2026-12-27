/**
 * Redirect test: every old URL must answer with a single 301 to a page that returns 200, and every
 * sitemap URL must return 200 without redirecting.
 *
 *   npm run start                                       (after npm run build, in another terminal)
 *   npm run seo:redirect-test                           (local server on http://localhost:3000)
 *   npm run seo:redirect-test -- --origin https://www.toptiertechservices.com
 *   npm run seo:redirect-test -- --csv url-inventory.csv --links
 *   npm run seo:redirect-test -- --origin https://www.toptiertechservices.com --limit 20
 *
 * URLs tested:
 *   - every URL in the sitemap (expect 200, no redirect)
 *   - old URLs built from the site's own rules: removed service + area pages and retired
 *     sub-services, the old nested service URLs, the old -dubai and Arabic forms, /en/... URLs
 *   - every URL in the temporary old-URLs sitemap (src/lib/old-urls-sitemap.ts)
 *   - with --csv, every URL from the inventory (npm run seo:url-inventory) that is not in the sitemap
 *   - the same old URLs on the bare domain (toptiertechservices.com); against a local server this
 *     sends that Host header, so the bare-domain redirect is tested before deploying
 * With --links, every internal link on the sitemap pages is also checked: none may redirect.
 *
 * Exits 1 if any URL fails. Sends GET requests only.
 */
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import { ALL_AREAS, excludedServiceAreas, retiredSubServices } from "../src/lib/service-area-rules";
import { previousPublicSlugs, publicServiceSlugs } from "../src/i18n/public-paths";
import { toArabicPath } from "../src/i18n/slugs";
import { OLD_URLS_SITEMAP_PATHS } from "../src/lib/old-urls-sitemap";

const CANONICAL = "https://www.toptiertechservices.com";
const BARE_HOST = "toptiertechservices.com";

type Response = { status: number; location?: string; body?: string };
type Case = { path: string; bare?: boolean; expect: "200" | "301" };

function args() {
  const out: Record<string, string> = {};
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i].replace(/^--/, "");
    if (argv[i + 1] && !argv[i + 1].startsWith("--")) out[key] = argv[++i];
    else out[key] = "true";
  }
  return out;
}

const a = args();
const origin = (a.origin ?? "http://localhost:3000").replace(/\/$/, "");
const local = !/toptiertechservices\.com$/.test(new URL(origin).hostname);

/** GET one URL without following redirects. hostHeader only works against a local server. */
function get(url: string, hostHeader?: string, withBody = false): Promise<Response> {
  if (!hostHeader) {
    return fetch(url, { redirect: "manual", headers: { "user-agent": "top-tier-redirect-test/1.0" } }).then(async (res) => {
      const location = res.headers.get("location") ?? undefined;
      const body = withBody && res.status === 200 ? await res.text() : (await res.body?.cancel(), undefined);
      return { status: res.status, location, body };
    });
  }
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const lib = u.protocol === "https:" ? https : http;
    const req = lib.request(u, { method: "GET", headers: { host: hostHeader, "user-agent": "top-tier-redirect-test/1.0" } }, (res) => {
      res.resume();
      resolve({ status: res.statusCode ?? 0, location: res.headers.location });
    });
    req.on("error", reject);
    req.end();
  });
}

/** A site URL (any host) as a URL on the origin being tested. */
function onOrigin(url: string): string {
  const u = new URL(url, CANONICAL);
  return origin + u.pathname + u.search;
}

const pathOf = (url: string) => {
  const u = new URL(url, CANONICAL);
  return decodeURI(u.pathname) + u.search;
};

async function sitemapPaths(): Promise<string[]> {
  const res = await fetch(`${origin}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => pathOf(m[1].replace(/&amp;/g, "&")));
}

/** Old URL forms that the site's own rules redirect. */
function ruleCases(): string[] {
  const paths = new Set<string>();
  for (const [service, areas] of Object.entries(excludedServiceAreas)) {
    for (const area of areas) {
      if (!ALL_AREAS.includes(area)) continue;
      paths.add(`/services/${service}/${area}`);
      paths.add(`/services/${service}-dubai/${area}`);
      paths.add(`/ar/services/${service}/${area}`);
      paths.add(`/ar${toArabicPath(`/services/${service}/${area}`)}`);
    }
  }
  for (const [service, slugs] of Object.entries(retiredSubServices)) {
    for (const slug of slugs) {
      paths.add(`/services/${service}/${slug}`);
      paths.add(`/services/${service}-dubai/${slug}`);
      paths.add(`/ar${toArabicPath(`/services/${service}/${slug}`)}`);
    }
  }
  // Sub-services with a one-level URL: their old nested URLs (English and Arabic).
  for (const key of Object.keys(publicServiceSlugs)) {
    const [parent, slug] = key.split("/");
    if (slug) {
      paths.add(`/services/${key}`);
      paths.add(`/services/${parent}-dubai/${slug}`);
      paths.add(`/ar${toArabicPath(`/services/${key}`)}`);
      paths.add(`/en/services/${key}`);
    } else {
      // A service with a keyword URL: its plain -dubai URL.
      paths.add(`/services/${parent}-dubai`);
    }
  }
  for (const old of Object.keys(previousPublicSlugs)) paths.add(`/services/${old}`);
  // Service hubs without the -dubai suffix, and English slugs under /ar.
  for (const service of Object.keys(excludedServiceAreas)) {
    paths.add(`/services/${service}`);
    paths.add(`/ar/services/${service}`);
  }
  paths.add("/en");
  paths.add("/en/about");
  paths.add("/ar/about");
  return [...paths];
}

async function main() {
  const sitemap = await sitemapPaths();
  const inSitemap = new Set(sitemap);
  const cases: Case[] = sitemap.map((path) => ({ path, expect: "200" }));
  const oldPaths = new Set(ruleCases().map((p) => pathOf(encodeURI(p))));
  // The temporary old-URLs sitemap: each listed URL must still redirect once to a live page.
  for (const p of OLD_URLS_SITEMAP_PATHS) oldPaths.add(pathOf(encodeURI(p)));
  if (a.csv) {
    const lines = fs.readFileSync(a.csv, "utf8").replace(/^﻿/, "").split(/\r?\n/).slice(1);
    for (const line of lines) {
      const url = line.split(",")[0]?.replace(/^"|"$/g, "");
      if (url?.startsWith("http")) oldPaths.add(pathOf(encodeURI(url)));
    }
  }
  for (const path of oldPaths) if (!inSitemap.has(path)) cases.push({ path, expect: "301" });
  // The bare domain: the home page, a sample of live pages and every old URL.
  for (const path of [...sitemap.slice(0, 20), ...[...oldPaths].filter((p) => !inSitemap.has(p))]) {
    cases.push({ path, bare: true, expect: "301" });
  }

  // --limit N: test only the first N URLs of each kind (a quick check against the live site).
  if (a.limit) {
    const n = Number(a.limit);
    const kinds = new Map<string, number>();
    const kept = cases.filter((c) => {
      const kind = `${c.expect}${c.bare ? " bare" : ""}`;
      kinds.set(kind, (kinds.get(kind) ?? 0) + 1);
      return kinds.get(kind)! <= n;
    });
    cases.splice(0, cases.length, ...kept);
  }

  const failures: string[] = [];
  const stats = { ok: 0, failed: 0 };
  const pages = new Map<string, string>();
  let next = 0;
  const concurrency = Number(a.concurrency ?? (local ? 8 : 3));

  async function run(c: Case) {
    const url = origin + encodeURI(c.path);
    const label = `${c.bare ? BARE_HOST : ""}${c.path}`;
    try {
      let first: Response;
      if (c.bare && local) first = await get(url, BARE_HOST);
      else if (c.bare) first = await get(`https://${BARE_HOST}${encodeURI(c.path)}`);
      else first = await get(url, undefined, Boolean(a.links));

      if (c.expect === "200") {
        if (first.status !== 200) throw new Error(`expected 200, got ${first.status}${first.location ? ` -> ${first.location}` : ""}`);
        if (first.body) pages.set(c.path, first.body);
        stats.ok++;
        return;
      }
      if (first.status === 404 && !c.bare) {
        // An unknown old URL with no rule: not a redirect failure, but list it.
        throw new Error("404: no redirect for this old URL");
      }
      if (first.status !== 301) throw new Error(`expected a 301, got ${first.status}`);
      if (!first.location) throw new Error("301 without Location");
      const target = new URL(first.location, url);
      if (c.bare && target.origin !== CANONICAL) throw new Error(`bare-domain redirect goes to ${target.origin}, not ${CANONICAL}`);
      const second = await get(onOrigin(target.href));
      if (second.status !== 200) {
        throw new Error(`301 -> ${pathOf(target.href)} returned ${second.status}${second.location ? ` -> ${pathOf(second.location)} (redirect chain)` : ""}`);
      }
    } catch (e) {
      stats.failed++;
      failures.push(`${label}: ${(e as Error).message}`);
      return;
    }
    stats.ok++;
  }

  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < cases.length) await run(cases[next++]);
    }),
  );

  if (a.links) {
    const links = new Set<string>();
    for (const html of pages.values()) {
      for (const m of html.matchAll(/<a\s[^>]*href="([^"#]+)/g)) {
        const href = m[1].replace(/&amp;/g, "&");
        if (href.startsWith("/") && !href.startsWith("//")) links.add(pathOf(href));
        else if (href.startsWith(CANONICAL)) links.add(pathOf(href));
      }
    }
    const toCheck = [...links].filter((l) => !inSitemap.has(l.split("?")[0]));
    let i = 0;
    await Promise.all(
      Array.from({ length: concurrency }, async () => {
        while (i < toCheck.length) {
          const link = toCheck[i++];
          const res = await get(origin + encodeURI(link));
          if (res.status !== 200) {
            stats.failed++;
            const from = [...pages].find(([, html]) => html.includes(`href="${encodeURI(link)}"`) || html.includes(`href="${link}"`))?.[0];
            failures.push(`internal link ${link} returns ${res.status}${res.location ? ` -> ${pathOf(res.location)}` : ""}${from ? ` (linked from ${from})` : ""}`);
          } else stats.ok++;
        }
      }),
    );
    console.log(`${links.size} internal links checked (${toCheck.length} outside the sitemap)`);
  }

  console.log(`${cases.length} URLs tested against ${origin}: ${stats.ok} passed, ${stats.failed} failed`);
  for (const f of failures.sort()) console.log(`  FAIL ${f}`);
  process.exit(failures.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
