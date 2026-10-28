import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["carpentry"];

export const carpentrySubServices: SubServicePage[] = [
  {
    parent: "carpentry",
    slug: "door-repair-adjustment",
    cardTitle: "Door Repair & Adjustment",
    title: "Door Repair and Adjustment",
    seoTitle: "Door Repair & Adjustment",
    metaDescription:
      "Door repair and adjustment in Dubai: doors that stick, sag, rub or will not latch repaired, with hinges, frames and fittings checked. Free quote.",
    tagline: "Fixing doors that stick, sag or won't latch properly",
    quickAnswer:
      "Door repair and adjustment finds why a door sticks, sags, rubs the frame or will not latch, and fixes the cause. That usually means tightening or replacing hinges, adjusting the door or strike plate, or trimming the door, so it opens, closes and latches smoothly.",
    intro: [
      "Doors move. Humidity changes make wood swell, hinge screws work loose and heavy doors gradually drop, so a door that fitted well can start to catch on the frame or floor, or stop latching altogether. Forcing it closed makes things worse and can damage the frame.",
      "We diagnose why the door is failing, not just tighten what is loose. That might be a sagging hinge, a swollen edge, a frame that has shifted or a latch that no longer meets its plate. We fix the cause, match any new hardware to the door and test it. For the lock itself see [[lock repair|/services/locksmith/lock-repair]] and for new hardware [[handles, latches and hinges|/services/locksmith/handles-latches-hinges]]. The full service is on our [[carpentry|/services/carpentry]] page.",
    ],
    signs: [
      "The door sticks, rubs the frame or drags on the floor",
      "The door sags and no longer lines up with the latch",
      "The latch will not catch or the door will not stay closed",
      "Large gaps appear around the door or it will not close fully",
      "Loose hinges, split wood or a damaged frame",
    ],
    scope: [
      { title: "Diagnosing the Fault", text: "We look at how the door hangs and where it rubs to work out whether the hinges, door, frame or latch is at fault." },
      { title: "Hinge Repair and Replacement", text: "Loose hinges are re-secured with the right fixings, and worn or bent hinges are replaced." },
      { title: "Planing and Trimming", text: "Where a swollen door catches, the edge is trimmed and the cut edge sealed." },
      { title: "Latch and Strike Plate Alignment", text: "The latch and strike plate are adjusted or repositioned so the door catches without force." },
      { title: "Frame Repairs", text: "Split or damaged door frames are repaired where possible, and we tell you if replacement is better." },
      { title: "Refitting and Replacing Doors", text: "Doors that are beyond repair can be replaced with a new door fitted to the frame." },
    ],
    steps: [
      { title: "Describe the Problem", description: "Tell us how the door behaves and send a photo of the door and frame on WhatsApp." },
      { title: "Diagnose", description: "We check the door, hinges, frame and latch, explain the cause and confirm the price." },
      { title: "Repair or Adjust", description: "With your agreement, we repair or adjust the door and match any new hardware." },
      { title: "Test and Finish", description: "We open and close the door repeatedly, touch up any bare wood and clean up." },
    ],
    factors: [
      "Whether the problem is the hinges, door, frame or latch",
      "The door material and thickness",
      "Whether trimming and re-finishing the door edge is needed",
      "Whether the frame is damaged",
      "Whether the door should be repaired or replaced",
    ],
    faqs: [
      {
        question: "Can you fix a door that won't close properly?",
        answer:
          "Yes. We check why, such as loose hinges, a swollen edge or a misaligned latch, and fix the cause so it opens and closes smoothly.",
      },
      {
        question: "Why does my door stick in humid weather?",
        answer:
          "Wood absorbs moisture and swells slightly, so a door that fits snugly can start to rub. We can trim and seal the edge or adjust the hinges.",
      },
      {
        question: "Is it better to repair or replace a damaged door?",
        answer:
          "It depends on the damage. Many doors can be repaired, but a badly warped or split door may be better replaced, and we tell you honestly.",
      },
      {
        question: "Do you fit wooden doors and door frames?",
        answer:
          "Yes, we fit new doors and frames and adjust them so they hang and latch correctly.",
      },
      {
        question: "How much does door repair cost?",
        answer:
          "It depends on the problem and the door. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["locksmith", "handyman", "painting"],
  },
  {
    parent: "carpentry",
    slug: "cabinet-wardrobe-repair",
    cardTitle: "Cabinet & Wardrobe Repair",
    title: "Cabinet and Wardrobe Repair",
    seoTitle: "Cabinet & Wardrobe Repair",
    metaDescription:
      "Cabinet and wardrobe repair in Dubai: kitchen and wardrobe doors, hinges, drawers and panels repaired, with finishes matched. Free quote.",
    tagline: "Repairing damaged kitchen and wardrobe cabinetry",
    quickAnswer:
      "Cabinet and wardrobe repair fixes sagging doors, broken hinges, stuck or collapsed drawers, damaged panels and loose carcasses in kitchens and wardrobes. We repair what can be saved, replace parts that cannot and blend the finish with the existing woodwork.",
    intro: [
      "Kitchen cabinets and wardrobes work hard. Doors are opened and closed dozens of times a day, drawers carry heavy loads, and kitchens add steam, grease and moisture. Hinges loosen, drawer runners wear out, edges swell and panels peel or chip.",
      "We diagnose why a unit is failing, repair or replace the worn parts and match the hardware to the material it is fixed to, since screws in weakened board need different treatment from screws in solid timber. Finishes are sanded and sealed to blend with what is already there. If the problem is a flat-pack unit that has come apart, see [[furniture assembly|/services/furniture-assembly]]. The full service is on our [[carpentry|/services/carpentry]] page.",
    ],
    signs: [
      "A cabinet or wardrobe door that sags, will not close or hangs crooked",
      "Hinges that have pulled out of the panel",
      "Drawers that stick, drop or no longer slide",
      "Swollen, peeling or chipped panels and edges",
      "A shelf that sags or a unit that wobbles",
    ],
    scope: [
      { title: "Door and Hinge Repair", text: "Doors are re-hung and hinges re-fixed or replaced, with the screw holes repaired where the board has crumbled." },
      { title: "Drawer Repair", text: "Drawer runners, fronts and bases are repaired or replaced so drawers slide and carry weight properly." },
      { title: "Panel and Edge Repair", text: "Chipped, swollen or peeling panels and edges are repaired or replaced where we can match them." },
      { title: "Shelf and Carcass Repair", text: "Sagging shelves and loose carcasses are reinforced and re-fixed to the wall." },
      { title: "Handles and Fittings", text: "Handles, catches and soft-close fittings are replaced and aligned." },
      { title: "Finishing", text: "Repairs are sanded and sealed or touched up to blend with the existing finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the damage and the units on WhatsApp, and tell us what is wrong." },
      { title: "Diagnose", description: "We check the units, explain what can be repaired and confirm the price." },
      { title: "Repair", description: "With your agreement, we repair or replace the faulty parts, protecting floors and contents." },
      { title: "Test and Finish", description: "We check every door and drawer, finish the repairs and clean up." },
    ],
    factors: [
      "The type of board or timber and how damaged it is",
      "The number of doors, drawers and panels needing work",
      "Whether replacement parts or matching panels are available",
      "How accessible the units are, especially built-in ones",
      "Whether the finish has to be matched or re-done",
    ],
    faqs: [
      {
        question: "Do you repair kitchen and wardrobe cabinets?",
        answer:
          "Yes. We repair doors, hinges, drawers, shelves and panels in kitchen cabinets and wardrobes, and replace parts that cannot be saved.",
      },
      {
        question: "Can you fix a hinge that has pulled out of the door?",
        answer:
          "Usually. We repair the damaged hole, or reposition the hinge, so it holds, using fixings suited to the board.",
      },
      {
        question: "Can swollen cabinet edges be repaired?",
        answer:
          "Sometimes, depending on how far the moisture has spread. Where it is too damaged, the panel may need replacing, and we tell you honestly.",
      },
      {
        question: "Can you match the existing finish?",
        answer:
          "We sand and seal repairs to blend with the existing woodwork. An exact match can be harder on older or unusual finishes, and we say so beforehand.",
      },
      {
        question: "How much does cabinet and wardrobe repair cost?",
        answer:
          "It depends on the damage and how many units are involved. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["furniture-assembly", "handyman", "painting"],
  },
  {
    parent: "carpentry",
    slug: "custom-shelving-partitions",
    cardTitle: "Custom Shelving & Partitions",
    title: "Custom Shelving and Partitions",
    seoTitle: "Custom Shelving & Partitions",
    metaDescription:
      "Custom shelving and partitions in Dubai: built-to-fit shelving, alcove units and partitions measured on site and fitted. Free quote.",
    tagline: "Built-to-fit shelving and partitions for any space",
    quickAnswer:
      "Custom shelving and partitions are made and fitted to the exact dimensions of your space, such as alcoves, walls, offices and rooms. We measure on site, agree the design and materials with you, build the piece and fit it level and secure.",
    intro: [
      "Ready-made shelving rarely fits an awkward alcove or a wall with a socket in the wrong place, and standard units waste space. Joinery built to measure uses the space properly and can be finished to match the room, whether that is a wall of shelves, display units, a desk area or a partition to divide a room.",
      "We measure on site rather than estimating from a rough guess, agree the design, materials and finish with you and fit the work so it is level and firmly fixed. We choose fixings to suit the wall type, which matters for anything heavy such as bookshelves. Partitions in rented or managed buildings may need landlord or building approval first. For glass options see [[glass partitions|/services/aluminium-glass/glass-partitions]]. The full service is on our [[carpentry|/services/carpentry]] page.",
    ],
    signs: [
      "An alcove, corner or wall space that standard units do not fit",
      "A need for more storage or display space",
      "A room that needs dividing, such as a study or a children's area",
      "An office that needs shelving, storage or a screen",
      "A home move or refresh where fitted units would suit better",
    ],
    scope: [
      { title: "Measuring On Site", text: "We measure the space, check walls, sockets and obstacles and agree what will fit." },
      { title: "Design and Materials", text: "We agree the layout, materials and finish with you, taking the load and use of the shelving into account." },
      { title: "Building the Joinery", text: "Shelving, units and partitions are made to the measured dimensions." },
      { title: "Fixing and Levelling", text: "The work is fitted level and plumb, with fixings chosen for the wall type and the weight it will carry." },
      { title: "Partitions", text: "Timber partitions and screens are fitted to divide rooms or offices, subject to any building approval needed." },
      { title: "Finishing", text: "Surfaces are sanded and sealed or painted to suit the room." },
    ],
    steps: [
      { title: "Tell Us What You Need", description: "Send photos of the space and an idea of what you would like on WhatsApp." },
      { title: "Measure and Agree", description: "We measure on site, agree the design, materials and finish and confirm the price." },
      { title: "Build and Fit", description: "The shelving or partition is made and fitted, with floors and furniture protected." },
      { title: "Finish and Check", description: "We finish the surfaces, check it is level and secure and clean up." },
    ],
    factors: [
      "The size and complexity of the piece",
      "The materials and finish chosen",
      "The weight the shelving has to carry",
      "The wall type and how it has to be fixed",
      "Whether landlord or building approval is needed for a partition",
    ],
    faqs: [
      {
        question: "Can you build custom shelving or partitions?",
        answer:
          "Yes. We measure on site, agree the design, materials and finish with you, and build and fit the piece so it fits your space exactly.",
      },
      {
        question: "Can shelves be fitted to any wall?",
        answer:
          "Most walls can take shelving with the right fixings. We check the wall type and choose fixings to suit the weight, especially for heavy loads such as books.",
      },
      {
        question: "Can you match the shelving to my existing woodwork?",
        answer:
          "We can choose materials and finishes that blend with the room. We confirm what is possible when we measure.",
      },
      {
        question: "Do I need permission for a partition in a rented property?",
        answer:
          "Often, yes. Check your tenancy contract and ask your landlord or building management before we start.",
      },
      {
        question: "How much do custom shelving and partitions cost?",
        answer:
          "It depends on the size, materials and finish. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["furniture-assembly", "aluminium-glass", "painting"],
  },
];
