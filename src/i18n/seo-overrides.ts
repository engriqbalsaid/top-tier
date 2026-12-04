import overrides from "./seo-overrides.json";
import { localizePath, stripLocale, type Locale } from "./config";

// Approved SEO title / meta description changes from the Top Tier SEO dashboard.
// seo-overrides.json is keyed by the page's public path as visitors see it, decoded
// (e.g. "/services/ac-maintenance-dubai", "/ar/صيانة-المكيفات/خدمات"). The dashboard edits
// that file only through pull requests, always with the English and Arabic page together.
// buildMetadata() applies an override on top of the page's own title and description; seoH1() does the same
// for the page's visible H1 heading.

export interface SeoOverride {
  title?: string;
  description?: string;
  // The page's visible H1 heading.
  h1?: string;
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

export const TITLE_MAX = 70;
export const DESCRIPTION_MAX = 170;
export const H1_MIN = 10;
export const H1_MAX = 90;

// The page's H1: an approved override for this page in this language, else the page's own heading.
// `path` is the locale-neutral path the page passes to buildMetadata(), e.g. "/services/painting".
export function seoH1(locale: Locale, path: string, fallback: string): string {
  return seoOverride(localizePath(path, locale))?.h1 ?? fallback;
}

// Problems with the overrides file, checked by `npm run i18n:check`.
export function overrideProblems(entries: Record<string, SeoOverride> = table): string[] {
  const problems: string[] = [];
  for (const [key, value] of Object.entries(entries)) {
    if (!key.startsWith("/") || key !== overrideKey(key)) problems.push(`${key}: key must be a decoded public path without a trailing slash`);
    if (!value.title && !value.description && !value.h1) problems.push(`${key}: needs a title, a description or an H1`);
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
