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
];

const VILLA_ONLY_AREAS = ["arabian-ranches", "the-springs-and-the-meadows", "emirates-hills"];

export const excludedServiceAreas: Record<string, string[]> = {
  "villa-maintenance": APARTMENT_ONLY_AREAS,
  "apartment-maintenance": VILLA_ONLY_AREAS,
  "commercial-maintenance": VILLA_ONLY_AREAS,
  "swimming-pool-maintenance": APARTMENT_ONLY_AREAS,
};

export function isServiceOfferedInArea(serviceSlug: string, areaSlug: string): boolean {
  return !excludedServiceAreas[serviceSlug]?.includes(areaSlug);
}
