import { toArabicPath, toEnglishPath, toInternalServicePath, toPublicServicePath } from "./slugs";

// Locale configuration. English is the source language and lives at the root
// URLs (so existing rankings are untouched); Arabic lives under /ar.
export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; ogLocale: string; label: string; htmlLang: string }> = {
  en: { dir: "ltr", ogLocale: "en_AE", label: "English", htmlLang: "en" },
  ar: { dir: "rtl", ogLocale: "ar_AE", label: "العربية", htmlLang: "ar" },
};

// Path (e.g. "/services/painting") -> the URL path for a locale. English keeps
// the bare path, Arabic gets an /ar prefix. Absolute, hash-only, mailto/tel
// and already-prefixed links pass through unchanged.
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const stripped = stripLocale(path);
  // English service URLs end in "-dubai" (see toPublicServicePath).
  if (locale === defaultLocale) return toPublicServicePath(stripped);
  // Keep any ?query / #hash out of the slug mapping.
  const match = stripped.match(/^([^?#]*)(.*)$/)!;
  const arabic = encodeURI(toArabicPath(match[1]));
  return `${arabic === "/" ? "/ar" : `/ar${arabic}`}${match[2]}`;
}

// Removes the locale prefix and returns the canonical English-slug path, whichever
// language the input was in.
export function stripLocale(path: string): string {
  const match = path.match(/^([^?#]*)(.*)$/)!;
  let base = match[1];
  for (const prefix of ["/ar", "/en"]) {
    if (base === prefix) base = "/";
    else if (base.startsWith(`${prefix}/`)) base = base.slice(prefix.length);
  }
  return `${toInternalServicePath(toEnglishPath(base))}${match[2]}`;
}

// hreflang alternates for a locale-neutral path.
export function languageAlternates(path: string, siteUrl: string) {
  return {
    "en-AE": `${siteUrl}${localizePath(path, "en")}`,
    "ar-AE": `${siteUrl}${localizePath(path, "ar")}`,
    "x-default": `${siteUrl}${localizePath(path, "en")}`,
  };
}
