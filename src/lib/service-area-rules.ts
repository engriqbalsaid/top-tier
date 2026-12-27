// Service + area pairs that don't make sense (e.g. villa maintenance in an
// apartment-only district). These pages aren't generated, aren't linked and
// aren't in the sitemap; next.config.ts 301s the old URLs to the service page.
// Kept dependency-free so next.config.ts can import it.

const APARTMENT_ONLY_AREAS = [
  "downtown-dubai",
  "dubai-marina",
  "jumeirah-beach-residence",
  "business-bay",
  "jumeirah-lake-towers",
  "international-city",
  "deira",
  "bur-dubai",
];

const VILLA_ONLY_AREAS = ["arabian-ranches", "the-springs-and-the-meadows", "emirates-hills", "al-barari"];

// Areas that had service + area pages before the area pages (/areas/<area>) were added.
export const LEGACY_AREAS = [
  ...new Set([
    ...APARTMENT_ONLY_AREAS,
    ...VILLA_ONLY_AREAS,
    "jumeirah-village-circle",
    "dubai-hills-estate",
    "al-barsha",
    "mirdif",
    "dubai-silicon-oasis",
    "palm-jumeirah",
    "motor-city",
    "damac-hills",
    "jumeirah",
  ]),
];

// Areas added with their area page only. They never had service + area pages, so
// every service excludes them (below) and next.config.ts needs no redirects for them.
// To give one a service + area page, write its guide in area-content.ts and keep the
// area in that service's allAreasExcept() list.
export const ADDED_AREAS = [
  "dubai-harbour",
  "al-sufouh",
  "city-walk",
  "al-wasl",
  "jumeirah-village-triangle",
  "al-furjan",
  "jumeirah-park",
  "jumeirah-islands",
  "arjan",
  "dubai-sports-city",
  "dubai-studio-city",
  "the-lakes",
  "jumeirah-golf-estates",
  "tilal-al-ghaf",
  "dubai-media-city",
  "al-quoz",
  "jebel-ali",
  "dubai-production-city",
  "dubai-investment-park",
  "dubai-world-central",
  "dubai-festival-city",
  "the-gardens",
];

export const ALL_AREAS = [...LEGACY_AREAS, ...ADDED_AREAS];

// Every area except the ones listed: for trades that keep only the area pages
// with a hand-written local guide (area-content.ts).
const allAreasExcept = (...keep: string[]) => ALL_AREAS.filter((area) => !keep.includes(area));

