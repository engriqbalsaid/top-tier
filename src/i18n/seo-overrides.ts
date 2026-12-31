import overrides from "./seo-overrides.json";
import { localizePath, stripLocale, type Locale } from "./config";

// Approved SEO title / meta description changes from the Top Tier SEO dashboard.
// seo-overrides.json is keyed by the page's public path as visitors see it, decoded
// (e.g. "/services/ac-maintenance-dubai", "/ar/صيانة-المكيفات/خدمات"). The dashboard edits
// that file only through pull requests, always with the English and Arabic page together.
// buildMetadata() applies an override on top of the page's own title and description; seoH1() does the same
// for the page's visible H1 heading, and withContentOverride() for approved body copy on service and
// sub-service pages (intro, extra sections, FAQs).

export interface ContentSection {
  heading: string;
  paragraphs: string[];
}

export interface ContentFaq {
  question: string;
  answer: string;
}

export interface SeoOverride {
  title?: string;
  description?: string;
  // The page's visible H1 heading.
  h1?: string;
  // Body copy (service and sub-service pages only). The intro replaces the page's opening paragraph(s);
  // sections are added after the page's own written sections; FAQs come before the page's own FAQs.
  intro?: string[];
  sections?: ContentSection[];
  faqs?: ContentFaq[];
  // Change request id in the SEO dashboard, for the audit trail.
  ref?: string;
}

const table = overrides as Record<string, SeoOverride>;

function decode(path: string): string {
  try {
    return decodeURI(path);
  } catch {
    return path;
  }
}

