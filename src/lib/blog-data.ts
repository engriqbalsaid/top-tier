// Blog articles. Text fields may contain `[[anchor text|/href]]` markers,
// rendered as links by renderRichText (see src/lib/rich-text.tsx).
//
// Every article follows the same shape so it works for search engines and AI
// answer engines alike: a direct quickAnswer up top, key takeaways, question-
// style headings, an FAQ (emitted as FAQPage schema) and cited sources for any
// statistic or regulation. See docs/content-plan.md for the writing checklist.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export interface BlogPost {
  slug: string;
  title: string;
  // Shorter <title> when the headline would run past ~60 characters with " | Top Tier".
  metaTitle?: string;
  description: string;
  keyword: string;
  published: string;
  updated: string;
  readingMinutes: number;
  image: { src: string; alt: string; width: number; height: number };
  // One- or two-sentence direct answer to the headline question.
  quickAnswer: string;
  keyTakeaways: string[];
  sections: { heading: string; blocks: BlogBlock[] }[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; url: string }[];
  relatedServiceSlugs: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "signs-your-water-tank-needs-cleaning",
    title: "Signs Your Water Tank Needs Cleaning and What to Do Next",
    metaTitle: "Signs Your Water Tank Needs Cleaning in Dubai",
    description:
      "Musty smell, cloudy water, sludge or low flow? The signs your water tank needs cleaning, how often Dubai Municipality advises it and what cleaning involves.",
    keyword: "water tank cleaning",
    published: "2026-10-22",
    updated: "2026-10-22",
    readingMinutes: 7,
    image: {
      src: "/images/water-tank/water-tank-cleaning-signs-infographic.webp",
      alt: "Infographic: signs your water tank needs cleaning (foul smell or taste, cloudy or discoloured water, visible dirt or sludge, low water flow) and what to do next: inspect, clean, rinse and schedule regular cleaning every 6 months",
      width: 1536,
      height: 1024,
    },
    quickAnswer:
      "Your water tank needs cleaning if the water smells or tastes musty, looks cloudy or discoloured, carries sand or sludge, or tank-fed taps lose pressure. Dubai Municipality advises residents to clean and disinfect water tanks and plumbing at least every six months, using a company it has approved.",
    keyTakeaways: [
      "The four warning signs are a foul smell or taste, cloudy or discoloured water, visible dirt or sludge, and low water flow.",
      "Dubai Municipality advises cleaning and disinfecting water tanks at least every six months, using approved companies.",
      "In a 2017 study of 40 household water tanks in Dubai, 18 had bacteria levels beyond accepted standards.",
      "A proper clean drains the tank, removes sludge, scrubs and disinfects every surface, then refills it. It is also a chance to fix lids, float valves and leaks.",
    ],
    sections: [
      {
        heading: "What are the signs your water tank needs cleaning?",
        blocks: [
          {
            type: "p",
            text: "Water tanks sit out of sight on the roof or underground, so most people only think about them when something changes at the tap. These four signs are the ones to act on.",
          },
          { type: "h3", text: "1. A foul smell or taste" },
          {
            type: "p",
            text: "A musty, earthy or rotten-egg smell, or a stale or metallic taste, usually means water has been sitting with sediment and biofilm (a slimy layer of bacteria) on the tank walls. It is not just unpleasant: it shows something has changed inside the tank.",
          },
          { type: "h3", text: "2. Cloudy or discoloured water" },
          {
            type: "p",
            text: "Yellow, brown or cloudy water points to sediment, rust from corroded fittings, or disturbed sludge from the bottom of the tank. Run a tap into a clear glass: if the water stays cloudy, or the colour comes back each time, the tank needs attention.",
          },
          { type: "h3", text: "3. Visible dirt, sand or sludge" },
          {
            type: "p",
            text: "Sand in the bottom of a glass, grit in shower heads and tap aerators, or a layer of sludge you can see through the tank's access hatch all mean sediment has built up. Even a thin layer gives bacteria somewhere to grow.",
          },
          { type: "h3", text: "4. Low water flow" },
          {
            type: "p",
            text: "Sediment from a dirty tank collects in pipes, filters, aerators and shower heads and slowly chokes the flow. If pressure has dropped at several taps at once, sediment from the tank is one of the first things to check, along with the pump.",
          },
          {
            type: "image",
            src: "/images/water-tank/water-tank-cleaning-signs-infographic.webp",
            alt: "Infographic: signs your water tank needs cleaning (foul smell or taste, cloudy or discoloured water, visible dirt or sludge, low water flow) and what to do next: inspect, clean, rinse and schedule regular cleaning every 6 months",
            width: 1536,
            height: 1024,
            caption: "The four warning signs, and the four steps to take next.",
          },
          {
            type: "p",
            text: "A useful check: if your property has a tap fed directly from the mains, compare it with a tank-fed tap. If only the tank-fed water smells, looks cloudy or carries sediment, the problem is almost certainly inside the tank.",
          },
        ],
      },
      {
        heading: "Why do water tanks in Dubai get dirty so quickly?",
        blocks: [
          {
            type: "p",
            text: "Dubai's climate works against stored water. Rooftop tanks sit in strong sun for most of the year, and warm water helps bacteria and biofilm grow. Fine dust and sand blow in through loose lids, vents and overflow pipes, then settle on the tank floor as sediment.",
          },
          {
            type: "p",
            text: "Research backs this up. A 2017 study led by a Zayed University researcher tested water from 40 household tanks in Dubai and found that 18 of them, 45%, had bacteria levels beyond local and widely accepted international standards. The researchers also found that many residents were not aware of the need to keep their tanks clean.",
          },
          {
            type: "p",
            text: "A dirty tank affects more than water quality. The sediment it sends into the pipes adds to the scale Dubai's hard water already leaves behind, which shortens the life of water heaters, filters, taps and mixers. Read our [[Water Heater Services|/services/water-heater]] page for how this affects geysers.",
          },
        ],
      },
      {
        heading: "How often should a water tank be cleaned in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Dubai Municipality advises residents to clean and disinfect water tanks and plumbing systems at least every six months, using companies it has approved. Treat that as the baseline, not the target.",
          },
          { type: "p", text: "Book a cleaning sooner, whatever the schedule, if:" },
          {
            type: "ul",
            items: [
              "You notice any of the four warning signs above.",
              "You are moving into a villa or apartment and do not know when the tank was last cleaned.",
              "The property has been empty for a long period and the water has been standing.",
              "There has been construction work nearby, which raises dust levels.",
              "The tank lid was left open or damaged, letting in dust, insects or birds.",
            ],
          },
          {
            type: "p",
            text: "If a property has more than one tank, such as an underground tank feeding a rooftop tank, each one needs cleaning. Cleaning only the rooftop tank leaves the source of the sediment in place.",
          },
        ],
      },
      {
        heading: "What does professional water tank cleaning involve?",
        blocks: [
          {
            type: "p",
            text: "A proper clean takes the tank out of service, removes everything that has settled in it and disinfects every surface before the water goes back on. The usual steps are:",
          },
          {
            type: "ol",
            items: [
              "Agree the timing, so the water supply is off when it causes the least disruption.",
              "Isolate the tank: close the inlet and outlet valves and switch off the pump.",
              "Drain the tank completely and pump out the sludge.",
              "Scrub the walls, floor, corners and underside of the lid.",
              "Rinse until the water runs clear and all loosened debris is out.",
              "Disinfect every internal surface with a disinfectant suitable for drinking-water tanks, and leave it for the required contact time.",
              "Flush out the disinfectant, refill the tank and reconnect the supply.",
              "Check the lid, float valve, overflow and inlet, and report any cracks, leaks or corroded fittings.",
            ],
          },
          {
            type: "p",
            text: "Household bleach, pool chemicals and scented cleaners are not suitable for a drinking-water tank. Ask the company which disinfectant they use before the work starts.",
          },
        ],
      },
      {
        heading: "How do you choose a water tank cleaning company in Dubai?",
        blocks: [
          { type: "p", text: "Before you book, ask the company:" },
          {
            type: "ul",
            items: [
              "Are you approved by Dubai Municipality for water tank cleaning? Ask to see the approval and check that it is in the same company name as your quote.",
              "Which disinfectant do you use, and is it suitable for drinking water?",
              "What exactly is included: draining, desludging, scrubbing, disinfection, refilling?",
              "How long will the water be off?",
              "Will I get a written report afterwards, including anything that needs repair?",
            ],
          },
          {
            type: "p",
            text: "A clear written quote that answers these questions is a good sign. A verbal price with no detail of the scope is not.",
          },
        ],
      },
      {
        heading: "What if water tank cleaning uncovers other problems?",
        blocks: [
          {
            type: "p",
            text: "A tank that has not been cleaned for a long time often has other faults that only show once it is drained: a worn float valve that lets the tank overflow, a cracked or ill-fitting lid, corroded inlet and outlet fittings, or cracks in the tank walls or base.",
          },
          {
            type: "p",
            text: "These are cheapest to fix while the tank is already empty and isolated. Leaking pipework and valves are a job for our [[Plumbing Works|/services/plumbing]] team, and cracks that let water seep into the slab or the ceiling below are a [[Waterproofing|/services/waterproofing]] job. Having both trades in one company means one visit instead of three contractors.",
          },
          {
            type: "p",
            text: "For villas, tank cleaning can be added to a [[villa maintenance|/services/villa-maintenance]] plan so it happens on a schedule rather than when someone remembers. See our [[water tank cleaning service|/services/water-tank-cleaning]] for what we include, or [[contact us|/contact]] for a quote.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should I clean my water tank in Dubai?",
        answer:
          "Dubai Municipality advises cleaning and disinfecting water tanks and plumbing at least every six months, using approved companies. Clean sooner if you notice a smell, cloudy water, sediment or low flow, after a long vacancy, or after construction nearby.",
      },
      {
        question: "Can I clean my water tank myself?",
        answer:
          "Dubai Municipality's advice is to use an approved company. Cleaning a tank properly means isolating it, removing sludge, scrubbing and disinfecting with a product suitable for drinking water, and climbing into a confined space, which carries real risks without the right equipment.",
      },
      {
        question: "How long will I be without water during tank cleaning?",
        answer:
          "It depends on the size of the tank and how much sludge has built up. Ask for an estimate with the quote and agree a time when being without water causes the least disruption.",
      },
      {
        question: "Will cleaning the tank fix low water pressure?",
        answer:
          "Sometimes. If sediment from the tank has been clogging aerators, filters and shower heads, cleaning the tank and those fittings helps. If pressure stays low afterwards, the pump, float valve or pipework needs checking.",
      },
      {
        question: "Who cleans the water tank in an apartment building?",
        answer:
          "In most apartment buildings the tanks serve every unit and are the responsibility of the building owner or management, not individual residents. If you notice warning signs, report them to building management.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Safe Water for a Healthy Community initiative (via Zawya)",
        url: "https://www.zawya.com/en/press-release/government-news/dubai-municipality-launches-safe-water-for-a-healthy-community-initiative-hqha6skk",
      },
      {
        label: "Khan & AlMadani (2017), Assessment of microbial quality in household water tanks in Dubai, Environmental Engineering Research 22(1)",
        url: "https://doi.org/10.4491/eer.2016.051",
      },
    ],
    relatedServiceSlugs: ["water-tank-cleaning", "plumbing", "waterproofing"],
  },  {
    slug: "why-is-my-ac-not-cooling",
    title: "Why Is My AC Not Cooling? 9 Common Causes in Dubai Homes",
    metaTitle: "Why Is My AC Not Cooling? 9 Common Causes",
    description:
      "AC running but not cooling? The 9 most common causes in Dubai homes, from dirty filters and coils to low refrigerant, and which ones need a technician.",
    keyword: "ac not cooling",
    published: "2026-10-26",
    updated: "2026-10-26",
    readingMinutes: 7,
    image: {
      src: "https://images.unsplash.com/photo-1762341123870-d706f257a12e?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Close-up of a white split AC indoor unit mounted on a wall",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "An AC that runs but doesn't cool is most often caused by a dirty filter, dirty coils, a blocked or overheating outdoor unit, or low refrigerant from a leak. Wrong thermostat settings, a frozen coil, a blocked drain, electrical faults and leaking ducts are the other common causes.",
    keyTakeaways: [
      "Check the simple things first: the mode and temperature setting, the remote's batteries and the filter.",
      "The U.S. Department of Energy says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5–15%.",
      "Low refrigerant means there is a leak. It should be found and repaired, not just topped up.",
      "Ice on the pipes or coil, a burning smell, or a tripping breaker are signs to switch the AC off and call a technician.",
    ],
    sections: [
      {
        heading: "What should you check first when your AC is not cooling?",
        blocks: [
          {
            type: "p",
            text: "Start with the checks that take a minute and need no tools. A surprising number of \"broken\" air conditioners are set to the wrong mode or have a filter full of dust.",
          },
          {
            type: "ol",
            items: [
              "Check the remote or thermostat is set to Cool (not Fan, Dry or Auto), with a temperature below the room temperature.",
              "Replace the remote's batteries if the display is faint or the unit doesn't beep when you press a button.",
              "Open the indoor unit's front panel and look at the filter. If it is grey with dust, clean it.",
              "Go outside and check the outdoor unit is running: you should hear it and see the fan turning.",
              "Check the breaker for the AC hasn't tripped.",
            ],
          },
          {
            type: "p",
            text: "If none of these fixes it, one of the causes below is likely.",
          },
        ],
      },
      {
        heading: "What are the most common causes of an AC not cooling?",
        blocks: [
          { type: "h3", text: "1. Wrong thermostat or remote settings" },
          {
            type: "p",
            text: "Fan mode only moves air, and Dry mode cools very little. A thermostat that is reading the wrong temperature, for example because it sits in direct sun, can also stop the AC from cooling properly.",
          },
          { type: "h3", text: "2. A dirty filter" },
          {
            type: "p",
            text: "A clogged filter restricts airflow, which reduces both cooling and efficiency. The U.S. Department of Energy says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5–15%. In Dubai's dusty conditions, filters fill up quickly during heavy summer use.",
          },
          { type: "h3", text: "3. Dirty coils" },
          {
            type: "p",
            text: "The indoor coil absorbs heat from the room and the outdoor coil releases it outside. When either is coated in dust, the heat transfer drops and the AC runs longer without reaching the set temperature. Coil cleaning is part of a proper [[AC service|/services/ac-maintenance-repair]].",
          },
          { type: "h3", text: "4. A blocked or overheating outdoor unit" },
          {
            type: "p",
            text: "The outdoor unit needs space to release heat. Boxes stored against it, sand blocking the fins, or a unit in a tight, unventilated spot can make it overheat and cool poorly, especially on the hottest afternoons.",
          },
          { type: "h3", text: "5. Low refrigerant (gas) from a leak" },
          {
            type: "p",
            text: "Refrigerant doesn't get used up. If it is low, there is a leak somewhere. A technician should find and repair the leak and then recharge the system. Topping up without fixing the leak only works until the gas escapes again.",
          },
          { type: "h3", text: "6. A frozen evaporator coil" },
          {
            type: "p",
            text: "Ice on the indoor coil or on the copper pipes is usually caused by restricted airflow (a dirty filter or coil) or low refrigerant. Switch the AC to Fan mode or off to let it thaw, then have the cause fixed.",
          },
          { type: "h3", text: "7. A blocked drain" },
          {
            type: "p",
            text: "A clogged condensate drain makes the indoor unit leak, and on some systems a safety switch stops the cooling when the drain pan fills up. See our guide to [[water leaking from a split AC|/blog/split-ac-leaking-water-indoor-unit]].",
          },
          { type: "h3", text: "8. Electrical and control faults" },
          {
            type: "p",
            text: "Worn compressor and fan controls, a failed capacitor or a faulty control board can stop the compressor or outdoor fan from starting. These need a technician to test the electrical parts safely.",
          },
          { type: "h3", text: "9. Leaking or blocked ducts" },
          {
            type: "p",
            text: "In ducted and central systems, cold air can escape through leaking ducts or be held back by dust and debris before it reaches the room. Rooms at the end of a long duct run are usually affected first. Our [[AC duct cleaning|/services/ac-duct-cleaning]] service deals with this.",
          },
        ],
      },
      {
        heading: "When should you call an AC technician?",
        blocks: [
          { type: "p", text: "Switch the AC off and book a technician if you notice:" },
          {
            type: "ul",
            items: [
              "Ice on the pipes or the indoor coil",
              "A burning smell, or a breaker that trips again after you reset it",
              "The indoor fan running but the outdoor unit silent (see [[split AC not cooling but the fan is running|/blog/split-ac-not-cooling-fan-running]])",
              "Hissing or bubbling sounds, which can point to a refrigerant leak",
              "Weak cooling that continues after cleaning the filter",
            ],
          },
          {
            type: "p",
            text: "Our technicians diagnose the cause before any work starts, then clean, repair or recharge the system as needed. See our [[AC maintenance and repair service|/services/ac-maintenance-repair]] or [[contact us|/contact]] to book.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should I switch off my AC if it's not cooling?",
        answer:
          "If there is ice on the pipes, a burning smell or a tripping breaker, switch it off straight away. Otherwise, check the settings and filter first. If it still won't cool, switch it off and book a technician rather than leaving it running.",
      },
      {
        question: "Can low AC gas just be topped up?",
        answer:
          "Refrigerant doesn't get used up, so low gas means there is a leak. The leak should be found and repaired before the system is recharged, otherwise the gas escapes again.",
      },
      {
        question: "Why does my AC cool at night but not in the afternoon?",
        answer:
          "In the afternoon the heat load is at its highest. A dirty filter or coil, an outdoor unit in direct sun with poor airflow, or low refrigerant can leave the AC just able to cope at night but not in peak heat.",
      },
      {
        question: "How often should an AC be serviced in Dubai?",
        answer:
          "For units running most of the year, a thorough AC cleaning every three to four months is a sensible schedule, because dust and sand clog filters and coils faster than in milder climates. Clean washable filters more often during summer.",
      },
      {
        question: "Can a dirty filter really stop an AC from cooling?",
        answer:
          "Yes. A clogged filter restricts airflow, which reduces cooling and can cause the indoor coil to freeze. Cleaning it is the first thing to try.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "ac-duct-cleaning", "villa-maintenance"],
  },
  {
    slug: "split-ac-leaking-water-indoor-unit",
    title: "Water Leaking From Your Split AC Indoor Unit: Causes and What to Do",
    metaTitle: "Split AC Leaking Water Indoors: Causes & Fixes",
    description:
      "Water dripping from your split AC's indoor unit? The common causes, from blocked drains to frozen coils, what to do first and when to call a technician.",
    keyword: "water leakage from ac",
    published: "2026-10-27",
    updated: "2026-10-27",
    readingMinutes: 6,
    image: {
      src: "https://images.unsplash.com/photo-1759772238012-9d5ad59ae637?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Split AC indoor unit on a wall with its pipe trunking running down below it",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "A split AC leaks water indoors when the condensate can't drain away. The most common cause is a drain line blocked by dust and slime. Other causes are a cracked or overflowing drain pan, a unit that isn't level, a frozen coil melting, or pipes that sweat because their insulation is damaged.",
    keyTakeaways: [
      "An AC removes moisture from the air, and in humid Dubai weather that is a lot of water to drain away.",
      "A blocked condensate drain line is the most common cause of indoor leaks.",
      "A frozen coil from a dirty filter or low refrigerant can also cause leaks when the ice melts.",
      "Switch the unit off and protect walls, furniture and electrics until the cause is fixed.",
    ],
    sections: [
      {
        heading: "Why does a split AC produce water at all?",
        blocks: [
          {
            type: "p",
            text: "As warm, humid air passes over the cold indoor coil, moisture condenses on it, just like water forming on a cold glass. That water drips into a drain pan and runs out through a drain pipe. In humid weather, especially near the coast in areas like Dubai Marina, JBR and Palm Jumeirah, a unit can produce a lot of water. Any blockage quickly turns into a leak.",
          },
        ],
      },
      {
        heading: "What causes water to leak from the indoor unit?",
        blocks: [
          { type: "h3", text: "1. A blocked drain line" },
          {
            type: "p",
            text: "Dust that gets past the filter mixes with condensate and forms a slime that narrows and then blocks the drain pipe. The water backs up into the pan and overflows from the front or bottom of the unit. This is the most common cause by far.",
          },
          { type: "h3", text: "2. A cracked or overflowing drain pan" },
          {
            type: "p",
            text: "An old or damaged pan can crack, and a pan full of sludge holds less water before it overflows.",
          },
          { type: "h3", text: "3. A unit that isn't level" },
          {
            type: "p",
            text: "The indoor unit needs a slight fall towards the drain outlet. If it was installed level or tilted the wrong way, or the bracket has moved, water collects at the wrong end and drips out.",
          },
          { type: "h3", text: "4. A frozen coil melting" },
          {
            type: "p",
            text: "A dirty filter or low refrigerant can make the coil freeze. When the ice melts, more water arrives than the pan can handle. If you see ice on the pipes, this is the likely cause. Read [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]] for more on frozen coils.",
          },
          { type: "h3", text: "5. Damaged pipe insulation" },
          {
            type: "p",
            text: "The copper pipes carry very cold refrigerant. If their insulation is torn or missing, condensation forms on the pipe itself and drips down the wall.",
          },
          { type: "h3", text: "6. A drain pipe that slopes the wrong way or has come loose" },
          {
            type: "p",
            text: "Drain pipes need to fall all the way to where they discharge. A section that sags, rises or has come apart inside the trunking will leak.",
          },
        ],
      },
      {
        heading: "What should you do when your AC is leaking water?",
        blocks: [
          {
            type: "ol",
            items: [
              "Switch the AC off so it stops producing more water.",
              "Move furniture and electrical items away, and put a towel or container under the unit.",
              "Check the filter. If it is clogged, clean it.",
              "Look for ice on the pipes. If there is ice, leave the unit off to thaw.",
              "Book a technician to clear and flush the drain line and find the cause.",
            ],
          },
          {
            type: "p",
            text: "Don't keep running a leaking AC. Water running down a wall can damage paint, plaster and the wall itself, and water near sockets is a safety risk. If water is coming through the ceiling rather than the AC, see [[what to do about a ceiling leak|/blog/ceiling-water-leak-dubai-apartment]].",
          },
        ],
      },
      {
        heading: "How do you stop an AC from leaking again?",
        blocks: [
          {
            type: "p",
            text: "Regular servicing is the best prevention. The U.S. Department of Energy recommends checking the unit's drain to make sure it isn't clogged, and in Dubai's dust and humidity that means flushing the drain line as part of every service. Keeping the filter clean also reduces the dust that turns into slime in the drain.",
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] includes clearing the condensate drain and checking the drain tray. [[Contact us|/contact]] if your AC is leaking now.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is it safe to use an AC that is leaking water?",
        answer:
          "It's best to switch it off. The water can damage walls, ceilings and furniture, and water near electrical sockets or the unit's wiring is a safety risk.",
      },
      {
        question: "Can I unblock the AC drain myself?",
        answer:
          "You can clean the filter and check for obvious blockages at the drain outlet. The drain line usually runs inside a wall or ceiling, so a technician should flush it properly and check for other causes.",
      },
      {
        question: "Why does my AC leak only on humid days?",
        answer:
          "On humid days the AC removes more moisture, so more water flows through the drain. A partly blocked drain can cope on dry days but overflow when the volume goes up.",
      },
      {
        question: "Does low gas cause an AC to leak water?",
        answer:
          "It can. Low refrigerant can make the coil freeze, and when the ice melts the pan can overflow. The refrigerant leak needs to be found and repaired.",
      },
      {
        question: "How often should the AC drain line be cleaned?",
        answer:
          "Flushing the drain line should be part of every AC service. In Dubai that usually means every three to four months for units running most of the year.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "apartment-maintenance", "painting"],
  },
  {
    slug: "ceiling-water-leak-dubai-apartment",
    title: "Water Leaking From the Ceiling in a Dubai Apartment: What to Do First",
    metaTitle: "Ceiling Water Leak in a Dubai Apartment? Act Fast",
    description:
      "Water dripping from your ceiling? What to do first, the usual sources in Dubai apartments, who is responsible under Dubai tenancy law and how it gets fixed.",
    keyword: "ceiling water leakage",
    published: "2026-10-28",
    updated: "2026-10-28",
    readingMinutes: 7,
    image: {
      src: "https://images.unsplash.com/photo-1737739973200-61c2ae4d1272?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Water-damaged ceiling with plaster and paint peeling away in a room",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "If water is leaking from your ceiling, switch off the electricity to that area, contain the water, take photos and report it to your landlord or building management straight away. In Dubai apartments the usual sources are a bathroom or pipe in the unit above, an AC drain in the ceiling void, or the roof on top floors.",
    keyTakeaways: [
      "Safety first: turn off the power to lights and sockets near the leak.",
      "Common sources are the bathroom or pipes in the unit above, AC drains in the ceiling, and roofs or terraces on top floors.",
      "Under Dubai's tenancy law (Law No. 26 of 2007, Article 16), the landlord is responsible for maintenance and repairs unless the contract says otherwise.",
      "Tenants may not carry out maintenance works without the landlord's permission (Article 19), so report the leak before arranging repairs.",
    ],
    sections: [
      {
        heading: "What should you do first when water leaks from the ceiling?",
        blocks: [
          {
            type: "ol",
            items: [
              "Switch off the electricity to the affected area at the distribution board, especially if water is near a light fitting or socket.",
              "Put buckets or containers under the drip and move furniture and electronics out of the way.",
              "If the ceiling is sagging or bulging, keep people out from underneath it. It may be holding water.",
              "Take photos and videos of the leak and any damage, with the date.",
              "Report it in writing to your landlord or building management, and to your neighbour upstairs if the leak is coming from their unit.",
            ],
          },
          {
            type: "p",
            text: "Don't poke holes in a bulging ceiling or start opening it yourself. Leave that to whoever is repairing it, once the source has been found.",
          },
        ],
      },
      {
        heading: "Where do ceiling leaks in Dubai apartments usually come from?",
        blocks: [
          { type: "h3", text: "The bathroom or pipes in the unit above" },
          {
            type: "p",
            text: "A leaking shower mixer, a failed seal around the shower tray, blocked or cracked floor drains, or bathroom waterproofing that has failed can all send water into the ceiling below. Leaks that appear when the neighbour showers point strongly to their bathroom.",
          },
          { type: "h3", text: "AC drains and units in the ceiling void" },
          {
            type: "p",
            text: "Many Dubai apartments have concealed AC units above the false ceiling. A blocked condensate drain or overflowing drain tray drips straight through the ceiling, often near an AC grille. Leaks that appear when the AC is running point to this. See our guide to [[AC water leaks|/blog/split-ac-leaking-water-indoor-unit]].",
          },
          { type: "h3", text: "Supply and drainage pipes" },
          {
            type: "p",
            text: "A leaking joint on a water supply pipe drips all the time. A leak on a drainage pipe only drips when water is being used upstairs.",
          },
          { type: "h3", text: "The roof, terrace or balcony above" },
          {
            type: "p",
            text: "On top floors, and under terraces and balconies, failed roof waterproofing is the usual cause. These leaks often appear or get worse after rain.",
          },
        ],
      },
      {
        heading: "Who is responsible for fixing a ceiling leak in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Dubai's tenancy law, Law No. 26 of 2007, sets out the starting point. Article 16 makes the landlord responsible for the property's maintenance works and for repairing any defect or damage, unless the landlord and tenant have agreed otherwise. Article 19 says the tenant may not carry out maintenance works without the landlord's permission.",
          },
          {
            type: "p",
            text: "In practice, report the leak to your landlord or their property manager in writing and keep a copy. If the source is in another unit or in the building's shared systems, the landlord and building management will usually need to coordinate the repair. Check your tenancy contract too, since it may set out who handles minor maintenance. This article is general information, not legal advice.",
          },
        ],
      },
      {
        heading: "How is a ceiling water leak fixed in a Dubai apartment?",
        blocks: [
          {
            type: "p",
            text: "The repair always starts with the source, not the ceiling. A plumber traces the leak, for example by checking the bathroom above, the AC drain or the pipework, and fixes it. Only then is the ceiling dried out and repaired. Patching and repainting a stain before the source is fixed just means doing it twice.",
          },
          {
            type: "ul",
            items: [
              "Pipe, drain and fitting leaks: our [[plumbing team|/services/plumbing]]",
              "Failed bathroom, roof or terrace waterproofing: our [[waterproofing service|/services/waterproofing]]",
              "Damaged gypsum ceiling boards: [[false ceiling repair|/services/gypsum-false-ceiling]]",
              "Stains and peeling paint once everything is dry: [[painting|/services/painting]]",
            ],
          },
          {
            type: "p",
            text: "Because all of these trades are in one team, the source and the damage can be fixed together. Landlords and property managers can [[contact us|/contact]] for an inspection, or see our [[apartment maintenance service|/services/apartment-maintenance]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is a ceiling water leak an emergency?",
        answer:
          "Treat it as urgent if water is near electrics, the ceiling is sagging, or the leak is heavy and constant. Switch off the power to the area and report it straight away.",
      },
      {
        question: "Who pays for a ceiling leak caused by the apartment upstairs?",
        answer:
          "Your landlord is your first point of contact under Dubai's tenancy law. Where the leak comes from another unit, the landlords and building management involved usually settle responsibility between them. Check your tenancy contract and seek advice for your specific case.",
      },
      {
        question: "Can I repair the ceiling leak myself as a tenant?",
        answer:
          "Article 19 of Law No. 26 of 2007 says tenants may not carry out maintenance works without the landlord's permission. Report the leak and agree the repair with your landlord first.",
      },
      {
        question: "How long does a ceiling take to dry after a leak?",
        answer:
          "It depends on how much water got in and the ceiling material. The source must be fixed first, and the area should be completely dry before it is repaired and painted.",
      },
      {
        question: "Why does my ceiling only leak when the AC is on?",
        answer:
          "That usually points to the AC's condensate drain or drain tray above the false ceiling. The drain line may be blocked, or the tray may be overflowing or cracked.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["plumbing", "waterproofing", "apartment-maintenance"],
  },
  {
    slug: "move-out-painting-dubai",
    title: "Move-Out Painting in Dubai: What Tenants and Landlords Need to Know",
    metaTitle: "Move-Out Painting in Dubai: A Guide for Tenants",
    description:
      "Moving out in Dubai? When repainting is needed, what Dubai's tenancy law says about wear and tear, and how to plan the painting before handover.",
    keyword: "move out painting dubai",
    published: "2026-10-29",
    updated: "2026-10-29",
    readingMinutes: 6,
    image: {
      src: "/images/painting/move-out-painting-empty-apartment-dubai.jpg",
      alt: "Freshly painted empty apartment room after move-out painting in Dubai",
      width: 884,
      height: 588,
    },
    quickAnswer:
      "Under Dubai's tenancy law, a tenant must hand the property back in the condition they received it, except for ordinary wear and tear. Whether you need to repaint depends on your tenancy contract and the walls' condition. Holes, stains, marks and colour changes usually need fixing before handover.",
    keyTakeaways: [
      "Article 21 of Dubai Law No. 26 of 2007 requires tenants to return the property in the condition they received it, except for ordinary wear and tear.",
      "Many tenancy contracts include specific terms about repainting, so check yours first.",
      "Photos and a condition report from move-in are the best evidence of the walls' original state.",
      "Book move-out painting early, because the end of the month is the busiest time.",
    ],
    sections: [
      {
        heading: "Do you have to repaint when moving out in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Article 21 of Dubai Law No. 26 of 2007 says the tenant must hand the property back to the landlord in the same condition in which they received it, except for ordinary wear and tear. So the law doesn't automatically require repainting. It requires the walls to be in the condition you received them, allowing for normal wear.",
          },
          {
            type: "p",
            text: "Your tenancy contract matters too. Many contracts include a clause about repainting or about deductions from the security deposit for painting, so read yours before you decide. This article is general information, not legal advice. If you and your landlord disagree, Dubai's Rental Disputes Settlement Centre handles tenancy disputes.",
          },
        ],
      },
      {
        heading: "What counts as ordinary wear and tear on walls in a Dubai rental?",
        blocks: [
          {
            type: "p",
            text: "The law doesn't list examples, but in practice the difference is usually between gradual ageing and damage.",
          },
          {
            type: "p",
            text: "Usually treated as wear and tear:",
          },
          {
            type: "ul",
            items: [
              "Slight fading from sunlight",
              "Light scuffs in hallways and behind furniture",
              "Minor hairline cracks from the building settling",
            ],
          },
          {
            type: "p",
            text: "Usually treated as damage to put right:",
          },
          {
            type: "ul",
            items: [
              "Holes from nails, screws, wall-mounted TVs and shelves",
              "Stains, grease marks, crayon and pen",
              "Walls painted a different colour without the landlord's agreement",
              "Damage from leaks or mould that wasn't reported",
            ],
          },
        ],
      },
      {
        heading: "How do you plan move-out painting?",
        blocks: [
          {
            type: "ol",
            items: [
              "Find your move-in photos or condition report, and your contract's terms on painting.",
              "Walk through every room and note holes, marks, stains and any coloured walls.",
              "Book the painters early. Weeks around the end of the month fill up first.",
              "Schedule painting after your furniture has gone, so walls are easy to reach and nothing is in the way.",
              "Leave time for the paint to dry and the smell to clear before the handover inspection.",
            ],
          },
          {
            type: "p",
            text: "Good preparation matters as much as the paint. Holes need filling and sanding, stains may need a stain-blocking primer so they don't show through, and coloured walls usually need extra coats to return to the original shade.",
          },
        ],
      },
      {
        heading: "What should Dubai landlords do between tenancies?",
        blocks: [
          {
            type: "p",
            text: "For landlords, the handover is the best time to repaint, while the property is empty. A fresh coat helps a unit rent faster and gives the next tenant a clean starting point. Record the condition with photos at both move-out and move-in, so any future dispute is easier to settle.",
          },
          {
            type: "p",
            text: "We repaint apartments and villas across Dubai between tenancies, including filling, sanding and priming. See our [[painting services|/services/painting]], or our [[apartment maintenance|/services/apartment-maintenance]] service if other repairs are needed before the next tenant. [[Contact us|/contact]] for a quote.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can my landlord deduct painting costs from my security deposit?",
        answer:
          "That depends on your tenancy contract and on whether the walls are in worse condition than ordinary wear and tear. If you disagree with a deduction, discuss it with your landlord first. Dubai's Rental Disputes Settlement Centre handles disputes that can't be resolved.",
      },
      {
        question: "Do I need to repaint if I only lived there for a year?",
        answer:
          "Not necessarily. The legal test is whether the walls are back in the condition you received them, apart from ordinary wear and tear. Fill holes and clean or touch up marks. Your contract may also have specific terms.",
      },
      {
        question: "Can I just touch up the marks instead of repainting?",
        answer:
          "Sometimes. Touch-ups can show as patches if the original paint has faded or the colour doesn't match exactly, so repainting the whole wall often gives a better result.",
      },
      {
        question: "What colour should I repaint the walls?",
        answer:
          "Return them to the original colour. If you painted a feature wall in a different colour, it will need to go back to the original shade, which usually takes extra coats.",
      },
      {
        question: "How early should I book move-out painting?",
        answer:
          "As soon as you know your move-out date, especially if it falls near the end of the month, which is the busiest time for handovers.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["painting", "apartment-maintenance", "villa-maintenance"],
  },
  {
    slug: "water-heater-leaking-from-bottom",
    title: "Water Heater Leaking From the Bottom: Repair or Replace?",
    metaTitle: "Water Heater Leaking From the Bottom: What to Do",
    description:
      "Water heater leaking from the bottom? What to do first, how to tell a fitting or relief valve leak from a failed tank, and when to repair or replace.",
    keyword: "water heater leak",
    published: "2026-10-30",
    updated: "2026-10-30",
    readingMinutes: 6,
    image: {
      src: "/images/water-heater/repair.jpg",
      alt: "Technician repairing the pipe connections under a wall-mounted water heater",
      width: 1200,
      height: 800,
    },
    quickAnswer:
      "Water at the bottom of a water heater often comes from a leaking fitting or valve above it, or from the pressure relief valve. These can usually be repaired. If the water is coming from the tank body itself, the inner tank has corroded through and the heater needs replacing.",
    keyTakeaways: [
      "Switch off the power to the heater and close the cold water supply valve as soon as you see a leak.",
      "Leaks from pipe connections, valves and the drain valve can usually be repaired.",
      "A dripping pressure relief valve is a warning sign. It should never be plugged or capped.",
      "A leak from the tank body means the tank has failed, so the heater needs replacing.",
    ],
    sections: [
      {
        heading: "What should you do first when your water heater is leaking?",
        blocks: [
          {
            type: "ol",
            items: [
              "Switch off the electricity to the water heater at its isolator switch or the breaker.",
              "Close the cold water supply valve on the pipe going into the heater.",
              "Put a container under the leak and keep the area dry, especially around electrical points.",
              "Don't open the heater's cover or touch the wiring.",
              "Book a plumber or water heater technician.",
            ],
          },
        ],
      },
      {
        heading: "Where is the water from a leaking water heater actually coming from?",
        blocks: [
          {
            type: "p",
            text: "Water collects at the bottom of the heater, but that isn't always where it starts. Dry the outside of the heater and the pipes with a cloth, then watch where fresh water appears.",
          },
          { type: "h3", text: "Pipe connections and valves above the heater" },
          {
            type: "p",
            text: "A loose or corroded fitting, a worn hose or a leaking isolation valve can drip down the side of the heater and collect underneath. This is usually a simple repair.",
          },
          { type: "h3", text: "The pressure relief valve" },
          {
            type: "p",
            text: "Every storage water heater should have a temperature and pressure relief valve. It releases water if the temperature or pressure inside gets too high. Occasional drips can be normal as the water expands during heating, but a constant drip or flow means the pressure or temperature is too high, or the valve itself is faulty. Never plug, cap or remove this valve, because it is a key safety device.",
          },
          { type: "h3", text: "The drain valve" },
          {
            type: "p",
            text: "Many heaters have a drain valve near the bottom. If it isn't fully closed or its washer has worn, it will drip. It can usually be tightened or replaced.",
          },
          { type: "h3", text: "The tank body" },
          {
            type: "p",
            text: "If water is seeping from the tank's casing or the seams, with no leaking fitting or valve above, the inner tank has corroded. A leaking tank can't be repaired reliably, so the heater needs replacing.",
          },
        ],
      },
      {
        heading: "Should you repair or replace a leaking water heater?",
        blocks: [
          {
            type: "p",
            text: "Repair makes sense when the leak is from a fitting, hose, valve or the drain valve, and the heater is otherwise working well. Replacement makes sense when:",
          },
          {
            type: "ul",
            items: [
              "The tank body itself is leaking",
              "There is rust on the casing or rusty water from the hot taps",
              "The heater is old and has had several faults",
              "There is heavy scale and sediment inside an older tank",
            ],
          },
          {
            type: "p",
            text: "Dubai's hard water speeds up scale and sediment inside the tank. A U.S. Department of Energy guide notes that higher water temperature settings speed up sediment build-up, and describes a standard that calls for draining storage heaters twice a year to remove scale and sediment. Regular descaling is one of the best ways to help a tank last.",
          },
          {
            type: "p",
            text: "Our [[water heater service|/services/water-heater]] covers repair, replacement and descaling for electric and gas water heaters. For a same-day replacement of a single geyser, our plumbing brand [[Rapid Plumbers Dubai|https://rapidplumbersdubai.com/services/water-heater-installation]] installs all brands. [[Contact us|/contact]] if your heater is leaking now.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is a leaking water heater dangerous?",
        answer:
          "The water itself can damage floors, walls and ceilings below, and water near electrical connections is a safety risk. A pressure relief valve that keeps discharging can mean the pressure or temperature is too high. Switch the heater off and have it checked.",
      },
      {
        question: "Can a leaking water heater tank be repaired?",
        answer:
          "Not reliably. A leak from the tank body means the inner tank has corroded through, and the heater should be replaced. Leaks from fittings and valves can usually be repaired.",
      },
      {
        question: "Why is my water heater's relief valve dripping?",
        answer:
          "Occasional drips can happen as the water expands while heating. A constant drip or flow suggests the pressure or temperature is too high, or the valve is faulty. Have it checked, and never plug the valve.",
      },
      {
        question: "Can I keep using a water heater that leaks a little?",
        answer:
          "It's better not to. Small leaks usually get worse, and water near the heater's electrics is a risk. Switch it off and have the source found.",
      },
      {
        question: "How can I make my next water heater last longer?",
        answer:
          "Have it descaled regularly, keep the temperature at a sensible setting, have the relief valve checked, and fix small leaks at the fittings as soon as they appear.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Building America: Strategy Guideline: Proper Water Heater Selection (2015)",
        url: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/strategy-guideline-water-heater-selection.pdf",
      },
    ],
    relatedServiceSlugs: ["water-heater", "plumbing", "water-tank-cleaning"],
  },
  {
    slug: "split-ac-not-cooling-fan-running",
    title: "Split AC Not Cooling but the Fan Is Running: What It Means",
    metaTitle: "Split AC Fan Running but Not Cooling? Causes",
    description:
      "Indoor fan blowing but no cold air from your split AC? It usually means the outdoor unit isn't working. The common causes and what you can safely check.",
    keyword: "split ac not cooling but fan is running",
    published: "2026-10-31",
    updated: "2026-10-31",
    readingMinutes: 5,
    image: {
      src: "https://images.unsplash.com/photo-1757219525975-03b5984bc6e8?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Split AC outdoor unit mounted on a wall bracket",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "When a split AC's indoor fan runs but the air isn't cold, the outdoor unit usually isn't cooling. The compressor or outdoor fan may not be starting because of a tripped breaker, a failed capacitor, a faulty fan motor or control board, or the system may be low on refrigerant. Check the mode setting and the outdoor unit first.",
    keyTakeaways: [
      "The indoor fan only moves air. The cooling happens when the outdoor unit's compressor runs.",
      "First check the AC is in Cool mode, then check whether the outdoor unit is running.",
      "A humming outdoor unit that won't start often points to a failed capacitor.",
      "Low refrigerant means a leak, which needs to be found and repaired before recharging.",
    ],
    sections: [
      {
        heading: "Why does the fan run without cooling?",
        blocks: [
          {
            type: "p",
            text: "A split AC has two halves. The indoor unit's fan blows room air over a cold coil, and the outdoor unit's compressor and fan keep that coil cold by pumping refrigerant and releasing heat outside. If the indoor fan runs but the air isn't cold, the indoor unit is working but the cooling side, the outdoor unit and refrigerant circuit, is not.",
          },
        ],
      },
      {
        heading: "What can you check yourself when a split AC runs but does not cool?",
        blocks: [
          {
            type: "ol",
            items: [
              "Make sure the remote is set to Cool, not Fan or Dry, and the set temperature is below the room temperature.",
              "Go to the outdoor unit with the AC on. Is its fan turning? Can you hear the compressor running?",
              "Check the breaker and any isolator switch near the outdoor unit. Some systems power the outdoor unit separately.",
              "Clean the indoor filter and check nothing is blocking the outdoor unit.",
              "Look for a flashing light or error code on the indoor unit and check it in the manual.",
            ],
          },
          {
            type: "p",
            text: "Don't keep resetting a breaker that trips again, and don't open the outdoor unit's panels. The parts inside carry high voltage.",
          },
        ],
      },
      {
        heading: "What are the common causes of a split AC fan running without cooling?",
        blocks: [
          { type: "h3", text: "The outdoor unit has no power" },
          {
            type: "p",
            text: "A tripped breaker, a switched-off isolator or a loose connection means the indoor fan runs but nothing happens outside.",
          },
          { type: "h3", text: "A failed capacitor" },
          {
            type: "p",
            text: "Capacitors give the compressor and outdoor fan motor the boost they need to start. When one fails, the outdoor unit may hum without starting, or the fan may not spin. It's a common fault and usually a quick repair for a technician.",
          },
          { type: "h3", text: "A faulty outdoor fan motor" },
          {
            type: "p",
            text: "If the compressor runs but the outdoor fan doesn't, the unit can't release heat. It overheats, and its protection may shut the compressor down.",
          },
          { type: "h3", text: "Worn controls or a faulty control board" },
          {
            type: "p",
            text: "The U.S. Department of Energy notes that compressor and fan controls can wear out when a system turns on and off too frequently. Inverter units have control boards that can fail and usually show an error code when they do.",
          },
          { type: "h3", text: "Low refrigerant" },
          {
            type: "p",
            text: "If the compressor runs but the air is only slightly cool, the system may be low on refrigerant because of a leak. The leak has to be found and repaired, then the system recharged.",
          },
          { type: "h3", text: "A very dirty outdoor coil" },
          {
            type: "p",
            text: "Sand and dust packed into the outdoor coil stop it from releasing heat, which reduces cooling and can trip the unit's overheat protection on hot afternoons.",
          },
        ],
      },
      {
        heading: "When should you call an AC technician in Dubai?",
        blocks: [
          {
            type: "p",
            text: "If the AC is set correctly, the breaker is on and the filter is clean, but the outdoor unit still isn't running properly, the remaining causes need a technician with the right test equipment. Switch the AC off in the meantime, as running the indoor fan alone won't cool the room.",
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] diagnoses capacitor, motor, control and refrigerant faults before any repair. For other symptoms, see [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]], or [[contact us|/contact]] to book a technician.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is it safe to keep running the AC if only the fan works?",
        answer:
          "Running the indoor fan alone won't harm it, but it won't cool the room either. If the outdoor unit is humming without starting, switch the AC off, as a motor trying to start repeatedly can overheat.",
      },
      {
        question: "My outdoor unit hums but the fan doesn't spin. What is it?",
        answer:
          "This is a classic sign of a failed capacitor or a seized fan motor. Switch the AC off and call a technician. Don't try to spin the fan by hand.",
      },
      {
        question: "Can low gas make the fan run without cooling?",
        answer:
          "Yes. With low refrigerant the air may be only slightly cool or not cool at all. Low refrigerant means there is a leak, which should be repaired before recharging.",
      },
      {
        question: "Why did my AC stop cooling after a power cut?",
        answer:
          "A power cut or voltage fluctuation can trip the breaker or isolator for the outdoor unit, or occasionally damage a capacitor or control board. Check the breaker first. If the outdoor unit still won't start, call a technician.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "electrical", "villa-maintenance"],
  },
];

// Articles are scheduled: each one goes live on its `published` date, Dubai
// time. Pages that list or render articles revalidate hourly, so a scheduled
// article appears on its date without a redeploy.
const dubaiDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" });

export function isPublished(post: BlogPost, now = new Date()) {
  return post.published <= dubaiDate.format(now);
}

// Published articles only.
export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug && isPublished(post));
}

// Published articles, newest first.
export function getPublishedPosts() {
  return blogPosts.filter((post) => isPublished(post)).sort((a, b) => b.published.localeCompare(a.published));
}

// Up to `limit` other published articles, ranked by shared services then recency.
export function getRelatedPosts(post: BlogPost, limit = 3) {
  const score = (other: BlogPost) =>
    other.relatedServiceSlugs.filter((slug) => post.relatedServiceSlugs.includes(slug)).length;
  return getPublishedPosts()
    .filter((other) => other.slug !== post.slug)
    .map((other, index) => ({ other, score: score(other), index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ other }) => other);
}

// Stable, ASCII anchor id for a section heading (taken from the English text so
// links are the same in both languages).
export function headingAnchor(heading: string, index: number) {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return `${slug || "section"}-${index + 1}`;
}

// Absolute URL for an article image, whether self-hosted or remote.
export function absoluteImageUrl(src: string, siteUrl: string) {
  return src.startsWith("http") ? src : `${siteUrl}${src}`;
}
