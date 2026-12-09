/**
 * Structured data (JSON-LD) check for every sitemap page (read-only).
 *
 *   npm run seo:schema-check                                   (local server on http://localhost:3000)
 *   npm run seo:schema-check -- --origin https://www.toptiertechservices.com [--verbose]
 *
 * For each page it parses every <script type="application/ld+json"> block and checks:
 *   - every block is valid JSON
 *   - the types each kind of page should have: BreadcrumbList on every page except the home pages,
 *     Service on service and service + area pages, BlogPosting on blog posts, and FAQPage when the page
 *     shows questions and answers (and never FAQPage questions that are not on the page)
 *   - the fields Google uses: LocalBusiness name, address, telephone and url; Service name, provider and
 *     areaServed; BlogPosting headline (110 characters or less), image, datePublished and author;
 *     BreadcrumbList positions 1..n, names, and the last item being the page itself
 *   - every URL of this site inside the schema is a live sitemap URL (not an old URL that redirects)
 *   - no AggregateRating or Review (no ratings are published without real, verifiable reviews)
 *   - @id references point at a node on the same page or a known site-wide node
 * Exits 1 when any error is found. Warnings do not fail.
 */
export {};   // a module, not a global script (its names must not clash with DOM globals)

type JsonNode = Record<string, unknown>;
type Issue = { page: string; level: "error" | "warning"; message: string };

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
const SITE = "https://www.toptiertechservices.com";

const decodeEntities = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&nbsp;/g, " ");

/** A site URL as a comparable key: decoded path, no trailing slash, no fragment or query. */
function key(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url, SITE);
  } catch {
    return null;
  }
  if (!/(^|\.)toptiertechservices\.com$/.test(u.hostname)) return null;
  let path = u.pathname;
  try {
    path = decodeURI(path);
  } catch {}
  if (path.length > 1) path = path.replace(/\/$/, "");
  return path;
}

function pageType(path: string): string {
  const ar = path === "/ar" || path.startsWith("/ar/");
  const p = ar ? path.slice(3) : path;
  let type = "page";
  if (p === "" || p === "/") type = "home";
  else if (/^\/(blog|المدونة)\/./.test(p)) type = "blog post";
  else if (/^\/(blog|المدونة)$/.test(p)) type = "blog index";
  else if (/-services-|-في-/.test(p)) type = "service + area";
  else if (/^\/(areas|المناطق)\/[^/]+$/.test(p)) type = "area";
  else if (/^\/(areas|المناطق)$/.test(p)) type = "areas index";
  else if (/^\/(services|خدمات)$/.test(p)) type = "services index";
  else if (/^\/services\/[^/]+$/.test(p) || /^\/[^/]+\/خدمات$/.test(p)) type = "service";
  return `${type}${ar ? " (ar)" : ""}`;
}

const typesOf = (n: JsonNode): string[] => {
  const t = n["@type"];
  return Array.isArray(t) ? t.map(String) : t ? [String(t)] : [];
};

/** Every node in the blocks, including nested objects (offers, address, mainEntity...). */
function walk(value: unknown, out: JsonNode[] = []): JsonNode[] {
  if (Array.isArray(value)) value.forEach((v) => walk(v, out));
  else if (value && typeof value === "object") {
    const n = value as JsonNode;
    if (n["@type"] || n["@id"]) out.push(n);
    for (const [k, v] of Object.entries(n)) if (k !== "@context") walk(v, out);
  }
  return out;
}

