/**
 * Read-only URL inventory of the live site.
 *
 *   npm run seo:url-inventory -- \
 *     --gsc pages-16-months.csv --gsc-recent pages-3-months.csv \
 *     [--origin https://www.toptiertechservices.com] [--out url-inventory.csv] [--concurrency 4]
 *
 * Collects every URL from the live sitemap and from Search Console page exports, then follows each
 * URL's redirects one hop at a time (without auto-follow) and writes one CSV row per URL:
 * Search Console clicks and impressions, the status chain, the final URL, its canonical tag and
 * robots noindex, whether it is in the sitemap, and a suggested action. It only sends GET requests;
 * it changes nothing on the site.
 *
 * --gsc / --gsc-recent take the "Pages" CSV from the Search Console Performance export (first column
 * is the page URL, then Clicks, Impressions, CTR, Position) or a Search Console API JSON response
 * ({ rows: [{ keys: [page], clicks, impressions, position }] }). Both flags can be repeated to pass
 * paged files. Clicks and impressions are actual Search Console figures; nothing is estimated.
 */
import fs from "node:fs";

type Gsc = { clicks: number; impressions: number; position: number };
type Hop = { url: string; status: number; location?: string };
type Result = {
  chain: Hop[];
  finalUrl: string;
  finalStatus: number;
  canonical: string;
  noindex: boolean;
  error: string;
};

function args() {
  const out: Record<string, string[]> = {};
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (!key.startsWith("--")) throw new Error(`Unexpected argument ${key}`);
    (out[key.slice(2)] ??= []).push(argv[++i] ?? "");
  }
  return out;
}

/** One spelling per URL: readable (percent-decoded) path, no trailing slash except the root. */
function key(raw: string): string {
  const u = new URL(raw.trim());
  let path = u.pathname;
  try {
    path = decodeURI(path);
  } catch {
    // keep the encoded form
  }
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return `${u.protocol}//${u.host}${path}${u.search}`;
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      cells.push(cell);
      cell = "";
    } else cell += c;
  }
  cells.push(cell);
  return cells;
}

function readGsc(files: string[] = []): Map<string, Gsc> {
  const map = new Map<string, Gsc>();
  const add = (page: string, clicks: number, impressions: number, position: number) => {
    const k = key(page);
    const prev = map.get(k);
    if (!prev) return map.set(k, { clicks, impressions, position });
    // Same page under two spellings: sum, impression-weighted position.
    const total = prev.impressions + impressions;
    prev.position = total ? (prev.position * prev.impressions + position * impressions) / total : prev.position;
    prev.clicks += clicks;
    prev.impressions = total;
  };
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "");
    if (text.trimStart().startsWith("{")) {
      const json = JSON.parse(text) as { rows?: { keys: string[]; clicks: number; impressions: number; position: number }[] };
      for (const r of json.rows ?? []) add(r.keys[0], r.clicks, r.impressions, r.position);
    } else {
      const lines = text.split(/\r?\n/).filter(Boolean);
      for (const line of lines.slice(1)) {
        const [page, clicks, impressions, , position] = parseCsvLine(line);
        if (page?.startsWith("http")) add(page, Number(clicks) || 0, Number(impressions) || 0, Number(position) || 0);
      }
    }
  }
  return map;
}

async function readSitemap(origin: string): Promise<Set<string>> {
  const res = await fetch(`${origin}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  const urls = new Set<string>();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(key(m[1].replace(/&amp;/g, "&")));
  return urls;
}

const attr = (tag: string, name: string) =>
  tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"))?.[1] ?? tag.match(new RegExp(`${name}\\s*=\\s*'([^']*)'`, "i"))?.[1];

async function check(url: string, maxHops = 5, retries = 2): Promise<Result> {
  const chain: Hop[] = [];
  let current = url;
  try {
    for (let i = 0; i <= maxHops; i++) {
      const res = await fetch(new URL(current).href, {
        redirect: "manual",
        headers: { "user-agent": "top-tier-url-inventory/1.0 (read-only)" },
      });
      const location = res.headers.get("location") ?? undefined;
      chain.push({ url: current, status: res.status, location });
      if (res.status >= 300 && res.status < 400 && location) {
        await res.body?.cancel();
        current = key(new URL(location, current).href);
        continue;
      }
      let canonical = "";
      let noindex = /noindex/i.test(res.headers.get("x-robots-tag") ?? "");
      if (res.status === 200 && (res.headers.get("content-type") ?? "").includes("text/html")) {
        const head = (await res.text()).split("</head>")[0];
        for (const tag of head.match(/<link[^>]+>/gi) ?? []) {
          if ((attr(tag, "rel") ?? "").toLowerCase() === "canonical") canonical = key(new URL(attr(tag, "href") ?? "", current).href);
        }
        for (const tag of head.match(/<meta[^>]+>/gi) ?? []) {
          if (/^(robots|googlebot)$/i.test(attr(tag, "name") ?? "") && /noindex/i.test(attr(tag, "content") ?? "")) noindex = true;
        }
      } else await res.body?.cancel();
      return { chain, finalUrl: current, finalStatus: res.status, canonical, noindex, error: "" };
    }
    return { chain, finalUrl: current, finalStatus: 0, canonical: "", noindex: false, error: `more than ${maxHops} redirects` };
  } catch (e) {
    if (retries > 0) return check(url, maxHops, retries - 1);
    return { chain, finalUrl: current, finalStatus: 0, canonical: "", noindex: false, error: (e as Error).message };
  }
}

