import type { Service } from "@/types";
import { tx } from "@/i18n/translate";
import type { AreaPage } from "./area-pages";
import { getServiceBySlug } from "./services-data";
import { isServiceOfferedInArea, movedAreaPage } from "./service-area-rules";
import { areaPhotos } from "./area-photos";
import { areaImageScenes, imageAlts, images } from "./images";

// Services linked from every area page, in display order.
const everyArea = [
  "ac-maintenance-repair",
  "ac-cleaning",
  "ac-duct-cleaning",
  "handyman",
  "plumbing",
  "electrical",
  "painting",
  "carpentry",
  "tiling",
  "waterproofing",
  "leak-detection",
  "water-heater",
  "water-tank-cleaning",
  "deep-cleaning",
  "pest-control",
  "renovation-fit-out",
];
const byHomeType = {
  villa: ["villa-maintenance", "swimming-pool-maintenance"],
  apartment: ["apartment-maintenance"],
  office: ["commercial-maintenance"],
} as const;

// Link labels where the service's short title reads badly before "in <area>".
const linkLabels: Record<string, string> = { "water-heater": tx("Water Heater Repair") };

export interface AreaServiceLink {
  service: Service;
  label: string; // English service name for "<label> in <area>" (translate it)
  href: string; // service + area page (or the hub that replaced it), else the service page
  local: boolean; // true when href is a page about this area; false for the Dubai-wide service page
}

export function areaServiceLinks(page: AreaPage): AreaServiceLink[] {
  const slugs = [...page.homes.flatMap((home) => byHomeType[home]), ...everyArea];
  return slugs.flatMap((slug) => {
    const service = getServiceBySlug(slug);
    if (!service) return [];
    const localHref = isServiceOfferedInArea(slug, page.slug) ? `/services/${slug}/${page.slug}` : movedAreaPage(slug, page.slug);
    const label = linkLabels[slug] ?? service.shortTitle;
    return [{ service, href: localHref ?? `/services/${slug}`, label, local: localHref !== undefined }];
  });
}

// A real photo of the area when we have one (licensed stock or credited Wikimedia
// photo), otherwise the generic property photo used for the area elsewhere.
export function areaHeroImage(slug: string): string {
  return areaPhotos[slug]?.[0].src ?? images.areas[slug] ?? images.areas["dubai-marina"];
}

// English alt text for the hero (translated by the caller), if we know what it shows.
export function areaHeroAlt(slug: string): string | undefined {
  const src = areaHeroImage(slug);
  return areaPhotos[slug]?.[0].alt ?? areaImageScenes[src] ?? imageAlts[src];
}
