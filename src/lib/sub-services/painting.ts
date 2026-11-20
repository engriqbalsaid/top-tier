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
    cardTitle: "Decorative & Texture Finishes",
    title: "Decorative and Texture Paint Finishes",
    seoTitle: "Decorative & Texture Painting",
    metaDescription:
      "Decorative and texture painting in Dubai: Venetian-style plaster, textured wall finishes and accent walls applied by our painters, with samples first. Free quote.",
    tagline: "Plaster-effect, textured and accent finishes that give a wall depth",
    quickAnswer:
      "Decorative and texture painting covers finishes that do more than add colour: Venetian-style and plaster-effect walls, textured finishes and accent walls. Our painters prepare the wall, apply the finish by hand in layers and show you a sample area first, so you see the colour and texture in your own light before the whole wall is done.",
    intro: [
      "A decorative finish is built up in layers by hand, and the result depends on preparation and the painter's technique more than on the product. The wall has to be flat and sound first: any crack or ridge under a plaster-effect finish shows clearly once light falls across it.",
      "Our painters apply Venetian-style plaster finishes, soft plaster-effect walls and ceilings in warm colours, and textured feature walls, like the grey textured wall and the pink plastered rooms in our photos. Each finish is tried on a sample area first so you can approve the colour, sheen and texture. For a plain colour on one wall, see [[feature wall painting|/services/wall-painting/feature-wall-painting]]; for whole rooms, see [[interior wall painting|/services/wall-painting]]. The full service is on our [[painting services|/services/painting]] page.",
    ],
    signs: [
      "A living room, majlis or bedroom where you want a wall with depth rather than flat colour",
      "A feature wall behind a sofa, bed or TV",
      "Arches, alcoves or curved walls that suit a plaster-effect finish",
      "A reception, showroom or restaurant wall that should stand out",
      "An existing decorative finish that is marked, cracked or dated",
    ],
    scope: [
      { title: "Finish and Colour Choice", text: "We show you the finishes we apply and agree the colour and texture with you." },
      { title: "Sample Area", text: "A small sample is applied on the wall so you see it in your own light before we continue." },
      { title: "Wall Preparation", text: "Cracks and dents are filled, the wall is sanded flat and primed, because every flaw shows under a decorative finish." },
      { title: "Layered Application", text: "The finish is built up by hand in layers, with drying time between them." },
      { title: "Clean Edges", text: "Ceilings, corners, sockets and adjacent walls are masked and protected." },
      { title: "Final Walkthrough", text: "We check the finish with you in daylight and under the room's lights." },
    ],
    steps: [
      { title: "Send Photos and Ideas", description: "Send photos of the wall and any reference images on WhatsApp." },
      { title: "Sample and Quote", description: "We advise on the finish, apply or show a sample and confirm the price." },
      { title: "Prepare and Apply", description: "The wall is prepared, masked and the finish applied in layers." },
      { title: "Check", description: "We walk the finished wall with you before we leave." },
    ],
    factors: [
      "The finish chosen and the number of layers it needs",
      "The size and height of the wall, and curves, arches or alcoves",
      "The condition of the wall and the preparation needed",
      "Whether the old finish has to be removed first",
      "Whether other walls in the room are being painted at the same time",
    ],
    faqs: [
      {
        question: "What decorative finishes do you apply?",
        answer:
          "Venetian-style plaster, plaster-effect walls and ceilings and textured feature walls, as well as plain accent colours. Send a reference photo of the effect you like and we tell you whether it is one we apply.",
      },
      {
        question: "Can I see the finish before you do the whole wall?",
        answer:
          "Yes. We apply a sample area first so you can approve the colour, texture and sheen in the room's own light.",
      },
      {
        question: "Can a decorative finish go on a cracked wall?",
        answer:
          "The cracks must be repaired first, because they show through the finish. If a crack keeps returning we look for the cause before applying anything.",
      },
      {
        question: "Is a textured or plaster finish harder to keep clean?",
        answer:
          "It depends on the finish and the top coat. We tell you how to clean the finish you choose and where a sealed, wipeable finish makes more sense, such as busy hallways.",
      },
      {
        question: "How much does a decorative wall cost?",
        answer:
          "It depends on the finish, the wall size and its condition, and is quoted per job after we have seen the wall. We confirm the price before work starts.",
      },
    ],
    image: workPhotos.plasterGrey,
    contentImage: workPhotos.plasterPinkArches,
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
