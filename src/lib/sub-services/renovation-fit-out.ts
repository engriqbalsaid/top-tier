import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices["renovation-fit-out"];

export const renovationSubServices: SubServicePage[] = [
  {
    parent: "renovation-fit-out",
    slug: "partitions-and-layout-changes",
    cardTitle: "Partitions & Layout Changes",
    title: "Partitions and Layout Changes",
    seoTitle: "Partitions & Layout Changes",
    metaDescription:
      "Partitions and layout changes in Dubai: walls added, removed or moved in villas, apartments, offices and shops, with services and finishes coordinated.",
    tagline: "Walls added, moved or removed, with the services and finishes coordinated",
    quickAnswer:
      "Partitions and layout changes mean altering how a space is divided: adding a wall to create a room, moving one, or opening two rooms into one. It touches electrics, plumbing, AC, ceilings and floors, so it is planned and sequenced as one job, with non-structural walls only unless a qualified professional confirms otherwise.",
    intro: [
      "A change of layout is rarely just about the wall. Moving or adding a partition affects lighting and socket positions, AC vents and returns, ceiling lines, floor finishes and sometimes plumbing. Done in the wrong order, each trade ends up undoing the last: a floor laid before a wall goes in has to be patched, a ceiling closed before wiring is run has to be opened again.",
      "We agree the layout and scope before work starts, mark out the new walls, and sequence the work: strip-out, services, framing and boarding, ceilings, flooring, painting and finishing. For new walls we usually use [[gypsum partitions|/services/gypsum-false-ceiling/gypsum-partitions]], which are quick, clean and non-structural. We do not alter load-bearing walls without confirmation from a suitably qualified professional, and in managed buildings alterations need the building's approval. This work falls under our [[renovation and fit-out|/services/renovation-fit-out]] service, with electrical and painting handled by our own teams.",
    ],
    signs: [
      "You want to add a bedroom, study, meeting room or storage room",
      "Two small rooms would work better as one open space",
      "A villa, apartment or shop layout no longer suits how it is used",
      "An office needs private rooms, a reception or a different seating arrangement",
      "You are renovating and want to change where rooms and doors go",
    ],
    scope: [
      { title: "Layout and Scope Agreed First", text: "We agree the new layout and full scope with you before work begins, so the price and plan are clear." },
      { title: "Checking What the Wall Does", text: "We check whether a wall is partition or structural, and what services run through it, before anything is removed." },
      { title: "Strip-Out and Making Safe", text: "Walls and finishes to be removed are taken out carefully, and services are made safe or re-routed." },
      { title: "New Partitions and Openings", text: "New walls, doorways and openings are framed and finished, and old openings are closed up to match." },
      { title: "Services Coordinated", text: "Lighting, sockets, AC and plumbing are adjusted to suit the new layout, with our own electrical and plumbing teams." },
      { title: "Ceilings, Floors and Finishing", text: "Ceilings, floors and paint are matched or renewed so the changes blend in, and a final walkthrough confirms every item." },
    ],
    steps: [
      { title: "Share the Plan", description: "Send a plan or photos, with measurements, and describe how you want the space to work." },
      { title: "Survey and Agree the Scope", description: "We check the walls, services and building rules, agree the full scope and confirm the price before starting." },
      { title: "Strip Out, Build and Coordinate", description: "Walls are removed and built, and services, ceilings and floors are sequenced so each stage does not undo the last." },
      { title: "Finish and Walk Through", description: "Surfaces are finished and painted, and a final walkthrough confirms every item in the scope was completed." },
    ],
    factors: [
      "The number and length of walls to be added, moved or removed",
      "Whether walls are partition or structural, and what services run through them",
      "How much electrical, AC and plumbing change the new layout needs",
      "How much ceiling, floor and paint work is needed to blend the changes in",
      "Building approvals for alterations, and access and working hours in the building",
    ],
    faqs: [
      {
        question: "Can any wall be removed?",
        answer:
          "No. Partition walls usually can be, but load-bearing walls cannot be altered without confirmation from a suitably qualified professional. We check what a wall does first.",
      },
      {
        question: "Do I need permission to change the layout?",
        answer:
          "In rented properties, check with your landlord, and in buildings with management follow the building's rules for alterations. We discuss what is likely to be needed.",
      },
      {
        question: "Will changing a wall affect my AC and lighting?",
        answer:
          "Often, yes. Vents, returns, lights and sockets may need to move, and we plan this in from the start with our own teams.",
      },
      {
        question: "How are partitions built?",
        answer:
          "Most often with [[gypsum partitions|/services/gypsum-false-ceiling/gypsum-partitions]], which are quick and clean. Block walls are an option where more solidity is needed.",
      },
      {
        question: "Can I stay in the property during the work?",
        answer:
          "Sometimes, if the work is phased by area. We discuss this when we plan the job, since dust and noise are unavoidable.",
      },
    ],
    image: sp[0],
    related: ["gypsum-false-ceiling", "electrical", "painting"],
  },
  {
    parent: "renovation-fit-out",
    slug: "workstation-and-fit-out-installation",
    cardTitle: "Workstation & Fit-Out Installation",
    title: "Workstation and Office Fit-Out Installation",
    seoTitle: "Workstation & Office Fit-Out",
    metaDescription:
      "Workstation and office fit-out installation in Dubai: partitions, ceilings, flooring, power points and furniture installed in offices and retail units.",
    tagline: "Office space fitted out and workstations installed, ready for your team",
    quickAnswer:
      "Workstation and fit-out installation is turning an empty or outdated office into a working space: partitions and meeting rooms, ceilings and lighting, flooring, power points and the installation of desks and workstations. Handled as one project, trades are sequenced so the space is ready on the date you need it.",
    intro: [
      "An office fit-out brings several trades into one space, often to a deadline. Partitions go up, ceilings and lighting are fitted, floors laid, power and data points placed where desks will sit, walls painted and furniture installed. If the order is wrong, or each trade is managed separately, the project drags and responsibility gets blurred.",
      "We manage the work as one team, from partitions and ceilings to flooring and finishing, for offices and retail spaces. We agree the layout and scope upfront, sequence the trades, and finish with the installation of workstations and fittings and a final walkthrough. Power points and cabling routes are planned around where desks will sit, with data cabling coordinated with your IT provider. For partitions we usually use [[gypsum partitions|/services/gypsum-false-ceiling/gypsum-partitions]], and ongoing care of the premises can continue under [[commercial maintenance|/services/commercial-maintenance]]. This is part of our [[renovation and fit-out|/services/renovation-fit-out]] service.",
    ],
    signs: [
      "You are moving into a new, empty or shell-and-core office or retail unit",
      "An existing office needs a refit, more desks or a different layout",
      "You need meeting rooms, private offices or a pantry added",
      "Power points and lighting do not match where desks will go",
      "You need the space ready by a fixed date, such as a move-in or opening day",
    ],
    scope: [
      { title: "Layout and Scope Agreed First", text: "We agree the space plan and what is included before work begins, so the price and programme are clear." },
      { title: "Partitions and Meeting Rooms", text: "Offices, meeting rooms and pantries are built with partitions, doors and glazing openings to suit the plan." },
      { title: "Ceilings and Lighting", text: "Ceilings and lighting are fitted to suit the layout, with access to AC and services preserved." },
      { title: "Flooring and Finishing", text: "Flooring, painting and finishing are completed in sequence so later work does not damage earlier work." },
      { title: "Power Points and Cabling Routes", text: "Power points are placed where desks and equipment will go, and cabling routes are planned with your IT provider." },
      { title: "Workstation Installation and Handover", text: "Desks and fittings are installed and checked, and a final walkthrough confirms everything in the scope is complete." },
    ],
    steps: [
      { title: "Share the Space and Your Needs", description: "Send a plan or photos, the number of staff and desks, and any rooms you need, plus your target date." },
      { title: "Plan, Agree Scope and Price", description: "We plan the layout and programme, check building rules and confirm the full scope and price before starting." },
      { title: "Build and Sequence the Trades", description: "Partitions, ceilings, services, flooring and painting are sequenced so each stage does not undo the last." },
      { title: "Install, Check and Hand Over", description: "Workstations and fittings are installed and a final walkthrough checks every item." },
    ],
    factors: [
      "The floor area and the number of rooms and workstations",
      "The amount of partitioning, ceiling and flooring work needed",
      "The electrical and cabling needed to match the desk layout",
      "Building rules, approvals and permitted working hours",
      "The programme, such as a fixed move-in or opening date",
    ],
    faqs: [
      {
        question: "Do you handle the whole fit-out?",
        answer:
          "We manage partitions, ceilings, flooring, painting, carpentry, electrical and finishing as one team, so you have one point of contact. We agree the scope before work begins.",
      },
      {
        question: "Can you work outside office hours?",
        answer:
          "Often, yes, especially in occupied buildings. We discuss working hours and building rules when we plan the job.",
      },
      {
        question: "Do you install data cabling?",
        answer:
          "We plan routes and power points with your IT provider so cabling suits the desk layout. We confirm what we cover in the quote.",
      },
      {
        question: "Do you supply furniture?",
        answer:
          "We install workstations and fittings you provide. We confirm what is included in the scope.",
      },
      {
        question: "Can you finish by a set date?",
        answer:
          "We plan the programme around your date and tell you honestly whether it is realistic once we have seen the space and agreed the scope.",
      },
    ],
    image: sp[1],
    related: ["commercial-maintenance", "gypsum-false-ceiling", "electrical"],
  },
  {
    parent: "renovation-fit-out",
    slug: "flooring-and-finishing",
    cardTitle: "Flooring & Finishing",
    title: "Flooring and Finishing",
    seoTitle: "Flooring & Finishing",
    metaDescription:
      "Flooring and finishing in Dubai renovations: laminate, tile and other floors laid, with skirting, thresholds and final touches completed. Free quote.",
    tagline: "Floors laid and the finishing touches completed so the job looks done",
    quickAnswer:
      "Flooring and finishing is the last stage of a renovation: new floors laid on a prepared base, then skirting, thresholds, edge trims and painting touch-ups completed so the space looks finished. Getting the sequence right matters, because floors are easy to damage if other trades work over them afterwards.",
    intro: [
      "The floor is one of the biggest visual changes in a renovation, and one of the easiest things to spoil. A floor laid before the walls are painted gets splashed; one laid on an uneven base shows every dip. The finishing details, such as skirting boards, thresholds between rooms and trims at edges, are what make a floor look intentional and finished instead of half done.",
      "We prepare and level the base, lay the floor you have chosen, whether tile, laminate or another type, then fit skirting, thresholds and trims, and make good any paint touch-ups. In larger projects flooring is sequenced after walls, ceilings and most painting so it is not damaged, and protected until handover. Tile floors are described in [[floor tile installation|/services/tiling/floor-tile-installation]]. This is part of our [[renovation and fit-out|/services/renovation-fit-out]] service, with final painting by our [[painting team|/services/painting]].",
    ],
    signs: [
      "An old floor is worn, damaged or dated and needs replacing",
      "You are renovating several rooms and want a consistent floor",
      "Skirting, thresholds or edges are missing, damaged or untidy",
      "A new fit-out needs the flooring and finishing completed",
      "A newly laid floor looks unfinished at the edges and doorways",
    ],
    scope: [
      { title: "Base Preparation and Levelling", text: "The base is cleaned, repaired and levelled so the new floor lies flat and lasts." },
      { title: "Laying the Floor", text: "The floor you have chosen is laid with the right adhesive or underlay, with expansion gaps and layout planned." },
      { title: "Skirting and Trims", text: "Skirting boards and edge trims are fitted, cut neatly to corners and doorways." },
      { title: "Thresholds and Transitions", text: "Thresholds between rooms and between different floor types are fitted so the changes are tidy and safe." },
      { title: "Touch-Ups and Making Good", text: "Paint and plaster touch-ups are completed around the new floor, so edges and corners look finished." },
      { title: "Protection and Handover", text: "The new floor is protected during the remaining work and checked at the final walkthrough." },
    ],
    steps: [
      { title: "Tell Us the Floor You Want", description: "Share the rooms, the flooring type and any samples or photos, and say how the rooms are used." },
      { title: "Check the Base and Quote", description: "We check the existing floor and levels, plan the layout and confirm the price before starting." },
      { title: "Lay and Fit Finishes", description: "The floor is laid and skirting, trims and thresholds are fitted, at the right point in the programme." },
      { title: "Touch Up and Walk Through", description: "Final touch-ups are completed and a walkthrough confirms every item is done." },
    ],
    factors: [
      "The floor area and the flooring type chosen",
      "Whether the old floor must be removed and the base levelled",
      "The amount of skirting, trim and threshold work",
      "The number of rooms and transitions between floor types",
      "The programme, since flooring is best done after most other trades",
    ],
    faqs: [
      {
        question: "Should flooring go in before or after painting?",
        answer:
          "Usually after most painting, so the floor is not splashed, with final touch-ups done last. We sequence this as part of the renovation plan.",
      },
      {
        question: "Can new flooring go over my old floor?",
        answer:
          "Sometimes, if the old floor is flat and sound, but it raises the level and can cause problems at doors. We check and advise.",
      },
      {
        question: "Do you fit skirting and thresholds?",
        answer:
          "Yes. They are part of finishing and we fit them as part of the flooring job.",
      },
      {
        question: "Which flooring is best for my property?",
        answer:
          "It depends on the room, how it is used and your budget. We advise on options, and for tile floors see [[floor tile installation|/services/tiling/floor-tile-installation]].",
      },
      {
        question: "How long before I can use the new floor?",
        answer:
          "It depends on the flooring type and any adhesive used. We tell you when it can be walked on and when furniture can go back.",
      },
    ],
    image: sp[2],
    contentImage: workPhotos.diningOrange,
    related: ["tiling", "painting", "carpentry"],
  },
  {
    parent: "renovation-fit-out",
    slug: "reception-and-lounge-areas",
    cardTitle: "Reception & Lounge Areas",
    title: "Reception and Lounge Areas",
    seoTitle: "Reception & Lounge Area Fit-Out",
    metaDescription:
      "Reception and lounge area fit-out in Dubai: counters, feature walls, ceilings, lighting and flooring built for offices, clinics and retail spaces.",
    tagline: "Welcoming reception and waiting areas built to make a good first impression",
    quickAnswer:
      "Reception and lounge area fit-out is building the first space visitors see: the reception counter, feature walls, ceiling and lighting details, flooring and seating areas. Because this area represents the business, finishes and detail matter, and it is planned together with how people move through the space.",
    intro: [
      "A reception area has to do two jobs: look good and work well. Visitors should know where to go, staff need a counter that suits how they work, and the waiting or lounge area has to be comfortable without crowding the entrance. The finishes carry the first impression, so details like a neat ceiling, well-planned lighting, consistent flooring and a well-built counter show.",
      "We plan the space around how visitors and staff move, then build it: the reception counter and any joinery, feature walls and panelling, ceiling and lighting details, flooring and painting, ready for furniture and branding. Because several trades are involved, we sequence them so finishes are not damaged, and a final walkthrough checks every item. Joinery is handled by our [[carpentry team|/services/carpentry]], ceilings and lighting by [[gypsum ceiling work|/services/gypsum-false-ceiling]], and floors as in [[flooring and finishing|/services/renovation-fit-out/flooring-and-finishing]]. The wider service is on our [[renovation and fit-out|/services/renovation-fit-out]] page.",
    ],
    signs: [
      "A new office, clinic, showroom or shop needs a reception area",
      "The current reception looks dated or does not suit your brand",
      "Visitors are unsure where to go, or the waiting area feels cramped",
      "The counter is too small, badly placed or damaged",
      "You want better lighting, ceilings or feature walls in the entrance",
    ],
    scope: [
      { title: "Planning the Flow", text: "We plan the space around how visitors arrive and wait and how staff work, so the layout is clear and uncluttered." },
      { title: "Reception Counter and Joinery", text: "The counter, shelving and built-in joinery are built to fit the space and the way your staff work." },
      { title: "Feature Walls and Panelling", text: "Feature walls, panelling and branding backdrops are built and finished to suit the design." },
      { title: "Ceiling and Lighting Details", text: "Ceilings, cove lighting and downlights are planned and built to light the space well and look consistent." },
      { title: "Flooring and Finishing", text: "Floors, skirting and paint are completed to a high standard, since the entrance is where finishes are most noticed." },
      { title: "Seating Area Preparation", text: "The lounge or waiting area is made ready for seating, power points and any screens or displays." },
    ],
    steps: [
      { title: "Share the Space and the Style", description: "Send a plan or photos, tell us the style you want, and how many visitors and staff use the area." },
      { title: "Plan, Agree Scope and Price", description: "We plan the layout and finishes, agree the full scope and confirm the price before starting." },
      { title: "Build and Finish in Sequence", description: "Joinery, walls, ceiling, lighting and flooring are built in the right order so finishes stay clean." },
      { title: "Check and Hand Over", description: "A final walkthrough confirms everything in the scope is complete and the area is ready for furniture." },
    ],
    factors: [
      "The size and layout of the reception and lounge",
      "The complexity of the counter, panelling and joinery",
      "The ceiling and lighting design",
      "The flooring and finishes chosen",
      "The programme, such as an opening date",
    ],
    faqs: [
      {
        question: "Can you build a custom reception counter?",
        answer:
          "Yes, through our [[carpentry team|/services/carpentry]], to fit the space and your staff's needs. We agree the design and finish before building.",
      },
      {
        question: "Do you handle the lighting and ceiling too?",
        answer:
          "Yes. See [[cove and recessed lighting|/services/gypsum-false-ceiling/cove-and-recessed-lighting]] for how lighting is built into ceilings.",
      },
      {
        question: "Can you work while the office stays open?",
        answer:
          "Often, with phasing and out-of-hours work where possible. We discuss this when planning, since noise and dust at the entrance affect visitors.",
      },
      {
        question: "Do you supply the furniture?",
        answer:
          "We prepare the space and install fittings. We confirm what is included in the scope before work begins.",
      },
      {
        question: "How long does a reception fit-out take?",
        answer:
          "It depends on the size and design. We plan the programme around your date and tell you honestly whether it is realistic.",
      },
    ],
    image: sp[3],
    contentImage: workPhotos.diningFeatureWall,
    related: ["carpentry", "gypsum-false-ceiling", "commercial-maintenance"],
  },
];
