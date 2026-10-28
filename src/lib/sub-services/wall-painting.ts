import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["wall-painting"];

export const wallPaintingSubServices: SubServicePage[] = [
  {
    parent: "wall-painting",
    slug: "feature-wall-painting",
    cardTitle: "Feature Wall Painting",
    title: "Feature Wall Painting",
    seoTitle: "Feature Wall Painting",
    metaDescription:
      "Feature wall painting in Dubai: one accent wall in a new colour, with crack filling, priming and clean masked edges. Free quote.",
    tagline: "An accent wall in a new colour",
    quickAnswer:
      "Feature wall painting gives one wall a new colour so it becomes the focal point of a room. We look at the wall in daylight, fill and sand marks, prime, mask clean edges at the ceiling and corners and apply the colour in as many coats as needed for even coverage.",
    intro: [
      "A single wall in a stronger colour changes a room without the cost of a full repaint. The wall behind a bed, sofa or dining table is the usual choice. The risk is that a strong colour exposes every flaw and ragged edge in the wall, so preparation and masking matter more than they do for a plain white wall.",
      "We check the wall, fill and sand cracks and dents, prime, mask the edges and apply the colour. We can help you choose the colour or match one you already have in mind. For decorative effects and more than one accent wall, see [[decorative and feature walls|/services/painting/decorative-feature-walls]]. The full service is on our [[wall painting|/services/wall-painting]] page.",
    ],
    signs: [
      "A plain room that needs a focal point",
      "A wall behind a bed, sofa or TV that could frame the space",
      "A marked wall you are repainting anyway",
      "A wish to try a bolder colour without repainting the whole room",
      "A studio or small room that needs visual interest",
    ],
    scope: [
      { title: "Wall Inspection", text: "We look at the wall in daylight to judge marks and unevenness." },
      { title: "Preparation", text: "Cracks and dents are filled, the surface is sanded and primed." },
      { title: "Colour Choice", text: "We help you choose a colour that works with the room, or match a colour you have." },
      { title: "Clean Masking", text: "Edges at the ceiling, corners and skirting are masked so lines stay sharp." },
      { title: "Painting", text: "The colour is applied in the number of coats needed for even coverage." },
      { title: "Protection and Clean-Up", text: "Furniture and floors are covered, and we clean up afterwards." },
    ],
    steps: [
      { title: "Send a Photo", description: "Send a photo of the wall and room on WhatsApp, with any colour ideas." },
      { title: "Choose the Colour and Quote", description: "We advise on colour and confirm the price." },
      { title: "Prepare and Paint", description: "The wall is prepared, masked and painted." },
      { title: "Check", description: "We walk the wall with you before we leave." },
    ],
    factors: [
      "The size and height of the wall",
      "The colour chosen and the coats needed",
      "The condition of the wall",
      "Whether the wall needs crack repair first",
      "Whether other walls are also being painted",
    ],
    faqs: [
      {
        question: "Can you paint just one wall?",
        answer:
          "Yes. We paint a single wall, a feature wall or a full room, with the same preparation.",
      },
      {
        question: "Which wall should be the feature wall?",
        answer:
          "Usually the wall you see first or the one behind a bed, sofa or TV. We can advise when we see the room.",
      },
      {
        question: "Can you help me choose a colour?",
        answer:
          "Yes. We can help you choose a colour, or match one you already have.",
      },
      {
        question: "Will a strong colour need more coats?",
        answer:
          "Often yes. We apply the number of coats needed for even coverage.",
      },
      {
        question: "How much does feature wall painting cost?",
        answer:
          "It depends on the size of the wall and its condition. We confirm the price before work starts.",
      },
    ],
    image: sp[0],
    related: ["painting", "apartment-painting", "studio-painting"],
  },
  {
    parent: "wall-painting",
    slug: "single-wall-repaint",
    cardTitle: "Single Wall Repaint",
    title: "Single Wall Repaint",
    seoTitle: "Single Wall Repaint",
    metaDescription:
      "Single wall repaint in Dubai: a damaged or stained wall repaired and repainted, with the colour matched to the rest of the room. Free quote.",
    tagline: "A damaged or stained wall repainted",
    quickAnswer:
      "A single wall repaint repairs and repaints one damaged, stained or scuffed wall without repainting the whole room. We repair the damage, prime and repaint the wall and match the existing colour, usually painting the full wall so there is no visible patch.",
    intro: [
      "When one wall is stained by a leak, scuffed by furniture or damaged by removed fixings, a full repaint of the room feels excessive. The catch is matching: a new coat of the same colour often looks different from paint that has aged, so a patch in the middle of a wall can stand out.",
      "For this reason we usually repaint the whole wall, from corner to corner, rather than a patch, which hides the difference. We repair marks and cracks, prime and match the existing colour as closely as we can. If a match is not possible, we tell you and suggest options. See [[wall repair and crack filling|/services/painting/wall-repair-crack-filling]] and [[crack and patch repair|/services/wall-painting/crack-patch-repair]]. The full service is on our [[wall painting|/services/wall-painting]] page.",
    ],
    signs: [
      "One wall stained by water, grease or smoke",
      "Scuffs, scratches or marks from furniture and traffic",
      "Holes from removed shelves, TVs or fittings",
      "A wall with peeling or bubbling paint",
      "A patch repair that did not blend in",
    ],
    scope: [
      { title: "Wall Assessment", text: "We look at the wall in daylight to see the damage and the condition of the surrounding paint." },
      { title: "Repairs", text: "Holes, cracks and dents are filled and sanded, and stains are sealed so they do not show through." },
      { title: "Priming", text: "The repaired wall is primed so paint absorbs evenly." },
      { title: "Colour Matching", text: "We match the existing colour as closely as we can, and tell you if an exact match is difficult." },
      { title: "Full Wall Repaint", text: "The wall is painted corner to corner so there is no visible patch." },
      { title: "Protection and Clean-Up", text: "Furniture and floors are covered, and we clean up afterwards." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the wall and the damage on WhatsApp." },
      { title: "Assess and Quote", description: "We assess the wall, discuss the colour match and confirm the price." },
      { title: "Repair and Repaint", description: "The wall is repaired, primed and repainted." },
      { title: "Check", description: "We check the finish with you in daylight." },
    ],
    factors: [
      "The size of the wall",
      "The type and extent of damage",
      "How well the existing colour can be matched",
      "Whether the stain has an unresolved cause, such as a leak",
      "Whether adjacent walls need touching up",
    ],
    faqs: [
      {
        question: "Will a patch repair match the rest of the wall?",
        answer:
          "Often not exactly, which is why we usually repaint the whole wall corner to corner. We match the existing colour as closely as we can.",
      },
      {
        question: "Can you repaint one wall without doing the room?",
        answer:
          "Yes. A single wall can be repaired and repainted, though if the surrounding paint is very old, the difference may show. We advise when we see it.",
      },
      {
        question: "What if the stain keeps coming back?",
        answer:
          "A recurring stain usually points to a leak or damp that needs fixing first. We tell you if we suspect this.",
      },
      {
        question: "Do you supply the paint?",
        answer:
          "We can supply suitable paint as part of the quotation, or work with paint you have chosen.",
      },
      {
        question: "How much does a single wall repaint cost?",
        answer:
          "It depends on the size of the wall and the repairs needed. We confirm the price before work starts.",
      },
    ],
    image: sp[1],
    related: ["painting", "leak-detection", "apartment-painting"],
  },
  {
    parent: "wall-painting",
    slug: "room-wall-painting",
    cardTitle: "Room Wall Painting",
    title: "Room Wall Painting",
    seoTitle: "Room Wall Painting",
    metaDescription:
      "Room wall painting in Dubai: all the walls of a room prepared and painted, with cracks filled, edges masked and furniture protected. Free quote.",
    tagline: "All walls in one room painted",
    quickAnswer:
      "Room wall painting repaints all the walls of one room with the preparation that makes the new paint look even: filling cracks and dents, sanding, priming and masking clean edges. It suits a bedroom, living room or office refresh without repainting the whole property.",
    intro: [
      "Repainting one room is a good way to refresh a space without the disruption of a whole property. The same preparation applies as for a big job, and it is the preparation that decides how the room looks in a year's time, not the paint alone.",
      "We look at the walls in daylight, fill and sand, prime, mask edges and paint, with the furniture and floor protected. We can keep the existing colour or help you choose a new one. For a ceiling to match see [[ceiling and touch-up painting|/services/painting/ceiling-touch-up-painting]]. For several rooms see [[apartment painting|/services/apartment-painting]]. The full service is on our [[wall painting|/services/wall-painting]] page.",
    ],
    signs: [
      "A bedroom, lounge or office that looks tired",
      "Walls with scuffs, marks and small dents",
      "A change of colour for a new look",
      "A room being prepared for a new tenant or occupant",
      "A room that was damaged by a leak and repaired",
    ],
    scope: [
      { title: "Inspection", text: "We look at the walls in daylight to judge marks, cracks and unevenness." },
      { title: "Filling and Sanding", text: "Cracks and dents are filled and sanded before painting." },
      { title: "Priming", text: "Surfaces are primed where needed so the paint goes on evenly." },
      { title: "Masked Edges", text: "Edges at the ceiling, skirting, frames and corners are masked for clean lines." },
      { title: "Painting", text: "All walls are painted in the number of coats needed for even coverage." },
      { title: "Protection and Clean-Up", text: "Furniture and floors are covered and we clean up when we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the room and the number of walls on WhatsApp, with your colour preference." },
      { title: "Quote", description: "We confirm the scope, the paint and the price." },
      { title: "Prepare and Paint", description: "The room is protected, prepared and painted." },
      { title: "Walk Through", description: "We check the finished room with you and clean up." },
    ],
    factors: [
      "The size of the room and the wall heights",
      "The condition of the walls",
      "The colour change involved",
      "The paint and finish chosen",
      "Whether the ceiling and woodwork are included",
    ],
    faqs: [
      {
        question: "How long does it take to paint a room?",
        answer:
          "A single room can often be finished in a day, depending on size, wall condition and drying times between coats. We confirm the timeline in the quotation.",
      },
      {
        question: "How long before I can use the room?",
        answer:
          "Rooms are usually usable the same day. We tell you the recommended drying time for the paint used.",
      },
      {
        question: "Can you match my existing colour?",
        answer:
          "Yes. We can match existing colours or help you choose a new palette.",
      },
      {
        question: "Do I need to move the furniture?",
        answer:
          "Not usually. We move furniture to the centre of the room and cover it, but clearing small items helps.",
      },
      {
        question: "How much does it cost to paint a room?",
        answer:
          "It depends on the size, the condition of the walls and the paint. We confirm the price before work starts.",
      },
    ],
    image: sp[2],
    related: ["painting", "apartment-painting", "villa-painting"],
  },
  {
    parent: "wall-painting",
    slug: "crack-patch-repair",
    cardTitle: "Crack & Patch Repair",
    title: "Crack and Patch Repair",
    seoTitle: "Crack & Patch Repair Before Painting",
    metaDescription:
      "Crack and patch repair before painting in Dubai: cracks and patches filled, sanded and primed so repairs do not show under new paint. Free quote.",
    tagline: "Cracks and patches repaired before painting",
    quickAnswer:
      "Crack and patch repair fills and smooths cracks, holes and patched areas on walls before painting. The repair is sanded flush and primed so it does not show as a ridge, a patch or a shiny spot under the new paint.",
    intro: [
      "Many walls carry a history: a patched hole where a shelf was removed, a crack along a ceiling joint, a skim over an old repair. If these are not blended in properly, they show as ridges or patches under a new coat, particularly in raking light.",
      "We fill and feather each repair, sand it flush and prime it so the paint takes evenly. Fine cosmetic cracks are filled and painted over, while wide or growing cracks may point to movement or moisture and are flagged before we paint. See [[wall repair and crack filling|/services/painting/wall-repair-crack-filling]] for more on the cracks themselves. The full service is on our [[wall painting|/services/wall-painting]] page.",
    ],
    signs: [
      "Visible patches from earlier repairs",
      "Hairline cracks at ceiling joints and corners",
      "Holes from removed shelves, TVs and fittings",
      "Ridges or shiny spots where repairs were painted over",
      "A handover where walls must be left smooth",
    ],
    scope: [
      { title: "Inspecting the Wall", text: "We check the cracks and patches in daylight and in raking light to find all the repairs." },
      { title: "Filling and Feathering", text: "Cracks and holes are filled and the edges feathered into the surrounding wall." },
      { title: "Patch Smoothing", text: "Old patches that stand proud are sanded down and made flush." },
      { title: "Sanding", text: "Repairs are sanded smooth, with dust cleared before priming." },
      { title: "Priming", text: "Repairs are primed so they absorb paint evenly." },
      { title: "Painting Over", text: "The wall is painted so repairs blend in; a full-wall coat is advised where a patch would show." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the cracks and patches on WhatsApp." },
      { title: "Assess and Quote", description: "We check the repairs, flag any wide or growing cracks and confirm the price." },
      { title: "Repair", description: "Cracks and patches are filled, sanded and primed." },
      { title: "Paint and Check", description: "The wall is painted and we check the result in daylight." },
    ],
    factors: [
      "The number and size of repairs",
      "The depth and cause of cracks",
      "The condition of old patches",
      "Whether the wall will be fully repainted",
      "Wall height and access",
    ],
    faqs: [
      {
        question: "Do you fix cracks before painting?",
        answer:
          "Yes. Cracks and patches are filled and sanded before painting, so they do not show.",
      },
      {
        question: "Will a patch repair match the rest of the wall?",
        answer:
          "Repairs are blended and primed, but the paint around may have aged. Repainting the full wall hides any difference.",
      },
      {
        question: "What if the crack is wide or keeps growing?",
        answer:
          "That can point to movement or moisture. We tell you what we see so it can be checked before painting.",
      },
      {
        question: "Can you repair patches on ceilings?",
        answer:
          "Yes. Ceiling cracks and patches are repaired in the same way, and see our ceiling painting page for the finish.",
      },
      {
        question: "How much does crack and patch repair cost?",
        answer:
          "It depends on the number and size of the repairs. We confirm the price before work starts.",
      },
    ],
    image: sp[3],
    related: ["painting", "waterproofing", "move-out-painting"],
  },
];
