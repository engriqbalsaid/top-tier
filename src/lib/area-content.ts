import type { Service } from "@/types";
import type { DubaiArea } from "./dubai-areas";

// Generates area-specific intro paragraphs for /services/[slug]/[area] pages so
// the area name appears naturally throughout the body copy, not just in headings.
export function getAreaIntroParagraphs(service: Service, area: DubaiArea): string[] {
  const label = area.alias ? `${area.name} (${area.alias})` : area.name;
  return [
    `${label} is one of Dubai's well-established communities, known for its ${area.character}. Properties in ${area.name} need dependable ${service.shortTitle} just like anywhere else in the city, and our technicians are familiar with the building access rules and layouts common across ${area.name}.`,
    `"${service.problems[0]}" is one of the most common calls we get from properties in ${area.name}, and it's exactly the kind of issue our ${service.shortTitle} service is built to catch early — before it turns into a bigger repair.`,
    `If you're based in ${label} and need ${service.shortTitle}, get in touch for a free quote. We can usually schedule a visit within the same week for homes and businesses across ${area.name}.`,
  ];
}
