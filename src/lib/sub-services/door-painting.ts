import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["door-painting"];

export const doorPaintingSubServices: SubServicePage[] = [
  {
    parent: "door-painting",
    slug: "interior-door-painting",
    cardTitle: "Interior Door Painting",
    title: "Interior Door Painting",
    seoTitle: "Interior Door Painting",
    metaDescription:
      "Interior door painting in Dubai: bedroom, bathroom and room doors sanded, primed and repainted for a smooth, lasting finish. Free quote.",
    tagline: "Bedroom, bathroom and room doors repainted",
    quickAnswer:
      "Interior door painting repaints bedroom, bathroom and room doors so they look fresh and stay that way. We remove or mask hardware, sand away the old finish, fill dents and prime before painting, and check each door for drips and missed edges.",
    intro: [
      "Interior doors collect fingerprints, knocks and scuffs, particularly around handles and at the bottom edge. They are often the first thing that looks worn in a room, even when the walls are fine. A quick coat over the top rarely lasts, because paint will not hold well over a shiny or dirty surface.",
      "We check the door material and the condition of the old finish, remove or mask the hardware, sand, fill dents and prime so the new coat sticks and looks smooth. Doors are checked for drips and missed edges before we finish. Frames and skirting can be painted to match; see [[frames and skirting painting|/services/door-painting/frames-skirting-painting]]. The full service is on our [[door painting|/services/door-painting]] page.",
      "Interior doors in Dubai homes are usually timber or MDF, and most sit in a constant stream of air-conditioned air that dries the finish and opens hairline cracks along panel joints. Bathroom doors also take steam on one side, so the bottom edge and joints swell or flake first. We seal every edge we can reach, including the bottom edge where the door comes off, so moisture does not get back under the new paint.",
    ],
    signs: [
      "Fingerprints, scuffs and marks around handles and edges",
      "Chipped, yellowed or peeling door paint",
      "Dents and scratches in the door surface",
      "A colour change to match a new scheme",
      "Doors that look worn compared with freshly painted walls",
    ],
    scope: [
      { title: "Checking the Doors", text: "We check the door material and the condition of the old finish." },
      { title: "Hardware", text: "We remove or mask the handles and fittings before sanding starts." },
      { title: "Sanding and Filling", text: "We sand the old finish and fill dents and chips." },
      { title: "Priming", text: "Surfaces are primed for good adhesion." },
      { title: "Painting", text: "Doors are painted in the coats needed for a smooth, even finish." },
      { title: "Final Check", text: "Doors are checked for drips and missed edges before we finish." },
    ],
    steps: [
      { title: "Send Photos and Number of Doors", description: "Send photos and the number of doors on WhatsApp, with the colour you want." },
      { title: "Quote", description: "We confirm the scope and price before work starts." },
      { title: "Prepare and Paint", description: "We remove or mask the hardware, then sand, prime and paint the doors." },
      { title: "Check", description: "We check each door with you and clean up." },
    ],
    factors: [
      "The number of doors and whether both sides are painted",
      "The door material and finish",
      "The condition of the old paint",
      "The colour change involved",
      "Whether frames and skirting are included",
    ],
    faqs: [
      {
        question: "Can you repaint doors without replacing them?",
        answer:
          "Yes. Repainting is often enough when doors are structurally sound. We sand, fill and prime before painting.",
      },
      {
        question: "Can you change the colour of my doors?",
        answer:
          "Yes. We prepare the surface so the new colour covers evenly.",
      },
      {
        question: "Do you paint frames and skirting too?",
        answer:
          "Yes. Frames, architraves and skirting can be painted at the same time, in the door colour or a contrasting one.",
      },
      {
        question: "Do the doors have to be taken off?",
        answer:
          "Not always. We confirm whether we paint them in place when we quote.",
      },
      {
        question: "How much does interior door painting cost?",
        answer:
          "It depends on the number of doors and their condition. We confirm the scope and price before work starts.",
      },
      {
        question: "What paint do you use on interior doors?",
        answer:
          "A hard-wearing door paint suited to the door's existing finish, in matt, satin or gloss. We confirm the finish and colour with you before we start, and use the same system on frames if they are included.",
      },
      {
        question: "How soon can the doors be used after painting?",
        answer:
          "Doors are usually dry to the touch within a few hours, but the paint keeps hardening for several days. Close them gently and avoid hanging anything on them for the first few days; we tell you the drying time for the paint we used.",
      },
    ],
    image: sp[0],
    related: ["carpentry", "painting", "locksmith"],
  },
  {
    parent: "door-painting",
    slug: "entrance-door-painting",
    cardTitle: "Entrance Door Painting",
    title: "Entrance Door Painting",
    seoTitle: "Entrance Door Painting",
    metaDescription:
      "Entrance door painting in Dubai: front and entrance doors refreshed, with sanding, priming and weather-suited finishes. Free quote.",
    tagline: "Front and entrance doors refreshed",
    quickAnswer:
      "Entrance door painting refreshes front and entrance doors, which take sun, dust and constant use. We check the material and condition, remove or mask hardware, sand, fill and prime, and paint with a finish suited to where the door is, inside or outside.",
    intro: [
      "The entrance door is the first thing visitors see and the part of the home that takes the most abuse: sun, heat, dust and daily handling. In Dubai, a door facing the sun fades and can peel quickly, and in a tower the corridor side takes scuffs from deliveries and trolleys.",
      "We check the door's material, its condition and whether it faces the sun, remove or mask the hardware, sand, fill and prime before painting. The finish is chosen to suit the exposure. Doors are checked for drips and missed edges. In towers, check with building management first, since the corridor side of an apartment door may be part of common areas. See [[interior door painting|/services/door-painting/interior-door-painting]] for the rest of the home. The full service is on our [[door painting|/services/door-painting]] page.",
    ],
    signs: [
      "A faded, chalking or peeling front door",
      "Scuffs and marks from deliveries and trolleys",
      "Scratches and dents around the lock and handle",
      "A colour change for the front of the home",
      "A door that looks worse than the rest of the property",
    ],
    scope: [
      { title: "Checking the Door", text: "We check the material, the old finish and how exposed the door is to sun." },
      { title: "Hardware", text: "We remove or mask the handles, locks and fittings before sanding starts." },
      { title: "Sanding and Filling", text: "We sand the old finish and fill dents and chips." },
      { title: "Priming", text: "Surfaces are primed for good adhesion." },
      { title: "Painting", text: "The door is painted in a finish suited to the exposure." },
      { title: "Final Check", text: "The door is checked for drips and missed edges before we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the door and tell us whether it faces the sun on WhatsApp." },
      { title: "Quote and Plan", description: "We confirm the scope and price and check building rules if needed." },
      { title: "Prepare and Paint", description: "We remove or mask the hardware, then sand, prime and paint the door." },
      { title: "Check", description: "We check the finish with you." },
    ],
    factors: [
      "The door material, such as wood or metal",
      "How exposed it is to sun and weather",
      "The condition of the old paint",
      "The colour chosen",
      "Whether the frame is included",
    ],
    faqs: [
      {
        question: "Can you repaint a front door without replacing it?",
        answer:
          "Yes. Repainting is often enough when the door is structurally sound. We sand, fill and prime before painting.",
      },
      {
        question: "Do you need building permission to paint an apartment door?",
        answer:
          "The corridor side may be part of a common area. Check with building management, and we plan around it.",
      },
      {
        question: "Can you change the colour of my entrance door?",
        answer:
          "Yes. We prepare and prime the entrance door where needed, so the new colour covers evenly and stands up to daily use.",
      },
      {
        question: "Do you paint the frame as well?",
        answer:
          "Yes. Frames and architraves are painted to match.",
      },
      {
        question: "How much does entrance door painting cost?",
        answer:
          "It depends on the door and its condition. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[1],
    related: ["locksmith", "exterior-painting", "carpentry"],
  },
  {
    parent: "door-painting",
    slug: "frames-skirting-painting",
    cardTitle: "Frames & Skirting Painting",
    title: "Frames and Skirting Painting",
    seoTitle: "Frames & Skirting Painting",
    metaDescription:
      "Door frame, architrave and skirting painting in Dubai: frames and skirting repainted to match, with clean, sharp edges. Free quote.",
    tagline: "Frames, architraves and skirting repainted to match",
    quickAnswer:
      "Frames and skirting painting repaints door frames, architraves and skirting boards so they match the doors and the walls. We sand, fill and prime, mask the edges and paint with clean, sharp lines at the wall and floor.",
    intro: [
      "Frames and skirting take the knocks: vacuum cleaners, shoes, furniture and doors pushed open. Chipped, yellowed or scuffed trim makes even freshly painted walls look tired, and it frames every room.",
      "We sand, fill dents and prime, mask the edges against walls and floors and paint with clean, sharp lines. We paint frames, architraves and skirting to match the doors. If you are also repainting the walls, doing both together gives the best result. See [[interior door painting|/services/door-painting/interior-door-painting]] and [[wall painting|/services/wall-painting]]. The full service is on our [[door painting|/services/door-painting]] page.",
    ],
    signs: [
      "Chipped, scuffed or yellowed skirting and frames",
      "Dents and scratches on trim",
      "A mismatch between doors, frames and skirting",
      "Paint splashed onto the trim during wall painting",
      "A property being refreshed or prepared for handover",
    ],
    scope: [
      { title: "Checking the Trim", text: "We check the condition of frames, architraves and skirting and what needs repairing." },
      { title: "Sanding and Filling", text: "We sand the old finish and fill dents and gaps." },
      { title: "Priming", text: "Surfaces are primed for good adhesion." },
      { title: "Masking", text: "Walls, floors and doors are masked for clean, sharp edges." },
      { title: "Painting", text: "Trim is painted to match the doors." },
      { title: "Final Check", text: "We check for drips and missed edges before we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the frames and skirting and the number of rooms on WhatsApp." },
      { title: "Quote", description: "We confirm the scope and price before work starts." },
      { title: "Prepare and Paint", description: "We sand, prime, mask and paint the trim." },
      { title: "Check", description: "We check each room with you and clean up." },
    ],
    factors: [
      "The number of rooms and the length of skirting",
      "The number of frames and architraves",
      "The condition of the old finish",
      "Whether walls and doors are painted at the same time",
      "The colour chosen",
    ],
    faqs: [
      {
        question: "Do you paint frames and skirting too?",
        answer:
          "Yes. Frames, architraves and skirting are painted to match the doors.",
      },
      {
        question: "Can you paint skirting without repainting the walls?",
        answer:
          "Yes. We mask the walls for clean lines. Doing both together can give the best result.",
      },
      {
        question: "Can you change the colour?",
        answer:
          "Yes. Frames and skirting can be repainted in a new colour, either to match the doors or to contrast with them.",
      },
      {
        question: "Will the floor be protected?",
        answer:
          "Yes. We mask and cover floors, and clean up when we finish.",
      },
      {
        question: "How much does frames and skirting painting cost?",
        answer:
          "It depends on the length of trim and its condition. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[2],
    related: ["wall-painting", "carpentry", "move-out-painting"],
  },
  {
    parent: "door-painting",
    slug: "cabinet-front-painting",
    cardTitle: "Cabinet Front Painting",
    title: "Cabinet Front Painting",
    seoTitle: "Cabinet Front Painting",
    metaDescription:
      "Cabinet front painting in Dubai: kitchen and wardrobe cabinet doors and fronts given a new finish, with preparation and priming. Free quote.",
    tagline: "Cabinet doors and fronts given a new finish",
    quickAnswer:
      "Cabinet front painting gives kitchen and wardrobe cabinet doors and fronts a new finish. We remove or mask hardware, degrease and sand the surface, fill and prime, and paint so the finish bonds well and looks even. It suits sound cabinets that look dated or worn.",
    intro: [
      "Kitchen cabinet fronts are among the hardest surfaces to paint well: people handle them daily, they face grease and steam, and they sit at eye level. Without proper cleaning and preparation, the new paint peels at the edges and handles.",
      "We check the cabinet material, remove or mask the hardware, degrease and sand the surface, fill and prime, then paint. We can repaint cabinet doors and fronts after preparing them. If the doors or carcasses are damaged, they may need a repair first; see [[cabinet and wardrobe repair|/services/carpentry/cabinet-wardrobe-repair]]. For a smoother, sprayed finish, see [[door and cabinet spraying|/services/spray-painting/door-cabinet-spraying]]. The full service is on our [[door painting|/services/door-painting]] page.",
    ],
    signs: [
      "Dated, chipped or discoloured cabinet fronts",
      "Grease marks and wear around handles",
      "Sound cabinets that look tired",
      "A colour change for a kitchen or wardrobe",
      "A property being refreshed without replacing the cabinets",
    ],
    scope: [
      { title: "Checking the Cabinets", text: "We check the material and the condition of the fronts and whether repainting suits them." },
      { title: "Hardware", text: "We remove or mask the handles and hinges before sanding starts." },
      { title: "Degreasing and Sanding", text: "We clean off grease and sand the old finish so the new coat bonds." },
      { title: "Filling and Priming", text: "We fill dents and prime surfaces so the paint adheres well." },
      { title: "Painting", text: "Fronts are painted in the coats needed for an even finish." },
      { title: "Final Check", text: "We check for drips and missed edges before we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the cabinets and the number of fronts on WhatsApp, with the colour you want." },
      { title: "Quote", description: "We confirm the scope and price before work starts." },
      { title: "Prepare and Paint", description: "We remove or mask the hardware, then clean, sand, prime and paint the fronts." },
      { title: "Check", description: "We check the finish with you and clean up." },
    ],
    factors: [
      "The number and size of cabinet fronts",
      "The material and the condition of the old finish",
      "The amount of grease and wear",
      "The colour change involved",
      "Whether doors are painted in place or taken away",
    ],
    faqs: [
      {
        question: "Do you paint cabinet fronts?",
        answer:
          "Yes. We can repaint cabinet doors and fronts after preparing them.",
      },
      {
        question: "Will the paint peel?",
        answer:
          "Preparation decides this. We degrease, sand and prime so the paint bonds well, and tell you if a surface is a poor candidate.",
      },
      {
        question: "Can you change the colour of my kitchen cabinets?",
        answer:
          "Yes. Cabinet fronts are degreased, sanded and primed so the new colour bonds and covers evenly.",
      },
      {
        question: "Is spraying better than brushing for cabinets?",
        answer:
          "Spraying can give a smoother finish on flat fronts, but brushing or rolling is often better in tight spaces, and we will say so.",
      },
      {
        question: "How much does cabinet front painting cost?",
        answer:
          "It depends on the number and size of fronts and their condition. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[3],
    related: ["spray-painting", "carpentry", "handyman"],
  },
];