export const excludedServiceAreas: Record<string, string[]> = {
  // Umbrella page: the villa / apartment / commercial pages carry the area-level detail.
  "property-maintenance": ALL_AREAS,
  // Topic pages without area variants: the area-level detail lives on the core service pages.
  "ac-installation": ALL_AREAS,
  "drain-cleaning": ALL_AREAS,
  "furniture-assembly": ALL_AREAS,
  "move-in-move-out-maintenance": ALL_AREAS,
  "holiday-home-maintenance": ALL_AREAS,
  "emergency-maintenance": ALL_AREAS,
  // Kept: pairs with verified local search demand (Ubersuggest UAE, Nov 2026) and a guide.
  "pest-control": allAreasExcept(
    "international-city",
    "deira",
    "jumeirah-village-circle",
    "al-barsha",
    "dubai-marina",
    "business-bay"
  ),
  "deep-cleaning": allAreasExcept("mirdif"),
  "sofa-carpet-cleaning": ALL_AREAS,
  locksmith: ALL_AREAS,
  "appliance-repair": ALL_AREAS,
  "curtains-blinds": ALL_AREAS,
  "cctv-installation": ALL_AREAS,
  "aluminium-glass": ALL_AREAS,
  "studio-painting": ALL_AREAS,
  "office-painting": ALL_AREAS,
  "commercial-painting": ALL_AREAS,
  "spray-painting": ALL_AREAS,
  "industrial-painting": ALL_AREAS,
  "exterior-painting": ALL_AREAS,
  "door-painting": ALL_AREAS,
  "apartment-painting": ALL_AREAS,
  "villa-painting": ALL_AREAS,
  "wall-painting": ALL_AREAS,
  "move-out-painting": ALL_AREAS,
  "epoxy-flooring": ALL_AREAS,
  "furniture-painting": ALL_AREAS,
  "thermostat-installation": ALL_AREAS,
  "ceiling-access-panels": ALL_AREAS,
  // Trades people search for city-wide ("plumber in dubai"), not by community.
  // Their area pages only competed with the main service page for "[service] dubai",
  // so they redirect to it; the few with a hand-written local guide stay.
  electrical: allAreasExcept("dubai-marina", "international-city"),
  // Kept: pairs with verified local search demand (Ubersuggest UAE, Nov 2026) and a guide.
  plumbing: allAreasExcept("jumeirah-village-circle", "international-city", "dubai-marina"),
  // Palm Jumeirah painting has its own area hub page instead (movedAreaPages below).
  painting: allAreasExcept("dubai-marina", "dubai-hills-estate", "al-barsha", "jumeirah", "motor-city"),
  carpentry: allAreasExcept("international-city"),
  "water-heater": ALL_AREAS,
  waterproofing: ALL_AREAS,
  tiling: ALL_AREAS,
  "gypsum-false-ceiling": ALL_AREAS,
  "renovation-fit-out": allAreasExcept("al-barari"),
  "water-tank-cleaning": allAreasExcept("mirdif", "arabian-ranches"),
  handyman: allAreasExcept("arabian-ranches", "mirdif", "jumeirah-village-circle", "dubai-marina", "al-barsha", "dubai-hills-estate"),
  "ac-cleaning": ALL_AREAS,
  "leak-detection": allAreasExcept("jumeirah", "palm-jumeirah", "the-springs-and-the-meadows"),
  "commercial-maintenance": ALL_AREAS,
  // Every area page must have a hand-written local guide in area-content.ts
  // (npm run i18n:check enforces it); to add one, write the guide, then remove
  // the area from the exclusions here.
  // Template-only area pages (no hand-written guide in area-content.ts) competed with
  // each other and with the main service page for the same "[service] dubai" query.
  // Kept: every page with a hand-written local guide, plus any page that earned a click
  // in Search Console between Aug 14 and Nov 14 2026. The rest 301 to the service page
  // (Arabic URLs are handled in src/proxy.ts). Apartment-only areas never get villa or
  // pool pages, and villa-only areas never get apartment pages.
  "ac-duct-cleaning": allAreasExcept("arabian-ranches", "al-barsha", "motor-city", "al-barari", "dubai-hills-estate"),
  "ac-maintenance-repair": allAreasExcept(
    "dubai-marina",
    "jumeirah-beach-residence",
    "business-bay",
    "jumeirah-lake-towers",
    "arabian-ranches",
    "the-springs-and-the-meadows",
    "emirates-hills",
    "jumeirah-village-circle",
    "dubai-hills-estate",
    "al-barsha",
    "mirdif",
    "dubai-silicon-oasis",
    // Added Nov 2026: local search demand (Ubersuggest UAE / Search Console impressions).
    "palm-jumeirah",
    "international-city",
    "deira",
    "al-barari"
  ),
  "villa-maintenance": allAreasExcept(
    "arabian-ranches",
    "the-springs-and-the-meadows",
    "emirates-hills",
    "al-barari",
    "dubai-hills-estate",
    "mirdif",
    "palm-jumeirah",
    "motor-city",
    "damac-hills",
    "jumeirah",
    // Added Nov 2026 (Search Console impressions). Jumeirah Park is an added area:
    // its only service + area page so far.
    "al-barsha",
    "jumeirah-park"
  ),
  "apartment-maintenance": allAreasExcept(
    "dubai-marina",
    "al-barsha",
    "damac-hills",
    "business-bay",
    "jumeirah-village-circle",
    "jumeirah-lake-towers"
  ),
  "swimming-pool-maintenance": allAreasExcept(
    "palm-jumeirah",
    "arabian-ranches",
    "the-springs-and-the-meadows",
    "emirates-hills",
    "jumeirah-village-circle",
    "dubai-hills-estate",
    "al-barsha",
    "mirdif",
    "jumeirah"
  ),
};

export function isServiceOfferedInArea(serviceSlug: string, areaSlug: string): boolean {
  return !excludedServiceAreas[serviceSlug]?.includes(areaSlug);
}

