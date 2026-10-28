import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["deep-cleaning"];

export const deepCleaningSubServices: SubServicePage[] = [
  {
    parent: "deep-cleaning",
    slug: "kitchen-deep-cleaning",
    cardTitle: "Kitchen Deep Cleaning",
    title: "Kitchen Deep Cleaning",
    seoTitle: "Kitchen Deep Cleaning",
    metaDescription:
      "Kitchen deep cleaning in Dubai: cabinets, appliances, hob, hood, tiles and surfaces cleaned of grease and grime, scope agreed first. Free quote.",
    tagline: "Grease, grime and build-up removed from cabinets, appliances and surfaces",
    quickAnswer:
      "Kitchen deep cleaning removes the grease, food residue and grime that normal wiping leaves behind, on cabinets, worktops, tiles, the hob, hood, oven and sink area. We agree the scope with you first, protect your belongings and finish with a walkthrough.",
    intro: [
      "A kitchen collects a film of cooking grease that settles on cabinet doors, the extractor hood, tiles and the tops of units, and traps dust until it turns sticky. Everyday cleaning removes the top layer but not the build-up underneath, which is why surfaces can still feel tacky or look dull after a wipe-down.",
      "We clean the kitchen section by section, using products suited to each surface, and agree with you beforehand what is included. Appliance faults found along the way are flagged rather than guessed at; for repairs see our [[appliance repair|/services/appliance-repair]] service, and if pests are the reason for the clean, [[pest control|/services/pest-control]] deals with the cause. The full service is on our [[deep cleaning|/services/deep-cleaning]] page.",
    ],
    signs: [
      "Cabinet doors and handles feel sticky or greasy",
      "The extractor hood and tiles are coated in a yellow film",
      "The oven, hob or microwave has baked-on residue",
      "A stale smell lingers even after the bins are emptied",
      "The kitchen is being handed over, rented out or prepared for guests",
    ],
    scope: [
      { title: "Cabinets and Doors", text: "Doors, handles and frames are degreased, with the tops of units and the insides of cabinets cleaned where they can be emptied." },
      { title: "Hob, Oven and Hood", text: "The hob, oven interior and extractor hood are cleaned of baked-on grease, with removable parts washed separately." },
      { title: "Tiles, Splashbacks and Worktops", text: "Wall tiles, splashbacks, grout lines and worktops are cleaned with products suited to the surface." },
      { title: "Sink and Taps", text: "The sink, taps and surrounding area are cleaned and descaled to remove limescale and residue." },
      { title: "Appliance Exteriors", text: "Fridge, dishwasher and microwave exteriors are cleaned, with fridge interiors by arrangement." },
      { title: "Floors and Final Walkthrough", text: "Floors and skirting are cleaned last, then we walk through the result with you." },
    ],
    steps: [
      { title: "Agree the Scope", description: "Tell us the size of the kitchen and what is needed. We confirm what is included and the price before starting." },
      { title: "Protect and Prepare", description: "Belongings and nearby surfaces are protected, and loose items are cleared for access." },
      { title: "Clean Section by Section", description: "We work from the top down so grease and dirt fall onto surfaces still to be cleaned." },
      { title: "Walk Through", description: "We check the result with you and note anything that needs a repair rather than a clean." },
    ],
    factors: [
      "The size of the kitchen and the number of cabinets",
      "How much baked-on grease there is on the hob, oven and hood",
      "Whether cabinets and drawers are full or emptied",
      "Whether fridge and oven interiors are included",
      "How long it has been since the kitchen was last deep cleaned",
    ],
    faqs: [
      {
        question: "What is the difference between kitchen deep cleaning and a normal clean?",
        answer:
          "A normal clean wipes visible surfaces. A deep clean removes the built-up grease and grime on cabinets, the hood, tiles, the oven and hard-to-reach areas.",
      },
      {
        question: "Do you clean inside the oven and extractor hood?",
        answer:
          "Yes, these are part of a typical kitchen deep clean. We agree the scope with you before starting so nothing is a surprise.",
      },
      {
        question: "Do I need to empty the cabinets first?",
        answer:
          "It helps if you can, because the insides can then be cleaned too. If cabinets stay full we clean the outsides and the tops of units.",
      },
      {
        question: "Can you remove old baked-on grease?",
        answer:
          "Usually, with the right products and time. Very old or damaged surfaces may not return to new, and we tell you what to expect after checking.",
      },
      {
        question: "How much does kitchen deep cleaning cost?",
        answer:
          "It depends on the size of the kitchen and how much build-up there is. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["sofa-carpet-cleaning", "pest-control", "appliance-repair"],
  },
  {
    parent: "deep-cleaning",
    slug: "bathroom-deep-cleaning",
    cardTitle: "Bathroom Deep Cleaning",
    title: "Bathroom Deep Cleaning",
    seoTitle: "Bathroom Deep Cleaning",
    metaDescription:
      "Bathroom deep cleaning in Dubai: tiles, grout, showers, fittings and glass cleaned and descaled, with limescale removed. Free quote.",
    tagline: "Tiles, fittings and showers cleaned and descaled",
    quickAnswer:
      "Bathroom deep cleaning removes limescale, soap scum, mould-prone grime and stains from tiles, grout, shower screens, taps, toilets and floors. We use products suited to each surface and tell you if a problem needs a repair instead.",
    intro: [
      "Dubai's hard water leaves limescale on taps, shower screens and tiles, and soap scum collects in grout and corners. Left alone it builds up into a cloudy coating that ordinary cleaning struggles to shift, and damp corners can start to darken.",
      "We clean the bathroom from top to bottom, descaling fittings and glass, scrubbing tiles and grout and cleaning the toilet, basin and floor. If we find a leak, failed sealant or damaged grout that cleaning cannot fix, we tell you; see [[leak detection|/services/leak-detection]] or [[tiling|/services/tiling]] for those. The full service is on our [[deep cleaning|/services/deep-cleaning]] page.",
    ],
    signs: [
      "A white or cloudy limescale film on taps and glass",
      "Grout lines that have darkened or look stained",
      "Soap scum on the shower tray and screen",
      "Dark spots in corners, around sealant or on the ceiling",
      "A bathroom being prepared for a new tenant or guests",
    ],
    scope: [
      { title: "Tiles and Grout", text: "Wall and floor tiles are scrubbed and grout lines cleaned to lift grime and staining." },
      { title: "Shower and Screen", text: "The shower tray, screen and fittings are descaled and cleaned of soap scum." },
      { title: "Taps, Basin and Fittings", text: "Taps, shower heads, basin, towel rails and accessories are descaled and polished." },
      { title: "Toilet and Bidet", text: "The bowl, cistern, seat and surrounding area are cleaned and disinfected." },
      { title: "Mirrors, Glass and Fixtures", text: "Mirrors, glass panels, vanity units and extractor grilles are cleaned." },
      { title: "Floor and Drain Area", text: "The floor, skirting and visible drain cover are cleaned last." },
    ],
    steps: [
      { title: "Check the Bathroom", description: "We look at the condition of the tiles, glass and fittings and agree the scope and price." },
      { title: "Apply Descaler and Cleaner", description: "Products suited to each surface are applied and left to work before scrubbing." },
      { title: "Scrub, Rinse and Dry", description: "Surfaces are cleaned, rinsed and wiped dry from the top down." },
      { title: "Walk Through", description: "We check the result with you and point out anything that needs a repair, such as failed sealant." },
    ],
    factors: [
      "The number and size of the bathrooms",
      "How much limescale and soap scum has built up",
      "The condition of the grout and sealant",
      "Whether there are glass screens, bathtubs or multiple fittings",
      "How long it has been since the last deep clean",
    ],
    faqs: [
      {
        question: "Can you remove limescale from taps and shower screens?",
        answer:
          "In most cases yes, using a descaler suited to the surface. Very old or etched limescale may leave some marking, and we tell you after checking.",
      },
      {
        question: "Will you use harsh chemicals on my tiles?",
        answer:
          "We choose products to suit the surface, because strong cleaners can damage some natural stone and finishes. Tell us if your bathroom has marble or other sensitive surfaces.",
      },
      {
        question: "Can you clean mould in the bathroom?",
        answer:
          "We can clean surface mould and staining. If it keeps returning, there may be damp or poor ventilation behind it, which we flag so it can be fixed.",
      },
      {
        question: "Can you clean the grout as well?",
        answer:
          "Yes, grout lines are part of a bathroom deep clean. Cracked or crumbling grout needs repair rather than cleaning.",
      },
      {
        question: "How much does bathroom deep cleaning cost?",
        answer:
          "It depends on the number of bathrooms and their condition. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["tiling", "leak-detection", "move-in-move-out-maintenance"],
  },
  {
    parent: "deep-cleaning",
    slug: "move-in-move-out-cleaning",
    cardTitle: "Move-In / Move-Out Cleaning",
    title: "Move-In and Move-Out Cleaning",
    seoTitle: "Move-In / Move-Out Cleaning",
    metaDescription:
      "Move-in and move-out cleaning in Dubai: a full clean of apartments and villas before or after a tenancy, room by room. Free quote.",
    tagline: "A full clean before you move in or when you hand the property back",
    quickAnswer:
      "Move-in and move-out cleaning is a full clean of an empty or nearly empty apartment or villa, covering kitchen, bathrooms, floors, doors, windows and fittings. Tenants use it to hand a property back clean, and new occupants use it to start in one.",
    intro: [
      "At the end of a tenancy the property usually needs to be handed back in a clean condition, and at the start of one most people want to know the previous occupants' dirt is gone. Either way the job is the same: a thorough clean of every room while the property is empty and easy to reach.",
      "We agree the scope room by room, clean from top to bottom and finish with a walkthrough so you can check the result before the handover or before you move your things in. If the property also needs repairs or painting, see [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] and [[move-out painting|/services/move-out-painting]]. The full service is on our [[deep cleaning|/services/deep-cleaning]] page.",
    ],
    signs: [
      "You are handing a rented apartment or villa back to the landlord",
      "You are about to move into a property that has been empty or lived in",
      "Marks, dust and grime are visible on floors, doors and fittings",
      "The kitchen and bathrooms need a thorough clean before use",
      "A property is being prepared for a new tenant or for sale",
    ],
    scope: [
      { title: "Kitchen", text: "Cabinets, worktops, hob, oven, hood, sink and tiles are cleaned of grease and residue." },
      { title: "Bathrooms", text: "Tiles, grout, showers, toilets and fittings are cleaned and descaled." },
      { title: "Floors and Skirting", text: "Floors are vacuumed and washed or cleaned to suit the material, with skirting wiped." },
      { title: "Doors, Frames and Switches", text: "Doors, frames, handles, switches and sockets are wiped of marks and dust." },
      { title: "Windows, Frames and Balcony", text: "Window glass, frames, tracks and balcony areas are cleaned." },
      { title: "Cupboards and Final Walkthrough", text: "Built-in cupboards are cleaned inside, then we walk through the property with you." },
    ],
    steps: [
      { title: "Agree the Scope", description: "Tell us the property size, rooms and handover date. We confirm what is included and the price." },
      { title: "Prepare the Property", description: "We check access and agree what is being left in the property so belongings are protected." },
      { title: "Clean Room by Room", description: "Each room is cleaned from top to bottom, kitchen and bathrooms first." },
      { title: "Final Walkthrough", description: "We go through the property with you, so any missed spots can be dealt with." },
    ],
    factors: [
      "The size of the property and the number of bathrooms",
      "How dirty the property is, especially the kitchen and bathrooms",
      "Whether the property is empty or still has furniture in it",
      "Whether there are balconies, a terrace or a villa garden area",
      "How soon the handover or move-in date is",
    ],
    faqs: [
      {
        question: "Will a move-out clean help me get my deposit back?",
        answer:
          "A clean property helps, but the decision belongs to the landlord or agent. Tell us what your tenancy agreement requires and we can focus on those areas.",
      },
      {
        question: "Does the property need to be empty?",
        answer:
          "Empty is easiest, because every surface can be reached. If furniture remains we clean around it and protect it.",
      },
      {
        question: "Can you clean the inside of cupboards and wardrobes?",
        answer:
          "Yes, when they are empty. We wipe shelves, drawers and internal surfaces as part of the scope.",
      },
      {
        question: "Do you also do repairs and painting before handover?",
        answer:
          "We can arrange them separately, such as minor repairs and move-out painting, so the property is ready in one go.",
      },
      {
        question: "How much does a move-in or move-out clean cost?",
        answer:
          "It depends on the property size and condition. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["move-in-move-out-maintenance", "painting", "sofa-carpet-cleaning"],
  },
  {
    parent: "deep-cleaning",
    slug: "post-renovation-cleaning",
    cardTitle: "Post-Renovation Cleaning",
    title: "Post-Renovation Cleaning",
    seoTitle: "Post-Renovation Cleaning",
    metaDescription:
      "Post-renovation cleaning in Dubai: dust, plaster, paint splashes and debris cleared after building, painting or fit-out work. Free quote.",
    tagline: "Dust and debris cleared after building, painting or fit-out work",
    quickAnswer:
      "Post-renovation cleaning removes the fine dust, plaster, paint splashes, adhesive and building debris left after renovation or fit-out. It is done room by room so the property is clean enough to use, and we agree the scope before starting.",
    intro: [
      "Renovation work leaves a fine dust that settles on every surface, including inside cupboards, on window frames and in air vents. Paint, adhesive and cement marks end up on glass, tiles and floors. A normal clean does not remove this, and wiping dust the wrong way can scratch finishes.",
      "We vacuum and clean from the top down so dust is lifted off rather than moved around, remove marks suited to each surface and leave the property ready for use. If the renovation is still in progress, see our [[renovation and fit-out|/services/renovation-fit-out]] service, and for finishing work see [[painting|/services/painting]]. The full service is on our [[deep cleaning|/services/deep-cleaning]] page.",
    ],
    signs: [
      "A layer of fine dust on furniture, floors and window sills",
      "Paint, cement or adhesive marks on glass, tiles and fittings",
      "Dust inside cupboards, drawers and around vents",
      "Building debris and packaging left behind",
      "The property is due to be handed over, furnished or moved into",
    ],
    scope: [
      { title: "Debris and Dust Removal", text: "Loose debris is cleared and fine dust is vacuumed from floors, ledges, frames and fittings." },
      { title: "Surface Cleaning", text: "Walls, doors, switches, skirting and worktops are wiped clean of dust and marks." },
      { title: "Paint and Adhesive Marks", text: "Splashes and residue on glass, tiles and floors are removed with methods suited to each surface." },
      { title: "Windows and Frames", text: "Window glass, frames, tracks and balcony doors are cleaned." },
      { title: "Kitchen and Bathrooms", text: "Cupboards, appliances, sanitaryware and tiles are cleaned of dust and construction residue." },
      { title: "Floors and Final Walkthrough", text: "Floors are cleaned last and we walk through the property with you." },
    ],
    steps: [
      { title: "Check the Property", description: "We see the property or photos, and agree the scope and price. Cleaning works best once the trades have finished." },
      { title: "Remove Debris and Dust", description: "Loose debris is cleared and dust is vacuumed from the top down." },
      { title: "Clean and Remove Marks", description: "Surfaces are cleaned and paint, cement and adhesive marks are removed where they can safely be." },
      { title: "Final Walkthrough", description: "We check the result with you, and note anything such as scratches or damage that cleaning cannot fix." },
    ],
    factors: [
      "The size of the property and number of rooms",
      "How much dust and debris was left by the works",
      "Whether there are paint, cement or adhesive marks to remove",
      "How many windows, doors and glass surfaces need cleaning",
      "Whether the works are fully finished or still ongoing",
    ],
    faqs: [
      {
        question: "When should post-renovation cleaning be done?",
        answer:
          "Once the building, painting and fitting work is finished. Cleaning earlier means dust from remaining work settles on clean surfaces again.",
      },
      {
        question: "Can you remove paint and cement splashes?",
        answer:
          "Usually, using methods suited to the surface so glass, tiles and floors are not scratched. Marks that have bonded deeply may leave a trace, and we tell you what to expect.",
      },
      {
        question: "Will the dust come back after cleaning?",
        answer:
          "Some fine dust can settle again in the first days, especially if windows are open or vents are dusty. A light wipe-down afterwards is normal.",
      },
      {
        question: "Do you clean the air vents?",
        answer:
          "We clean visible vent covers and grilles. Dust inside ductwork is a separate job covered by our AC duct cleaning service.",
      },
      {
        question: "How much does post-renovation cleaning cost?",
        answer:
          "It depends on the size of the property and the amount of dust and debris. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["renovation-fit-out", "painting", "ac-duct-cleaning"],
  },
];
