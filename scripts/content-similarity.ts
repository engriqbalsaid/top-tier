/**
 * Thin and near-duplicate content report (read-only).
 *
 *   npm run seo:content-similarity                               (local server on http://localhost:3000)
 *   npm run seo:content-similarity -- --origin https://www.toptiertechservices.com \
 *     [--inventory url-inventory.csv] [--out content-similarity.csv] [--min-words 300] [--max-similarity 0.8]
 *
 * Fetches every sitemap page and reads the text inside <main> (header, footer and navigation are
 * left out). For each page it reports:
 *   - words: all words in the main content
 *   - unique_words: words in passages found on no other page (5-word shingles that no other page
 *     has), so text shared with other pages (templates, repeated paragraphs) does not count
 *   - most_similar_url and similarity: the page in the same language with the highest Jaccard
 *     similarity of 5-word shingles, and containment (how much of this page appears in that one)
 * Flags: "thin" when unique_words < --min-words (default 300), "near-duplicate" when similarity >
 * --max-similarity (default 0.8). With --inventory (from npm run seo:url-inventory) it adds actual
 * Search Console impressions and clicks per page, counting old URLs that redirect to it.
 *
 * It is a report only: nothing on the site changes, and no page is rewritten.
 */
import fs from "node:fs";

const SHINGLE = 5;

type Page = { url: string; path: string; lang: "en" | "ar"; words: number; tokens: string[]; shingles: Set<string> };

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
const minWords = Number(a["min-words"] ?? 300);
const maxSimilarity = Number(a["max-similarity"] ?? 0.8);
const out = a.out ?? "content-similarity.csv";

const decodeEntities = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

/** The words of the page's <main> element. */
function mainWords(html: string): string[] {
  const start = html.indexOf("<main");
  const end = html.lastIndexOf("</main>");
  const main = start >= 0 && end > start ? html.slice(start, end) : html;
  const text = decodeEntities(
    main
      .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  );
  // Letters and digits in any script; Arabic diacritics (tashkeel) and tatweel are dropped.
  return (text.toLowerCase().replace(/[ً-ٟـ]/g, "").match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu) ?? []);
}

function shingles(tokens: string[]): Set<string> {
  const set = new Set<string>();
  for (let i = 0; i + SHINGLE <= tokens.length; i++) set.add(tokens.slice(i, i + SHINGLE).join(" "));
  return set;
}

const pathOf = (url: string) => {
  const u = new URL(url);
  return decodeURI(u.pathname);
};

function pageType(path: string): string {
  const ar = path === "/ar" || path.startsWith("/ar/");
  const p = ar ? path.slice(3) : path;
  let type = "page";
  if (p === "" || p === "/") type = "home";
  else if (/^\/(blog|المدونة)\/./.test(p)) type = "blog post";
  else if (/-services-|-في-/.test(p)) type = "service + area";
  else if (/^\/(areas|المناطق)\/[^/]+$/.test(p)) type = "area";
  else if (/^\/services\/[^/]+$/.test(p) || /^\/[^/]+\/خدمات$/.test(p)) type = "service";
  return type;
}

/** Actual Search Console demand per final URL, from the URL inventory CSV. */
function readInventory(file?: string): Map<string, { impressions: number; clicks: number }> {
  const map = new Map<string, { impressions: number; clicks: number }>();
  if (!file) return map;
  const lines = fs.readFileSync(file, "utf8").replace(/^﻿/, "").split(/\r?\n/).filter(Boolean);
  const header = lines[0].split(",");
  const col = (name: string) => header.indexOf(name);
  for (const line of lines.slice(1)) {
    const cells = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g)?.map((c) => c.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"')) ?? [];
    if (cells[col("final_status")] !== "200") continue;
    const path = pathOf(cells[col("final_url")]);
    const entry = map.get(path) ?? { impressions: 0, clicks: 0 };
    entry.impressions += Number(cells[col("gsc_impressions_16m")]) || 0;
    entry.clicks += Number(cells[col("gsc_clicks_16m")]) || 0;
    map.set(path, entry);
  }
  return map;
}

