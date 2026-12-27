import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";
import { languageAlternates, localeMeta, localizePath, type Locale } from "./config";
import { seoOverride } from "./seo-overrides";
import { translate } from "./translate";

interface PageMetadataInput {
  locale: Locale;
  // Locale-neutral path, e.g. "/services/painting".
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  // Article-only extras.
  publishedTime?: string;
  modifiedTime?: string;
}

// "Top Tier" in English or Arabic, as the dashboard writes it into override titles.
export function hasBrand(title: string): boolean {
  return /top tier|توب تير/i.test(title);
}

// Google shows about 60 characters of a title. The brand suffix is dropped when it would
// push the title past that, so the words people search for are not cut off.
const MAX_TITLE = 60;

function pageTitle(title: string, locale: Locale, isOverride: boolean): Metadata["title"] {
  if (isOverride && hasBrand(title)) {
    const bare = title.replace(/\s*[|–-]\s*(top tier|توب تير)\s*$/i, "");
    return { absolute: title.length > MAX_TITLE && bare !== title ? bare : title };
  }
  const suffix = ` | ${translate(locale, siteConfig.shortName)}`;
  return title.length + suffix.length > MAX_TITLE ? { absolute: title } : title;
}

// Canonical + hreflang alternates + Open Graph for a page in the given locale.
// An approved override from the SEO dashboard (seo-overrides.json) replaces the title/description.
export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.url}${localizePath(path, locale)}`;
  const override = seoOverride(localizePath(path, locale));
  title = override?.title ?? title;
  description = override?.description ?? description;
  return {
    // The layout's template appends " | Top Tier" (see pageTitle). An override that already
    // names the brand is used as written, so the brand is not repeated.
    title: pageTitle(title, locale, Boolean(override?.title)),
    description,
    alternates: {
      canonical: localizePath(path, locale),
      languages: languageAlternates(path, siteConfig.url),
    },
    openGraph: {
      type,
      url,
      locale: localeMeta[locale].ogLocale,
      title,
      description,
      // Page-level openGraph replaces the layout's, so always set an image.
      images: [{ url: image ?? images.heroHome }],
      ...(type === "article" && { publishedTime, modifiedTime }),
    },
  };
}

// Metadata for a URL that 404s inside a language: without this the page inherits the
// layout's "index, follow" robots tag and its canonical to the homepage.
export const notFoundMetadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: null, languages: {} },
};
