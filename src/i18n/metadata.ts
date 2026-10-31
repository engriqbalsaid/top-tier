import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";
import { languageAlternates, localeMeta, localizePath, type Locale } from "./config";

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

// Canonical + hreflang alternates + Open Graph for a page in the given locale.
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
  return {
    title,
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
