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

const ALL_AREAS = [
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
  "pest-control": ALL_AREAS,
  "deep-cleaning": ALL_AREAS,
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
  "villa-maintenance": APARTMENT_ONLY_AREAS,
  "apartment-maintenance": VILLA_ONLY_AREAS,
  "commercial-maintenance": VILLA_ONLY_AREAS,
  "swimming-pool-maintenance": APARTMENT_ONLY_AREAS,
};

export function isServiceOfferedInArea(serviceSlug: string, areaSlug: string): boolean {
  return !excludedServiceAreas[serviceSlug]?.includes(areaSlug);
}
