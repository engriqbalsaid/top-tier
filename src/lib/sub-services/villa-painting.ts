import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["villa-painting"];

export const villaPaintingSubServices: SubServicePage[] = [
  {
    parent: "villa-painting",
    slug: "villa-interior-repaint",
    cardTitle: "Villa Interior Repaint",
    title: "Villa Interior Repaint",
    seoTitle: "Villa Interior Repaint",
    metaDescription:
      "Villa interior repaint in Dubai: every room painted in one planned job, with the room order agreed so the household can keep living there. Free quote.",
    tagline: "Every room painted in one planned job",
    quickAnswer:
      "A villa interior repaint paints every room as one planned project. We walk the villa to note high walls, staircases and special areas, agree the order of rooms so the household can keep living there, repair and prime the walls, and inspect the finish room by room with you.",
    intro: [
      "A villa has more rooms, bigger rooms and more awkward spaces than an apartment, so planning counts: the order of rooms, the access equipment for high walls and stairs, and where the furniture goes while we paint each room. Without a plan, the job drags on and disrupts the household for longer than necessary.",
      "We walk the villa, list the rooms and any high areas, agree the order with you and protect furniture and floors. We repair, sand and prime the walls before painting. For double-height areas, see [[double-height and staircase painting|/services/villa-painting/double-height-staircase-painting]]. The full service is on our [[villa painting|/services/villa-painting]] page.",
    ],
    signs: [
      "A villa that has not been repainted for several years",
      "Scuffs, marks and fading across many rooms",
      "A move into a new villa or a refresh before moving in",
      "A change of colour scheme throughout",
      "A villa being prepared for letting or sale",
    ],
    scope: [
      { title: "Villa Walk-Through", text: "We walk the villa and note the rooms, high walls, staircases and exterior areas to include." },
      { title: "Room Order", text: "We agree the order of rooms so the household can keep living in the villa." },
      { title: "Repairs and Preparation", text: "We repair, sand and prime walls before painting." },
      { title: "Walls and Ceilings", text: "Walls and ceilings in every room are painted in the number of coats needed for even coverage." },
      { title: "Doors, Frames and Skirting", text: "Doors, frames and skirting can be included for sharp edges." },
      { title: "Protection and Inspection", text: "We cover the furniture and floors throughout, and we inspect each room with you." },
    ],
    steps: [
      { title: "Send Photos and Details", description: "Send photos and the number of rooms on WhatsApp, with the villa size." },
      { title: "Walk-Through and Quote", description: "We visit, plan the room order and confirm the price." },
      { title: "Paint Room by Room", description: "We protect, prepare and paint each room in turn." },
      { title: "Inspect", description: "We inspect each room with you and clean up." },
    ],
    factors: [
      "The number and size of rooms",
      "High walls, stairs and double-height areas",
      "The condition of the walls",
      "Whether the exterior or boundary is included",
      "The paint and finish chosen",
    ],
    faqs: [
      {
        question: "Can you paint while we are living in the villa?",
        answer:
          "Yes. We agree the order of rooms so the household can keep living there.",
      },
      {
        question: "How long does a villa repaint take?",
        answer:
          "It depends on the size, the condition of the walls and drying times. A villa takes longer than an apartment, and we confirm the timeline in the quotation.",
      },
      {
        question: "Do you paint both inside and outside the villa?",
        answer:
          "Yes. We can combine interior and exterior work in one visit schedule.",
      },
      {
        question: "Can you match our existing colours?",
        answer:
          "Yes. We can match the colours already in the villa room by room, or help you choose a new palette for the whole house.",
      },
      {
        question: "How much does a villa interior repaint cost?",
        answer:
          "It depends on the size, condition and paint. We provide a clear quotation before work starts.",
      },
    ],
    image: sp[0],
    related: ["painting", "wall-painting", "villa-maintenance"],
  },
  {
    parent: "villa-painting",
    slug: "double-height-staircase-painting",
    cardTitle: "Double-Height & Staircase Painting",
    title: "Double-Height and Staircase Painting",
    seoTitle: "Double-Height & Staircase Painting",
    metaDescription:
      "Double-height and staircase painting in Dubai villas: high walls, stairwells and landings painted with proper access equipment. Free quote.",
    tagline: "High walls, stairwells and landings painted with proper access",
    quickAnswer:
      "Double-height and staircase painting covers the high walls, stairwells, landings and voids in a villa that need special access. We agree the access method in advance, protect stairs and floors and prepare and paint the walls so the finish is even from top to bottom.",
    intro: [
      "The most prominent walls in a villa are often the hardest to reach: the double-height entrance, the stairwell and the landing. They need access equipment and careful work, and the lighting makes every flaw visible, because people see these walls from both below and above.",
      "We visit to see the heights and access, agree how we will do the work, protect stairs and floors and prepare the walls before painting. We check the finish from different angles with you. See [[villa interior repaint|/services/villa-painting/villa-interior-repaint]] for the rooms of the villa. The full service is on our [[villa painting|/services/villa-painting]] page.",
    ],
    signs: [
      "A double-height entrance or living room with marked or faded walls",
      "A stairwell with scuffs and hand marks",
      "A landing or void that has not been painted in years",
      "Cracks at high ceiling joints",
      "A villa being repainted where the high walls were left out before",
    ],
    scope: [
      { title: "Height and Access Review", text: "We check wall heights, stairs and voids and agree the access method before quoting." },
      { title: "Protection of Stairs and Floors", text: "We cover the stairs, banisters, floors and furniture throughout." },
      { title: "High-Wall Preparation", text: "We repair, sand and prime the high walls like any other wall." },
      { title: "Staircase and Landing Painting", text: "We paint stairwell walls, landings and balustrades, with clean lines at the steps and handrails." },
      { title: "Double-Height Walls and Ceilings", text: "Tall walls and high ceilings are painted for an even finish from top to bottom." },
      { title: "Inspection", text: "We inspect the finish with you from different angles and in different light." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the double-height areas and staircase on WhatsApp." },
      { title: "Review Access and Quote", description: "We review heights and access and confirm the price." },
      { title: "Prepare and Paint", description: "We protect, prepare and paint the areas using the agreed access." },
      { title: "Inspect and Clean Up", description: "We inspect the walls with you and clear up." },
    ],
    factors: [
      "The height of the walls and the type of access needed",
      "The size of the stairwell and landings",
      "The condition of the walls",
      "Whether other rooms are included",
      "The paint and finish chosen",
    ],
    faqs: [
      {
        question: "Can you paint double-height walls and staircases?",
        answer:
          "Yes. We plan the access for high walls, stairwells and landings in advance and protect stairs and floors.",
      },
      {
        question: "Do high walls cost more?",
        answer:
          "They often take more time and need access equipment, which affects the price. We confirm it in the quotation.",
      },
      {
        question: "Can you do this while we live in the villa?",
        answer:
          "Yes. We plan the work so the household can keep using the villa, with the stairs protected.",
      },
      {
        question: "Can you repair cracks at high ceiling joints?",
        answer:
          "Yes. We repair and prepare high walls in the same way as others, and tell you about any cracks that look more than cosmetic.",
      },
      {
        question: "How much does double-height and staircase painting cost?",
        answer:
          "It depends on the heights, access and condition of the walls. We confirm the price before work starts.",
      },
    ],
    image: sp[1],
    related: ["painting", "villa-maintenance", "wall-painting"],
  },
];
