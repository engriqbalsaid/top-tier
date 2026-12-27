import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["move-in-move-out-maintenance"];

export const moveInMoveOutSubServices: SubServicePage[] = [
  {
    parent: "move-in-move-out-maintenance",
    slug: "refresh-touch-ups",
    cardTitle: "Refresh & Touch-Ups",
    title: "Refresh and Touch-Ups",
    seoTitle: "Refresh & Touch-Ups",
    metaDescription:
      "Refresh and touch-ups for move-in and move-out in Dubai: marks, holes and scuffs repaired and repainted before handover or a new tenancy. Free quote.",
    tagline: "Marks, holes and scuffs repaired and repainted",
    quickAnswer:
      "Refresh and touch-up work repairs the everyday marks a tenancy leaves behind, such as nail holes, scuffs, scratches and small paint damage, and repaints the affected areas. It is a lighter alternative to a full repaint when the walls are mostly in good condition.",
    intro: [
      "Most tenancies leave small marks: nail and screw holes, furniture scuffs, scratches on doors and skirting, and the odd stain. A full repaint is not always necessary, and spot repairs done well are cheaper and faster, but only if they blend with the surrounding paint.",
      "We walk through the unit, list what needs doing and agree the plan before quoting. We protect floors and fittings and leave the unit clean. We also tell you what counts as normal wear and tear and what usually needs fixing. If the walls need a full repaint, see [[move-out painting|/services/move-out-painting]] and our [[wall painting|/services/wall-painting]] service. The full service is on our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] page.",
    ],
    signs: [
      "Nail, screw and picture-hook holes in walls",
      "Scuffs and marks on walls, doors and skirting",
      "Small areas of paint damage or staining",
      "A handover inspection or a new tenant coming soon",
      "A unit that looks tired but not in need of a full repaint",
    ],
    scope: [
      { title: "Walk-Through", text: "We walk through the unit and list what needs doing before quoting." },
      { title: "Filling Holes and Cracks", text: "We fill, sand and make good holes and small cracks." },
      { title: "Spot Repainting", text: "We repaint repaired and marked areas so they blend with the surrounding paint." },
      { title: "Doors, Frames and Skirting", text: "We repair and touch up marks on doors, frames and skirting." },
      { title: "Protection and Clean-Up", text: "We protect floors and fittings and leave the unit clean." },
      { title: "Advice on Wear and Tear", text: "We tell you what is normal wear and tear and what usually needs fixing." },
    ],
    steps: [
      { title: "Send Photos or Book a Walk-Through", description: "Send photos of the marks, or book a visit to list what needs doing, on WhatsApp." },
      { title: "Plan and Quote", description: "We agree the work around your handover or move-in date and confirm the price." },
      { title: "Repair and Repaint", description: "We repair and repaint holes and marks, with floors protected." },
      { title: "Check and Clean Up", description: "We check the result with you and clean up." },
    ],
    factors: [
      "The number and size of marks and holes",
      "How well new paint will match the old",
      "Whether touch-ups or a full wall repaint is better",
      "The handover or move-in date",
      "The size of the unit",
    ],
    faqs: [
      {
        question: "Do I have to repaint when I move out in Dubai?",
        answer:
          "It depends on your tenancy contract and the condition of the walls. Check your contract and what your landlord expects. We can tell you what usually needs fixing, and whether touch-ups or a repaint makes sense.",
      },
      {
        question: "Will the touch-ups be visible?",
        answer:
          "Done well they blend in, but an exact match can be harder on older paint. We tell you beforehand if a full repaint of a wall would look better.",
      },
      {
        question: "How early should I book?",
        answer:
          "As early as you can, because we plan the work around the handover date. Tell us the date when you contact us.",
      },
      {
        question: "Can you work on a vacant unit while the owner is abroad?",
        answer:
          "Yes. We coordinate access, quote before work and send photos before and after.",
      },
      {
        question: "How much do refresh and touch-ups cost?",
        answer:
          "It depends on the number of marks and the size of the unit. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["move-out-painting", "wall-painting", "deep-cleaning"],
  },
  {
    parent: "move-in-move-out-maintenance",
    slug: "ac-plumbing-checks",
    cardTitle: "AC & Plumbing Checks",
    title: "AC and Plumbing Checks",
    seoTitle: "AC & Plumbing Checks on Move-In/Out",
    metaDescription:
      "AC and plumbing checks for move-in and move-out in Dubai: systems checked and serviced before handover or a new tenancy, with faults reported. Free quote.",
    tagline: "Systems checked and serviced before handover",
    quickAnswer:
      "AC and plumbing checks test a unit's cooling and water systems before you hand it back or take it over. We service the AC, look for leaks and faults in the plumbing and report what we find, so you can deal with problems before the handover inspection or before the new tenant arrives.",
    intro: [
      "Handover inspections often turn up faults that were not visible: an AC that cools poorly, a drain that is slow, a tap that drips, a leak under a basin. Finding them before the handover gives you time to fix them, and finding them when you move in tells you whether they are yours or the previous tenant's.",
      "We check the AC units, run the taps, drains and toilets, look for leaks and report what we find, with photos for owners abroad. Where the unit needs servicing or repairs, we can do them on the same visit. See [[AC cleaning|/services/ac-cleaning]] and [[plumbing|/services/plumbing]]. The full service is on our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] page.",
    ],
    signs: [
      "A handover or move-in inspection coming up",
      "AC that has not been serviced for a long time",
      "Slow drains, dripping taps or signs of a leak",
      "A unit that has stood empty and unused",
      "A need to document the condition of the systems",
    ],
    scope: [
      { title: "AC Servicing and Test", text: "We clean, service and test the AC units for cooling, airflow and drainage." },
      { title: "Taps, Drains and Toilets", text: "We run and check the taps, mixers, drains and toilets, and note or repair any faults." },
      { title: "Leak Check", text: "Visible pipework, under-basin areas and ceilings are checked for signs of leaks." },
      { title: "Water Heater Check", text: "The water heater is checked for leaks and for heating properly." },
      { title: "Report with Photos", text: "We report the condition of the systems, with photos for owners and landlords." },
      { title: "Repairs", text: "With your approval, we repair faults in the same visit or quote for larger work." },
    ],
    steps: [
      { title: "Tell Us the Dates", description: "Tell us the unit and handover or move-in date on WhatsApp." },
      { title: "Check the Systems", description: "We check the AC and plumbing and note any faults." },
      { title: "Report", description: "We report what we found, with photos, and quote for any repairs." },
      { title: "Fix What Is Needed", description: "With your approval, we fix faults before the handover." },
    ],
    factors: [
      "The number of AC units",
      "The number of bathrooms and plumbing points",
      "Faults found and repairs required",
      "How soon the handover or move-in is",
      "Whether the unit has been empty",
    ],
    faqs: [
      {
        question: "What maintenance should I do before moving out in Dubai?",
        answer:
          "Typically, AC servicing, checking for leaks and drips, fixing small defects and repairing wall marks. Check your tenancy contract for what it expects; we can check the systems and report.",
      },
      {
        question: "Do you offer move-in checks for new tenants or owners?",
        answer:
          "Yes. A check when you move in shows the starting condition of the AC and plumbing, which is useful if problems come up later.",
      },
      {
        question: "Can you coordinate everything for a landlord?",
        answer:
          "Yes. We can liaise with owners or tenants and send photo updates.",
      },
      {
        question: "Can you service the AC and do repairs in one visit?",
        answer:
          "Often yes. Small repairs can be done in the same visit. Larger repairs are quoted first.",
      },
      {
        question: "How much do AC and plumbing checks cost?",
        answer:
          "It depends on the number of AC units and plumbing points. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["ac-maintenance-repair", "plumbing", "water-heater"],
  },
  {
    parent: "move-in-move-out-maintenance",
    slug: "fittings-small-repairs",
    cardTitle: "Fittings & Small Repairs",
    title: "Fittings and Small Repairs",
    seoTitle: "Small Repairs for Move-In & Move-Out",
    metaDescription:
      "Fittings and small repairs for move-in and move-out in Dubai: doors, handles, sockets and fittings fixed before handover. Free quote.",
    tagline: "Doors, handles, sockets and fittings fixed",
    quickAnswer:
      "Fittings and small repairs fix the minor faults a handover inspection finds: loose handles, sticking doors, broken sockets, damaged tiles and sealant. They are done in one coordinated visit so the unit is ready for the next tenant.",
    intro: [
      "A handover inspection lists every small fault: a door that does not close, a loose handle, a cracked socket cover, worn silicone around the bath, a missing fitting. None is large, but a dozen of them add up to a long list, and fixing them one contractor at a time is slow.",
      "We fix them in one visit, group the jobs, protect floors and fittings and leave the unit clean. We tell you what is wear and tear and what usually needs fixing. For larger carpentry see [[carpentry|/services/carpentry]], and for general jobs see our [[handyman|/services/handyman]] service. The full service is on our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] page.",
    ],
    signs: [
      "Loose or broken door handles and hinges",
      "Doors that stick, rub or will not latch",
      "Cracked or loose sockets, switches and covers",
      "Worn silicone or loose tiles in bathrooms and kitchens",
      "A long list of small faults from an inspection",
    ],
    scope: [
      { title: "Doors and Handles", text: "We fix or adjust the doors, handles, hinges and latches so they work properly." },
      { title: "Sockets and Switches", text: "We replace and test the faulty sockets, switches and covers." },
      { title: "Tile and Silicone Touch-Ups", text: "We reset loose tiles and replace worn silicone where needed." },
      { title: "Fittings", text: "We refit or repair the curtain rails, shelves, mirrors and other fittings." },
      { title: "Grouped Visit", text: "We group small jobs into one visit instead of several call-outs." },
      { title: "Clean-Up", text: "We protect the floors and leave the unit clean." },
    ],
    steps: [
      { title: "Send the List", description: "Send the inspection list or photos of the faults on WhatsApp." },
      { title: "Confirm Scope and Price", description: "We confirm what the job involves, the price and the timing." },
      { title: "Fix the Faults", description: "We repair the listed items in one visit, with floors protected." },
      { title: "Check and Clean Up", description: "We check each item with you and clean up." },
    ],
    factors: [
      "The number and type of faults",
      "Whether we need to order parts",
      "The handover or move-in date",
      "Whether the unit needs larger work such as carpentry",
      "The size of the unit",
    ],
    faqs: [
      {
        question: "Can you work from my inspection list?",
        answer:
          "Yes. Send the list or photos and we confirm what the job involves and the price.",
      },
      {
        question: "Do you handle small repairs, not just large jobs?",
        answer:
          "Yes. Small repairs are our everyday work, and several can be done in one visit.",
      },
      {
        question: "What counts as wear and tear?",
        answer:
          "It depends on your contract and the landlord's view. We tell you what usually needs fixing, but check your tenancy contract for the rules.",
      },
      {
        question: "Can you do repairs while the owner is abroad?",
        answer:
          "Yes. We arrange access with the building or your agent, agree the quote with you first and send before-and-after photos of each repair.",
      },
      {
        question: "How much do fittings and small repairs cost?",
        answer:
          "It depends on the number and type of jobs. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["handyman", "carpentry", "locksmith"],
  },
];
