import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["holiday-home-maintenance"];

export const holidayHomeSubServices: SubServicePage[] = [
  {
    parent: "holiday-home-maintenance",
    slug: "between-guest-repairs",
    cardTitle: "Between-Guest Repairs",
    title: "Between-Guest Repairs",
    seoTitle: "Between-Guest Repairs",
    metaDescription:
      "Between-guest repairs for holiday homes in Dubai: quick repairs and touch-ups between bookings, grouped into one visit with photo updates. Free quote.",
    tagline: "Quick repairs and touch-ups between bookings",
    quickAnswer:
      "Between-guest repairs fix faults and touch up wear in a holiday home during the gap between bookings. We group small jobs into one visit to limit disruption, send owners and managers photos before and after, and flag recurring faults so you can plan a longer-term fix.",
    intro: [
      "In a short-term rental, a turnaround window can be a few hours. A dripping tap, a sticking door, a faulty socket or a scuffed wall that a guest notices turns into a complaint and a review, so fixing things quickly between bookings matters.",
      "We coordinate access with the owner, manager or building management, group the small jobs into one visit and send photos before and after, so owners can approve with confidence. We flag faults that keep returning so you can decide on a longer-term fix. See our [[handyman|/services/handyman]] and [[painting|/services/painting]] services for the types of repair involved. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A guest has reported a fault",
      "Wear and marks after a long or busy stay",
      "A tight turnaround before the next check-in",
      "Small faults that keep returning between bookings",
      "A unit managed from abroad that needs someone on the ground",
    ],
    scope: [
      { title: "Fast Fault Fixes", text: "We quickly repair taps, doors, sockets, fittings and other small faults." },
      { title: "Paint Touch-Ups", text: "We touch up marks and scuffs on walls and doors so the unit looks fresh." },
      { title: "Grouped Visits", text: "We group small jobs into one visit to limit disruption between guests." },
      { title: "Access Coordination", text: "We coordinate access with owners, managers or building management." },
      { title: "Photo Updates", text: "We send the photos before and after the work, so owners can approve with confidence." },
      { title: "Recurring Fault Flags", text: "Faults that keep coming back are flagged for a longer-term fix." },
    ],
    steps: [
      { title: "Tell Us the Fault and the Dates", description: "Send photos of the fault and the check-out and check-in dates on WhatsApp." },
      { title: "Plan the Visit", description: "We agree a time in the gap between bookings and confirm the price." },
      { title: "Repair and Touch Up", description: "We fix the faults and touch up marks, then clean up." },
      { title: "Report", description: "We send photos and tell you about anything that needs attention." },
    ],
    factors: [
      "The number and type of faults",
      "How tight the gap between bookings is",
      "Whether parts are needed",
      "Access arrangements with managers and building management",
      "How often the unit turns over",
    ],
    faqs: [
      {
        question: "Can you do repairs between guest bookings?",
        answer:
          "Yes. We group small jobs into one visit to limit disruption between guests, and send photos before and after.",
      },
      {
        question: "Can you coordinate with my property manager?",
        answer:
          "Yes. We coordinate access with owners, property managers and building management.",
      },
      {
        question: "I live outside the UAE. Can you manage repairs on my behalf?",
        answer:
          "Yes. We coordinate access, quote before work, carry it out and send photo updates, so you can approve with confidence.",
      },
      {
        question: "Can you respond quickly if a guest reports a problem?",
        answer:
          "Tell us the urgency when you contact us and we confirm what we can arrange. For emergencies such as leaks or electrical faults, call us.",
      },
      {
        question: "How much do between-guest repairs cost?",
        answer:
          "It depends on the faults and the parts. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["handyman", "painting", "emergency-maintenance"],
  },
  {
    parent: "holiday-home-maintenance",
    slug: "ac-care-for-rentals",
    cardTitle: "AC Care for Rentals",
    title: "AC Care for Rentals",
    seoTitle: "AC Care for Holiday Rentals",
    metaDescription:
      "AC care for holiday rentals in Dubai: AC servicing and cleaning between seasons for holiday homes in JBR, the Marina and elsewhere. Free quote.",
    tagline: "AC units serviced and cleaned to stay reliable",
    quickAnswer:
      "AC care for rentals covers servicing and cleaning the AC units in a holiday home, ideally between seasons, so they cool reliably when guests are in. Rental AC runs hard and sits idle in between, so regular servicing and checks prevent the failures that lead to complaints.",
    intro: [
      "Rental AC has an unusual life. It runs hard when guests are in, often set low and left on, and sits idle between bookings. That combination encourages blocked drains, dirty filters, smells and sudden breakdowns, usually just when a guest has arrived in summer.",
      "We service and clean the units between seasons, check cooling, drainage and airflow and report what we found, coordinating access with owners, managers and building management. Photos go to owners abroad. See [[AC cleaning|/services/ac-cleaning]] and [[AC maintenance and repair|/services/ac-maintenance-repair]]. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A guest complaint about weak cooling, noise or leaks",
      "Smells from the AC when it starts",
      "A unit that has been empty for weeks or months",
      "AC that missed its service before the summer",
      "Frequent breakdowns in busy periods",
    ],
    scope: [
      { title: "Servicing and Cleaning", text: "We clean the filters, coils and indoor units, and test the units for cooling and airflow." },
      { title: "Drain Checks", text: "We check and clear the drain lines and pans to avoid leaks and smells." },
      { title: "Seasonal Service", text: "We plan servicing between seasons, so the units are ready when guests are in." },
      { title: "Fault Reporting", text: "We tell you about weak cooling, leaks or other faults and quote for repair." },
      { title: "Building Access", text: "We coordinate access with owners, managers and building management, including JBR and Marina buildings." },
      { title: "Photo Updates", text: "Owners abroad receive photos before and after." },
    ],
    steps: [
      { title: "Tell Us About the Unit", description: "Tell us the building, number of AC units and the booking calendar on WhatsApp." },
      { title: "Plan the Visit", description: "We agree a visit between bookings or seasons and coordinate access." },
      { title: "Service the AC", description: "We clean and check the AC units." },
      { title: "Report", description: "We report what we found, with photos, and quote for any repairs." },
    ],
    factors: [
      "The number and type of AC units",
      "How long since the last service",
      "Building access arrangements",
      "Whether repairs are needed",
      "Whether servicing is regular or one-off",
    ],
    faqs: [
      {
        question: "Do you service AC in holiday homes in JBR and the Marina?",
        answer:
          "Yes. We service AC in holiday homes across Dubai, including JBR and Marina buildings, and coordinate access with building management.",
      },
      {
        question: "When is the best time to service rental AC?",
        answer:
          "Before the hot months and between seasons, when the unit is empty. We agree a time based on your bookings.",
      },
      {
        question: "Can you service the AC between two bookings?",
        answer:
          "Often yes, if the gap is long enough. Tell us the dates and we confirm what is realistic.",
      },
      {
        question: "Can AC care be part of a contract?",
        answer:
          "Yes. Regular AC servicing can be included in a maintenance contract.",
      },
      {
        question: "How much does AC care for a rental cost?",
        answer:
          "It depends on how many AC units the rental has and how often they are serviced between guests. The price is confirmed before any work starts.",
      },
    ],
    image: sp[1],
    related: ["ac-cleaning", "ac-maintenance-repair", "apartment-maintenance"],
  },
  {
    parent: "holiday-home-maintenance",
    slug: "owner-inspections",
    cardTitle: "Owner Inspections",
    title: "Owner Inspections",
    seoTitle: "Owner Inspections for Holiday Homes",
    metaDescription:
      "Owner inspections for holiday homes in Dubai: regular inspections of empty or rented units with photo updates for owners abroad. Free quote.",
    tagline: "Inspections with photo updates for owners abroad",
    quickAnswer:
      "Owner inspections check a holiday home or empty unit on a regular schedule and send the owner photos and a summary. We look for leaks, AC and electrical problems, damp and wear, so we catch small faults before a guest complains or the damage spreads.",
    intro: [
      "A unit that is empty or lightly used can develop problems unnoticed: a slow leak, damp, a dead AC, a power fault, a water heater that has failed. Owners abroad only hear about them when a guest or neighbour complains, by which time the damage may be bigger and the cost higher.",
      "We inspect on a schedule you choose, check the main systems and the condition of the unit, send photos and a short report, and quote before doing any work. See [[remote owner coordination|/services/apartment-maintenance/remote-owner-coordination]] for managing an apartment from abroad. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A unit that has been empty for weeks or months",
      "No one is on site to check on the property",
      "A history of leaks or AC problems",
      "A change of manager or tenant",
      "A wish to know the condition of the unit without travelling",
    ],
    scope: [
      { title: "Walk-Through", text: "We walk through the unit and note its general condition." },
      { title: "Leak and Damp Check", text: "We look for leaks, damp patches and other signs of water damage." },
      { title: "AC and Electrical Check", text: "We run the AC and check lights and sockets to see they work." },
      { title: "Water and Plumbing Check", text: "We run and check the taps, drains, toilets and the water heater." },
      { title: "Photo Report", text: "We send photos and a short summary after each inspection." },
      { title: "Quote Before Work", text: "We quote any repairs first, and you decide what to approve." },
    ],
    steps: [
      { title: "Tell Us About the Unit", description: "Send the building and unit details and how often you want inspections on WhatsApp." },
      { title: "Arrange Access", description: "We coordinate access with the manager and building management." },
      { title: "Inspect", description: "We inspect the unit and send photos and a summary." },
      { title: "Approve Any Work", description: "We quote for anything found, and you approve before we start." },
    ],
    factors: [
      "How often inspections are needed",
      "The size of the unit",
      "Building access arrangements",
      "Whether it is a regular contract",
      "Repairs found",
    ],
    faqs: [
      {
        question: "Can you do regular inspections of an empty unit?",
        answer:
          "Yes. We can inspect on a schedule you choose and send photos and a short report each time.",
      },
      {
        question: "I live outside the UAE. Can you manage repairs on my behalf?",
        answer:
          "Yes. We coordinate access, quote before work, carry it out and send photo updates.",
      },
      {
        question: "What do you check on an inspection?",
        answer:
          "We check for leaks and damp, run the AC, check lights and sockets and run taps, drains and the water heater, and report the condition.",
      },
      {
        question: "Can inspections be part of a maintenance contract?",
        answer:
          "Yes. Inspections can be included in a contract so they happen on a schedule.",
      },
      {
        question: "How much do owner inspections cost?",
        answer:
          "It depends on the unit and how often we visit. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["apartment-maintenance", "villa-maintenance", "property-maintenance"],
  },
  {
    parent: "holiday-home-maintenance",
    slug: "villa-apartment-care",
    cardTitle: "Villa & Apartment Care",
    title: "Villa and Apartment Care for Rentals",
    seoTitle: "Villa & Apartment Care for Rentals",
    metaDescription:
      "Villa and apartment care for holiday rentals in Dubai: ongoing upkeep of AC, plumbing, electrical and fittings for rental properties. Free quote.",
    tagline: "Ongoing upkeep for villas and apartments used as rentals",
    quickAnswer:
      "Villa and apartment care for rentals is ongoing upkeep of a holiday home's AC, plumbing, electrical systems, paintwork and fittings. One team looks after it on a schedule, coordinating with owners, managers and building management, so the property is ready for the next guest.",
    intro: [
      "Holiday homes see heavy use, and their faults show up in guest reviews. Keeping up with AC, plumbing, electrical work, paint and fittings is a continuous job, and when a different contractor handles each task, nothing joins up.",
      "We provide ongoing care for villas and apartments used as rentals under a schedule or contract. The same team handles AC, plumbing, electrical work and small repairs, sends photo updates and flags recurring faults. The mix differs between a villa, which has more systems and an exterior, and an apartment. See [[villa maintenance|/services/villa-maintenance]] and [[apartment maintenance|/services/apartment-maintenance]], and our [[maintenance contracts|/maintenance-contracts]]. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A holiday home you rent out regularly",
      "Faults that keep appearing between bookings",
      "Several contractors for different jobs",
      "An owner who wants one point of contact",
      "A villa or apartment that needs a regular plan",
    ],
    scope: [
      { title: "AC, Plumbing and Electrical", text: "Regular servicing and repairs of the AC, plumbing, water heater and electrical systems." },
      { title: "Paint and Fittings", text: "Paint touch-ups and fittings repairs to keep the unit looking fresh." },
      { title: "Villa Extras", text: "For villas, we include exterior upkeep and the wider set of systems where agreed." },
      { title: "Scheduled Visits", text: "Visits are planned on a schedule, or under a contract, that fits your bookings." },
      { title: "Coordination", text: "We coordinate with owners, property managers and building management." },
      { title: "Photo Updates and Records", text: "Photos after each visit, and records of the work done." },
    ],
    steps: [
      { title: "Tell Us About the Property", description: "Tell us whether it is a villa or apartment, its size and the booking pattern on WhatsApp." },
      { title: "Agree the Plan", description: "We agree the schedule, scope and price." },
      { title: "Regular Care", description: "We carry out the scheduled visits and repairs." },
      { title: "Review", description: "We review the records with you and adjust the plan as needed." },
    ],
    factors: [
      "Whether it is a villa or an apartment",
      "The size of the property and number of systems",
      "Visit frequency",
      "Whether it is a contract",
      "The condition of the property",
    ],
    faqs: [
      {
        question: "Do you maintain holiday homes and short-term rentals in Dubai?",
        answer:
          "Yes. We handle AC servicing, plumbing, electrical work, painting touch-ups and small repairs for holiday homes and rentals across Dubai.",
      },
      {
        question: "Can holiday home maintenance be part of a contract?",
        answer:
          "Yes. We can set up regular care under a maintenance contract with scheduled visits.",
      },
      {
        question: "Can you look after a villa with a pool?",
        answer:
          "Our pool maintenance service covers private pool care, and you can combine it with the rest of the villa's upkeep.",
      },
      {
        question: "Can you work with my rental manager?",
        answer:
          "Yes. Your rental manager can book visits and arrange access with us directly, and we contact building management where the work needs it.",
      },
      {
        question: "How much does rental villa and apartment care cost?",
        answer:
          "It depends on the property and the visit frequency. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["villa-maintenance", "apartment-maintenance", "swimming-pool-maintenance"],
  },
];