// Sub-service pages that were merged into their service page (they targeted the
// same query). next.config.ts 301s the English URLs and src/proxy.ts the Arabic
// ones to the service page. Keep their Arabic slugs in src/i18n/slugs.ts.
export const retiredSubServices: Record<string, string[]> = {
  // The water heater page itself targets "water heater repair in Dubai".
  "water-heater": ["water-heater-repair"],
  // Both competed with the move-out painting page for "end of tenancy painting".
  "move-out-painting": ["full-move-out-repaint", "between-tenancy-repaint"],
};

export function isRetiredSubService(serviceSlug: string, slug: string): boolean {
  return retiredSubServices[serviceSlug]?.includes(slug) ?? false;
}

// Service + area pages that were replaced by an area hub page (/areas/<slug>,
// src/lib/area-hubs.ts): their old URLs 301 there instead of to the service page.
// Downtown Dubai has a single page, the area hub, so nothing competes with it.
export const movedAreaPages: Record<string, string> = {
  "apartment-maintenance:downtown-dubai": "/areas/downtown-dubai-maintenance-services",
  "ac-maintenance-repair:downtown-dubai": "/areas/downtown-dubai-maintenance-services",
  // Painting on Palm Jumeirah: one painting page for the island, designed like the area hubs.
  "painting:palm-jumeirah": "/areas/painting-services-palm-jumeirah",
  // Removed apartment page that Search Console still showed for "property maintenance
  // palm jumeirah": the Palm area page lists every service on the island, so it is the
  // closer match than the Dubai-wide apartment page.
  "apartment-maintenance:palm-jumeirah": "/areas/palm-jumeirah",
};

export function movedAreaPage(serviceSlug: string, areaSlug: string): string | undefined {
  return movedAreaPages[`${serviceSlug}:${areaSlug}`];
}

// Where an old, removed service + area URL should go: the page that best matches the
// location it targeted, never a generic service page. In order:
//   1. an explicit replacement (movedAreaPages);
//   2. a sibling service that still has a page in that area (an AC cleaning page in
//      Al Barsha goes to the AC maintenance & repair page for Al Barsha);
//   3. the area page for that area (/areas/<area>), which covers every service there.
// Retired sub-service pages (merged into their service page) still go to the service page.
// Returns an internal path; next.config.ts and src/proxy.ts turn it into the public URL.
const SIBLING_SERVICES: Record<string, string[]> = {
  "ac-cleaning": ["ac-maintenance-repair", "ac-duct-cleaning"],
  "ac-duct-cleaning": ["ac-maintenance-repair"],
  "ac-installation": ["ac-maintenance-repair"],
  "apartment-painting": ["painting"],
  "villa-painting": ["painting"],
  "wall-painting": ["painting"],
  "studio-painting": ["painting"],
  "office-painting": ["painting"],
  "commercial-painting": ["painting"],
  "move-out-painting": ["painting"],
  "exterior-painting": ["painting"],
  "door-painting": ["painting"],
  "spray-painting": ["painting"],
  "industrial-painting": ["painting"],
  "furniture-painting": ["painting"],
  "water-heater": ["plumbing"],
  "drain-cleaning": ["plumbing"],
  "leak-detection": ["plumbing"],
  "commercial-maintenance": ["apartment-maintenance", "villa-maintenance"],
  "property-maintenance": ["apartment-maintenance", "villa-maintenance"],
  "move-in-move-out-maintenance": ["apartment-maintenance"],
  "holiday-home-maintenance": ["apartment-maintenance", "villa-maintenance"],
  "emergency-maintenance": ["apartment-maintenance", "villa-maintenance"],
};

export function removedPageTarget(serviceSlug: string, areaSlug: string): string {
  if (isRetiredSubService(serviceSlug, areaSlug)) return `/services/${serviceSlug}`;
  const moved = movedAreaPage(serviceSlug, areaSlug);
  if (moved) return moved;
  if (ALL_AREAS.includes(areaSlug)) {
    for (const sibling of SIBLING_SERVICES[serviceSlug] ?? []) {
      if (isServiceOfferedInArea(sibling, areaSlug)) return `/services/${sibling}/${areaSlug}`;
    }
    // Downtown Dubai has a single page, its area hub (see movedAreaPages above).
    return areaSlug === "downtown-dubai" ? "/areas/downtown-dubai-maintenance-services" : `/areas/${areaSlug}`;
  }
  return `/services/${serviceSlug}`;
}
