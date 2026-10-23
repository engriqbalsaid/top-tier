import { hashText } from "./hash";
import type { Locale } from "./config";
import ar from "./ar.json";

const dictionaries: Record<Exclude<Locale, "en">, Record<string, string>> = { ar };

export type TParams = Record<string, string | number>;

function interpolate(text: string, params?: TParams) {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in params ? String(params[key]) : match));
}

const warned = new Set<string>();

// Translate an English source string. Falls back to the English text (never
// breaks the page) and, outside production, logs once per missing string.
export function translate(locale: Locale, text: string, params?: TParams): string {
  if (locale === "en") return interpolate(text, params);
  const found = dictionaries[locale][hashText(text)];
  if (found === undefined) {
    if (process.env.NODE_ENV !== "production" && !warned.has(text)) {
      warned.add(text);
      console.warn(`[i18n] missing ${locale} translation: ${text.slice(0, 80)}`);
    }
    return interpolate(text, params);
  }
  return interpolate(found, params);
}

// --- Deep localisation of data objects (services, areas, FAQs, posts...) ---

// Keys whose string values are identifiers, URLs, dates or media, never prose.
const SKIP_KEYS = new Set([
  "slug", "href", "image", "src", "heroImage", "icon", "id", "published", "updated", "date", "url",
  "relatedServiceSlugs", "alias", "width", "height", "type", "level",
]);

// Should this string be run through the dictionary?
export function isTranslatable(value: string): boolean {
  if (!/[A-Za-z]/.test(value)) return false;
  if (value.startsWith("/") || value.startsWith("http")) return false;
  if (/^[a-z0-9._-]+$/.test(value)) return false; // lowercase slug-like token
  return true;
}

function isPlain(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  if ("$$typeof" in (value as object)) return false; // React elements / forwardRef icons
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function localize<T>(locale: Locale, value: T, key?: string): T {
  if (locale === "en") return value;
  if (typeof value === "string") {
    if (key && SKIP_KEYS.has(key)) return value;
    return (isTranslatable(value) ? translate(locale, value) : value) as T;
  }
  if (Array.isArray(value)) return value.map((item) => localize(locale, item, key)) as T;
  if (isPlain(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = localize(locale, v, k);
    return out as T;
  }
  return value;
}

// Collects every translatable string inside a data structure (used by the
// extraction script so it matches exactly what localize() will look up).
export function collectStrings(value: unknown, into: Set<string> = new Set(), key?: string): Set<string> {
  if (typeof value === "string") {
    if (!(key && SKIP_KEYS.has(key)) && isTranslatable(value)) into.add(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectStrings(item, into, key));
  } else if (isPlain(value)) {
    for (const [k, v] of Object.entries(value)) collectStrings(v, into, k);
  }
  return into;
}

// Marks a module-level English literal as translatable without translating it
// on the spot (the extraction script picks these up; call t() on the value at
// render time). Identity function at runtime.
export const tx = <T extends string>(text: T): T => text;
