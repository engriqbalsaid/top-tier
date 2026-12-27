import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["office-painting"];

export const officePaintingSubServices: SubServicePage[] = [
  {
    parent: "office-painting",
    slug: "reception-meeting-room-painting",
    cardTitle: "Reception & Meeting Rooms",
    title: "Reception and Meeting Room Painting",
    seoTitle: "Reception & Meeting Room Painting",
    metaDescription:
      "Reception and meeting room painting in Dubai: client-facing rooms repainted to a clean, professional finish around your working hours. Free quote.",
    tagline: "Client-facing rooms repainted to a clean, professional finish",
    quickAnswer:
      "Reception and meeting room painting repaints the rooms your clients and visitors see first, with careful preparation and clean lines so the finish looks professional. We plan around meetings and working hours, protect furniture and equipment and clear the area at the end of each session.",
    intro: [
      "A reception area and the meeting rooms are the part of an office that people judge you by. Scuffed walls behind the desk, marked corners and uneven patches show up under spotlights and in video calls, and they cannot be hidden during a busy day.",
      "We ask about working hours and any sensitive areas before quoting, then plan the work in sections or out of hours so meetings can continue elsewhere. We cover desks, screens and flooring before we open any paint, prepare the walls properly, and clean and check each room before handing it back. See [[office painting|/services/office-painting]] for the full service and [[open-plan floors|/services/office-painting/open-plan-floor-painting]] for larger areas. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Scuffs, marks and fading on reception or meeting room walls",
      "A client-facing area that no longer looks sharp",
      "A rebrand or new colour scheme",
      "Marks around screens, whiteboards and furniture",
      "A visit from a client or inspector coming up",
    ],
    scope: [
      { title: "Planning Around Meetings", text: "We ask about working hours and sensitive areas, and plan around meetings, calls and visitors." },
      { title: "Preparation", text: "We fill, sand and prime the walls so the finish looks smooth and even under spotlights." },
      { title: "Walls and Ceilings", text: "Walls and ceilings are painted with clean, sharp edges." },
      { title: "Doors, Frames and Trims", text: "Doors, frames and skirting are painted to match." },
      { title: "Protection", text: "We cover desks, screens, equipment and flooring before we open any paint." },
      { title: "Clean and Hand Back", text: "We clean and check each room before we hand it back." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos, the room sizes and your working hours on WhatsApp." },
      { title: "Plan and Quote", description: "We agree sections or out-of-hours timing, and confirm the scope and price." },
      { title: "Prepare and Paint", description: "We protect, prepare and paint the room." },
      { title: "Check and Hand Back", description: "We check the room with you and clear up before you use it." },
    ],
    factors: [
      "The number and size of rooms",
      "The condition of the walls",
      "Whether work has to be out of hours",
      "The colour and finish chosen",
      "Whether doors, trims and ceilings are included",
    ],
    faqs: [
      {
        question: "Can you paint our office outside working hours?",
        answer:
          "Yes. We can plan painting for evenings, weekends or quiet periods, or work in sections during the day. Tell us what suits your business.",
      },
      {
        question: "Do you protect desks and equipment?",
        answer:
          "Yes. We cover desks, equipment and flooring and keep them clear of paint, and we clean each area before handing it back.",
      },
      {
        question: "Can you match our brand colours?",
        answer:
          "Yes. We can match existing colours or a colour you supply. We advise on how it will look in your lighting.",
      },
      {
        question: "Do you paint offices in towers and shared buildings?",
        answer:
          "Yes. We confirm the building's contractor rules and permits before the visit, so access is arranged in advance.",
      },
      {
        question: "How much does reception and meeting room painting cost?",
        answer:
          "It depends on the size, the condition of the walls and the timing. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[0],
    related: ["commercial-painting", "commercial-maintenance", "wall-painting"],
  },
  {
    parent: "office-painting",
    slug: "open-plan-floor-painting",
    cardTitle: "Open-Plan Floors",
    title: "Open-Plan Floor Painting",
    seoTitle: "Open-Plan Floor Painting",
    metaDescription:
      "Open-plan office floor painting in Dubai: large floors painted in sections to limit disruption, with desks and equipment protected. Free quote.",
    tagline: "Large floors painted in sections to limit disruption",
    quickAnswer:
      "Open-plan floor painting repaints a large office floor in sections so teams can move rather than stop. We cover desks, equipment and flooring, work through the floor in agreed zones and clear each area at the end of the session.",
    intro: [
      "An open-plan floor has a lot of wall and a lot of people. There is no closed room to paint while everyone works next door, so we plan the work in zones, out of hours or both, and protect everything on the floor, from desks and screens to cabling.",
      "We ask about working hours and sensitive areas before quoting, then split the floor into sections, agree the order and timing with you and move zone by zone. We prepare, paint, clean and check each section before handing it back. See [[office painting|/services/office-painting]] and [[out-of-hours maintenance|/services/commercial-maintenance/out-of-hours-scheduled-work]] for related planning. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "A large floor with scuffed, marked or faded walls",
      "Columns, partitions and walls that have not been painted in years",
      "A change of layout or team that calls for a refresh",
      "Staff who cannot move out for a full-floor closure",
      "A floor being refreshed ahead of a new lease or rebrand",
    ],
    scope: [
      { title: "Floor Survey", text: "We survey the floor, note wall areas, columns and access, and ask about hours and sensitive areas." },
      { title: "Zoned Plan", text: "We divide the floor into sections so teams can move rather than stop." },
      { title: "Protection", text: "We cover the desks, equipment, cabling and flooring in each zone before we open any paint." },
      { title: "Preparation and Painting", text: "We prepare and paint the walls, columns and trims in each zone." },
      { title: "Out-of-Hours Option", text: "Painting can be done in the evening, at weekends or in quiet periods." },
      { title: "Clean and Hand Back", text: "We clean and check each zone before we hand it back to the team." },
    ],
    steps: [
      { title: "Send Photos and Floor Size", description: "Send photos, the floor area and your working hours on WhatsApp." },
      { title: "Survey and Plan", description: "We survey larger floors, agree the zones and timing and confirm the price." },
      { title: "Paint Zone by Zone", description: "We protect, prepare and paint each zone in turn." },
      { title: "Hand Back", description: "We check each zone with you and clear up." },
    ],
    factors: [
      "The floor area and the amount of wall",
      "The number of zones and the timing",
      "The condition of the walls",
      "Whether work is out of hours",
      "Ceiling height and access needs",
    ],
    faqs: [
      {
        question: "Can you paint while staff are working?",
        answer:
          "Often yes, by working in sections during the day, or out of hours. We agree the plan with you after seeing the floor.",
      },
      {
        question: "How long does an open-plan floor take?",
        answer:
          "It depends on the size, the condition and the timing. We confirm the timeline in the quotation.",
      },
      {
        question: "Do you protect desks, screens and cabling?",
        answer:
          "Yes. We cover desks, equipment and flooring and keep them clear of paint.",
      },
      {
        question: "Can you paint several floors?",
        answer:
          "Yes. Tell us how many floors and the timing, and we plan the work floor by floor.",
      },
      {
        question: "How much does open-plan floor painting cost?",
        answer:
          "It depends on the floor area and the timing. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[1],
    related: ["commercial-maintenance", "commercial-painting", "renovation-fit-out"],
  },
  {
    parent: "office-painting",
    slug: "private-office-corridor-painting",
    cardTitle: "Private Offices & Corridors",
    title: "Private Office and Corridor Painting",
    seoTitle: "Private Office & Corridor Painting",
    metaDescription:
      "Private office and corridor painting in Dubai: individual rooms and shared walkways refreshed, planned around your working hours. Free quote.",
    tagline: "Individual rooms and shared walkways refreshed",
    quickAnswer:
      "Private office and corridor painting refreshes individual offices and the shared walkways between them. We plan around occupied rooms, protect furniture and floors, and work office by office so we can hand each one back quickly.",
    intro: [
      "Corridors take the most wear in an office: trolleys, bags and shoulders leave marks, and hands trace the walls near doors. Private offices are the opposite: quiet rooms where someone sits all day, so we paint them quickly and leave them odour-free.",
      "We paint office by office and corridor by corridor, working around occupied rooms and sensitive areas. We cover furniture and floors, prepare the walls, and clean and check each area before handing it back. For interiors, we recommend washable, low-odour emulsions that resist scuffs and suit high-traffic corridors. See [[office painting|/services/office-painting]]. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Scuffs and trolley marks along corridors",
      "Fingerprints and marks around doors and light switches",
      "Private offices with faded or marked walls",
      "A new occupant moving into an office",
      "A floor where individual offices and corridors need a consistent finish",
    ],
    scope: [
      { title: "Planning Room by Room", text: "We plan the order of offices and corridors around who is in, and agree timing with you." },
      { title: "Preparation", text: "We fill, sand and prime walls before painting." },
      { title: "Corridor Walls", text: "Corridor walls are painted with a washable finish that resists scuffs." },
      { title: "Private Offices", text: "We paint office walls and ceilings, with doors, frames and trims to match." },
      { title: "Protection", text: "We cover the furniture, equipment and floors throughout." },
      { title: "Clean and Hand Back", text: "We clean and check each office or section before we hand it back." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos of the offices and corridors and your working hours on WhatsApp." },
      { title: "Plan and Quote", description: "We agree the order and timing and confirm the price." },
      { title: "Paint in Turn", description: "We protect, prepare and paint each office and corridor section." },
      { title: "Check", description: "We check each area with you and clear up." },
    ],
    factors: [
      "The number of offices and the length of corridors",
      "The condition of the walls",
      "The finish chosen, such as washable",
      "Whether work is out of hours",
      "Whether doors and trims are included",
    ],
    faqs: [
      {
        question: "Can you paint private offices while staff are in?",
        answer:
          "Yes. We work in sections and office by office so teams can move rather than stop.",
      },
      {
        question: "What paint do you recommend for corridors?",
        answer:
          "For interiors, we recommend washable, low-odour emulsions that resist scuffs. We can advise on the best finish during the quotation.",
      },
      {
        question: "Will there be a paint smell afterwards?",
        answer:
          "Low-odour paint reduces it. We tell you the recommended drying time for the paint used.",
      },
      {
        question: "Do you paint doors and frames?",
        answer:
          "Yes. Door, frame and trim painting is part of our office painting.",
      },
      {
        question: "How much does private office and corridor painting cost?",
        answer:
          "It depends on the number of rooms, the length of corridors and the timing. We confirm the price before work starts.",
      },
    ],
    image: sp[2],
    related: ["commercial-maintenance", "commercial-painting", "wall-painting"],
  },
  {
    parent: "office-painting",
    slug: "pre-handover-office-repaint",
    cardTitle: "Pre-Handover Repaint",
    title: "Pre-Handover Office Repaint",
    seoTitle: "Pre-Handover Office Repaint",
    metaDescription:
      "Pre-handover office repaint in Dubai: offices repainted to a clean finish ahead of a handover or new lease, working to your date. Free quote.",
    tagline: "Offices repainted ahead of a handover or a new lease",
    quickAnswer:
      "A pre-handover office repaint repairs and repaints an office to a clean finish ahead of a lease handover or a new tenant. We work to your date, check the tenancy requirements with you, repair marks and damage and leave the space clean for inspection.",
    intro: [
      "At the end of an office lease the space often has to be returned in a specific condition, and a new tenant wants it fresh. Walls marked by shelving, fittings and partitions, and scuffed corridors, can be disputed at the handover, so it pays to deal with them beforehand.",
      "We ask what your lease requires and the handover date, walk the space and note the repairs, then repair and repaint to a clean finish. Your lease decides whether you need a full repaint, so check it first. We leave the property clean for the inspection. See [[move-out painting|/services/move-out-painting]] for residential handovers, and [[office painting|/services/office-painting]] for ongoing work. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
      "In Dubai, an office lease usually ends with a handover checklist from the landlord or the building's facilities team, and the inspection is often close to the final date, so the repaint has to fit around moving out furniture and IT. Most office towers also limit noisy or dusty work to set hours and ask for a work permit first, so we agree the dates with your facilities contact and provide the details the building needs.",
    ],
    signs: [
      "A lease ending and the office has to be returned",
      "Marks from removed shelving, partitions and fittings",
      "A new tenant taking over the space",
      "A landlord who has asked for a repaint",
      "Walls scuffed and faded after years of use",
    ],
    scope: [
      { title: "Lease and Date Check", text: "We ask what your lease requires and the handover date, so the scope matches." },
      { title: "Repairs", text: "We repair the holes, marks and cracks left by fittings and partitions before painting." },
      { title: "Walls and Ceilings", text: "Walls and ceilings that need it are repainted to a clean, even finish." },
      { title: "Doors, Frames and Trims", text: "We touch up or repaint doors, frames and skirting." },
      { title: "Colour Matching", text: "The colour is matched to the original as closely as we can, or you can confirm it with the landlord first." },
      { title: "Clean for Inspection", text: "We leave the space clean and ready for the handover inspection." },
    ],
    steps: [
      { title: "Send Photos and Date", description: "Send photos, the area and the handover date on WhatsApp." },
      { title: "Agree the Scope", description: "We walk the space, check the lease requirements with you and confirm the price." },
      { title: "Repair and Repaint", description: "Repairs and painting are completed to your date." },
      { title: "Hand Over", description: "We check the space with you and leave it clean." },
    ],
    factors: [
      "The floor area and the number of rooms",
      "The condition of the walls and repairs needed",
      "How close the handover date is",
      "Whether the whole office or only parts need repainting",
      "Colour matching to the original",
    ],
    faqs: [
      {
        question: "Can you repaint an office before handover?",
        answer:
          "Yes. We repaint to a clean finish ahead of a handover or new lease, working to your date.",
      },
      {
        question: "Do I have to repaint when the lease ends?",
        answer:
          "It depends on your lease and the condition of the walls. Check the agreement and the landlord's requirements first.",
      },
      {
        question: "Can you match the landlord's colour?",
        answer:
          "Yes. We repaint in the colour the landlord asks for, or match the existing office colour as closely as possible if none is specified.",
      },
      {
        question: "Can you do it out of hours?",
        answer:
          "Yes. We can work evenings or weekends where practical, subject to building rules.",
      },
      {
        question: "How much does a pre-handover repaint cost?",
        answer:
          "It depends on the area and condition. We confirm the scope and price before work starts.",
      },
      {
        question: "Do you fill holes left by shelving, screens and wall fixings?",
        answer:
          "Yes. We remove leftover plugs and fixings, fill and sand the holes and spot-prime them so they do not show through the new paint.",
      },
      {
        question: "How long does a pre-handover office repaint take?",
        answer:
          "It depends on the size of the office and how much repair the walls need. We give you a timeline with the quote so the work is finished before your handover inspection.",
      },
    ],
    image: sp[3],
    related: ["move-out-painting", "commercial-maintenance", "renovation-fit-out"],
  },
];
