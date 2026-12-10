/**
 * Arabic translation tooling.
 *
 *   npm run i18n:extract   Rebuild src/i18n/source.json (every English string the site renders).
 *   npm run i18n:check     List English strings that have no Arabic yet (exit 1 if any, for CI).
 *   npm run i18n:todo      Write the untranslated strings to scripts/i18n/todo/*.json in chunks.
 *   npm run i18n:merge -- <file.json...>   Merge {hash: arabic} files into src/i18n/ar.json.
 *
 * Strings come from two places: English data files (services, areas, blog, FAQs...)
 * walked with the same rules the site uses at runtime (collectStrings), and literal
 * t("...") / tx("...") / translate(lang, "...") calls found in the source.
 */
import fs from "node:fs";
import path from "node:path";
import { hashText } from "../src/i18n/hash";
import { collectStrings } from "../src/i18n/translate";
import { arabicSegments, toArabicPath, toEnglishPath, toInternalServicePath, toPublicServicePath } from "../src/i18n/slugs";
import { isServiceOfferedInArea } from "../src/lib/service-area-rules";
import { previousPublicSlugs, publicServiceSlugs } from "../src/i18n/public-paths";
import { overrideKey, overrideProblems } from "../src/i18n/seo-overrides";
import { localizePath } from "../src/i18n/config";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "src");
const sourcePath = path.join(srcDir, "i18n/source.json");
const arPath = path.join(srcDir, "i18n/ar.json");
const todoDir = path.join(root, "scripts/i18n/todo");

const readJson = (file: string): Record<string, string> =>
  fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
const writeJson = (file: string, data: unknown) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 1) + "\n");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|mts)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const STRING = String.raw`("(?:[^"\\]|\\.)*"|` + "`(?:[^`\\\\$]|\\\\.)*`)";
const CALLS = [
  new RegExp(String.raw`(?<![\w.])t\(\s*` + STRING, "g"),
  new RegExp(String.raw`(?<![\w.])tx\(\s*` + STRING, "g"),
  new RegExp(String.raw`(?<![\w.])translate\(\s*[\w.]+,\s*` + STRING, "g"),
];