/** Every string value under a key that holds a URL. */
function urlsIn(value: unknown, out: string[] = [], field = ""): string[] {
  if (Array.isArray(value)) value.forEach((v) => urlsIn(v, out, field));
  else if (value && typeof value === "object") for (const [k, v] of Object.entries(value as JsonNode)) urlsIn(v, out, k);
  else if (typeof value === "string" && ["url", "item", "@id", "mainEntityOfPage", "sameAs", "image", "logo"].includes(field) && /^https?:\/\//.test(value)) out.push(value);
  return out;
}

const textOf = (html: string) =>
  decodeEntities(html.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").toLowerCase();
const norm = (s: string) => decodeEntities(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
/** Letters and digits only, for "is this text on the page" checks (links and markup split text with spaces). */
const bare = (s: string) => s.toLowerCase().replace(/[\u064B-\u065F\u0640]/g, "").replace(/[^\p{L}\p{N}]+/gu, "");

async function main() {
  const res = await fetch(`${origin}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/&amp;/g, "&"));
  const sitemap = new Set(urls.map((u) => key(u)!));
  const issues: Issue[] = [];
  const typeCounts = new Map<string, Map<string, number>>();
  const pagesByType = new Map<string, number>();
  const definedIds = new Map<string, number>();   // @id -> pages that define it (for site-wide nodes)
  const referencedIds: { page: string; id: string }[] = [];

  let next = 0;
  const concurrency = Number(a.concurrency ?? (origin.includes("localhost") ? 8 : 3));
  await Promise.all(
    Array.from({ length: concurrency }, async () => {
      while (next < urls.length) {
        const url = urls[next++];
        const path = key(url)!;
        const add = (level: Issue["level"], message: string) => issues.push({ page: path, level, message });
        let html: string;
        try {
          const r = await fetch(origin + encodeURI(path));
          if (!r.ok) throw new Error(String(r.status));
          html = await r.text();
        } catch (e) {
          add("error", `could not fetch (${(e as Error).message})`);
          continue;
        }
        const type = pageType(path);
        pagesByType.set(type, (pagesByType.get(type) ?? 0) + 1);
        const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
        const parsed: unknown[] = [];
        for (const b of blocks) {
          try {
            parsed.push(JSON.parse(b));
          } catch (e) {
            add("error", `invalid JSON-LD: ${(e as Error).message}`);
          }
        }
        const nodes = walk(parsed);
        const types = new Set(nodes.flatMap(typesOf));
        const tc = typeCounts.get(type) ?? new Map<string, number>();
        for (const t of types) tc.set(t, (tc.get(t) ?? 0) + 1);
        typeCounts.set(type, tc);
        const byType = (t: string) => nodes.filter((n) => typesOf(n).includes(t));
        const visible = bare(textOf(html.slice(html.indexOf("<body"))));

        // Ratings and reviews are not published.
        if (types.has("AggregateRating") || types.has("Review")) add("error", "has AggregateRating or Review");

        // Expected types.
        const home = type.startsWith("home");
        if (!home && !types.has("BreadcrumbList")) add("error", "no BreadcrumbList");
        if ((type.startsWith("service") && !type.startsWith("services index")) && !types.has("Service")) add("error", "no Service");
        if (type.startsWith("blog post") && !types.has("BlogPosting") && !types.has("Article")) add("error", "no BlogPosting");
        if (!types.has("WebPage") && !types.has("BlogPosting") && !types.has("CollectionPage") && !types.has("AboutPage") && !types.has("ContactPage")) {
          add("warning", "no WebPage node");
        }

        // FAQPage: questions must be visible; a visible FAQ section should have FAQPage.
        const faqs = byType("Question");
        for (const q of faqs) {
          const name = norm(String(q.name ?? ""));
          const answer = (q.acceptedAnswer as JsonNode | undefined)?.text;
          if (!name) add("error", "FAQ question without a name");
          else if (!visible.includes(bare(name).slice(0, 50))) add("error", `FAQ question not visible on the page: "${String(q.name).slice(0, 80)}"`);
          if (!answer) add("error", `FAQ question without acceptedAnswer.text: "${String(q.name).slice(0, 80)}"`);
          else if (!visible.includes(bare(norm(String(answer))).slice(0, 50))) add("warning", `FAQ answer text not found on the page: "${String(q.name).slice(0, 80)}"`);
        }
        const faqHeading = /<h2[^>]*>[^<]*(?:FAQ|Frequently asked|الأسئلة الشائعة|أسئلة)[^<]*<\/h2>|<h2[^>]*>(?:(?!<\/h2>)[\s\S])*?(?:FAQ|Frequently asked|الأسئلة الشائعة)/i.test(html);
        if (faqHeading && !types.has("FAQPage")) add("warning", "the page shows an FAQ section but has no FAQPage");
        if (byType("FAQPage").length > 1) add("error", "more than one FAQPage");

        // Breadcrumbs.
        for (const bl of byType("BreadcrumbList")) {
          const items = (bl.itemListElement as JsonNode[] | undefined) ?? [];
          if (!items.length) add("error", "BreadcrumbList without items");
          items.forEach((it, i) => {
            if (Number(it.position) !== i + 1) add("error", `breadcrumb item ${i + 1} has position ${String(it.position)}`);
            if (!it.name) add("error", `breadcrumb item ${i + 1} has no name`);
            const item = typeof it.item === "string" ? it.item : ((it.item as JsonNode | undefined)?.["@id"] as string | undefined);
            if (!item && i < items.length - 1) add("error", `breadcrumb item ${i + 1} has no item URL`);
          });
          const last = items[items.length - 1];
          const lastUrl = last && (typeof last.item === "string" ? last.item : ((last.item as JsonNode | undefined)?.["@id"] as string | undefined));
          if (lastUrl && key(lastUrl) !== path) add("error", `last breadcrumb is ${key(lastUrl)}, not this page`);
        }

        // Business, service and article fields.
        for (const lb of [...byType("LocalBusiness"), ...byType("HomeAndConstructionBusiness")].filter((n) => Object.keys(n).length > 2)) {
          for (const f of ["name", "address", "telephone", "url"]) if (!lb[f]) add("error", `LocalBusiness without ${f}`);
          const addr = lb.address as JsonNode | undefined;
          if (addr && typeof addr === "object" && !Array.isArray(addr) && (!addr.addressLocality || !addr.addressCountry)) add("warning", "LocalBusiness address without addressLocality or addressCountry");
        }
        // The page's own Service (it has an @id); services listed in an OfferCatalog (itemOffered) need only a name.
        for (const s of byType("Service")) {
          if (typeof s["@id"] !== "string" || Object.keys(s).length <= 2) {
            if (!s.name && !s["@id"]) add("error", "listed Service without a name");
            continue;
          }
          for (const f of ["name", "provider", "areaServed"]) if (!s[f]) add("error", `Service without ${f}`);
        }
        for (const p of [...byType("BlogPosting"), ...byType("Article")]) {
          for (const f of ["headline", "image", "datePublished", "author"]) if (!p[f]) add("error", `BlogPosting without ${f}`);
          if (String(p.headline ?? "").length > 110) add("warning", `BlogPosting headline is ${String(p.headline).length} characters (Google shows up to 110)`);
        }

        // URLs of this site in the schema must be live sitemap URLs.
        for (const u of new Set(urlsIn(parsed))) {
          const k = key(u);
          if (k === null || /\.[a-z0-9]{2,5}$/i.test(k)) continue;   // other sites, images and files
          if (!sitemap.has(k)) add("error", `schema links to ${k}, which is not a sitemap URL (old or wrong URL)`);
        }

        // @id references.
        for (const n of nodes) {
          const id = n["@id"];
          if (typeof id !== "string") continue;
          if (Object.keys(n).length === 1) referencedIds.push({ page: path, id });
          else definedIds.set(id, (definedIds.get(id) ?? 0) + 1);
        }
        const localIds = new Set(nodes.filter((n) => Object.keys(n).length > 1).map((n) => n["@id"]));
        for (const r of referencedIds.filter((r) => r.page === path)) {
          if (!localIds.has(r.id)) (r as { missing?: boolean }).missing = true;
        }
      }
    }),
  );

  for (const r of referencedIds as { page: string; id: string; missing?: boolean }[]) {
    if (!r.missing) continue;
    if (definedIds.has(r.id)) issues.push({ page: r.page, level: "warning", message: `@id ${r.id} is only defined on other pages` });
    else issues.push({ page: r.page, level: "error", message: `@id ${r.id} is not defined on any page` });
  }

  console.log(`${urls.length} sitemap pages checked against ${origin}\n`);
  for (const [type, n] of [...pagesByType].sort((x, y) => y[1] - x[1])) {
    const tc = typeCounts.get(type)!;
    console.log(`${type} (${n}): ${[...tc].sort((x, y) => y[1] - x[1]).map(([t, c]) => (c === n ? t : `${t} ${c}/${n}`)).join(", ")}`);
  }
  const errors = issues.filter((i) => i.level === "error");
  const warnings = issues.filter((i) => i.level === "warning");
  const group = (list: Issue[]) => {
    const by = new Map<string, string[]>();
    for (const i of list) by.set(i.message, [...(by.get(i.message) ?? []), i.page]);
    for (const [m, all] of [...by].sort((x, y) => y[1].length - x[1].length)) {
      const pages = [...new Set(all)];
      console.log(`  ${m} (${pages.length} page${pages.length === 1 ? "" : "s"}${a.verbose || pages.length <= 3 ? `: ${pages.slice(0, a.verbose ? 1000 : 3).join(", ")}` : ", e.g. " + pages[0]})`);
    }
  };
  console.log(`\n${errors.length} error(s)`);
  group(errors);
  console.log(`\n${warnings.length} warning(s)`);
  group(warnings);
  process.exit(errors.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
