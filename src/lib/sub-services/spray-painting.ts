import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["spray-painting"];

export const sprayPaintingSubServices: SubServicePage[] = [
  {
    parent: "spray-painting",
    slug: "door-cabinet-spraying",
    cardTitle: "Door & Cabinet Spraying",
    title: "Door and Cabinet Spraying",
    seoTitle: "Door & Cabinet Spraying",
    metaDescription:
      "Door and cabinet spraying in Dubai: smooth, even coats on doors, frames and cabinet fronts, with sanding, priming and masking. Free quote.",
    tagline: "Smooth, even coats on doors, frames and cabinet fronts",
    quickAnswer:
      "Door and cabinet spraying gives doors, frames and cabinet fronts a smooth, even finish with no brush marks. We sand and prime the surface, mask everything that should stay clean, spray the coats and check the finish in good light.",
    intro: [
      "Doors and cabinet fronts show brush and roller marks more than almost any other surface, because they are flat, close to eye level and handled daily. Spraying can lay a smoother coat, and it reaches the edges and mouldings of panelled doors that a brush can leave streaky.",
      "Spraying needs preparation: we sand the old finish, fill dents and prime the surface so the coat bonds well. Overspray travels, so we mask and cover everything that should stay clean, and we may spray in a prepared area or on site depending on the job. We advise whether spraying, brushing or rolling suits your doors. See [[door painting|/services/door-painting]] for the brush-and-roller option. The full service is on our [[spray painting|/services/spray-painting]] page.",
    ],
    signs: [
      "Doors and cabinet fronts with visible brush marks or drips",
      "Panelled doors with mouldings that are hard to paint neatly",
      "Kitchen cabinets that look tired but are structurally sound",
      "A wish for a smooth, factory-like finish",
      "Several doors or cabinets to refinish in a consistent colour",
    ],
    scope: [
      { title: "Assessing the Surface", text: "We check the material and condition of the doors or cabinets and whether spraying suits them." },
      { title: "Sanding and Filling", text: "We sand the old finish and fill dents and gaps." },
      { title: "Priming", text: "We prime the surface so the sprayed coat bonds well." },
      { title: "Masking and Protection", text: "We mask or cover the hardware, walls, floors and furniture before spraying." },
      { title: "Spraying", text: "Coats are sprayed for a smooth, even finish, with colour advice if you need it." },
      { title: "Inspection", text: "The finish is inspected in good light for runs and missed edges before we finish." },
    ],
    steps: [
      { title: "Send Photos and Sizes", description: "Send photos and the number of doors or cabinets on WhatsApp, with the colour you have in mind." },
      { title: "Choose the Method and Quote", description: "We confirm whether spraying suits the job and confirm the price." },
      { title: "Prepare and Mask", description: "We sand and prime the surfaces and mask the surroundings." },
      { title: "Spray and Inspect", description: "We spray the coats and check the finish with you." },
    ],
    factors: [
      "The number of doors, frames and cabinet fronts",
      "The material and condition of the surfaces",
      "The colour change involved",
      "Whether pieces are sprayed on site or taken away",
      "The amount of masking needed around them",
    ],
    faqs: [
      {
        question: "Can you spray paint kitchen cabinets or doors?",
        answer:
          "Yes. We prepare, prime and spray doors and cabinet fronts, and can advise on a colour.",
      },
      {
        question: "Is spray painting better than brushing or rolling?",
        answer:
          "For large flat surfaces and detailed pieces it can give a smoother finish. For small areas or tight spaces, brushing or rolling is often better, and we will say so.",
      },
      {
        question: "Do you protect my furniture and floors?",
        answer:
          "Yes. Overspray travels, so we mask and cover everything that should stay clean before spraying.",
      },
      {
        question: "Do the doors need to be removed?",
        answer:
          "It depends on the job. We tell you whether we spray on site or take pieces away when we quote.",
      },
      {
        question: "How much does door and cabinet spraying cost?",
        answer:
          "It depends on the number of pieces and their condition. We confirm the method, scope and price before work starts.",
      },
    ],
    image: sp[0],
    related: ["door-painting", "carpentry", "painting"],
  },
  {
    parent: "spray-painting",
    slug: "wall-ceiling-spraying",
    cardTitle: "Wall & Ceiling Spraying",
    title: "Wall and Ceiling Spraying",
    seoTitle: "Wall & Ceiling Spraying",
    metaDescription:
      "Wall and ceiling spraying in Dubai: large interior surfaces coated evenly, with full masking and preparation. Free quote.",
    tagline: "Large interior surfaces coated evenly",
    quickAnswer:
      "Wall and ceiling spraying coats large, mostly flat interior surfaces quickly and evenly, which suits empty properties, big rooms and high ceilings. It needs thorough masking because overspray travels, so we cover everything that should stay clean, prepare the surfaces and check the finish.",
    intro: [
      "On big, clear surfaces, such as an empty apartment, a large open room or a high ceiling, spraying applies paint faster and more evenly than a roller. It works best where we can empty and mask the space, because fine mist reaches everywhere in a room.",
      "We check whether the surface and surroundings suit spraying, and say so if brushing or rolling would be better. We mask everything that should stay clean before spraying, sand and prime the surfaces so the coat bonds well, and inspect the finish in good light before we call it done. See [[wall painting|/services/wall-painting]] and [[apartment painting|/services/apartment-painting]] for the conventional route. The full service is on our [[spray painting|/services/spray-painting]] page.",
    ],
    signs: [
      "An empty apartment or villa that needs a full repaint",
      "Large rooms or open spaces with high ceilings",
      "Large flat ceilings that show roller marks",
      "A fit-out where all surfaces are accessible",
      "A job where speed and an even finish matter",
    ],
    scope: [
      { title: "Suitability Check", text: "We check whether the surface and surroundings suit spraying, and say so if brushing or rolling is better." },
      { title: "Preparation", text: "We fill, sand and prime the walls and ceilings so the coat bonds well." },
      { title: "Masking and Protection", text: "We mask windows, floors, fittings and everything else that should stay clean before spraying." },
      { title: "Spraying", text: "Walls and ceilings are sprayed in coats for an even finish." },
      { title: "Cutting In and Touch-Ups", text: "We finish the edges and corners by brush where needed for clean lines." },
      { title: "Inspection", text: "We inspect the finish in good light before we call it done." },
    ],
    steps: [
      { title: "Send Photos and Sizes", description: "Send photos and the room sizes on WhatsApp, and tell us whether you can empty the space." },
      { title: "Choose the Method and Quote", description: "We confirm whether spraying suits it and confirm the price." },
      { title: "Prepare and Mask", description: "We prepare the surfaces and mask the surroundings." },
      { title: "Spray and Inspect", description: "We spray and check the walls and ceilings with you." },
    ],
    factors: [
      "The size of the area and the ceiling height",
      "Whether you can empty the space",
      "The amount of masking needed",
      "The condition of the surfaces",
      "The paint and finish chosen",
    ],
    faqs: [
      {
        question: "What can be spray-painted?",
        answer:
          "Walls, ceilings, doors, cabinets, railings, gates and many metal or wooden items. We check the surface first to confirm spraying suits it.",
      },
      {
        question: "Can you spray an occupied apartment?",
        answer:
          "Spraying works best in empty or emptied spaces. Tell us the situation, and we advise whether rolling is better.",
      },
      {
        question: "Do you protect furniture and floors?",
        answer:
          "Yes. Before a room is sprayed, floors, windows and fittings are masked and furniture is covered or moved out, because overspray travels.",
      },
      {
        question: "Is the finish better than rolling?",
        answer:
          "On large flat surfaces it can be smoother and more even. For small areas rolling or brushing can be better, and we will say so.",
      },
      {
        question: "How much does wall and ceiling spraying cost?",
        answer:
          "It depends on the area, the masking and the condition. We confirm the method, scope and price before work starts.",
      },
    ],
    image: sp[1],
    related: ["wall-painting", "apartment-painting", "villa-painting"],
  },
  {
    parent: "spray-painting",
    slug: "railing-metalwork-spraying",
    cardTitle: "Railing & Metalwork Spraying",
    title: "Railing and Metalwork Spraying",
    seoTitle: "Railing & Metalwork Spraying",
    metaDescription:
      "Railing and metalwork spraying in Dubai: gates, railings and metal frames prepared and repainted, with rust and loose paint treated first. Free quote.",
    tagline: "Gates, railings and metal frames repainted",
    quickAnswer:
      "Railing and metalwork spraying repaints gates, railings and metal frames by spraying, which reaches bars, bends and joins that a brush struggles with. We treat rust and loose paint first, prime and mask the surroundings, then spray the coats.",
    intro: [
      "Metal outdoors in Dubai takes sun, heat, humidity and sand, and bare or rusting metal gets worse quickly. Gates and railings are also fiddly shapes: many bars, bends and joins that are slow to brush and leave drips and gaps.",
      "We assess the metal, remove loose paint and rust, sand and prime so the new coat bonds, mask the surroundings because overspray travels, and spray the coats. We advise whether spraying is the right choice for your gate or railing, or whether brushing is better in a tight spot. See [[steel frame and railing painting|/services/industrial-painting/steel-frame-railing-painting]] for larger industrial work. The full service is on our [[spray painting|/services/spray-painting]] page.",
    ],
    signs: [
      "Rust spots or flaking paint on gates and railings",
      "Faded or chalking paint on metal frames",
      "Railings with many bars that are hard to brush",
      "A change of colour for gates or balcony railings",
      "Metalwork that has not been repainted for years",
    ],
    scope: [
      { title: "Assessing the Metal", text: "We check the condition of the metal, the rust and the old coating." },
      { title: "Rust and Loose Paint Treatment", text: "We remove or treat the rust and loose paint before coating." },
      { title: "Sanding and Priming", text: "We sand and prime the surface so the new coat bonds well." },
      { title: "Masking and Protection", text: "We mask or cover walls, floors, glass and anything else that should stay clean." },
      { title: "Spraying", text: "Gates, railings and frames are sprayed in coats for an even finish." },
      { title: "Inspection", text: "We inspect the finish in good light before we call it done." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the gates, railings or frames and the approximate lengths on WhatsApp." },
      { title: "Choose the Method and Quote", description: "We confirm whether spraying suits it and confirm the price." },
      { title: "Prepare and Mask", description: "We treat the rust, prime the metal and mask the surroundings." },
      { title: "Spray and Inspect", description: "We spray and check the metalwork with you." },
    ],
    factors: [
      "The length and number of gates, railings and frames",
      "The amount of rust and the condition of the old coating",
      "The amount of masking needed nearby",
      "The colour and coating chosen",
      "Whether we can remove the pieces or must spray them in place",
    ],
    faqs: [
      {
        question: "Can you spray paint gates and railings?",
        answer:
          "Yes. We can prepare and spray gates, railings and metal frames, and we treat rust and loose paint before coating.",
      },
      {
        question: "Do you remove rust first?",
        answer:
          "Yes. We treat rust and loose paint before applying new paint, because paint will not hold over them.",
      },
      {
        question: "Will overspray damage nearby surfaces?",
        answer:
          "Overspray travels, so we mask and cover everything that should stay clean before spraying.",
      },
      {
        question: "Is spraying better than brushing for railings?",
        answer:
          "Often for many-barred shapes. In tight spots brushing can be better, and we will say so.",
      },
      {
        question: "How much does railing and metalwork spraying cost?",
        answer:
          "It depends on the length, the rust and the masking. We confirm the method, scope and price before work starts.",
      },
    ],
    image: sp[2],
    related: ["industrial-painting", "exterior-painting", "aluminium-glass"],
  },
  {
    parent: "spray-painting",
    slug: "furniture-joinery-spraying",
    cardTitle: "Furniture & Joinery Spraying",
    title: "Furniture and Joinery Spraying",
    seoTitle: "Furniture & Joinery Spraying",
    metaDescription:
      "Furniture and joinery spraying in Dubai: built-in and loose joinery given a refreshed finish, with preparation and masking. Free quote.",
    tagline: "Built-in and loose joinery given a refreshed finish",
    quickAnswer:
      "Furniture and joinery spraying refreshes the finish on built-in joinery and loose furniture, such as wardrobes, shelving and tables, with smooth coats and no brush marks. We assess whether the piece suits spraying, prepare and prime it and mask the surroundings or spray it elsewhere.",
    intro: [
      "Sound furniture and joinery often outlive their finish: a wardrobe that is solid but dated, built-in shelving with chipped paint, a marked table. Respraying can bring them up to date for far less than replacement, and a brush can't easily match the smooth finish.",
      "We check the piece, its material and its condition, and whether spraying suits it. We sand and prime the surfaces, remove or mask the hardware, and spray in coats, either on site with masking or in a controlled area. If the piece is better replaced or repaired first, we say so. See [[carpentry|/services/carpentry]] for repairs before refinishing. The full service is on our [[spray painting|/services/spray-painting]] page.",
      "Many Dubai homes and offices have fitted wardrobes, kitchen cabinets and TV units in MDF with a sprayed lacquer, often called duco, because it gives a smooth, even colour. Duco chips at edges and around handles over time, and as long as the boards underneath are sound it can be resprayed in the same or a new colour without removing the units.",
    ],
    signs: [
      "Built-in wardrobes or shelving with a worn or dated finish",
      "Loose furniture that is sound but marked or chipped",
      "A wish to change the colour of joinery",
      "Several pieces to match in one colour",
      "Joinery in a property being refreshed or let",
    ],
    scope: [
      { title: "Piece Assessment", text: "We check the material, condition and suitability of each piece for spraying." },
      { title: "Repairs", text: "We repair small damage and fill dents, and refer larger repairs to our carpenters." },
      { title: "Sanding and Priming", text: "We sand the old finish and prime the piece so the coat bonds well." },
      { title: "Hardware and Masking", text: "We remove or mask handles and fittings and protect the surroundings." },
      { title: "Spraying", text: "Coats are sprayed for a smooth, even finish, on site or in a controlled area." },
      { title: "Inspection", text: "The finish is inspected in good light before we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the pieces and the colour you want on WhatsApp." },
      { title: "Assess and Quote", description: "We confirm whether spraying suits each piece and confirm the price." },
      { title: "Prepare and Mask", description: "We repair, sand, prime and mask the pieces." },
      { title: "Spray and Inspect", description: "We spray and check the pieces with you." },
    ],
    factors: [
      "The number, size and type of pieces",
      "The material, such as wood or laminate",
      "The condition and repairs needed",
      "The colour change involved",
      "Whether pieces are sprayed on site or taken away",
    ],
    faqs: [
      {
        question: "What can be spray-painted?",
        answer:
          "Furniture and joinery such as wardrobes, cabinets, tables, shelving and doors, in wood or metal. We check the surface first to confirm spraying suits it.",
      },
      {
        question: "Can you spray built-in wardrobes?",
        answer:
          "Often, with masking and preparation. We check the material and the surroundings before confirming.",
      },
      {
        question: "Will it chip or peel?",
        answer:
          "Preparation decides this. We sand and prime so the coat bonds well, and tell you if a surface is a poor candidate.",
      },
      {
        question: "Can you change the colour?",
        answer:
          "Yes. The piece is cleaned, sanded and primed where needed so the sprayed colour covers evenly.",
      },
      {
        question: "How much does furniture and joinery spraying cost?",
        answer:
          "It depends on the number and size of pieces and their condition. We confirm the method, scope and price before work starts.",
      },
      {
        question: "What is duco painting?",
        answer:
          "Duco is a sprayed lacquer finish, widely used in the UAE on MDF wardrobes, cabinets and doors. It is built up in several coats with sanding in between, for a smooth surface in matt, satin or gloss.",
      },
      {
        question: "Is there a smell when you spray indoors?",
        answer:
          "Spray coatings give off fumes while they dry, so we mask and ventilate the room, and for large pieces we may suggest spraying them in a controlled area instead. We tell you how long to keep the room aired before using it.",
      },
    ],
    image: sp[3],
    related: ["carpentry", "door-painting", "furniture-assembly"],
  },
];