function decode(literal: string): string {
  if (literal.startsWith("`")) return literal.slice(1, -1).replace(/\\`/g, "`");
  return JSON.parse(literal);
}

async function extract() {
  const strings = new Set<string>();

  // 1. Literal calls in the source.
  for (const file of walk(srcDir)) {
    if (file.includes("/i18n/")) continue;
    const code = fs.readFileSync(file, "utf8");
    for (const pattern of CALLS) {
      pattern.lastIndex = 0;
      let match: RegExpExecArray | null;
      while ((match = pattern.exec(code))) strings.add(decode(match[1]));
    }
  }

  // 2. Data files, walked exactly like localize() does at runtime.
  const { services } = await import("../src/lib/services-data");
  const { subServicePages } = await import("../src/lib/sub-service-pages");
  const { dubaiAreaList } = await import("../src/lib/dubai-areas");
  const { areaGuides } = await import("../src/lib/area-content");
  const { areaHubs, areaHubPromises, areaHubSteps } = await import("../src/lib/area-hubs");
  const { areaPages, areaHubLinks } = await import("../src/lib/area-pages");
  const { generalFaqs } = await import("../src/lib/faq-data");
  const { projects, projectCategories } = await import("../src/lib/projects-data");
  const { testimonials } = await import("../src/lib/testimonials-data");
  const { blogPosts } = await import("../src/lib/blog-data");
  const { siteConfig } = await import("../src/lib/site-config");
  const { images, imageAlts } = await import("../src/lib/images");

  const data = [
    services,
    subServicePages,
    dubaiAreaList,
    Object.values(areaGuides),
    areaHubs,
    areaHubPromises,
    areaHubSteps,
    areaPages,
    areaHubLinks,
    generalFaqs,
    projects,
    projectCategories,
    testimonials,
    blogPosts,
    [siteConfig.description, siteConfig.name, siteConfig.legalName, siteConfig.whatsappDefaultMessage, siteConfig.address.street, siteConfig.address.area, siteConfig.address.full, siteConfig.establishedLabel, siteConfig.licenceType],
    siteConfig.hours,
    Object.values(imageAlts),
    images.dubaiLandmarks.map((landmark: { alt: string }) => landmark.alt),
  ];
  for (const item of data) collectStrings(item, strings);

  // Every page slug needs an Arabic URL segment (src/i18n/slugs.ts).
  const slugs = [
    ...services.map((x: { slug: string }) => x.slug),
    ...subServicePages.map((x: { slug: string }) => x.slug),
    ...dubaiAreaList.map((x: { slug: string }) => x.slug),
    ...blogPosts.map((x: { slug: string }) => x.slug),
    ...areaHubs.map((x: { slug: string }) => x.slug),
  ];
  const noSlug = slugs.filter((slug) => !(slug in arabicSegments));
  if (noSlug.length) {
    console.log(`Missing Arabic URL slug in src/i18n/slugs.ts: ${noSlug.join(", ")}`);
    process.exitCode = 1;
  }

  // Every sub-service page needs its own standalone URL (src/i18n/public-paths.ts),
  // and no two pages may share a URL in either language.
  const noUrl = subServicePages
    .map((x: { parent: string; slug: string }) => `${x.parent}/${x.slug}`)
    .filter((key: string) => !(key in publicServiceSlugs));
  if (noUrl.length) {
    console.log(`Missing standalone URL in src/i18n/public-paths.ts: ${noUrl.join(", ")}`);
    process.exitCode = 1;
  }
  // Every service + area page must be a hand-written local guide (area-content.ts),
  // so area pages never repeat the main service page or each other.
  for (const x of services as { slug: string }[]) {
    for (const a of dubaiAreaList as { slug: string }[]) {
      const offered = isServiceOfferedInArea(x.slug, a.slug);
      const guide = areaGuides[`${x.slug}:${a.slug}`];
      if (offered && !guide) {
        console.log(`Area page /services/${x.slug}/${a.slug} has no local guide in src/lib/area-content.ts`);
        process.exitCode = 1;
      }
      if (!offered && guide) {
        console.log(`Local guide ${x.slug}:${a.slug} is not published: remove the area from excludedServiceAreas`);
        process.exitCode = 1;
      }
    }
  }

  // Content links ([[text|/services/x/area]]) must not point at a removed area page.
  const areaSlugs = new Set((dubaiAreaList as { slug: string }[]).map((a) => a.slug));
  for (const text of strings) {
    for (const [, service, area] of text.matchAll(/\|\/services\/([a-z0-9-]+)\/([a-z0-9-]+)\]\]/g)) {
      if (areaSlugs.has(area) && !isServiceOfferedInArea(service, area)) {
        console.log(`Link to removed area page /services/${service}/${area} in: ${text.slice(0, 80)}`);
        process.exitCode = 1;
      }
    }
  }

  // Every page's public URL must be unique and read back to the same page, in
  // both languages (src/i18n/slugs.ts builds them; src/proxy.ts reads them).
  const internalPaths = [
    ...services.map((x: { slug: string }) => `/services/${x.slug}`),
    ...subServicePages.map((x: { parent: string; slug: string }) => `/services/${x.parent}/${x.slug}`),
    ...services.flatMap((x: { slug: string }) =>
      dubaiAreaList.filter((a: { slug: string }) => isServiceOfferedInArea(x.slug, a.slug)).map((a: { slug: string }) => `/services/${x.slug}/${a.slug}`)
    ),
  ];
  for (const [label, toPublic, toInternal] of [
    ["English", toPublicServicePath, toInternalServicePath],
    ["Arabic", toArabicPath, toEnglishPath],
  ] as const) {
    const seen = new Map<string, string>();
    for (const internal of internalPaths) {
      const url = toPublic(internal);
      if (seen.has(url)) {
        console.log(`${label} URL ${url} is used by both ${seen.get(url)} and ${internal}`);
        process.exitCode = 1;
      }
      seen.set(url, internal);
      if (toInternal(url) !== internal) {
        console.log(`${label} URL ${url} for ${internal} reads back as ${toInternal(url)}`);
        process.exitCode = 1;
      }
    }
  }
  // A renamed URL must not be reused by a live page, or the redirect would hijack it.
  const liveEnglish = new Set(internalPaths.map((x) => toPublicServicePath(x)));
  const reused = Object.keys(previousPublicSlugs).filter((slug) => liveEnglish.has(`/services/${slug}`));
  if (reused.length) {
    console.log(`Old URLs in previousPublicSlugs are used by live pages: ${reused.join(", ")}`);
    process.exitCode = 1;
  }
  const badSuffix = Object.values(publicServiceSlugs).filter((slug) => !slug.endsWith("-dubai"));
  if (badSuffix.length) {
    console.log(`Standalone URLs must end in -dubai: ${badSuffix.join(", ")}`);
    process.exitCode = 1;
  }

  // Approved SEO title/description overrides (src/i18n/seo-overrides.json): valid lengths,
  // and every English override has its Arabic page too (and the other way round). Body copy
  // (intro, sections, FAQs) is allowed only on service and sub-service pages.
  const contentKeys = new Set(
    (["en", "ar"] as const).flatMap((locale) => [
      ...services.map((s: { slug: string }) => overrideKey(localizePath(`/services/${s.slug}`, locale))),
      ...subServicePages.map((p: { parent: string; slug: string }) => overrideKey(localizePath(`/services/${p.parent}/${p.slug}`, locale))),
    ]),
  );
  for (const problem of overrideProblems(undefined, contentKeys)) {
    console.log(`SEO override ${problem}`);
    process.exitCode = 1;
  }
  // A page listed twice (a merge conflict resolved by keeping both sides) silently uses the last copy, which can be
  // the older one: one line per page, so the keys are the quoted strings that start a line.
  const overrideText = fs.readFileSync(path.join(root, "src/i18n/seo-overrides.json"), "utf8");
  const seenKeys = new Set<string>();
  for (const [, key] of overrideText.matchAll(/^(?: {2}|, )("(?:[^"\\]|\\.)*"):/gm)) {
    const k = JSON.parse(key) as string;
    if (seenKeys.has(k)) {
      console.log(`SEO override ${k} is listed more than once in src/i18n/seo-overrides.json; keep only the newest entry`);
      process.exitCode = 1;
    }
    seenKeys.add(k);
  }

  const source: Record<string, string> = {};
  for (const text of [...strings].sort()) source[hashText(text)] = text;
  writeJson(sourcePath, source);
  console.log(`Extracted ${Object.keys(source).length} strings -> src/i18n/source.json`);
  return source;
}

