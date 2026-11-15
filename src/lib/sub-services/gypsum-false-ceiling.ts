import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices["gypsum-false-ceiling"];

export const gypsumSubServices: SubServicePage[] = [
  {
    parent: "gypsum-false-ceiling",
    slug: "false-ceiling-design-and-installation",
    cardTitle: "False Ceiling Design & Installation",
    title: "False Ceiling Design and Installation",
    seoTitle: "False Ceiling Design & Installation",
    metaDescription:
      "False ceiling design and installation in Dubai: gypsum ceilings planned around lighting and services, framed, boarded, jointed and finished. Free quote.",
    tagline: "Gypsum false ceilings planned around your lighting, AC and layout",
    quickAnswer:
      "A false ceiling is a second ceiling hung below the structural slab, usually from a metal frame covered in gypsum board. It hides pipes, ducts and wiring, allows recessed and feature lighting, and can add tray, step or curved details. Good installation is planned around services and finished flush and smooth.",
    intro: [
      "A gypsum false ceiling is one of the most effective ways to change the look of a room. It conceals the services above, creates a smooth surface for paint and makes space for downlights, cove lighting and AC outlets. It also lets you shape a ceiling with steps, trays or drops that give a plain room more character.",
      "The design matters as much as the installation. We plan around the lights, AC vents, access panels and any ducts or pipes above, and around the room's height, because a lowered ceiling cannot reduce it too far. We then set out and fix the frame, board it, joint and finish the surface, and leave it ready for painting. Before closing a ceiling, we check for moisture or structural issues above, since sealing in a leak causes bigger problems later. The wider service is on our [[gypsum false ceiling|/services/gypsum-false-ceiling]] page; for lighting details see [[cove and recessed lighting|/services/gypsum-false-ceiling/cove-and-recessed-lighting]], and for repairs [[ceiling repair after leaks|/services/gypsum-false-ceiling/ceiling-repair-after-leaks]].",
    ],
    signs: [
      "A ceiling has exposed pipes, ducts, beams or wiring you want to hide",
      "You want recessed spotlights, cove lighting or a feature ceiling",
      "An old ceiling is uneven, cracked or damaged beyond patching",
      "You are renovating or fitting out a villa, apartment or office",
      "You want to lower a high ceiling or add a dropped section over a feature area",
    ],
    scope: [
      { title: "Design Planned Around Services", text: "We plan the ceiling around lights, AC vents, access panels and anything above that must remain reachable." },
      { title: "Checking Above Before Closing", text: "We check for moisture or structural issues in the space above, so nothing is sealed in that should be dealt with first." },
      { title: "Frame and Hangers", text: "A metal frame is set out level and fixed securely to the structure at the chosen height." },
      { title: "Boarding", text: "Gypsum boards are fixed to the frame, with cut-outs made for lights, vents and access panels." },
      { title: "Jointing and Finishing", text: "Joints and edges are taped and finished flush with the surrounding surface, ready for painting." },
      { title: "Painting Preparation", text: "The surface is left smooth and sealed, so it can be painted by our [[painting team|/services/painting]] or yours." },
    ],
    steps: [
      { title: "Share the Room and Your Ideas", description: "Send photos and measurements of the room, and tell us about lighting, AC and the look you want." },
      { title: "Plan and Quote", description: "We plan the ceiling design and heights around services, and confirm the price before starting." },
      { title: "Frame and Board", description: "The frame is fixed at the right level and gypsum boards are fixed on, with openings cut for fittings." },
      { title: "Joint, Finish and Hand Over", description: "Joints are finished flush and the ceiling is left ready for painting, with access panels in place." },
    ],
    factors: [
      "The area and the complexity of the design, such as trays, steps or curves",
      "The number of lights, vents and access panels to be cut in",
      "The room height and how far the ceiling can drop",
      "Whether existing ceilings must be removed first",
      "Whether lighting and painting are part of the same job",
    ],
    faqs: [
      {
        question: "How much lower will a false ceiling make my room?",
        answer:
          "It depends on the design and what must be hidden above. We plan the drop around the services and the room height so the room does not feel too low.",
      },
      {
        question: "Can recessed lights go in a false ceiling?",
        answer:
          "Yes. Openings are cut for downlights and feature lights, and the wiring is planned in advance. See [[cove and recessed lighting|/services/gypsum-false-ceiling/cove-and-recessed-lighting]].",
      },
      {
        question: "Can I still reach the pipes or AC above the ceiling?",
        answer:
          "Yes. We include access panels where equipment needs servicing, so you do not have to break the ceiling later.",
      },
      {
        question: "Is a gypsum ceiling suitable for a bathroom or kitchen?",
        answer:
          "In humid rooms, a suitable moisture-resistant board and finish should be used. We advise on what suits each room.",
      },
      {
        question: "Do you also paint the ceiling?",
        answer:
          "We leave it ready for painting, and our [[painting team|/services/painting]] can finish it if you want one contractor for both.",
      },
    ],
    image: sp[0],
    contentImage: workPhotos.ceilingFrameBoarding,
    related: ["painting", "electrical", "renovation-fit-out"],
  },
  {
    parent: "gypsum-false-ceiling",
    slug: "gypsum-partitions",
    cardTitle: "Gypsum Partitions",
    title: "Gypsum Partitions",
    seoTitle: "Gypsum Partition Walls",
    metaDescription:
      "Gypsum partition walls in Dubai: metal-stud frames boarded, jointed and finished to divide rooms, offices and villas quickly and cleanly. Free quote.",
    tagline: "Lightweight partition walls built quickly, cleanly and ready for finishing",
    quickAnswer:
      "A gypsum partition is a non-structural wall built from a metal-stud frame covered with gypsum board on both sides. It divides a space quickly and cleanly, can include insulation and openings for doors and services, and leaves a smooth surface ready for paint. It is widely used in offices, apartments and villas.",
    intro: [
      "Gypsum partitions are a practical way to divide a room, create an office, add a bedroom or box in services. They are built from a light metal frame covered in boards, so they go up faster and with less mess than block walls, and they are light enough for many floors to take without extra strengthening. They also leave space inside for cabling and insulation.",
      "We set out the wall position, fix the floor and ceiling tracks, erect the studs, run any cabling or services through the frame, add insulation where it is needed, then board both sides, joint and finish. Openings for doors and glazing are framed properly so they hold. Partitions are not structural, so we avoid changing load-bearing walls and advise if a proposed layout needs a professional to confirm. They go hand in hand with [[false ceilings|/services/gypsum-false-ceiling/false-ceiling-design-and-installation]] and [[layout changes|/services/renovation-fit-out/partitions-and-layout-changes]]. The overall service is on our [[gypsum false ceiling|/services/gypsum-false-ceiling]] page.",
    ],
    signs: [
      "You want to divide a large room into two or add a room",
      "An office needs private rooms or meeting rooms",
      "You need to box in pipes, ducts or services",
      "You are changing the layout of a villa, apartment or shop",
      "You want a quick, clean alternative to a block wall",
    ],
    scope: [
      { title: "Setting Out the Wall", text: "We mark the wall line from your plan or agreed layout and check it against doors, services and the ceiling." },
      { title: "Tracks and Studs", text: "Floor and ceiling tracks are fixed and metal studs erected at the right spacing, plumb and straight." },
      { title: "Services and Cabling", text: "Cables, pipes and backing for fittings are placed in the frame before it is closed up." },
      { title: "Insulation", text: "Insulation can be added in the cavity where privacy or comfort calls for it." },
      { title: "Boarding and Jointing", text: "Boards are fixed on both sides, joints taped and finished flush, ready for painting." },
      { title: "Door and Glazing Openings", text: "Openings for doors and glazing are framed so they are strong and square." },
    ],
    steps: [
      { title: "Share the Layout", description: "Send a plan or photos with measurements, and tell us where doors, sockets and services need to go." },
      { title: "Confirm Position and Price", description: "We mark out the walls, check against services and confirm the price before starting." },
      { title: "Build the Frame and Run Services", description: "Tracks and studs are erected, and cabling, insulation and door frames are put in." },
      { title: "Board, Joint and Finish", description: "Both sides are boarded and jointed, and the walls are left ready for painting." },
    ],
    factors: [
      "The length and height of the partitions",
      "The number of door and glazing openings",
      "Whether insulation, fire-rated or moisture-resistant boards are needed",
      "The amount of cabling and services running through the walls",
      "Whether painting and other finishing are included",
    ],
    faqs: [
      {
        question: "Are gypsum partitions strong enough for shelves or a TV?",
        answer:
          "Yes, if the fixings are planned. We can add backing inside the frame where heavy items will hang, so tell us in advance.",
      },
      {
        question: "Are gypsum partitions soundproof?",
        answer:
          "They reduce sound more than many people expect, especially with insulation in the cavity, but they are not as solid as a block wall. We advise on options if privacy matters.",
      },
      {
        question: "Can a partition go in a wet area?",
        answer:
          "In humid or wet areas, a moisture-resistant board and finish should be used. We tell you what suits each room.",
      },
      {
        question: "Do I need approval for a new partition?",
        answer:
          "In rented properties, check with your landlord. In buildings with management, follow the building's rules for alterations. We can discuss what is likely to be needed.",
      },
      {
        question: "Can partitions be removed later?",
        answer:
          "Yes, more easily than block walls, which is one reason they suit offices and changing layouts.",
      },
    ],
    image: sp[1],
    related: ["renovation-fit-out", "painting", "commercial-maintenance"],
  },
  {
    parent: "gypsum-false-ceiling",
    slug: "cove-and-recessed-lighting",
    cardTitle: "Cove & Recessed Lighting",
    title: "Cove and Recessed Lighting",
    seoTitle: "Cove & Recessed Ceiling Lighting",
    metaDescription:
      "Cove and recessed lighting in Dubai gypsum ceilings: LED cove channels, downlights and feature lighting planned, cut in and wired. Free quote.",
    tagline: "Cove channels and recessed lights built neatly into the ceiling",
    quickAnswer:
      "Cove and recessed lighting are lighting details built into a gypsum ceiling. Cove lighting hides LED strips in a recess so light washes across the ceiling or wall, while recessed lights, or downlights, sit flush in the ceiling. Both are planned before the ceiling is built so wiring, spacing and access are right.",
    intro: [
      "Lighting is often the main reason people choose a gypsum ceiling. A cove, a recessed channel with an LED strip tucked out of sight, gives soft indirect light and highlights the shape of a ceiling. Recessed downlights give even task lighting without fittings hanging down. Together, they can change how a room feels at night.",
      "Good results depend on planning. We agree the positions before the ceiling is built, so the cove is the right depth for the strip and its light, the downlights are spaced for even coverage and the wiring and power supplies are placed where they can be reached for servicing. Electrical connection is done safely by our [[electrical team|/services/electrical]], and the gypsum work is part of [[false ceiling design and installation|/services/gypsum-false-ceiling/false-ceiling-design-and-installation]]. Our main [[gypsum false ceiling|/services/gypsum-false-ceiling]] page covers all ceiling work.",
    ],
    signs: [
      "You want soft, indirect lighting in a living room, bedroom or lobby",
      "Your ceiling has no recessed lighting and the room is dim",
      "You are building a false ceiling and want to plan the lighting properly",
      "Existing lights are uneven, glaring or too few",
      "You want to highlight a feature such as a tray ceiling or curtain wall",
    ],
    scope: [
      { title: "Lighting Layout", text: "We plan where cove channels and downlights go so the light is even and the wiring is practical." },
      { title: "Cove Channel Construction", text: "The recess is built to the right size to hold the LED strip and let the light spread across the ceiling or wall." },
      { title: "Recessed Light Openings", text: "Openings for downlights are cut accurately for the fitting size, with spacing planned for even coverage." },
      { title: "Wiring and Drivers", text: "Wiring and LED drivers are installed safely, with power supplies placed where they can be reached for servicing." },
      { title: "Access for Maintenance", text: "Access is planned for drivers and connections so lights can be serviced without breaking the ceiling." },
      { title: "Finish and Test", text: "Edges are finished clean and the lighting is tested before the ceiling is painted." },
    ],
    steps: [
      { title: "Tell Us the Look You Want", description: "Describe the mood and the room, and send photos or references. Say what lighting you already have." },
      { title: "Plan the Layout", description: "We plan cove and downlight positions with the ceiling design, and confirm the price before starting." },
      { title: "Build and Wire", description: "Channels and openings are built into the ceiling, and lighting circuits and drivers are installed safely." },
      { title: "Test and Finish", description: "Lights are tested, the ceiling is finished and we explain controls and how to service the drivers." },
    ],
    factors: [
      "The number of cove runs and downlights",
      "The type of lights and drivers chosen",
      "Whether new wiring or circuits are needed",
      "The complexity of the ceiling shape around the lighting",
      "Whether dimming or smart controls are wanted",
    ],
    faqs: [
      {
        question: "What is cove lighting?",
        answer:
          "It is lighting hidden in a recess in the ceiling or wall so it lights a surface indirectly, giving a soft glow without visible fittings.",
      },
      {
        question: "How many downlights does a room need?",
        answer:
          "It depends on the room size, ceiling height and the brightness you want. We plan positions for even coverage and avoid too many or too few.",
      },
      {
        question: "Can I change the bulbs or drivers later?",
        answer:
          "Yes, if access is planned. We make sure drivers and connections can be reached without breaking the ceiling.",
      },
      {
        question: "Do you also do the electrical work?",
        answer:
          "Yes. Our [[electrical team|/services/electrical]] connects the lighting safely, so one team can handle both the ceiling and the wiring.",
      },
      {
        question: "Can lighting be added to an existing ceiling?",
        answer:
          "Often, yes, for recessed lights. Cove lighting is easier at construction stage. We assess what your ceiling allows.",
      },
    ],
    image: sp[2],
    contentImage: workPhotos.ceilingCove,
    related: ["electrical", "painting", "renovation-fit-out"],
  },
  {
    parent: "gypsum-false-ceiling",
    slug: "ceiling-repair-after-leaks",
    cardTitle: "Ceiling Repair After Leaks",
    title: "Ceiling Repair After Leaks",
    seoTitle: "Ceiling Repair After Water Leaks",
    metaDescription:
      "Ceiling repair after leaks in Dubai: stained, bubbled or soft gypsum and plaster ceilings dried, cut out, patched, jointed and finished to match.",
    tagline: "Water-damaged ceilings patched and finished once the leak is fixed",
    quickAnswer:
      "Ceiling repair after a leak is restoring a stained, bubbled, cracked or soft gypsum or plaster ceiling once the source of the leak has been fixed and the area has dried. Damaged board is cut out, new board fitted, joints finished and the area prepared for painting to match the rest of the ceiling.",
    intro: [
      "Water damage on a ceiling looks different depending on how long it has been going on. A fresh leak gives a brown stain. A longer one can make paint bubble, plaster flake, gypsum board sag or go soft, and mould spot. The repair depends on how far the damage has spread, and none of it should be done before the leak has been found and stopped.",
      "We start by checking that the source has been fixed and that the area is dry; if it is not clear where the water came from, we trace it first, as described in [[ceiling leak tracing|/services/leak-detection/ceiling-leak-tracing]]. Then we remove loose, damaged or soft material, cut out and replace board where needed, patch and joint, and finish the surface so it blends with the surrounding ceiling. Painting afterwards completes the job, which our [[painting team|/services/painting]] can do. If a whole ceiling needs replacing, see [[false ceiling installation|/services/gypsum-false-ceiling/false-ceiling-design-and-installation]]. The wider service is on our [[gypsum false ceiling|/services/gypsum-false-ceiling]] page.",
    ],
    signs: [
      "A brown or yellow stain on the ceiling, or paint that is bubbling or peeling",
      "Gypsum board is sagging, soft or has a hole from water damage",
      "Plaster is flaking or cracking after a leak",
      "Mould spots have appeared on the ceiling",
      "A stain returns after being painted over",
    ],
    scope: [
      { title: "Confirming the Leak Is Fixed", text: "We check that the cause has been found and repaired, and that the area is dry, before any ceiling repair starts." },
      { title: "Removing Damaged Material", text: "Loose paint, flaking plaster and soft or sagging board are removed back to sound material." },
      { title: "Replacing Gypsum Board", text: "Damaged board is cut out in a neat shape and replaced with new board fixed to the frame." },
      { title: "Patching and Jointing", text: "Patches are taped and jointed flush with the surrounding surface, and cracks are filled." },
      { title: "Stain Blocking and Mould Check", text: "Stains are sealed with a suitable stain-blocking primer, and any mould is treated before the surface is finished." },
      { title: "Matching the Finish", text: "The repair is finished to match the existing texture, ready for painting to blend with the rest of the ceiling." },
    ],
    steps: [
      { title: "Show Us the Damage", description: "Send photos of the stain and say when the leak happened and whether it has been fixed." },
      { title: "Check the Source and Dryness", description: "We confirm the leak is stopped and the area is dry, and tell you if more drying or tracing is needed." },
      { title: "Cut Out, Replace and Patch", description: "Damaged material is removed, new board fitted and the area patched and jointed." },
      { title: "Finish for Painting", description: "The surface is finished and sealed, ready for painting, and we explain what else is needed to blend it in." },
    ],
    factors: [
      "The size of the damaged area",
      "Whether the ceiling is gypsum board, plaster or another type",
      "Whether the board is soft or sagging and needs replacing",
      "Whether mould treatment is needed",
      "Whether the whole ceiling needs repainting to blend the repair in",
    ],
    faqs: [
      {
        question: "Can I just paint over a water stain on the ceiling?",
        answer:
          "Not until the leak is fixed and the ceiling is dry. Even then, stains often show through unless a stain-blocking primer is used first.",
      },
      {
        question: "Does the whole ceiling need replacing after a leak?",
        answer:
          "Not usually. Damaged sections can be cut out and replaced. If the damage is widespread, we tell you and discuss replacing larger areas.",
      },
      {
        question: "What if there is mould on the ceiling?",
        answer:
          "We treat it before finishing, and we find out why it formed, usually moisture that should be dealt with.",
      },
      {
        question: "Can you match the ceiling texture?",
        answer:
          "We finish patches to match the surrounding surface as closely as we can. Painting the whole ceiling gives the most even result.",
      },
      {
        question: "How long should I wait after a leak before repairing the ceiling?",
        answer:
          "Until the leak is fixed and the area has dried. Repairing too early can trap moisture. We check this before starting.",
      },
    ],
    image: sp[3],
    contentImage: workPhotos.ceilingJointsFilled,
    related: ["leak-detection", "painting", "waterproofing"],
  },
];
