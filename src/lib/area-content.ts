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

export interface AreaGuide {
  title: string;
  paragraphs: string[];
  faqs: { question: string; answer: string }[];
}

// Hand-written, area-specific content for service+area pages that need to be
// more than the shared template. Add an entry only with facts that are true.
const areaGuides: Record<string, AreaGuide> = {
  "painting:dubai-marina": {
    title: "Painting a Dubai Marina Apartment: What to Know",
    paragraphs: [
      "Most Marina towers ask owners and tenants to notify building management before painting or maintenance work starts, and set permitted working hours and lift-booking rules. Requirements differ from tower to tower, so it is worth checking yours before you book — we plan the job around whatever your building requires.",
      "Sea air, humidity and strong sun are hard on paint in waterfront towers. Good preparation matters more than the paint itself: filling cracks, sanding and priming before the first coat is what stops paint bubbling or peeling, and moisture-resistant finishes suit bathrooms and humid rooms.",
      "Many Marina painting jobs are timed around a tenancy change, either repainting before handover or before new tenants arrive. Tell us your dates and we will schedule around them, with floors and furniture covered and the apartment left clean.",
      "Façades and common areas are managed by the tower's management, so apartment painting work focuses on interior walls, ceilings, doors and skirting.",
    ],
    faqs: [
      {
        question: "Do I need building approval to paint my Dubai Marina apartment?",
        answer:
          "Most towers ask you to notify building management before work starts and to follow set working hours, and some require contractor details or a permit. The rules differ by building, so check with yours — we will plan the job around what your tower requires.",
      },
      {
        question: "Can you repaint my Marina apartment before I move out?",
        answer:
          "Yes. Move-out painting for tenants and landlords is a common job in the Marina. Tell us your handover date and we will schedule the work to finish before it.",
      },
      {
        question: "Which paint suits Dubai Marina's sea air and humidity?",
        answer:
          "Durable, washable finishes work well for living areas, and moisture-resistant paint suits bathrooms and other humid rooms. We advise on the right finish for each room during the quotation visit.",
      },
    ],
  },
};

export function getAreaGuide(serviceSlug: string, areaSlug: string): AreaGuide | null {
  return areaGuides[`${serviceSlug}:${areaSlug}`] ?? null;
}
