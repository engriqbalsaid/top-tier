import { translate, tx } from "@/i18n/translate";
import type { Locale } from "@/i18n/config";
import { getAreaGuide } from "@/lib/area-content";

// Closing calls to action. The closing line used to be the same on every area
// page, so descriptions differed only by the service and area names. Rotating a
// few variants (picked by a stable hash of the page) and adding the area's own
// character keeps each description distinct.
const CLOSINGS = [
  tx("Free quote and fast scheduling."),
  tx("Licensed technicians and free quotes."),
  tx("Call or WhatsApp for a free quote."),
  tx("Book a free quote today."),
];

function stableHash(text: string): number {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}

interface DescriptionService {
  slug: string;
  title: string;
  seoTitle?: string;
  tagline: string;
}

interface DescriptionArea {
  slug: string;
  name: string;
  character?: string;
}

// Meta description for a /services/[service]/[area] page, also used as the
// Service description in the page's JSON-LD. `service` and `area` are expected
// to be already localised for the locale.
export function areaMetaDescription(lang: Locale, service: DescriptionService, area: DescriptionArea): string {
  const t = (text: string, params?: Record<string, string | number>) => translate(lang, text, params);
  const handWritten = getAreaGuide(service.slug, area.slug)?.metaDescription;
  if (handWritten) return t(handWritten);

  const base = t("{service} in {area}: {tagline}.", {
    service: service.seoTitle ?? service.title,
    area: area.name,
    tagline: lang === "en" ? service.tagline.toLowerCase() : service.tagline,
  });
  const serving = area.character ? t("Serving {character}.", { character: area.character }) : "";
  const closing = t(CLOSINGS[stableHash(`${service.slug}/${area.slug}`) % CLOSINGS.length]);
  const options = serving
    ? [`${base} ${serving} ${closing}`, `${base} ${serving}`, `${base} ${closing}`, base]
    : [`${base} ${closing}`, base];
  return options.find((option) => option.length <= 155) ?? base;
}