function pageType(url: string): string {
  const path = decodeURI(new URL(url).pathname);
  const ar = path === "/ar" || path.startsWith("/ar/");
  const p = ar ? path.slice(3) : path;
  let type = "page";
  if (p === "" || p === "/") type = "home";
  else if (/^\/(blog|المدونة)(\/|$)/.test(p)) type = p.split("/").length > 2 ? "blog post" : "blog index";
  else if (/-services-|-في-/.test(p)) type = "service + area";
  else if (/^\/(areas|المناطق)\/[^/]+$/.test(p)) type = "area";
  else if (/^\/(areas|المناطق)$/.test(p)) type = "areas index";
  else if (/^\/services\/[^/]+$/.test(p) || /^\/[^/]+\/خدمات$/.test(p)) type = "service";
  else if (/^\/(services|خدمات)$/.test(p)) type = "services index";
  else if (/^\/services\//.test(p) || /\/خدمات$/.test(p)) type = "service (old nested URL)";
  return `${type}${ar ? " (ar)" : ""}`;
}

function decide(url: string, inSitemap: boolean, r: Result, sitemap: Set<string>): [string, string] {
  const hops = r.chain.length - 1;
  const codes = r.chain.map((h) => h.status);
  if (r.error) return ["review", `request failed: ${r.error}`];
  if (r.finalStatus !== 200) {
    return hops
      ? ["301 (fix target)", `redirects to a ${r.finalStatus} page`]
      : ["301 (target needed)", `returns ${r.finalStatus}`];
  }
  const finalInSitemap = sitemap.has(r.finalUrl);
  if (hops === 0) {
    if (r.noindex) return ["noindex", inSitemap ? "noindex page listed in the sitemap: remove it from the sitemap" : "already noindex"];
    if (r.canonical && r.canonical !== url) return ["review", `200 but canonical tag points to ${r.canonical}`];
    if (inSitemap) return ["keep", "200, self-canonical, in sitemap"];
    return ["review", "200 but not in the sitemap: add it, redirect it or noindex it"];
  }
  const notes: string[] = [];
  if (inSitemap) notes.push("redirecting URL is listed in the sitemap");
  if (!finalInSitemap) notes.push("final URL is not in the sitemap");
  if (r.canonical && r.canonical !== r.finalUrl) notes.push(`final page canonical points to ${r.canonical}`);
  if (hops > 1) return ["301 (fix chain)", [`${hops} hops (${codes.join(" > ")}): point straight to the final URL`, ...notes].join("; ")];
  if (codes[0] !== 301) return ["301 (change code)", [`${codes[0]} redirect: switch to 301`, ...notes].join("; ")];
  return [notes.length ? "301 (review)" : "301 (done)", notes.join("; ") || "single 301 to a 200 page in the sitemap"];
}

const csv = (v: string | number | boolean) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

async function main() {
  const a = args();
  const origin = (a.origin?.[0] ?? "https://www.toptiertechservices.com").replace(/\/$/, "");
  const out = a.out?.[0] ?? "url-inventory.csv";
  const concurrency = Math.max(1, Number(a.concurrency?.[0] ?? 4));
  const gsc = readGsc(a.gsc);
  const recent = readGsc(a["gsc-recent"]);
  const sitemap = await readSitemap(origin);

  const urls = [...new Set([...sitemap, ...gsc.keys(), ...recent.keys()])].sort();
  console.log(`${sitemap.size} sitemap URLs, ${gsc.size} Search Console URLs, ${urls.length} to check`);

  const results = new Map<string, Result>();
  let next = 0;
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        results.set(url, await check(url));
        if (results.size % 100 === 0) console.log(`  ${results.size}/${urls.length}`);
      }
    }),
  );

  const header = [
    "url", "page_type", "in_sitemap",
    "gsc_clicks_16m", "gsc_impressions_16m", "gsc_avg_position_16m",
    "gsc_clicks_3m", "gsc_impressions_3m",
    "status_chain", "redirect_hops", "final_url", "final_status", "final_in_sitemap",
    "canonical_tag", "noindex", "action", "reason",
  ];
  const rows = [header.join(",")];
  const counts: Record<string, number> = {};
  for (const url of urls) {
    const r = results.get(url)!;
    const inSitemap = sitemap.has(url);
    const [action, reason] = decide(url, inSitemap, r, sitemap);
    counts[action] = (counts[action] ?? 0) + 1;
    const g = gsc.get(url);
    const g3 = recent.get(url);
    rows.push(
      [
        url, pageType(url), inSitemap ? "yes" : "no",
        g?.clicks ?? 0, g?.impressions ?? 0, g ? g.position.toFixed(1) : "",
        g3?.clicks ?? 0, g3?.impressions ?? 0,
        r.chain.map((h) => h.status).join(" > "), Math.max(0, r.chain.length - 1),
        r.finalUrl, r.finalStatus || "", sitemap.has(r.finalUrl) ? "yes" : "no",
        r.canonical, r.noindex ? "yes" : "no", action, reason,
      ].map(csv).join(","),
    );
  }
  fs.writeFileSync(out, "﻿" + rows.join("\n") + "\n");
  console.log(`Wrote ${out}`);
  for (const [action, n] of Object.entries(counts).sort((x, y) => y[1] - x[1])) console.log(`  ${action}: ${n}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
