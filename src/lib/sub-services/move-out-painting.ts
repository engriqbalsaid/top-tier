import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["move-out-painting"];

export const moveOutPaintingSubServices: SubServicePage[] = [
  {
    parent: "move-out-painting",
    slug: "marks-scuff-touch-ups",
    cardTitle: "Marks & Scuff Touch-Ups",
    title: "Marks and Scuff Touch-Ups",
    seoTitle: "Marks & Scuff Touch-Ups",
    metaDescription:
      "Marks and scuff touch-ups for move-out in Dubai: targeted repaint of marked areas instead of a full repaint, matched to the wall. Free quote.",
    tagline: "Targeted repaint of marked areas",
    quickAnswer:
      "Marks and scuff touch-ups repair and repaint only the marked areas of a property, rather than every wall. It costs less than a full repaint and often meets handover expectations, though a patch can show against aged paint, so we tell you when repainting a wall would look better.",
    intro: [
      "Many tenants leave nothing worse than the odd scuff, a few picture-hook holes and a handprint or two. A full repaint would be overkill, and a targeted fix is cheaper and quicker. The skill is in making the repair disappear, which depends on preparation and on how well the new paint matches the old.",
      "We walk the property, list the marks and agree what to touch up. We repair, prime and repaint, matching the existing colour as closely as we can. Where a patch would stand out, we suggest repainting the whole wall. Whether touch-ups satisfy your landlord depends on your contract and their view. For a full repaint, see our [[move-out painting|/services/move-out-painting]] page.",
    ],
    signs: [
      "Scuffs and marks on walls, doors and skirting",
      "Picture-hook, shelf and fitting holes",
      "A few marked areas rather than whole walls",
      "A handover inspection coming up",
      "A landlord who has pointed out specific marks",
    ],
    scope: [
      { title: "Mark Survey", text: "We walk the property and list the marks and damage to touch up." },
      { title: "Filling and Sanding", text: "We fill and sand the holes and dents flush." },
      { title: "Priming and Painting", text: "We prime and paint the repairs, matching the existing colour as closely as we can." },
      { title: "Full-Wall Advice", text: "Where a patch would show, we advise repainting the whole wall." },
      { title: "Doors, Frames and Skirting", text: "We touch up marks on doors, frames and skirting." },
      { title: "Clean-Up", text: "We leave the property clean for the inspection." },
    ],
    steps: [
      { title: "Send Photos and Date", description: "Send photos of the marks and the handover date on WhatsApp." },
      { title: "Assess and Quote", description: "We advise touch-ups or repainting and confirm the price." },
      { title: "Repair and Touch Up", description: "Marks are repaired and repainted." },
      { title: "Check", description: "We check the work with you before the inspection." },
    ],
    factors: [
      "The number and size of marks",
      "How well the paint will match",
      "Whether whole walls need repainting",
      "The handover date",
      "The size of the property",
    ],
    faqs: [
      {
        question: "Is a touch-up enough for my handover?",
        answer:
          "It depends on your tenancy contract, the condition of the walls and the landlord's view. We can tell you what is usually acceptable, but check your contract.",
      },
      {
        question: "Will the touch-ups show?",
        answer:
          "Done well they blend in, but older paint can make a patch visible. We tell you beforehand if repainting a wall would look better.",
      },
      {
        question: "Can you repaint in time for my handover date?",
        answer:
          "Usually, because touch-ups take less time than a full repaint. Send the handover date and photos of the marks and we will tell you what is realistic.",
      },
      {
        question: "Do you match the landlord's colour?",
        answer:
          "Touch-ups have to blend with the wall around them, so we match the existing colour as closely as possible. If you are not sure which paint was used, check with the landlord first.",
      },
      {
        question: "How much do touch-ups cost?",
        answer:
          "It depends on the number of marks and the size of the property. We confirm the price before work starts.",
      },
    ],
    image: sp[1],
    related: ["painting", "wall-painting", "move-in-move-out-maintenance"],
  },
  {
    parent: "move-out-painting",
    slug: "handover-inspection-prep",
    cardTitle: "Handover Inspection Prep",
    title: "Handover Inspection Prep",
    seoTitle: "Handover Inspection Prep",
    metaDescription:
      "Handover inspection prep in Dubai: final checks and touch-ups before the landlord inspects, covering walls, marks and small defects. Free quote.",
    tagline: "Final checks before the landlord inspects",
    quickAnswer:
      "Handover inspection prep is a final check of a property before the landlord or agent inspects it. We look for marks, holes, scuffs and small defects, repair and touch up what we can and tell you what usually needs fixing, so there are fewer surprises at the inspection.",
    intro: [
      "A handover inspection is where small things add up: a mark you stopped seeing, a hole behind a door, a scuffed skirting board or a stained corner. Many of these are cheap to fix beforehand and expensive to argue about afterwards.",
      "We walk the property as an inspector would, list what we find and fix what we can: repairs, touch-ups and repainting where needed. We explain what is normal wear and what usually needs fixing, though what counts is your tenancy contract and the landlord's view. See [[marks and scuff touch-ups|/services/move-out-painting/marks-scuff-touch-ups]] for painting, and [[fittings and small repairs|/services/move-in-move-out-maintenance/fittings-small-repairs]] for non-painting defects. The full service is on our [[move-out painting|/services/move-out-painting]] page.",
    ],
    signs: [
      "A handover inspection is booked",
      "You are unsure whether the landlord will count marks as damage",
      "A landlord has sent a list of defects",
      "A tenancy that ran for several years",
      "You want to avoid last-minute surprises at the inspection",
    ],
    scope: [
      { title: "Inspector-Style Walk-Through", text: "We walk the property room by room, looking for what an inspector would notice." },
      { title: "Defect List", text: "We list marks, holes, scuffs and small defects, with photos." },
      { title: "Touch-Ups and Repairs", text: "We carry out paint repairs and small touch-ups before the inspection." },
      { title: "Repainting Where Needed", text: "We repaint the walls that need it, matching the original colour as closely as we can." },
      { title: "Wear and Tear Advice", text: "We tell you what is generally normal wear and what usually needs fixing." },
      { title: "Clean for Inspection", text: "We leave the property tidy for the inspection." },
    ],
    steps: [
      { title: "Tell Us the Inspection Date", description: "Send the date and photos or the landlord's list on WhatsApp." },
      { title: "Walk Through and List", description: "We inspect the property, list defects and confirm the price." },
      { title: "Fix and Touch Up", description: "We repair and touch up what we agree on before the inspection." },
      { title: "Final Check", description: "We do a final check with you and leave the property tidy." },
    ],
    factors: [
      "The size of the property",
      "The number and type of defects",
      "How much time remains before the inspection",
      "Whether repainting or only touch-ups are needed",
      "Whether non-painting repairs are also needed",
    ],
    faqs: [
      {
        question: "What maintenance should I do before moving out in Dubai?",
        answer:
          "Typically, painting touch-ups or a repaint, AC servicing, fixing small defects and cleaning. Check your tenancy contract for what it requires.",
      },
      {
        question: "Do I have to repaint when I move out in Dubai?",
        answer:
          "It depends on your tenancy contract and the condition of the walls. Contracts treat normal wear differently from damage.",
      },
      {
        question: "Can you fix defects other than paint?",
        answer:
          "Small repairs such as handles, doors and fittings can be handled in the same visit, through our handover maintenance service.",
      },
      {
        question: "Can you inspect before the real inspection?",
        answer:
          "Yes. That is the point. We walk the property as an inspector would and tell you what we find.",
      },
      {
        question: "How much does handover inspection prep cost?",
        answer:
          "It depends on the size of the property and the work needed. We confirm the price before work starts.",
      },
    ],
    image: sp[3],
    related: ["move-in-move-out-maintenance", "deep-cleaning", "painting"],
  },
];
