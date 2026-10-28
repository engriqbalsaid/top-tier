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
      "Between-guest repairs fix faults and touch up wear in a holiday home during the gap between bookings. Small jobs are grouped into one visit to limit disruption, owners and managers get photos before and after, and recurring faults are flagged so a longer-term fix can be planned.",
    intro: [
      "In a short-term rental, a turnaround window can be a few hours. A dripping tap, a sticking door, a faulty socket or a scuffed wall that a guest notices turns into a complaint and a review, so fixing things quickly between bookings matters.",
      "We coordinate access with the owner, manager or building management, group the small jobs into one visit and send photos before and after so owners can approve with confidence. Faults that keep returning are flagged so you can decide on a longer-term fix. See our [[handyman|/services/handyman]] and [[painting|/services/painting]] services for the types of repair involved. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A guest has reported a fault",
      "Wear and marks after a long or busy stay",
      "A tight turnaround before the next check-in",
      "Small faults that keep returning between bookings",
      "A unit managed from abroad that needs someone on the ground",
    ],
    scope: [
      { title: "Fast Fault Fixes", text: "Taps, doors, sockets, fittings and other small faults are repaired quickly." },
      { title: "Paint Touch-Ups", text: "Marks and scuffs on walls and doors are touched up so the unit looks fresh." },
      { title: "Grouped Visits", text: "Small jobs are grouped into one visit to limit disruption between guests." },
      { title: "Access Coordination", text: "We coordinate access with owners, managers or building management." },
      { title: "Photo Updates", text: "Photos are sent before and after the work, so owners can approve with confidence." },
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
          "Yes. Small jobs are grouped into one visit to limit disruption between guests, and we send photos before and after.",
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
      "AC care for rentals services and cleans the AC units in a holiday home, ideally between seasons, so they cool reliably when guests are in. Rental AC runs hard and sits idle in between, so regular servicing and checks avoid failures that lead to complaints.",
    intro: [
      "Rental AC has an unusual life. It runs hard when guests are in, often set low and left on, and sits idle between bookings. That combination encourages blocked drains, dirty filters, smells and sudden breakdowns, usually just when a guest has arrived in summer.",
      "We service and clean the units between seasons, check cooling, drainage and airflow and report what we found, coordinating access with owners, managers and building management. Photos go to owners abroad. See [[AC cleaning|/services/ac-cleaning]] and [[AC maintenance and repair|/services/ac-maintenance-repair]]. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A guest complaint about weak cooling, noise or leaks",
      "Smells from the AC when it starts",
      "A unit that has been empty for weeks or months",
      "AC that has not been serviced before the summer",
      "Frequent breakdowns in busy periods",
    ],
    scope: [
      { title: "Servicing and Cleaning", text: "Filters, coils and indoor units are cleaned, and the units are tested for cooling and airflow." },
      { title: "Drain Checks", text: "Drain lines and pans are checked and cleared to avoid leaks and smells." },
      { title: "Seasonal Service", text: "Servicing is planned between seasons, so units are ready when guests are in." },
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
          "It depends on the number and type of units. We confirm the price before any work starts.",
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
      "Owner inspections check a holiday home or empty unit on a regular schedule and send the owner photos and a summary. We look for leaks, AC and electrical problems, damp and wear, so small faults are found before a guest complains or damage spreads.",
    intro: [
      "A unit that is empty or lightly used can develop problems unnoticed: a slow leak, damp, a dead AC, a power fault, a water heater that has failed. Owners abroad only hear about them when a guest or neighbour complains, by which time the damage may be bigger and the cost higher.",
      "We inspect on a schedule you choose, check the main systems and the condition of the unit, send photos and a short report and quote before any work is done. See [[remote owner coordination|/services/apartment-maintenance/remote-owner-coordination]] for managing an apartment from abroad. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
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
      { title: "Water and Plumbing Check", text: "Taps, drains, toilets and the water heater are run and checked." },
      { title: "Photo Report", text: "We send photos and a short summary after each inspection." },
      { title: "Quote Before Work", text: "Any repairs are quoted first, and you decide what to approve." },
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
      "Villa and apartment care for holiday rentals in Dubai: ongoing upkeep of AC, plumbing, electrical and fittings for rental villas and apartments. Free quote.",
    tagline: "Ongoing upkeep for villas and apartments used as rentals",
    quickAnswer:
      "Villa and apartment care for rentals is ongoing upkeep of a holiday home's AC, plumbing, electrical systems, paintwork and fittings. One team looks after it on a schedule, coordinating with owners, managers and building management, so the property is ready for the next guest.",
    intro: [
      "Holiday homes are in heavy use, and their faults show up in guest reviews. Keeping up with AC, plumbing, electrical work, paint and fittings is a continuous job, and when each task is handled by a different contractor, nothing gets joined up.",
      "We provide ongoing care for villas and apartments used as rentals under a schedule or contract. The same team handles AC, plumbing, electrical work and small repairs, sends photo updates and flags recurring faults. The mix differs between a villa, which has more systems and an exterior, and an apartment. See [[villa maintenance|/services/villa-maintenance]] and [[apartment maintenance|/services/apartment-maintenance]], and our [[maintenance contracts|/maintenance-contracts]]. The full service is on our [[holiday home maintenance|/services/holiday-home-maintenance]] page.",
    ],
    signs: [
      "A holiday home that is regularly rented out",
      "Faults that keep appearing between bookings",
      "Several contractors for different jobs",
      "An owner who wants one point of contact",
      "A villa or apartment that needs a regular plan",
    ],
    scope: [
      { title: "AC, Plumbing and Electrical", text: "Regular servicing and repairs of the AC, plumbing, water heater and electrical systems." },
      { title: "Paint and Fittings", text: "Paint touch-ups and fittings repairs to keep the unit looking fresh." },
      { title: "Villa Extras", text: "For villas, exterior upkeep and the wider set of systems are included where agreed." },
      { title: "Scheduled Visits", text: "Visits are planned on a schedule, or under a contract, that fits your bookings." },
      { title: "Coordination", text: "We coordinate with owners, property managers and building management." },
      { title: "Photo Updates and Records", text: "Photos after each visit, and records of what has been done." },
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
          "Yes. Regular care can be set up under a maintenance contract with scheduled visits.",
      },
      {
        question: "Can you look after a villa with a pool?",
        answer:
          "Private pool care is covered by our pool maintenance service, and can be combined with the rest of the villa's upkeep.",
      },
      {
        question: "Can you work with my rental manager?",
        answer:
          "Yes. We coordinate access with owners, property managers and building management.",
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
