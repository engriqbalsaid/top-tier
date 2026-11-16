import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices["painting"];

export const paintingSubServices: SubServicePage[] = [
  {
    parent: "painting",
    slug: "ceiling-touch-up-painting",
    cardTitle: "Ceiling & Touch-Up Painting",
    title: "Ceiling and Touch-Up Painting",
    seoTitle: "Ceiling & Touch-Up Painting",
    metaDescription:
      "Ceiling and touch-up painting in Dubai: spot repairs and full ceiling repaints, including water-stain coverage once the leak is fixed. Free quote.",
    tagline: "Spot repairs and full ceiling repaints, including water-stain coverage",
    quickAnswer:
      "Ceiling and touch-up painting covers marks, scuffs and stains with spot repairs, or repaints a whole ceiling for an even finish. For water stains we first check the leak has been fixed and the ceiling is dry, then prepare and repaint so the stain does not show through.",
    intro: [
      "Ceilings show every flaw because light rakes across them: roller marks, patchy touch-ups, nicotine or kitchen grease, and the brown rings left by a leak. A small touch-up often shows as a lighter or glossier patch, so for anything more than a mark, repainting the whole ceiling gives a better result than spot work.",
      "We assess the ceiling, tell you whether a touch-up or a full ceiling repaint is the better choice, prepare the surface and protect floors and furniture. Water stains need care: painting over a ceiling that is still leaking or damp only hides the problem for a while, so we check the cause has been fixed first. See [[leak detection|/services/leak-detection]] if the source is not yet found. The full service is on our [[painting|/services/painting]] page.",
    ],
    signs: [
      "Brown or yellow stains and rings on a ceiling",
      "Patchy areas where earlier touch-ups do not match",
      "Grease, smoke or dust discolouring a kitchen or living room ceiling",
      "Flaking, peeling or bubbling paint on a ceiling",
      "A ceiling being repainted after a leak repair",
    ],
    scope: [
      { title: "Checking the Cause", text: "For water stains we check that the leak is fixed and the ceiling is dry before painting." },
      { title: "Surface Preparation", text: "Loose paint is scraped, cracks and holes are filled and sanded, and stained areas are sealed so they do not show through." },
      { title: "Spot Touch-Ups", text: "Small marks are repaired and repainted, with advice if the patch will show against the rest." },
      { title: "Full Ceiling Repaint", text: "A whole ceiling is repainted for an even finish, cutting in cleanly at the walls." },
      { title: "Protection", text: "Furniture and floors are covered throughout, and we clean up when we finish." },
      { title: "Final Walkthrough", text: "We check the ceiling with you in daylight and artificial light to catch any missed spots." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the ceiling and any stains on WhatsApp, and tell us what caused them if you know." },
      { title: "Assess and Quote", description: "We check the cause and the condition, advise on touch-up or full repaint and confirm the price." },
      { title: "Prepare and Paint", description: "The ceiling is prepared, stains are sealed and the paint is applied." },
      { title: "Check and Clean Up", description: "We walk the result with you and clear up." },
    ],
    factors: [
      "The size and height of the ceiling",
      "Whether a leak has been repaired and the ceiling is dry",
      "How badly the ceiling is stained or damaged",
      "Touch-up or full repaint",
      "The paint and finish chosen",
    ],
    faqs: [
      {
        question: "Can you paint over a water stain on the ceiling?",
        answer:
          "Yes, once the leak has been fixed and the ceiling is dry. We seal the stain and repaint so it does not show through. If the leak is still active, it needs fixing first.",
      },
      {
        question: "Should I touch up or repaint the whole ceiling?",
        answer:
          "A small mark can be touched up, but a patch often shows against older paint. We advise on which gives the better result when we see it.",
      },
      {
        question: "How long before I can use the room?",
        answer:
          "Rooms are usually usable the same day. We tell you the recommended drying time for the specific paint used.",
      },
      {
        question: "Do you supply the paint?",
        answer:
          "We can supply suitable paint as part of the quotation, or work with paint you have already chosen.",
      },
      {
        question: "How much does ceiling painting cost?",
        answer:
          "It depends on the size, the condition and the paint. We provide a clear quotation, so you know the price before work starts.",
      },
    ],
    image: sp[2],
    contentImage: workPhotos.painterKitchenCeiling,
    contentImagePortrait: true,
    related: ["leak-detection", "gypsum-false-ceiling", "apartment-painting"],
  },
  {
    parent: "painting",
    slug: "decorative-feature-walls",
    cardTitle: "Decorative & Feature Walls",
    title: "Decorative and Feature Walls",
    seoTitle: "Decorative & Feature Walls",
    metaDescription:
      "Decorative and feature wall painting in Dubai: accent walls and decorative finishes that give a room a focal point, with colour advice. Free quote.",
    tagline: "Accent walls and decorative finishes to elevate a room",
    quickAnswer:
      "Decorative and feature wall painting uses colour or a finish on one wall, or a few, to give a room a focal point. We help you choose a colour, prepare the wall properly, mask clean edges and apply the finish so the wall looks sharp rather than patchy.",
    intro: [
      "A feature wall is one of the cheapest ways to change how a room feels. Done well it frames a bed, a sofa or a TV and ties the room together; done badly, with a wrong colour or ragged edges, it draws attention to the flaws. Preparation and clean lines make most of the difference.",
      "We can help you pick a colour that works with the light and furnishings in the room, prepare the wall, mask the edges and apply the finish. Where you want a decorative effect other than plain colour, tell us and we confirm what is possible. See [[wall painting|/services/wall-painting]] and [[feature wall painting|/services/wall-painting/feature-wall-painting]] for single-wall work. The full service is on our [[painting|/services/painting]] page.",
    ],
    signs: [
      "A plain room that lacks a focal point",
      "A wall behind a bed, sofa or TV that could frame the space",
      "A new home or refresh where you want one bold colour",
      "A wall that has been marked and needs repainting in a new colour",
      "A commercial space that needs a branded or accent wall",
    ],
    scope: [
      { title: "Colour Advice", text: "We help you choose a colour that suits the room's light, size and furnishings." },
      { title: "Wall Preparation", text: "The wall is filled, sanded and primed so the colour goes on evenly." },
      { title: "Clean Edges", text: "Ceilings, corners and adjacent walls are masked so the lines are sharp." },
      { title: "Accent Finishes", text: "Colour or a finish is applied to the feature wall, with the number of coats needed for even coverage." },
      { title: "Protection", text: "Furniture and floors are covered throughout the job." },
      { title: "Final Walkthrough", text: "We check the wall with you in daylight and artificial light." },
    ],
    steps: [
      { title: "Send Photos and Ideas", description: "Send photos of the room and any colour ideas on WhatsApp." },
      { title: "Choose and Quote", description: "We advise on colour and finish, and confirm the price." },
      { title: "Prepare and Paint", description: "The wall is prepared, masked and painted." },
      { title: "Check", description: "We walk the finished wall with you before we leave." },
    ],
    factors: [
      "The size of the wall and its height",
      "The colour and finish chosen, and the coats needed",
      "The condition of the wall",
      "Whether a decorative effect is wanted",
      "Whether other walls are being repainted",
    ],
    faqs: [
      {
        question: "Can you help me choose a colour?",
        answer:
          "Yes. We can help you choose a colour during the quotation visit, or match an existing one.",
      },
      {
        question: "How many walls should be a feature wall?",
        answer:
          "Usually one, often the wall behind the bed, sofa or TV. We can advise based on the room.",
      },
      {
        question: "Will dark colours need more coats?",
        answer:
          "Often yes. We apply the number of coats needed for even coverage, not a fixed minimum.",
      },
      {
        question: "Can you do decorative finishes other than plain colour?",
        answer:
          "Tell us the effect you have in mind and send a reference photo, and we confirm what we can do before quoting.",
      },
      {
        question: "How much does a feature wall cost?",
        answer:
          "It depends on the size of the wall, the condition and the paint. We confirm the price before work starts.",
      },
    ],
    image: sp[3],
    related: ["wall-painting", "apartment-painting", "studio-painting"],
  },
  {
    parent: "painting",
    slug: "wall-repair-crack-filling",
    cardTitle: "Wall Repair & Crack Filling",
    title: "Wall Repair and Crack Filling",
    seoTitle: "Wall Repair & Crack Filling",
    metaDescription:
      "Wall repair and crack filling in Dubai: cracks, dents and damaged plaster filled and sanded before painting, so the repair does not show. Free quote.",
    tagline: "Cracks, dents and damaged plaster filled and sanded before any paint goes on",
    quickAnswer:
      "Wall repair and crack filling fixes cracks, dents, holes and damaged plaster so the wall is smooth before it is painted. A repair that is filled, sanded and primed properly disappears under new paint; one that is rushed shows as a ridge or a patch.",
    intro: [
      "Cracks and dents are the commonest reason a fresh coat of paint looks poor. Painting over a crack hides it for a few weeks, then it reappears, and a dent or hole left unfilled catches the light. Good painting is mostly good preparation.",
      "We assess the cracks first. Fine hairline cracks are usually cosmetic and are filled and painted over. Wide, repeating or growing cracks can point to movement or moisture and may need other work before painting, and we tell you if we see signs of this. We then fill, sand and prime so the repaired areas blend. See [[wall painting|/services/wall-painting]] and [[crack and patch repair|/services/wall-painting/crack-patch-repair]]. The full service is on our [[painting|/services/painting]] page.",
    ],
    signs: [
      "Hairline cracks in walls or at ceiling joints",
      "Dents, holes and gouges from furniture, fixings or removed fittings",
      "Damaged or crumbling plaster",
      "Cracks that keep reappearing after repainting",
      "Preparation before a repaint or a handover",
    ],
    scope: [
      { title: "Crack Assessment", text: "We look at the cracks to judge whether they are cosmetic or may point to movement or moisture." },
      { title: "Filling Cracks and Holes", text: "Cracks, dents and holes are filled with suitable filler, with deeper repairs built up in stages." },
      { title: "Plaster Repair", text: "Small areas of damaged plaster are repaired and made good." },
      { title: "Sanding", text: "Repairs are sanded flush so they do not show as ridges." },
      { title: "Priming", text: "Repaired areas are primed so the paint does not look patchy." },
      { title: "Repainting", text: "The wall is repainted so the repairs blend into the surface." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the cracks and damage on WhatsApp, with the rooms involved." },
      { title: "Assess and Quote", description: "We assess the cracks, tell you what we see and confirm the price." },
      { title: "Fill, Sand and Prime", description: "Repairs are filled, sanded and primed." },
      { title: "Repaint and Check", description: "The wall is repainted and we check the result with you." },
    ],
    factors: [
      "The number, size and depth of cracks and holes",
      "Whether cracks look cosmetic or structural",
      "The condition of the plaster",
      "Whether the wall is being repainted in full",
      "Access and the height of the walls",
    ],
    faqs: [
      {
        question: "Do you fix cracks before painting?",
        answer:
          "Yes. Cracks, dents and damaged plaster are filled and sanded before any paint goes on.",
      },
      {
        question: "Will the cracks come back?",
        answer:
          "Hairline cosmetic cracks can reappear if the building moves slightly. If cracks are wide or growing, we tell you, because they may need other work before painting.",
      },
      {
        question: "Will the repair show under the paint?",
        answer:
          "A repair that is filled, sanded and primed properly blends in. Colour or sheen differences are avoided by repainting the whole wall where needed.",
      },
      {
        question: "Can you repair large damaged areas of plaster?",
        answer:
          "We repair small to moderate areas. For larger damage we assess it and tell you what is needed.",
      },
      {
        question: "How much does wall repair cost?",
        answer:
          "It depends on the amount and depth of the damage. We confirm the price before work starts.",
      },
    ],
    image: sp[7],
    related: ["wall-painting", "waterproofing", "move-out-painting"],
  },
];