function missing(source: Record<string, string>) {
  const ar = readJson(arPath);
  return Object.entries(source).filter(([hash]) => !(hash in ar));
}

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (command === "extract") {
    await extract();
  } else if (command === "check") {
    const source = await extract();
    const todo = missing(source);
    const total = Object.keys(source).length;
    console.log(`Arabic coverage: ${total - todo.length}/${total}`);
    if (todo.length) {
      for (const [, text] of todo.slice(0, 15)) console.log(`  missing: ${text.slice(0, 90)}`);
      if (todo.length > 15) console.log(`  ...and ${todo.length - 15} more (run npm run i18n:todo)`);
      process.exit(1);
    }
  } else if (command === "todo") {
    const source = await extract();
    const todo = missing(source);
    fs.rmSync(todoDir, { recursive: true, force: true });
    fs.mkdirSync(todoDir, { recursive: true });
    // Chunk by character budget so each file is a comfortable translation job.
    const BUDGET = 14000;
    let chunk: Record<string, string> = {};
    let size = 0;
    let index = 1;
    const flush = () => {
      if (!Object.keys(chunk).length) return;
      writeJson(path.join(todoDir, `todo-${String(index++).padStart(3, "0")}.json`), chunk);
      chunk = {};
      size = 0;
    };
    for (const [hash, text] of todo) {
      if (size + text.length > BUDGET) flush();
      chunk[hash] = text;
      size += text.length;
    }
    flush();
    console.log(`${todo.length} untranslated strings -> ${index - 1} chunk file(s) in scripts/i18n/todo/`);
  } else if (command === "merge") {
    const ar = readJson(arPath);
    const source = readJson(sourcePath);
    let added = 0;
    for (const file of args) {
      const part = readJson(path.resolve(file));
      for (const [hash, text] of Object.entries(part)) {
        if (!text || typeof text !== "string") continue;
        if (!(hash in source)) console.warn(`  note: ${hash} is not in source.json (stale?)`);
        // Placeholders and link markers must survive translation untouched.
        const src = source[hash];
        if (src) {
          const tokens = (value: string) => (value.match(/\{\w+\}|\[\[.+?\|.+?\]\]/g) ?? []).map((m) => m.replace(/^\[\[.+?\|/, "[[|")).sort().join();
          const hrefs = (value: string) => (value.match(/\|(\/[^\]]*|https?:[^\]]*)\]\]/g) ?? []).sort().join();
          if (tokens(src) !== tokens(text) || hrefs(src) !== hrefs(text)) {
            console.warn(`  SKIPPED (placeholder/link mismatch): ${src.slice(0, 70)}`);
            continue;
          }
        }
        ar[hash] = text;
        added++;
      }
    }
    const sorted = Object.fromEntries(Object.entries(ar).sort(([a], [b]) => a.localeCompare(b)));
    writeJson(arPath, sorted);
    console.log(`Merged ${added} translations (total ${Object.keys(sorted).length}).`);
  } else if (command === "merge-idx") {
    // merge-idx <todo.json> <translations.json>: translations keyed by 1-based position in the todo file.
    const todo = Object.keys(readJson(path.resolve(args[0])));
    const part = readJson(path.resolve(args[1]));
    const byHash: Record<string, string> = {};
    for (const [index, text] of Object.entries(part)) {
      const hash = todo[Number(index) - 1];
      if (hash && text) byHash[hash] = text;
    }
    const tmp = path.resolve(args[1]).replace(/\.json$/, ".resolved.json");
    writeJson(tmp, byHash);
    process.argv = [...process.argv.slice(0, 2), "merge", tmp];
    await main();
  } else {
    console.log("Usage: tsx scripts/i18n.ts <extract|check|todo|merge|merge-idx>");
    process.exit(2);
  }
}

main();