const csv = (v: string | number) => {
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

async function main() {
  const sitemapRes = await fetch(`${origin}/sitemap.xml`);
  if (!sitemapRes.ok) throw new Error(`sitemap.xml returned ${sitemapRes.status}`);
  const urls = [...(await sitemapRes.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  console.log(`${urls.length} sitemap pages`);

  const pages: Page[] = [];
  const failed: string[] = [];
  let next = 0;
  const concurrency = Number(a.concurrency ?? (origin.includes("localhost") ? 8 : 3));
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        const path = pathOf(url);
        try {
          const res = await fetch(origin + encodeURI(path), { headers: { "user-agent": "top-tier-content-report/1.0" } });
          if (!res.ok) throw new Error(String(res.status));
          const tokens = mainWords(await res.text());
          const lang = path === "/ar" || path.startsWith("/ar/") ? "ar" : "en";
          pages.push({ url, path, lang, words: tokens.length, tokens, shingles: shingles(tokens) });
        } catch (e) {
          failed.push(`${path}: ${(e as Error).message}`);
        }
      }
    }),
  );

  // How many pages each shingle appears on, per language.
  const df = new Map<string, number>();
  for (const p of pages) for (const s of p.shingles) df.set(`${p.lang}|${s}`, (df.get(`${p.lang}|${s}`) ?? 0) + 1);

  // Candidate pairs: pages sharing a passage that is on few pages (templates excluded), then exact
  // Jaccard for each candidate. A pair above the threshold always shares such passages unless both
  // pages are almost entirely template text, which the unique-words count flags instead.
  const index = new Map<string, number[]>();
  pages.forEach((p, i) => {
    for (const s of p.shingles) {
      const key = `${p.lang}|${s}`;
      if ((df.get(key) ?? 0) > 50) continue;
      const list = index.get(key) ?? [];
      list.push(i);
      index.set(key, list);
    }
  });
  const candidates = new Map<number, Set<number>>();
  for (const list of index.values()) {
    if (list.length < 2) continue;
    for (const i of list) for (const j of list) if (i !== j) (candidates.get(i) ?? candidates.set(i, new Set()).get(i)!).add(j);
  }

  const inventory = readInventory(a.inventory);
  const header = [
    "url", "lang", "page_type", "words", "unique_words",
    "most_similar_url", "similarity", "containment",
    "gsc_impressions", "gsc_clicks", "flags",
  ];
  const rows: string[] = [header.join(",")];
  const flagged = { thin: 0, dup: 0 };
  const byType = new Map<string, { pages: number; thin: number; dup: number }>();

  for (const [i, p] of pages.entries()) {
    // Unique words: tokens covered by at least one shingle that no other page has.
    const covered = new Uint8Array(p.tokens.length);
    for (let k = 0; k + SHINGLE <= p.tokens.length; k++) {
      if (df.get(`${p.lang}|${p.tokens.slice(k, k + SHINGLE).join(" ")}`) === 1) covered.fill(1, k, k + SHINGLE);
    }
    const unique = covered.reduce((sum, v) => sum + v, 0);

    let best = -1;
    let bestJ = 0;
    let bestC = 0;
    for (const j of candidates.get(i) ?? []) {
      const q = pages[j];
      let inter = 0;
      for (const s of p.shingles) if (q.shingles.has(s)) inter++;
      const union = p.shingles.size + q.shingles.size - inter;
      const jac = union ? inter / union : 0;
      if (jac > bestJ) {
        bestJ = jac;
        best = j;
        bestC = p.shingles.size ? inter / p.shingles.size : 0;
      }
    }

    const flags: string[] = [];
    if (unique < minWords) flags.push("thin");
    if (bestJ > maxSimilarity) flags.push("near-duplicate");
    if (flags.includes("thin")) flagged.thin++;
    if (flags.includes("near-duplicate")) flagged.dup++;
    const type = `${pageType(p.path)}${p.lang === "ar" ? " (ar)" : ""}`;
    const t = byType.get(type) ?? { pages: 0, thin: 0, dup: 0 };
    t.pages++;
    if (flags.includes("thin")) t.thin++;
    if (flags.includes("near-duplicate")) t.dup++;
    byType.set(type, t);

    const demand = inventory.get(p.path);
    rows.push(
      [
        decodeURI(p.url), p.lang, type, p.words, unique,
        best >= 0 ? decodeURI(pages[best].url) : "", bestJ.toFixed(2), bestC.toFixed(2),
        demand ? demand.impressions : a.inventory ? 0 : "", demand ? demand.clicks : a.inventory ? 0 : "",
        flags.join(" "),
      ].map(csv).join(","),
    );
  }

  fs.writeFileSync(out, "﻿" + rows.join("\n") + "\n");
  console.log(`Wrote ${out}: ${pages.length} pages, ${flagged.thin} thin (< ${minWords} unique words), ${flagged.dup} near-duplicate (> ${maxSimilarity} similarity)`);
  for (const [type, t] of [...byType].sort((x, y) => y[1].pages - x[1].pages)) {
    console.log(`  ${type}: ${t.pages} pages, ${t.thin} thin, ${t.dup} near-duplicate`);
  }
  for (const f of failed) console.log(`  could not fetch ${f}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
