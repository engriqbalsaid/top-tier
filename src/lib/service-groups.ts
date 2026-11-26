import { tx } from "@/i18n/translate";

// How services are grouped in the Services menu. A service that isn't listed
// here (e.g. one added later) is shown in the last group, so nothing goes missing.
export const serviceGroups = [
  {
    title: tx("AC & Cooling"),
    slugs: ["ac-maintenance-repair", "ac-duct-cleaning", "ac-cleaning", "ac-installation", "thermostat-installation"],
  },
  {
    title: tx("Plumbing & Water"),
    slugs: [
      "plumbing",
      "water-heater",
      "water-tank-cleaning",
      "leak-detection",
      "drain-cleaning",
      "waterproofing",
      "swimming-pool-maintenance",
    ],
  },
  {
    title: tx("Electrical & Security"),
    slugs: ["electrical", "cctv-installation", "locksmith", "appliance-repair"],
  },
  {
    title: tx("Property Care"),
    slugs: [
      "villa-maintenance",
      "apartment-maintenance",
      "commercial-maintenance",
      "property-maintenance",
      "move-in-move-out-maintenance",
      "holiday-home-maintenance",
      "emergency-maintenance",
    ],
  },
  {
    title: tx("Home Painting"),
    slugs: [
      "painting",
      "apartment-painting",
      "villa-painting",
      "wall-painting",
      "move-out-painting",
      "furniture-painting",
      "studio-painting",
      "exterior-painting",
      "door-painting",
    ],
  },
  {
    title: tx("Commercial & Specialist Painting"),
    slugs: ["office-painting", "commercial-painting", "industrial-painting", "spray-painting", "epoxy-flooring"],
  },
  {
    title: tx("Building & Finishing"),
    slugs: [
      "carpentry",
      "tiling",
      "gypsum-false-ceiling",
      "ceiling-access-panels",
      "renovation-fit-out",
      "aluminium-glass",
      "curtains-blinds",
      "furniture-assembly",
      "handyman",
    ],
  },
  {
    title: tx("Cleaning & Pest Control"),
    slugs: ["deep-cleaning", "sofa-carpet-cleaning", "pest-control"],
  },
];

// Groups with their services, in menu order; unlisted services join the last group.
export function groupServices<T extends { slug: string }>(all: T[]) {
  const listed = new Set(serviceGroups.flatMap((group) => group.slugs));
  return serviceGroups.map((group, index) => ({
    title: group.title,
    items: [
      ...group.slugs.map((slug) => all.find((service) => service.slug === slug)).filter((s): s is T => Boolean(s)),
      ...(index === serviceGroups.length - 1 ? all.filter((service) => !listed.has(service.slug)) : []),
    ],
  }));
}
