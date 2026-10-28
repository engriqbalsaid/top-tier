import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["villa-maintenance"];

export const villaMaintenanceSubServices: SubServicePage[] = [
  {
    parent: "villa-maintenance",
    slug: "villa-ac-electrical-checks",
    cardTitle: "Villa AC & Electrical Checks",
    title: "Villa AC and Electrical Checks",
    seoTitle: "Villa AC & Electrical Checks",
    metaDescription:
      "Villa AC and electrical checks in Dubai: cooling systems and electrical circuits checked across the whole villa in one visit, with faults reported. Free quote.",
    tagline: "Combined AC and electrical checks across the whole villa",
    quickAnswer:
      "A villa AC and electrical check inspects the cooling systems and the electrical installation together in one visit, so one technician can spot faults in both, report them and fix what can be fixed on the day. It suits owners, tenants and landlords who want a clear picture of the villa.",
    intro: [
      "A villa has more to check than an apartment: several AC units, sometimes a mix of split and ducted systems, a distribution board, outdoor sockets and lighting, and often a separate outbuilding. Problems in either system tend to appear in the hottest months, when AC runs hardest and circuits carry the most load.",
      "We assess both systems in a single visit, which saves arranging two contractors, and keep a record of what we found so nothing is repeated unnecessarily. Where a fault needs more work, we explain what it is and quote before going further. See our [[AC maintenance and repair|/services/ac-maintenance-repair]] and [[electrical services|/services/electrical]] for the detail of each. The full service is on our [[villa maintenance|/services/villa-maintenance]] page.",
    ],
    signs: [
      "AC units that cool poorly, leak or make noise in different rooms",
      "Breakers that trip or sockets and lights that fail",
      "A villa that has been empty or is about to be rented out",
      "A high electricity bill with no clear cause",
      "No record of when the AC or electrics were last checked",
    ],
    scope: [
      { title: "AC Unit Checks", text: "Each indoor and outdoor unit is checked for cooling, airflow, drainage and visible faults." },
      { title: "Distribution Board Check", text: "The distribution board and breakers are inspected for signs of overheating, damage or poor labelling." },
      { title: "Sockets, Switches and Lights", text: "A sample of sockets, switches and light fittings is checked, and faults are noted." },
      { title: "Outdoor and Outbuilding Circuits", text: "Outdoor lighting, sockets and any separate outbuilding circuits are included where agreed." },
      { title: "Report and Priorities", text: "We report what we found and which items matter most, so you can decide what to fix now and what can wait." },
      { title: "Repairs on the Day", text: "Small faults can be fixed on the visit with your approval; larger ones are quoted first." },
    ],
    steps: [
      { title: "Tell Us About the Villa", description: "Tell us the number of AC units, the villa size and any known problems on WhatsApp." },
      { title: "Agree the Visit", description: "We agree a time that suits your household and confirm what the check includes." },
      { title: "Check the Systems", description: "We check the AC units and the electrical installation in one visit." },
      { title: "Report and Quote", description: "We report what we found and quote for anything that needs fixing." },
    ],
    factors: [
      "The number and type of AC units",
      "The size of the villa and the number of circuits",
      "Whether there are outbuildings or outdoor circuits",
      "How long since the systems were last checked",
      "Whether repairs are done on the day or quoted separately",
    ],
    faqs: [
      {
        question: "Can you handle multiple issues in one visit?",
        answer:
          "Yes. One technician can assess several issues in a single visit, and small faults can be fixed on the day with your approval.",
      },
      {
        question: "Is the check useful before renting out or moving into a villa?",
        answer:
          "Yes. It shows what works and what does not, so repairs can be done before the move or the new tenancy.",
      },
      {
        question: "Can AC and electrical checks be part of a regular plan?",
        answer:
          "Yes. We can visit on a schedule instead of only when something fails. Tell us how often and we agree a plan.",
      },
      {
        question: "Do you keep a record of what you found?",
        answer:
          "Yes. We keep a record of what has been done so nothing is repeated unnecessarily and recurring faults are easy to spot.",
      },
      {
        question: "How much does a villa AC and electrical check cost?",
        answer:
          "It depends on the number of AC units and the size of the villa. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["ac-maintenance-repair", "electrical", "property-maintenance"],
  },
  {
    parent: "villa-maintenance",
    slug: "villa-exterior-upkeep",
    cardTitle: "Villa Exterior Upkeep",
    title: "Villa Exterior Upkeep",
    seoTitle: "Villa Exterior Upkeep",
    metaDescription:
      "Villa exterior upkeep in Dubai: exterior walls, paintwork, fixtures, gates and waterproofing maintained, with problems flagged early. Free quote.",
    tagline: "Upkeep of exterior surfaces, paintwork and fixtures",
    quickAnswer:
      "Villa exterior upkeep looks after the outside of the property: walls, paintwork, gates, outdoor fixtures and the waterproofing that keeps water out. We inspect, repair what is wearing and flag problems early, which costs less than waiting for damage to spread.",
    intro: [
      "A villa's exterior takes the full force of Dubai's sun, heat, dust and occasional heavy rain. Paint fades and cracks, render develops hairline cracks, outdoor fixtures and gates wear, and small gaps let water in. None of these is urgent on its own, but together they let damp, staining and more serious damage develop.",
      "We inspect the exterior, repair and touch up what we find and tell you about recurring problems so you can decide on a longer-term fix. For major repainting see [[exterior painting|/services/exterior-painting]] and for water ingress see [[waterproofing|/services/waterproofing]]. The full service is on our [[villa maintenance|/services/villa-maintenance]] page.",
    ],
    signs: [
      "Faded, flaking or stained exterior paint",
      "Hairline cracks in render or boundary walls",
      "Damp patches or staining after rain",
      "Loose, rusted or damaged gates, railings and outdoor fixtures",
      "A villa that has not had an exterior check for a long time",
    ],
    scope: [
      { title: "Exterior Inspection", text: "We walk the exterior and note paintwork, cracks, staining, fixtures and signs of water entry." },
      { title: "Paint Touch-Ups", text: "Marks, flaking and weathered areas are repaired and touched up, or repainted where the surface needs it." },
      { title: "Crack and Render Repair", text: "Hairline cracks and small areas of damaged render are repaired before they spread." },
      { title: "Gates, Railings and Fixtures", text: "Loose or worn gates, railings and outdoor fixtures are adjusted, repaired or replaced." },
      { title: "Waterproofing Checks", text: "Roofs, balconies and terraces are checked for signs of water entry, and larger problems are reported." },
      { title: "Report", text: "We tell you what we found and which items need attention first." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the exterior and any problem areas on WhatsApp." },
      { title: "Inspect", description: "We inspect the villa exterior and agree what to repair and what to monitor." },
      { title: "Repair and Touch Up", description: "With your agreement, we repair and touch up the agreed areas." },
      { title: "Report and Plan", description: "We report what we found and suggest what to plan for next." },
    ],
    factors: [
      "The size and height of the villa",
      "The condition of the paintwork and render",
      "How many gates, railings and fixtures need work",
      "Whether waterproofing problems are found",
      "Whether scaffolding or access equipment is needed",
    ],
    faqs: [
      {
        question: "Do you handle garden or pool maintenance?",
        answer:
          "Our focus is the villa itself. Private pool care is covered by our pool maintenance service, and we can tell you what we can and cannot take on for gardens.",
      },
      {
        question: "Can you repaint the whole exterior?",
        answer:
          "Yes, through our exterior painting service. Exterior upkeep is for repairs and touch-ups between larger repaints.",
      },
      {
        question: "Can you fix hairline cracks in the walls?",
        answer:
          "Often. Hairline cracks in render can be repaired. Wider or growing cracks may point to a bigger problem, and we tell you if so.",
      },
      {
        question: "How often should a villa exterior be checked?",
        answer:
          "At least once a year is sensible, and after heavy rain if you notice damp. We can include it in a regular maintenance plan.",
      },
      {
        question: "How much does villa exterior upkeep cost?",
        answer:
          "It depends on the size of the villa and the work needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["exterior-painting", "waterproofing", "swimming-pool-maintenance"],
  },
];
