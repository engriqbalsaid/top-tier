import type { Project } from "@/types";
import { images, workPhotos } from "./images";

export const projects: Project[] = [
  {
    slug: "stone-effect-bathroom-cladding",
    title: "Stone-Effect Bathroom Cladding",
    location: "Dubai",
    category: "Tiling",
    serviceSlug: "tiling",
    description:
      "Large-format stone-effect tiles on the walls and floor of a bathroom, finished with a backlit mirror and a floating vanity.",
    image: workPhotos.stoneBath,
  },
  {
    slug: "marble-bathroom-glass-shower-enclosure",
    title: "Marble-Look Bathroom with Glass Shower Enclosure",
    location: "Dubai",
    category: "Aluminium & Glass",
    serviceSlug: "aluminium-glass",
    description:
      "A frameless glass shower enclosure fitted in a bathroom tiled in gold-veined marble-look slabs.",
    image: workPhotos.glassEnclosureGold,
  },
  {
    slug: "dining-room-marble-feature-wall",
    title: "Dining Room Marble Feature Wall",
    location: "Dubai",
    category: "Renovation",
    serviceSlug: "renovation-fit-out",
    description:
      "A bookmatched marble feature wall with black floating joinery, track lighting and a polished floor in a dining room.",
    image: workPhotos.diningFeatureWall,
  },
  {
    slug: "sea-view-lounge-floor-tiling",
    title: "Large-Format Floor Tiling in a Sea-View Lounge",
    location: "Dubai",
    category: "Tiling",
    serviceSlug: "tiling",
    description:
      "Polished large-format marble-look floor tiles laid through a high-floor lounge with floor-to-ceiling windows.",
    image: workPhotos.seaViewLounge,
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
];

export const projectCategories = Array.from(new Set(projects.map((p) => p.category)));
