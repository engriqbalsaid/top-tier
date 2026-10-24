import { isServiceOfferedInArea } from "./service-area-rules";

// Dubai neighbourhoods only — do not add areas outside Dubai (e.g. Abu Dhabi, Sharjah).
export interface DubaiArea {
  name: string;
  slug: string;
  // Short description of the area's typical properties, used to make
  // service+area page copy read as genuinely local rather than templated.
  character: string;
  // Singular noun for the dominant property type, used in sentence templates.
  propertyType: string;
  // Common abbreviation people search for (e.g. JLT), shown in area copy.
  alias?: string;
  // Shorter everyday name used only where space is tight, e.g. page titles.
  shortName?: string;
}

export const dubaiAreaList: DubaiArea[] = [
  {
    name: "Downtown Dubai",
    slug: "downtown-dubai",
    character: "high-rise apartment towers and serviced residences around Burj Khalifa and Dubai Mall",
    propertyType: "apartment",
  },
  {
    name: "Dubai Marina",
    slug: "dubai-marina",
    character: "waterfront apartment towers along the marina promenade",
    propertyType: "apartment",
  },
  {
    name: "Jumeirah Beach Residence",
    alias: "JBR",
    slug: "jumeirah-beach-residence",
    character: "beachfront apartment blocks along The Walk",
    propertyType: "apartment",
  },
  {
    name: "Business Bay",
    slug: "business-bay",
    character: "high-rise apartments and commercial office towers along the Dubai Water Canal",
    propertyType: "apartment or office",
  },
  {
    name: "Jumeirah Village Circle",
    alias: "JVC",
    slug: "jumeirah-village-circle",
    character: "mid-rise apartment buildings and townhouse clusters",
    propertyType: "apartment or townhouse",
  },
  {
    name: "Arabian Ranches",
    slug: "arabian-ranches",
    character: "detached family villas with private gardens",
    propertyType: "villa",
  },
  {
    name: "Dubai Hills Estate",
    shortName: "Dubai Hills",
    slug: "dubai-hills-estate",
    character: "modern villas and townhouses around the golf course",
    propertyType: "villa",
  },
  {
    name: "Al Barsha",
    slug: "al-barsha",
    character: "a mix of independent villas and low-rise apartment buildings",
    propertyType: "villa or apartment",
  },
  {
    name: "Mirdif",
    slug: "mirdif",
    character: "spacious independent villas with larger plots",
    propertyType: "villa",
  },
  {
    name: "Jumeirah Lake Towers",
    alias: "JLT",
    slug: "jumeirah-lake-towers",
    character: "high-rise apartment and office towers set around the lakes",
    propertyType: "apartment or office",
  },
  {
    name: "The Springs & The Meadows",
    shortName: "Springs & Meadows",
    slug: "the-springs-and-the-meadows",
    character: "townhouses and villas set around landscaped lakes",
    propertyType: "villa",
  },
  {
    name: "Emirates Hills",
    slug: "emirates-hills",
    character: "large luxury mansions and private villas around the Montgomerie golf course",
    propertyType: "villa",
  },
  {
    name: "Dubai Silicon Oasis",
    shortName: "Silicon Oasis",
    slug: "dubai-silicon-oasis",
    character: "a mixed-use tech park community of apartments and villas",
    propertyType: "apartment or villa",
  },
  {
    name: "Palm Jumeirah",
    slug: "palm-jumeirah",
    character: "beachfront villas and apartment buildings on the palm-shaped island",
    propertyType: "villa or apartment",
  },
  {
    name: "Al Barari",
    slug: "al-barari",
    character: "low-density gated villas set among landscaped gardens",
    propertyType: "villa",
  },
  {
    name: "Motor City",
    slug: "motor-city",
    character: "apartment buildings and townhouses around the Dubai Autodrome",
    propertyType: "apartment or townhouse",
  },
  {
    name: "Damac Hills",
    slug: "damac-hills",
    character: "villas, townhouses and apartments around a golf course",
    propertyType: "villa or apartment",
  },
  {
    name: "International City",
    slug: "international-city",
    character: "low-rise apartment clusters arranged in themed districts",
    propertyType: "apartment",
  },
  {
    name: "Jumeirah",
    slug: "jumeirah",
    character: "standalone villas and low-rise apartment buildings along the coast",
    propertyType: "villa or apartment",
  },
  {
    name: "Deira",
    slug: "deira",
    character: "apartment buildings and commercial blocks near Dubai Creek",
    propertyType: "apartment or office",
  },
  {
    name: "Bur Dubai",
    slug: "bur-dubai",
    character: "apartment buildings and commercial blocks along Dubai Creek",
    propertyType: "apartment or office",
  },
];

export function getAreaBySlug(slug: string) {
  return dubaiAreaList.find((area) => area.slug === slug);
}

// Areas that get a /services/[slug]/[area] page for the given service.
export function getAreasForService(serviceSlug: string) {
  return dubaiAreaList.filter((area) => isServiceOfferedInArea(serviceSlug, area.slug));
}

// Appends ", Dubai" for areas like "Arabian Ranches", but avoids duplicating
// it for areas whose name already contains "Dubai" (e.g. "Downtown Dubai").
// Pass the localised ", Dubai" suffix (e.g. "، دبي") for non-English pages; areas whose
// localised name already contains the city are left as they are.
export function formatAreaWithCity(area: DubaiArea, suffix = ", Dubai"): string {
  return /Dubai|دبي/.test(area.name) ? area.name : `${area.name}${suffix}`;
}

// Display names with common abbreviations, kept for anywhere the parenthetical form reads better.
export const dubaiAreas = [
  "Downtown Dubai",
  "Dubai Marina",
  "Jumeirah Beach Residence (JBR)",
  "Business Bay",
  "Jumeirah Village Circle (JVC)",
  "Arabian Ranches",
  "Dubai Hills Estate",
  "Al Barsha",
  "Mirdif",
  "Jumeirah Lake Towers (JLT)",
  "The Springs & The Meadows",
  "Emirates Hills",
  "Dubai Silicon Oasis",
  "Palm Jumeirah",
  "Al Barari",
  "Motor City",
  "Damac Hills",
  "International City",
  "Jumeirah",
  "Deira",
  "Bur Dubai",
];

// Short forms (no parenthetical abbreviation) for use in keyword-style link
// anchor text, e.g. "AC Maintenance & Repair in Jumeirah Village Circle".
export const dubaiAreaShortNames = dubaiAreaList.map((area) => area.name);
