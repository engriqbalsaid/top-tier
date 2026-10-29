import type { Project } from "@/types";
import { images } from "./images";

export const projects: Project[] = [
  {
    slug: "villa-refresh-arabian-ranches",
    title: "Full Villa Maintenance Refresh",
    location: "Arabian Ranches, Dubai",
    category: "Villa Maintenance",
    serviceSlug: "villa-maintenance",
    description:
      "Combined AC servicing, electrical checks and interior touch-up painting for a family villa ahead of the summer season.",
    image: images.projects.villa,
  },
  {
    slug: "apartment-turnover-marina",
    title: "Apartment Turnover Maintenance",
    location: "Dubai Marina",
    category: "Apartment Maintenance",
    serviceSlug: "apartment-maintenance",
    description:
      "AC, plumbing and carpentry repairs completed between tenancies to prepare the unit for a new resident.",
    image: images.projects.apartment,
  },
  {
    slug: "villa-exterior-painting-jvc",
    title: "Villa Interior & Exterior Painting",
    location: "Jumeirah Village Circle",
    category: "Painting",
    serviceSlug: "painting",
    description:
      "Full interior repaint and exterior touch-ups, with surfaces prepared and protected throughout the job.",
    image: images.projects.painting,
  },
  {
    slug: "ac-system-service-downtown",
    title: "Multi-Unit AC Servicing",
    location: "Downtown Dubai",
    category: "AC Works",
    serviceSlug: "ac-maintenance-repair",
    description:
      "Scheduled AC deep cleaning and gas checks across several ducted units in a single residential building.",
    image: images.projects.acDucted,
  },
  {
    slug: "plumbing-repair-jlt",
    title: "Bathroom Leak Investigation & Repair",
    location: "Jumeirah Lake Towers",
    category: "Plumbing",
    serviceSlug: "plumbing",
    description:
      "Located and repaired a hidden pipe leak causing damp patches on the ceiling of the unit below.",
    image: images.projects.plumbing,
  },
  {
    slug: "electrical-upgrade-mirdif",
    title: "Villa Electrical Upgrade",
    location: "Mirdif",
    category: "Electrical",
    serviceSlug: "electrical",
    description:
      "Distribution board inspection, socket replacements and LED lighting upgrades across the ground floor.",
    image: images.projects.electrical,
  },
  {
    slug: "office-fitout-business-bay",
    title: "Small Office Renovation",
    location: "Business Bay",
    category: "Renovation",
    serviceSlug: "renovation-fit-out",
    description:
      "Partition changes, painting and flooring works to refresh a small office ahead of a new lease term.",
    image: images.projects.renovation,
  },
  {
    slug: "roof-waterproofing-al-barsha",
    title: "Villa Roof Waterproofing",
    location: "Al Barsha",
    category: "Waterproofing",
    serviceSlug: "waterproofing",
    description:
      "Treated a leaking flat roof section with a new waterproofing membrane ahead of the rainy season.",
    image: images.projects.waterproofing,
  },
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));
