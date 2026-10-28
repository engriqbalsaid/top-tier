import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["leak-detection"];

export const leakDetectionSubServices: SubServicePage[] = [
  {
    parent: "leak-detection",
    slug: "hidden-pipe-leaks",
    cardTitle: "Hidden Pipe Leaks",
    title: "Hidden Pipe Leak Detection",
    seoTitle: "Hidden Pipe Leak Detection",
    metaDescription:
      "Hidden pipe leak detection in Dubai: leaks inside walls, floors and ceilings traced with minimal opening-up, then repaired. Free quote.",
    tagline: "Leaks behind walls and under floors traced before anything is opened",
    quickAnswer:
      "Hidden pipe leak detection is finding a leak in a pipe that runs inside a wall, floor or ceiling, without breaking open surfaces at random. We narrow down the location using the symptoms, moisture readings and pressure testing, then open only the spot that needs repair.",
    intro: [
      "A leaking pipe you cannot see rarely announces itself clearly. The early signs are indirect: a water meter that moves when nothing is running, a damp patch, peeling paint, a musty smell, a warm spot on a floor, or a bill that is higher than usual. By the time water shows on a surface, it may have travelled some distance from the actual leak along the pipe or through the slab.",
      "We work from the symptoms backward: which pipes run behind the damp area, whether the supply or the drainage is leaking, and whether the water is hot or cold. Moisture readings and pressure testing help confirm the section of pipe, so we open the smallest area possible, repair or replace the pipe, and tell you what else we noticed. If the leak affects a neighbour, we help coordinate with building management. Our main [[leak detection|/services/leak-detection]] page covers the whole service, and a leak that comes from the AC is covered by [[AC drain line clearing|/services/ac-cleaning/ac-drain-line-clearing]].",
    ],
    signs: [
      "The water meter moves even when every tap and appliance is off",
      "A damp patch, stain or peeling paint appears on a wall or ceiling with no obvious source",
      "A floor feels warm or damp, or tiles lift without a reason",
      "You can hear water running in the walls when nothing is on",
      "Your water bill rises suddenly without a change in use",
    ],
    scope: [
      { title: "Symptom and Pipe Mapping", text: "We ask where the damp is and map which supply, drain or hot-water pipes pass behind it." },
      { title: "Meter and Pressure Checks", text: "We check whether water is being lost from the supply and use pressure tests to narrow down which line is leaking." },
      { title: "Moisture Readings", text: "Readings on walls, floors and ceilings help locate where the moisture is strongest, which is usually closest to the leak." },
      { title: "Minimal Opening-Up", text: "We open only the area that needs it, so repairs to walls, tiles and finishes are kept as small as possible." },
      { title: "Pipe Repair or Replacement", text: "The leaking section of pipe or fitting is repaired or replaced and the line is tested again." },
      { title: "Report and Advice", text: "You get a clear explanation of the cause, what was repaired, and any damage that needs finishing, such as plaster or paint." },
    ],
    steps: [
      { title: "Describe the Signs", description: "Tell us what you have noticed and where, and send photos of any stains or damp patches." },
      { title: "Isolate and Test", description: "We check the water meter and test the supply lines to find out whether the leak is on the supply or drainage." },
      { title: "Locate the Leak", description: "Readings and testing narrow the leak to a short section, and we open the smallest area to reach it." },
      { title: "Repair and Re-Test", description: "The pipe is repaired or replaced and tested, and we explain what finishing work remains." },
    ],
    factors: [
      "Whether the leak is on a supply, hot-water or drain pipe",
      "How deep and how accessible the pipe is",
      "How much opening-up is needed to reach it",
      "The finishes that will need repair afterwards, such as tiles or plaster",
      "Whether the leak affects another unit and needs coordination with building management",
    ],
    faqs: [
      {
        question: "How can I tell if I have a hidden leak?",
        answer:
          "A water meter that moves with everything off, unexplained damp or stains, a musty smell, a warm floor or a sudden rise in your bill are all signs. We can check the meter and test the lines to confirm.",
      },
      {
        question: "Will you break open my walls to find the leak?",
        answer:
          "We trace the leak first and open only the spot that needs it, so damage to walls and floors is kept as small as possible.",
      },
      {
        question: "Do you repair the finishes after opening the wall?",
        answer:
          "We repair the pipe and tell you what finishing is left. Plaster, tiling and painting can be arranged through our [[painting|/services/painting]] and [[tiling|/services/tiling]] teams.",
      },
      {
        question: "What if the leak is damaging my neighbour's unit?",
        answer:
          "We help coordinate with building management so the leak is traced and repaired quickly, and we explain what we find.",
      },
      {
        question: "How much does leak detection cost?",
        answer:
          "It depends on how the leak shows itself and how much opening-up is needed. We explain the work and confirm the price before starting.",
      },
    ],
    image: sp[0],
    related: ["plumbing", "waterproofing", "emergency-maintenance"],
  },
  {
    parent: "leak-detection",
    slug: "bathroom-leak-investigation",
    cardTitle: "Bathroom Leak Investigation",
    title: "Bathroom Leak Investigation",
    seoTitle: "Bathroom Leak Investigation",
    metaDescription:
      "Bathroom leak investigation in Dubai: showers, floors, drains and wall pipes checked to find why water is reaching the ceiling below. Free quote.",
    tagline: "Finding out why water is escaping from the bathroom",
    quickAnswer:
      "A bathroom leak investigation finds where water is escaping from a bathroom: the shower, tray, tiled floor, drain, wall pipes or fittings. It is often prompted by a damp ceiling in the room below, and the cause may be a failed seal, cracked tray, bad grout or a leaking pipe.",
    intro: [
      "Bathrooms are the wettest rooms in a home, so they are the most common source of leaks into the room below. The water can come from many places: a worn silicone seal around the shower, grout that has let water through to the screed, a cracked shower tray, a leaking waste connection, a seeping mixer or a pipe behind the wall. Each has a different fix, so treating the wrong one just wastes time.",
      "We investigate in steps: check the visible seals and fittings, test the shower and bath separately, check the drain and waste connections, then test the pipes in the wall. Once the cause is known, we explain whether it needs a simple reseal, regrouting, a fitting repair, a pipe repair or [[waterproofing|/services/waterproofing]]. For the plumbing work itself, see our [[plumbing service|/services/plumbing]], and for how water travels through a ceiling, [[ceiling leak tracing|/services/leak-detection/ceiling-leak-tracing]].",
    ],
    signs: [
      "A stain or damp patch appears on the ceiling below the bathroom",
      "Grout, silicone or tiles around the shower look worn, cracked or mouldy",
      "A bathroom floor feels damp or tiles sound hollow",
      "A musty smell lingers even after cleaning",
      "Water appears around the base of the toilet, basin or bath",
    ],
    scope: [
      { title: "Visual Check of Seals and Grout", text: "We look at silicone, grout and tiles around the shower, bath and floor for gaps and wear that let water through." },
      { title: "Separate Shower and Bath Tests", text: "Showers, baths and basins are tested one at a time to find which fitting is releasing water." },
      { title: "Drain and Waste Checks", text: "Floor drains, shower traps and waste connections are checked for leaks and blockages." },
      { title: "Wall and Concealed Pipe Tests", text: "Supply pipes behind the wall are pressure-tested to confirm whether they are leaking." },
      { title: "Cause and Options Explained", text: "You get a plain explanation of what is leaking and whether it needs resealing, regrouting, a fitting repair, a pipe repair or waterproofing." },
      { title: "Repair of the Plumbing Fault", text: "Where the cause is a fitting, waste or pipe, we carry out the plumbing repair and test it." },
    ],
    steps: [
      { title: "Tell Us What You Have Noticed", description: "Say where water appears, for example a ceiling stain below, and send photos of the bathroom and any damage." },
      { title: "Check Seals, Tiles and Fittings", description: "We look at the visible causes first and test showers, baths and basins separately." },
      { title: "Test Drains and Pipes", description: "Drain connections and concealed pipes are checked, and pressure tests confirm any leaks." },
      { title: "Explain and Repair", description: "We explain the cause and options, and carry out the plumbing repair if that is what is needed." },
    ],
    factors: [
      "Whether the cause is a seal, grout, fitting, drain or concealed pipe",
      "Whether the floor or shower tray needs waterproofing",
      "How much tile or plaster has to be opened to reach the fault",
      "Whether water has reached the unit below",
      "Whether other repairs, such as tiling or ceiling work, are needed afterwards",
    ],
    faqs: [
      {
        question: "Why is there a stain on the ceiling below my bathroom?",
        answer:
          "Water is likely escaping from the bathroom above. Causes include worn seals, cracked grout, a leaking drain connection or a pipe in the wall. We investigate to find which.",
      },
      {
        question: "Can worn grout and silicone cause a leak?",
        answer:
          "Yes. Over time, gaps let water through the tile layer and into the floor. Resealing and regrouting often fixes the problem, but only if that is where the leak is.",
      },
      {
        question: "Do I need to waterproof my bathroom?",
        answer:
          "If the waterproofing layer under the tiles has failed, resealing the surface will not stop the leak. We explain when [[waterproofing|/services/waterproofing]] is needed.",
      },
      {
        question: "Will you need to remove my tiles?",
        answer:
          "Only if the investigation shows the leak is under them. We explain beforehand and keep the opening as small as we can.",
      },
      {
        question: "What if the water is reaching my neighbour?",
        answer:
          "We help coordinate with building management, and explain what has been found so the repair can be arranged quickly.",
      },
    ],
    image: sp[1],
    related: ["waterproofing", "tiling", "plumbing"],
  },
  {
    parent: "leak-detection",
    slug: "roof-and-balcony-leaks",
    cardTitle: "Roof & Balcony Leaks",
    title: "Roof and Balcony Leak Detection",
    seoTitle: "Roof & Balcony Leak Detection",
    metaDescription:
      "Roof and balcony leak detection in Dubai: sources of water ingress traced on roofs, terraces and balconies, with repair or waterproofing advice. Free quote.",
    tagline: "Water coming in from above or outside, traced to its entry point",
    quickAnswer:
      "Roof and balcony leak detection is finding where rain or water enters through a roof, terrace or balcony into the rooms below. Common causes are cracked surfaces, failed joints, blocked drains and worn waterproofing, and the point where water shows inside is often not where it gets in.",
    intro: [
      "Rain is rare in Dubai, but when it comes it tests every roof and balcony in the city. Terraces and roofs also see sun, heat and wash-down water every day, and that wears sealants and waterproofing. A leak may appear only after heavy rain, or after a balcony is washed, and the stain inside rarely lies directly below the opening outside.",
      "We look at the surface above the damp area: cracks, joints, drains, upstands, pipe penetrations and the condition of the waterproofing layer. Then we trace how water could travel to where it shows inside. If the cause is a plumbing pipe or AC drain, we deal with that; if it is the surface itself, we explain whether sealing, repair or full [[waterproofing|/services/waterproofing]] is needed. Related pages include [[ceiling leak tracing|/services/leak-detection/ceiling-leak-tracing]] and our main [[leak detection|/services/leak-detection]] service.",
    ],
    signs: [
      "Stains or dripping appear on a ceiling below a roof, terrace or balcony after rain or washing",
      "Paint bubbles or peels on a ceiling or wall beneath an outdoor area",
      "Water pools on the balcony or roof instead of draining",
      "Cracks, open joints or lifted screed are visible on the surface above",
      "Damp or a musty smell appears in a top-floor room",
    ],
    scope: [
      { title: "Surface and Joint Inspection", text: "We inspect the roof, terrace or balcony surface for cracks, open joints, worn sealant and damaged upstands." },
      { title: "Drains and Falls", text: "Drains, outlets and the slope of the surface are checked, since pooling water is a common cause of leaks." },
      { title: "Penetrations and Fixings", text: "Pipes, rails, AC lines and other items that pass through the surface are checked as likely entry points." },
      { title: "Water Test Where Suitable", text: "A controlled water test on a section of surface can confirm where water is getting in." },
      { title: "Linking Cause and Symptom", text: "We trace how water moves from the entry point to where it shows inside, so the repair is made in the right place." },
      { title: "Repair Options Explained", text: "You get a clear explanation of whether local sealing, surface repair or full waterproofing is the right fix." },
    ],
    steps: [
      { title: "Tell Us When and Where It Leaks", description: "Say when water appears, for example after rain or washing, and send photos of the ceiling stain and the area above." },
      { title: "Inspect Above and Below", description: "We look at the damp area inside and the roof or balcony above, noting cracks, drains and penetrations." },
      { title: "Test and Confirm", description: "Where suitable, a controlled water test shows the entry point and rules out other causes." },
      { title: "Recommend the Repair", description: "We explain the cause and whether sealing, repair or waterproofing is needed, and confirm the price before work." },
    ],
    factors: [
      "The size and type of the roof, terrace or balcony",
      "Whether the cause is a joint, crack, drain or failed waterproofing layer",
      "How accessible the area is for testing and repair",
      "Whether tiles or screed have to be lifted",
      "Whether interior damage needs repair afterwards",
    ],
    faqs: [
      {
        question: "Why does my balcony leak only after washing or rain?",
        answer:
          "Water is usually finding a crack, open joint or failed waterproofing layer, and only enough water reaches it after washing or heavy rain. A water test helps confirm where.",
      },
      {
        question: "Is the leak always above the stain?",
        answer:
          "Not always. Water can travel along slabs and pipes before showing, so the stain may be some distance from the entry point.",
      },
      {
        question: "Can you repair a roof leak without redoing the whole waterproofing?",
        answer:
          "Sometimes a local repair is enough, for example sealing a joint or fixing a drain. If the whole layer has failed, we explain why [[waterproofing|/services/waterproofing]] is the better fix.",
      },
      {
        question: "Do you deal with top-floor apartments?",
        answer:
          "Yes. We work with owners and building management when a roof or terrace leak affects a top-floor unit.",
      },
      {
        question: "How much does it cost?",
        answer:
          "It depends on the area, the cause and the repair needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["waterproofing", "painting", "apartment-maintenance"],
  },
  {
    parent: "leak-detection",
    slug: "ceiling-leak-tracing",
    cardTitle: "Ceiling Leak Tracing",
    title: "Ceiling Leak Tracing",
    seoTitle: "Ceiling Leak Tracing",
    metaDescription:
      "Ceiling leak tracing in Dubai: the source of water stains and drips traced to pipes, AC drains, bathrooms or roofs above, then repaired. Free quote.",
    tagline: "From the stain on your ceiling back to where the water is coming from",
    quickAnswer:
      "Ceiling leak tracing is working out where the water causing a stain or drip on your ceiling is coming from: a pipe in the ceiling void, a leaking bathroom or kitchen above, an AC drain or the roof. We trace it before repairing, so the real source is fixed and the ceiling is not repaired twice.",
    intro: [
      "A ceiling stain tells you where water has arrived, not where it started. In a villa it may come from a bathroom or water tank above, a pipe in the ceiling void or the roof. In an apartment it may come from the unit above, an AC drain or a communal pipe. Painting over the stain without finding the source means it will return, often bigger.",
      "We start by checking whether the water is clean or dirty, constant or only at certain times, and which fixtures and pipes lie above the stain. That points to the right test: a supply pressure test for a pipe, an AC drain check, a bathroom investigation above, or a look at the roof. When the source is in another unit, we help coordinate with building management. Once the leak is fixed, [[painting|/services/painting]] and [[gypsum ceiling repair|/services/gypsum-false-ceiling]] restore the ceiling. See also [[hidden pipe leaks|/services/leak-detection/hidden-pipe-leaks]] and our main [[leak detection|/services/leak-detection]] page.",
    ],
    signs: [
      "A brown or yellow stain spreads across the ceiling",
      "Water drips from a ceiling, light fitting or air vent",
      "Ceiling paint bubbles, peels or sags",
      "Plaster or a false ceiling panel is soft or discoloured",
      "A stain returns after being painted over",
    ],
    scope: [
      { title: "Reading the Stain", text: "We note the colour, spread and timing of the stain, which gives clues to whether the water is clean, dirty, constant or occasional." },
      { title: "Checking What Lies Above", text: "We identify the bathroom, kitchen, AC unit, tank, pipe or roof above the stain and test the likely sources." },
      { title: "Supply and Drain Testing", text: "Supply pipes are pressure-tested and drains checked to find which line is leaking." },
      { title: "AC Drain Check", text: "Where an AC unit is above or near the stain, its drain tray and line are checked, since a blocked drain is a common cause." },
      { title: "Coordination With Building Management", text: "If the source is in another unit or a communal pipe, we help coordinate so access and repair can be arranged." },
      { title: "Advice on Restoring the Ceiling", text: "Once the leak is fixed, we advise on drying out and what ceiling repair is needed." },
    ],
    steps: [
      { title: "Send Photos and Details", description: "Tell us where the stain is, when it appears and what is above it. Photos of the ceiling help." },
      { title: "Trace Toward the Source", description: "We check the likely sources above the stain, from pipes and drains to AC units and the roof." },
      { title: "Confirm by Testing", description: "Pressure tests and drain checks confirm which line or fixture is leaking." },
      { title: "Repair, Dry and Advise", description: "The leak is repaired and we advise on drying the area and restoring the ceiling." },
    ],
    factors: [
      "Whether the source is in your own unit or another unit or common area",
      "Whether the ceiling is plaster, gypsum or a false ceiling",
      "How much of the ceiling void can be reached without opening it",
      "How long the leak has been active and how much damage it has caused",
      "Whether ceiling and paint repair is needed afterwards",
    ],
    faqs: [
      {
        question: "Why is there a stain on my ceiling when it hasn't rained?",
        answer:
          "Most dry-weather ceiling leaks come from plumbing, such as a bathroom, pipe or AC drain above. Tracing it finds which.",
      },
      {
        question: "Should I paint over the ceiling stain?",
        answer:
          "Not until the leak is fixed and the area has dried. Otherwise the stain will come back and may spread.",
      },
      {
        question: "What if the leak is coming from my neighbour above?",
        answer:
          "We document what we find and help coordinate with building management so the source can be repaired.",
      },
      {
        question: "Can a leaking AC cause a ceiling stain?",
        answer:
          "Yes. A blocked AC drain is a common cause. See [[AC drain line clearing|/services/ac-cleaning/ac-drain-line-clearing]].",
      },
      {
        question: "Do you repair the ceiling afterwards?",
        answer:
          "We trace and repair the leak. Our [[painting|/services/painting]] and [[gypsum ceiling|/services/gypsum-false-ceiling]] teams can restore the ceiling once it is dry.",
      },
    ],
    image: sp[3],
    related: ["painting", "gypsum-false-ceiling", "ac-cleaning"],
  },
];