// "/ar/%D8%AE/" -> "/ar/خ"; query and hash are dropped.
export function overrideKey(publicPath: string): string {
  const base = decode(publicPath.replace(/[?#].*$/, ""));
  return base.length > 1 ? base.replace(/\/$/, "") : base;
}

export function seoOverride(publicPath: string): SeoOverride | undefined {
  return table[overrideKey(publicPath)];
}

const localeOf = (key: string): Locale => (key === "/ar" || key.startsWith("/ar/") ? "ar" : "en");

// The same page in the other language, as an override key.
export function counterpartKey(key: string): string {
  return overrideKey(localizePath(stripLocale(key), localeOf(key) === "ar" ? "en" : "ar"));
}

// Google shows about 60 characters of a title; the layout uses the same limit (MAX_TITLE in metadata.ts).
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 170;
export const H1_MIN = 10;
export const H1_MAX = 90;

// The page's H1: an approved override for this page in this language, else the page's own heading.
// `path` is the locale-neutral path the page passes to buildMetadata(), e.g. "/services/painting".
export function seoH1(locale: Locale, path: string, fallback: string): string {
  return seoOverride(localizePath(path, locale))?.h1 ?? fallback;
}

const normQuestion = (q: string) => q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

// The page's body with an approved content override applied: intro paragraphs, extra sections and FAQs.
// `path` is the locale-neutral path (as for seoH1). Pages without an override are returned unchanged.
export function withContentOverride<T extends { faqs: ContentFaq[] }>(
  locale: Locale,
  path: string,
  page: T,
): T & { introOverride?: string[]; sectionsOverride?: ContentSection[] } {
  const o = seoOverride(localizePath(path, locale));
  if (!o?.intro && !o?.sections && !o?.faqs) return page;
  const own = new Set(page.faqs.map((f) => normQuestion(f.question)));
  const added = (o.faqs ?? []).filter((f) => !own.has(normQuestion(f.question)));
  return {
    ...page,
    faqs: [...added, ...page.faqs],
    introOverride: o.intro,
    sectionsOverride: o.sections,
  };
}

export const INTRO_MAX_PARAGRAPHS = 3;
export const SECTIONS_MAX = 4;
export const FAQS_MAX = 6;
const PARAGRAPH_MIN = 80;
const PARAGRAPH_MAX = 1200;
const ARABIC = /[\u0600-\u06FF]/;
// Plain text only: no HTML or link markup, and no unfilled [placeholders] or "..." left from a draft.
const FORBIDDEN = /[<>{}[\]]|\.\.\.|…/;

function bodyProblems(key: string, value: SeoOverride): string[] {
  const out: string[] = [];
  const ar = localeOf(key) === "ar";
  const text = (where: string, s: unknown, min: number, max: number) => {
    if (typeof s !== "string") return out.push(`${key}: ${where} must be text`);
    const t = s.trim();
    if (t.length < min || t.length > max) out.push(`${key}: ${where} must be ${min}-${max} characters (now ${t.length})`);
    if (FORBIDDEN.test(t)) out.push(`${key}: ${where} must be plain text without < > [ ] { } or "..." (fill in every placeholder)`);
    if (ar && !ARABIC.test(t)) out.push(`${key}: ${where} must be written in Arabic`);
    return 0;
  };
  if (value.intro !== undefined) {
    if (!Array.isArray(value.intro) || value.intro.length < 1 || value.intro.length > INTRO_MAX_PARAGRAPHS) {
      out.push(`${key}: intro must have 1-${INTRO_MAX_PARAGRAPHS} paragraphs`);
    } else value.intro.forEach((p, i) => text(`intro paragraph ${i + 1}`, p, PARAGRAPH_MIN, PARAGRAPH_MAX));
  }
  if (value.sections !== undefined) {
    if (!Array.isArray(value.sections) || value.sections.length < 1 || value.sections.length > SECTIONS_MAX) {
      out.push(`${key}: sections must have 1-${SECTIONS_MAX} items`);
    } else {
      value.sections.forEach((s, i) => {
        text(`section ${i + 1} heading`, s?.heading, 5, 90);
        if (!Array.isArray(s?.paragraphs) || s.paragraphs.length < 1 || s.paragraphs.length > 4) out.push(`${key}: section ${i + 1} must have 1-4 paragraphs`);
        else s.paragraphs.forEach((p, j) => text(`section ${i + 1} paragraph ${j + 1}`, p, PARAGRAPH_MIN, PARAGRAPH_MAX));
      });
      const headings = value.sections.map((s) => normQuestion(s?.heading ?? ""));
      if (new Set(headings).size !== headings.length) out.push(`${key}: section headings must be different`);
    }
  }
  if (value.faqs !== undefined) {
    if (!Array.isArray(value.faqs) || value.faqs.length < 1 || value.faqs.length > FAQS_MAX) {
      out.push(`${key}: faqs must have 1-${FAQS_MAX} items`);
    } else {
      value.faqs.forEach((f, i) => {
        text(`FAQ ${i + 1} question`, f?.question, 10, 160);
        text(`FAQ ${i + 1} answer`, f?.answer, 40, 700);
        if (typeof f?.question === "string" && !/[?؟]$/.test(f.question.trim())) out.push(`${key}: FAQ ${i + 1} question must end with a question mark`);
      });
      const qs = value.faqs.map((f) => normQuestion(f?.question ?? ""));
      if (new Set(qs).size !== qs.length) out.push(`${key}: FAQ questions must be different`);
    }
  }
  return out;
}

// Sentences of 40+ characters in an override's body copy (for the duplicate check across pages).
function bodySentences(value: SeoOverride): string[] {
  const all = [...(value.intro ?? []), ...(value.sections ?? []).flatMap((s) => s.paragraphs ?? []), ...(value.faqs ?? []).map((f) => f.answer)];
  return all.flatMap((p) => String(p).split(/(?<=[.!?؟。])\s+/)).map((s) => normQuestion(s)).filter((s) => s.length >= 40);
}

// Problems with the overrides file, checked by `npm run i18n:check`. `contentKeys` lists the pages that may
// carry body copy (service and sub-service pages, both languages); when omitted, body copy is not restricted.
export function overrideProblems(entries: Record<string, SeoOverride> = table, contentKeys?: Set<string>): string[] {
  const problems: string[] = [];
  const seen = new Map<string, string>();
  for (const [key, value] of Object.entries(entries)) {
    if (!key.startsWith("/") || key !== overrideKey(key)) problems.push(`${key}: key must be a decoded public path without a trailing slash`);
    const hasBody = value.intro !== undefined || value.sections !== undefined || value.faqs !== undefined;
    if (!value.title && !value.description && !value.h1 && !hasBody) problems.push(`${key}: needs a title, a description, an H1 or body copy`);
    // English and Arabic carry the same body parts, with the same number of sections and FAQs.
    const pair = entries[counterpartKey(key)];
    if (pair && localeOf(key) === "en") {
      for (const part of ["intro", "sections", "faqs"] as const) {
        const a = value[part], b = pair[part];
        if ((a === undefined) !== (b === undefined)) problems.push(`${key}: ${part} must be set on the English and the Arabic page together`);
        else if (part !== "intro" && Array.isArray(a) && Array.isArray(b) && a.length !== b.length) problems.push(`${key}: the English and Arabic pages need the same number of ${part}`);
      }
    }
    if (hasBody) {
      if (contentKeys && !contentKeys.has(key)) problems.push(`${key}: body copy (intro, sections, FAQs) is only allowed on service and sub-service pages`);
      problems.push(...bodyProblems(key, value));
      // No sentence copied between pages: every page's copy is its own.
      for (const s of new Set(bodySentences(value))) {
        const first = seen.get(s);
        if (first && first !== key) problems.push(`${key}: repeats a sentence from ${first} ("${s.slice(0, 60)}...")`);
        else seen.set(s, key);
      }
    }
    if (value.title !== undefined && (value.title.trim().length < 10 || value.title.length > TITLE_MAX)) {
      problems.push(`${key}: title must be 10-${TITLE_MAX} characters`);
    }
    if (value.description !== undefined && (value.description.trim().length < 50 || value.description.length > DESCRIPTION_MAX)) {
      problems.push(`${key}: description must be 50-${DESCRIPTION_MAX} characters`);
    }
    if (value.h1 !== undefined && (value.h1.trim().length < H1_MIN || value.h1.length > H1_MAX)) {
      problems.push(`${key}: H1 must be ${H1_MIN}-${H1_MAX} characters`);
    }
    // English and Arabic ship together.
    const other = counterpartKey(key);
    if (other !== key && !(other in entries)) {
      problems.push(`${key}: the ${localeOf(key) === "ar" ? "English" : "Arabic"} page ${other} needs an override too`);
    }
  }
  return problems;
}
