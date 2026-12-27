import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["industrial-painting"];

export const industrialPaintingSubServices: SubServicePage[] = [
  {
    parent: "industrial-painting",
    slug: "warehouse-wall-ceiling-painting",
    cardTitle: "Warehouse Painting",
    title: "Warehouse Painting Services",
    seoTitle: "Warehouse Painting Services",
    metaDescription:
      "Warehouse painting in Dubai: walls, ceilings and steelwork repainted, high bays reached safely and work phased around operations. Survey and written quote.",
    tagline: "Large interior surfaces repainted",
    quickAnswer:
      "Warehouse painting services repaint the large interior walls and ceilings of warehouses, storage units and similar buildings. We survey the site, plan access for the heights involved, phase the work around operations and clean and clear the area after the work.",
    intro: [
      "A warehouse has acres of wall and a ceiling far out of reach. Dust, forklift marks, stains and fading are normal, and a repaint can make the space brighter and easier to keep clean, but we have to plan the work around stock, racking and operations.",
      "We survey the unit and note surfaces, heights and access, and agree which areas we can paint while operations continue and which you need to clear. We treat rust and loose coatings before applying new paint, and build the schedule around operations and any restricted areas. We walk the finished unit with you before we leave. See [[workshop and unit repaint|/services/industrial-painting/workshop-unit-repaint]] for smaller units. The full service is on our [[industrial painting services in Dubai|/services/industrial-painting]] page.",
      "We cover warehouses and storage units across Dubai, including Al Quoz, Ras Al Khor, Al Qusais, Jebel Ali and Dubai Investments Park. Steel columns, frames and shutters can be painted in the same job; see [[steel frame and railing painting|/services/industrial-painting/steel-frame-railing-painting]]. Floors need a different system, covered on our [[epoxy flooring|/services/epoxy-flooring]] page, and the outside of the building on [[commercial exterior painting|/services/commercial-painting/frontage-exterior-walls-painting]].",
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
      { title: "Preparation", text: "We treat rust and loose coatings, and clean and prepare the surfaces before applying new paint." },
      { title: "Walls and Ceilings", text: "Large wall and ceiling surfaces are painted in the coats the surface needs." },
      { title: "Phased Scheduling", text: "We build the schedule around operations and any restricted areas." },
      { title: "Clean-Up and Walkthrough", text: "We clear and clean the area and walk the finished unit with you." },
    ],
    steps: [
      { title: "Send Photos and Size", description: "Send photos and the unit size on WhatsApp, with details of operations." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing before work starts." },
      { title: "Prepare and Paint in Phases", description: "We prepare and paint the surfaces in phases around operations." },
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
      {
        question: "Do you paint warehouse floors as well?",
        answer:
          "Floors need a different system from walls and ceilings. We can quote [[epoxy flooring|/services/epoxy-flooring]] for warehouse and workshop floors during the same survey.",
      },
      {
        question: "How long does it take to paint a warehouse?",
        answer:
          "It depends on the floor area, the ceiling height and how much of the space can be cleared at once. After the survey we give you a written schedule, phased around operations, before work starts.",
      },
      {
        question: "Which paint do you use on warehouse walls and ceilings?",
        answer:
          "We choose the system for each surface: emulsion on plastered and block walls, and primers and enamels on metal, with rust treated first. The products are named in the quotation.",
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
      "We survey the steelwork, note its condition and access, remove loose paint and treat rust before coating, then prime and paint with the coats the surface needs. We plan the work around operations and restricted areas, and walk the finished steelwork with you. See [[railing and metalwork spraying|/services/spray-painting/railing-metalwork-spraying]] for the spray option on railings and gates. The full service is on our [[industrial painting services in Dubai|/services/industrial-painting]] page.",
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
      { title: "Rust and Loose Paint Treatment", text: "We remove or treat rust and loose coatings before applying any new paint." },
      { title: "Priming", text: "We prime the treated steel so the new coat bonds." },
      { title: "Painting", text: "Frames, doors and railings are painted in the coats the surface needs." },
      { title: "Access and Safety", text: "We plan access for the heights and areas involved, and work around operations." },
      { title: "Walkthrough", text: "We walk the finished steelwork with you before we leave." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the steelwork and the approximate sizes on WhatsApp." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing before work starts." },
      { title: "Treat and Paint", description: "We treat the rust, then prime and paint the steel." },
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
          "Often yes, by painting steelwork and railings in sections and closing off only the area being worked on. We plan the sections after the survey.",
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
      "A small unit gets the same wear as a large warehouse in a smaller space: oil and dust on the walls, scuffs from equipment, and knocked doors and shutters. A repaint brightens the space and makes it easier to keep clean, and with good planning we can do it quickly.",
      "We survey the unit, agree what we can paint while you keep working and what you need to clear, treat rust and loose coatings, and phase the work around operations. We can do walls, ceilings, doors and steelwork in one schedule, and we walk the finished unit with you. See [[warehouse wall and ceiling painting|/services/industrial-painting/warehouse-wall-ceiling-painting]] for larger buildings. The full service is on our [[industrial painting services in Dubai|/services/industrial-painting]] page.",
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
      { title: "Cleaning and Preparation", text: "We clean or treat the oil, dust and loose coatings before painting." },
      { title: "Walls and Ceilings", text: "Walls and ceilings are painted for a bright, even finish." },
      { title: "Doors, Frames and Steelwork", text: "We prepare and paint the doors, frames and steelwork." },
      { title: "Phased Scheduling", text: "We plan the work around operations and restricted areas." },
      { title: "Clean-Up", text: "We clean and clear the area after the work." },
    ],
    steps: [
      { title: "Send Photos and Size", description: "Send photos and the unit size on WhatsApp." },
      { title: "Survey and Quote", description: "We survey the site and quote the scope in writing." },
      { title: "Prepare and Paint", description: "We prepare and paint the surfaces in phases around operations." },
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
          "Workshops, small industrial units and storage units, inside and out, within the scope we agree after a site survey.",
      },
      {
        question: "Can you paint a workshop while we are working?",
        answer:
          "Usually, by splitting the workshop into zones and painting one at a time around your working hours. The phases are planned after the survey.",
      },
      {
        question: "Do you clean oil and dust off the walls first?",
        answer:
          "Yes. We clean or treat the oil, dust and loose coatings before painting, because paint will not hold over them.",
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
      "An industrial handover repaint repairs and repaints a warehouse or workshop unit before you hand back the lease or a new tenant moves in. We check the lease requirements with you, work to your date, treat rust and loose paint and leave the unit clean for the inspection.",
    intro: [
      "At the end of an industrial lease the unit often has to be returned in a specific condition. Marks from racking, equipment and partitions, damaged doors and flaking steelwork are common reasons for deductions, and the schedule is tight because the unit has to be empty.",
      "We ask what your lease requires and your handover date, survey the unit and agree the scope, repair and repaint what is needed, treat rust and loose paint and clean up. Your lease decides whether you need a repaint, so check it first. See [[workshop and unit repaint|/services/industrial-painting/workshop-unit-repaint]] for routine refreshes, and [[pre-handover office repaint|/services/office-painting/pre-handover-office-repaint]] for offices. The full service is on our [[industrial painting services in Dubai|/services/industrial-painting]] page.",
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
      { title: "Repairs and Preparation", text: "We repair marks, holes and damaged surfaces, and treat rust and loose paint." },
      { title: "Repainting", text: "We repaint the walls, ceilings, doors and steelwork that need it." },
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
          "Often yes. Send the handover date, the size of the unit and photos, and after the survey we tell you what can be done in time.",
      },
      {
        question: "Can you match the landlord's colour?",
        answer:
          "Yes. Walls, doors and steelwork are repainted in the landlord's colour or, if none is specified, matched to the existing colour as closely as possible.",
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
