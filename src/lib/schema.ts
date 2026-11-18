import { siteConfig } from "@/lib/site-config";
import type { Locale } from "@/i18n/config";

// JSON-LD @ids. English keeps the original ids; Arabic pages get their own so
// the Arabic organization and website (Arabic names, Arabic URLs) are separate
// nodes instead of overwriting the English ones under the same @id.
export const organizationId = (locale: Locale) =>
  locale === "ar" ? `${siteConfig.url}/ar#organization` : `${siteConfig.url}/#organization`;

export const websiteId = (locale: Locale) =>
  locale === "ar" ? `${siteConfig.url}/ar#website` : `${siteConfig.url}/#website`;

// Reference to the organization node (the full node is on every page via the layout).
export const organizationRef = (locale: Locale) => ({ "@id": organizationId(locale) });

export const absoluteUrl = (src: string) => (/^https?:\/\//.test(src) ? src : `${siteConfig.url}${src}`);

// Phone number in E.164 for JSON-LD (+971528277836).
export const schemaTelephone = siteConfig.phoneHref.replace(/^tel:/, "");

// Dubai as a schema.org City, tied to its Wikidata entry and the country.
export const dubaiCity = (t: (text: string) => string) => ({
  "@type": "City",
  name: t("Dubai"),
  sameAs: "https://www.wikidata.org/wiki/Q612",
  containedInPlace: { "@type": "Country", name: t("United Arab Emirates"), sameAs: "https://www.wikidata.org/wiki/Q878" },
});
