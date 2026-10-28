import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["industrial-painting"];

export const industrialPaintingSubServices: SubServicePage[] = [
  {
    parent: "industrial-painting",
    slug: "warehouse-wall-ceiling-painting",
    cardTitle: "Warehouse Wall & Ceiling Painting",
    title: "Warehouse Wall and Ceiling Painting",
    seoTitle: "Warehouse Wall & Ceiling Painting",
    metaDescription:
      "Warehouse wall and ceiling painting in Dubai: large interior surfaces repainted, with access for heights and phased scheduling around operations. Free quote.",
    tagline: "Large interior surfaces repainted",
    quickAnswer:
      "Warehouse wall and ceiling painting repaints the large interior surfaces of warehouses, storage units and similar buildings. We survey the site, plan access for the heights involved, phase the work around operations and clean and clear the area after the work.",
    intro: [
      "A warehouse has acres of wall and a ceiling far out of reach. Dust, forklift marks, stains and fading are normal, and a repaint can make the space brighter and easier to keep clean, but the work has to be planned around stock, racking and operations.",
      "We survey the unit and note surfaces, heights and access, agree which areas can be painted while operations continue and which need to be cleared, treat rust and loose coatings before new paint is applied and build the schedule around operations and any restricted areas. We walk the finished unit with you before we leave. See [[workshop and unit repaint|/services/industrial-painting/workshop-unit-repaint]] for smaller units. The full service is on our [[industrial painting|/services/industrial-painting]] page.",
    ],
    signs: [
      "Dirty, stained or faded warehouse walls and ceilings",
      "Peeling or flaking paint on large surfaces",
      "Forklift and trolley marks along wall bases",
      "A warehouse being refreshed for a new tenant or use",
      "Poor lighting because dark walls and ceilings absorb light",
    ],
    scope: [
      { title: "Site Survey", text: "We survey the unit and note surfaces, heights, access and operating hours." },
      { title: "Access Planning", text: "We plan access equipment for high walls and ceilings before quoting." },
      { title: "Preparation", text: "Rust and loose coatings are treated, and surfaces are cleaned and prepared before new paint is applied." },
      { title: "Walls and Ceilings", text: "Large wall and ceiling surfaces are painted in the coats the surface needs." },
      { title: "Phased Scheduling", text: "The schedule is built around operations and any restricted areas." },
      { title: "Clean-Up and Walkthrough", text: "We clear and clean the area and walk the finished unit with you." },
    ],
    steps: [
      { title: "Send Photos and Size", description: "Send photos and the unit size on WhatsApp, with details of operations." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing before work starts." },
      { title: "Prepare and Paint in Phases", description: "Surfaces are prepared and painted in phases around operations." },
      { title: "Walk Through", description: "We walk the finished unit with you and clear up." },
    ],
    factors: [
      "The floor area, wall area and ceiling height",
      "The access equipment needed for heights",
      "The condition of the surfaces and any rust",
      "Whether operations continue during the work",
      "Site access rules and permits",
    ],
    faqs: [
      {
        question: "Can you paint while the unit keeps operating?",
        answer:
          "Often yes, by phasing the work and keeping to agreed areas. We plan this after the survey.",
      },
      {
        question: "What industrial premises do you paint?",
        answer:
          "We paint warehouses, workshops, storage units and factory buildings, inside and out, within the scope we agree after a site survey.",
      },
      {
        question: "Do you work in free zones and industrial areas?",
        answer:
          "We confirm access rules and permits for your site before the visit.",
      },
      {
        question: "How do you reach high ceilings?",
        answer:
          "We plan access equipment for the heights involved after the survey, and include it in the quotation.",
      },
      {
        question: "How much does warehouse painting cost?",
        answer:
          "It depends on the area, the heights and the condition. We survey the site and quote the scope in writing before work starts.",
      },
    ],
    image: sp[0],
    related: ["commercial-painting", "commercial-maintenance", "waterproofing"],
  },
  {
    parent: "industrial-painting",
    slug: "steel-frame-railing-painting",
    cardTitle: "Steel Frame & Railing Painting",
    title: "Steel Frame and Railing Painting",
    seoTitle: "Steel Frame & Railing Painting",
    metaDescription:
      "Steel frame and railing painting in Dubai: steel structures and railings prepared and repainted, with rust and loose paint treated first. Free quote.",
    tagline: "Steel structures and railings prepared and repainted",
    quickAnswer:
      "Steel frame and railing painting prepares and repaints steel structures, doors and railings in industrial units. We treat rust and loose paint before coating, so the new paint bonds, and plan access for the heights and the operations around the steelwork.",
    intro: [
      "Steel in a warehouse or workshop takes wear: knocks, wheel damage, damp, and in Dubai heat and humidity that encourage corrosion. Paint over rust or loose coating just blisters, so the preparation is the largest part of the job.",
      "We survey the steelwork, note the condition and access, remove loose paint and treat rust before coating, prime and paint with the coats the surface needs. Work is planned around operations and restricted areas, and we walk the finished steelwork with you. See [[railing and metalwork spraying|/services/spray-painting/railing-metalwork-spraying]] for the spray option on railings and gates. The full service is on our [[industrial painting|/services/industrial-painting]] page.",
    ],
    signs: [
      "Rust spots, bubbling or flaking paint on steel frames",
      "Faded or damaged coatings on doors and railings",
      "Steelwork that has not been repainted for years",
      "Stains and corrosion around base plates and fixings",
      "A unit being prepared for handover or a new tenant",
    ],
    scope: [
      { title: "Steelwork Survey", text: "We survey the frames, doors and railings, noting condition, rust and access." },
      { title: "Rust and Loose Paint Treatment", text: "Rust and loose coatings are removed or treated before any new paint is applied." },
      { title: "Priming", text: "Treated steel is primed so the new coat bonds." },
      { title: "Painting", text: "Frames, doors and railings are painted in the coats the surface needs." },
      { title: "Access and Safety", text: "We plan access for the heights and areas involved, and work around operations." },
      { title: "Walkthrough", text: "We walk the finished steelwork with you before we leave." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the steelwork and the approximate sizes on WhatsApp." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing before work starts." },
      { title: "Treat and Paint", description: "Rust is treated, the steel is primed and painted." },
      { title: "Walk Through", description: "We walk the finished steelwork with you and clear up." },
    ],
    factors: [
      "The amount of steelwork and its height",
      "The extent of rust and the condition of the coating",
      "Access equipment needed",
      "Whether operations continue nearby",
      "The colour and coating required",
    ],
    faqs: [
      {
        question: "Do you paint steel frames and railings?",
        answer:
          "Yes. We prepare and repaint steel frames, doors and railings, treating rust and loose paint before coating.",
      },
      {
        question: "Why is rust treatment needed?",
        answer:
          "Paint applied over rust or loose coating does not last. Treating it first lets the new paint bond.",
      },
      {
        question: "Can you work while the unit operates?",
        answer:
          "Often yes, by phasing the work and keeping to agreed areas. We plan this after the survey.",
      },
      {
        question: "Can you paint lines or markings too?",
        answer:
          "Line and area marking is available on request. Tell us what you need.",
      },
      {
        question: "How much does steel frame painting cost?",
        answer:
          "It depends on the amount of steel, the rust and the access. We survey the site and quote the scope in writing.",
      },
    ],
    image: sp[1],
    related: ["spray-painting", "exterior-painting", "aluminium-glass"],
  },
  {
    parent: "industrial-painting",
    slug: "workshop-unit-repaint",
    cardTitle: "Workshop & Unit Repaint",
    title: "Workshop and Unit Repaint",
    seoTitle: "Workshop & Unit Repaint",
    metaDescription:
      "Workshop and industrial unit repaint in Dubai: smaller industrial units refreshed, with surfaces prepared and operations planned around. Free quote.",
    tagline: "Smaller industrial units refreshed",
    quickAnswer:
      "Workshop and unit repaint refreshes smaller industrial units, such as workshops, storage units and light-industrial spaces. We survey the unit, prepare walls, ceilings, doors and steelwork, plan around operations and clean and clear when we finish.",
    intro: [
      "A small unit gets the same wear as a large warehouse in a smaller space: oil and dust on the walls, scuffs from equipment, doors and shutters knocked about. A repaint brightens the space and makes it easier to keep clean, and it can be done quickly if the work is planned.",
      "We survey the unit, agree what can be painted while you keep working and what needs clearing, treat rust and loose coatings, and phase the work around operations. Walls, ceilings, doors and steelwork can be done in one visit schedule. We walk the finished unit with you. See [[warehouse wall and ceiling painting|/services/industrial-painting/warehouse-wall-ceiling-painting]] for larger buildings. The full service is on our [[industrial painting|/services/industrial-painting]] page.",
    ],
    signs: [
      "Oil, dust and scuffs on workshop walls",
      "Marked or damaged doors, shutters and frames",
      "A unit that looks dark or tired",
      "A new lease for a unit that needs a refresh",
      "Several adjoining units to refresh in one go",
    ],
    scope: [
      { title: "Unit Survey", text: "We survey the unit and note surfaces, heights, access and operating hours." },
      { title: "Cleaning and Preparation", text: "Oil, dust and loose coatings are cleaned or treated before painting." },
      { title: "Walls and Ceilings", text: "Walls and ceilings are painted for a bright, even finish." },
      { title: "Doors, Frames and Steelwork", text: "Doors, frames and steelwork are prepared and painted." },
      { title: "Phased Scheduling", text: "Work is planned around operations and restricted areas." },
      { title: "Clean-Up", text: "We clean and clear the area after the work." },
    ],
    steps: [
      { title: "Send Photos and Size", description: "Send photos and the unit size on WhatsApp." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing." },
      { title: "Prepare and Paint", description: "Surfaces are prepared and painted, phased around operations." },
      { title: "Walk Through", description: "We walk the finished unit with you." },
    ],
    factors: [
      "The size of the unit and the ceiling height",
      "The amount of cleaning and rust treatment needed",
      "Whether doors, shutters and steelwork are included",
      "Whether operations continue during the work",
      "Site access rules and permits",
    ],
    faqs: [
      {
        question: "What industrial premises do you paint?",
        answer:
          "We paint warehouses, workshops, storage units and factory buildings, inside and out, within the scope we agree after a site survey.",
      },
      {
        question: "Can you paint a workshop while we are working?",
        answer:
          "Often yes, by phasing the work and keeping to agreed areas. We plan this after the survey.",
      },
      {
        question: "Do you clean oil and dust off the walls first?",
        answer:
          "Yes. Oil, dust and loose coatings are cleaned or treated before painting, because paint will not hold over them.",
      },
      {
        question: "Can you paint doors and shutters?",
        answer:
          "Yes. Doors, frames and steelwork are included in the scope we agree after the survey.",
      },
      {
        question: "How much does a workshop repaint cost?",
        answer:
          "It depends on the size and condition. We survey the site and quote the scope in writing before work starts.",
      },
    ],
    image: sp[2],
    related: ["commercial-painting", "commercial-maintenance", "spray-painting"],
  },
  {
    parent: "industrial-painting",
    slug: "industrial-handover-repaint",
    cardTitle: "Handover Repaint",
    title: "Industrial Handover Repaint",
    seoTitle: "Industrial Unit Handover Repaint",
    metaDescription:
      "Industrial unit handover repaint in Dubai: units repainted before a lease handover, working to your date and lease requirements. Free quote.",
    tagline: "Units repainted before a lease handover",
    quickAnswer:
      "An industrial handover repaint repairs and repaints a warehouse or workshop unit before the lease is handed back or a new tenant takes it. We check the lease requirements with you, work to your date, treat rust and loose paint and leave the unit clean for the inspection.",
    intro: [
      "At the end of an industrial lease the unit often has to be returned in a specific condition. Marks from racking, equipment and partitions, damaged doors and flaking steelwork are common reasons for deductions, and the schedule is tight because the unit has to be empty.",
      "We ask what your lease requires and your handover date, survey the unit and agree the scope, repair and repaint what is needed, treat rust and loose paint and clean up. Whether a repaint is required depends on your lease, so check it first. See [[workshop and unit repaint|/services/industrial-painting/workshop-unit-repaint]] for routine refreshes, and [[pre-handover office repaint|/services/office-painting/pre-handover-office-repaint]] for offices. The full service is on our [[industrial painting|/services/industrial-painting]] page.",
    ],
    signs: [
      "An industrial lease ending",
      "Marks from removed racking, partitions and equipment",
      "Flaking or rusting steelwork and doors",
      "A new tenant taking over the unit",
      "A landlord who has asked for a repaint",
    ],
    scope: [
      { title: "Lease and Date Check", text: "We ask what your lease requires and the handover date, so the scope matches." },
      { title: "Site Survey", text: "We survey the unit and note surfaces, damage and what needs repainting." },
      { title: "Repairs and Preparation", text: "Marks, holes and damaged surfaces are repaired, and rust and loose paint are treated." },
      { title: "Repainting", text: "Walls, ceilings, doors and steelwork that need it are repainted." },
      { title: "Colour Matching", text: "The colour is matched to the original as closely as we can, or you can confirm it with the landlord first." },
      { title: "Clean for Inspection", text: "We clean and clear the unit for the handover inspection." },
    ],
    steps: [
      { title: "Send Photos and Date", description: "Send photos, the unit size and the handover date on WhatsApp." },
      { title: "Survey and Quote", description: "We survey the unit, check the lease requirements with you and quote the scope in writing." },
      { title: "Repair and Repaint", description: "Repairs and painting are completed to your date." },
      { title: "Hand Over", description: "We walk the unit with you and leave it clean." },
    ],
    factors: [
      "The size of the unit and the amount to repaint",
      "The condition and repairs needed",
      "How close the handover date is",
      "Rust treatment and steelwork",
      "Site access rules and permits",
    ],
    faqs: [
      {
        question: "Do I have to repaint when the lease ends?",
        answer:
          "It depends on your lease and the condition of the unit. Check the agreement and the landlord's requirements first.",
      },
      {
        question: "Can you repaint in time for my handover date?",
        answer:
          "Often yes. Give us the date and photos and we will tell you what is realistic.",
      },
      {
        question: "Can you match the landlord's colour?",
        answer:
          "We match the existing colour as closely as we can, or you can confirm the colour with the landlord first.",
      },
      {
        question: "Do you treat rust and damaged surfaces?",
        answer:
          "Yes. We treat rust and loose coatings before painting, and repair marks and damage.",
      },
      {
        question: "How much does an industrial handover repaint cost?",
        answer:
          "It depends on the unit size and condition. We survey the site and quote the scope in writing before work starts.",
      },
    ],
    image: sp[3],
    related: ["office-painting", "commercial-maintenance", "move-out-painting"],
  },
];
