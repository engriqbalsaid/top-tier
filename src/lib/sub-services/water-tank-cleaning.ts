import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["water-tank-cleaning"];

export const waterTankCleaningSubServices: SubServicePage[] = [
  {
    parent: "water-tank-cleaning",
    slug: "rooftop-tank-cleaning",
    cardTitle: "Rooftop Tank Cleaning",
    title: "Rooftop Water Tank Cleaning",
    seoTitle: "Rooftop Water Tank Cleaning",
    metaDescription:
      "Rooftop water tank cleaning in Dubai: tanks drained, scrubbed, disinfected and rinsed, with the lid, overflow and inlet checked. Free quote.",
    tagline: "Cleaning and disinfection of rooftop water tanks for villas and buildings",
    quickAnswer:
      "Rooftop water tank cleaning drains the tank, pumps out the sludge, scrubs the walls, floor and lid, disinfects the inside, rinses it and refills it. We also check the lid, overflow and inlet so dust and insects cannot get back in, and report any cracks or corroded fittings.",
    intro: [
      "A rooftop tank sits in the sun and the dust. Sand blows in through gaps, sediment settles on the floor, and warm water encourages biofilm to grow on the walls. Because the tank feeds the taps in the property, what builds up in it matters, and it is easy to forget because nobody sees inside.",
      "We agree the timing with you first, so the supply is off when it suits you. We drain the tank and pump out the sludge rather than flushing it down the drains, then scrub every surface, disinfect and rinse before refilling. We check the lid, overflow and inlet and tell you about any damage. For waterproofing problems on the roof, see [[waterproofing|/services/waterproofing]]. The full service is on our [[water tank cleaning in Dubai|/services/water-tank-cleaning]] page.",
    ],
    signs: [
      "Sand or particles in the water from the taps",
      "A musty smell or cloudy or discoloured water",
      "You do not know when the tank was last cleaned",
      "A lid that is damaged, missing or does not close properly",
      "Algae, slime or sediment you can see when you open the lid",
    ],
    scope: [
      { title: "Planning the Shut-Off", text: "We agree the timing with you, so the supply from the tank is off when it causes the least disruption." },
      { title: "Draining and Sludge Removal", text: "We drain the tank, pump out the sludge and take it away, not flush it into the drains." },
      { title: "Scrubbing", text: "We scrub the walls, floor and lid, so we clean every surface, not just rinse it." },
      { title: "Disinfection", text: "We disinfect the inside of the tank, then rinse it before refilling." },
      { title: "Lid, Overflow and Inlet Check", text: "We check the lid, overflow, inlet and float valve so the tank stays clean afterwards." },
      { title: "Condition Report", text: "We report any cracks, leaks or corroded fittings we find." },
    ],
    steps: [
      { title: "Tell Us About the Tank", description: "Send a photo of the tank and tell us its approximate size and whether it serves a villa or a building on WhatsApp." },
      { title: "Agree Timing and Price", description: "We give you an estimate of how long the supply will be off and confirm the price." },
      { title: "Drain, Clean and Disinfect", description: "We drain, scrub, disinfect and rinse the tank." },
      { title: "Refill and Check", description: "We refill, check the lid and fittings and report what we found." },
    ],
    factors: [
      "The size and number of tanks",
      "How much sediment and sludge has built up",
      "How easy the tank is to reach and enter",
      "Whether the lid, float valve or overflow needs repair",
      "Whether the work is for a villa or a building",
    ],
    faqs: [
      {
        question: "How often should a rooftop tank be cleaned in Dubai?",
        answer:
          "Every six months is ideal, and at least once a year for most villas and buildings, or sooner if you notice sediment, smell or discoloured water.",
      },
      {
        question: "Will I have water during the cleaning?",
        answer:
          "The supply from the tank stays off while we drain, clean and refill it. We agree the timing with you in advance to keep disruption to a minimum.",
      },
      {
        question: "How long does rooftop tank cleaning take?",
        answer:
          "It depends on the size of the tank and how much sediment has built up. We give you an estimate when we quote.",
      },
      {
        question: "Can you repair a broken lid or float valve at the same time?",
        answer:
          "Yes. On a rooftop tank the lid, float valve, overflow and inlet are checked as part of the clean, and with your approval a broken part is repaired or replaced on the same visit.",
      },
      {
        question: "How much does rooftop tank cleaning cost?",
        answer:
          "It depends on the size and condition of the tank. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["waterproofing", "leak-detection", "plumbing"],
  },
  {
    parent: "water-tank-cleaning",
    slug: "ground-underground-tank-cleaning",
    cardTitle: "Ground & Underground Tanks",
    title: "Ground and Underground Water Tank Cleaning",
    seoTitle: "Underground & Ground Water Tank Cleaning",
    metaDescription:
      "Ground and underground water tank cleaning in Dubai: storage tanks drained, scrubbed, disinfected and checked, with access arranged first. Free quote.",
    tagline: "Cleaning of ground-level and underground storage tanks",
    quickAnswer:
      "Ground and underground tank cleaning drains and cleans the large storage tanks at ground level or below it, pumping out sludge, scrubbing the surfaces, disinfecting and rinsing. Access is agreed in advance, and we check the hatch, vents and fittings.",
    intro: [
      "Villas and buildings in Dubai often store water in a ground or underground tank before pumping it up to a rooftop tank or distributing it. These tanks are bigger than rooftop ones, harder to reach and easy to overlook, so sediment can build up for years.",
      "Underground tanks are also harder to work in, so we agree the access, timing and arrangements first, drain the tank, remove the sludge, clean every surface, disinfect and rinse before refilling. For buildings the work is usually arranged with the owner or management, since the tank serves every unit. We also check hatches, vents and fittings for faults that let dirt in. For roof tanks see [[rooftop tank cleaning|/services/water-tank-cleaning/rooftop-tank-cleaning]]. The full service is on our [[water tank cleaning in Dubai|/services/water-tank-cleaning]] page.",
    ],
    signs: [
      "Sediment, sand or discoloured water in the supply",
      "A musty smell from the tank or from the water",
      "No record of when the storage tank was last cleaned",
      "A damaged hatch, loose cover or gaps where dust can enter",
      "A tank serving a building where residents have complained about water quality",
    ],
    scope: [
      { title: "Access and Planning", text: "We agree the access, timing and arrangements for a larger or underground tank before starting." },
      { title: "Draining and Sludge Removal", text: "We drain the tank, pump out the sludge and take it away rather than flushing it into the drains." },
      { title: "Scrubbing", text: "We scrub the walls, floor and any internal surfaces, so we clean every surface." },
      { title: "Disinfection and Rinsing", text: "We disinfect and rinse the inside before refilling." },
      { title: "Hatch, Vent and Fittings Check", text: "We check the hatches, vents, inlets, overflows and float valves so dirt cannot get back in." },
      { title: "Condition Report", text: "We report any cracks, leaks or corroded fittings we find." },
    ],
    steps: [
      { title: "Tell Us About the Tank", description: "Send photos of the tank and access, its approximate size and what it serves on WhatsApp." },
      { title: "Plan the Work", description: "We agree access, timing and arrangements with you or your building management and confirm the price." },
      { title: "Drain, Clean and Disinfect", description: "We drain, clean, disinfect and rinse the tank." },
      { title: "Refill and Report", description: "We refill, check the fittings and report what we found." },
    ],
    factors: [
      "The size of the tank and how we reach it",
      "Whether it is a ground-level or underground tank",
      "How much sediment and sludge has built up",
      "Whether the tank serves a villa or a building",
      "Whether hatches, vents or fittings need repair",
    ],
    faqs: [
      {
        question: "Do you clean water tanks in apartment buildings?",
        answer:
          "Yes, we clean tanks for buildings as well as villas. For apartment buildings the work is usually arranged with the building owner or management, since the tanks serve every unit.",
      },
      {
        question: "Are underground tanks cleaned differently?",
        answer:
          "The method is the same, but access is harder. We agree access and arrangements first, and tell you what is needed on site.",
      },
      {
        question: "How long will the supply be off?",
        answer:
          "It depends on the size of the tank and how much has built up. We give you an estimate when we quote and agree the timing in advance.",
      },
      {
        question: "What are the signs my storage tank needs cleaning?",
        answer:
          "Sand or particles in the water, a musty smell, cloudy or discoloured water, or simply not knowing when it was last cleaned are all good reasons to book.",
      },
      {
        question: "How much does ground or underground tank cleaning cost?",
        answer:
          "It depends on the size, access and condition of the tank. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["waterproofing", "plumbing", "commercial-maintenance"],
  },
  {
    parent: "water-tank-cleaning",
    slug: "villa-water-tank-cleaning",
    cardTitle: "Villa Water Tank Cleaning",
    title: "Villa Water Tank Cleaning",
    seoTitle: "Villa Water Tank Cleaning",
    metaDescription:
      "Villa water tank cleaning in Dubai: villa tanks drained, scrubbed, disinfected and checked, often combined with a plumbing check. Free quote.",
    tagline: "Tank cleaning for villas, often combined with a plumbing check",
    quickAnswer:
      "Villa water tank cleaning covers cleaning and disinfecting the tank or tanks that supply a villa, and checks the lid, overflow, inlet and float valve. Owners often combine it with a plumbing check, because the same visit can spot pipe and fitting faults.",
    intro: [
      "A villa usually has at least one tank, and often a roof tank and a ground tank, feeding every tap in the house. Sand, heat and time mean sediment builds up even where the water looks clear, and it is easy to go years without cleaning it.",
      "We clean the tank or tanks, check the fittings and tell you about any faults. Because we are already looking at the water system, villa owners often add a plumbing check and fix small faults such as a worn float valve in the same visit. Regular cleaning can also be part of a villa maintenance plan; see [[villa maintenance|/services/villa-maintenance]] and [[plumbing|/services/plumbing]]. The full service is on our [[water tank cleaning in Dubai|/services/water-tank-cleaning]] page.",
    ],
    signs: [
      "Sediment or sand in taps, aerators or the washing machine filter",
      "A musty smell or cloudy water in the villa",
      "A villa you have just moved into, or one that has been empty",
      "No record of when the tanks were last cleaned",
      "A float valve that sticks, an overflowing tank or a loose lid",
    ],
    scope: [
      { title: "All Villa Tanks", text: "We clean the tank or tanks that supply the villa, whether roof, ground or both." },
      { title: "Draining and Sludge Removal", text: "We drain the tanks, pump out the sludge and take it away rather than flushing it into the drains." },
      { title: "Scrubbing and Disinfection", text: "We scrub every surface, disinfect the inside and rinse it before refilling." },
      { title: "Fittings Check", text: "We check and repair or replace the lid, overflow, inlet and float valve with your approval." },
      { title: "Optional Plumbing Check", text: "We can add a check of visible plumbing around the tank and pump, and report any faults." },
      { title: "Report", text: "We tell you about any cracks, leaks or corroded fittings we find." },
    ],
    steps: [
      { title: "Tell Us About the Villa", description: "Send photos of the tanks and tell us how many there are and when they were last cleaned on WhatsApp." },
      { title: "Agree Timing and Price", description: "We agree a time when the supply can be off and confirm the price." },
      { title: "Clean the Tanks", description: "We drain, scrub, disinfect and rinse the tanks." },
      { title: "Check and Report", description: "We refill, check the fittings and report what we found, with any plumbing issues noted." },
    ],
    factors: [
      "The number and size of tanks",
      "How much sediment has built up",
      "Whether tanks are on the roof, at ground level or both",
      "Whether fittings need repair or replacement",
      "Whether you want a plumbing check added",
    ],
    faqs: [
      {
        question: "How often should a villa water tank be cleaned?",
        answer:
          "Every six months is ideal, and at least once a year for most villas, or sooner if you notice sediment, smell or discoloured water.",
      },
      {
        question: "Can you clean the tanks when I move into a villa?",
        answer:
          "Yes. It is a sensible step when moving in, because you may not know when the tanks were last cleaned. Tell us how many tanks there are.",
      },
      {
        question: "Can you check the plumbing at the same time?",
        answer:
          "Yes. We can check visible plumbing around the tank and pump and fix small faults on the same visit, with your approval.",
      },
      {
        question: "Can tank cleaning be part of a villa maintenance plan?",
        answer:
          "Yes. Regular tank cleaning can be added to a maintenance plan so it happens on a schedule.",
      },
      {
        question: "How much does villa tank cleaning cost?",
        answer:
          "It depends on the number and size of the tanks and their condition. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["villa-maintenance", "plumbing", "waterproofing"],
  },
  {
    parent: "water-tank-cleaning",
    slug: "tank-lid-fitting-repairs",
    cardTitle: "Tank Lid & Fitting Repairs",
    title: "Tank Lid and Fitting Repairs",
    seoTitle: "Tank Lid & Fitting Repairs",
    metaDescription:
      "Water tank lid and fitting repairs in Dubai: lids, float valves, overflows and inlets repaired or replaced. Free quote.",
    tagline: "Repairing lids, float valves, overflows and inlet fittings",
    quickAnswer:
      "Tank lid and fitting repairs fix or replace the parts that keep a water tank working and clean: the lid, float valve, overflow and inlet. We check each one, repair or replace what is faulty and make sure dust and insects can no longer get in.",
    intro: [
      "We can clean a water tank perfectly, but if the lid is cracked or missing, the overflow is open to insects or the float valve is stuck, it will not stay clean or work properly. A stuck float valve can make a tank overflow and waste water, or stop it filling so the supply runs short.",
      "We check the lid, float valve, overflow and inlet and repair or replace what is faulty, with your approval. This can be done on its own or on the same visit as a tank cleaning. If the tank itself has a crack or leak, we report it, and see [[waterproofing|/services/waterproofing]] and [[leak detection|/services/leak-detection]] for related problems. The full service is on our [[water tank cleaning in Dubai|/services/water-tank-cleaning]] page.",
    ],
    signs: [
      "A cracked, warped, missing or ill-fitting tank lid",
      "A tank that overflows or keeps running",
      "A tank that does not fill properly or the supply runs short",
      "Insects, dust or debris inside the tank",
      "A float valve that sticks or is corroded",
    ],
    scope: [
      { title: "Lid Repair and Replacement", text: "We repair or replace damaged or ill-fitting lids so the tank is properly covered." },
      { title: "Float Valve", text: "We adjust, repair or replace the float valves so the tank fills to the right level and stops." },
      { title: "Overflow", text: "We check and protect the overflow pipes so water has a route out but insects and dust cannot enter." },
      { title: "Inlet Fittings", text: "We check and repair or replace the inlet pipes, valves and connections where faulty." },
      { title: "Corroded Parts", text: "We replace corroded fittings and report anything that suggests wider damage." },
      { title: "Testing", text: "We test the fill level and shut-off after repairs." },
    ],
    steps: [
      { title: "Tell Us What You See", description: "Send photos of the tank, lid and fittings and describe the problem on WhatsApp." },
      { title: "Check and Quote", description: "We check the fittings, tell you what is faulty and confirm the price." },
      { title: "Repair or Replace", description: "With your agreement, we repair or replace the faulty parts." },
      { title: "Test", description: "We test filling and shut-off, and check the tank is properly covered." },
    ],
    factors: [
      "Which fittings are faulty",
      "The size and type of the tank and its fittings",
      "Whether the supply has to be shut off for the repair",
      "How easy the tank is to reach",
      "Whether the repair is combined with a tank cleaning",
    ],
    faqs: [
      {
        question: "Can you fix a broken tank lid or float valve at the same time as cleaning?",
        answer:
          "Yes. We check the lid, float valve, overflow and inlet during every cleaning and can repair or replace them on the same visit, with your approval.",
      },
      {
        question: "Can you do repairs without a full cleaning?",
        answer:
          "Yes. Lid and fitting repairs can be booked on their own. If we see the tank needs cleaning we tell you, but the choice is yours.",
      },
      {
        question: "Why does my tank overflow?",
        answer:
          "Usually a stuck or worn float valve that does not shut off the supply. Replacing or adjusting the valve fixes it.",
      },
      {
        question: "Why should the overflow be protected?",
        answer:
          "An open overflow can let insects, dust and debris into the tank. A suitable cover keeps the water flowing out but the dirt out.",
      },
      {
        question: "How much do lid and fitting repairs cost?",
        answer:
          "It depends on the parts and the work needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["plumbing", "leak-detection", "waterproofing"],
  },
];
