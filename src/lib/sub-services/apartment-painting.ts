import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["apartment-painting"];

export const apartmentPaintingSubServices: SubServicePage[] = [
  {
    parent: "apartment-painting",
    slug: "full-apartment-repaint",
    cardTitle: "Full Apartment Repaint",
    title: "Full Apartment Repaint",
    seoTitle: "Full Apartment Repaint",
    metaDescription:
      "Full apartment repaint in Dubai: every room painted in one planned job, with building access arranged and furniture and floors protected. Free quote.",
    tagline: "Every room painted in one planned job",
    quickAnswer:
      "A full apartment repaint paints the walls, ceilings, doors and trims of every room in one planned job. We check the building's contractor rules first, protect furniture and floors, work room by room so the apartment stays usable and walk through each room with you at the end.",
    intro: [
      "Repainting a whole apartment is mostly a logistics exercise. There are the preparation steps for every room, the order in which rooms are done so that beds and living areas stay usable, the drying time between coats and, in a tower, the building's contractor registration, working hours and lift booking.",
      "We ask about the building's rules before we quote, plan the sequence with you, protect furniture and floors and prepare each wall before painting: filling, sanding and priming. Doors, frames and skirting can be included. For single rooms see [[single room and feature walls|/services/apartment-painting/single-room-feature-walls]], and for a repaint before a tenant arrives see [[pre-tenancy repaint|/services/apartment-painting/pre-tenancy-apartment-repaint]]. The full service is on our [[apartment painting|/services/apartment-painting]] page.",
    ],
    signs: [
      "Walls across the apartment that are scuffed, marked or faded",
      "A move into a new apartment that you want freshly painted",
      "A colour change throughout the flat",
      "Several years since the last repaint",
      "A repaint required after water damage or renovation",
    ],
    scope: [
      { title: "Building Rules Check", text: "We confirm the building's contractor rules, hours and permits before we come." },
      { title: "Walls and Ceilings", text: "Walls and ceilings in every room are prepared, primed and painted." },
      { title: "Doors, Frames and Skirting", text: "Doors, frames and skirting can be included, with clean, sharp edges." },
      { title: "Preparation", text: "Walls are filled, sanded and primed before painting." },
      { title: "Room-by-Room Sequencing", text: "Rooms are done in an agreed order so beds and living areas stay usable." },
      { title: "Protection and Walkthrough", text: "Furniture and floors are covered, and we walk each room with you before we leave." },
    ],
    steps: [
      { title: "Send Photos and Room Count", description: "Send photos and the number of rooms on WhatsApp, with the building name." },
      { title: "Plan and Quote", description: "We check building rules, agree the sequence and colours and confirm the price." },
      { title: "Prepare and Paint", description: "Each room is protected, prepared and painted in turn." },
      { title: "Walk Through", description: "We check each room with you and clean up." },
    ],
    factors: [
      "The number and size of rooms",
      "The condition of the walls and ceilings",
      "Whether doors, frames and skirting are included",
      "The paint and finish chosen",
      "Building access requirements and working hours",
    ],
    faqs: [
      {
        question: "How long does it take to paint an apartment?",
        answer:
          "It depends on the size and the amount of preparation. We give an expected duration in the quotation once we know the number of rooms and the wall condition.",
      },
      {
        question: "Do you need a permit to paint in an apartment building?",
        answer:
          "Many towers ask contractors to register and work within set hours. We confirm the building's rules before we come.",
      },
      {
        question: "Can you paint while I live in the apartment?",
        answer:
          "Yes. We paint room by room and protect furniture and floors so you can keep using the rest of the flat.",
      },
      {
        question: "Do you supply the paint?",
        answer:
          "We can supply suitable paint as part of the quotation, or work with paint you have already chosen.",
      },
      {
        question: "How much does a full apartment repaint cost?",
        answer:
          "It depends on the size, the condition and the paint. We provide a clear quotation, so you know the price before work starts.",
      },
    ],
    image: sp[0],
    related: ["painting", "wall-painting", "move-out-painting"],
  },
  {
    parent: "apartment-painting",
    slug: "single-room-feature-walls",
    cardTitle: "Single Room & Feature Walls",
    title: "Single Room and Feature Walls",
    seoTitle: "Single Room & Feature Wall Painting",
    metaDescription:
      "Single room and feature wall painting for apartments in Dubai: one room or one wall refreshed without a full repaint. Free quote.",
    tagline: "One room or one wall refreshed without a full repaint",
    quickAnswer:
      "Single room and feature wall painting refreshes just the room or wall that needs it. We repaint a single bedroom or living room, or add a feature wall, with the same preparation as a full job, and stay within the building's contractor rules.",
    intro: [
      "Not every apartment needs a full repaint. A scuffed living room, a nursery colour change or a feature wall can be done in a day or two without disturbing the rest of the flat, and costs far less than repainting everything.",
      "We prepare the walls, mask the edges and paint, with furniture and floors covered. Because it is an apartment, we check the building's rules on contractors and working hours first. If you later want other rooms done, the colour can be matched. See [[feature wall painting|/services/wall-painting/feature-wall-painting]] and [[room wall painting|/services/wall-painting/room-wall-painting]] for the painting detail. The full service is on our [[apartment painting|/services/apartment-painting]] page.",
    ],
    signs: [
      "One room looks tired while the rest of the flat is fine",
      "A bedroom or nursery that needs a colour change",
      "A living room wall behind the sofa or TV that could be a focal point",
      "Marks on one wall from furniture or fittings",
      "A wish for a change without the disruption of a full repaint",
    ],
    scope: [
      { title: "Room or Wall Assessment", text: "We look at the room in daylight and agree whether a feature wall, a full room or just one wall is best." },
      { title: "Preparation", text: "Walls are filled, sanded and primed before painting." },
      { title: "Colour Choice and Matching", text: "We help choose a colour or match the rest of the flat." },
      { title: "Clean Edges", text: "Ceilings, frames and corners are masked for sharp lines." },
      { title: "Painting", text: "The room or wall is painted in the number of coats needed for even coverage." },
      { title: "Building Access", text: "We check building rules and arrange access before we come." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the room or wall and the building name on WhatsApp." },
      { title: "Quote", description: "We agree the scope, colour and price, and confirm building access." },
      { title: "Prepare and Paint", description: "The room is protected, prepared and painted." },
      { title: "Check", description: "We walk the room with you and clean up." },
    ],
    factors: [
      "The size of the room or wall",
      "The condition of the walls",
      "The colour chosen",
      "Whether the ceiling or trims are included",
      "Building access requirements",
    ],
    faqs: [
      {
        question: "Can you repaint only the rooms that need it?",
        answer:
          "Yes. We can repaint a single room, a feature wall or the whole apartment.",
      },
      {
        question: "Will a new coat match the rest of the apartment?",
        answer:
          "We match the existing colour as closely as we can. If the surrounding paint is very old, a slight difference may show, and we tell you.",
      },
      {
        question: "Can I live in the apartment during the work?",
        answer:
          "Yes. We protect furniture and floors and paint room by room so you can use the rest of the flat.",
      },
      {
        question: "Do you need a permit for a single room?",
        answer:
          "Building rules apply to any contractor work, however small. We confirm the building's requirements before we come.",
      },
      {
        question: "How much does single room painting cost?",
        answer:
          "It depends on the room size and the condition of the walls. We confirm the price before work starts.",
      },
    ],
    image: sp[1],
    related: ["wall-painting", "painting", "studio-painting"],
  },
  {
    parent: "apartment-painting",
    slug: "ceiling-stain-repainting",
    cardTitle: "Ceiling & Stain Repainting",
    title: "Ceiling and Stain Repainting",
    seoTitle: "Ceiling & Stain Repainting",
    metaDescription:
      "Ceiling and stain repainting for apartments in Dubai: ceilings repainted after leaks have been repaired, with stains sealed. Free quote.",
    tagline: "Ceilings repainted after leaks have been repaired",
    quickAnswer:
      "Ceiling and stain repainting repaints apartment ceilings marked by leaks once the leak is repaired and the ceiling is dry. We scrape loose paint, seal the stain so it does not show through, repair cracks and repaint so the ceiling looks even again.",
    intro: [
      "Apartment ceilings are often stained by leaks from the unit above, from a shared pipe or from the floor above's bathroom. Even once the leak is repaired, the brown ring stays and bleeds through ordinary paint. Painting before the ceiling is dry or the cause is fixed only buys a few weeks.",
      "We check that the source has been dealt with, usually by building management or a plumber, and that the ceiling is dry. We then prepare, seal the stain and repaint. If you do not yet know the cause, see [[leak detection|/services/leak-detection]], and the painting detail is on [[ceiling and touch-up painting|/services/painting/ceiling-touch-up-painting]]. The full service is on our [[apartment painting|/services/apartment-painting]] page.",
    ],
    signs: [
      "Brown or yellow stains and rings on a ceiling",
      "Peeling, bubbling or flaking ceiling paint",
      "A ceiling repaired after a leak from the unit above",
      "Marks that reappear through new paint",
      "Cracks or damaged plaster after water damage",
    ],
    scope: [
      { title: "Cause and Dryness Check", text: "We check that the leak has been repaired and the ceiling is dry before painting." },
      { title: "Scraping and Repair", text: "Loose and bubbled paint is scraped, and cracks and damaged plaster are repaired." },
      { title: "Stain Sealing", text: "Stained areas are sealed so they do not bleed through the new paint." },
      { title: "Repainting", text: "The ceiling is repainted for an even finish, cutting in cleanly at the walls." },
      { title: "Protection", text: "Furniture and floors are covered, and we clean up afterwards." },
      { title: "Building Coordination", text: "We confirm building rules and access before we come." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the stains and tell us what repair has been done on WhatsApp." },
      { title: "Check and Quote", description: "We check the cause and condition and confirm the price." },
      { title: "Prepare and Seal", description: "The ceiling is scraped, repaired and sealed." },
      { title: "Repaint and Check", description: "The ceiling is repainted and we check it with you." },
    ],
    factors: [
      "The size of the ceiling and number of ceilings",
      "How badly it is stained or damaged",
      "Whether the leak has been repaired and the ceiling dry",
      "Plaster repairs needed",
      "Building access rules",
    ],
    faqs: [
      {
        question: "Can you paint over a water stain on the ceiling?",
        answer:
          "Yes, once the leak has been fixed and the ceiling is dry. We seal the stain and repaint so it does not show through.",
      },
      {
        question: "What if the leak comes from the apartment above?",
        answer:
          "The source has to be repaired first, which may involve the neighbour or building management. We can repaint once it is fixed and the ceiling is dry.",
      },
      {
        question: "Will the stain come back?",
        answer:
          "If the leak is fully repaired and the stain is sealed, it should not. A returning stain points to an unresolved leak or damp, and we tell you if we suspect this.",
      },
      {
        question: "Can you repaint just the stained part?",
        answer:
          "A patch often shows. We usually advise repainting the whole ceiling for an even finish.",
      },
      {
        question: "How much does ceiling and stain repainting cost?",
        answer:
          "It depends on the size and condition. We confirm the price before work starts.",
      },
    ],
    image: sp[2],
    related: ["leak-detection", "painting", "plumbing"],
  },
  {
    parent: "apartment-painting",
    slug: "pre-tenancy-apartment-repaint",
    cardTitle: "Pre-Tenancy Apartment Repaint",
    title: "Pre-Tenancy Apartment Repaint",
    seoTitle: "Pre-Tenancy Apartment Repaint",
    metaDescription:
      "Pre-tenancy apartment repaint in Dubai: flats repainted and marks repaired ready for a new tenant, scheduled around your dates. Free quote.",
    tagline: "A flat repainted ready for a new tenant",
    quickAnswer:
      "A pre-tenancy repaint prepares an apartment for a new tenant by repairing marks and repainting walls, ceilings and trims. We work to your key dates, handle building access and leave the flat clean and ready for viewings or handover.",
    intro: [
      "A freshly painted flat lets faster and presents better. Landlords and agents usually have a short window between tenants, and the painting has to fit around key handover, cleaning and viewings.",
      "We repair marks and damage, repaint the rooms that need it, or the whole flat, and schedule around your dates. For landlords and agents who do this regularly we can plan repeat jobs. See [[between-tenancy repaint|/services/move-out-painting/between-tenancy-repaint]] for the landlord side, and [[deep cleaning|/services/deep-cleaning]] for after the painting. The full service is on our [[apartment painting|/services/apartment-painting]] page.",
    ],
    signs: [
      "An apartment between tenants",
      "Walls marked or scuffed by the previous tenant",
      "Viewings coming up and the flat looks tired",
      "A flat that needs to be re-let quickly",
      "An agent or landlord with several units to turn around",
    ],
    scope: [
      { title: "Condition Check", text: "We walk the flat, note marks, damage and what needs repainting, and agree the scope." },
      { title: "Repairs", text: "Marks, holes and cracks are repaired before painting." },
      { title: "Walls, Ceilings and Trims", text: "Walls and ceilings are repainted, and doors, frames and skirting where needed." },
      { title: "Colour Matching", text: "Colours are matched to the existing scheme, or neutral colours are used for letting." },
      { title: "Scheduling to Your Dates", text: "Work is scheduled around your key, cleaning and viewing dates." },
      { title: "Clean Handover", text: "The flat is left clean and ready for the next steps." },
    ],
    steps: [
      { title: "Send Photos and Dates", description: "Send photos of the flat and the key dates on WhatsApp." },
      { title: "Agree Scope and Price", description: "We walk through the scope, check building access and confirm the price." },
      { title: "Repair and Repaint", description: "Repairs and painting are done within your window." },
      { title: "Hand Over", description: "We check the flat with you and leave it clean." },
    ],
    factors: [
      "The size of the flat and the rooms to be painted",
      "The condition of the walls",
      "The time available between tenants",
      "Colour choice and matching",
      "Building access requirements",
    ],
    faqs: [
      {
        question: "Can you repaint an apartment between tenants quickly?",
        answer:
          "Often yes. Give us the dates and photos and we tell you what is realistic.",
      },
      {
        question: "Can landlords and agents use you regularly?",
        answer:
          "Yes. We repaint properties between tenancies for landlords and agents.",
      },
      {
        question: "Can you use neutral colours for letting?",
        answer:
          "Yes. We can use neutral colours or match what is there. Tell us your preference.",
      },
      {
        question: "Can you coordinate with building management?",
        answer:
          "Yes. We confirm the building's contractor rules and arrange access before we come.",
      },
      {
        question: "How much does a pre-tenancy repaint cost?",
        answer:
          "It depends on the size of the flat and the condition of the walls. We confirm the price before work starts.",
      },
    ],
    image: sp[3],
    related: ["move-out-painting", "deep-cleaning", "move-in-move-out-maintenance"],
  },
];
