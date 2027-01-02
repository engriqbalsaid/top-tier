// Blog articles. Text fields may contain `[[anchor text|/href]]` markers,
// rendered as links by renderRichText (see src/lib/rich-text.tsx).
//
// Every article follows the same shape so it works for search engines and AI
// answer engines alike: a direct quickAnswer up top, key takeaways, question-
// style headings, an FAQ (emitted as FAQPage schema) and cited sources for any
// statistic or regulation. See docs/content-plan.md for the writing checklist.

import type { BlogAuthorId } from "@/lib/blog-authors";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export interface BlogPost {
  slug: string;
  // Who wrote it (src/lib/blog-authors.ts): "nadem" for painting topics, "maghaz" for the rest.
  author: BlogAuthorId;
  title: string;
  // Shorter <title> when the headline would run past ~60 characters with " | Top Tier".
  metaTitle?: string;
  // Label for the call button under the quick answer, e.g. "Call a Plumber". Default "Call Now".
  callLabel?: string;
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
    author: "maghaz",
    title: "Signs Your Water Tank Needs Cleaning and What to Do Next",
    metaTitle: "Signs Your Water Tank Needs Cleaning in Dubai",
    description:
      "Signs your water tank needs cleaning: musty smell, cloudy water, sludge, low flow. Spot a dirty water tank, plan maintenance and when to clean it in Dubai.",
    keyword: "water tank cleaning",
    published: "2026-10-22",
    updated: "2026-11-23",
    readingMinutes: 7,
    image: {
      src: "/images/water-tank/water-tank-cleaning-signs-infographic.webp",
      alt: "Infographic: signs your water tank needs cleaning (a foul smell or taste, cloudy or discoloured water, visible dirt or sludge, low water flow) and what to do next: inspect, clean, rinse and book a clean every 6 months",
      width: 1536,
      height: 1024,
    },
    quickAnswer:
      "A dirty water tank gives itself away: the water smells or tastes musty, looks cloudy or discoloured, carries sand or sludge, or tank-fed taps lose pressure. These are the signs your water tank needs cleaning. Dubai Municipality advises cleaning and disinfecting water tanks at least every six months, using an approved company.",
    keyTakeaways: [
      "The four warning signs are a foul smell or taste, cloudy or discoloured water, visible dirt or sludge, and low water flow.",
      "Dubai Municipality advises cleaning and disinfecting water tanks at least every six months, using approved companies.",
      "In a 2017 study of 40 household water tanks in Dubai, 18 had bacteria levels beyond accepted standards.",
      "A proper clean drains the tank, removes sludge, scrubs and disinfects every surface, then refills it. It is also a chance to fix lids, float valves and leaks.",
      "Between cleans, water tank maintenance is simple: keep the lid closed and secure, keep vents and overflow screens intact, and watch the water at the tap.",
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
            alt: "Infographic: signs your water tank needs cleaning (a foul smell or taste, cloudy or discoloured water, visible dirt or sludge, low water flow) and what to do next: inspect, clean, rinse and book a clean every 6 months",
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
        heading: "How can you tell if your water tank is dirty?",
        blocks: [
          {
            type: "p",
            text: "If you think you have a dirty water tank, you can often check without going near the water. A tank in good condition has a sealed lid, clear water without a smell and no film or sludge. A water tank dirty on the inside usually shows at least one of the following.",
          },
          {
            type: "ol",
            items: [
              "Fill a clear glass from a tank-fed tap and hold it to the light. Look for cloudiness, a yellow or brown tint, sand or flecks. Let it stand and see whether sediment settles.",
              "Smell the water, and note any musty, earthy or chemical taste.",
              "Look at the access hatch from outside. If the lid is cracked, loose or missing, or you can see dust, insects or bird droppings around it, assume the inside has been affected.",
              "If the hatch can be opened safely by the person responsible for the tank, use a torch to look for slime on the walls, floating debris or sludge on the floor. Don't climb into the tank: it is a confined space.",
              "Compare a tank-fed tap with a tap fed directly from the mains, if you have one.",
            ],
          },
          {
            type: "p",
            text: "If the tank is dirty, it needs a proper clean and disinfection, not just a rinse. Our [[water tank cleaning service|/services/water-tank-cleaning]] covers [[rooftop tanks|/services/water-tank-cleaning/rooftop-tank-cleaning]], [[underground tanks|/services/water-tank-cleaning/ground-underground-tank-cleaning]] and [[villa tanks|/services/water-tank-cleaning/villa-water-tank-cleaning]].",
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
              "Someone left the tank lid open or damaged, letting in dust, insects or birds.",
            ],
          },
          {
            type: "p",
            text: "If a property has more than one tank, such as an underground tank feeding a rooftop tank, each one needs cleaning. Cleaning only the rooftop tank leaves the source of the sediment in place.",
          },
        ],
      },
      {
        heading: "How do you maintain a water tank between cleans?",
        blocks: [
          {
            type: "p",
            text: "Water tank maintenance is mostly about keeping dirt out and noticing changes early. Cleaning every six months, as Dubai Municipality advises, is the baseline. Between cleans:",
          },
          {
            type: "ul",
            items: [
              "Keep the lid closed, intact and secure. A missing or cracked lid is the quickest way for dust, insects and birds to get in. Our [[tank lid fitting and repair|/services/water-tank-cleaning/tank-lid-fitting-repairs]] page covers this.",
              "Check that vents and overflow pipes have intact screens.",
              "Look for leaks, damp patches and corroded fittings around the tank and the pipework.",
              "Make sure the float valve shuts the inlet when the tank is full, so the tank doesn't overflow.",
              "Run a glass test from a tank-fed tap now and then, and act on any change in smell, taste or colour.",
              "Keep a record of the last clean and the company's report, so you know when the next one is due.",
            ],
          },
          {
            type: "p",
            text: "For a villa, put tank cleaning in your [[villa maintenance checklist|/blog/villa-maintenance-checklist-dubai]] so it doesn't depend on someone remembering.",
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
        heading: "What should a water tank cleaning notice to residents say?",
        blocks: [
          {
            type: "p",
            text: "If you manage a building, or you are a landlord with several tenants, a notice before the work avoids complaints and makes sure nobody is caught without water. A clear water tank cleaning notice to residents should include:",
          },
          {
            type: "ul",
            items: [
              "The date, the start time and the expected duration of the water cut.",
              "Which tank, block, floors or units are affected.",
              "Why the work is being done: routine cleaning and disinfection of the water tanks, which Dubai Municipality advises at least every six months.",
              "The name of the cleaning company and a contact number for the building office.",
              "What residents should do: store enough water for drinking and cooking beforehand, avoid using taps, toilets and appliances during the cut, and run the taps for a short while when the supply returns until the water runs clear.",
              "Who to contact if the water looks cloudy or discoloured after the work.",
            ],
          },
          {
            type: "p",
            text: "A short sample notice: Water tank cleaning. The water supply to Building A will be off on [date] from [start time] to [end time] while our water tanks are cleaned and disinfected by [company]. Please store enough water beforehand. When the supply returns, run your taps until the water runs clear, and contact the building office if you notice any problem. Thank you for your patience.",
          },
          {
            type: "p",
            text: "Give residents as much notice as you can, and confirm the time with the cleaning company first so the notice is accurate. In an apartment building the tanks usually serve every unit, which is why management arranges the cleaning. Our [[apartment maintenance service|/services/apartment-maintenance]] and [[villa maintenance service|/services/villa-maintenance]] can include scheduled tank cleaning.",
          },
        ],
      },
      {
        heading: "What if water tank cleaning uncovers other problems?",
        blocks: [
          {
            type: "p",
            text: "A tank nobody has cleaned for a long time often has other faults that only show once it is drained: a worn float valve that lets the tank overflow, a cracked or ill-fitting lid, corroded inlet and outlet fittings, or cracks in the tank walls or base.",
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
        question: "How do I know if my water tank is dirty?",
        answer:
          "Look for a musty or earthy smell or taste, cloudy or discoloured water, sand or sludge in a glass, grit in aerators and shower heads, and lower flow at the taps. A cracked, loose or missing lid is another warning. If the tank-fed water shows these signs and the mains-fed water does not, the tank is the likely cause.",
      },
      {
        question: "What does a clean water tank look like?",
        answer:
          "The water is clear with no smell, there is no slime on the walls or sludge on the floor, the lid is sealed and the vents and overflow have screens. If you can't see inside, judge it by the water at the tap and the date of the last professional clean.",
      },
      {
        question: "How do I maintain a water tank?",
        answer:
          "Keep the lid closed and secure, check vent and overflow screens, watch for leaks and a faulty float valve, and have the tank cleaned and disinfected at least every six months by an approved company, as Dubai Municipality advises. Keep a record of each clean.",
      },
      {
        question: "What should a water tank cleaning notice to residents include?",
        answer:
          "The date and time of the water cut and how long it will last, which areas are affected, why the work is happening, the cleaning company and a contact number, what residents should do beforehand and afterwards, and who to contact if the water looks discoloured.",
      },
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
    relatedServiceSlugs: ["water-tank-cleaning", "plumbing", "waterproofing", "villa-maintenance", "apartment-maintenance"],
  },  {
    slug: "why-is-my-ac-not-cooling",
    author: "maghaz",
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
      "Low refrigerant means there is a leak. Get it found and repaired, not just topped up.",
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
            text: "Restricted airflow (a dirty filter or coil) or low refrigerant usually causes ice on the indoor coil or copper pipes. Switch the AC to Fan mode or off to let it thaw, then get the cause fixed.",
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
            text: "In ducted and central systems, cold air can escape through leaking ducts, or dust and debris can hold it back before it reaches the room. Rooms at the end of a long duct run usually suffer first. Our [[AC duct cleaning|/services/ac-duct-cleaning]] service deals with this.",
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
          "Refrigerant doesn't get used up, so low gas means there is a leak. Find and repair the leak before recharging the system, otherwise the gas escapes again.",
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
    relatedServiceSlugs: ["ac-maintenance-repair", "ac-duct-cleaning", "villa-maintenance", "ac-cleaning"],
  },
  {
    slug: "split-ac-leaking-water-indoor-unit",
    author: "maghaz",
    title: "Why Is My Split AC Leaking Water Inside? Indoor Unit Causes and Fixes",
    metaTitle: "Split AC Leaking Water Inside? Causes & Fixes",
    description:
      "Split AC leaking water inside? Why water drips from the indoor unit, how to fix it, what to check first and when to call an AC technician in Dubai.",
    keyword: "water leaking from split ac indoor unit",
    published: "2026-10-27",
    updated: "2026-11-23",
    readingMinutes: 6,
    image: {
      src: "https://images.unsplash.com/photo-1759772238012-9d5ad59ae637?auto=format&fit=crop&w=1600&h=1067&q=80",
      alt: "Split AC indoor unit on a wall with its pipe trunking running down below it",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "Water leaking from a split AC indoor unit means the condensate can't drain away. The most common cause is a drain line blocked by dust and slime. Others are a cracked or overflowing drain pan, a unit that isn't level, a dirty filter, a frozen coil melting, or pipes that sweat through damaged insulation.",
    keyTakeaways: [
      "An AC removes moisture from the air, and in humid Dubai weather that is a lot of water to drain away.",
      "A blocked condensate drain line is the most common cause of indoor leaks.",
      "A frozen coil from a dirty filter or low refrigerant can also cause leaks when the ice melts.",
      "Where the water appears helps: dripping from the bottom or down the wall usually points to the drain, while ice on the pipes points to the filter or refrigerant.",
      "Switch the unit off and protect walls, furniture and electrics until someone fixes the cause.",
    ],
    sections: [
      {
        heading: "Why is my split AC leaking water inside the room?",
        blocks: [
          {
            type: "p",
            text: "A split AC removes moisture from the air as it cools it. As warm, humid air passes over the cold indoor coil, moisture condenses on it, just like water forming on a cold glass. That water drips into a drain pan and runs out through a drain pipe. In humid weather, especially near the coast in areas like Dubai Marina, JBR and Palm Jumeirah, a unit can produce a lot of water. When the drain can't carry it away, the water leaks out of the indoor unit instead. Whether you call it a split AC, a split type aircon or a split system air conditioner, water leaking inside has the same few causes.",
          },
        ],
      },
      {
        heading: "Why does water drip from a split AC indoor unit?",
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
            text: "The indoor unit needs a slight fall towards the drain outlet. If the installer fitted it level or tilted the wrong way, or the bracket has moved, water collects at the wrong end and drips out.",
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
          { type: "h3", text: "7. A dirty filter or coil" },
          {
            type: "p",
            text: "The U.S. Department of Energy says a clogged filter restricts airflow and reduces the unit's ability to cool. Less airflow over the coil makes it colder and more likely to ice up, and dirt on the coil adds to the slime in the drain. Our guide to a [[split AC that is not cooling while the fan runs|/blog/split-ac-not-cooling-fan-running]] covers related faults.",
          },
        ],
      },
      {
        heading: "Where is the water leaking from, and what does it mean?",
        blocks: [
          {
            type: "p",
            text: "The place the water appears gives you a first clue. These are guides, not certainties, so a technician should confirm the cause.",
          },
          {
            type: "ul",
            items: [
              "Dripping from the bottom edge of the unit or running down the wall below it: usually an overflowing drain pan, a blocked drain line or a unit that isn't level.",
              "Water dripping from the front of the unit or the air outlet: often a dirty filter or coil, a frozen coil melting, or a pan that has overflowed. If you see ice, switch the unit off and leave it to thaw.",
              "Dripping from the pipe trunking or the pipes: often damaged or missing insulation on the copper pipes, or a loose or split drain pipe.",
              "Stains on the ceiling or wall near the unit: a slow leak that has been going on for some time. See our guide on [[what to do about a ceiling leak|/blog/ceiling-water-leak-dubai-apartment]].",
            ],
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
              "Book a technician to clear and flush the drain line and find the cause. Our [[AC drain line clearing|/services/ac-cleaning/ac-drain-line-clearing]] page explains what that involves.",
            ],
          },
          {
            type: "p",
            text: "Don't keep running a leaking AC. Water running down a wall can damage paint, plaster and the wall itself, and water near sockets is a safety risk. If water is coming through the ceiling rather than the AC, see [[what to do about a ceiling leak|/blog/ceiling-water-leak-dubai-apartment]].",
          },
        ],
      },
      {
        heading: "How do you fix water dripping from a split AC indoor unit?",
        blocks: [
          {
            type: "p",
            text: "Some of the first steps are safe to do yourself, and the lasting fix is usually a technician's job.",
          },
          {
            type: "ul",
            items: [
              "You can switch the AC off, protect the area, clean or replace a clogged filter and leave an iced-up unit to thaw.",
              "A technician clears and flushes the drain line, cleans the drain pan and the coil, and checks that the drain pipe falls correctly all the way to its outlet.",
              "They check that the indoor unit is level, with a slight fall towards the drain outlet, and adjust the bracket if it has moved.",
              "They replace torn or missing pipe insulation and refit any loose pipe.",
              "If the coil is freezing, they check the airflow and the refrigerant, and repair any leak. See our guide on [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]] for the signs of low refrigerant.",
            ],
          },
          {
            type: "p",
            text: "A leak that returns after a drain has been cleared points to another cause, such as a cracked pan, a drain that sags or a level problem. Our [[AC cleaning service|/services/ac-cleaning]] includes clearing the condensate drain line.",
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
          {
            type: "p",
            text: "If your home has a ducted or central AC rather than a split unit, see our [[AC duct cleaning service|/services/ac-duct-cleaning]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why is my split AC leaking water inside?",
        answer:
          "Because the condensate the unit removes from the air can't drain away. The usual cause is a drain line blocked by dust and slime. Others are a cracked or overflowing pan, a unit that isn't level, a dirty filter or frozen coil, and pipes sweating through damaged insulation.",
      },
      {
        question: "Why is my air conditioner leaking water inside my apartment?",
        answer:
          "In an apartment with a split AC, the usual cause is a blocked or badly sloped condensate drain line, and the other causes above apply too. If your flat has ceiling or fan coil units instead, the drain tray and its pipe in the ceiling void are the first places to check. Switch the unit off and protect the floor and any electrics while you wait. If the water comes through the ceiling, it may also come from the flat above, so see our guide on what to do about a ceiling leak.",
      },
      {
        question: "What is the reason for water dripping from an AC indoor unit?",
        answer:
          "The water the coil collects from the air can't drain away, so it leaks out of the indoor unit. The usual reason is a blocked drain line, and other reasons are a cracked or overflowing pan, an unlevel unit, a dirty filter or frozen coil, or damaged pipe insulation.",
      },
      {
        question: "Why is water dripping from the front of my split AC?",
        answer:
          "Often a dirty filter or coil, a frozen coil melting, or a drain pan that has overflowed. Switch the unit off, clean the filter and, if there is ice, leave it to thaw. If it drips again, have a technician check the drain and the coil.",
      },
      {
        question: "Can a dirty filter make a split AC leak water?",
        answer:
          "Yes. A clogged filter restricts airflow, which can make the coil freeze, and when the ice melts the pan can overflow. Dust passing the filter also builds the slime that blocks the drain.",
      },
      {
        question: "How do I fix water dripping from my split AC indoor unit?",
        answer:
          "Switch it off, clean the filter and let any ice thaw. The lasting fix is usually a technician clearing and flushing the drain line, cleaning the pan and coil, and checking the level and pipe insulation.",
      },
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
          "It can. Low refrigerant can make the coil freeze, and when the ice melts, the pan can overflow. A technician needs to find and repair the refrigerant leak.",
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
    relatedServiceSlugs: ["ac-maintenance-repair", "apartment-maintenance", "painting", "ac-cleaning"],
  },
  {
    slug: "ceiling-water-leak-dubai-apartment",
    author: "maghaz",
    title: "Water Leaking From the Ceiling in a Dubai Apartment: What to Do First",
    metaTitle: "Ceiling Water Leak in Dubai: What to Do & Who Pays",
    description:
      "Water dripping from your ceiling? 5 steps to take now, the usual sources in Dubai apartments, who pays under Dubai tenancy law and how it's fixed.",
    keyword: "ceiling water leakage",
    published: "2026-10-28",
    updated: "2026-10-28",
    readingMinutes: 7,
    image: {
      src: "/images/work/wall-painting/grey-accent-wall-white-ceiling-pendant-dubai.jpg",
      alt: "Freshly painted white ceiling with a ring pendant light above a grey wall",
      width: 1600,
      height: 1200,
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
            text: "Don't poke holes in a bulging ceiling or start opening it yourself. Leave that to whoever repairs it, once they have found the source.",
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
          { type: "h3", text: "A water heater above the bathroom ceiling" },
          {
            type: "p",
            text: "In many Dubai flats the geyser sits above the bathroom's false ceiling. A leaking fitting, a dripping relief valve or a corroded tank shows up as a damp patch near the access panel or a light fitting, usually in your own bathroom rather than the flat above. Switch the heater off at its isolator and see our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
          },
          { type: "h3", text: "Supply and drainage pipes" },
          {
            type: "p",
            text: "A leaking joint on a water supply pipe drips all the time. A leak on a drainage pipe drips only when someone upstairs uses water.",
          },
          { type: "h3", text: "The roof, terrace or balcony above" },
          {
            type: "p",
            text: "On top floors, and under terraces and balconies, failed [[roof waterproofing|/blog/roof-waterproofing-signs-dubai]] is the usual cause. These leaks often appear or get worse after rain.",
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
            text: "The repair always starts with the source, not the ceiling. A plumber traces the leak, for example by checking the bathroom above, the AC drain or the pipework, and fixes it. Only then do we dry out and repair the ceiling. Patching and repainting a stain before fixing the source just means doing it twice.",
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
            text: "Because all these trades work in one team, we can fix the source and the damage together. Landlords and property managers can [[contact us|/contact]] for an inspection, or see our [[apartment maintenance service in Dubai|/services/apartment-maintenance]].",
          },
          {
            type: "p",
            text: "If a leak keeps coming back, our [[leak detection service|/services/leak-detection]] can trace the source. Landlords with several flats can build regular checks into a [[maintenance contract|/maintenance-contracts]], and we also look after apartments in areas such as [[Downtown Dubai|/areas/downtown-dubai-maintenance-services]].",
          },
          {
            type: "p",
            text: "Once the source of a ceiling leak is found and fixed, a [[ceiling access panel|/services/ceiling-access-panels]] gives a technician a clean way to reach the pipes or equipment above, so the ceiling does not have to be cut open again.",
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
          "It depends on how much water got in and the ceiling material. Fix the source first, and let the area dry completely before repairing and painting it.",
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
    author: "nadem",
    title: "Move Out Painting in Dubai: End of Tenancy Painting for Tenants and Landlords",
    metaTitle: "End of Tenancy Painting Dubai: Rules, Cost & Timeline",
    description:
      "End of tenancy painting in Dubai: what Law No. 26 of 2007 says, typical repaint prices by property size, how long it takes and how to plan the handover.",
    keyword: "move out painting dubai",
    published: "2026-10-29",
    updated: "2026-12-22",
    readingMinutes: 9,
    image: {
      src: "/images/painting/move-out-painting-empty-apartment-dubai.jpg",
      alt: "Freshly painted empty apartment room after move-out painting in Dubai",
      width: 884,
      height: 588,
    },
    quickAnswer:
      "Move out painting in Dubai, or end of tenancy painting, is the repair and repainting of walls before handover. Under Dubai's tenancy law, a tenant must return the property in the condition received, except for ordinary wear and tear. Whether you must repaint depends on your contract and the walls' condition.",
    keyTakeaways: [
      "Article 21 of Dubai Law No. 26 of 2007 requires tenants to return the property in the condition they received it, except for ordinary wear and tear.",
      "Many tenancy contracts include specific terms about repainting, so check yours first.",
      "Photos and a condition report from move-in are the best evidence of the walls' original state.",
      "Book move-out painting early, because the end of the month is the busiest time.",
      "Our typical prices for repainting an empty apartment start at AED 499 for a studio in white paint, and a full apartment usually takes a few days.",
    ],
    sections: [
      {
        heading: "Do you have to do move out painting in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Need the walls repainted before handover? See our [[move-out painting services in Dubai|/services/move-out-painting-dubai]] and ask for a quote.",
          },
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
        heading: "What is end of tenancy painting, and what does it include?",
        blocks: [
          {
            type: "p",
            text: "End of tenancy painting is the work done on the walls of a rented apartment or villa before it is handed back or re-let. Our [[end of tenancy painting service in Dubai|/services/move-out-painting]] does this to your handover date. It is usually a mix of repair and repainting:",
          },
          {
            type: "ul",
            items: [
              "Filling and sanding holes from nails, screws and wall fixings.",
              "Priming stains so they don't show through the new paint.",
              "Touching up marks and scuffs, or repainting whole walls and ceilings.",
              "Matching the original colour, and returning any coloured walls to it.",
              "Working to the handover date, with time for the paint to dry and the smell to clear.",
            ],
          },
          {
            type: "p",
            text: "There are two main routes. A [[full move-out repaint|/services/move-out-painting]] covers every wall and ceiling. [[Marks and scuff touch-ups|/services/move-out-painting/marks-scuff-touch-ups]] repair and repaint only the marked areas, which costs less and often meets handover expectations, though a patch can show against aged paint. A repaint of the whole wall often looks better when the original paint has faded.",
          },
          {
            type: "p",
            text: "For interiors we use washable, low-odour emulsion and match the existing colour as closely as we can, or to the colour your landlord confirms. We apply the number of coats needed for even coverage rather than a fixed minimum, so a coloured wall going back to white takes more coats than a white wall being refreshed. Ceilings, doors and frames can be painted in the same visit if they are marked.",
          },
        ],
      },
      {
        heading: "How much does end of tenancy painting cost in Dubai?",
        blocks: [
          {
            type: "p",
            text: "The price depends mainly on the size of the property and whether the walls are white or coloured. These are our typical prices for painting the walls of an empty apartment, in white paint or colour paint:",
          },
          {
            type: "ul",
            items: [
              "Studio: AED 499 in white, AED 600 in colour",
              "1 bedroom: AED 800 in white, AED 950 in colour",
              "2 bedroom: AED 1,300 in white, AED 1,500 in colour",
              "3 bedroom: AED 1,399 in white, AED 1,950 in colour",
              "4 bedroom: AED 1,699 in white, AED 2,500 in colour",
            ],
          },
          {
            type: "p",
            text: "For villas, typical prices are AED 1,799 in white or AED 2,100 in colour for 2 bedrooms, up to AED 2,999 in white or AED 4,500 in colour for 5 bedrooms. Ceilings are priced separately, from AED 349 for a studio, and a single wall starts from AED 299. Our [[painting services page|/services/painting]] has the full price tables.",
          },
          {
            type: "p",
            text: "These are typical prices for standard jobs. The final price also depends on how many holes and stains need filling and priming, whether coloured walls have to go back to white, whether ceilings and doors are included, access to the building and how close the handover date is. Touch-ups on a few marked areas cost less than a full repaint. We confirm the price in a written quote before any work starts.",
          },
          {
            type: "p",
            text: "To get a price for your property, send photos of the walls and your handover date on WhatsApp, or use our [[quote form|/contact]]. Our [[end of tenancy painting service|/services/move-out-painting]] page explains how the job works.",
          },
        ],
      },
      {
        heading: "How long does move-out painting take?",
        blocks: [
          {
            type: "p",
            text: "A single room can often be finished in a day. A full apartment usually takes a few days, and a villa takes longer, depending on its size, the condition of the walls and the drying time between coats. We confirm the timeline in the quotation and plan it back from your handover date.",
          },
          {
            type: "p",
            text: "We work from 8 AM to 8 PM every day, including weekends, so the painting can start as soon as your furniture has gone. Book as soon as you know your move-out date, and leave time after the last coat for the paint to dry and the smell to clear before the inspection.",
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
            text: "We repaint apartments and villas across Dubai between tenancies, including filling, sanding and priming. See our [[move-out painting service|/services/move-out-painting]]. You can also see our [[apartment maintenance service in Dubai|/services/apartment-maintenance]] if the property needs other repairs before the next tenant. [[Contact us|/contact]] for a quote.",
          },
          {
            type: "p",
            text: "Before the handover inspection, use our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] to look for other defects, and ask for [[handover inspection prep|/services/move-out-painting/handover-inspection-prep]] if you want a final check of marks and small defects. Our guide on [[how long interior paint lasts in Dubai|/blog/how-long-does-interior-paint-last-dubai]] helps landlords decide when a repaint is due.",
          },
          {
            type: "p",
            text: "Painting is only part of a handover. For the plumbing, doors, fittings and AC, see our guide to [[move-out repairs in Dubai|/blog/move-out-repairs-dubai]].",
          },
          {
            type: "p",
            text: "For the cleaning side of a handover, see our [[deep cleaning service|/services/deep-cleaning]]. Landlords with several units can also arrange repaints and repairs through a [[maintenance contract|/maintenance-contracts]].",
          },
        ],
      },
      {
        heading: "End of lease painting for offices, and painting with cleaning",
        blocks: [
          {
            type: "p",
            text: "Commercial leases often require the office to be returned in its original condition too. Our [[pre-handover office repaint|/services/office-painting/pre-handover-office-repaint]] covers offices before the keys go back, with walls repaired and repainted to the original colour and the work planned around the handover date.",
          },
          {
            type: "p",
            text: "Painting and cleaning usually go together at handover. Paint first, then clean, so dust from sanding does not settle on a freshly cleaned floor. We offer [[move-in and move-out cleaning|/services/deep-cleaning/move-in-move-out-cleaning]], and our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] service combines painting, repairs and cleaning in one booking. The same team can also repaint before you move into a new home, while the rooms are still empty.",
          },
        ],
      },
      {
        heading: "Areas we cover for move-out painting",
        blocks: [
          {
            type: "p",
            text: "We paint apartments and villas across Dubai, including [[Dubai Marina|/areas/dubai-marina]], [[JLT|/areas/jumeirah-lake-towers]], [[Business Bay|/areas/business-bay]], [[Downtown Dubai|/areas/downtown-dubai-maintenance-services]], [[JVC|/areas/jumeirah-village-circle]], [[Al Barsha|/areas/al-barsha]] and [[Meydan|/areas/meydan-maintenance-services]]. Many towers ask contractors to register with building management before working, so tell us the building name when you book.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is end of tenancy painting?",
        answer:
          "It is the repair and repainting of walls before a rented property is handed back or re-let. It usually means filling holes, priming stains and touching up or repainting walls so the property is back in the condition the tenant received it, apart from ordinary wear and tear.",
      },
      {
        question: "Is move out painting the tenant's or the landlord's responsibility in Dubai?",
        answer:
          "It depends on your tenancy contract and the condition of the walls. Dubai Law No. 26 of 2007 requires the tenant to return the property in the condition received, except for ordinary wear and tear, and makes the landlord responsible for maintenance unless otherwise agreed. Check the contract and agree it with your landlord.",
      },
      {
        question: "How much of the property needs move out painting?",
        answer:
          "It depends on the marks. A touch-up may be enough when only a few areas are marked. A full repaint is better when marks are widespread or the original paint has faded and a patch would show.",
      },
      {
        question: "Can my landlord deduct painting costs from my security deposit?",
        answer:
          "That depends on your tenancy contract and on whether the walls are in worse condition than ordinary wear and tear. If you disagree with a deduction, discuss it with your landlord first. Dubai's Rental Disputes Settlement Centre handles disputes you can't resolve.",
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
      {
        question: "How much does end of tenancy painting cost in Dubai?",
        answer:
          "Our typical prices for painting the walls of an empty apartment start at AED 499 for a studio in white paint and AED 600 in colour, rising to AED 1,699 in white for a 4-bedroom apartment. Ceilings, repairs and coloured walls going back to white add to the price. We confirm it in a written quote after seeing photos.",
      },
      {
        question: "How long does end of tenancy painting take?",
        answer:
          "A single room can often be done in a day, a full apartment usually takes a few days and a villa takes longer. We confirm the timeline in the quotation and plan it around your handover date.",
      },
      {
        question: "Do you paint ceilings and doors as well as walls?",
        answer:
          "Yes. Ceilings, doors and frames can be painted in the same visit if they are marked. Ceilings are priced separately from walls, so tell us which you need when you ask for a quote.",
      },
      {
        question: "Can you do move-out painting at the weekend?",
        answer:
          "Yes. We work from 8 AM to 8 PM every day, including weekends. Send your handover date on WhatsApp and we tell you the earliest date we can start.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["move-out-painting", "painting", "apartment-maintenance", "villa-maintenance"],
  },
  {
    slug: "water-heater-leaking-from-bottom",
    author: "maghaz",
    title: "Water Heater Leaking From the Bottom? 5 Causes and Fixes in Dubai",
    metaTitle: "Water Heater Leaking From Bottom? Causes & What to Do",
    callLabel: "Call a Plumber",
    description:
      "Water heater or geyser leaking from the bottom? The 5 common causes, what to do first, how serious it is and repair vs replacement costs in Dubai.",
    keyword: "water heater leak",
    published: "2026-10-30",
    updated: "2026-12-21",
    readingMinutes: 10,
    image: {
      src: "/images/water-heater/repair.jpg",
      alt: "Technician repairing the pipe connections under a wall-mounted water heater",
      width: 1200,
      height: 800,
    },
    quickAnswer:
      "Water at the bottom of a water heater usually comes from one of five places: a leaking fitting or valve above it, the pressure relief valve, the drain valve, water dripping onto it from above, or the tank body itself. The first four can usually be fixed. If the tank body is leaking, the inner tank has corroded through and the heater needs replacing. Switch off the power and close the cold water valve first.",
    keyTakeaways: [
      "Switch off the power to the heater and close the cold water supply valve as soon as you see a leak.",
      "We can usually repair leaks from pipe connections, valves and the drain valve.",
      "A dripping pressure relief valve is a warning sign. Never plug or cap it.",
      "A leak from the tank body means the tank has failed, so the heater needs replacing.",
      "In Dubai, a water heater repair typically starts from AED 250 and a replacement from AED 650.",
    ],
    sections: [
      {
        heading: "What to do if your water heater is leaking from the bottom",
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
          {
            type: "p",
            text: "Need it fixed now? Our [[water heater repair in Dubai|/services/water-heater]] covers electric and gas heaters of all the common brands, and we treat a leaking heater as a priority call-out.",
          },
        ],
      },
      {
        heading: "5 common causes of a water heater leaking from the bottom",
        blocks: [
          {
            type: "p",
            text: "Whether you call it a water heater, a hot water heater, a geyser or a hot water tank, water collects at the bottom of it, but that isn't always where it starts. Dry the outside of the heater and the pipes with a cloth, then watch where fresh water appears.",
          },
          { type: "h3", text: "1. Pipe connections and valves above the heater" },
          {
            type: "p",
            text: "A loose or corroded fitting, a worn hose or a leaking isolation valve can drip down the side of the heater and collect underneath. This is usually a simple [[plumbing|/services/plumbing]] repair.",
          },
          { type: "h3", text: "2. The pressure relief valve" },
          {
            type: "p",
            text: "Every storage water heater should have a temperature and pressure relief valve. It releases water if the temperature or pressure inside gets too high. Occasional drips can be normal as the water expands during heating, but a constant drip or flow means the pressure or temperature is too high, or the valve itself is faulty. Never plug, cap or remove this valve, because it is a key safety device.",
          },
          { type: "h3", text: "3. The drain valve" },
          {
            type: "p",
            text: "Many heaters have a drain valve near the bottom. If it isn't fully closed or its washer has worn, it drips. We can usually tighten or replace it.",
          },
          { type: "h3", text: "4. Water dripping onto the heater from above" },
          {
            type: "p",
            text: "Not every puddle under a water heater comes from the heater. A leaking pipe, an AC drain line or the bathroom of the flat above can drip onto it, and in humid weather a cold supply pipe can sweat and drip. If the heater is dry when you wipe it and water keeps arriving from above, the source is elsewhere, and [[leak detection|/services/leak-detection]] will find it.",
          },
          { type: "h3", text: "5. The tank body" },
          {
            type: "p",
            text: "If water seeps from the tank's casing or seams, with no leaking fitting or valve above, the inner tank has corroded. Nobody can repair a leaking tank reliably, so the heater needs replacing; see [[water heater installation|/services/water-heater/water-heater-installation]] for what that involves.",
          },
        ],
      },
      {
        heading: "What if the water heater is leaking from the top?",
        blocks: [
          {
            type: "p",
            text: "Water on top of a water heater almost always comes from something connected to it, not from the tank. Where the pipes join the heater depends on the model: many vertical heaters have them underneath, while others have them on top or at the side. If yours connect on top, these are the usual causes:",
          },
          {
            type: "ul",
            items: [
              "A loose or worn joint on the cold inlet or hot outlet, or a flexible hose that has started to perish.",
              "The pressure relief valve, if it is fitted on top, dripping from its seat or discharging because the pressure or temperature is too high.",
              "Condensation on the cold supply pipe in humid weather, which runs down onto the heater.",
              "Water arriving from above: a pipe, an AC drain line or the bathroom of the flat above, especially when the heater sits above a false ceiling.",
            ],
          },
          {
            type: "p",
            text: "A leak from the top is usually a repair rather than a replacement, because the tank is rarely the source. Switch the heater off at its isolator, close the cold water valve and dry the top so you can see where fresh water appears. Only if water seeps from the tank's seams or casing has the tank corroded, and then the heater needs replacing.",
          },
        ],
      },
      {
        heading: "When a water heater leaks from the bottom, how serious is it?",
        blocks: [
          {
            type: "p",
            text: "It depends on where the water comes from and how fast it arrives. Use what you see to judge how soon it needs attention:",
          },
          {
            type: "ul",
            items: [
              "A few drops that stop, or dampness that shows only while the heater is heating, often point to the relief valve releasing expanded water or to a fitting that weeps slightly. These are repairable, but have them checked.",
              "A steady drip, or a puddle that comes back after you dry it, means a fitting, valve or the tank is leaking now. Switch the heater off and close the cold water valve until a technician has found the source.",
              "Water seeping from the casing or seams, rust on the casing or rusty hot water, with no leaking fitting above, means the tank body has failed and the heater needs replacing.",
            ],
          },
          {
            type: "p",
            text: "A leak does not fix itself, and water near the heater's electrics is a safety risk, so don't leave it running to see what happens.",
          },
        ],
      },
      {
        heading: "What if the water heater is above a false ceiling?",
        blocks: [
          {
            type: "p",
            text: "In many Dubai apartments the water heater sits above the bathroom's false ceiling, so you may never see it leak. Instead, water shows up as a damp patch or stain on the bathroom ceiling, drips from the access panel or a light fitting, or a ceiling board that starts to sag.",
          },
          {
            type: "ol",
            items: [
              "Switch off the water heater at its isolator switch, which is often just outside the bathroom, or at the breaker.",
              "Close the cold water supply valve to the heater if you can reach it safely, or the apartment's main water valve.",
              "Keep people away from a sagging or bulging ceiling board. It may be holding water.",
              "Don't open the access panel if water is pooling on it. Leave that to the technician.",
            ],
          },
          {
            type: "image",
            src: "/images/work/water-heater/water-heater-in-ceiling-access-opening-dubai.jpg",
            alt: "Water heater held by metal straps above a bathroom false ceiling, seen through the opened ceiling boards",
            width: 1200,
            height: 1600,
            caption: "From one of our jobs in Dubai: a geyser above a bathroom false ceiling. The ceiling boards had to be opened to reach the leaking connections.",
          },
          {
            type: "p",
            text: "Heaters in a ceiling void are tight to work on. Often the technician can reach the cold inlet, hot outlet and relief valve only through the access panel, and when the panel is too small, they have to open the gypsum around it, then close and repaint it after the repair. If your heater is up there, tell us when you book, so we bring the right ladder and materials on the first visit. Our [[false ceiling team|/services/gypsum-false-ceiling]] repairs damaged ceiling boards.",
          },
          {
            type: "p",
            text: "If your heater is above the ceiling with no proper way in, we can cut and fit a [[ceiling access panel|/services/ceiling-access-panels]] sized for it, so the next repair does not mean breaking the ceiling.",
          },
          {
            type: "image",
            src: "/images/work/water-heater/water-heater-installed-ceiling-void-dubai.jpg",
            alt: "Horizontal Ariston water heater installed in a ceiling void next to pipework",
            width: 701,
            height: 1600,
            caption: "A horizontal Ariston heater in a ceiling void, photographed during one of our visits.",
          },
          {
            type: "p",
            text: "If the water could be coming from somewhere else, such as the apartment above or an AC drain, our guide to [[water leaking from the ceiling in a Dubai apartment|/blog/ceiling-water-leak-dubai-apartment]] covers the other common sources. In a rented home, Dubai's tenancy law makes the landlord responsible for maintenance and repairs unless the tenancy contract says otherwise, so report the leak to your landlord or building management in writing.",
          },
        ],
      },
      {
        heading: "How does a technician fix a leaking water heater?",
        blocks: [
          {
            type: "ol",
            items: [
              "Isolate the power and water, and dry the heater and pipework.",
              "Trace the leak to its source: a fitting, a hose, a valve, the drain valve or the tank body.",
              "Tighten or replace the leaking fitting, hose or valve, using new washers and seals.",
              "Check that the pressure relief valve works and that its outlet drains safely.",
              "If the tank body has failed, drain and disconnect the heater and fit a replacement.",
              "Refill the heater, restore the power and check every joint for leaks once the water is hot.",
            ],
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
            text: "If the tank has failed, our [[water heater replacement in Dubai|/services/water-heater/water-heater-installation]] service removes the old unit, fits a correctly sized new one and tests every joint before we leave.",
          },
        ],
      },
      {
        heading: "How much does it cost to fix a leaking water heater in Dubai?",
        blocks: [
          {
            type: "ul",
            items: [
              "Water heater repair: typically from AED 250. This covers leaks from fittings, hoses, the drain valve or the pressure relief valve.",
              "Water heater replacement: typically from AED 650, when the tank body is leaking or the heater is beyond economical repair.",
            ],
          },
          {
            type: "p",
            text: "The final price depends on the part that has failed, the size and type of heater, and access. A heater above a false ceiling takes longer than one on a bathroom wall. We find the source of the leak first and confirm the price in writing before any work starts, so you can decide between repair and replacement with the numbers in front of you. See our [[water heater repair service|/services/water-heater]] for what each visit includes.",
          },
        ],
      },
      {
        heading: "Why do water heaters wear out faster in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Two local conditions work against a storage tank: hard water and summer heat.",
          },
          { type: "h3", text: "Hard water and limescale" },
          {
            type: "p",
            text: "When hard water is heated, calcium carbonate comes out of the water. The U.S. Geological Survey notes that these deposits lower the efficiency of electric water heaters. Inside the tank, scale coats the heating element and settles as sediment on the bottom, so the element runs longer to reach the same temperature. Sediment on the bottom of the tank also traps heat against the steel there, and that is one reason leaks so often start at the bottom of an older heater. Our guide to [[hard water in Dubai|/blog/hard-water-dubai-taps-heaters]] explains how to tell how hard your supply is.",
          },
          { type: "h3", text: "High summer temperatures" },
          {
            type: "p",
            text: "In July and August the cold supply from rooftop and building tanks can already arrive warm, and many heaters sit in hot, unventilated ceiling voids. Heaters left on a high thermostat setting all year spend more time hot, and the U.S. Department of Energy notes that higher water temperature settings speed up sediment build-up. Heat also makes the water expand more, so the pressure relief valve works harder and is more likely to start dripping.",
          },
          {
            type: "p",
            text: "Descaling the tank, checking the anode and testing the relief valve once a year slows all of this down. Our [[water heater descaling and maintenance|/services/water-heater/descaling-and-maintenance]] visit covers those checks.",
          },
        ],
      },
      {
        heading: "Which water heater brands are common in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Most apartments and villas we visit have a storage heater from Ariston, Zenith or Rheem, with vertical tanks in bathrooms and utility rooms and horizontal tanks above false ceilings. We repair and replace these and the other brands found in Dubai homes. The label on the side of the tank shows the brand, capacity and power rating, so send us a photo of it on WhatsApp and we bring a matching thermostat, element or valve on the first visit. If you are choosing a new heater, see [[whether a 50 or 80 litre water heater suits your home|/blog/50-or-80-litre-water-heater]].",
          },
          {
            type: "p",
            text: "For a same-day replacement of a single geyser, our plumbing brand [[Rapid Plumbers Dubai|https://rapidplumbersdubai.com/services/water-heater-installation]] installs all brands. [[Contact us|/contact]] if your heater is leaking now.",
          },
          {
            type: "p",
            text: "If you look after a villa with several heaters, you can include them in a [[villa maintenance plan|/services/villa-maintenance]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How much does it cost to repair a leaking water heater in Dubai?",
        answer:
          "A water heater repair in Dubai typically starts from AED 250, for example a leaking fitting, drain valve or relief valve. If the tank body is leaking, the heater needs replacing, which typically starts from AED 650. We confirm the price in writing after finding the source of the leak.",
      },
      {
        question: "Is a leaking water heater dangerous?",
        answer:
          "The water itself can damage floors, walls and ceilings below, and water near electrical connections is a safety risk. A pressure relief valve that keeps discharging can mean the pressure or temperature is too high. Switch the heater off and have it checked.",
      },
      {
        question: "Why is my water heater leaking from the bottom?",
        answer:
          "The most common causes are a loose or corroded pipe fitting, a leaking pressure relief valve, a worn drain valve or a corroded tank. Dry the heater and pipes, then see where fresh water appears. We can usually repair fitting, valve and drain leaks, but a leak from the tank body means the heater needs replacing.",
      },
      {
        question: "Why is my water heater leaking from the top?",
        answer:
          "Usually because of a loose or worn inlet or outlet joint, a perished hose, a dripping pressure relief valve fitted on top, condensation on the cold pipe or water dripping from above. These can normally be repaired. The tank itself is rarely the cause of a leak from the top.",
      },
      {
        question: "Can a leaking water heater tank be repaired?",
        answer:
          "Not reliably. A leak from the tank body means the inner tank has corroded through, and the heater needs replacing. We can usually repair leaks from fittings and valves.",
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
        question: "Why is water dripping from my bathroom ceiling where the geyser is?",
        answer:
          "If your water heater sits above the bathroom's false ceiling, a leak from its fittings, relief valve or tank will drip through the ceiling or the access panel. Switch the heater off at its isolator, close the water supply to it and get it checked before the water damages the ceiling board.",
      },
      {
        question: "Who pays for a leaking water heater in a rented apartment in Dubai?",
        answer:
          "Under Dubai's tenancy law, Law No. 26 of 2007, the landlord is responsible for maintenance and for repairing defects unless the landlord and tenant have agreed otherwise. Check your tenancy contract and report the leak to your landlord in writing. This is general information, not legal advice.",
      },
      {
        question: "How can I make my next water heater last longer?",
        answer:
          "Have it descaled regularly, keep the temperature at a sensible setting, have the relief valve and anode checked once a year, and fix small leaks at the fittings as soon as they appear. In Dubai, hard water and summer heat both shorten tank life, so yearly maintenance matters more than in milder climates.",
      },
      {
        question: "Why is my gas water heater leaking from the bottom?",
        answer:
          "The usual causes are the same as for an electric heater: a loose fitting, a dripping relief valve or a tank that has corroded through. A little condensation can also collect near the flue on some gas heaters. If you can smell gas, close the gas supply, open the windows, keep flames and switches away and call a technician straight away. Do not use the heater until someone has checked it.",
      },
      {
        question: "Why is water leaking from the drip tube, drain valve or cold water inlet?",
        answer:
          "Water from the drip tube means the pressure relief valve is discharging, often because pressure or temperature is too high or the valve is worn. A drain valve that is not fully closed or has a worn seat drips at the bottom, and a loose cold water inlet connection drips where the pipe meets the heater. All three are fittings, so they can usually be repaired without replacing the heater.",
      },
      {
        question: "Hot water heater leaking from the bottom: how long will it last?",
        answer:
          "There is no safe time to count on. A weeping fitting can run for weeks and still be repairable, but a leak from the tank body means the tank has failed and the heater needs replacing. Either way, switch off the power and close the cold water supply until a technician has found the source, because water near the electrics and a failing tank are both risks.",
      },
      {
        question: "Is a slow leak from the bottom of an electric water heater serious?",
        answer:
          "A slow leak is still a leak. Many come from a weeping fitting, the drain valve or the relief valve, and those can usually be repaired. A slow seep from the tank body means the tank is failing and the heater will need replacing. Because an electric heater has wiring and a heating element, switch it off at the isolator and close the cold water valve until the source has been found.",
      },
      {
        question: "Why is my new water heater leaking from the bottom?",
        answer:
          "In a new heater the cause is rarely the tank. It is usually a fitting on the cold inlet or hot outlet that was not sealed or tightened at installation, or the pressure relief valve releasing water because the supply pressure is high. Switch it off, check whether the water comes from a joint above, and call the installer first if the heater is still under its installation or manufacturer warranty.",
      },
    ],
    sources: [
      {
        label: "U.S. Geological Survey: Hardness of water",
        url: "https://www.usgs.gov/special-topics/water-science-school/science/hardness-water",
      },
      {
        label: "U.S. Department of Energy, Building America: Strategy Guideline: Proper Water Heater Selection (2015)",
        url: "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/strategy-guideline-water-heater-selection.pdf",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["water-heater", "plumbing", "gypsum-false-ceiling"],
  },
  {
    slug: "split-ac-not-cooling-fan-running",
    author: "maghaz",
    title: "Split AC Not Cooling but the Fan Is Running: What It Means",
    metaTitle: "Split AC Not Cooling but Fan Is Running: Fix",
    description:
      "Split AC not cooling but the fan is running? The outdoor unit or compressor usually isn't working. The common causes and what you can safely check first.",
    keyword: "split ac not cooling but fan is running",
    published: "2026-10-31",
    updated: "2026-12-25",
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
      "Low refrigerant means a leak, which a technician needs to find and repair before recharging.",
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
            text: "If the compressor runs but the air is only slightly cool, the system may be low on refrigerant because of a leak. A technician has to find and repair the leak, then recharge the system.",
          },
          { type: "h3", text: "A very dirty outdoor coil" },
          {
            type: "p",
            text: "Sand and dust packed into the outdoor coil stop it from releasing heat, which reduces cooling and can trip the unit's overheat protection on hot afternoons.",
          },
        ],
      },
      {
        heading: "Why is a fan-only split AC so common in Dubai?",
        blocks: [
          {
            type: "p",
            text: "In Dubai the AC runs for most of the year, so the outdoor unit works hard through the summer heat and its coil collects dust. ENERGY STAR says keeping indoor and outdoor units clear of dust and debris is vital for the best performance. A dirty or blocked outdoor unit, a worn capacitor or a refrigerant leak can each leave the indoor fan running while the air stays warm.",
          },
          {
            type: "p",
            text: "If the fan runs but the air isn't cold, switch the AC off and book a technician rather than running it all day. Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] diagnoses the fault, explains it and quotes before repairing, and the price guide on that page shows typical prices for common jobs. Send a photo of the outdoor unit when you [[contact us|/contact]].",
          },
        ],
      },
      {
        heading: "When should you call an AC technician in Dubai?",
        blocks: [
          {
            type: "p",
            text: "If the AC is set correctly, the breaker is on and the filter is clean, but the outdoor unit still isn't running properly, the remaining causes need a technician with the right test equipment. Switch the AC off in the meantime, because running the indoor fan alone won't cool the room.",
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] diagnoses capacitor, motor, control and refrigerant faults before any repair. For other symptoms, see [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]], or [[contact us|/contact]] to book a technician.",
          },
          {
            type: "p",
            text: "If your home has a ducted or central AC rather than a split unit, see our [[AC duct cleaning service|/services/ac-duct-cleaning]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Split AC compressor not working but the fan is running: what does it mean?",
        answer:
          "If the indoor fan runs but the outdoor unit's compressor isn't starting, the air won't cool. Common causes are a tripped breaker or isolator, a failed capacitor, a faulty compressor or control board, or very low refrigerant. Check that the AC is in Cool mode and that the outdoor unit has power. If it isn't running, switch the AC off and call a technician rather than restarting it repeatedly.",
      },
      {
        question: "The outdoor unit fan is running but the AC still isn't cooling. Why?",
        answer:
          "If the outdoor fan spins but the air stays warm, the compressor usually isn't starting. The common causes are a failed capacitor, a fault on the outdoor control board, or very low refrigerant from a leak. These can't be checked safely without tools, as the outdoor unit carries mains power. Switch the AC off and book an [[AC repair|/services/ac-maintenance-repair]] visit.",
      },
      {
        question: "Is it different for Daikin, Haier or other brands?",
        answer:
          "The causes are the same whatever the brand: the outdoor unit isn't doing its part of the job. Most inverter units flash a light on the indoor unit or show an error code on the display or remote when this happens. Note the code and the model number from the unit's label and send them when you book, so the technician can bring the right parts.",
      },
      {
        question: "My apartment AC isn't cooling but the fan is running. Is it the same problem?",
        answer:
          "Only if the apartment has its own split units. Many Dubai apartment buildings are cooled with chilled water from a central plant or district cooling, with a fan coil unit in each flat. There, warm air from a running fan usually points to the chilled-water valve, the thermostat or the building's supply, not a compressor. Ask building management whether other flats are affected, and see our [[central AC repair|/services/ac-maintenance-repair/central-ac-system-repair]] service for the unit inside your flat.",
      },
      {
        question: "Does the same apply to a window AC?",
        answer:
          "Mostly, yes. A window AC can fail in the same ways: a failed capacitor, a faulty fan motor or control, low refrigerant or a very dirty coil. The difference is that the compressor and both fans are in one box, so you can usually hear whether the compressor starts. If only the fan runs, switch the unit off and have it checked.",
      },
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
          "Yes. With low refrigerant, the air may be only slightly cool or not cool at all. Low refrigerant means there is a leak, which a technician should repair before recharging.",
      },
      {
        question: "Why did my AC stop cooling after a power cut?",
        answer:
          "A power cut or voltage fluctuation can trip the breaker or isolator for the outdoor unit, or occasionally damage a capacitor or control board. Check the breaker first. If the outdoor unit still won't start, call a technician.",
      },
    ],
    sources: [
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "electrical", "villa-maintenance", "ac-cleaning"],
  },
  {
    slug: "roof-waterproofing-dubai",
    author: "maghaz",
    title: "Roof Waterproofing in Dubai: Get It Done Before the Winter Rains",
    metaTitle: "Roof Waterproofing in Dubai Before the Rains",
    description:
      "Dubai's rain is rare but can be heavy. The signs your roof waterproofing has failed, how to check it before the rains and what a proper repair involves.",
    keyword: "roof waterproofing dubai",
    published: "2026-11-02",
    updated: "2026-11-02",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/roof-waterproofing-membrane-application-dubai.jpg",
      alt: "Technician applying a waterproofing membrane to a flat roof",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Check your roof and its waterproofing before the rains arrive, because a Dubai roof can go months without being tested and then face a downpour. Clear the drains, look for cracks, blisters, lifting edges and standing water, and repair any failed membrane or joint first. Leaks found after the rain are harder to trace and fix.",
    keyTakeaways: [
      "Dubai's rain is infrequent, so a failed roof can go unnoticed until a heavy downpour tests it all at once.",
      "In April 2024 the UAE's National Center of Meteorology recorded 254 mm of rain in under 24 hours in Al Ain, more than any rainfall in its records since 1949.",
      "Check drains and outlets, the junctions at parapets, pipes and AC platforms, and the membrane itself for cracks, blisters and ponding.",
      "A patch in the wrong place often sends water somewhere else. Find the source before you repair it.",
    ],
    sections: [
      {
        heading: "Why does roof waterproofing matter in Dubai if it rarely rains?",
        blocks: [
          {
            type: "p",
            text: "Because rain tests the roof only a few times a year, a defect that has grown for months shows up all at once. Summer sun heats and cools the roof surface every day. That movement can crack coatings, open joints and lift membranes long before any rain falls on them.",
          },
          {
            type: "p",
            text: "When heavy rain does arrive, it can be exceptional. The UAE's National Center of Meteorology described the rainfall in the 24 hours to 9 pm on 16 April 2024 as an exceptional event in the country's climate history. The highest reading was 254 mm in under 24 hours at Khatm Al Shakla in Al Ain, and the rainfall exceeded all records kept since 1949. That event was extreme, but it shows why a roof that has never leaked is not proof that it is sound.",
          },
        ],
      },
      {
        heading: "What are the signs your roof waterproofing has failed?",
        blocks: [
          {
            type: "ul",
            items: [
              "Damp patches, stains or peeling paint on the ceiling below the roof, especially after rain or after someone has washed the roof.",
              "White salt deposits or a musty smell on the top-floor ceiling or walls.",
              "Cracks, splits or blisters in the membrane, screed or coating.",
              "Edges that are lifting or pulling away where the roof meets a parapet wall, pipe or AC platform.",
              "Water that stands on the roof long after the surface around it has dried.",
              "Brittle, cracked or missing sealant around pipes, vents and joints.",
              "Drains and outlets blocked with sand, leaves or debris.",
            ],
          },
          {
            type: "p",
            text: "Any one of these is worth fixing before the rains. If you are already seeing a stain on the ceiling, read our guide on [[what to do about a ceiling water leak|/blog/ceiling-water-leak-dubai-apartment]] first.",
          },
        ],
      },
      {
        heading: "How do you check your roof before the rains?",
        blocks: [
          {
            type: "ol",
            items: [
              "Only go onto the roof if access is safe and there is a proper edge or parapet. If it isn't, ask a technician to inspect it.",
              "Clear the drains, outlets and gutters of sand, leaves and debris, so water can leave the roof quickly.",
              "Walk the edges and look at every junction: where the roof meets parapets, pipes, vents, AC platforms and water tank bases. Many leaks start at junctions.",
              "Look across the surface for cracks, blisters, loose or lifting areas and patches where the coating has worn away.",
              "Look for places where water collects and stays. Photograph them so you can compare after the rains.",
              "Note any stains on the ceilings below and match them to the roof above.",
            ],
          },
          {
            type: "p",
            text: "A technician can add a controlled water test, wetting one section at a time to see where water gets in. It is the most reliable way to find the source of a slow leak.",
          },
        ],
      },
      {
        heading: "What does a roof waterproofing repair involve?",
        blocks: [
          {
            type: "p",
            text: "A proper repair finds the cause first, then restores the waterproof layer. The steps are usually these.",
          },
          {
            type: "ol",
            items: [
              "Inspect the roof and any ceilings below to find where water is getting in.",
              "Clear and clean the surface, removing loose material, dust and any failed coating.",
              "Repair cracks, joints and the details at pipes, parapet bases and drains.",
              "Apply the waterproofing system, such as a liquid-applied or sheet membrane, following the manufacturer's instructions and curing times.",
              "Protect the membrane where the roof is walked on or exposed to the sun, with a protective layer or finish that suits the system.",
              "Test the result and check that water drains away rather than ponding.",
            ],
          },
          {
            type: "p",
            text: "Which system suits a roof depends on its construction, slope, exposure and use. Water also travels along slabs, so a leak often appears away from where it enters. That is why patching only the stain on the ceiling rarely works.",
          },
        ],
      },
      {
        heading: "Who is responsible for the roof in a villa or apartment?",
        blocks: [
          {
            type: "p",
            text: "In a villa, the owner is normally responsible for the roof. In an apartment building the roof is usually part of the common areas, so a top-floor leak should be reported to building management or the owners' association. Tenants should tell the landlord promptly, because water damage grows quickly. Check your tenancy contract and building rules for the exact split.",
          },
          {
            type: "p",
            text: "Our [[waterproofing service|/services/waterproofing]] inspects and repairs roofs, terraces and balconies, and you can add it to a [[villa maintenance plan in Dubai|/services/villa-maintenance]] so we check the roof every year. To book an inspection, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "Landlords and property managers can include waterproofing checks in a [[maintenance contract|/maintenance-contracts]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I tell whether a ceiling leak comes from the roof or from plumbing?",
        answer:
          "A roof leak usually appears or gets worse after rain or roof washing and stops when it dries. A plumbing leak tends to continue regardless of the weather. If you are not sure, a technician can test each possible source in turn.",
      },
      {
        question: "Can roof waterproofing be done during rainy weather?",
        answer:
          "Most waterproofing systems need a clean, dry surface to bond properly and time to cure. Follow the manufacturer's conditions for the product used. That is why it is better to book the work before the rains rather than after.",
      },
      {
        question: "Is heat-reflective roof paint the same as waterproofing?",
        answer:
          "Not necessarily. Reflective coatings are designed to reduce heat, while waterproofing is designed to keep water out. Some products claim to do both, so check the product's data sheet for what it is rated for.",
      },
      {
        question: "How long does roof waterproofing take?",
        answer:
          "It depends on the roof area, its condition and the system used, including curing times between layers. A technician can give you a realistic schedule after inspecting the roof.",
      },
      {
        question: "Should I clean the roof drains myself?",
        answer:
          "Clearing loose sand and leaves from outlets is usually fine if access is safe. If a drain is blocked deeper in the pipe, or you cannot reach the roof safely, ask a technician.",
      },
    ],
    sources: [
      {
        label: "Gulf News: UAE witnesses largest amount of rainfall in 75 years (National Center of Meteorology statement, April 2024)",
        url: "https://gulfnews.com/uae/weather/uae-witnesses-largest-amount-of-rainfall-in-75-years-1.1713319645595",
      },
    ],
    relatedServiceSlugs: ["waterproofing", "villa-maintenance", "plumbing"],
  },
  {
    slug: "pool-maintenance-checklist-dubai-villa",
    author: "maghaz",
    title: "Swimming Pool Maintenance Checklist for Dubai Villas",
    metaTitle: "Dubai Villa Pool Maintenance Checklist",
    description:
      "Dubai Municipality's water quality targets for private pools, how often to test, and a daily, weekly and monthly pool maintenance checklist for villas.",
    keyword: "pool maintenance dubai",
    published: "2026-11-03",
    updated: "2026-11-03",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/pool-water-test-kit-ph-chlorine-dubai.jpg",
      alt: "Hand holding a pH and chlorine test kit beside a swimming pool",
      width: 1920,
      height: 1289,
    },
    quickAnswer:
      "Dubai Municipality's private pool guidelines say to test pH, chlorine and temperature every day before use, and to test calcium hardness, alkalinity, saturation index and cyanuric acid every 15 days, recording the readings in a logbook. Free chlorine should be 1 to 2 mg/L and pH 7.4 to 7.6.",
    keyTakeaways: [
      "Dubai Municipality asks villa pool owners to test pH, chlorine and temperature daily before use, and to log the readings.",
      "The target range for free chlorine is 1 to 2 mg/L, and for pH it is 7.4 to 7.6.",
      "The owner or occupier must make sure a competent person maintains the pool, its filtration and its disinfection system.",
      "Villa pools must be registered with Dubai Municipality before construction, and the enclosure must be at least 1.20 metres high.",
    ],
    sections: [
      {
        heading: "What does Dubai Municipality require for a private villa pool?",
        blocks: [
          {
            type: "p",
            text: "Dubai Municipality's Private Swimming Pools Safety Guidelines (DM-HSD-GU80) set out the rules for pools in private villas. The ones that affect maintenance are these.",
          },
          {
            type: "ul",
            items: [
              "Registration: you must register every pool in a private villa with Dubai Municipality before construction or installation, and you can't alter it, for example with a diving board or slide, without approval.",
              "Maintenance: the owner or occupier must make sure a competent person maintains the pool and its filtration and disinfection system, and that equipment is serviced according to the manufacturer's instructions.",
              "Enclosure: the wall or fence around the pool must have a minimum effective height of 1.20 metres. A safety cover or net is recommended as additional protection, not as a replacement.",
              "Chemicals: store and handle them according to the manufacturer's instructions and safety data sheet, in a dedicated storage area with a lock.",
            ],
          },
        ],
      },
      {
        heading: "What should the pool water test show?",
        blocks: [
          {
            type: "p",
            text: "The guidelines give a table of acceptable ranges for pool water, which are the targets to keep to at all times.",
          },
          {
            type: "ul",
            items: [
              "Free chlorine: 1 to 2 mg/L.",
              "Bromine (if used instead of chlorine): 2 to 4 mg/L.",
              "pH: 7.4 to 7.6.",
              "Total alkalinity: 70 to 100 ppm.",
              "Calcium hardness: 100 to 500 ppm.",
              "Saturation index: −0.5 to 0.5.",
              "Cyanuric acid (stabiliser): 20 to 60 mg/L.",
            ],
          },
          {
            type: "p",
            text: "The water must also be clear and free of floating debris, algae and cloudiness. For comparison, the U.S. Centers for Disease Control and Prevention recommends a pH of 7.0 to 7.8 and at least 1 ppm of chlorine in pools, or at least 2 ppm if the pool uses cyanuric acid. Dubai's pH range is narrower than that, so follow the local figures.",
          },
        ],
      },
      {
        heading: "How often should you test a villa pool in Dubai?",
        blocks: [
          {
            type: "p",
            text: "The guidelines set a testing schedule that is more frequent than many owners expect.",
          },
          {
            type: "ul",
            items: [
              "Every day before use: pH, chlorine and water temperature.",
              "Every 15 days: calcium hardness, total alkalinity, saturation index and cyanuric acid.",
              "Every two months: microbiological tests, with maximum limits of 0 for total coliforms, fecal coliforms, Pseudomonas aeruginosa and fecal streptococci, and 1,000 cfu/ml for the heterotrophic plate count.",
              "Every time: write the readings in a logbook.",
            ],
          },
          {
            type: "p",
            text: "The CDC also advises testing chlorine and pH at least twice a day, and more often when many people are using the pool.",
          },
        ],
      },
      {
        heading: "What is the daily, weekly and monthly pool maintenance checklist?",
        blocks: [
          { type: "h3", text: "Daily" },
          {
            type: "ul",
            items: [
              "Test and record pH, chlorine and temperature before anyone swims.",
              "Skim leaves, insects and dust from the surface.",
              "Check the water level is in the recommended range and the pump and filter are running.",
              "Check the gate and latch on the enclosure close and lock properly.",
            ],
          },
          { type: "h3", text: "Weekly" },
          {
            type: "ul",
            items: [
              "Brush the walls and floor, and vacuum the pool.",
              "Empty the skimmer and pump baskets and clean the strainers.",
              "Check the filter pressure and clean or backwash the filter as its manufacturer instructs.",
              "Look for any change in water clarity, colour or smell.",
            ],
          },
          { type: "h3", text: "Every 15 days and every two months" },
          {
            type: "ul",
            items: [
              "Test calcium hardness, alkalinity, saturation index and cyanuric acid, and adjust.",
              "Arrange a laboratory microbiological test every two months.",
              "Inspect the pump, motor, pipes and seals for leaks, noise or wear, and have damaged parts repaired or replaced immediately.",
            ],
          },
          {
            type: "p",
            text: "The guideline also says the pool water's retention time must not exceed four hours. In practical terms, the pump and filter need to be able to circulate the pool's whole volume at least that often, so ask your technician to confirm yours can.",
          },
        ],
      },
      {
        heading: "Why is pool care harder in Dubai's climate?",
        blocks: [
          {
            type: "p",
            text: "Heat and strong sun use up chlorine quickly, which is why pools use a stabiliser such as cyanuric acid and why daily testing matters. Warm water helps algae grow fast, so a pool neglected for a few days can turn cloudy or green. Wind and dust bring sand and debris that clog skimmers and filters, and evaporation lowers the water level. A routine handles each of these, and each is why the guidelines ask for daily checks rather than occasional ones.",
          },
        ],
      },
      {
        heading: "When should you call a pool technician?",
        blocks: [
          {
            type: "ul",
            items: [
              "The water stays cloudy or green after you have treated it.",
              "Chlorine or pH won't stay in range, however much you adjust.",
              "The pump is noisy, loses prime or the filter pressure keeps rising.",
              "The water level drops more than you would expect from evaporation, which can indicate a leak.",
              "You want a competent person on a regular schedule, as the guidelines require.",
            ],
          },
          {
            type: "p",
            text: "Our [[swimming pool maintenance service|/services/swimming-pool-maintenance]] covers cleaning, water testing and balancing, and pump and filter checks, and it can sit alongside a [[villa maintenance plan in Dubai|/services/villa-maintenance]]. [[Contact us|/contact]] to arrange regular visits.",
          },
          {
            type: "p",
            text: "We look after villa pools in areas such as [[Emirates Hills|/services/swimming-pool-maintenance/emirates-hills]] and [[The Springs and The Meadows|/services/swimming-pool-maintenance/the-springs-and-the-meadows]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to register my villa pool with Dubai Municipality?",
        answer:
          "Yes. The guidelines say you must register every pool in a private residential villa with Dubai Municipality before construction or installation. If you are not sure whether anyone registered an existing pool, ask the developer or landlord, or contact Dubai Municipality.",
      },
      {
        question: "Is a pool cover enough instead of a fence?",
        answer:
          "No. The guidelines require an enclosure at least 1.20 metres high, and recommend a safety cover or net as additional protection. Remove a safety cover completely before anyone uses the pool.",
      },
      {
        question: "Can I use bromine instead of chlorine?",
        answer:
          "The guidelines list a bromine range of 2 to 4 mg/L alongside the chlorine range, so it is an accepted disinfectant. Don't mix the two without advice, and follow the product instructions and safety data sheet.",
      },
      {
        question: "Who should maintain the pool if I rent the villa?",
        answer:
          "The guidelines place the duty on the owner or occupier of the pool. Your tenancy contract should say who arranges and pays for pool maintenance. Agree it in writing with the landlord.",
      },
      {
        question: "Do I need a logbook?",
        answer:
          "Yes. The guidelines say all test readings must be recorded in a logbook. It also helps a technician see how the pool behaves over time.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Private Swimming Pools Safety Guidelines (DM-HSD-GU80-PRSPS2)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2022/03/DM-HSD-GU80_PRSPS2_Private-Swimming-Pools-Safety-Guidelines_V1-1.pdf",
      },
      {
        label: "U.S. CDC: Home pool and hot tub water treatment and testing",
        url: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html",
      },
    ],
    relatedServiceSlugs: ["swimming-pool-maintenance", "villa-maintenance", "plumbing"],
  },
  {
    slug: "how-often-clean-ac-ducts-dubai",
    author: "maghaz",
    title: "How Often Should AC Ducts Be Cleaned in Dubai?",
    metaTitle: "How Often Should AC Ducts Be Cleaned in Dubai?",
    description:
      "There is no fixed interval for duct cleaning. What the U.S. EPA says, the signs that mean your AC ducts need cleaning and what to do between cleanings.",
    keyword: "ac duct cleaning",
    published: "2026-11-04",
    updated: "2026-11-04",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/ac-duct-cleaning-technician-dubai.jpg",
      alt: "Technician cleaning an air conditioning duct",
      width: 1920,
      height: 1277,
    },
    quickAnswer:
      "There is no official fixed interval for cleaning AC ducts. The U.S. EPA says to clean ducts as needed, not routinely: when there is substantial visible mould, vermin, or ducts clogged with dust and debris. In Dubai, a sensible approach is to inspect the ducts at your yearly AC service and clean them if you find a problem.",
    keyTakeaways: [
      "The U.S. EPA does not recommend routine duct cleaning. It recommends cleaning when there is visible mould, vermin or ducts clogged with dust and debris.",
      "The EPA also notes that duct cleaning has never been shown to prevent health problems.",
      "Musty smells, dust blowing from vents, weak airflow and visible growth on grilles are the signs to act on.",
      "Clean or replace filters regularly. It protects the ducts and the AC between cleanings.",
    ],
    sections: [
      {
        heading: "Is there a recommended interval for cleaning AC ducts?",
        blocks: [
          {
            type: "p",
            text: "No. We did not find an official fixed interval for homes in Dubai. The U.S. Environmental Protection Agency, in its consumer guidance on duct cleaning, says it does not recommend cleaning air ducts routinely, only as needed. So the right question is not how often, but whether your ducts show a reason for cleaning.",
          },
        ],
      },
      {
        heading: "When should AC ducts be cleaned?",
        blocks: [
          {
            type: "p",
            text: "The EPA lists three situations in which you should consider having ducts cleaned.",
          },
          {
            type: "ul",
            items: [
              "There is substantial visible mould growth inside hard-surface ducts, such as sheet metal.",
              "The ducts are infested with vermin, such as rodents or insects.",
              "The ducts are clogged with excessive amounts of dust and debris.",
            ],
          },
          {
            type: "p",
            text: "The EPA adds a note of caution. It says duct cleaning has never been shown to actually prevent health problems, and that studies do not conclusively show that dust levels in homes increase because of dirty ducts. So duct cleaning is best treated as maintenance for a visible problem, not as a health treatment.",
          },
        ],
      },
      {
        heading: "What are the signs your ducts need cleaning?",
        blocks: [
          {
            type: "ul",
            items: [
              "A musty or stale smell when the AC starts.",
              "Dust or debris blowing from the vents.",
              "Visible dirt, black or green growth on the diffusers, grilles or inside the nearest duct.",
              "Airflow that is weaker than it used to be, even with a clean filter.",
              "Signs of rodents or insects around the ducts or vents.",
              "Heavy dust after building or renovation work in the home.",
            ],
          },
          {
            type: "p",
            text: "Some of these have other causes, such as a dirty coil or a blocked filter, so an inspection should come before any cleaning. Our guide to [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]] covers the other common causes of weak airflow.",
          },
        ],
      },
      {
        heading: "What does professional duct cleaning involve?",
        blocks: [
          {
            type: "ol",
            items: [
              "Inspect the ducts and vents, often with a camera, to see how dirty they are and whether there is mould, pests or damage.",
              "Open access points in the ducting where needed, and protect the surrounding area.",
              "Loosen the dirt with brushes or air tools, while a powerful vacuum collects it so that it isn't blown back into the home.",
              "Clean the diffusers, grilles and the accessible parts of the AC system.",
              "Check the duct insulation, joints and seals, and close the access points.",
            ],
          },
          {
            type: "p",
            text: "The EPA advises caution about extras. If a company offers to apply chemical biocides or sealants inside the ducts, make sure you understand what they are using and why before you agree.",
          },
        ],
      },
      {
        heading: "What can you do between duct cleanings?",
        blocks: [
          {
            type: "ul",
            items: [
              "Clean or replace the filters regularly. The U.S. Department of Energy says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5 to 15 percent.",
              "Wipe the supply and return grilles and keep them clear of furniture and curtains.",
              "Keep the indoor unit and drain line serviced, so moisture doesn't encourage growth.",
              "Have the ducts inspected at your yearly AC service. It is a quick check that tells you whether they need cleaning.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC duct cleaning service|/services/ac-duct-cleaning]] starts with an inspection and cleans only what needs cleaning. If you also want a service for the AC itself, see our [[AC maintenance and repair|/services/ac-maintenance-repair]], or [[contact us|/contact]] for an inspection.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should I clean my AC ducts every year?",
        answer:
          "No official rule says so. The EPA recommends cleaning only when there is visible mould, vermin or heavy dust and debris. An annual inspection at your AC service is a reasonable way to find out whether the ducts need cleaning.",
      },
      {
        question: "Will cleaning the ducts improve my health?",
        answer:
          "The EPA says duct cleaning has never been shown to prevent health problems, so we can't promise that. It is worth doing if there is a clear problem such as mould or pests, or if the ducts are blocked with dust.",
      },
      {
        question: "Do I need to clean the ducts after renovation work?",
        answer:
          "Construction dust can settle in ducts and vents, especially if the AC ran during the work. Inspect the ducts once the work is finished, and clean them if you find heavy dust or debris.",
      },
      {
        question: "Can I clean the vents myself?",
        answer:
          "You can wipe the grilles and diffusers and vacuum the accessible parts. Cleaning inside the ducts, or near the coil and fan, needs the right tools and care, so leave it to a technician.",
      },
      {
        question: "Is duct cleaning the same as AC cleaning?",
        answer:
          "No. AC cleaning covers the indoor unit, filters and coil. Duct cleaning covers the ductwork, grilles and diffusers that carry the air. Both can be done at the same visit.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: Should you have the air ducts in your home cleaned?",
        url: "https://www.epa.gov/indoor-air-quality-iaq/should-you-have-air-ducts-your-home-cleaned",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-duct-cleaning", "ac-maintenance-repair", "villa-maintenance"],
  },
  {
    slug: "50-or-80-litre-water-heater",
    author: "maghaz",
    title: "50 or 80 Litre Water Heater: Which Size Does Your Home Need?",
    metaTitle: "50 vs 80 Litre Water Heater: Which Size to Buy?",
    description:
      "50 or 80 litre water heater? Which size suits a studio, an apartment or a villa, how first-hour rating works and what to check before you buy.",
    keyword: "50 litre water heater",
    published: "2026-11-05",
    updated: "2026-11-05",
    readingMinutes: 6,
    image: {
      src: "/images/water-heater/thermostat.jpg",
      alt: "Technician in a hard hat standing beside a wall-mounted water heater",
      width: 1200,
      height: 800,
    },
    quickAnswer:
      "Choose by first-hour rating, not tank size alone. Work out how much hot water your home uses in its busiest hour, then pick a heater whose first-hour rating is equal to or greater than that. A 50 litre heater can be enough for a small household. An 80 litre one gives more margin for larger households or heavier use.",
    keyTakeaways: [
      "Size a storage water heater by its first-hour rating compared with your peak hour demand, not by litres alone.",
      "The industry method, used by the Pacific Northwest National Laboratory's sizing tool, is to choose a first-hour rating equal to or greater than the peak hour demand.",
      "The tool advises using high-end hot water use figures, so the heater still suits you over its average 13-year life.",
      "A full 80 litre tank holds about 80 kilograms of water, so the wall, bracket and space matter as much as the size.",
    ],
    sections: [
      {
        heading: "Is a bigger water heater always better?",
        blocks: [
          {
            type: "p",
            text: "No. A larger tank gives you more hot water in reserve, but it takes longer to heat, costs more to keep hot and needs more space and a stronger wall. A tank that is too small runs out of hot water in the busiest hour. The aim is the smallest heater that comfortably covers your busiest hour, with a sensible margin.",
          },
        ],
      },
      {
        heading: "How do you size a water heater properly?",
        blocks: [
          {
            type: "p",
            text: "The standard method compares two figures. The first-hour rating is how much hot water a storage heater can deliver in one hour starting from a full tank. It is higher than the tank size because the heater keeps heating while you use it, and it is usually printed on the product label or in the data sheet. The peak hour demand is how much hot water your household uses in its busiest single hour.",
          },
          {
            type: "p",
            text: "The Pacific Northwest National Laboratory's sizing tool, which follows guidance from the Air-Conditioning, Heating, and Refrigeration Institute (AHRI), says to select a storage water heater with a first-hour rating equal to or greater than the peak hour demand result. It also advises entering high-end hot water use figures rather than low-flow ones, so the heater still meets your needs over its average 13-year life.",
          },
        ],
      },
      {
        heading: "How much hot water do you actually use in your busiest hour?",
        blocks: [
          {
            type: "p",
            text: "Think about the morning or evening when the most people wash at once. List what runs in that hour and how much hot water each use takes: showers, the kitchen sink, the dishwasher, the washing machine if it takes hot water, and a bath if you use one.",
          },
          {
            type: "p",
            text: "For showers, you can estimate it. Multiply the shower's flow rate in litres per minute by the minutes of use and by the number of showers in that hour. As an illustration only, a showerhead using 9 litres a minute for 8 minutes uses 72 litres of water, and two such showers in the hour use 144 litres. That is the total flow, not the hot water alone, because a shower mixes hot water with cold. The heater needs to supply only the hot part, so this figure is an upper bound.",
          },
          {
            type: "p",
            text: "Use your own fixtures and habits. Check the flow rate of the showerhead if it is printed on it or its packaging, and be honest about how long people take.",
          },
        ],
      },
      {
        heading: "When does a 50-litre heater make sense, and when does an 80-litre one?",
        blocks: [
          {
            type: "p",
            text: "There is no official table that matches households to tank sizes, so treat these as rules of thumb and check them against the first-hour rating of the model you are considering.",
          },
          {
            type: "ul",
            items: [
              "A 50 litre heater often suits a small household with one bathroom, such as a studio or a one-bedroom apartment, where showers don't overlap and there is no bath.",
              "An 80 litre heater gives more margin for larger households, back-to-back showers, a bath or a heater that also serves the kitchen.",
              "In a villa or large apartment with several bathrooms, installers often fit a separate heater for each bathroom rather than one large tank that serves them all, which shortens the pipe run and the wait for hot water.",
            ],
          },
          {
            type: "p",
            text: "If you are choosing between two sizes and your peak hour is close to the smaller model's first-hour rating, take the larger one. Running out of hot water costs more in annoyance than the larger tank costs in space.",
          },
        ],
      },
      {
        heading: "What else should you check before choosing a size?",
        blocks: [
          {
            type: "ul",
            items: [
              "The wall. Water weighs about 1 kilogram per litre, so a full 80 litre tank holds around 80 kilograms of water before you add the weight of the unit. It must be fixed to a solid wall with the right brackets, not to a thin partition.",
              "The space. Larger tanks are taller or wider, and need room for the pipe connections and for a technician to reach them later.",
              "The electrical supply. Check the heater's rating against the circuit and its protection, and have it installed by a qualified electrician or plumber.",
              "The water supply. Pressure and the quality of the water affect the valves and the life of the tank. Hard water forms scale inside heaters, which our guide on [[hard water and your water heater|/blog/hard-water-dubai-taps-heaters]] explains.",
              "The brand. We can install any common brand; what matters is that the model's first-hour rating suits your use and that it has a proper pressure relief arrangement.",
            ],
          },
          {
            type: "p",
            text: "Our [[water heater service|/services/water-heater]] installs, repairs and replaces water heaters of all brands. If you are replacing an old heater that keeps failing, see our guide on a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]], or [[contact us|/contact]] and we will help you choose a size.",
          },
          {
            type: "p",
            text: "If you are replacing a heater, our [[water heater installation|/services/water-heater/water-heater-installation]] page explains what is included. For a villa with more than one heater, you can include them in a [[villa maintenance plan|/services/villa-maintenance]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How many people can a 50 litre water heater serve?",
        answer:
          "It depends on how and when the household uses hot water, not just on head count. A 50 litre heater often copes with one or two people who shower at different times. Check the model's first-hour rating against your busiest hour.",
      },
      {
        question: "Is an 80 litre water heater too big for a small apartment?",
        answer:
          "It is not too big for the wall if the wall and bracket are suitable, but it may be more than you need. It takes longer to heat and costs more to keep hot, so compare your peak hour demand with the first-hour rating of the 50 litre model first.",
      },
      {
        question: "What is a first-hour rating?",
        answer:
          "It is how much hot water a storage heater can deliver in one hour starting from a full tank. It is higher than the tank size because the heater keeps heating while you use it. It is usually on the product label or data sheet.",
      },
      {
        question: "Can I replace a 50 litre heater with an 80 litre one?",
        answer:
          "Usually yes, if the space, wall, pipe connections and electrical supply suit the larger unit. The bracket and wall need to take the extra weight, so have a technician check before you buy.",
      },
      {
        question: "Does the size affect the electricity bill?",
        answer:
          "A larger tank holds more heated water and loses more heat while it waits, so it usually costs more to keep hot than a smaller one. What matters most is not heating more water than you need.",
      },
    ],
    sources: [
      {
        label: "Pacific Northwest National Laboratory, Building America Solution Center: DHW first-hour rating calculator",
        url: "https://basc.pnnl.gov/redcalc/tool/dhw-first-hour-rating",
      },
    ],
    relatedServiceSlugs: ["water-heater", "plumbing", "electrical"],
  },
  {
    slug: "villa-maintenance-checklist-dubai",
    author: "maghaz",
    title: "Villa Maintenance Checklist for Dubai: Monthly, Seasonal and Yearly",
    metaTitle: "Dubai Villa Maintenance Checklist",
    description:
      "A monthly, seasonal and yearly villa maintenance checklist for Dubai owners and landlords, covering AC, water tanks, pools, roofs, smoke alarms and more.",
    keyword: "villa maintenance dubai",
    published: "2026-11-06",
    updated: "2026-12-25",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/villa-white-exterior-garden-dubai.jpg",
      alt: "White contemporary villa with palm trees and a lawn in Dubai",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "A villa in Dubai needs a short monthly check, a bigger check every few months and a full inspection each year. Monthly: test smoke alarms, clean AC filters and test the pool. Every six months: clean the water tanks, which Dubai Municipality advises. Yearly: service the AC, check the roof, drains, plumbing and electrics.",
    keyTakeaways: [
      "Test every smoke alarm at least once a month and replace each alarm when it is 10 years old, as the National Fire Protection Association advises.",
      "Dubai Municipality advises cleaning and disinfecting water tanks at least every six months, using approved companies.",
      "Villa pools need daily water testing, according to Dubai Municipality's private pool guidelines.",
      "Check the roof and its drains before the rainy months, and the AC before summer.",
    ],
    sections: [
      {
        heading: "Why does a Dubai villa need a maintenance routine?",
        blocks: [
          {
            type: "p",
            text: "A villa has more systems that you are responsible for than an apartment does: its own roof, water tanks, outdoor areas, often a pool and several AC units. Small faults in any of them cost more the longer you leave them. A simple routine splits the work into short checks you can do monthly and bigger jobs you book once or twice a year.",
          },
        ],
      },
      {
        heading: "What should you check every month?",
        blocks: [
          {
            type: "ul",
            items: [
              "Smoke alarms: press the test button on every alarm. The National Fire Protection Association (NFPA) advises testing all smoke alarms at least once a month.",
              "AC filters: clean or replace them. The U.S. Department of Energy says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5 to 15 percent, and in Dubai the AC runs hard for most of the year.",
              "Pool: test the water, skim it and check the pump. Dubai Municipality's private pool guidelines ask for daily pH, chlorine and temperature tests before use. Our [[pool maintenance checklist|/blog/pool-maintenance-checklist-dubai-villa]] has the details.",
              "Leaks: look under sinks, around toilets and water heaters, and at the garden taps and irrigation for drips and damp.",
              "Drains: run water through floor drains, shower drains and outdoor drains that are seldom used, and check for slow draining.",
              "Doors, gates and locks: check that they close, latch and lock properly, including the pool gate if you have one.",
            ],
          },
        ],
      },
      {
        heading: "What should you check every three to six months?",
        blocks: [
          {
            type: "ul",
            items: [
              "Water tanks: Dubai Municipality advises cleaning and disinfecting water tanks and plumbing at least every six months, using approved companies. Our [[water tank cleaning service|/services/water-tank-cleaning]] can be put on a schedule.",
              "AC units: have the indoor and outdoor units serviced, and the condensate drains checked, before the hottest months.",
              "Roof and drains: clear the drains and outlets and look for cracks, lifting edges and ponding before the rainy months. Our guide to [[roof waterproofing in Dubai|/blog/roof-waterproofing-dubai]] explains what to look for.",
              "Pest check: look for droppings, nests and gaps around the villa, kitchen and garden.",
              "Outdoor areas: look at walls, boundary walls, paving, lights and sockets for damage, and trim plants away from the walls.",
              "Water heaters: check the units for leaks, rust at the base and temperature problems.",
            ],
          },
        ],
      },
      {
        heading: "What should you do every year?",
        blocks: [
          {
            type: "ul",
            items: [
              "A full AC service for every unit, including the ducts if there is a sign of a problem.",
              "A roof and terrace inspection, with any waterproofing repaired. A leak found early is far cheaper than one found after the rain.",
              "An electrical check by a qualified electrician: the distribution board, protection devices, sockets, switches and outdoor lighting.",
              "A plumbing check: stop valves, taps, pumps, the water heater and the pipes you can see.",
              "Exterior walls and paint: look for cracks, peeling and damp, and repair them before they let water in.",
              "Waterproofing around balconies, wet areas and the base of walls.",
              "Pool equipment: a full service of the pump, filter and dosing equipment, in line with the manufacturer's instructions.",
            ],
          },
        ],
      },
      {
        heading: "What should you replace on a schedule?",
        blocks: [
          {
            type: "ul",
            items: [
              "Smoke alarms: NFPA advises replacing all smoke alarms when they are 10 years old.",
              "AC filters: as often as the filter and your use require. Check them monthly.",
              "Anything the manufacturer gives a service interval for, such as pool pump seals, water heater parts and tank floats.",
            ],
          },
          {
            type: "p",
            text: "Keep a simple log with the date of each check, what you found and who did the work. It helps you spot patterns, and it is useful if you sell the villa or hand it to a tenant.",
          },
        ],
      },
      {
        heading: "What extra maintenance does a beachfront villa in Dubai need?",
        blocks: [
          {
            type: "p",
            text: "A villa by the sea needs the same checks as any other villa, done more often. Salty, humid air corrodes metal and coats outdoor surfaces faster than it does inland, so outdoor AC units, railings, light fittings and the tracks of sliding doors wear out sooner. This applies on Palm Jumeirah, in Jumeirah and Umm Suqeim, and in the other waterfront communities.",
          },
          {
            type: "ul",
            items: [
              "Clean the coils of the outdoor AC units between yearly services, and ask the technician to check the fins and fixings for corrosion.",
              "Check metal railings, gates and brackets for rust spots, and treat them before the coating fails.",
              "Clear sand and salt from sliding door and window tracks, and replace worn rollers and seals.",
              "Inspect the sealant around windows, doors and the roof edge, as wind-blown sand and humidity break it down.",
              "Check outdoor lights, sockets and their covers for corrosion.",
              "Keep the pool and terrace drains free of sand, especially after windy days.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC cleaning|/services/ac-cleaning]] covers the outdoor units, and we repair [[sliding doors and windows|/services/aluminium-glass/sliding-door-window-repair]]. Our [[Palm Jumeirah|/areas/palm-jumeirah]] and [[Jumeirah|/areas/jumeirah]] pages show the work we do in those communities.",
          },
        ],
      },
      {
        heading: "Should you do it yourself or use a maintenance contract?",
        blocks: [
          {
            type: "p",
            text: "The monthly checks are simple enough to do yourself. The bigger jobs, such as AC servicing, tank cleaning, roof inspections and electrical checks, need trained people and the right equipment. Many owners and landlords book them together under a yearly plan, so nothing is forgotten and the visits are planned in advance.",
          },
          {
            type: "p",
            text: "Our [[villa maintenance service in Dubai|/services/villa-maintenance]] covers the AC, plumbing, electrical, pool, tank and roof checks in this list, and our [[maintenance contracts|/maintenance-contracts]] put them on a schedule. [[Contact us|/contact]] to talk about what your villa needs.",
          },
          {
            type: "p",
            text: "Check each water heater for drips at the bottom and around the fittings. Our guide explains what to do about a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
          },
          {
            type: "p",
            text: "For the outside of the villa and the AC and electrical checks on this list, see our [[villa exterior upkeep|/services/villa-maintenance/villa-exterior-upkeep]] and [[villa AC and electrical checks|/services/villa-maintenance/villa-ac-electrical-checks]] pages. If you let the villa to holiday guests, see our [[holiday rental villa and apartment care|/services/holiday-home-maintenance/villa-apartment-care]] page.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should a villa be inspected in Dubai?",
        answer:
          "A short check every month, bigger checks every three to six months, and a full inspection once a year works for most villas. Water tanks should be cleaned at least every six months, according to Dubai Municipality.",
      },
      {
        question: "How often should I schedule property maintenance in Dubai?",
        answer:
          "For most Dubai homes: a short check every month, an AC service at least once a year before summer, water tank cleaning every six months as Dubai Municipality advises, and a full inspection of the roof, plumbing and electrics once a year. Apartments need fewer of these, as the building looks after the roof and tanks. A [[maintenance contract|/maintenance-contracts]] puts the visits on a schedule.",
      },
      {
        question: "Which maintenance jobs should be done before summer?",
        answer:
          "Have the AC units serviced and the filters and drains checked, and make sure the pool's pump, filter and chlorine routine are working. Hot weather puts the most strain on cooling and on pool water.",
      },
      {
        question: "Which jobs should be done before the rainy months?",
        answer:
          "Clear the roof drains and outlets, inspect the roof and terrace for cracks and ponding, and check the gutters, boundary walls and external drainage so water can leave the property.",
      },
      {
        question: "Who is responsible for villa maintenance when it is rented?",
        answer:
          "It depends on the tenancy contract. Landlords commonly handle structural items, such as the roof and major systems, while tenants handle day-to-day care. Agree who pays for the AC, pool and tank work in writing.",
      },
      {
        question: "Is a maintenance contract worth it for a villa?",
        answer:
          "It can be, if you would otherwise forget scheduled jobs or want one team to handle several trades. Check what the contract includes, how often visits happen and how the company handles emergencies.",
      },
    ],
    sources: [
      {
        label: "NFPA: Smoke alarms at home safety tip sheet",
        url: "https://www.nfpa.org/downloadable-resources/safety-tip-sheets/smoke-alarms-at-home-tip-sheet",
      },
      {
        label: "Dubai Municipality: Safe Water for a Healthy Community initiative (via Zawya)",
        url: "https://www.zawya.com/en/press-release/government-news/dubai-municipality-launches-safe-water-for-a-healthy-community-initiative-hqha6skk",
      },
      {
        label: "Dubai Municipality: Private Swimming Pools Safety Guidelines (DM-HSD-GU80-PRSPS2)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2022/03/DM-HSD-GU80_PRSPS2_Private-Swimming-Pools-Safety-Guidelines_V1-1.pdf",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["villa-maintenance", "swimming-pool-maintenance", "water-tank-cleaning"],
  },
  {
    slug: "hard-water-dubai-taps-heaters",
    author: "maghaz",
    title: "Hard Water in Dubai: How It Damages Taps, Showers and Water Heaters",
    metaTitle: "Hard Water in Dubai: Damage to Taps and Heaters",
    description:
      "What hard water is, how limescale damages taps, showers and water heaters, how to tell if your water is hard and what you can do about it.",
    keyword: "hard water dubai",
    published: "2026-11-07",
    updated: "2026-11-07",
    readingMinutes: 6,
    image: {
      src: "/images/water-heater/hero.jpg",
      alt: "Technician working on the connections underneath a wall-mounted water heater",
      width: 1800,
      height: 1200,
    },
    quickAnswer:
      "Hard water carries dissolved calcium that leaves scale when the water heats up or evaporates. The U.S. Geological Survey says the deposits can lower the efficiency of electric water heaters and clog pipes. You see it as white crust on taps and showerheads, weak flow, spotted glass and soap that does not lather well.",
    keyTakeaways: [
      "The U.S. Geological Survey classes water as soft up to 60 mg/L of calcium carbonate, moderately hard at 61 to 120, hard at 121 to 180 and very hard above 180.",
      "When hard water is heated it leaves calcium carbonate deposits that can lower the efficiency of electric water heaters and clog pipes.",
      "Hard water reacts with soap, so you need more soap or detergent to get things clean.",
      "How hard your water is depends on your supply, tanks and plumbing, so test it rather than assume.",
    ],
    sections: [
      {
        heading: "What is hard water?",
        blocks: [
          {
            type: "p",
            text: "Hard water is water with a high level of dissolved minerals, mainly calcium and magnesium. The U.S. Geological Survey measures hardness in milligrams per litre (mg/L) of calcium carbonate and classes it like this.",
          },
          {
            type: "ul",
            items: [
              "Soft: 0 to 60 mg/L.",
              "Moderately hard: 61 to 120 mg/L.",
              "Hard: 121 to 180 mg/L.",
              "Very hard: more than 180 mg/L.",
            ],
          },
          {
            type: "p",
            text: "We did not find an official published hardness figure for Dubai tap water, and what comes out of a particular tap depends on the supply, the building's tanks and pipes, and how the water is treated. That is why testing your own water is the only reliable way to know.",
          },
        ],
      },
      {
        heading: "How does hard water damage taps, showers and water heaters?",
        blocks: [
          {
            type: "p",
            text: "The damage comes from scale. When hard water is heated, or when it dries, it leaves solid deposits of calcium carbonate behind. The U.S. Geological Survey notes that this can lower the efficiency of electric water heaters and clog pipes.",
          },
          { type: "h3", text: "Taps and showerheads" },
          {
            type: "p",
            text: "Scale builds up as a white or grey crust on tap spouts, aerators and shower heads. It blocks the small holes, so the flow weakens or sprays sideways, and it dulls chrome and glass.",
          },
          { type: "h3", text: "Water heaters" },
          {
            type: "p",
            text: "Scale forms on heating elements and on the inside of the tank, where the water is hottest. It insulates the element from the water, so the heater works harder to give the same temperature, and it can contribute to early failure of the element. Scale and sediment that settle at the bottom of the tank can also stress the tank and its fittings. If your heater is already leaking, see our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]], which covers the causes and when to repair or replace.",
          },
          { type: "h3", text: "Pipes and fittings" },
          {
            type: "p",
            text: "Over time, scale narrows pipes, valves and float valves, which lowers the flow and pressure and makes them stick or wear.",
          },
          { type: "h3", text: "Soap, skin and laundry" },
          {
            type: "p",
            text: "In hard water, soap reacts with calcium and forms a scum, so more soap or detergent is needed to get things clean. Taps, glass shower screens and dishes are often left spotted.",
          },
        ],
      },
      {
        heading: "How can you tell if your water is hard?",
        blocks: [
          {
            type: "ul",
            items: [
              "White crust on taps, showerheads, kettles and the water heater's outlet.",
              "Spotted glass, dishes and shower screens after they dry.",
              "Weak or uneven flow from showerheads and aerators that were fine when new.",
              "Soap and shampoo that don't lather well, and a film left on skin and tiles.",
              "Hot water that takes longer to heat or runs out sooner than it used to.",
            ],
          },
          {
            type: "p",
            text: "To measure it, use a hardness test kit or test strips, or send a sample to a laboratory. A TDS meter measures total dissolved solids, not hardness, so it is not a direct measure. Test the water at the tap and, if you have one, at the storage tank, as the tank and its sediment can change the result.",
          },
        ],
      },
      {
        heading: "What can you do about hard water?",
        blocks: [
          {
            type: "ol",
            items: [
              "Descale taps, aerators and showerheads regularly, using a product suitable for the finish and following its instructions. Some acids can damage chrome and stone.",
              "Have the water heater inspected and descaled, and flush sediment from the tank, in line with the manufacturer's instructions.",
              "Keep storage tanks clean. Sediment from the tank adds to the problem, so regular [[water tank cleaning|/services/water-tank-cleaning]] helps.",
              "Consider a water softener or conditioner on the main supply if the water is very hard. Ask the installer what it does to the drinking water and how often it needs maintenance.",
              "Choose or replace heaters with hard water in mind, and check that the model's first-hour rating and quality suit your use. Our guide on [[50 or 80 litre water heaters|/blog/50-or-80-litre-water-heater]] covers sizing.",
            ],
          },
        ],
      },
      {
        heading: "When should you call a plumber?",
        blocks: [
          {
            type: "p",
            text: "Call a plumber if low flow affects the whole property rather than a single tap, if the heater trips, runs cold or leaks, if the float valve in the tank keeps sticking, or if descaling does not restore the flow. Our [[water heater service|/services/water-heater]] repairs and replaces heaters of all brands, and our [[plumbing team|/services/plumbing]] looks after taps, valves and pipework. [[Contact us|/contact]] to book a visit.",
          },
          {
            type: "p",
            text: "Scale can shorten the life of a heater's elements and clog taps, which our [[water heater thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]] and [[water pressure correction|/services/plumbing/water-pressure-correction]] pages cover.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is hard water harmful to drink?",
        answer:
          "Hard water is mainly an appliance and household problem. It is a measure of dissolved minerals, not of whether water is safe. If you have any concern about your drinking water, ask a qualified laboratory to test it.",
      },
      {
        question: "Does a water softener fix every limescale problem?",
        answer:
          "It reduces the minerals that cause scale, so the build-up on taps, heaters and pipes slows down. It does not clean the scale already there, and it needs regular maintenance. Ask the installer about its effect on drinking water.",
      },
      {
        question: "How often should a water heater be descaled?",
        answer:
          "Follow the manufacturer's maintenance advice for your model. The more scale your water leaves, the more often it needs checking. A technician can inspect the element and the tank at the same visit.",
      },
      {
        question: "Why do my showerheads keep clogging?",
        answer:
          "Scale builds up in the small spray holes, and sediment from tanks and pipes can add to it. Descaling the showerhead usually restores the flow. If it clogs again quickly, the supply is carrying a lot of minerals or sediment.",
      },
      {
        question: "Can I use vinegar to descale?",
        answer:
          "Many people do for taps and showerheads, but acids can damage some finishes, such as natural stone and certain coatings. Check the fixture's care instructions, and rinse well afterwards.",
      },
    ],
    sources: [
      {
        label: "U.S. Geological Survey: Hardness of water",
        url: "https://www.usgs.gov/special-topics/water-science-school/science/hardness-water",
      },
    ],
    relatedServiceSlugs: ["water-heater", "plumbing", "water-tank-cleaning"],
  },
  {
    slug: "how-to-choose-handyman-dubai",
    author: "maghaz",
    title: "How to Choose a Reliable Handyman in Dubai",
    metaTitle: "How to Choose a Reliable Handyman in Dubai",
    description:
      "How to check a handyman's licence, what to ask before you hire, which jobs need a specialist and the warning signs to avoid in Dubai.",
    keyword: "handyman dubai",
    published: "2026-11-09",
    updated: "2026-12-25",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/apartment-handyman-carrying-toolbox-dubai.jpg",
      alt: "Maintenance technician carrying a toolbox past a ladder in a Dubai apartment",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Choose a handyman who gives you a company name and trade licence number that you can check with the licensing authority, quotes the scope in writing and is clear about the jobs they won't do. Electrical alterations, gas and structural work need specialists, and tenants should get the landlord's permission before any repair.",
    keyTakeaways: [
      "Ask for the company name and trade licence number, then check them with Dubai's Department of Economy and Tourism, or with the free zone if the company is licensed there.",
      "Get the scope, materials and timing in a written quote before work starts.",
      "DEWA's regulations require approval of the details of any new or additional electrical installation before the work begins, so changes to circuits are not handyman jobs.",
      "Under Dubai's tenancy law, tenants may not carry out maintenance works without the landlord's permission.",
    ],
    sections: [
      {
        heading: "What does a handyman do, and which jobs need a specialist?",
        blocks: [
          {
            type: "p",
            text: "A handyman handles the small repairs and fixings that don't need a specialist trade. A good one is just as clear about what they won't do.",
          },
          {
            type: "ul",
            items: [
              "Suitable for a handyman: hanging shelves, mirrors and curtain rails, assembling furniture, adjusting doors and hinges, replacing a tap washer or a toilet flush part, swapping a socket, switch or light fitting like for like, and small sealant and paint touch-ups.",
              "Needs a specialist: new circuits, rewiring and distribution board work, AC gas and refrigerant work, gas appliances, hidden leaks, waterproofing, structural changes and water tank cleaning.",
            ],
          },
          {
            type: "p",
            text: "The line is clearest for electrical work. DEWA's Regulations for Electrical Installations say that the technical details of any new or additional installation, large or small, must be submitted to DEWA for review and approval before it starts. A like-for-like swap is routine, but changing or extending a circuit is a job for a qualified electrician working within those rules.",
          },
        ],
      },
      {
        heading: "How do you check a handyman's licence in Dubai?",
        blocks: [
          {
            type: "ol",
            items: [
              "Ask for the company name and the trade licence number. A genuine company will give them without fuss.",
              "Check the licence with the authority that issued it. In mainland Dubai that is the Department of Economy and Tourism (DET), which licenses and classifies businesses. If the company is licensed in a free zone, check with that free zone's authority instead.",
              "Confirm that the licence is active and has not expired.",
              "Confirm that the licensed activities include the type of work you are asking for, such as building maintenance.",
              "Make sure the name on the quote, the invoice and the licence is the same.",
            ],
          },
          {
            type: "p",
            text: "You can't check someone who gives only a mobile number and no company name this way. That alone is a reason to look elsewhere.",
          },
        ],
      },
      {
        heading: "How do you check a handyman or maintenance company is insured?",
        blocks: [
          {
            type: "p",
            text: "Ask for a copy of the company's third-party liability insurance certificate before work starts. This is the cover that pays if a technician damages your property or injures someone in your home. Check that the insured name matches the company name on the trade licence, and that the policy is still in date.",
          },
          {
            type: "p",
            text: "Health insurance is a different thing. Dubai law requires employers to provide health insurance for their staff, but that covers the worker's own medical care, not damage in your home. A freelancer or casual worker may have neither, so for larger jobs, and for anything involving water, electrics or glass, choose a company that can show both its licence and its liability cover.",
          },
        ],
      },
      {
        heading: "What should you ask a handyman before hiring?",
        blocks: [
          {
            type: "ul",
            items: [
              "What exactly will you do, and what is not included?",
              "Can I have the quote in writing, with the scope, materials and timing, before work starts?",
              "Who supplies the materials, and will you show me the receipts or the product details?",
              "Who will actually come to the property, and do they work for the company?",
              "Have you done similar jobs recently? Can you show photos or give a reference?",
              "Do you guarantee the work, what does that cover and for how long? Ask for it in writing.",
              "Does your insurance cover damage to my property?",
              "Will you clean up and take the waste away?",
              "How and when do I pay, and will I get an invoice with your company name and licence number?",
            ],
          },
          {
            type: "p",
            text: "Compare the scope of two quotes before you compare their totals. A lower figure that leaves out materials or clean-up is not really lower.",
          },
        ],
      },
      {
        heading: "What are the warning signs to avoid?",
        blocks: [
          {
            type: "ul",
            items: [
              "No company name, licence number or address, only a phone number.",
              "No written quote, or a quote that says only a total with no scope.",
              "A price far below everyone else's with no explanation.",
              "Pressure to decide immediately, or a demand to pay everything upfront.",
              "A promise to do any job, including electrical, gas or structural work that needs a specialist.",
              "Being told to buy materials from one particular shop.",
              "No invoice or receipt, or an invoice in a different name from the one on the quote.",
            ],
          },
        ],
      },
      {
        heading: "Who decides and who pays when you are a tenant?",
        blocks: [
          {
            type: "p",
            text: "Check the contract before you call anyone. Under Dubai's tenancy law, Law No. 26 of 2007, Article 16 makes the landlord responsible for maintenance and repairs unless the contract says otherwise. Article 19 says tenants may not carry out maintenance works without the landlord's permission. So report the problem, agree who arranges and pays for the repair, and get the landlord's approval in writing before work begins.",
          },
          {
            type: "p",
            text: "Our [[handyman service|/services/handyman]] covers small repairs and fittings, and we send an [[electrician|/services/electrical]], [[plumber|/services/plumbing]] or [[carpenter|/services/carpentry]] when the job needs a specialist. We will tell you which one it is before we start. To book a visit, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I know a home maintenance technician is certified and insured?",
        answer:
          "Ask for the company's trade licence number and check it with the authority that issued it, such as the Department of Economy and Tourism for mainland Dubai, then ask for a copy of its third-party liability insurance certificate and check the insured name matches the licence. For electrical, gas or AC refrigerant work, also ask what approval or qualification the technician holds, as electrical changes must follow DEWA's regulations. Get the answers in writing before work starts.",
      },
      {
        question: "How much does a handyman cost in Dubai?",
        answer:
          "It depends on the job, the materials, the access and how long it takes, so we don't quote a rate here. Ask for an itemised written quote, and compare the scope as well as the total.",
      },
      {
        question: "Can a handyman do electrical work?",
        answer:
          "A handyman can do simple like-for-like swaps, such as a socket, switch or light fitting. Changes to circuits, the distribution board or wiring need a qualified electrician, and DEWA's regulations require approval for new or additional installations before the work starts.",
      },
      {
        question: "Should I pay a handyman upfront?",
        answer:
          "Avoid paying the full amount in advance. If the job needs materials bought first, agree the deposit in writing, and pay the balance when the work is finished and you have checked it. Always ask for an invoice.",
      },
      {
        question: "Do I need my landlord's permission for small repairs?",
        answer:
          "Article 19 of Dubai Law No. 26 of 2007 says tenants may not carry out maintenance works without the landlord's permission. Under Article 16 the landlord is responsible for maintenance unless the contract says otherwise. Ask first and keep the reply.",
      },
      {
        question: "What should I do if the work is not done properly?",
        answer:
          "Keep the quote, invoice and photos, and tell the company in writing what is wrong and what you expect. If you can't agree, you can complain to the authority that licenses the company.",
      },
    ],
    sources: [
      {
        label: "Dubai Department of Economy and Tourism: Business licensing",
        url: "https://www.dubaidet.gov.ae/en/licences-and-permits/business-licensing",
      },
      {
        label: "DEWA: Regulations for Electrical Installations, 2017 Edition",
        url: "https://www.dewa.gov.ae/-/media/DEWA_Regulations_for_Electrical_Installations_2017_Edition.ashx",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["handyman", "carpentry", "electrical", "plumbing"],
  },
  {
    slug: "why-doors-stick-swell-dubai",
    author: "maghaz",
    title: "Why Doors Stick and Swell in Dubai, and How a Carpenter Fixes Them",
    metaTitle: "Why Doors Stick in Dubai and How to Fix Them",
    description:
      "Why wooden doors stick, swell and drag in Dubai homes, how to tell the cause, and how a carpenter fixes a door properly so it stays fixed.",
    keyword: "carpenter dubai",
    published: "2026-11-10",
    updated: "2026-11-10",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/door-handle-latch-screwdriver-dubai.jpg",
      alt: "Screwdriver tightening a door handle and latch plate",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Doors stick because wood takes up and gives off moisture until it matches the humidity of the air around it, so it swells in damp air and shrinks in dry air. In Dubai, doors between air-conditioned rooms and humid areas move the most. Loose hinges and sagging frames cause the same symptoms, so find the cause before you plane anything.",
    keyTakeaways: [
      "Wood's moisture settles toward the relative humidity of the surrounding air, according to the U.S. Forest Products Laboratory.",
      "Seasonal swings in moisture are what cause trouble. Day-to-day changes are small.",
      "Paint and sealer slow moisture movement but don't stop it, so seal every edge of the door, including the top and bottom.",
      "Check hinges and the frame first. Planing a door that is only temporarily swollen can leave a gap when it dries.",
    ],
    sections: [
      {
        heading: "Why do doors stick and swell in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Wood is not fixed in size. The U.S. Forest Products Laboratory's Wood Handbook explains that the moisture in wood tends to come to equilibrium with the relative humidity of the surrounding air. A door that has taken up moisture swells and rubs against the frame, and one that has dried out shrinks and can leave a gap.",
          },
          {
            type: "p",
            text: "The handbook adds that the daily changes are small; the seasonal swings in moisture cause the real problems. In Dubai, summer air outside is humid, while the AC cools and dries the air indoors. Doors between those two conditions, such as balcony doors, entrance doors and bathroom doors, take the biggest swings and stick first.",
          },
        ],
      },
      {
        heading: "What else makes a door stick, drag or fail to latch?",
        blocks: [
          {
            type: "ul",
            items: [
              "Loose hinge screws, so the door sags and the top corner rubs the frame.",
              "A frame that has moved slightly, so the gaps around the door are no longer even.",
              "Layers of paint that have built up on the edges and in the rebate.",
              "A warped door that no longer sits flat in the frame.",
              "A latch or strike plate that has drifted out of line, so the door won't click shut.",
              "A new floor finish that has raised the floor level under the door.",
            ],
          },
        ],
      },
      {
        heading: "How can you tell what is causing it?",
        blocks: [
          {
            type: "ol",
            items: [
              "Close the door slowly and watch where it touches. Rubbing marks on the frame or door edge show you the tight spot.",
              "If it rubs at the top corner on the latch side, the door is probably sagging on its hinges.",
              "If it rubs along the whole latch edge and worse in summer, swelling is the more likely cause.",
              "If it catches at the bottom, look at the floor, the hinges and any new flooring.",
              "Look at the gap around the closed door. An uneven gap points to hinges or the frame rather than the door.",
              "Tighten every hinge screw before anything else. A surprising number of sticking doors are fixed at this step.",
            ],
          },
        ],
      },
      {
        heading: "How does a carpenter fix a sticking door?",
        blocks: [
          {
            type: "ol",
            items: [
              "Find where and why the door rubs, using the steps above, before removing any wood.",
              "Fix a sagging door by tightening the hinges, replacing stripped screws with longer ones that bite into the frame, or packing a hinge so the door sits true.",
              "Only if the door is genuinely swollen, remove a small amount from the tight edge with a plane or sander. Don't over-trim, because the door will shrink again when the weather dries.",
              "Re-align the latch, strike plate and lock so the door closes and holds properly.",
              "Seal every cut edge, and ideally all edges, including the top and bottom, with paint or sealer so the door takes up moisture more slowly.",
              "If the door has warped or the frame has moved badly, repair the frame or replace the door.",
            ],
          },
          {
            type: "p",
            text: "The Forest Products Laboratory notes that finishes slow dimensional change but do not stop it. A sealed door will still move a little, just more gradually. That is why trimming a door at the wrong time of year can swap a sticking door for a gappy one.",
          },
        ],
      },
      {
        heading: "How do you stop doors sticking again?",
        blocks: [
          {
            type: "ul",
            items: [
              "Seal every surface of new and repaired doors, including the top and bottom edges that are easy to forget.",
              "Keep bathrooms and kitchens ventilated so humid air doesn't build up around the doors.",
              "Fix any leak that is wetting a door, frame or floor, as a door that keeps getting wet will keep swelling.",
              "Don't build up thick coats of paint on the edges. Strip or sand back first if it has built up.",
              "Let a new door sit in the room for a few days before fitting and sealing it. The handbook says that wood installed at about the moisture level it will live at is unlikely to change much.",
            ],
          },
          {
            type: "p",
            text: "Our [[door repair and adjustment service|/services/carpentry/door-repair-adjustment]] finds the cause before it cuts anything, and our [[carpentry team|/services/carpentry]] also repairs frames and fits new doors. If the paint on your doors is cracking or sticking, see our [[door painting service|/services/door-painting]]. To book a carpenter, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my door only stick in summer?",
        answer:
          "Wood swells as it takes up moisture from humid air, and Dubai's summer air outdoors is humid. Doors facing outside, or between cooled and uncooled rooms, take up the most. They often loosen again in cooler, drier weather.",
      },
      {
        question: "Should I plane a swollen door?",
        answer:
          "Only if the swelling is permanent, or after you have checked the hinges. If the door is swollen only for part of the year, planing it can leave a gap when it dries. Seal any bare edge you expose.",
      },
      {
        question: "Can I fix a sagging door myself?",
        answer:
          "Often, yes. Tighten all the hinge screws first. If a screw just spins, replace it with a longer one. If the door still rubs, or the frame has moved, it is a job for a carpenter.",
      },
      {
        question: "Do I need to repaint after fixing a door?",
        answer:
          "Yes, if the wood is exposed. Bare wood takes up moisture quickly and will swell again. Seal and paint any edge that someone has planed or sanded.",
      },
      {
        question: "My door won't latch. Is it swollen?",
        answer:
          "Not necessarily. A latch that won't catch is often a strike plate that has moved out of line, or a door that sags slightly. Check the hinges and the strike plate before assuming the door has swollen.",
      },
    ],
    sources: [
      {
        label: "W. T. Simpson (1999), Drying and control of moisture content and dimensional changes, Wood Handbook, USDA Forest Products Laboratory, FPL-GTR-113",
        url: "https://research.fs.usda.gov/treesearch/7143",
      },
    ],
    relatedServiceSlugs: ["carpentry", "door-painting", "handyman"],
  },
  {
    slug: "why-does-my-breaker-keep-tripping",
    author: "maghaz",
    title: "Why Does My Breaker Keep Tripping? Common Causes in Dubai Homes",
    metaTitle: "Why Does My Breaker Keep Tripping? Causes",
    description:
      "Why a breaker keeps tripping in Dubai homes: overloads, short circuits and earth leakage, what you can check safely and when to call an electrician.",
    keyword: "electrician dubai",
    published: "2026-11-11",
    updated: "2026-11-11",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/db-breaker-reset-tripped-dubai.jpg",
      alt: "Hand resetting a tripped breaker on a distribution board",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "A breaker trips to protect the wiring from an overload, a short circuit or an earth leakage fault. Switch off or unplug what is on that circuit, then reset the breaker fully off and on. If it trips again, or you notice warm outlets, burning smells or sparks, stop and call a qualified electrician rather than resetting it repeatedly.",
    keyTakeaways: [
      "The common causes are an overloaded circuit, a short circuit, and an earth leakage or ground fault, often from a faulty appliance or moisture.",
      "The National Fire Protection Association advises calling a qualified electrician if you have frequent tripped breakers, warm or discoloured outlets, a tingling feeling from an appliance, or burning smells.",
      "Test ground-fault protection once a month, according to the manufacturer's instructions.",
      "Never replace a breaker with a higher-rated one to stop it tripping. The breaker is protecting the cable.",
    ],
    sections: [
      {
        heading: "Why does a circuit breaker trip?",
        blocks: [
          {
            type: "p",
            text: "A breaker is a safety device. It switches a circuit off when something could overheat the wiring or give someone a shock. There are three main reasons it does so.",
          },
          { type: "h3", text: "An overloaded circuit" },
          {
            type: "p",
            text: "Too many appliances on one circuit draw more current than the cable and breaker are rated for. In Dubai, it often happens in summer when AC units, a water heater, a kettle and an oven all run together. The breaker usually trips after the load has been on for a while.",
          },
          { type: "h3", text: "A short circuit" },
          {
            type: "p",
            text: "A live conductor touches another conductor or a part that shouldn't be live. A very large current flows and the breaker trips immediately, often with a bang or a flash. A damaged cord, a faulty appliance or a damaged cable can cause it.",
          },
          { type: "h3", text: "An earth leakage or ground fault" },
          {
            type: "p",
            text: "Some current escapes to earth through an appliance, a damp fitting or a person. Devices called residual current devices (RCDs or ELCBs), or ground-fault circuit interrupters (GFCIs), detect this and switch the circuit off quickly. Moisture is a common cause, especially in bathrooms, kitchens, outdoor sockets and fittings in wet areas.",
          },
        ],
      },
      {
        heading: "What can you check safely when a breaker trips?",
        blocks: [
          {
            type: "ol",
            items: [
              "Switch off or unplug everything on the circuit that tripped.",
              "Push the breaker fully to Off and then back to On. A tripped breaker may sit part-way, so a half-reset won't hold.",
              "If it stays on, turn the appliances back on one at a time. The one that trips it again is the likely culprit.",
              "If it trips with nothing connected, there may be a fault in the wiring or the breaker. Leave it off and call an electrician.",
              "If an appliance trips it every time, stop using that appliance and have it checked or repaired.",
              "If it trips only when several things run together, the circuit is overloaded. Spread the load, don't run several high-power appliances on one circuit, and ask an electrician about adding a circuit.",
            ],
          },
          {
            type: "p",
            text: "Don't open the distribution board cover or touch the wiring. Keep your hands and the floor dry when you reset anything.",
          },
        ],
      },
      {
        heading: "When should you call an electrician?",
        blocks: [
          {
            type: "p",
            text: "The National Fire Protection Association (NFPA) says to call a qualified electrician, or your landlord, if you have any of these.",
          },
          {
            type: "ul",
            items: [
              "Frequent problems with blown fuses or tripping circuit breakers.",
              "A tingling feeling when you touch an electrical appliance.",
              "Discoloured or warm wall outlets.",
              "A burning or rubbery smell from an appliance.",
              "Flickering or dimming lights.",
              "Sparks from an outlet.",
            ],
          },
          {
            type: "p",
            text: "Call as well if a breaker won't reset, if it trips with nothing connected, or if the distribution board is hot, scorched or buzzing. Switch off the main switch if you smell burning, and call for help if there is any sign of fire.",
          },
        ],
      },
      {
        heading: "Why should you never use a bigger breaker?",
        blocks: [
          {
            type: "p",
            text: "The breaker is sized to protect the cable on that circuit. Fitting a higher-rated breaker, or bridging a trip, lets more current flow than the cable can take, and the cable can overheat inside the wall before anything trips. If a circuit keeps overloading, the solution is another circuit or a lighter load, not a bigger breaker.",
          },
        ],
      },
      {
        heading: "How do you reduce nuisance tripping?",
        blocks: [
          {
            type: "ul",
            items: [
              "The NFPA advises plugging only one heat-producing appliance, such as a toaster, kettle or space heater, into an outlet at a time.",
              "Plug major appliances directly into a wall socket. The NFPA advises against extension cords and plug strips for them.",
              "Test ground-fault protection, and arc-fault protection if you have it, once a month, following the manufacturer's recommendations.",
              "Keep water away from sockets, and ask an electrician to check outdoor and bathroom fittings that get wet.",
              "Have all electrical work done by a qualified electrician.",
            ],
          },
          {
            type: "p",
            text: "Our [[electrical service|/services/electrical]] repairs and upgrades [[distribution boards|/services/electrical/distribution-board-repair]], sockets and circuits, and tests the protection devices. For small like-for-like jobs, see our guide on [[choosing a handyman|/blog/how-to-choose-handyman-dubai]]. To book an electrician, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "If the breaker trips only when the water heater is on, the heater may have a fault or a leak. See our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my breaker trip when the AC starts?",
        answer:
          "AC compressors draw a large current when they start. If the circuit is shared with other loads, or the AC has a fault such as a failing capacitor or compressor, the breaker can trip. Switch off the AC and call an AC technician or an electrician to find out which.",
      },
      {
        question: "Is it dangerous to keep resetting a breaker?",
        answer:
          "Yes, if it trips again straight away. A breaker that trips repeatedly is warning you of a fault. Resetting it again and again risks overheating or fire, so stop and have the circuit checked.",
      },
      {
        question: "Why does the breaker trip when it rains or after washing the balcony?",
        answer:
          "Water can enter outdoor sockets, light fittings and junction boxes, causing an earth leakage that trips the protection. Leave the circuit off and have the fitting dried, sealed or replaced by an electrician.",
      },
      {
        question: "What is the difference between a breaker and an RCD?",
        answer:
          "A standard breaker protects against overload and short circuits. An RCD, or GFCI, detects small currents leaking to earth and protects people from shock. Many installations have both, so either can be the one that trips.",
      },
      {
        question: "Can an old breaker fail on its own?",
        answer:
          "Yes. Breakers can wear out and trip at lower currents than they should, or fail to trip. Only an electrician can test one safely, so don't replace it yourself.",
      },
    ],
    sources: [
      {
        label: "NFPA: Electrical safety tip sheet",
        url: "https://www.nfpa.org/downloadable-resources/safety-tip-sheets/electrical-safety-tip-sheet",
      },
    ],
    relatedServiceSlugs: ["electrical", "ac-maintenance-repair", "handyman"],
  },
  {
    slug: "bathroom-waterproofing-dubai",
    author: "maghaz",
    title: "Bathroom Waterproofing: Signs It Has Failed and What Repair Involves",
    metaTitle: "Bathroom Waterproofing Dubai: Signs and Repair",
    description:
      "Bathroom waterproofing failed? The signs in Dubai (stains below, loose tiles, damp walls, mould), how to rule out pipes and the right waterproofing solution.",
    keyword: "bathroom waterproofing dubai",
    published: "2026-11-12",
    updated: "2026-11-12",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/bathroom-ceiling-leak-damage-dubai.jpg",
      alt: "Water damage and peeling paint on a ceiling below a bathroom",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Bathroom waterproofing has probably failed if water stains appear on the ceiling or walls below or beside the bathroom, tiles are loose or hollow, grout keeps cracking, or the room smells musty with no pipe leak. Repair usually means finding the source, lifting the tiles, repairing the base, applying a membrane and flood testing it before re-tiling.",
    keyTakeaways: [
      "DEWA lists bathrooms, kitchens, water tanks and swimming pools as the most likely places for leaks.",
      "Rule out a plumbing leak first with a meter test: if the water meter doesn't move when nothing is running, the pipes are less likely to be the problem.",
      "Grout and tile are not a waterproof layer. The membrane under the tiles does the work.",
      "A proper repair ends with a water test on the membrane before the tiles go back.",
    ],
    sections: [
      {
        heading: "What are the signs that bathroom waterproofing has failed?",
        blocks: [
          {
            type: "ul",
            items: [
              "Water stains, bubbling or peeling paint on the ceiling below the bathroom, or on the wall beside it.",
              "A damp patch, mould or a musty smell in the bathroom or the next room.",
              "Tiles that sound hollow, have come loose or have lifted.",
              "Grout and sealant that keep cracking, crumbling or turning black.",
              "Water that appears at the base of a wall or the door threshold after showers.",
              "White salt deposits on walls or the ceiling.",
              "Water that stays on the floor and doesn't drain properly.",
            ],
          },
          {
            type: "p",
            text: "The pattern is often the clue. If the stain gets worse after showers rather than all the time, the waterproofing is more likely than a pipe.",
          },
        ],
      },
      {
        heading: "Is it the waterproofing or a plumbing leak?",
        blocks: [
          {
            type: "p",
            text: "Both cause the same stains, so rule out the pipes first. DEWA lists bathrooms, kitchens, water tanks and swimming pools as the most likely places for leaks, and it advises a meter test: switch off all water devices and check the meter. If the meter is still running, there is a leak.",
          },
          {
            type: "ol",
            items: [
              "Switch off every tap and appliance that uses water. This includes the washing machine, dishwasher and any irrigation.",
              "Note the water meter reading. The U.S. Environmental Protection Agency suggests comparing the meter before and after a two-hour period when nobody uses any water. If the reading changes at all, you probably have a leak.",
              "Check the toilets. Put a few drops of food colouring in the tank. If colour shows up in the bowl after 10 minutes, the toilet leaks.",
              "If the meter doesn't move and the stain still gets worse after showers, the waterproofing, the grout or the shower waste is the more likely cause.",
            ],
          },
          {
            type: "p",
            text: "The meter test is not conclusive on its own. A small leak may move the meter very slowly, so a plumber can confirm with a pressure test. Our guide on [[finding hidden leaks|/blog/water-leak-detection-hidden-leaks-dubai]] explains how.",
          },
        ],
      },
      {
        heading: "Why does bathroom waterproofing fail?",
        blocks: [
          {
            type: "ul",
            items: [
              "The membrane has aged, cracked or lost its bond to the floor.",
              "The screed or substrate beneath has cracked from movement, so the membrane cracked with it.",
              "Weak details at the corners, the floor-to-wall joint, the drain and the pipe penetrations, where most failures start.",
              "The membrane stops too low on the shower walls, or is missing in the splash zone.",
              "Someone damaged it while drilling, chipping or replacing tiles.",
              "The floor doesn't slope properly to the drain, so water ponds and sits on the surface.",
              "Movement joints or sealant at the corners have failed.",
            ],
          },
          {
            type: "p",
            text: "Tiles and grout don't stop water. Grout is porous and tile joints open with movement, so a tiled bathroom depends on the waterproof layer underneath.",
          },
        ],
      },
      {
        heading: "What does a bathroom waterproofing repair involve?",
        blocks: [
          {
            type: "ol",
            items: [
              "Investigate: confirm the source with a meter test, moisture readings and, where needed, a pressure test of the pipes.",
              "Lift the tiles in the affected area. If the membrane has failed widely, the whole floor and the lower walls usually need to come up.",
              "Repair the base: fix cracks in the screed, correct the slope towards the drain, and clean and prime the surface.",
              "Apply the waterproofing membrane over the floor and up the walls to the height the system and the room require, reinforcing the corners, the drain and the pipe penetrations.",
              "Let it cure according to the manufacturer's instructions.",
              "Test it. A flood test holds water on the membrane for the time the specification requires and checks that nothing gets through, before any tile goes back.",
              "Re-tile with a suitable adhesive and grout, and use flexible sealant at the corners and movement joints.",
              "Once the source has stopped, dry out and repair the stained ceiling or wall.",
            ],
          },
          {
            type: "p",
            text: "Membrane types, wall heights and curing times differ between products, so a repair should follow the data sheet for the system used. In some cases a technician can treat cracked sealant joints and small cracks without lifting tiles, but if the membrane under the tiles has failed it generally has to be redone.",
          },
        ],
      },
      {
        heading: "Who is responsible for a bathroom leak?",
        blocks: [
          {
            type: "p",
            text: "In a rented property, Dubai's tenancy law, Law No. 26 of 2007, Article 16, makes the landlord responsible for maintenance and repairs unless the contract says otherwise. In an apartment building, a leak from your bathroom can damage the unit below, so report it at once and check your building's rules on who handles it. Don't paint over a stain before someone has found and stopped the source, or it will come back.",
          },
          {
            type: "p",
            text: "Our [[bathroom and wet area waterproofing|/services/waterproofing/bathroom-and-wet-area-waterproofing]] finds the source first, then repairs or re-applies the membrane and tests it. We also do the re-tiling through our [[tiling service|/services/tiling]]. If a stain has already appeared downstairs, read [[what to do about a ceiling water leak|/blog/ceiling-water-leak-dubai-apartment]], or [[contact us|/contact]] to book an inspection.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How long does bathroom waterproofing repair take?",
        answer:
          "It depends on how much of the bathroom needs redoing, the system used and its curing times, and the flood test. A technician can give you a schedule after inspecting the bathroom. Don't skip the cure or the test to save time.",
      },
      {
        question: "Can bathroom waterproofing be repaired without removing the tiles?",
        answer:
          "Sometimes, for cracked sealant joints and small cracks. If the membrane under the tiles has failed, nobody can repair it from above; it generally needs redoing, which means lifting the tiles.",
      },
      {
        question: "Is grout waterproof?",
        answer:
          "No. Grout is porous and tile joints can open with movement. The waterproof layer is the membrane beneath the tiles, which is why a good grout and sealant finish still needs it.",
      },
      {
        question: "Will the mould go away after the repair?",
        answer:
          "Mould needs moisture to grow, so it should stop once someone fixes the source and the area is dry. You still have to clean or remove existing mould, and porous materials that stay damp may need replacing.",
      },
      {
        question: "Do I need to waterproof the whole bathroom?",
        answer:
          "That depends on the bathroom's condition. A technician will advise on the floor, the shower area and the lower walls. The splash zones and the junctions are the areas that matter most.",
      },
    ],
    sources: [
      {
        label: "Gulf News: DEWA issues advisory on leaks to save resources and bills",
        url: "https://gulfnews.com/uae/environment/dubai-electricity-and-water-authority-issues-advisory-on-leaks-to-save-resources-and-bills-1.103483632",
      },
      {
        label: "U.S. EPA WaterSense: Fix a Leak Week",
        url: "https://www.epa.gov/watersense/fix-leak-week",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["waterproofing", "tiling", "leak-detection", "plumbing"],
  },
  {
    slug: "water-leak-detection-hidden-leaks-dubai",
    author: "maghaz",
    title: "Hidden Water Leaks: How Plumbers Find Them Without Breaking Walls",
    metaTitle: "Hidden Water Leaks: How Plumbers Find Them",
    description:
      "How to test for a hidden water leak yourself, and how plumbers find it without breaking walls using pressure tests, moisture meters and listening devices.",
    keyword: "water leakage detection",
    published: "2026-11-13",
    updated: "2026-11-13",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/plumber-checking-pipe-leak-dubai.jpg",
      alt: "Plumber checking a pipe for a leak",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Start with a meter test: switch off every tap and appliance, note the water meter, and check it again after two hours. If the reading has changed, water is leaking somewhere. A plumber then narrows down the location with pressure tests, moisture meters, thermal cameras and acoustic listening devices, so they open walls only at the exact spot.",
    keyTakeaways: [
      "The U.S. EPA says the average household's leaks can waste more than 9,300 gallons of water a year, about 35,000 litres.",
      "A two-hour meter test with all water use off shows whether you have a leak at all.",
      "DEWA is responsible for connections up to the meter. The pipes after the meter are the customer's responsibility.",
      "Leak detection narrows the search so that you open one small section of wall, not several large ones.",
    ],
    sections: [
      {
        heading: "How do you know you have a hidden leak?",
        blocks: [
          {
            type: "ul",
            items: [
              "A water bill that is higher than usual with no change in how you use water.",
              "Damp patches, stains, peeling paint or a musty smell on walls, floors or ceilings.",
              "Warm spots on a floor, which may indicate a leaking hot water pipe.",
              "The sound of water running when everything is off.",
              "Low water pressure that has no clear cause.",
              "A water meter that keeps moving when nothing is running.",
            ],
          },
          {
            type: "p",
            text: "The U.S. EPA estimates that the average household's leaks can waste more than 9,300 gallons of water a year. That is about 35,000 litres, and a hidden leak can run for months before anyone sees it.",
          },
        ],
      },
      {
        heading: "How can you test for a leak yourself?",
        blocks: [
          {
            type: "ol",
            items: [
              "Meter test: switch off every tap, the washing machine, the dishwasher and any irrigation. Note the meter reading, wait two hours without using water, and read it again. The EPA says that if the meter changes at all, you probably have a leak. DEWA also encourages customers to run a leak test twice a year by switching off all water devices and checking the meter.",
              "Toilet test: put a few drops of food colouring in the cistern and wait 10 minutes without flushing. If colour appears in the bowl, the flapper or valve is leaking. Flush afterwards to avoid staining the tank.",
              "Visual check: look at the washing machine hose, the toilet cistern, the water heater, taps and the connections under sinks for drips and water marks. DEWA says water spots on floors, walls and roofs, or around washing machines, can point to leaks in internal connections or the irrigation system.",
              "Outdoor check: look at the irrigation, the water tank, any pool and the pipework outside. DEWA says water tanks, bathrooms, kitchens and swimming pools are the most likely areas for leaks.",
            ],
          },
        ],
      },
      {
        heading: "How do plumbers find hidden leaks without breaking walls?",
        blocks: [
          {
            type: "p",
            text: "A good leak detection visit uses several methods together, because no single one works in every case. Typical steps are these.",
          },
          {
            type: "ul",
            items: [
              "Isolation: closing valves to separate sections of pipework and watching the meter to see which section loses water.",
              "Pressure testing: pressurising a section of pipe and watching whether the gauge holds. A drop shows the section has a leak.",
              "Acoustic listening: using sensitive microphones on walls, floors and pipes to hear the sound of water escaping under pressure.",
              "Moisture meters: measuring dampness in walls and floors to map where water has spread.",
              "Thermal imaging: a camera shows temperature differences, such as a cooler damp area or a warm patch over a hot water pipe.",
              "Drain cameras and dye: for drains and waste pipes, a camera or dye shows where water escapes.",
            ],
          },
          {
            type: "p",
            text: "Water travels along pipes, slabs and walls, so the wet patch is often some distance from the leak. That is why locating the source before cutting anything saves damage. Once we know the position, a small opening gives access, and we can repair and close it neatly.",
          },
        ],
      },
      {
        heading: "What happens after the leak is found?",
        blocks: [
          {
            type: "ol",
            items: [
              "We repair or replace the pipe, joint or fitting.",
              "The system is pressure tested again to confirm the leak has stopped.",
              "We dry out the wet area before closing anything up or painting.",
              "The wall, floor or ceiling is repaired and finished.",
              "If the cause is a failed waterproofing layer, rather than a pipe, it goes to a waterproofing repair.",
            ],
          },
          {
            type: "p",
            text: "If you have a stain on the ceiling and are not sure where it comes from, our guide on [[what to do about a ceiling water leak|/blog/ceiling-water-leak-dubai-apartment]] explains the next steps, and our guide on [[bathroom waterproofing|/blog/bathroom-waterproofing-dubai]] covers the other common cause.",
          },
        ],
      },
      {
        heading: "Who is responsible for a leak in Dubai?",
        blocks: [
          {
            type: "p",
            text: "DEWA says its responsibility is limited to connections and maintenance up to the meter. The internal connections after the meter are the customer's responsibility. In a rented home, Dubai's tenancy law, Law No. 26 of 2007, Article 16, makes the landlord responsible for maintenance unless the contract says otherwise, so tell the landlord about the leak straight away. In an apartment building, leaks in shared pipework are normally for building management to handle.",
          },
          {
            type: "p",
            text: "Our [[leak detection service|/services/leak-detection]] starts with a meter and pressure test and uses the least invasive method to find the source, and our [[plumbing team|/services/plumbing]] makes the repair. See also [[hidden pipe leaks|/services/leak-detection/hidden-pipe-leaks]], or [[contact us|/contact]] to book a visit.",
          },
          {
            type: "p",
            text: "A water heater is one common source of a slow leak. See our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can a leak be found without damaging walls?",
        answer:
          "Mostly. Pressure tests, listening devices, moisture meters and thermal cameras can narrow the location a long way before we open anything. We usually still need a small opening at the end to repair the pipe.",
      },
      {
        question: "How accurate is the water meter test?",
        answer:
          "It reliably shows whether a leak exists on the property side of the meter, provided nothing else is using water. A very slow leak may move the meter only slightly, so a plumber's pressure test is the better check.",
      },
      {
        question: "How long does leak detection take?",
        answer:
          "It depends on the size of the property, how accessible the pipework is and how many sections need testing. A technician can give you an estimate after a first test.",
      },
      {
        question: "Will a small leak stop by itself?",
        answer:
          "No. Leaks tend to get worse, and the water damages walls and floors and can lead to mould. It is better to find and fix it early.",
      },
      {
        question: "Is the leak the landlord's or the tenant's problem?",
        answer:
          "Article 16 of Dubai Law No. 26 of 2007 makes the landlord responsible for maintenance and repairs unless the tenancy contract says otherwise. Report it in writing and keep a copy.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA WaterSense: Fix a Leak Week",
        url: "https://www.epa.gov/watersense/fix-leak-week",
      },
      {
        label: "Gulf News: DEWA issues advisory on leaks to save resources and bills",
        url: "https://gulfnews.com/uae/environment/dubai-electricity-and-water-authority-issues-advisory-on-leaks-to-save-resources-and-bills-1.103483632",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["leak-detection", "plumbing", "waterproofing"],
  },
  {
    slug: "water-heater-repair-dubai-common-faults",
    author: "maghaz",
    title: "Electric Water Heater Repair in Dubai: The 6 Most Common Faults and How to Fix Them",
    metaTitle: "Electric Water Heater Repair in Dubai: Fixes",
    description:
      "Electric water heater repair in Dubai: how to fix water heater faults such as no hot water, leaks and a tripping breaker. What to check first.",
    keyword: "electric water heater repair",
    published: "2026-11-14",
    updated: "2026-11-23",
    readingMinutes: 7,
    image: {
      src: "/images/water-heater/installation.jpg",
      alt: "Wall-mounted water heaters in a marble-tiled bathroom",
      width: 801,
      height: 1200,
    },
    quickAnswer:
      "Electric water heater repair usually comes down to six faults: no hot water, water that is not hot enough, leaks, a tripping breaker, noise or discoloured water, and water that is too hot. Most trace to power, the thermostat, the element, scale or a failed valve. To fix a water heater safely, switch off and call a technician for leaks.",
    keyTakeaways: [
      "No hot water is usually a power, thermostat or heating element problem, and each of these can be tested and fixed.",
      "Leaks and a repeatedly tripping breaker need a technician. Don't keep resetting or using the heater.",
      "The U.S. EPA advises flushing the tank once a year and checking the temperature and pressure valve at least once a year.",
      "The U.S. Consumer Product Safety Commission recommends a thermostat setting of 120°F (49°C) to reduce tap water scalds.",
    ],
    sections: [
      {
        heading: "What are the six most common water heater faults?",
        blocks: [
          {
            type: "p",
            text: "The faults below cover most calls we see. The first checks are things you can do safely. Switch the heater off at the isolator before you look any closer, and leave anything electrical or sealed to a technician.",
          },
        ],
      },
      {
        heading: "1. Why is there no hot water at all?",
        blocks: [
          {
            type: "ul",
            items: [
              "No power: check the isolator switch and the breaker. If the breaker keeps tripping, don't keep resetting it.",
              "A tripped thermal cut-out or overheat protection: some heaters have a reset button, so check the manual.",
              "A thermostat that has failed or is set too low.",
              "A burned-out heating element in an electric heater.",
            ],
          },
          {
            type: "p",
            text: "If the power is on and there is still no hot water, the thermostat or element needs testing. That is a technician's job.",
          },
        ],
      },
      {
        heading: "2. Why is the water not hot enough, or why does it run out quickly?",
        blocks: [
          {
            type: "ul",
            items: [
              "The thermostat is set too low.",
              "A heating element is only partly working.",
              "Scale or sediment on the element and the bottom of the tank is reducing the heat transfer. The U.S. Geological Survey notes that scale deposits can lower the efficiency of electric water heaters.",
              "The heater is too small for your use, especially if the household has grown. Our guide on [[50 or 80 litre water heaters|/blog/50-or-80-litre-water-heater]] explains how to size one.",
              "A long pipe run, or a mixer or shower valve that isn't working properly.",
            ],
          },
        ],
      },
      {
        heading: "3. Why is the water heater leaking?",
        blocks: [
          {
            type: "p",
            text: "Leaks come from the tank itself, the inlet and outlet fittings, or the temperature and pressure relief valve. A leak from the bottom of the tank usually means the tank has failed, while we can often repair a drip from a fitting or the valve. Switch off the power and the water supply to the heater, and get it checked. Our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]] explains when to repair and when to replace.",
          },
        ],
      },
      {
        heading: "4. Why does the water heater trip the breaker?",
        blocks: [
          {
            type: "p",
            text: "A heater that trips the breaker, or the earth leakage protection, may have a failed element that is leaking current, damaged wiring or terminals, or water getting into the electrics. Switch it off and don't keep resetting the breaker. It is a safety fault, and a technician needs to test it. Our guide on [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]] explains the possible causes.",
          },
        ],
      },
      {
        heading: "5. Why is the heater noisy, or the water cloudy or discoloured?",
        blocks: [
          {
            type: "p",
            text: "Rumbling or popping noises and cloudy or rusty-looking water often point to sediment and scale in the tank, or to the condition of the tank and its fittings. The U.S. EPA advises flushing the water heater once a year to reduce the sediment build-up that can decrease efficiency. If the water is persistently discoloured or smells, get the heater and the tank supplying it checked. Our guide on [[hard water in Dubai|/blog/hard-water-dubai-taps-heaters]] explains how scale forms.",
          },
        ],
      },
      {
        heading: "6. Why is the water too hot?",
        blocks: [
          {
            type: "p",
            text: "The thermostat may be set too high or may have failed. This is a safety risk. The U.S. Consumer Product Safety Commission says most adults will suffer third-degree burns from two seconds in 150°F (66°C) water, six seconds at 140°F (60°C), or thirty seconds at 130°F (54°C). It recommends a thermostat setting of 120°F (49°C) to reduce or eliminate most tap water scald injuries, and always hand-testing water before bathing infants and young children.",
          },
          {
            type: "p",
            text: "If the water is much hotter than the thermostat setting, the thermostat or its controls need replacing.",
          },
        ],
      },
      {
        heading: "How do you fix a water heater?",
        blocks: [
          {
            type: "p",
            text: "To fix a water heater safely, start with what you can check yourself, then leave the electrical and sealed parts to a technician.",
          },
          {
            type: "ul",
            items: [
              "Safe to check: the isolator switch and the breaker, a reset button on the thermal cut-out if your manual shows one, the thermostat setting, and any water around the heater. Switch the heater off before looking closer.",
              "A technician tests and replaces a failed thermostat or heating element. Our [[thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]] page explains the work.",
              "A technician repairs or replaces leaking fittings and a faulty temperature and pressure relief valve.",
              "A technician checks the wiring, terminals and earth leakage when the breaker trips. Our [[electrical service|/services/electrical]] can check the circuit if the fault is in the supply.",
              "Descaling and flushing remove sediment and scale from the tank and element. See our [[descaling and maintenance|/services/water-heater/descaling-and-maintenance]] page.",
              "If the tank itself has failed, the fix is replacement, because a leaking tank can't be repaired.",
            ],
          },
          {
            type: "p",
            text: "Don't open the heater's electrical cover, and don't keep resetting a breaker that trips.",
          },
        ],
      },
      {
        heading: "Is electric water heater repair worth it, or should you replace it?",
        blocks: [
          {
            type: "ul",
            items: [
              "Repair when one part has failed, such as a thermostat, element or valve, and the heater is fairly young.",
              "Replace when the tank leaks, or when an older heater keeps failing and repairs add up.",
              "Replace, or resize, when the heater is too small for the household. See our guide on [[50 or 80 litre water heaters|/blog/50-or-80-litre-water-heater]].",
            ],
          },
          {
            type: "p",
            text: "We diagnose first and tell you which makes more sense before any work starts. Our [[water heater service|/services/water-heater]] covers repair and replacement of electric water heaters.",
          },
        ],
      },
      {
        heading: "How can you prevent water heater faults?",
        blocks: [
          {
            type: "ul",
            items: [
              "Have the heater serviced by a professional at least once a year, as the U.S. EPA suggests.",
              "Flush the tank once a year to reduce sediment.",
              "Check that the temperature and pressure relief valve works at least once a year.",
              "Keep the thermostat at a safe setting.",
              "Deal with hard water and tank sediment, as they speed up scale.",
            ],
          },
          {
            type: "p",
            text: "The Pacific Northwest National Laboratory's sizing tool uses an average life of 13 years for a storage water heater, so an older heater that keeps failing may be better replaced than repaired. Our [[water heater service|/services/water-heater]] repairs and replaces heaters of all brands. To book a technician, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "If the heater is past repair, see our [[water heater installation|/services/water-heater/water-heater-installation]] page.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I fix a water heater that is not heating?",
        answer:
          "Check the isolator and breaker first, then look for a reset button on the thermal cut-out and check the thermostat setting. If the power is on and there is still no hot water, the thermostat or heating element needs testing, which is a technician's job.",
      },
      {
        question: "What does electric water heater repair involve?",
        answer:
          "A technician diagnoses the fault, tests the power supply, thermostat and element, and then replaces the failed part, repairs a fitting or valve, or descales the tank. If the tank leaks, replacement is usually the answer.",
      },
      {
        question: "Can I repair an electric water heater myself?",
        answer:
          "You can check the isolator, breaker, reset button and thermostat setting. Anything involving the electrics, the element or the tank should be left to a technician.",
      },
      {
        question: "Can I reset my water heater myself?",
        answer:
          "Some heaters have a reset button on the thermal cut-out, and the manual will say where. If it trips again, don't keep pressing it. Something is causing it, and a technician needs to find out what.",
      },
      {
        question: "Is it safe to keep using a water heater that drips?",
        answer:
          "Switch it off and shut the water supply to it. A leaking heater can damage floors and ceilings, and water near the electrics is dangerous. Have it checked before you use it again.",
      },
      {
        question: "How often should a water heater be serviced?",
        answer:
          "The U.S. EPA suggests a professional service at least once a year, along with flushing the tank and checking the pressure relief valve annually. Follow your manufacturer's instructions for your model too.",
      },
      {
        question: "Why does my hot water look cloudy?",
        answer:
          "Cloudiness can come from tiny air bubbles that clear from the bottom up, or from sediment and scale. If it doesn't clear, or you see particles or rust-coloured water, have the heater and tank checked.",
      },
      {
        question: "Should I repair or replace an old water heater?",
        answer:
          "If the tank itself leaks, or the heater is old and has repeated faults, replacement is usually better value than repeated repairs. A young heater with a failed thermostat or element is normally worth repairing.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA WaterSense: Home maintenance",
        url: "https://www.epa.gov/watersense/home-maintenance",
      },
      {
        label: "U.S. Consumer Product Safety Commission: Avoiding tap water scalds",
        url: "https://www.cpsc.gov/s3fs-public/5098.pdf",
      },
      {
        label: "U.S. Geological Survey: Hardness of water",
        url: "https://www.usgs.gov/special-topics/water-science-school/science/hardness-water",
      },
      {
        label: "Pacific Northwest National Laboratory, Building America Solution Center: DHW first-hour rating calculator",
        url: "https://basc.pnnl.gov/redcalc/tool/dhw-first-hour-rating",
      },
    ],
    relatedServiceSlugs: ["water-heater", "plumbing", "electrical"],
  },
  {
    slug: "annual-maintenance-contract-dubai",
    author: "maghaz",
    title: "Annual Maintenance Contracts in Dubai: What Should Be Included?",
    metaTitle: "Annual Maintenance Contract Dubai: What to Include",
    description:
      "What an annual maintenance contract should include in Dubai: the scope, visit schedule, response times, exclusions and questions to ask before you sign.",
    keyword: "annual maintenance contract",
    published: "2026-11-16",
    updated: "2026-11-16",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/office-building-ac-maintenance-technician-dubai.jpg",
      alt: "Maintenance technician servicing an air conditioning unit in a Dubai office",
      width: 1920,
      height: 1278,
    },
    quickAnswer:
      "A good annual maintenance contract in Dubai lists exactly which systems are covered, how many planned visits you get and when, what is and isn't included in the price, how fast the company responds to faults, and how the contract renews or ends. It should name a licensed company and give you a report after every visit.",
    keyTakeaways: [
      "The contract should name each system covered, such as AC, plumbing, electrical, water tanks and pool, rather than promise to maintain everything.",
      "Use Dubai's own guidance as a benchmark: water tanks cleaned at least every six months, villa pools tested daily and maintained by a competent person, and smoke alarms tested monthly.",
      "Response times, parts and emergency call-outs should be in writing. Don't assume they are included.",
      "Check the company's trade licence number with the licensing authority before you sign.",
    ],
    sections: [
      {
        heading: "What is an annual maintenance contract?",
        blocks: [
          {
            type: "p",
            text: "An annual maintenance contract is an agreement under which a company looks after a property's systems for a year, with planned preventive visits and an agreed way of handling faults. For a villa, an apartment owner with several units or a commercial landlord, it replaces calling a different person each time something breaks. It works only if the contract spells out what the company will actually do.",
          },
        ],
      },
      {
        heading: "What should an annual maintenance contract include?",
        blocks: [
          {
            type: "p",
            text: "List each system and what will be done to it. Use Dubai's guidance as a benchmark for how often.",
          },
          {
            type: "ul",
            items: [
              "AC: a full service of every unit before the hot season, with filters, coils, drains and electrical checks. ENERGY STAR advises an annual pre-season check-up by a professional, and the U.S. Department of Energy says annual maintenance can improve comfort and efficiency and prolong the unit's life.",
              "Water tanks: Dubai Municipality advises cleaning and disinfecting water tanks and plumbing at least every six months, using approved companies, so the contract should say how often and who does it.",
              "Swimming pool: Dubai Municipality's private pool guidelines require the owner or occupier to make sure a competent person maintains the pool, its filtration and its disinfection system, with water tested daily before use.",
              "Plumbing and water heaters: leak checks, taps, valves, drains, and a yearly check of each water heater.",
              "Electrical: a check of the distribution board, protection devices, sockets and outdoor lighting by a qualified electrician.",
              "Fire safety: testing smoke alarms. The National Fire Protection Association advises testing all smoke alarms at least once a month and replacing them when they are 10 years old.",
              "Roof, terraces and outdoor areas: a check before the rainy months, and drains cleared.",
              "General: doors, locks, windows, sealant, paint touch-ups and small repairs, if you want them included.",
            ],
          },
          {
            type: "p",
            text: "Our [[villa maintenance checklist|/blog/villa-maintenance-checklist-dubai]] shows what to check monthly, seasonally and yearly. It is a useful list to compare against any contract.",
          },
        ],
      },
      {
        heading: "What should the contract say about visits, response times and parts?",
        blocks: [
          {
            type: "ul",
            items: [
              "Planned visits: how many, how often and roughly when, for example AC servicing before summer and tank cleaning every six months.",
              "Fault call-outs: whether the contract includes them, how to report a fault, and the response time the company commits to in writing. Don't assume a response time the contract doesn't state.",
              "Emergencies and out-of-hours work: whether the contract covers them and whether there is an extra charge.",
              "Parts and materials: what the price includes, what costs extra, and the approval you give before any extra cost.",
              "Labour: whether the contract includes repairs found during a planned visit or quotes them separately.",
              "Reports: a written record after each visit listing what they checked, found and did.",
              "Access and who attends: the technicians who will come, and how you arrange access to the property.",
              "Work guarantee: which repairs it covers and for how long.",
            ],
          },
        ],
      },
      {
        heading: "What are the red flags in a maintenance contract?",
        blocks: [
          {
            type: "ul",
            items: [
              "A vague promise to maintain everything, with no list of systems or tasks.",
              "No visit schedule, only a statement that they will come when needed.",
              "No stated response time, or one they give only verbally.",
              "Parts, consumables or call-outs excluded in small print.",
              "Automatic renewal with a long notice period or a penalty for leaving.",
              "No company name, trade licence number or office address.",
              "A price far below the others, with no explanation of what it leaves out.",
            ],
          },
          {
            type: "p",
            text: "Ask for the trade licence number and check it with the authority that issued it. In mainland Dubai that is the Department of Economy and Tourism, which licenses businesses. If the company is licensed in a free zone, check with that free zone instead.",
          },
        ],
      },
      {
        heading: "Who should sign and pay for the contract?",
        blocks: [
          {
            type: "p",
            text: "In a rented property, Dubai's tenancy law, Law No. 26 of 2007, Article 16, makes the landlord responsible for maintenance and repairs unless the tenancy contract says otherwise. So a landlord or owner usually arranges the annual contract, and a tenant should agree with the landlord, in writing, who arranges and pays for what. Owners with several apartments or a commercial building can put them under one contract.",
          },
          {
            type: "p",
            text: "Our [[maintenance contracts|/maintenance-contracts]] cover [[villas|/services/villa-maintenance]], [[apartments|/services/apartment-maintenance]] and [[commercial properties|/services/commercial-maintenance]], with the scope and visit schedule written out. To discuss what your property needs, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How much does an annual maintenance contract cost in Dubai?",
        answer:
          "It depends on the property, the number and type of systems and the visit schedule, so we don't give a figure here. Ask for an itemised quote, and compare what each one includes before you compare the totals.",
      },
      {
        question: "Is an annual maintenance contract worth it for an apartment?",
        answer:
          "It can be if you own several units, rent them out, or would otherwise forget scheduled jobs such as AC servicing. For a single apartment where the building looks after the main systems, one-off visits may be enough.",
      },
      {
        question: "Does the contract cover emergencies?",
        answer:
          "Only if it says so. Check whether the contract includes call-outs, what the response time is, and whether out-of-hours work costs extra. Get these answers in writing.",
      },
      {
        question: "Can I cancel an annual maintenance contract?",
        answer:
          "Check the notice period, any penalty for ending early and whether the contract renews automatically. Raise these points before you sign, because they are hard to change afterwards.",
      },
      {
        question: "What is the difference between a contract and one-off visits?",
        answer:
          "A contract plans preventive visits ahead and sets an agreed way of handling faults. One-off visits happen only when you call, so scheduled jobs such as tank cleaning and AC servicing depend on you remembering them.",
      },
    ],
    sources: [
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
      {
        label: "Dubai Municipality: Safe Water for a Healthy Community initiative (via Zawya)",
        url: "https://www.zawya.com/en/press-release/government-news/dubai-municipality-launches-safe-water-for-a-healthy-community-initiative-hqha6skk",
      },
      {
        label: "Dubai Municipality: Private Swimming Pools Safety Guidelines (DM-HSD-GU80-PRSPS2)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2022/03/DM-HSD-GU80_PRSPS2_Private-Swimming-Pools-Safety-Guidelines_V1-1.pdf",
      },
      {
        label: "NFPA: Smoke alarms at home safety tip sheet",
        url: "https://www.nfpa.org/downloadable-resources/safety-tip-sheets/smoke-alarms-at-home-tip-sheet",
      },
      {
        label: "Dubai Department of Economy and Tourism: Business licensing",
        url: "https://www.dubaidet.gov.ae/en/licences-and-permits/business-licensing",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["villa-maintenance", "apartment-maintenance", "commercial-maintenance"],
  },
  {
    slug: "apartment-handover-checklist-dubai",
    author: "maghaz",
    title: "Apartment Handover Checklist: What to Check Before You Move In",
    metaTitle: "Apartment Handover Checklist for Dubai",
    description:
      "A room-by-room apartment handover checklist for Dubai tenants: what to test, photograph and agree in writing with the landlord before you move in.",
    keyword: "apartment maintenance dubai",
    published: "2026-11-17",
    updated: "2026-11-17",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/empty-apartment-move-out-dubai.jpg",
      alt: "Empty apartment room with a carpet and a balcony window ready for handover",
      width: 1920,
      height: 1281,
    },
    quickAnswer:
      "Before you move in, inspect the apartment with the landlord or agent, test the AC, taps, drains, sockets and doors, and photograph every defect. List the defects in writing and agree who fixes them. Dubai's tenancy law requires you to return the property as you received it, apart from ordinary wear and tear, so a dated record protects you.",
    keyTakeaways: [
      "Article 21 of Dubai Law No. 26 of 2007 says tenants must return the property in the same condition they received it, except for ordinary wear and tear.",
      "A dated record of the condition at handover, with photos and a written defect list, is your evidence if there is a dispute at move-out.",
      "Article 16 makes the landlord responsible for maintenance and repairs unless the contract says otherwise, so raise any defects you find at handover before you move in.",
      "DEWA requires an Ejari number from tenants to activate electricity and water.",
    ],
    sections: [
      {
        heading: "Why does a handover inspection matter?",
        blocks: [
          {
            type: "p",
            text: "The condition you record on day one decides what you are responsible for on the last day. Article 21 of Dubai Law No. 26 of 2007 says the tenant must hand the property back in the same condition in which they received it, except for ordinary wear and tear. Without a record of the starting condition, an existing mark or fault is hard to separate from damage you caused.",
          },
          {
            type: "p",
            text: "Article 16 of the same law makes the landlord responsible for the property's maintenance and for repairing defects, unless the contract says otherwise. That is why it is better to raise problems at handover than to discover them after you have moved in.",
          },
        ],
      },
      {
        heading: "What should you arrange before the inspection?",
        blocks: [
          {
            type: "ul",
            items: [
              "Ejari: DEWA requires tenants to submit their Ejari number to activate electricity and water, so make sure your tenancy contract is registered.",
              "The tenancy contract and any inventory or condition report from the landlord or agent.",
              "A phone or camera with enough storage for photos and a short video of each room.",
              "The keys, access cards and parking fobs, and a count of each.",
              "Time for the inspection. Do it in daylight, with the AC and water on.",
            ],
          },
        ],
      },
      {
        heading: "What should you check room by room?",
        blocks: [
          { type: "h3", text: "Entrance, doors and windows" },
          {
            type: "ul",
            items: [
              "Doors open, close and lock smoothly, with no rubbing or gaps. See [[why doors stick and swell|/blog/why-doors-stick-swell-dubai]] if one drags.",
              "Door handles, locks and the intercom work.",
              "Windows and balcony doors slide freely, lock and have intact seals.",
              "Count the keys and test each one.",
            ],
          },
          { type: "h3", text: "Walls, ceilings and floors" },
          {
            type: "ul",
            items: [
              "Look for cracks, stains, peeling paint, mould and uneven patches on walls and ceilings. Stains on a ceiling can mean a leak above.",
              "Check floors for loose, cracked or hollow-sounding tiles, scratches and damage.",
              "Check skirting boards, cabinets and fitted wardrobes for damage.",
            ],
          },
          { type: "h3", text: "Air conditioning" },
          {
            type: "ul",
            items: [
              "Run each unit on Cool and check it blows cold air within a few minutes.",
              "Look for water dripping from the indoor unit, and listen for rattles or grinding.",
              "Check the thermostat or remote works, and ask when the AC was last serviced.",
              "Ask who is responsible for servicing and filters under the contract.",
            ],
          },
          { type: "h3", text: "Kitchen" },
          {
            type: "ul",
            items: [
              "Run the taps, hot and cold, and check the water pressure.",
              "Check under the sink for damp, stains or drips, and test that the sink drains quickly.",
              "Test the hob, oven and extractor fan, and the fridge or dishwasher if the property includes them.",
              "Check the cabinets, hinges and drawers.",
            ],
          },
          { type: "h3", text: "Bathrooms" },
          {
            type: "ul",
            items: [
              "Flush the toilet, check it refills properly and doesn't keep running.",
              "Run the shower and basin, check the drains empty quickly and there are no leaks around the fittings.",
              "Check the water heater gives hot water, and look underneath it for rust or drips.",
              "Look at grout and sealant for gaps and mould, and check the extractor fan.",
              "Look for stains on the ceiling below or the wall beside the bathroom. Our guide on [[bathroom waterproofing|/blog/bathroom-waterproofing-dubai]] explains what they can mean.",
            ],
          },
          { type: "h3", text: "Electrical and safety" },
          {
            type: "ul",
            items: [
              "Test every light, switch and socket, for example with a phone charger or a plug-in socket tester.",
              "Look at the distribution board. Press the test button on any residual current device and check it trips.",
              "Press the test button on every smoke alarm. The National Fire Protection Association advises testing smoke alarms at least once a month.",
              "Look for scorch marks, loose sockets and exposed wires.",
            ],
          },
          { type: "h3", text: "Balcony and utilities" },
          {
            type: "ul",
            items: [
              "Check the balcony railing, floor drain and door.",
              "Take a photo of the electricity and water meter readings, or the readings that appear on the DEWA account, on the day you move in.",
              "Check for signs of pests, such as droppings or live insects, in the kitchen and bathrooms.",
            ],
          },
        ],
      },
      {
        heading: "How do you record and agree the defects?",
        blocks: [
          {
            type: "ol",
            items: [
              "Photograph or film every room and every defect, with the date on the file. Take wide shots and close-ups.",
              "Write a list of the defects, room by room, with what each one is and where it is.",
              "Send the list and photos to the landlord or agent by email or message, so there is a record of when you sent them.",
              "Agree in writing who will fix each defect and by when, before you move in where possible.",
              "Keep a copy of everything, and a copy of the agreed list with the tenancy contract.",
            ],
          },
          {
            type: "p",
            text: "Don't start repairs yourself without permission. Article 19 of Dubai Law No. 26 of 2007 says tenants may not carry out maintenance works without the landlord's permission.",
          },
        ],
      },
      {
        heading: "What if you are buying a new apartment rather than renting?",
        blocks: [
          {
            type: "p",
            text: "The same room-by-room checks apply when you take handover from a developer, but the rules are different. Your rights on defects depend on your sales agreement and on Dubai Land Department and RERA rules, so check them before you sign a handover certificate, and consider a professional snagging inspection. We have not quoted warranty periods here because they should be confirmed against your contract and the current regulations.",
          },
          {
            type: "p",
            text: "Our [[apartment maintenance service in Dubai|/services/apartment-maintenance]] fixes the defects a handover inspection finds, from AC and plumbing to electrical and small repairs, and our [[handyman service|/services/handyman]] covers fittings and touch-ups. To book a visit, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "Landlords who hand over several units a year can schedule regular inspections and repairs through a [[maintenance contract|/maintenance-contracts]].",
          },
          {
            type: "p",
            text: "We look after apartments in areas such as [[Downtown Dubai|/areas/downtown-dubai-maintenance-services]] and [[Meydan|/areas/meydan-maintenance-services]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What should I do if I find defects after I have moved in?",
        answer:
          "Report them to the landlord or agent in writing straight away, with photos, and keep a copy. Under Article 16 of Dubai Law No. 26 of 2007 the landlord is responsible for maintenance unless the contract says otherwise.",
      },
      {
        question: "Do I really need to photograph everything?",
        answer:
          "Yes. Dated photos and a short video of each room are the strongest evidence of the condition you received, and they cost nothing. Ordinary wear and tear is allowed at the end of the tenancy, but damage is not.",
      },
      {
        question: "Who pays for repairs found at handover?",
        answer:
          "Unless the tenancy contract says otherwise, the landlord is responsible for maintenance and repairs under Article 16. Agree in writing who will fix each defect and by when.",
      },
      {
        question: "Can I fix things myself before moving in?",
        answer:
          "Not without permission. Article 19 says tenants may not carry out maintenance works without the landlord's permission, so ask first and keep the reply.",
      },
      {
        question: "How do I activate DEWA when I move in?",
        answer:
          "DEWA requires tenants to submit their Ejari number for its move-in service. Make sure the tenancy contract is registered with Ejari before you move in.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
      {
        label: "DEWA: Activation of electricity and water (move-in)",
        url: "https://www.dewa.gov.ae/en/consumer/supply-management/activation-of-electricity-water-move-in",
      },
      {
        label: "NFPA: Smoke alarms at home safety tip sheet",
        url: "https://www.nfpa.org/downloadable-resources/safety-tip-sheets/smoke-alarms-at-home-tip-sheet",
      },
    ],
    relatedServiceSlugs: ["apartment-maintenance", "move-in-move-out-maintenance", "handyman"],
  },
  {
    slug: "gypsum-false-ceiling-cracks-dubai",
    author: "maghaz",
    title: "Cracks in Gypsum False Ceilings: Causes and When to Worry",
    metaTitle: "Gypsum False Ceiling Cracks: Causes and Fixes",
    description:
      "Why gypsum false ceilings crack, which cracks are harmless and which signal water damage or sagging, and how to repair a cracked false ceiling properly.",
    keyword: "false ceiling dubai",
    published: "2026-11-18",
    updated: "2026-11-18",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/gypsum-false-ceiling-installation-dubai.jpg",
      alt: "Workers fitting a gypsum false ceiling in a Dubai apartment",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Thin cracks along gypsum false ceiling joints usually come from movement, as the board and its support expand and contract at different rates with temperature and humidity, and they are normally cosmetic. Worry about cracks with stains, bulging, sagging or wet board. These point to a leak or a failing support and need attention quickly.",
    keyTakeaways: [
      "The Gypsum Association links joint cracking to gypsum and wood framing expanding and contracting at different rates with temperature and humidity changes.",
      "A hairline crack on a joint line is usually cosmetic. A crack with a stain, a bulge or sagging is not.",
      "The U.S. EPA advises drying water-damaged materials within 24 to 48 hours, and says wallboard may be dried in place only if it isn't obviously swollen and the seams are intact.",
      "Find and fix the cause before you repaint. A crack that you only fill will usually come back.",
    ],
    sections: [
      {
        heading: "What causes cracks in a gypsum false ceiling in Dubai?",
        blocks: [
          {
            type: "ul",
            items: [
              "Movement at the joints: the Gypsum Association explains that cracking at board joints stems from the different rates at which gypsum and the wood framing it is fixed to expand and contract with temperature and humidity changes. The same idea applies to any support that moves differently from the board, and Dubai's hot, humid summers and air-conditioned interiors create those swings.",
              "Weak or poor jointing: joint tape and compound applied thinly or on a damp board can open up.",
              "Water: a leaking AC drain, a leaking pipe above or a roof leak can soak the board and stain, soften and crack it.",
              "Overloading or poor support: heavy light fittings, or hangers and framing spaced too widely, can make the ceiling flex and sag.",
              "Vibration or settlement: building movement or heavy work nearby can show up as cracks along joints and corners.",
              "Long, unbroken ceiling runs: wide, continuous ceilings with no movement joints are more likely to crack.",
            ],
          },
        ],
      },
      {
        heading: "Which cracks are harmless and which need attention?",
        blocks: [
          {
            type: "p",
            text: "Look at the pattern, the colour and whether the ceiling has changed shape.",
          },
          {
            type: "ul",
            items: [
              "Usually cosmetic: thin straight cracks along a joint or a corner, with no staining and a flat surface.",
              "Needs attention: a crack that is widening, runs across a board, or keeps coming back after repair.",
              "Needs attention soon: any brown or yellow stain, dampness, bubbling or peeling paint, which point to water.",
              "Urgent: a bulge, sagging, a board that has come away from its frame, or pieces falling.",
            ],
          },
        ],
      },
      {
        heading: "When should you worry about a cracked false ceiling?",
        blocks: [
          {
            type: "p",
            text: "Worry when cracks come with moisture or movement. Water is the main risk. The U.S. EPA advises drying water-damaged areas and items within 24 to 48 hours to prevent mould growth. For wallboard, it says you may dry the board in place if there is no obvious swelling and the seams are intact; if not, remove, discard and replace it. For ceiling tiles, it lists only discard and replace.",
          },
          {
            type: "ul",
            items: [
              "If the ceiling is wet or dripping, find the source and stop it first. See our guide on [[what to do about a ceiling water leak|/blog/ceiling-water-leak-dubai-apartment]], and [[water leaking from a split AC|/blog/split-ac-leaking-water-indoor-unit]] if the leak is near an AC unit.",
              "If a part of the ceiling is bulging or sagging, keep people away from underneath it and switch off lights and power on that circuit if water is near them.",
              "Don't poke or press on a swollen board. It can collapse, and the water behind it can fall.",
              "If cracks keep returning, or you see them spread across several rooms, have the framing and supports checked.",
            ],
          },
        ],
      },
      {
        heading: "How is a cracked gypsum false ceiling repaired?",
        blocks: [
          {
            type: "ol",
            items: [
              "Find the cause: check for leaks above, moisture, loose or overloaded fixings and framing movement.",
              "Stop any leak and dry the area. Replace board that is swollen, soft or stained through, in line with the EPA guidance above.",
              "Re-fix loose boards to the framing and add support where the ceiling flexes or sags.",
              "Open the cracked joint slightly, clean it, and re-tape and fill it with joint compound, building up thin layers.",
              "Sand the joint smooth, prime it and repaint the ceiling so the repair doesn't show.",
              "Where a long ceiling run keeps cracking, ask for a movement joint or a better support detail. The Gypsum Association's guidance on cracking in wide ceiling spans includes resilient channels.",
            ],
          },
          {
            type: "p",
            text: "Filling and painting over a crack without finding the cause is the most common reason it returns within a few months.",
          },
        ],
      },
      {
        heading: "How can you prevent false ceiling cracks?",
        blocks: [
          {
            type: "ul",
            items: [
              "Fix leaks, especially AC drains and pipes above the ceiling, as soon as they appear.",
              "Keep indoor humidity steady and ventilate bathrooms and kitchens.",
              "Don't hang heavy fixtures from the board. They should be fixed to the structure.",
              "Use a qualified installer who follows the board manufacturer's instructions for framing, fixings and joints.",
              "Ask for movement joints on long or wide ceilings.",
            ],
          },
          {
            type: "p",
            text: "Our [[gypsum and false ceiling service|/services/gypsum-false-ceiling]] repairs cracks and sagging, replaces damaged boards and fits new ceilings. If a leak is behind the damage, our [[plumbing team|/services/plumbing]] can trace it first. To book an inspection, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is a hairline crack in my false ceiling serious?",
        answer:
          "Usually not. A thin crack along a joint with no stain and no sagging is generally cosmetic and caused by normal movement. Watch it. If it widens or a stain appears, have it checked.",
      },
      {
        question: "Why do cracks appear along the joint lines?",
        answer:
          "The joints are where boards meet and where movement concentrates. The Gypsum Association links joint cracking to gypsum and wood framing expanding and contracting at different rates with temperature and humidity changes.",
      },
      {
        question: "Can I just paint over the crack?",
        answer:
          "Painting alone won't hold. Open, re-tape and fill the crack, and find the cause, or it will reopen. If there is a stain, find and stop the water first.",
      },
      {
        question: "Is a sagging false ceiling dangerous?",
        answer:
          "It can be. A sagging or bulging board may be holding water or have lost its support and could fall. Keep people away from underneath it, and have it checked urgently.",
      },
      {
        question: "Should wet ceiling board be replaced?",
        answer:
          "The U.S. EPA says you may dry wallboard in place only if there is no obvious swelling and the seams are intact; otherwise, remove and replace it. Boards that stayed wet for a long time, or have started to grow mould, generally need replacing.",
      },
    ],
    sources: [
      {
        label: "Construction Dive: Gypsum Association tells how long ceiling spans can be crack-free (GA-227-13)",
        url: "https://www.constructiondive.com/news/gypsum-association-tells-how-long-ceiling-spans-can-be-crack-free/172363/",
      },
      {
        label: "U.S. EPA: Mold remediation in schools and commercial buildings, Chapter 4",
        url: "https://www.epa.gov/mold/mold-remediation-schools-and-commercial-buildings-guide-chapter-4",
      },
    ],
    relatedServiceSlugs: ["gypsum-false-ceiling", "plumbing", "ac-maintenance-repair"],
  },
  {
    slug: "regrouting-vs-retiling-dubai",
    author: "maghaz",
    title: "Regrouting vs Retiling: Fixing Old Bathroom and Kitchen Tiles",
    metaTitle: "Regrouting or Retiling? How to Decide",
    description:
      "Regrout or retile? How to tell whether old bathroom and kitchen tiles need new grout or a full re-lay, and what each job involves in Dubai.",
    keyword: "tiling contractors dubai",
    published: "2026-11-19",
    updated: "2026-11-19",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/floor-tile-laying-with-spacers-dubai.jpg",
      alt: "Tiler laying floor tiles with spacers and a level in Dubai",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Regrout if the tiles are firmly bonded and only the grout is stained, cracked or missing. Retile if tiles sound hollow or are loose or cracked, or if there is water damage or a failed waterproof layer underneath. Tap the tiles and check for moisture before you decide, because new grout over a hidden problem won't last.",
    keyTakeaways: [
      "Grout can be replaced on its own when the tiles are sound. Loose, hollow or cracked tiles need re-laying.",
      "Tap each tile. A hollow sound means the tile has lost its bond to the base.",
      "Stains, damp and mould on tiles can mean water is getting in. The U.S. EPA says the key to mould control is moisture control.",
      "In a bathroom, check the waterproofing before you choose. Regrouting won't fix a failed membrane.",
    ],
    sections: [
      {
        heading: "Should you regrout or retile?",
        blocks: [
          {
            type: "p",
            text: "The deciding question is what is wrong with the tiles themselves, not how the surface looks. If the tiles are firmly stuck down and undamaged, and the grout between them is the problem, replacing the grout is quicker, cleaner and cheaper than re-laying everything. If the tiles or the base beneath them have failed, new grout only hides the problem for a while.",
          },
        ],
      },
      {
        heading: "When is regrouting enough?",
        blocks: [
          {
            type: "ul",
            items: [
              "The grout is stained, discoloured or dirty and won't come clean.",
              "There are cracks, gaps or missing sections in the grout lines, but the tiles are not moving.",
              "The tiles sound solid when you tap them and none is loose or cracked.",
              "There is no sign of leaking, such as stains on the ceiling below or damp on the wall next to the bathroom.",
              "You want a refresh, such as a lighter or darker grout colour, and the tiles are in good condition.",
            ],
          },
        ],
      },
      {
        heading: "When do you need to retile?",
        blocks: [
          {
            type: "ul",
            items: [
              "Tiles sound hollow, rock when you press them or have lifted.",
              "Several tiles are cracked, chipped or badly worn.",
              "Grout keeps cracking along the same lines, which suggests the base is moving.",
              "Water has got behind the tiles, shown by dark patches, swollen skirting, stains below or a musty smell.",
              "The waterproof layer under the tiles has failed, so the floor or walls are leaking.",
              "The surface is uneven, or the tiles are lifting at edges and corners.",
              "You want a new layout or tile, or the old tiles are no longer made and can't be matched for repairs.",
            ],
          },
          {
            type: "p",
            text: "In a bathroom or shower, retiling is the moment to check the waterproofing. See our guide on [[bathroom waterproofing|/blog/bathroom-waterproofing-dubai]] for the signs it has failed and how a repair works.",
          },
        ],
      },
      {
        heading: "How can you tell which one you need?",
        blocks: [
          {
            type: "ol",
            items: [
              "Tap the tiles with a coin or the handle of a screwdriver, row by row. A solid, bright sound means the tile is bonded. A dull, hollow sound means it is not.",
              "Press the corners and edges of tiles and look for movement or lifting.",
              "Look at where the grout has failed. Cracks at the corners and along the floor-wall joint suggest movement or failed sealant, while a crack that runs across many tiles suggests the base is moving.",
              "Look for water damage: stains below, damp skirting, and mould on grout, ceilings or walls.",
              "If you suspect a leak, run a meter test before you decide, as explained in our guide to [[finding hidden leaks|/blog/water-leak-detection-hidden-leaks-dubai]].",
            ],
          },
          {
            type: "p",
            text: "The U.S. EPA says the key to mould control is moisture control, and advises fixing plumbing leaks and other water problems as soon as possible. If grout keeps going black, don't just keep regrouting. Find out why it stays damp.",
          },
        ],
      },
      {
        heading: "What does regrouting involve?",
        blocks: [
          {
            type: "ol",
            items: [
              "Clear and clean the area, and protect fittings and the floor.",
              "Remove the old grout from the joints to a consistent depth, without chipping the tile edges.",
              "Vacuum and clean the joints so the new grout bonds.",
              "Mix and apply the new grout, pack it into the joints and wipe off the excess.",
              "Replace the sealant at the corners and where tiles meet the bath, shower tray or worktop with flexible sealant, not grout.",
              "Let it cure for the time the product specifies before it gets wet, and seal the grout if the product calls for it.",
            ],
          },
          {
            type: "p",
            text: "For mould on tiles and grout that is otherwise sound, the EPA advises scrubbing mould off hard surfaces with detergent and water and drying completely. That deals with the surface, but not with the moisture that caused it.",
          },
        ],
      },
      {
        heading: "What does retiling involve?",
        blocks: [
          {
            type: "ol",
            items: [
              "Remove the tiles and old adhesive, taking care not to damage pipes, wiring or the waterproof layer.",
              "Inspect the base. Repair cracks and level the surface, and check the slope to the drain in wet areas.",
              "Repair or replace the waterproofing, and test it before any tile goes down.",
              "Lay the new tiles with the right adhesive for the tile and the base, with spacers and a level for even joints.",
              "Grout the joints and use flexible sealant at corners and movement joints.",
              "Let it cure before use, then clean and seal as the products require.",
            ],
          },
          {
            type: "p",
            text: "Our [[tiling service|/services/tiling]] repairs, regrouts and re-lays floors and walls, and our [[waterproofing team|/services/waterproofing]] handles the layer underneath when it has failed. To get a tiling contractor in Dubai to look at your tiles, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can new grout be applied over old grout?",
        answer:
          "Old grout normally needs removing first, so the new grout can bond and fill the joint properly. Grout applied over the top forms a thin layer that tends to crack and peel.",
      },
      {
        question: "Why does grout keep turning black?",
        answer:
          "Black grout is usually mould or dirt on a joint that stays damp, with poor ventilation. Scrub it with detergent and water and dry it. If it keeps coming back, find out why the area stays wet, such as a leak or poor ventilation.",
      },
      {
        question: "How long does regrouting take?",
        answer:
          "It depends on the size of the area and the grout used, including the time it needs to cure before getting wet. A technician can give you a schedule after seeing the tiles.",
      },
      {
        question: "Can a few loose tiles be replaced without retiling the whole room?",
        answer:
          "Often, yes, if the base is sound and a matching tile is available. If many tiles are loose, or water has damaged the base, re-laying a larger area is more reliable.",
      },
      {
        question: "Is silicone better than grout in corners?",
        answer:
          "In corners and where tiles meet a bath, tray or worktop, a flexible sealant is better than grout because it can move with the joint. Rigid grout in a corner tends to crack.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
    ],
    relatedServiceSlugs: ["tiling", "waterproofing", "leak-detection"],
  },
  {
    slug: "how-long-does-interior-paint-last-dubai",
    author: "nadem",
    title: "How Long Does Interior Paint Last in Dubai?",
    metaTitle: "How Long Does Interior Paint Last in Dubai?",
    description:
      "How long interior paint lasts in Dubai homes, what shortens it, the signs it is time to repaint and how to make a paint job last longer.",
    keyword: "painting services dubai",
    published: "2026-11-20",
    updated: "2026-11-20",
    readingMinutes: 6,
    image: {
      src: "/images/painting/apartment-wall-painting-high-rise-dubai.jpg",
      alt: "Painter rolling white paint on an apartment wall in a high-rise in Dubai",
      width: 1000,
      height: 750,
    },
    quickAnswer:
      "There is no fixed lifespan for interior paint. Painting contractors commonly quote roughly five to ten years for a well-prepared job in a normal home, but that is a rule of thumb, not a standard. Sun, humidity, moisture, traffic, paint quality and preparation all change it, so repaint when the paint fades, peels, stains or can no longer be cleaned.",
    keyTakeaways: [
      "No official lifespan exists. Five to ten years is a contractor rule of thumb for a well-prepared interior job.",
      "Kitchens, bathrooms, hallways and rooms with strong sun usually need repainting sooner than bedrooms.",
      "Moisture is the main enemy. Fix leaks and damp before repainting, or the new paint will fail too.",
      "Check the paint's data sheet for what the manufacturer says about the finish and where it can be used.",
    ],
    sections: [
      {
        heading: "How long does interior paint last?",
        blocks: [
          {
            type: "p",
            text: "It depends on the room, the paint and the preparation, and there is no official figure for homes in Dubai. Painting contractors commonly quote something like five to ten years for a good job on walls that aren't unusually exposed, with busy or damp rooms needing attention sooner. Treat that as a guide, not a guarantee, and look at the condition of the paint rather than the calendar.",
          },
          {
            type: "p",
            text: "Manufacturers publish a technical data sheet for each paint, covering the finish, where you can use it and how to apply it. It is the best place to see what a particular product is designed to do.",
          },
        ],
      },
      {
        heading: "What shortens the life of paint in Dubai homes?",
        blocks: [
          {
            type: "ul",
            items: [
              "Sunlight: strong sun through windows fades colours, especially darker ones, on walls and ceilings near glass.",
              "Moisture: steam in bathrooms and kitchens, condensation, and leaks from AC drains or pipes make paint blister, peel and grow mould.",
              "Dust and sand: fine dust settles on walls and, with regular wiping, wears down softer finishes.",
              "Traffic and handling: hallways, doorways, stairs and children's rooms get scuffed and marked.",
              "Poor preparation: painting over dirt, loose paint, cracks or damp is the commonest reason a job fails early.",
              "Low-quality paint or the wrong finish for the room.",
              "Strong cleaning products or hard scrubbing on a finish that is not scrubbable.",
            ],
          },
        ],
      },
      {
        heading: "Which rooms need repainting sooner?",
        blocks: [
          {
            type: "ul",
            items: [
              "Hallways, entrances and stair walls: more contact, more scuffs.",
              "Kitchens: cooking vapour and grease.",
              "Bathrooms: steam and humidity, where ventilation is poor.",
              "Rooms with large, sunny windows: fading and chalking.",
              "Children's rooms and playrooms: marks and scuffs.",
              "Bedrooms and rarely used rooms: usually last longest.",
            ],
          },
        ],
      },
      {
        heading: "What are the signs it is time to repaint?",
        blocks: [
          {
            type: "ul",
            items: [
              "The colour has faded or become patchy, particularly near windows.",
              "The paint is peeling, flaking or bubbling.",
              "A chalky powder comes off when you rub the wall.",
              "There are stains, damp patches or mould. Find the cause before you repaint.",
              "Cracks are showing through the paint. They need filling first.",
              "Scuffs and marks no longer wipe off.",
              "You are moving out or re-letting, and the walls are worn beyond ordinary wear and tear.",
            ],
          },
          {
            type: "p",
            text: "On the last point, Article 21 of Dubai Law No. 26 of 2007 requires tenants to return the property in the condition they received it, except for ordinary wear and tear. Our guide on [[move-out painting in Dubai|/blog/move-out-painting-dubai]] explains what that means for walls.",
          },
        ],
      },
      {
        heading: "Should you repaint, touch up or just clean?",
        blocks: [
          {
            type: "ul",
            items: [
              "Clean: if the walls are only dirty, gentle washing may be enough. Check the paint can take it.",
              "Touch up: for a few marks. It works only if the old paint is the same colour, still in good condition and the touch-up is applied to a whole panel of wall, as patches often show.",
              "Repaint one wall or one room: for a faded feature wall or a worn hallway.",
              "Repaint the whole home: when the paint is widely faded, damaged or you want a new colour.",
            ],
          },
          {
            type: "p",
            text: "Repairing the cause matters as much as the paint. Stains and peeling from moisture return unless someone fixes the leak, and cracks need filling and priming.",
          },
        ],
      },
      {
        heading: "How can you make a paint job last longer?",
        blocks: [
          {
            type: "ul",
            items: [
              "Prepare the surface: clean, fill cracks, sand and prime before painting.",
              "Fix leaks and damp first, and ventilate kitchens and bathrooms.",
              "Choose a paint and finish suited to the room, such as a more washable finish for kitchens, bathrooms and hallways, and check the data sheet.",
              "Let each coat dry and cure as instructed before washing it or using it heavily.",
              "Use blinds or curtains to limit direct sun on walls, and keep a small tin of the same paint for touch-ups.",
              "Clean gently with a soft cloth and mild detergent rather than scrubbing.",
            ],
          },
          {
            type: "p",
            text: "Our [[painting services|/services/painting]] cover [[wall painting|/services/wall-painting]], [[apartment painting|/services/apartment-painting]] and [[villa painting|/services/villa-painting]], with surface preparation included. To arrange a free quote, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "For villas, see our [[villa interior repaint|/services/villa-painting/villa-interior-repaint]] and [[double-height staircase painting|/services/villa-painting/double-height-staircase-painting]] pages.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should I repaint my apartment in Dubai?",
        answer:
          "There is no fixed rule. Painters' rules of thumb run from every few years for busy or damp rooms to around ten years for a bedroom. Repaint when the paint has faded, peeled, stained or can no longer be cleaned.",
      },
      {
        question: "Does the sun in Dubai fade interior paint?",
        answer:
          "Yes, strong sunlight coming through windows can fade paint, especially darker colours, on nearby walls and ceilings. Curtains or blinds that limit direct sun on the walls help.",
      },
      {
        question: "Is it worth repainting just the damaged wall?",
        answer:
          "Sometimes. A single wall repaints well if the colour still matches. If the rest of the paint is faded, the new wall will stand out, and repainting the room gives a better result.",
      },
      {
        question: "Why is my paint peeling in the bathroom?",
        answer:
          "Moisture is the usual cause: steam, poor ventilation or a leak behind the wall. Find the source, let the wall dry, scrape back to a sound surface, prime and repaint with a finish suited to wet rooms.",
      },
      {
        question: "Do I have to repaint before I move out?",
        answer:
          "Not necessarily. Under Article 21 of Dubai Law No. 26 of 2007, tenants must return the property in the condition they received it, except for ordinary wear and tear. Check your contract and take photos at move-in and move-out.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["painting", "wall-painting", "apartment-painting"],
  },
  {
    slug: "pre-summer-ac-service-checklist-dubai",
    author: "maghaz",
    title: "Pre-Summer AC Service Checklist for Dubai Homes",
    metaTitle: "Pre-Summer AC Service Checklist for Dubai",
    description:
      "A pre-summer AC service checklist for Dubai homes: what to check yourself, what a proper service includes and when to book before the heat arrives.",
    keyword: "ac service dubai",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/ac-technician-servicing-ceiling-cassette-unit-dubai.jpg",
      alt: "AC technician servicing a ceiling cassette air conditioner in Dubai",
      width: 1920,
      height: 1278,
    },
    quickAnswer:
      "Service your AC before the hot months, when technicians are less busy. Check and clean the filters, clear the outdoor unit, check the drain and test-run each unit. A proper service also cleans the coils and checks refrigerant and electrical parts. ENERGY STAR advises an annual professional check-up, booked in spring because contractors get busy in summer.",
    keyTakeaways: [
      "ENERGY STAR advises checking the air filter monthly and having a professional do routine maintenance each year before the season.",
      "The U.S. Department of Energy says annual maintenance can improve comfort and efficiency and prolong the unit's life, and that routinely cleaning or replacing filters can lower energy use by 5 to 15 percent.",
      "The DOE says to check the evaporator coil every year and clean it as necessary, and to keep the outdoor unit clear of debris.",
      "Low refrigerant means a leak. Get it repaired and the system recharged, not just topped up.",
    ],
    sections: [
      {
        heading: "When should you service your AC before summer?",
        blocks: [
          {
            type: "p",
            text: "Book it before the hot months arrive. ENERGY STAR advises an annual pre-season check-up by a professional, and says it's best to schedule the cooling system check-up in spring because contractors get busy once summer comes. In Dubai, the cooler months are a good time to do it. The AC is ready before the heat, and you are not waiting in a queue when it fails in July.",
          },
          {
            type: "p",
            text: "The U.S. Department of Energy says annual maintenance can improve your comfort and the efficiency of your air conditioner while prolonging the life of your unit.",
          },
        ],
      },
      {
        heading: "What can you check yourself before the service?",
        blocks: [
          {
            type: "ol",
            items: [
              "Filters: check them once a month, as ENERGY STAR advises, and clean or replace dirty ones. The DOE says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5 to 15 percent.",
              "Outdoor unit: clear leaves, dust, debris and anything stacked around it, as the DOE advises for split systems, and make sure there is space around it for airflow.",
              "Drain: look for water or marks around the indoor unit, and check the drain line outlet is running freely. See [[water leaking from a split AC|/blog/split-ac-leaking-water-indoor-unit]] if it drips.",
              "Remote and thermostat: replace the batteries and check the settings.",
              "Test run: run each unit on Cool for 15 to 20 minutes. It should blow cold air, run quietly and not smell.",
              "Breakers: check the breakers and isolators for each unit are on.",
              "Make a note of anything odd: noises, smells, weak airflow, ice on the unit or leaks, so the technician knows.",
            ],
          },
        ],
      },
      {
        heading: "What does a proper AC service include?",
        blocks: [
          {
            type: "ul",
            items: [
              "Cleaning or replacing the filters.",
              "Checking and cleaning the indoor evaporator coil. The DOE says to check it every year and clean it as necessary.",
              "Cleaning the outdoor coil and straightening bent fins, and clearing debris from the fan, compressor and condenser.",
              "Clearing the drain line and checking the drain tray.",
              "Checking the refrigerant level and looking for leaks.",
              "Checking the electrical connections, capacitors, fan motors and compressor.",
              "Checking the thermostat, sensors and controls.",
              "Testing the unit's cooling and airflow, and checking for unusual noise or vibration.",
              "A short written report of what they checked, found and did, with any repairs they advise.",
            ],
          },
          {
            type: "p",
            text: "For ducted systems, have the ducts and diffusers inspected. See our guide on [[how often AC ducts should be cleaned|/blog/how-often-clean-ac-ducts-dubai]] for what to look for.",
          },
        ],
      },
      {
        heading: "What are the signs your AC needs more than a service?",
        blocks: [
          {
            type: "ul",
            items: [
              "Weak or no cooling. See [[why an AC stops cooling|/blog/why-is-my-ac-not-cooling]] and [[a split AC that blows air but isn't cold|/blog/split-ac-not-cooling-fan-running]].",
              "Ice on the indoor unit or pipes.",
              "Water leaking from the indoor unit.",
              "Loud, grinding or clicking noises.",
              "A burning or musty smell.",
              "The breaker tripping when the AC starts.",
              "A high electricity bill with no change in use.",
            ],
          },
          {
            type: "p",
            text: "The DOE notes that low refrigerant could mean the unit is leaking, and says to call a trained technician to repair the leak and recharge the system. So a repeated gas top-up is a sign of a leak that needs finding.",
          },
        ],
      },
      {
        heading: "How do you get the most from the service?",
        blocks: [
          {
            type: "ul",
            items: [
              "Book all your units together so they are done in one visit, and book early.",
              "Tell the technician about any problems you have noticed.",
              "Ask for the report, and keep it with your maintenance records.",
              "Agree any extra repairs in writing before they are done.",
              "Set a reminder to clean the filters every month, as ENERGY STAR advises.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] services split, ducted and cassette units, and our [[AC cleaning|/services/ac-cleaning]] covers filters, coils and drains. If you want regular visits, they can be part of [[villa maintenance in Dubai|/services/villa-maintenance]] or a [[maintenance contract|/maintenance-contracts]]. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should an AC be serviced in Dubai?",
        answer:
          "At least once a year, before the hot season, according to ENERGY STAR and the Department of Energy. If your AC runs hard for most of the year, ask your technician whether a second check is worthwhile.",
      },
      {
        question: "What is included in an AC service?",
        answer:
          "Cleaning filters and coils, clearing the drain, checking refrigerant and electrical parts, testing cooling and airflow, and a report of what they found. Ask what the service includes before you book.",
      },
      {
        question: "Does my AC need gas every year?",
        answer:
          "No. A sealed system shouldn't lose refrigerant. If it is low, there is a leak, and the Department of Energy says a trained technician should repair it before recharging the system.",
      },
      {
        question: "Can I clean the filters myself?",
        answer:
          "Yes. ENERGY STAR advises checking the filter monthly and cleaning it if it is reusable, or replacing it if not. Leave the coils, the electrical parts and the refrigerant to a technician.",
      },
      {
        question: "Is an AC service the same as duct cleaning?",
        answer:
          "No. A service covers the unit: filters, coils, drain, refrigerant and electrical parts. Duct cleaning covers the ductwork, grilles and diffusers, and you need it only when the ducts show a problem.",
      },
    ],
    sources: [
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "ac-cleaning", "ac-duct-cleaning"],
  },
  {
    slug: "deep-cleaning-dubai-what-included",
    author: "maghaz",
    title: "Deep Cleaning in Dubai: What It Includes and When You Need It",
    metaTitle: "Deep Cleaning in Dubai: What's Included",
    description:
      "What deep cleaning includes in Dubai homes, how it differs from regular cleaning and disinfecting, when you need one and what to agree before you book.",
    keyword: "deep cleaning dubai",
    published: "2026-11-23",
    updated: "2026-11-23",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/deep-cleaning-team-apartment-dubai.jpg",
      alt: "Professional cleaning team deep cleaning a Dubai apartment living room",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Deep cleaning is a thorough, room-by-room clean that reaches what regular cleaning skips: behind and under furniture, inside cabinets and appliances, grout, fittings, window tracks and vents. Book one when you move in or out, after renovation, before a season of heavy dust, or when surfaces stay dirty after normal cleaning. Agree the scope in writing first.",
    keyTakeaways: [
      "The U.S. CDC says cleaning removes most germs, dirt and impurities from surfaces, while disinfecting kills most germs. Clean first, and disinfect only if needed.",
      "The CDC says sanitising or disinfecting is likely not needed unless someone in the home is sick.",
      "The U.S. EPA says dust mites are found in mattresses, pillows, carpets, upholstered furniture and bedcovers, so a deep clean should include them.",
      "Never mix bleach with ammonia or any other cleaner. The CDC warns it can give off a poisonous gas.",
    ],
    sections: [
      {
        heading: "What does deep cleaning include?",
        blocks: [
          {
            type: "p",
            text: "There is no official definition of deep cleaning in Dubai, so what it includes depends on the company and the checklist you agree. A good one covers these.",
          },
          {
            type: "ul",
            items: [
              "Kitchen: degreasing the hob, extractor and splashbacks, cleaning inside the oven, fridge and cabinets, and descaling taps and the sink.",
              "Bathrooms: scrubbing and descaling tiles, grout, glass, taps, showers and toilets, and cleaning drains and extractor fans.",
              "Floors: vacuuming and mopping, including under and behind furniture, and treating carpets and rugs if included.",
              "Walls and ceilings: dusting and spot cleaning walls, skirting boards, doors, switches, light fittings and ceiling fans.",
              "Windows and balconies: glass, frames, sliding tracks, sills, railings and balcony floors.",
              "AC grilles and vents: wiping the visible grilles and diffusers. Cleaning the ductwork is a separate job.",
              "Furniture and soft furnishings: sofas, mattresses and curtains, if you ask for them. These are often priced separately.",
            ],
          },
        ],
      },
      {
        heading: "How is deep cleaning different from regular cleaning and disinfecting?",
        blocks: [
          {
            type: "p",
            text: "Regular cleaning keeps visible surfaces tidy. Deep cleaning goes into the corners, fittings and hidden areas, and removes built-up grease, limescale, dust and grime. Disinfecting is a different step again.",
          },
          {
            type: "p",
            text: "The U.S. Centers for Disease Control and Prevention (CDC) explains the difference. Cleaning removes most germs, dirt and impurities from surfaces, using water, soap and scrubbing. Disinfecting kills most germs on surfaces and objects, using stronger bleach mixtures or chemical products. The CDC's advice is to clean first, and then sanitise or disinfect if needed, which it says is likely not needed unless there are sick people in the home. So a deep clean doesn't automatically mean disinfecting everything.",
          },
        ],
      },
      {
        heading: "When do you need a deep clean in Dubai?",
        blocks: [
          {
            type: "ul",
            items: [
              "When you move in or out. See our guide on [[move-in and move-out cleaning|/blog/move-in-move-out-cleaning-dubai]].",
              "After renovation or building work, when fine dust settles on everything and into the vents.",
              "After a period of heavy dust or sand, or when you have closed up the home for weeks.",
              "Before or after guests, a holiday or a season of heavy use.",
              "When grease, limescale or grime won't come off with normal cleaning.",
              "To reduce allergens. The U.S. EPA says dust mites live in mattresses, pillows, carpets, upholstered furniture and bedcovers.",
              "After illness in the home, when you want a disinfecting step added to the clean.",
            ],
          },
          {
            type: "p",
            text: "There is no official interval. Many households choose a full deep clean about once a year, and more often if there are children, pets, allergies or a lot of dust. Treat that as a rule of thumb.",
          },
        ],
      },
      {
        heading: "What should you agree before you book a deep clean?",
        blocks: [
          {
            type: "ol",
            items: [
              "The scope: a written room-by-room checklist, including what is extra, such as sofas, mattresses, carpets, balcony and inside the fridge or oven.",
              "The time and the number of cleaners, and whether the job finishes in one visit.",
              "Who supplies the products and equipment, and what the products are, especially if you have children, pets or allergies.",
              "Drying time for anything cleaned with water, such as sofas and carpets, and how the cleaner will dry it.",
              "Access, parking and whether you need to be home.",
              "A walk-through at the end, so you can check the work against the checklist before the team leaves.",
              "The company's trade licence number, which you can check with the authority that issued it. In mainland Dubai that is the Department of Economy and Tourism.",
            ],
          },
        ],
      },
      {
        heading: "How do you keep deep cleaning safe?",
        blocks: [
          {
            type: "ul",
            items: [
              "Don't mix cleaning products. The CDC says never to mix bleach with ammonia or any other cleaner.",
              "Open windows and doors when using products indoors, so fresh air can get in.",
              "Dry wet items quickly. The U.S. EPA advises drying water-damaged areas and items within 24 to 48 hours to prevent mould growth, and the same principle applies to a freshly cleaned sofa or carpet.",
              "For mould on hard surfaces, the EPA advises scrubbing it off with detergent and water and drying completely. If it keeps coming back, find the source of the moisture.",
              "Use a vacuum with a HEPA filter on carpets and fabric furniture, as the EPA recommends, to reduce dust build-up.",
            ],
          },
          {
            type: "p",
            text: "Our [[deep cleaning service|/services/deep-cleaning]] works from a written checklist, and can be combined with [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]]. For a villa, see our [[villa deep cleaning checklist|/blog/villa-deep-cleaning-checklist-dubai]]. To book, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "Sofas and upholstery are often the part people forget. See our [[sofa cleaning service|/services/sofa-carpet-cleaning/sofa-cleaning]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How long does a deep clean take?",
        answer:
          "It depends on the size of the property, its condition, the number of cleaners and what the clean includes. A written checklist and a team size agreed in advance give you a realistic estimate.",
      },
      {
        question: "Does deep cleaning include sofas, mattresses and carpets?",
        answer:
          "Not always. These are often separate services, so ask whether the clean includes them. The EPA says mattresses, carpets and upholstered furniture harbour dust mites, so they matter if allergens are a concern.",
      },
      {
        question: "Does a deep clean disinfect the home?",
        answer:
          "Not necessarily. Cleaning removes most germs, dirt and impurities. The CDC says disinfecting is likely not needed unless someone at home is sick. Ask for it explicitly if you want it.",
      },
      {
        question: "Should I be at home during a deep clean?",
        answer:
          "You don't have to be, if the company has access and you trust the team. Being there at the start and end lets you agree the checklist and check the result. Keep children and pets away from products and wet floors.",
      },
      {
        question: "Will deep cleaning get rid of mould?",
        answer:
          "According to the EPA, you can scrub surface mould off hard surfaces with detergent and water, then dry them completely. If it returns, there is a moisture problem, such as a leak or poor ventilation, that needs fixing.",
      },
    ],
    sources: [
      {
        label: "U.S. CDC: When and how to clean and disinfect your home",
        url: "https://www.cdc.gov/hygiene/about/when-and-how-to-clean-and-disinfect-your-home.html",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
      {
        label: "U.S. EPA: Asthma triggers, gain control",
        url: "https://www.epa.gov/asthma/asthma-triggers-gain-control",
      },
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "Dubai Department of Economy and Tourism: Business licensing",
        url: "https://www.dubaidet.gov.ae/en/licences-and-permits/business-licensing",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "sofa-carpet-cleaning", "villa-maintenance"],
  },
  {
    slug: "villa-deep-cleaning-checklist-dubai",
    author: "maghaz",
    title: "Villa Deep Cleaning Checklist, Room by Room",
    metaTitle: "Villa Deep Cleaning Checklist for Dubai",
    description:
      "A room-by-room villa deep cleaning checklist for Dubai: kitchen, bathrooms, bedrooms, windows, outdoor areas, and the vents and tanks people forget.",
    keyword: "villa deep cleaning dubai",
    published: "2026-11-24",
    updated: "2026-11-24",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/bathroom-tile-scrubbing-gloves-dubai.jpg",
      alt: "Gloved hand scrubbing bathroom wall tiles with a brush",
      width: 1920,
      height: 1281,
    },
    quickAnswer:
      "To deep clean a villa, work top to bottom and room by room: ceilings, vents and light fittings first, then walls and windows, then furniture and floors last. Include the kitchen, bathrooms, bedrooms, balconies and outdoor areas. Don't forget the AC grilles, window tracks, behind appliances, and the water tank and pool, which need their own scheduled care.",
    keyTakeaways: [
      "Work from the top down so that dust and drips fall onto surfaces you haven't cleaned yet.",
      "Never mix bleach with ammonia or any other cleaner, and keep windows open while you use products, as the CDC advises.",
      "Dubai Municipality advises cleaning and disinfecting water tanks at least every six months, and its private pool guidelines ask for daily water testing.",
      "Wash bedding in hot water once a week and use a HEPA vacuum on carpets and fabric furniture, as the U.S. EPA advises for dust mites.",
    ],
    sections: [
      {
        heading: "How should you plan a villa deep clean?",
        blocks: [
          {
            type: "p",
            text: "A villa has more rooms, more glass, more outdoor space and more systems than an apartment, so a plan saves time. Clear surfaces first. Then work from the top down, with ceilings, fans, vents and light fittings first, then walls, windows and doors, and floors and carpets last, so that dust and drips fall onto areas you haven't cleaned yet. Do one floor at a time, finishing each room before you move on.",
          },
          {
            type: "p",
            text: "Gather your equipment first: microfibre cloths, a HEPA-filter vacuum, a mop, a soft brush, an extendable duster, gloves and a bucket. The U.S. EPA recommends a vacuum with a HEPA filter on carpet and fabric-covered furniture to reduce dust build-up.",
          },
        ],
      },
      {
        heading: "What should you clean in the kitchen?",
        blocks: [
          {
            type: "ul",
            items: [
              "Degrease the hob, extractor hood and filters, and the splashback.",
              "Clean inside and behind the oven, microwave and fridge, and defrost the freezer if needed.",
              "Empty and wipe inside the cabinets and drawers, and wipe the doors and handles.",
              "Descale the taps and sink, and clean the drain.",
              "Wash the floor, including under and behind appliances where you can move them safely.",
            ],
          },
          {
            type: "p",
            text: "See our guide on [[kitchen deep cleaning|/blog/kitchen-deep-cleaning-dubai]] for the extractor, oven and cabinet steps in detail.",
          },
        ],
      },
      {
        heading: "What should you clean in the bathrooms?",
        blocks: [
          {
            type: "ul",
            items: [
              "Scrub and descale tiles, grout, glass screens, taps and showerheads. Our guide on [[hard water and limescale|/blog/hard-water-dubai-taps-heaters]] explains why scale builds up.",
              "Clean the toilet, basin, bath or shower tray, and the drains.",
              "Wash the extractor fan cover and wipe the mirrors and fittings.",
              "Check the sealant and grout for gaps or black mould. For mould on hard surfaces the EPA advises scrubbing it off with detergent and water and drying completely.",
            ],
          },
        ],
      },
      {
        heading: "What should you clean in the living areas and bedrooms?",
        blocks: [
          {
            type: "ul",
            items: [
              "Dust ceilings, fans, light fittings, curtain rails and tops of wardrobes, then walls, skirting boards, doors and switches.",
              "Vacuum and mop floors, and move furniture to clean underneath and behind it.",
              "Vacuum sofas, cushions and mattresses. The EPA says dust mites are found in mattresses, pillows, carpets, upholstered furniture and bedcovers.",
              "Wash bedding in hot water once a week and dry it completely, as the EPA advises.",
              "Wipe inside wardrobes and drawers, and clean mirrors and glass.",
              "Wash or clean curtains and blinds according to their care labels, and book [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]] if they need extraction cleaning.",
            ],
          },
        ],
      },
      {
        heading: "What about windows, AC vents and the outdoor areas?",
        blocks: [
          {
            type: "ul",
            items: [
              "Windows: clean the glass, frames, sills and sliding tracks, where sand and dust collect.",
              "AC grilles and vents: wipe or vacuum the visible grilles and diffusers, and check the filters monthly. See our guide on [[AC vents and ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]].",
              "Balconies, terraces and patios: sweep, wash the floors and railings, and clear the drains.",
              "Garage, store and maid's room: sort, dust, sweep and clear any clutter that attracts dirt.",
              "Entrance and driveway: sweep and wash, and clean the doors and gates.",
            ],
          },
        ],
      },
      {
        heading: "Which villa systems need their own scheduled care?",
        blocks: [
          {
            type: "p",
            text: "Some cleaning in a villa is not a one-off job.",
          },
          {
            type: "ul",
            items: [
              "Water tanks: Dubai Municipality advises cleaning and disinfecting water tanks and plumbing at least every six months, using approved companies. You can schedule our [[water tank cleaning service|/services/water-tank-cleaning]].",
              "Swimming pool: Dubai Municipality's private pool guidelines ask owners to test pH, chlorine and temperature every day before use and to have a competent person maintain the pool. See our [[pool maintenance checklist|/blog/pool-maintenance-checklist-dubai-villa]].",
              "AC ducts: clean only when there is a reason, as the EPA advises. See [[how often to clean AC ducts|/blog/how-often-clean-ac-ducts-dubai]].",
            ],
          },
          {
            type: "p",
            text: "Our [[deep cleaning service|/services/deep-cleaning]] covers villas, and our [[villa maintenance service in Dubai|/services/villa-maintenance]] looks after the systems. For what a deep clean is and isn't, read [[deep cleaning in Dubai|/blog/deep-cleaning-dubai-what-included]]. To book, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "If the sofas and upholstery need more than a vacuum, see our [[sofa cleaning service|/services/sofa-carpet-cleaning/sofa-cleaning]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should a villa be deep cleaned?",
        answer:
          "There is no official interval. Many households choose about once a year, and more often with children, pets, allergies or heavy dust. Water tanks and pools follow their own schedules.",
      },
      {
        question: "Where do I start when deep cleaning a large villa?",
        answer:
          "Start at the top and work down, one floor at a time, finishing each room before moving on. Do the kitchen and bathrooms thoroughly, and leave floors until last in each room.",
      },
      {
        question: "Can I use bleach for everything?",
        answer:
          "No. Bleach suits some hard surfaces only, and it must never be mixed with ammonia or any other cleaner, according to the CDC. Follow the label, open windows and keep children and pets away.",
      },
      {
        question: "Do I need to clean the AC ducts as part of a deep clean?",
        answer:
          "Not routinely. The EPA recommends cleaning ducts only when there is substantial visible mould, vermin or ducts clogged with dust and debris. Wiping the visible grilles and checking the filters is usually enough.",
      },
      {
        question: "How do I deal with sand and dust on windows and tracks?",
        answer:
          "Vacuum the loose sand from the tracks first, then wipe them with a damp cloth. Wiping dry sand can scratch the glass and clog the tracks.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: Asthma triggers, gain control",
        url: "https://www.epa.gov/asthma/asthma-triggers-gain-control",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "Dubai Municipality: Safe Water for a Healthy Community initiative (via Zawya)",
        url: "https://www.zawya.com/en/press-release/government-news/dubai-municipality-launches-safe-water-for-a-healthy-community-initiative-hqha6skk",
      },
      {
        label: "Dubai Municipality: Private Swimming Pools Safety Guidelines (DM-HSD-GU80-PRSPS2)",
        url: "https://dmpmedia.dm.gov.ae/uploads/2022/03/DM-HSD-GU80_PRSPS2_Private-Swimming-Pools-Safety-Guidelines_V1-1.pdf",
      },
      {
        label: "U.S. EPA: Should you have the air ducts in your home cleaned?",
        url: "https://www.epa.gov/indoor-air-quality-iaq/should-you-have-air-ducts-your-home-cleaned",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "villa-maintenance", "sofa-carpet-cleaning"],
  },
  {
    slug: "move-in-move-out-cleaning-dubai",
    author: "maghaz",
    title: "Move-In and Move-Out Cleaning for Dubai Tenants",
    metaTitle: "Move-In and Move-Out Cleaning in Dubai",
    description:
      "A move-in and move-out cleaning checklist for Dubai tenants: what the tenancy law says, what to clean and how to record the condition.",
    keyword: "move in deep cleaning dubai",
    published: "2026-11-25",
    updated: "2026-11-25",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/move-in-cleaning-new-tenant-room-dubai.jpg",
      alt: "Two cleaners sweeping and wiping windows in an empty living room",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Clean a Dubai rental before you move in and again before you hand it back. Article 21 of Dubai Law No. 26 of 2007 requires tenants to return the property as they received it, except for ordinary wear and tear. It sets out no cleaning checklist, so check your contract, clean thoroughly and photograph the result.",
    keyTakeaways: [
      "Article 21 of Dubai Law No. 26 of 2007 requires tenants to return the property in the same condition they received it, except for ordinary wear and tear.",
      "The law does not set out a cleaning checklist. Your tenancy contract may, so read it before you clean.",
      "Clean first, as the CDC advises. Disinfecting is likely not needed unless someone is sick.",
      "Photograph every room before and after cleaning, with the date on the file.",
    ],
    sections: [
      {
        heading: "What does Dubai's tenancy law say about the condition of a rental?",
        blocks: [
          {
            type: "p",
            text: "Article 21 of Dubai Law No. 26 of 2007 says the tenant must hand the property back in the same condition in which they received it, except for ordinary wear and tear. The law does not set out a cleaning checklist, so a dirty property can be argued to be in a worse condition than the one you received. Your tenancy contract may add cleaning obligations, so read it first.",
          },
          {
            type: "p",
            text: "Article 16 makes the landlord responsible for maintenance and repairs unless the contract says otherwise. Cleaning is not repair, and the line between a repair and dirt is where disputes can arise, so a dated record of the condition at both ends protects you. See our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] for the move-in inspection.",
          },
        ],
      },
      {
        heading: "What should you clean before you move in?",
        blocks: [
          {
            type: "p",
            text: "Clean before you unpack, because it is far easier in an empty home.",
          },
          {
            type: "ul",
            items: [
              "Wipe inside the kitchen cabinets, drawers, fridge and oven before you put anything in them.",
              "Clean the bathrooms, including the toilet, shower, basin and drains.",
              "Vacuum and mop all floors, and clean the window tracks, sills and balcony.",
              "Wipe the switches, door handles and wardrobe interiors.",
              "Wipe the AC grilles and check the filters. See our guide on [[AC vents and ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]].",
              "Photograph anything that was dirty or damaged when you arrived, and send the photos to the landlord or agent in writing.",
            ],
          },
          {
            type: "p",
            text: "The U.S. CDC says to clean first, and then sanitise or disinfect if needed, and that disinfecting is likely not needed unless there are sick people in the home. Don't mix cleaning products. The CDC says never to mix bleach with ammonia or any other cleaner.",
          },
        ],
      },
      {
        heading: "What should you clean before you move out?",
        blocks: [
          {
            type: "ul",
            items: [
              "Kitchen: degrease the hob and extractor, clean inside the oven, fridge and cabinets, and descale the taps and sink.",
              "Bathrooms: scrub tiles, grout, glass, taps and drains, and descale showerheads and fittings.",
              "Floors: vacuum and mop everywhere, and treat marks and stains. Carpets may need professional cleaning.",
              "Walls and doors: wipe marks and scuffs. Marks that won't wipe off may need paint. Our guide on [[move-out painting|/blog/move-out-painting-dubai]] explains what counts as ordinary wear and tear.",
              "Windows, tracks and balcony: wash the glass and frames, clear the tracks and wash the balcony floor.",
              "Wardrobes and storage: empty, wipe and check for marks.",
              "AC: clean the filters and wipe the grilles.",
              "Remove all your belongings, rubbish and cleaning supplies.",
            ],
          },
        ],
      },
      {
        heading: "How do you record the condition and hand over the keys?",
        blocks: [
          {
            type: "ol",
            items: [
              "Compare the property with your move-in photos and the checklist you agreed at the start.",
              "Photograph or film every room after cleaning, with the date on the file.",
              "Invite the landlord or agent to inspect before you return the keys, and note any issues they raise.",
              "Agree in writing anything that remains, such as a repair that is the landlord's responsibility.",
              "Keep the cleaning company's invoice and the photos with the tenancy contract.",
            ],
          },
          {
            type: "p",
            text: "Our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] covers repairs and touch-ups, and our [[deep cleaning service|/services/deep-cleaning]] covers the clean itself. For a wider checklist, read [[what deep cleaning includes|/blog/deep-cleaning-dubai-what-included]]. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I have to hire a professional cleaner when I move out?",
        answer:
          "Dubai Law No. 26 of 2007 doesn't say so. Article 21 requires you to return the property in the condition you received it, except for ordinary wear and tear. Check your tenancy contract for any cleaning clause, and either clean it thoroughly yourself or hire a team.",
      },
      {
        question: "Can my landlord charge me for cleaning?",
        answer:
          "That depends on your contract and on the condition of the property compared with how you received it. Photos from the start and end of the tenancy are the best evidence. If there is a dispute, the relevant authority can look at it.",
      },
      {
        question: "Should I clean before or after the landlord's inspection?",
        answer:
          "Before. Clean and photograph the property first, then invite the landlord or agent to inspect it, so you can resolve any issues before you return the keys.",
      },
      {
        question: "What counts as ordinary wear and tear?",
        answer:
          "The law uses the term without a list. Light fading and minor marks from normal living are generally wear and tear, while dirt, damage and neglect are not. Our guide on move-out painting gives examples for walls.",
      },
      {
        question: "Do I need to disinfect a rental before I move in?",
        answer:
          "Usually not. The CDC says cleaning removes most germs, dirt and impurities and that disinfecting is likely not needed unless someone in the home is sick. Clean thoroughly first.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
      {
        label: "U.S. CDC: When and how to clean and disinfect your home",
        url: "https://www.cdc.gov/hygiene/about/when-and-how-to-clean-and-disinfect-your-home.html",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "move-in-move-out-maintenance", "apartment-maintenance"],
  },
  {
    slug: "sofa-cleaning-dubai-methods-fabrics",
    author: "maghaz",
    title: "Sofa Cleaning in Dubai: Methods, Fabrics and How Often",
    metaTitle: "Sofa Cleaning in Dubai: Methods and Fabrics",
    description:
      "How sofas are cleaned in Dubai: the main methods, which suit which fabrics, why drying matters, how often to clean and what to ask a cleaning company.",
    keyword: "sofa cleaning dubai",
    published: "2026-11-26",
    updated: "2026-11-26",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/sofa-extraction-cleaning-grey-dubai.jpg",
      alt: "Extraction cleaning head being used on a grey fabric sofa",
      width: 1920,
      height: 1278,
    },
    quickAnswer:
      "Vacuum a sofa regularly, treat spills straight away, and have it deep cleaned when it looks or smells dirty, with a method chosen for the fabric, such as hot-water extraction, steam or low-moisture cleaning. Check the care label first and make sure the sofa will dry fully. The U.S. EPA says dust mites live in upholstered furniture.",
    keyTakeaways: [
      "The U.S. EPA says dust mites are found in mattresses, pillows, carpets, upholstered furniture and bedcovers, and recommends a HEPA-filter vacuum on fabric-covered furniture.",
      "Check the care label before any cleaning. Fabrics and finishes differ, and the wrong method can leave rings, shrink or fade the fabric.",
      "Drying matters. The EPA advises drying wet items within 24 to 48 hours to prevent mould growth.",
      "Before you agree to extraction or steam cleaning, ask the cleaner how they will dry the sofa.",
    ],
    sections: [
      {
        heading: "How often should you clean a sofa?",
        blocks: [
          {
            type: "p",
            text: "There is no official interval. Vacuum a sofa regularly, because dust and skin flakes build up in the fabric. The U.S. EPA says dust mites feed on human skin flakes and live in mattresses, pillows, carpets, upholstered furniture and bedcovers, and it recommends a vacuum with a HEPA filter on carpet and fabric-covered furniture to reduce dust build-up.",
          },
          {
            type: "p",
            text: "Many households have a sofa deep cleaned about once a year, and more often with children, pets, allergies or heavy use. Do it sooner if the sofa smells, looks dull, or has stains that don't come out. Treat that as a rule of thumb, not a standard.",
          },
        ],
      },
      {
        heading: "What are the main sofa cleaning methods?",
        blocks: [
          {
            type: "ul",
            items: [
              "Vacuuming: removes loose dust, crumbs and hair. Use a brush attachment, and a HEPA-filter vacuum if allergies are a concern.",
              "Spot cleaning: for fresh spills and small stains. Blot the spill rather than rubbing it, and use a product suited to the fabric.",
              "Hot-water extraction: sprays a cleaning solution into the fabric and pulls it out with strong suction. It is thorough, but leaves the fabric damp, so drying time matters.",
              "Steam cleaning: uses heat and a little moisture to loosen dirt. It suits some fabrics and not others.",
              "Low-moisture or dry cleaning: uses little water, so the sofa dries quickly. It is suited to delicate fabrics and sofas that can't take much water.",
              "Leather care: leather is wiped with a suitable cleaner and conditioned. It should not be soaked.",
            ],
          },
        ],
      },
      {
        heading: "How do you choose a method for your fabric?",
        blocks: [
          {
            type: "p",
            text: "Look for the care label, often under a seat cushion or on the frame. Some manufacturers use letter codes, such as W, S, WS and X. Retailers and cleaning companies commonly explain W as water-based cleaners, S as solvent-based cleaners only, WS as either, and X as vacuuming only. We did not find a single official standard for these codes, so treat them as a guide and follow the manufacturer's instructions for your sofa.",
          },
          {
            type: "ul",
            items: [
              "Cotton, linen and blends: often tolerate water-based cleaning, but can shrink or mark if over-wetted.",
              "Microfibre and synthetic fabrics: usually durable, but check the label before using water.",
              "Velvet and delicate fabrics: can be marked or crushed by water and rubbing, so use low-moisture methods and a professional's advice.",
              "Leather and faux leather: don't soak them or use harsh solvents.",
              "Cushions with removable covers: check whether the covers are washable before washing them.",
            ],
          },
          {
            type: "p",
            text: "If there is no label, ask the cleaner to test a hidden area first. Don't mix cleaning products. The U.S. CDC says never to mix bleach with ammonia or any other cleaner.",
          },
        ],
      },
      {
        heading: "Why does drying matter?",
        blocks: [
          {
            type: "p",
            text: "A sofa that stays damp can smell sour and grow mould. The U.S. EPA advises drying water-damaged areas and items within 24 to 48 hours to prevent mould growth, and the same principle applies to an upholstered sofa cleaned with water. Good airflow, an open window or the AC, and low humidity all help.",
          },
          {
            type: "p",
            text: "Ask the cleaner how long the sofa will take to dry, how they remove excess water, and what you should do afterwards. Avoid sitting on a damp sofa or putting covers back on until it is dry. In Dubai's humid summer months, drying takes longer, so plan for it.",
          },
        ],
      },
      {
        heading: "What should you ask a sofa cleaning company?",
        blocks: [
          {
            type: "ul",
            items: [
              "Which method will you use for my fabric, and why?",
              "Will you test a hidden area first?",
              "How long will it take to dry, and how do you remove excess water?",
              "Which products do you use, and are they suitable for children, pets and allergies?",
              "What happens if a stain doesn't come out, or the fabric is damaged?",
              "Is the price per seat, per sofa or per room, and what does it include?",
              "What is your trade licence number? In mainland Dubai the authority is the Department of Economy and Tourism.",
            ],
          },
          {
            type: "p",
            text: "Our [[sofa and carpet cleaning service|/services/sofa-carpet-cleaning]] checks the fabric and care label first and explains the method before starting. For the rest of the home, see [[what deep cleaning includes|/blog/deep-cleaning-dubai-what-included]]. To book, [[contact us|/contact]].",
          },
          {
            type: "p",
            text: "For a single sofa or a full set, see our [[sofa cleaning service|/services/sofa-carpet-cleaning/sofa-cleaning]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I clean my sofa myself?",
        answer:
          "You can vacuum it and treat small, fresh spills by blotting. For a full clean, check the care label, test a hidden area and don't over-wet the fabric. A professional extraction cleans deeper, but it needs the right method for the fabric.",
      },
      {
        question: "How long does a sofa take to dry after cleaning?",
        answer:
          "It depends on the method, the fabric and the humidity. Extraction leaves more moisture than low-moisture cleaning. Ask the cleaner for an estimate, and keep the room ventilated. A sofa that is still damp after a day or two needs more airflow.",
      },
      {
        question: "Does steam cleaning kill dust mites?",
        answer:
          "Don't rely on any one method to remove dust mites completely. The U.S. EPA recommends regular vacuuming with a HEPA-filter vacuum on fabric-covered furniture to reduce dust build-up, and washing bedding in hot water once a week.",
      },
      {
        question: "What should I do about a stain on my sofa?",
        answer:
          "Act quickly. Blot, don't rub, using a clean cloth, and use a product suited to the fabric. Test it on a hidden area first. If the stain doesn't lift, stop and ask a cleaner, because repeated scrubbing can spread it or damage the fabric.",
      },
      {
        question: "Can leather sofas be steam cleaned?",
        answer:
          "Don't soak leather or clean it with harsh solvents. Wipe it with a suitable cleaner and condition it, following the manufacturer's care instructions.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: Asthma triggers, gain control",
        url: "https://www.epa.gov/asthma/asthma-triggers-gain-control",
      },
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
      {
        label: "Dubai Department of Economy and Tourism: Business licensing",
        url: "https://www.dubaidet.gov.ae/en/licences-and-permits/business-licensing",
      },
    ],
    relatedServiceSlugs: ["sofa-carpet-cleaning", "deep-cleaning", "curtains-blinds"],
  },
  {
    slug: "kitchen-deep-cleaning-dubai",
    author: "maghaz",
    title: "Kitchen Deep Cleaning: Extractors, Ovens and Cabinets",
    metaTitle: "Kitchen Deep Cleaning: Extractor, Oven, Cabinets",
    description:
      "How to deep clean a kitchen in Dubai: extractor, hob, oven, fridge, cabinets, sink and floor in the right order, and why grease is a fire risk.",
    keyword: "kitchen deep cleaning dubai",
    published: "2026-11-27",
    updated: "2026-11-27",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/kitchen-cabinet-deep-cleaning-stepladder-dubai.jpg",
      alt: "Cleaner on a stepladder wiping a kitchen cabinet door with a cloth",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Deep clean a kitchen from the top down: extractor and filters first, then the hob, oven, microwave and fridge, then cabinets, sink and taps, and the floor last. Remove grease thoroughly. In the United States, cooking oil, fat and grease were the first item ignited in half of home cooking fires that began with cooking materials. Never mix cleaning products.",
    keyTakeaways: [
      "The National Fire Protection Association (NFPA) says cooking is the leading cause of reported home fires in the United States, and unattended cooking is the leading factor.",
      "In NFPA's 2017–2021 data, cooking oil, fat, grease and related substances were first ignited in 51 percent of home cooking fires that began with cooking materials.",
      "The EPA advises cleaning dishes, crumbs and spills right away, and sealing cracks or openings around or inside cabinets, to discourage cockroaches.",
      "The CDC says never to mix bleach with ammonia or any other cleaner.",
    ],
    sections: [
      {
        heading: "In what order should you deep clean a kitchen?",
        blocks: [
          {
            type: "p",
            text: "Work from the top down, so that grease and drips fall onto surfaces you haven't cleaned yet. Switch off and unplug appliances before cleaning them, and let hot surfaces cool.",
          },
          {
            type: "ol",
            items: [
              "Extractor hood and filters.",
              "Splashback, wall tiles and the top of the cabinets.",
              "Hob and surrounds.",
              "Oven, grill and microwave.",
              "Fridge and freezer.",
              "Cabinets, drawers and handles, inside and out.",
              "Sink, taps and drain.",
              "Small appliances and worktops.",
              "Floor, including under and behind appliances you can safely move.",
            ],
          },
        ],
      },
      {
        heading: "Why does grease build-up matter?",
        blocks: [
          {
            type: "p",
            text: "Grease is sticky, attracts dust and is flammable. The NFPA's research on home cooking fires in the United States found that cooking was the leading cause of reported home fires and home fire injuries in 2017–2021, and that unattended cooking was the leading factor. Cooking oil, fat, grease and related substances were the first item ignited in half (51 percent) of the home cooking fires that began with cooking materials. Those figures are from the United States, but they show why grease is fuel and why keeping the hob, hood and filters clean is worth the effort.",
          },
          {
            type: "p",
            text: "Cleaning doesn't replace safe cooking. The same research points to not leaving cooking unattended.",
          },
        ],
      },
      {
        heading: "How do you clean the extractor, hob and oven?",
        blocks: [
          { type: "h3", text: "Extractor hood and filters" },
          {
            type: "p",
            text: "Check the manual first. You can remove many metal grease filters and wash them in hot water with a degreaser, but you usually can't wash carbon filters, which need replacing. Wipe the hood inside and out, including the fan blades if you can reach them. A noisy or weak extractor may need servicing.",
          },
          { type: "h3", text: "Hob" },
          {
            type: "p",
            text: "Remove the pan supports, burners or rings if the hob allows it, and soak and scrub them. Clean the surface and the gaps around the controls with a soft brush, taking care not to push water into the controls.",
          },
          { type: "h3", text: "Oven and microwave" },
          {
            type: "p",
            text: "Remove the racks and soak them. Use an oven cleaner or a degreaser as the manufacturer instructs, ventilate the kitchen and wear gloves. Self-cleaning ovens have their own instructions. Wipe the microwave inside and out, including the door seal.",
          },
        ],
      },
      {
        heading: "How do you clean the fridge, cabinets and sink?",
        blocks: [
          {
            type: "ul",
            items: [
              "Fridge: empty it, check dates, wash the shelves and drawers, wipe the seals, and clean the drip tray and the area behind and underneath if accessible. Defrost the freezer if needed.",
              "Cabinets: empty them, wipe the insides, and degrease the doors and handles, where grease and fingerprints collect. Check hinges and look for signs of pests.",
              "Sink and taps: descale and polish. Our guide on [[hard water and limescale|/blog/hard-water-dubai-taps-heaters]] explains what causes the white crust.",
              "Drain: clear food debris and clean the strainer. A slow drain may need a plumber.",
              "Bins and bin area: wash and dry them, and wipe the surrounding floor.",
            ],
          },
        ],
      },
      {
        heading: "How do you keep a kitchen clean and pest-free?",
        blocks: [
          {
            type: "ul",
            items: [
              "Clean dishes, crumbs and spills right away. The U.S. EPA gives this advice for discouraging cockroaches.",
              "Seal cracks or openings around or inside cabinets, as the EPA advises.",
              "Store food in sealed containers, and empty the bin daily.",
              "Wipe the hob and worktops after cooking, so grease doesn't build up.",
              "Wash extractor filters regularly, as the manufacturer advises.",
            ],
          },
          {
            type: "p",
            text: "Use cleaning products safely. The U.S. CDC says never to mix bleach with ammonia or any other cleaner, and to open windows and doors to allow fresh air in when using products indoors.",
          },
        ],
      },
      {
        heading: "When should you call a professional?",
        blocks: [
          {
            type: "p",
            text: "Call a team for a heavily greased extractor, a baked-on oven, a whole-kitchen deep clean before moving in or out, or when you want it done in one visit. If an appliance isn't working properly, such as a noisy extractor or a fridge that isn't cooling, it needs repair rather than cleaning. Our [[deep cleaning service|/services/deep-cleaning]] covers kitchens, and our [[appliance repair service|/services/appliance-repair]] fixes the appliances. See also [[what deep cleaning includes|/blog/deep-cleaning-dubai-what-included]]. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How often should a kitchen be deep cleaned?",
        answer:
          "There is no official interval. Many households do a full deep clean once or twice a year, with the extractor filters and oven cleaned more often if you cook heavily. Wipe the hob and worktops after every use.",
      },
      {
        question: "Can I put extractor filters in the dishwasher?",
        answer:
          "Some metal grease filters are dishwasher safe, but not all, and carbon filters aren't washable. Check the manual for your extractor before you wash them.",
      },
      {
        question: "Is oven cleaner safe to use?",
        answer:
          "Oven cleaners are strong chemicals. Follow the label, wear gloves, ventilate the kitchen and keep children and pets away. Never mix them with other cleaning products.",
      },
      {
        question: "Why is my kitchen always greasy?",
        answer:
          "Cooking vapour carries oil that settles on surfaces and builds up. A weak extractor or dirty filters make it worse. Clean the filters, use the extractor while cooking, and wipe surfaces regularly.",
      },
      {
        question: "Does a clean kitchen help prevent cockroaches?",
        answer:
          "Yes, it helps. The U.S. EPA advises cleaning dishes, crumbs and spills right away, and sealing cracks or openings around or inside cabinets. Cleaning removes the food and water they rely on.",
      },
    ],
    sources: [
      {
        label: "NFPA: Home cooking fires (Hall and McGree, September 2023)",
        url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/home-cooking-fires",
      },
      {
        label: "U.S. EPA: Asthma triggers, gain control",
        url: "https://www.epa.gov/asthma/asthma-triggers-gain-control",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "appliance-repair", "plumbing"],
  },
  {
    slug: "ac-vents-vs-ac-ducts-cleaning-dubai",
    author: "maghaz",
    title: "AC Vents vs AC Ducts: What to Clean and When",
    metaTitle: "AC Vents vs AC Ducts: What to Clean and When",
    description:
      "The difference between cleaning AC vents and AC ducts, what you can safely wipe yourself, what needs a technician and the signs to act on in Dubai homes.",
    keyword: "ac vent cleaning",
    published: "2026-11-28",
    updated: "2026-11-28",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/diffuser-grille-cleaning-brush-dubai.jpg",
      alt: "Cleaning a dusty ceiling AC vent with a brush",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "AC vents are the grilles and diffusers you see in the ceiling, wall or floor. AC ducts are the hidden pipes behind them. You can wipe or vacuum vents yourself when they look dusty, and check the filter monthly. According to the U.S. EPA, clean the ducts only when there is visible mould, vermin or heavy dust and debris.",
    keyTakeaways: [
      "Vents, grilles and diffusers are easy to clean yourself. Ducts need a technician, and you should clean them only when there is a reason.",
      "The U.S. EPA does not recommend routine duct cleaning. It recommends cleaning when there is substantial visible mould, vermin or ducts clogged with dust and debris.",
      "ENERGY STAR advises checking the air filter once a month, and the U.S. Department of Energy says routinely cleaning or replacing filters can lower energy use by 5 to 15 percent.",
      "Black or musty vents can mean moisture. The EPA says the key to mould control is moisture control.",
    ],
    sections: [
      {
        heading: "What is the difference between AC vents and AC ducts?",
        blocks: [
          {
            type: "ul",
            items: [
              "Vents, grilles and diffusers: the visible openings that supply cool air into a room or draw air back to the unit. They collect dust and sometimes marks.",
              "Ducts: the hidden channels above the ceiling or in the walls that carry the air between the AC unit and the vents. They are in ducted and central systems.",
              "Filters and coils: in the AC unit itself, where the air gets cleaned and cooled.",
            ],
          },
          {
            type: "p",
            text: "Split AC units don't have ducts. They blow air straight from the indoor unit, so for them the filter, the front grille and the coil are what matter. Cleaning vents is a quick household job. Cleaning ducts is specialist work.",
          },
        ],
      },
      {
        heading: "How do you clean AC vents and grilles yourself?",
        blocks: [
          {
            type: "ol",
            items: [
              "Switch the AC off before you start.",
              "Vacuum the grille with a brush attachment to remove loose dust. Use a stable ladder for ceiling vents.",
              "Wipe the grille with a damp cloth and mild detergent. Dry it completely.",
              "If the grille or diffuser is removable, take it off, wash it, rinse it and dry it before refitting it.",
              "Wipe the visible edge of the opening, without pushing a cloth into the duct.",
              "Check and clean the filter at the same time, as ENERGY STAR advises, once a month.",
            ],
          },
          {
            type: "p",
            text: "Don't use harsh chemicals or mix cleaning products. The U.S. CDC says never to mix bleach with ammonia or any other cleaner.",
          },
        ],
      },
      {
        heading: "When do AC ducts need cleaning?",
        blocks: [
          {
            type: "p",
            text: "The U.S. EPA does not recommend routine duct cleaning, only cleaning as needed. It lists three reasons to consider it: substantial visible mould growth inside hard-surface ducts, ducts infested with vermin such as rodents or insects, and ducts clogged with excessive dust and debris. The EPA also says nobody has shown that duct cleaning actually prevents health problems.",
          },
          {
            type: "p",
            text: "Our guide on [[how often AC ducts should be cleaned|/blog/how-often-clean-ac-ducts-dubai]] explains what a duct clean involves and what to ask a company.",
          },
        ],
      },
      {
        heading: "What do dark or dirty vents mean?",
        blocks: [
          {
            type: "ul",
            items: [
              "Grey dust or dark lines around a vent are often dust carried in the airflow and settling at the edge. A wipe usually removes them.",
              "Black or green spots on a vent, or a musty smell, can mean moisture and mould. The EPA says the key to mould control is moisture control, so find out why the area is damp, such as condensation or a leaking drain.",
              "Dust blowing out of the vents, weak airflow or a dirty filter point to a filter, coil or duct problem, not only a dirty grille.",
              "Water dripping from a vent or the indoor unit needs attention. See [[water leaking from a split AC|/blog/split-ac-leaking-water-indoor-unit]].",
            ],
          },
        ],
      },
      {
        heading: "How does vent and filter cleaning help your AC?",
        blocks: [
          {
            type: "p",
            text: "A clogged filter restricts airflow, which reduces cooling and efficiency. The U.S. Department of Energy says routinely cleaning or replacing filters can lower an air conditioner's energy use by 5 to 15 percent. Clean grilles and filters don't replace a service, but they keep air moving and make problems easier to spot. For a full check before the hot months, see our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]].",
          },
          {
            type: "p",
            text: "Our [[AC cleaning service|/services/ac-cleaning]] covers filters, grilles, coils and drains, and our [[AC duct cleaning service|/services/ac-duct-cleaning]] starts with an inspection and cleans only what needs it. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is cleaning AC vents the same as cleaning AC ducts?",
        answer:
          "No. Vents are the visible grilles and diffusers, which you can wipe yourself. Ducts are the hidden channels behind them, which need a technician; according to the EPA, clean them only when there is a reason.",
      },
      {
        question: "Can I wash AC vent covers with water?",
        answer:
          "You can usually wash, rinse and dry removable metal or plastic grilles completely before refitting them. Check the manufacturer's instructions, and switch the AC off first.",
      },
      {
        question: "Why are the edges of my AC vents black?",
        answer:
          "Often it is dust carried by the airflow that settles at the edge, which wipes off. Black spots with a damp or musty smell may be mould, which points to moisture that needs fixing.",
      },
      {
        question: "How often should I clean my AC vents?",
        answer:
          "Wipe them when they look dusty, and check them when you check the filter each month. ENERGY STAR advises checking the air filter once a month.",
      },
      {
        question: "Do my split AC units have ducts to clean?",
        answer:
          "No. A split AC blows air directly from the indoor unit. The filter, the front grille and the coil are what to clean, and a technician handles the coil and the drain.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: Should you have the air ducts in your home cleaned?",
        url: "https://www.epa.gov/indoor-air-quality-iaq/should-you-have-air-ducts-your-home-cleaned",
      },
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
    ],
    relatedServiceSlugs: ["ac-duct-cleaning", "ac-cleaning", "ac-maintenance-repair"],
  },
  {
    slug: "change-locks-moving-into-new-home-dubai",
    author: "maghaz",
    title: "Should You Change the Locks When You Move Into a New Home in Dubai?",
    metaTitle: "Change Locks When Moving In? Dubai Guide",
    description:
      "When to change or re-key your locks after moving into a Dubai home, what the tenancy law says about getting permission, and what to check first.",
    keyword: "lock change dubai",
    published: "2026-11-30",
    updated: "2026-11-30",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/new-apartment-door-key-lock-dubai.jpg",
      alt: "Key in the door lock of a new apartment",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Yes, it is a sensible precaution. You cannot know how many keys exist for the previous occupant's lock. You can change the whole lock or just the cylinder. If you rent, get your landlord's permission first: Dubai's tenancy law says a tenant may not make changes to the property unless the landlord allows it.",
    keyTakeaways: [
      "You cannot know who still holds a key to a lock you did not fit, so changing it when you move in means only the keys you hold will work.",
      "There are three options: re-key the lock, replace the cylinder, or replace the whole lock and handle. The right one depends on the lock and the door.",
      "Tenants should ask the landlord first. Dubai Law No. 26 of 2007 says the tenant may not make changes unless the landlord permits them, and must hand the property back in the condition received, apart from ordinary wear and tear.",
      "Keep the old lock or cylinder and the receipt, so you can show what you changed and refit the original if the landlord asks.",
    ],
    sections: [
      {
        heading: "Why change the locks when you move into a new home?",
        blocks: [
          {
            type: "p",
            text: "A lock tells you nothing about who has a key to it. Previous tenants, the owner, a former agent, a cleaner or a contractor may each have had a copy cut, and nobody will necessarily have collected them. Changing the lock when you move in means the only working keys are the ones you hold.",
          },
          {
            type: "p",
            text: "It is also a good moment to check the lock is in good condition. A lock that sticks, a loose handle or a latch that doesn't line up with the door frame are easier to sort out before you have unpacked.",
          },
          {
            type: "image",
            src: "/images/services/dubai/lock-cylinder-replacement-handyman-dubai.jpg",
            alt: "Changing the cylinder of a door lock",
            width: 1920,
            height: 1280,
          },
        ],
      },
      {
        heading: "Do you need to change the whole lock, or just the cylinder?",
        blocks: [
          {
            type: "ul",
            items: [
              "Re-keying: the lock body stays and the locksmith changes the internal pins so the old keys no longer work. It suits a lock in good condition. Not every lock can be re-keyed.",
              "Replacing the cylinder: the part the key goes into is swapped for a new one with new keys. The existing lock body and handle stay on the door, so it is often the neater option when the rest of the lock is fine.",
              "Replacing the whole lock: the right choice if the lock is worn, damaged, loose or of poor quality, or if you want a different type of lock, such as one with a deadbolt.",
            ],
          },
          {
            type: "p",
            text: "A locksmith can tell you which of these suits your door once they see it. Send a photo of the lock and the door edge, and the cylinder if it is visible. Our [[locksmith service|/services/locksmith]] checks whether the problem is the lock or the door before quoting, and our page on [[lock changes after moving in|/services/locksmith/lock-change-after-moving-in]] explains what is involved.",
          },
        ],
      },
      {
        heading: "Can a tenant change the locks in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Ask your landlord first. Dubai Law No. 26 of 2007, which regulates the relationship between landlords and tenants, says in Article 19 that the tenant may not make changes or carry out restoration or maintenance works on the property unless the landlord permits it. Whether swapping a lock counts as a change is something your tenancy contract and landlord can settle, which is why the simplest step is to ask and keep the answer in writing.",
          },
          {
            type: "p",
            text: "Article 16 says that, unless otherwise agreed, the landlord is responsible for maintenance and for repairing any defect that affects the tenant's intended use of the property. A lock that doesn't work properly is a reasonable thing to raise with them. Article 21 says the tenant must return the property in the condition in which it was received, except for ordinary wear and tear, so keeping the original lock or cylinder makes it easy to put things back if the landlord asks.",
          },
          {
            type: "p",
            text: "Your tenancy contract may also say who pays for lock changes, so read it before you book anyone. If you are unsure, ask your landlord or property manager. This guide is general information, not legal advice.",
          },
        ],
      },
      {
        heading: "What should you check before the locksmith arrives?",
        blocks: [
          {
            type: "ol",
            items: [
              "If the property is rented, get the landlord's or owner's permission in writing.",
              "Ask whether the building management keeps spare or master keys for your door, and whether it has rules about which locks you can fit.",
              "Count the keys you were given and note which doors they open, including the main door, balcony, storeroom, gate and mailbox.",
              "Check the door itself. If it has dropped, swollen or doesn't close squarely, a new lock will still struggle, so have the door looked at too.",
              "Photograph the existing lock before anything is removed.",
            ],
          },
          {
            type: "p",
            text: "If the door needs adjusting or rehanging, our [[carpentry team|/services/carpentry]] can handle that along with the lock.",
          },
        ],
      },
      {
        heading: "What should you do after the lock is changed?",
        blocks: [
          {
            type: "ul",
            items: [
              "Test the new lock from inside and outside several times with the door open and closed.",
              "Check that every key works smoothly, and get spares cut now rather than when you are locked out.",
              "Keep the old lock or cylinder and the receipt somewhere safe.",
              "Tell your landlord or property manager what you changed, and give them a key if your contract says they should hold one.",
              "Lock the door whenever you leave, even for a short time.",
            ],
          },
          {
            type: "p",
            text: "Lock changes fit naturally into a move. If you are moving in and want the property ready, see our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] and our guide to [[move-in and move-out cleaning|/blog/move-in-move-out-cleaning-dubai]]. To ask about a lock change, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should I change the locks when I move into a rented apartment in Dubai?",
        answer:
          "It is a sensible precaution, because you cannot know how many keys exist for the old lock. Ask your landlord first, since Dubai's tenancy law says a tenant may not make changes to the property unless the landlord permits it.",
      },
      {
        question: "Is re-keying cheaper than replacing the lock?",
        answer:
          "It depends on the lock. Re-keying keeps the existing lock body, and replacing the cylinder keeps the lock and handle, while replacing the whole lock suits worn or damaged hardware. A locksmith can advise once they see the lock.",
      },
      {
        question: "Who pays for changing the locks, the tenant or the landlord?",
        answer:
          "Check your tenancy contract. Under Article 16 of Dubai Law No. 26 of 2007 the landlord is responsible for maintenance and repairing defects unless the parties agree otherwise, but a lock change you choose to make is best agreed with the landlord beforehand.",
      },
      {
        question: "Do I have to give the landlord a key to the new lock?",
        answer:
          "That is a matter for your tenancy contract and landlord. Tell them what you changed, and ask whether the contract expects them to hold a key.",
      },
      {
        question: "What should I do with the old lock?",
        answer:
          "Keep the old lock or cylinder and the receipt. The law says you must hand the property back in the condition you received it, apart from ordinary wear and tear, so having the original makes it easy to refit if the landlord asks.",
      },
    ],
    sources: [
      {
        label: "Dubai Legislation Portal: Law No. 26 of 2007 Regulating the Relationship between Landlords and Tenants in the Emirate of Dubai (Articles 16, 19 and 21)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["locksmith", "carpentry", "move-in-move-out-maintenance"],
  },
  {
    slug: "ac-gas-filling-station-near-me-dubai",
    author: "maghaz",
    title: "AC Gas Filling Station Near Me? How AC Gas Refilling Works in Dubai",
    metaTitle: "AC Gas Filling Station Near Me: How It Works",
    description:
      "Searching for an AC gas filling station near me? You don't need one. A technician refills AC gas at your home. How it works and when it is needed in Dubai.",
    keyword: "ac gas filling station near me",
    published: "2026-12-01",
    updated: "2026-12-01",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/ac-gas-refill-pressure-gauges-dubai.jpg",
      alt: "Technician connecting pressure gauges to an AC unit for gas refilling",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Searching for an AC gas filling station near me? There isn't one to drive to. AC gas, or refrigerant, is topped up at your property by a technician who connects gauges to the unit. A sealed AC does not use refrigerant up, so a low charge usually means a leak to fix first.",
    keyTakeaways: [
      "You don't take your AC anywhere for gas. A technician comes to the property, checks the system and charges it on site.",
      "The U.S. Department of Energy says low or leaking refrigerant is a common AC problem and advises calling a trained technician to repair the leak and recharge the system.",
      "Weak cooling is not always a gas problem. A clogged filter or a blocked drain can cause similar symptoms, so a proper diagnosis comes first.",
      "Ask whether the leak will be checked, which refrigerant your unit uses and what the written quote covers before work begins.",
    ],
    sections: [
      {
        heading: "Is there an AC gas filling station near me?",
        blocks: [
          {
            type: "p",
            text: "No. People search for an AC gas filling station because they are used to filling a car at a fuel station, but an air conditioner does not work that way. The refrigerant stays sealed inside the AC's copper pipes, compressor and coils. To add gas, a technician brings the equipment to your home or office, connects gauges to the outdoor unit and checks the system before and after charging.",
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] includes gas pressure checks and refrigerant gas charging for split and central AC units across Dubai, and our page on [[AC gas refilling|/services/ac-maintenance-repair/ac-gas-refilling]] explains what the visit involves.",
          },
        ],
      },
      {
        heading: "Does an AC use up its gas?",
        blocks: [
          {
            type: "p",
            text: "No. Refrigerant is not a fuel that is burned off. It circulates in a closed loop, absorbing heat indoors and releasing it outdoors. If the level has dropped, the likely reason is a leak somewhere in that loop, at a joint, a flare connection or the coil. The U.S. Department of Energy lists low or leaking refrigerant among common air conditioner problems and says to call a trained technician to repair the leak and recharge the system.",
          },
          {
            type: "p",
            text: "That is why topping up gas without finding the leak is a short-term fix at best. If the leak is not repaired, the unit loses cooling again and the gas escapes.",
          },
        ],
      },
      {
        heading: "What are the signs your AC needs gas?",
        blocks: [
          {
            type: "ul",
            items: [
              "The AC runs but the air from the vents is not as cold as it used to be.",
              "The room takes much longer to cool down, or never reaches the set temperature.",
              "Ice forms on the indoor coil or on the thicker copper pipe.",
              "The outdoor unit runs constantly but cooling stays weak.",
            ],
          },
          {
            type: "p",
            text: "These signs can point to low refrigerant, but they can also come from other faults. The Department of Energy notes that a clogged filter restricts airflow and reduces the unit's ability to cool, and that a clogged drain is a separate problem. Check the filter first. Our guide on [[why an AC is not cooling|/blog/why-is-my-ac-not-cooling]] covers the other common causes, and if only the indoor fan is running, read about a [[split AC not cooling while the fan is running|/blog/split-ac-not-cooling-fan-running]].",
          },
        ],
      },
      {
        heading: "How does AC gas refilling work?",
        blocks: [
          {
            type: "ol",
            items: [
              "The technician checks the unit, the filter, the airflow and the temperature difference across the indoor coil.",
              "Gauges are connected to read the system pressures, and the pipes and joints are checked for signs of a leak.",
              "If a leak is found, it is repaired before any gas goes in.",
              "The system is charged with the refrigerant type stated on the unit's rating label, and the amount is checked against the readings.",
              "The AC is run to confirm the air is cold, the pressures are steady and the outdoor unit is working normally.",
            ],
          },
          {
            type: "p",
            text: "Different units use different refrigerants, and they should not be mixed, so the type on the label matters. Send us a photo of the label with your request so we know what the unit takes.",
          },
        ],
      },
      {
        heading: "What should you ask before booking AC gas refilling?",
        blocks: [
          {
            type: "ul",
            items: [
              "Will the system be checked for leaks, and what happens if one is found?",
              "Which refrigerant does my unit use, and is it the one that will be added?",
              "What does the written quote include, and is it confirmed before work starts?",
              "Will the filter and the outdoor unit be checked at the same visit?",
            ],
          },
          {
            type: "p",
            text: "Keeping the filter clean also protects cooling. ENERGY STAR advises checking the air filter once a month. For the full routine before the hot months, see our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]]. To ask about a gas refill, send a photo of the unit and its label and [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Where can I get AC gas filled in Dubai?",
        answer:
          "AC gas is filled at your property by a technician, not at a station. They connect gauges to the outdoor unit, check for leaks and charge the system on site.",
      },
      {
        question: "Why does my AC need gas again after a refill?",
        answer:
          "Because refrigerant is not used up, a unit that needs gas again usually has a leak. The leak has to be found and repaired, or the new gas escapes as well.",
      },
      {
        question: "Can I refill the AC gas myself?",
        answer:
          "It is not a job to do yourself. The U.S. Department of Energy advises calling a trained technician to repair a refrigerant leak and recharge the system, and the correct type and amount depend on the unit.",
      },
      {
        question: "How do I know if my AC problem is gas or something else?",
        answer:
          "Check the filter first, because a clogged filter restricts airflow and weakens cooling. Weak cooling, ice on the pipes or an outdoor unit that runs without cooling can point to low refrigerant, but only gauges and a leak check can confirm it.",
      },
      {
        question: "What should I send when I ask for an AC gas refill?",
        answer:
          "A photo of the indoor unit, a photo of the outdoor unit's rating label with the refrigerant type, and a short description of the problem. This lets us bring the right equipment.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "ac-cleaning"],
  },
  {
    slug: "ac-outdoor-unit-repair-dubai",
    author: "maghaz",
    title: "AC Outdoor Unit Repair in Dubai: Common Faults and What to Check",
    metaTitle: "AC Outdoor Unit Repair in Dubai: Faults & Checks",
    description:
      "AC outdoor unit repair in Dubai: signs of a fault, what you can safely check, what a technician fixes and when cleaning is enough. Know before you call.",
    keyword: "ac outdoor unit repair",
    published: "2026-12-02",
    updated: "2026-12-02",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/outdoor-ac-unit-lifting-installation-dubai.jpg",
      alt: "Technicians handling an AC outdoor unit on site in Dubai",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "AC outdoor unit repair matters because the outdoor unit holds the compressor, condenser coil and fan, so when it fails the indoor unit may blow air but not cool. Check for a tripped breaker, a blocked unit and a dirty filter. Compressor, capacitor, fan and refrigerant faults need a technician.",
    keyTakeaways: [
      "The outdoor unit does the heavy work of removing heat, so many cooling failures start there.",
      "You can safely check the breaker, clear debris around the unit and clean the indoor filter. Leave the electrical parts and the refrigerant to a technician.",
      "ENERGY STAR says keeping indoor and outdoor units clear of dust and debris is vital for the best performance.",
      "The Department of Energy warns that compressor and fan controls wear out when a system switches on and off too often.",
    ],
    sections: [
      {
        heading: "What does the AC outdoor unit do?",
        blocks: [
          {
            type: "p",
            text: "In a split or central AC, the outdoor unit contains the compressor, the condenser coil and a fan. The compressor moves refrigerant around the system. The condenser coil releases the heat collected indoors, and the fan blows air across it. If any of these parts fails, the indoor unit can keep blowing air while the air itself stays warm. That is the situation covered in our guide on a [[split AC not cooling while the fan is running|/blog/split-ac-not-cooling-fan-running]].",
          },
        ],
      },
      {
        heading: "What are the signs of an AC outdoor unit fault?",
        blocks: [
          {
            type: "ul",
            items: [
              "The outdoor unit does not start, or starts and stops again within seconds.",
              "The outdoor fan is not spinning while the AC is on.",
              "The unit makes a loud, grinding or rattling noise.",
              "The breaker trips when the AC starts.",
              "The indoor unit blows air but it is not cold.",
              "Ice forms on the pipes or the outdoor coil.",
              "Water or oil stains show around the pipe connections.",
            ],
          },
        ],
      },
      {
        heading: "What can you check before calling for AC outdoor unit repair?",
        blocks: [
          {
            type: "ol",
            items: [
              "Check the breaker or isolator for the AC. If it has tripped, switch it back on once. If it trips again, leave it off and call a technician.",
              "Look at the outdoor unit from a safe distance. Clear leaves, plastic and other debris from around it, keeping the airflow free on all sides.",
              "Check the indoor filter. The Department of Energy says a clogged filter restricts airflow and reduces the unit's ability to cool.",
              "Set the thermostat to cool and confirm it is reading the right temperature.",
              "Note what you hear and see, and take a photo of the unit and its rating label.",
            ],
          },
          {
            type: "p",
            text: "Don't open the outdoor unit's cover, and don't keep resetting a breaker that trips. The electrical parts inside can be dangerous, and a breaker that keeps tripping is a warning that should be investigated.",
          },
        ],
      },
      {
        heading: "Which outdoor unit faults need a technician?",
        blocks: [
          {
            type: "ul",
            items: [
              "Capacitor or start-component failure: the fan or compressor hums but does not start.",
              "Fan motor faults: the fan is slow, noisy or stopped.",
              "Compressor problems: the unit trips, overheats or runs without cooling.",
              "Refrigerant leaks: the Department of Energy says to call a trained technician to repair the leak and recharge the system. See our guide on [[AC gas filling in Dubai|/blog/ac-gas-filling-station-near-me-dubai]].",
              "Control board faults: the unit behaves erratically or ignores the thermostat.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC maintenance and repair service|/services/ac-maintenance-repair]] covers compressor, capacitor and circuit board repairs, gas pressure checks and fault diagnosis for split and central AC units. We diagnose first and quote before starting.",
          },
        ],
      },
      {
        heading: "Is cleaning the outdoor unit enough?",
        blocks: [
          {
            type: "p",
            text: "Sometimes. ENERGY STAR says keeping units clear of dust and debris is vital for the best performance, and a coil clogged with dust forces the unit to work harder. If the unit is dirty but otherwise runs normally, cleaning the condenser coil may be all it needs. Our [[outdoor AC unit cleaning|/services/ac-cleaning/outdoor-ac-unit-cleaning]] page explains what that involves. If the unit has a mechanical or electrical fault, cleaning will not cure it.",
          },
          {
            type: "p",
            text: "The Department of Energy also notes that compressor and fan controls can wear out when a system turns on and off too frequently, so if your AC cycles constantly, have it checked rather than waiting for a breakdown. For routine care before summer, use our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]]. To book a diagnosis, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why is my AC outdoor unit not turning on?",
        answer:
          "Common reasons are a tripped breaker, a failed capacitor, a faulty control board or a seized fan or compressor. Check the breaker once, and if the unit still does not start, switch the AC off and call a technician.",
      },
      {
        question: "Is it safe to clean the outdoor unit myself?",
        answer:
          "You can clear leaves and debris from around it, with the power off. Washing the coil, opening the cover or touching the electrical parts is best left to a technician.",
      },
      {
        question: "Why does my outdoor unit keep tripping the breaker?",
        answer:
          "A tripping breaker can point to an electrical fault, a failing compressor or fan motor, or a dirty coil making the unit work too hard. Leave the AC off and have it inspected.",
      },
      {
        question: "Can an outdoor unit be repaired, or does it need replacing?",
        answer:
          "Many faults, such as capacitors, fan motors, control boards and leaks, can be repaired. Replacement makes more sense when the compressor has failed on an old unit or repeated faults make repair poor value. We tell you honestly which is better.",
      },
      {
        question: "What should I send for an AC outdoor unit repair?",
        answer:
          "A photo of the outdoor unit, a photo of its rating label, a short video or description of the noise or fault, and the unit's age if you know it.",
      },
    ],
    sources: [
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
    ],
    relatedServiceSlugs: ["ac-maintenance-repair", "ac-cleaning"],
  },
  {
    slug: "air-conditioner-duct-cleaning-near-me-dubai",
    author: "maghaz",
    title: "Air Conditioner Duct Cleaning Near Me in Dubai: How to Choose a Company",
    metaTitle: "Air Conditioner Duct Cleaning Near Me: Dubai",
    description:
      "Looking for air conditioner duct cleaning near me in Dubai? What a proper duct clean includes, the questions to ask and the warning signs to watch for.",
    keyword: "air conditioner duct cleaning near me",
    published: "2026-12-03",
    updated: "2026-12-03",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/duct-cleaning-specialist-ventilation-dubai.jpg",
      alt: "Specialist cleaning an air conditioner duct system",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "When you search for air conditioner duct cleaning near me, judge the company by its method, not its distance. A proper duct clean inspects the system first, opens access points, uses HEPA or outside-exhausting vacuums, protects your home and comes with a written scope and cost, according to the U.S. EPA.",
    keyTakeaways: [
      "Distance matters less than process. Ask what the company will do, not only how soon it can arrive.",
      "The EPA says a provider should open access ports, inspect the system, use vacuums that exhaust outside or HEPA vacuums, and protect carpets and furnishings.",
      "Get a written agreement with the total cost and scope before work begins, and compare estimates.",
      "The EPA says duct cleaning has never been shown to prevent health problems, so clean ducts for a reason, such as visible mould, vermin or heavy debris.",
    ],
    sections: [
      {
        heading: "Do you need air conditioner duct cleaning at all?",
        blocks: [
          {
            type: "p",
            text: "Only ducted and central AC systems have ducts. A split AC blows air straight from the indoor unit, so for those the filter, grille and coil matter. If you do have ducts, the U.S. EPA does not recommend routine cleaning. It lists substantial visible mould, vermin infestation and ducts clogged with dust and debris as reasons to clean, and notes that duct cleaning has never been shown to actually prevent health problems.",
          },
          {
            type: "p",
            text: "Read our guides on [[how often AC ducts should be cleaned|/blog/how-often-clean-ac-ducts-dubai]] and on [[AC vents versus AC ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]] first, so you know whether you need the work.",
          },
        ],
      },
      {
        heading: "What should a proper duct cleaning include?",
        blocks: [
          {
            type: "p",
            text: "According to the EPA, a service provider who cleans your ducts should:",
          },
          {
            type: "ul",
            items: [
              "Open access ports or doors so the whole system can be cleaned and inspected.",
              "Inspect the system before cleaning.",
              "Use vacuum equipment that exhausts particles outside the home, or HEPA vacuuming equipment if the vacuum exhausts inside.",
              "Protect carpets and furnishings during the work.",
              "Use well-controlled brushing of duct surfaces together with contact vacuum cleaning to loosen dust.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC duct cleaning service|/services/ac-duct-cleaning]] covers the supply and return ducts, the grilles and diffusers, the filters and the drain tray and condensate drain, with floors and furniture protected while we work.",
          },
        ],
      },
      {
        heading: "What should you ask when choosing air conditioner duct cleaning near me?",
        blocks: [
          {
            type: "ul",
            items: [
              "Have you cleaned systems like mine, and can you give references?",
              "What will you do to protect my home, family and pets during the work?",
              "Will you inspect first, and can you show me the problem you are proposing to fix?",
              "Will you give me a written agreement with the total cost and the scope before work begins?",
              "If you charge by the hour, how many hours or days will the job take?",
            ],
          },
          {
            type: "p",
            text: "The EPA suggests getting estimates from at least three providers and checking references. That applies to any company, however close it is to you.",
          },
        ],
      },
      {
        heading: "What are the warning signs when choosing a duct cleaner?",
        blocks: [
          {
            type: "ul",
            items: [
              "Claims that duct cleaning will definitely prevent illness. The EPA says it has never been shown to prevent health problems.",
              "Pressure to apply chemical biocides or sealants inside your ducts. The EPA says you should fully understand the pros and cons before agreeing.",
              "Reports of mould you are not shown. The EPA advises asking the provider to show you any mould they say exists.",
              "No inspection and no written scope or cost before work starts.",
            ],
          },
        ],
      },
      {
        heading: "Which do you need: duct cleaning, vent cleaning or AC cleaning?",
        blocks: [
          {
            type: "ul",
            items: [
              "Duct cleaning: the hidden supply and return ducts of a ducted or central system, done when there is visible mould, vermin or heavy dust and debris.",
              "Vent and grille cleaning: the visible openings, which you can often wipe yourself. Our guide on [[AC vents versus AC ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]] explains the difference.",
              "AC cleaning: the filters, coil, blower, drain tray and outdoor unit, which every AC type needs and which keeps cooling working.",
            ],
          },
          {
            type: "p",
            text: "The Department of Energy notes that a clogged filter restricts airflow, and ENERGY STAR advises checking the air filter once a month. Start there before you pay for anything bigger. A company that recommends full duct cleaning without looking at the filter, coil and drain first is worth questioning.",
          },
        ],
      },
      {
        heading: "What does near me mean for duct cleaning in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Nearby helps with scheduling, but it says nothing about quality. Our technicians work across Dubai, so the useful questions are about method and scope. Tell us your property type, whether the AC is ducted or central, and how many vents you have, ideally with a photo of a grille, and we can say what is involved. To start, [[contact us|/contact]]. If you only need vents and filters cleaned, our [[AC cleaning service|/services/ac-cleaning]] may be enough.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How do I find air conditioner duct cleaning near me in Dubai?",
        answer:
          "Look for companies that work in your area, then judge them on method: an inspection first, access points opened, HEPA or outside-exhausting vacuums, protection for your home and a written scope and cost.",
      },
      {
        question: "Does every AC need duct cleaning?",
        answer:
          "No. Split ACs have no ducts. For ducted or central systems, the EPA does not recommend routine cleaning, only when there is visible mould, vermin or ducts clogged with dust and debris.",
      },
      {
        question: "Should I get more than one quote?",
        answer:
          "Yes. The EPA advises getting estimates from at least three providers, checking references and asking for a written agreement with the total cost and scope.",
      },
      {
        question: "Is duct cleaning the same as cleaning the vents?",
        answer:
          "No. Vents and grilles are the visible openings you can wipe yourself. Ducts are the hidden channels behind them, which need specialist equipment.",
      },
      {
        question: "Do you inspect before cleaning the ducts?",
        answer:
          "Yes. We inspect first, clean what needs cleaning and confirm the quote before work starts.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: Should you have the air ducts in your home cleaned?",
        url: "https://www.epa.gov/indoor-air-quality-iaq/should-you-have-air-ducts-your-home-cleaned",
      },
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-duct-cleaning", "ac-cleaning"],
  },
  {
    slug: "ac-cleaning-in-jvc-dubai",
    author: "maghaz",
    title: "AC Cleaning in JVC, Dubai: What to Expect for Apartments and Townhouses",
    metaTitle: "AC Cleaning in JVC, Dubai: What to Expect",
    description:
      "AC cleaning in JVC, Dubai: what is cleaned, how often to do it, what to prepare in an apartment or townhouse and what to send us to get a quote.",
    keyword: "ac cleaning in jvc",
    published: "2026-12-04",
    updated: "2026-12-21",
    readingMinutes: 8,
    image: {
      src: "/images/services/dubai/ac-cleaning-technician-washing-split-unit-dubai.jpg",
      alt: "Technician washing a split AC indoor unit during an AC cleaning visit",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "AC cleaning in JVC covers the indoor filters, coil, blower and drain tray, plus the outdoor unit and the condensate drain. Apartments and townhouses in Jumeirah Village Circle usually have split units, so several can be cleaned in one visit. ENERGY STAR advises checking filters once a month.",
    keyTakeaways: [
      "AC cleaning covers the filters, coil, blower, drain tray, outdoor condenser coil and the drain line, not only the visible grille.",
      "Jumeirah Village Circle has mid-rise apartment buildings and townhouse clusters, so jobs range from one or two split units to several in one home.",
      "ENERGY STAR says to check the air filter once a month and to keep indoor and outdoor units clear of dust and debris.",
      "Send a photo of each unit and the number of units, and we can quote for the whole home.",
      "In JVC, keep clear space around balcony condensers, and check the filters more often if a building site is nearby.",
    ],
    sections: [
      {
        heading: "What does AC cleaning in JVC include?",
        blocks: [
          {
            type: "ul",
            items: [
              "Indoor unit: filters, coil, blower and drain tray cleaned.",
              "Outdoor unit: the condenser coil cleaned of dust and debris.",
              "Drain line: the condensate line cleared so water drains away.",
              "Performance check: airflow and cooling checked after cleaning.",
              "Unit types: split, ducted and central AC units.",
              "Several units in a single visit.",
            ],
          },
          {
            type: "p",
            text: "Our [[AC cleaning service|/services/ac-cleaning]] works in Jumeirah Village Circle and across Dubai. See our page for the [[Jumeirah Village Circle area|/areas/jumeirah-village-circle]] for the services we offer there.",
          },
        ],
      },
      {
        heading: "Which AC types do JVC homes have, and how is each one cleaned?",
        blocks: [
          {
            type: "p",
            text: "Homes in Jumeirah Village Circle usually fall into one of three setups, and the visit is slightly different for each.",
          },
          { type: "h3", text: "Split units in apartments" },
          {
            type: "p",
            text: "Each room has an indoor unit on the wall and an outdoor condenser, often on the balcony or the roof. We clean the filter, coil, blower and drain tray of every indoor unit and the coil of the outdoor unit, one unit at a time.",
          },
          { type: "h3", text: "Ducted units in townhouses" },
          {
            type: "p",
            text: "One indoor unit, often hidden in a ceiling, serves several rooms through ducts and return grilles. The indoor unit and the outdoor unit are cleaned the same way as a split unit. Cleaning the ducts themselves is a separate job, covered in our guide to [[air conditioner duct cleaning|/blog/air-conditioner-duct-cleaning-near-me-dubai]].",
          },
          { type: "h3", text: "Fan coil units in buildings with central cooling" },
          {
            type: "p",
            text: "Some buildings cool the apartments with chilled water from a central plant, and each apartment has a fan coil unit. The unit inside your apartment can be cleaned like any indoor unit. The central plant and the chilled-water pipework belong to the building, so raise problems with those with building management.",
          },
          {
            type: "p",
            text: "If something is wrong beyond dirt, our page on [[AC maintenance and repair in JVC|/areas/ac-maintenance-services-jumeirah-village-circle]] explains how we diagnose the system.",
          },
        ],
      },
      {
        heading: "Why does the AC in a JVC apartment or townhouse need cleaning?",
        blocks: [
          {
            type: "p",
            text: "Cooling runs for much of the year in Dubai, so filters and coils collect dust. The U.S. Department of Energy says a clogged filter restricts airflow and reduces the unit's ability to cool, and a clogged drain is a separate problem it asks you to check. ENERGY STAR adds that keeping indoor and outdoor units clear of dust and debris is vital for the best performance.",
          },
          {
            type: "p",
            text: "In the mid-rise apartment buildings and townhouse clusters of Jumeirah Village Circle, a home often has more than one split unit, one for the living room and one for each bedroom, so it helps to have them all cleaned together.",
          },
        ],
      },
      {
        heading: "What can make an AC unit in JVC dirty faster?",
        blocks: [
          {
            type: "ul",
            items: [
              "Construction dust: if a building site is nearby, cement and sand dust settles on balcony condensers and on the indoor filters, so check the filters more often.",
              "A crowded balcony: an outdoor unit needs open space around it to throw off hot air. Storage boxes, plants or a privacy screen placed close to it, or a cover over it, can make it work harder and collect more dust.",
              "Several units in one home: with a unit in each room, a unit that is rarely used can still be dusty, so check every filter, not only the one in the living room.",
              "A rented home: if you do not know when the units were last cleaned, assume they are due.",
            ],
          },
        ],
      },
      {
        heading: "How often should you have the AC cleaned in JVC?",
        blocks: [
          {
            type: "p",
            text: "There is no single interval. ENERGY STAR advises checking the air filter once a month and cleaning or replacing it if it is dirty. A professional clean of the coils, drain and outdoor unit is usually timed before the hot months, as our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]] explains. Clean sooner if airflow is weak, the unit smells musty, or water drips from the indoor unit. Water is covered in our guide on a [[split AC leaking water|/blog/split-ac-leaking-water-indoor-unit]].",
          },
        ],
      },
      {
        heading: "What does AC cleaning fix, and what does it not?",
        blocks: [
          {
            type: "p",
            text: "Cleaning helps with weak airflow, a musty smell, a dusty indoor unit and a drain that backs up. ENERGY STAR warns that a neglected filter can increase energy costs and damage equipment, leading to early failure, so cleaning also protects the unit. It will not fix a refrigerant leak, a failed fan or a faulty compressor.",
          },
          {
            type: "ul",
            items: [
              "Weak cooling after a clean: have the gas level and the outdoor unit checked. See our guides on [[AC gas filling in Dubai|/blog/ac-gas-filling-station-near-me-dubai]] and [[AC outdoor unit repair|/blog/ac-outdoor-unit-repair-dubai]].",
              "Ducted or central system with visible mould or heavy dust: see our guide on [[air conditioner duct cleaning|/blog/air-conditioner-duct-cleaning-near-me-dubai]].",
              "Water dripping inside: the drain line or tray is the likely cause, which is part of the clean.",
            ],
          },
        ],
      },
      {
        heading: "What should you prepare for the visit?",
        blocks: [
          {
            type: "ol",
            items: [
              "Clear space around each indoor unit so the technician can reach it, and move delicate furniture away.",
              "Note how many AC units you have and where they are.",
              "Check how the technician will reach the outdoor units, whether on a balcony, a roof or at ground level, and ask the building management if access has to be arranged.",
              "Tell us about any problem: weak cooling, noise, smell or leaks.",
              "Be available, or arrange access, for the whole visit.",
            ],
          },
        ],
      },
      {
        heading: "Renting or moving into a JVC apartment: who arranges the AC clean?",
        blocks: [
          {
            type: "p",
            text: "Your tenancy contract decides who pays for routine servicing, so check it before you book. If you are moving in, it helps to have the AC cleaned before the hot months, because you may not know when the units were last done. Our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] lists what else to check on the first day, and [[move-in and move-out cleaning|/blog/move-in-move-out-cleaning-dubai]] covers the rest of the home.",
          },
          {
            type: "p",
            text: "Landlords and property managers with several JVC homes can have the units cleaned in one visit. Send the building, the number of homes and the number of units in each.",
          },
        ],
      },
      {
        heading: "How do you get an AC cleaning quote in JVC?",
        blocks: [
          {
            type: "p",
            text: "Send us a photo of each indoor unit, the number of units, whether any are ducted or central, and your building or community in JVC. We confirm the price before work starts. For faults beyond cleaning, such as weak cooling after a clean or a suspected gas leak, our [[AC maintenance and repair service|/services/ac-maintenance-repair]] diagnoses the cause. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do you offer AC cleaning in JVC?",
        answer:
          "Yes. We clean split, ducted and central AC units in apartments and townhouses in Jumeirah Village Circle and across Dubai.",
      },
      {
        question: "How many AC units can be cleaned in one visit?",
        answer:
          "Several. Multi-unit cleaning in a single visit is part of the service, so tell us how many units you have and we will quote for all of them.",
      },
      {
        question: "Does AC cleaning include the outdoor unit?",
        answer:
          "Yes. We clean the outdoor condenser coil as well as the indoor filters, coil, blower, drain tray and drain line.",
      },
      {
        question: "How often should I clean my AC filters?",
        answer:
          "ENERGY STAR advises checking the air filter once a month and cleaning or changing it when it is dirty.",
      },
      {
        question: "My AC is still not cooling well after cleaning. What now?",
        answer:
          "The problem may be a gas leak, a faulty fan or a compressor fault rather than dirt. Our AC maintenance and repair service diagnoses the cause and tells you whether it can be repaired.",
      },
      {
        question: "Why does the AC in a JVC apartment get dusty so quickly?",
        answer:
          "Cooling runs for much of the year in Dubai, so filters and coils collect dust, and dust from a nearby building site adds to it. The U.S. Department of Energy says a clogged filter restricts airflow, which is why ENERGY STAR advises checking the filter once a month.",
      },
      {
        question: "Is AC cleaning the same as duct cleaning?",
        answer:
          "No. AC cleaning covers the unit itself: the filters, coil, blower, drain tray and outdoor unit. Duct cleaning covers the ducts that carry the air to the rooms of a ducted or central system, and it is a separate job.",
      },
      {
        question: "Can a landlord or property manager book AC cleaning for several JVC homes?",
        answer:
          "Yes. Tell us the buildings, the number of homes and how many units each one has, and we will quote for all of them.",
      },
      {
        question: "Should I have the AC cleaned before moving into a rented JVC apartment?",
        answer:
          "It is a good idea if you do not know when the units were last cleaned. Clean filters and coils and a clear drain help the AC cool properly from the start, and the visit is easier to arrange while the home is empty.",
      },
    ],
    sources: [
      {
        label: "ENERGY STAR: Clean heating and cooling",
        url: "https://www.energystar.gov/products/energy_star_home_upgrade/clean_heating_cooling",
      },
      {
        label: "U.S. Department of Energy, Energy Saver 101: Home Cooling",
        url: "https://www.energy.gov/sites/prod/files/HomeCooling101-final.pdf",
      },
    ],
    relatedServiceSlugs: ["ac-cleaning", "ac-maintenance-repair"],
  },
  {
    slug: "oven-repair-in-dubai",
    author: "maghaz",
    title: "Oven Repair in Dubai: Why Your Oven Won't Heat and What Can Be Fixed",
    metaTitle: "Oven Repair in Dubai: Won't Heat? Causes & Fixes",
    description:
      "Oven repair in Dubai: why an oven won't heat, heats unevenly or won't switch on, what you can check safely and what a technician can repair or replace.",
    keyword: "oven repair in dubai",
    published: "2026-12-05",
    updated: "2026-12-05",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/oven-element-multimeter-testing-dubai.jpg",
      alt: "Technician testing an oven heating element with a multimeter",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Oven repair in Dubai usually comes down to one part: the heating element, thermostat or temperature sensor, door seal, fan or control board. Check the isolator and that no clock or lock setting is blocking heat, then call a technician. If a gas oven smells of gas, leave and call for help.",
    keyTakeaways: [
      "Most oven faults are a single failed part, such as an element, sensor, thermostat, fan or control board, which a technician can often replace.",
      "You can safely check the isolator switch, the controls and the door seal. Don't open the back or sides of an electric oven.",
      "For a gas oven, a gas smell means leave the property and call your gas supplier or Civil Defence on 997, according to Gulf News.",
      "Never leave cooking unattended. NFPA says unattended cooking is by far the leading factor in cooking fires.",
    ],
    sections: [
      {
        heading: "Why is my oven not heating?",
        blocks: [
          {
            type: "ul",
            items: [
              "No power: the oven's isolator switch or breaker is off, or the plug is loose.",
              "A failed heating element: the top or bottom element no longer glows or heats, a common fault in electric ovens.",
              "A faulty thermostat or temperature sensor: the oven heats too little, too much or switches off early.",
              "A worn door seal: heat escapes, so the oven is slow to heat or uneven.",
              "A failed fan: a fan oven that heats unevenly or makes a noise.",
              "A control board or timer fault: the display is blank, the oven ignores settings or shows an error code.",
              "A gas oven that does not light: the igniter or the gas supply to the oven has a fault.",
            ],
          },
        ],
      },
      {
        heading: "What can you check yourself before calling for oven repair?",
        blocks: [
          {
            type: "ol",
            items: [
              "Check that the oven's isolator switch and the breaker are on.",
              "Look at the display. Some ovens have a child lock, a demo mode or a timer setting that stops them heating.",
              "Check the door closes fully and that the seal is not torn or hanging loose.",
              "Make sure the correct function is selected, and try a different function to see whether only one element is affected.",
              "Write down any error code and take a photo of the model label, usually inside the door frame or on the back edge.",
            ],
          },
          {
            type: "p",
            text: "Don't remove the back or side panels of an electric oven, and don't try to replace an element while the oven is connected. Leave the electrical parts to a technician.",
          },
        ],
      },
      {
        heading: "What if a gas oven smells of gas?",
        blocks: [
          {
            type: "p",
            text: "Treat it as an emergency, not a repair job. A Gulf News guide to LPG safety in the UAE advises that if you smell gas you should not switch electrical appliances, lights or fans on or off, because sparks can ignite leaked gas. Turn off the cylinder valve if it is safe to do so, open doors and windows, leave the property immediately and contact your gas supplier's emergency helpline or call UAE Civil Defence on 997. Never use a match, lighter or flame to check for a leak.",
          },
          {
            type: "p",
            text: "The same guidance says to arrange an inspection if gas appliances produce unusual flames, smells or poor performance.",
          },
        ],
      },
      {
        heading: "Which oven faults does oven repair in Dubai cover?",
        blocks: [
          {
            type: "p",
            text: "Most can be repaired by replacing the failed part. Technicians commonly replace heating elements, thermostats and temperature sensors, door seals and hinges, fans and control boards. The technician diagnoses the fault first, then tells you whether repair or replacement makes more sense once they know the oven's age, the cost of the part and the condition of the rest of the oven.",
          },
          {
            type: "p",
            text: "Our [[appliance repair service|/services/appliance-repair]] covers oven and cooker repair with fault diagnosis, replacement of worn parts and advice on repair versus replacement. Our page on [[oven and cooker repair|/services/appliance-repair/oven-cooker-repair]] explains what the visit involves.",
          },
        ],
      },
      {
        heading: "What should you send when you ask for oven repair?",
        blocks: [
          {
            type: "ul",
            items: [
              "A photo of the whole oven and one of the model label.",
              "What it does or doesn't do: no heat, uneven heat, tripping breaker, error code, noise or smell.",
              "Whether it is electric or gas, built in or freestanding.",
              "How old it is, if you know.",
            ],
          },
          {
            type: "p",
            text: "This lets us bring the right parts and quote before we start. If the oven is working but baked-on grease and smoke are the problem, that is a cleaning job, covered in our [[kitchen deep cleaning guide|/blog/kitchen-deep-cleaning-dubai]]. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why is my oven not heating up?",
        answer:
          "The usual causes are no power at the isolator or breaker, a failed heating element, a faulty thermostat or sensor, or a control board fault. A technician can test each part and replace the one that has failed.",
      },
      {
        question: "Why does my oven heat unevenly?",
        answer:
          "A worn door seal, a failed fan in a fan oven or a faulty thermostat or sensor can all cause uneven heat. A technician can tell which by testing.",
      },
      {
        question: "Is it safe to repair an oven myself?",
        answer:
          "Checking the switch, the controls and the door seal is fine. Anything involving the oven's electrical parts or gas connections should be left to a technician.",
      },
      {
        question: "What should I do if my gas oven smells of gas?",
        answer:
          "Don't switch anything on or off. Turn off the cylinder valve if it is safe, open doors and windows, leave the property and call your gas supplier's emergency helpline or Civil Defence on 997, according to Gulf News.",
      },
      {
        question: "Is it better to repair or replace an oven?",
        answer:
          "If a single part has failed and the oven is otherwise in good condition, repair usually makes sense. If several parts are failing on an old oven, replacement may be better. We diagnose first and give you an honest view.",
      },
    ],
    sources: [
      {
        label: "Gulf News: Gas cylinder safety in UAE, essential LPG tips every resident should know",
        url: "https://gulfnews.com/living-in-uae/safety-security/uae-gas-cylinder-safety-tips-lpg-home-guide-1.500630243",
      },
      {
        label: "NFPA: Home cooking fires (Hall and McGree, September 2023)",
        url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/home-cooking-fires",
      },
    ],
    relatedServiceSlugs: ["appliance-repair", "electrical"],
  },
  {
    slug: "cooker-repair-dubai",
    author: "maghaz",
    title: "Cooker Repair Dubai: Gas and Electric Cooker Faults Explained",
    metaTitle: "Cooker Repair Dubai: Gas & Electric Faults",
    description:
      "Cooker repair Dubai guide: burners that won't light, weak or yellow flames, gas smells and electric hob faults. What is safe to check and when to call.",
    keyword: "cooker repair dubai",
    published: "2026-12-07",
    updated: "2026-12-07",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/oven-element-multimeter-testing-dubai.jpg",
      alt: "Technician testing a cooker oven element during a repair visit",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Cooker repair in Dubai starts with safety. If a gas cooker smells of gas, leave and call your gas supplier or Civil Defence on 997. For a burner that won't light, a weak or yellow flame or a stiff knob, stop using it and have it inspected. Electric hobs and ovens are diagnosed part by part.",
    keyTakeaways: [
      "A gas smell is an emergency: don't switch anything on or off, open doors and windows, leave and call your gas supplier or Civil Defence on 997, according to Gulf News.",
      "Gulf News also advises arranging an inspection if gas appliances produce unusual flames, smells or poor performance.",
      "In the US, NFPA found that ranges or cooktops were involved in 53 percent of reported home cooking fires in 2017 to 2021, and that unattended cooking is the leading factor.",
      "The hose, regulator and connections on an LPG cooker should be checked regularly and replaced when old or damaged.",
    ],
    sections: [
      {
        heading: "Which faults does cooker repair in Dubai cover on gas cookers?",
        blocks: [
          {
            type: "ul",
            items: [
              "A burner that won't light, or the igniter clicks but there is no flame.",
              "A weak, uneven or yellow flame instead of a steady blue one.",
              "A burner that lights and then goes out.",
              "A knob that is stiff, loose or won't turn.",
              "A gas smell at the cooker, hose or cylinder.",
              "An oven that won't light or won't hold its temperature.",
            ],
          },
          {
            type: "p",
            text: "Some of these, such as a clogged burner or a worn igniter, are routine repairs. A gas smell is not, and neither is a flame that has changed. A Gulf News guide to LPG safety in the UAE advises arranging an inspection if gas appliances produce unusual flames, smells or poor performance.",
          },
        ],
      },
      {
        heading: "What should you do if your cooker smells of gas?",
        blocks: [
          {
            type: "ol",
            items: [
              "Don't switch electrical appliances, lights or fans on or off, because sparks can ignite leaked gas.",
              "Turn off the cylinder valve if it is safe to do so.",
              "Open doors and windows to ventilate.",
              "Leave the property immediately.",
              "Contact your gas supplier's emergency helpline or call UAE Civil Defence on 997.",
            ],
          },
          {
            type: "p",
            text: "Never use a match, lighter or flame to check for a leak. Don't use the cooker again until it has been inspected and the cause has been fixed.",
          },
        ],
      },
      {
        heading: "What can you check on an LPG cooker yourself?",
        blocks: [
          {
            type: "ul",
            items: [
              "Check the hose, regulator and connections regularly for cracks, damage or signs of leaks.",
              "Use only approved regulators and hoses recommended for the cylinder, and replace old, damaged or expired ones.",
              "Keep the kitchen ventilated while cooking.",
              "Turn off the cooker knobs and the cylinder valve when not in use, especially before leaving home or going to sleep.",
              "Clean spills and boiled-over food from around the burners so the flame ports don't clog.",
            ],
          },
          {
            type: "p",
            text: "These points come from the same Gulf News safety guide. Hoses, regulators and the cylinder are supply items, so for a suspected leak at the cylinder or hose, contact your gas supplier. A cooker that is faulty in itself is a repair job, covered by our [[appliance repair service|/services/appliance-repair]].",
          },
        ],
      },
      {
        heading: "What are the common electric cooker and hob faults?",
        blocks: [
          {
            type: "ul",
            items: [
              "A hob zone or ring that doesn't heat, or heats weakly.",
              "A knob or touch control that doesn't respond, or an error code on the display.",
              "The oven part not heating, heating unevenly or not holding temperature. See our guide on [[oven repair in Dubai|/blog/oven-repair-in-dubai]].",
              "The breaker tripping when the cooker is switched on.",
              "A cracked glass or ceramic hob surface.",
            ],
          },
          {
            type: "p",
            text: "Switch an electric cooker off at the isolator before you do anything else, and leave the wiring and elements to a technician. A breaker that keeps tripping needs attention, and if a socket or plug feels hot or smells burnt, stop using the cooker. Our [[electrical service|/services/electrical]] can check the circuit if the fault is in the supply.",
          },
        ],
      },
      {
        heading: "Why does a cooker fault matter for safety?",
        blocks: [
          {
            type: "p",
            text: "Cooking equipment is a leading source of home fires. NFPA found that, in the US between 2017 and 2021, ranges or cooktops were involved in 53 percent of reported home cooking fires and 88 percent of cooking fire deaths, and that unattended cooking was by far the leading factor. A faulty cooker adds to the risk, and the same Gulf News guide says never to leave cooking unattended while a gas stove is switched on.",
          },
          {
            type: "p",
            text: "To book a cooker repair, send a photo of the cooker and its model label, say whether it runs on gas or electricity and describe the fault, then [[contact us|/contact]]. We diagnose first and confirm the price before work starts. What the visit covers is set out on our [[cooker and oven repair|/services/appliance-repair/oven-cooker-repair]] page.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why won't my gas cooker light?",
        answer:
          "Common causes are a clogged burner, a worn or dirty igniter, an empty cylinder or a faulty valve. If the igniter clicks but nothing lights and you smell gas, turn off the cylinder valve, ventilate and call for help.",
      },
      {
        question: "Why is my gas flame yellow instead of blue?",
        answer:
          "A changed or yellow flame can mean a dirty burner or a problem with the gas mix. Gulf News advises arranging an inspection when gas appliances produce unusual flames, so stop using the burner and have it checked.",
      },
      {
        question: "Who do I call if I smell gas?",
        answer:
          "Leave the property and contact your gas supplier's emergency helpline or UAE Civil Defence on 997, according to Gulf News. Don't switch any electrical appliance, light or fan on or off.",
      },
      {
        question: "How often should I check my LPG hose and regulator?",
        answer:
          "Gulf News advises checking the hose, regulator and connections regularly for cracks, damage or signs of leaks, and replacing old, damaged or expired ones.",
      },
      {
        question: "Do you repair electric cookers and hobs?",
        answer:
          "Our [[appliance repair|/services/appliance-repair-dubai]] service covers oven and cooker repair. Send a photo of the cooker and its model label and describe the fault so we can tell you what is involved.",
      },
    ],
    sources: [
      {
        label: "Gulf News: Gas cylinder safety in UAE, essential LPG tips every resident should know",
        url: "https://gulfnews.com/living-in-uae/safety-security/uae-gas-cylinder-safety-tips-lpg-home-guide-1.500630243",
      },
      {
        label: "NFPA: Home cooking fires (Hall and McGree, September 2023)",
        url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/home-cooking-fires",
      },
    ],
    relatedServiceSlugs: ["appliance-repair", "electrical"],
  },
  {
    slug: "stove-oven-repair-dubai",
    author: "maghaz",
    title: "Stove Oven Repair Dubai: Should You Repair or Replace?",
    metaTitle: "Stove Oven Repair Dubai: Repair or Replace?",
    description:
      "Stove oven repair Dubai guide: how to decide between repairing and replacing, what a diagnosis covers and what to prepare before the technician visits.",
    keyword: "stove oven repair dubai",
    published: "2026-12-08",
    updated: "2026-12-08",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/oven-element-multimeter-testing-dubai.jpg",
      alt: "Technician diagnosing an oven fault with a multimeter before a repair",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "For stove oven repair in Dubai, repair when a single part has failed and the appliance is otherwise sound. Consider replacing it when several parts are failing, repairs keep recurring or a gas fault is unsafe. Ask for a diagnosis and written quote first, then compare it with the cost of a new appliance.",
    keyTakeaways: [
      "Stove, hob, cooktop, cooker and range are used for overlapping things. Describe what you have, gas or electric, and send a photo of the model label.",
      "Repair makes sense for a single failed part on an otherwise good appliance. Replacement makes sense when faults pile up or safety is in doubt.",
      "A gas smell or an unusual flame is a safety issue first. Follow Civil Defence and gas supplier advice, then arrange an inspection.",
      "NFPA found that ranges or cooktops were involved in 53 percent of reported US home cooking fires, so don't ignore faults.",
    ],
    sections: [
      {
        heading: "What does stove oven repair in Dubai cover?",
        blocks: [
          {
            type: "p",
            text: "People use stove, hob, cooktop, cooker and range for overlapping things. In general, the stove or hob is the burners or rings on top, the oven is the heated cavity below or beside it, and a cooker or range combines the two. A repair visit looks at both: the burners, igniters, knobs, valves and elements on top, and the elements, thermostat, sensor, fan, door seal and controls in the oven.",
          },
          {
            type: "p",
            text: "For symptoms and causes, see our guides on [[oven repair in Dubai|/blog/oven-repair-in-dubai]] and [[cooker repair in Dubai|/blog/cooker-repair-dubai]]. This guide helps you decide what to do next.",
          },
        ],
      },
      {
        heading: "When is it worth repairing a stove or oven?",
        blocks: [
          {
            type: "ul",
            items: [
              "One part has failed, such as an element, igniter, knob, door seal or sensor, and the rest of the appliance works.",
              "The appliance is fairly new, or a good one that has been looked after.",
              "The part is available and the repair is clearly cheaper than a comparable new appliance.",
              "The fault is clear to the technician, and they can tell you what will fix it.",
            ],
          },
        ],
      },
      {
        heading: "When should you replace instead?",
        blocks: [
          {
            type: "ul",
            items: [
              "Several parts are failing at once, or the same faults keep coming back.",
              "The appliance is old and the repair estimate is close to the price of a new one.",
              "Parts are hard to find for that model.",
              "A gas appliance has an unsafe fault that cannot be fixed properly, or the hose, regulator or connections need to be replaced along with it.",
              "The cooking performance no longer suits you, for example the oven is too small or the hob has too few burners.",
            ],
          },
          {
            type: "p",
            text: "We tell you honestly which makes more sense. Our [[appliance repair service|/services/appliance-repair]] includes fault diagnosis, replacement of worn parts and advice on repair versus replacement, and our [[oven and cooker repair page|/services/appliance-repair/oven-cooker-repair]] explains the visit.",
          },
        ],
      },
      {
        heading: "What does a diagnosis involve?",
        blocks: [
          {
            type: "ol",
            items: [
              "The technician checks the symptoms and the model label.",
              "The burners, igniters, valves, elements, sensor and controls are tested to find the failed part.",
              "For gas appliances, the connections, hose and regulator are checked, and safety comes before everything else.",
              "You are told what has failed, what the repair involves and what it costs, before work starts.",
              "If you agree, the part is replaced and the appliance is tested.",
            ],
          },
          {
            type: "p",
            text: "Gulf News advises arranging an inspection when gas appliances produce unusual flames, smells or poor performance, and says that if you smell gas you should leave the property and call your gas supplier's emergency helpline or UAE Civil Defence on 997.",
          },
        ],
      },
      {
        heading: "How can you make a stove or oven last longer?",
        blocks: [
          {
            type: "ul",
            items: [
              "Wipe up spills and boiled-over food promptly, so they don't block burner ports or bake onto elements.",
              "Use the extractor while cooking and keep its filters clean, so grease doesn't build up on the controls.",
              "On a gas stove, check the hose, regulator and connections regularly and replace old or damaged ones, as the Gulf News safety guide advises.",
              "Don't leave cooking unattended. NFPA says unattended cooking is the leading factor in cooking fires.",
              "Have a fault looked at early, before a small problem damages other parts.",
            ],
          },
          {
            type: "p",
            text: "A regular clean helps too. Our guide on [[kitchen deep cleaning in Dubai|/blog/kitchen-deep-cleaning-dubai]] covers the oven, hob and extractor.",
          },
        ],
      },
      {
        heading: "What should you prepare before the visit?",
        blocks: [
          {
            type: "ul",
            items: [
              "A photo of the appliance and one of its model label.",
              "A note of whether it runs on gas or electricity.",
              "The symptoms, error codes and when the problem started.",
              "Clear access to the appliance. Emptying and cooling the oven helps.",
            ],
          },
          {
            type: "p",
            text: "If the problem is grease and burnt-on residue rather than a fault, a clean may be all it needs. To book a diagnosis, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is it worth repairing an old oven or stove?",
        answer:
          "It depends on the fault and the appliance. If one part has failed and the rest is sound, repair is often worth it. If several parts are failing or the repair is close to the price of a new appliance, replacing it may be better.",
      },
      {
        question: "What is the difference between a stove, a hob and a cooker?",
        answer:
          "The stove or hob is the burners or rings on top. The oven is the heated cavity. A cooker or range combines them in one appliance. We repair both parts.",
      },
      {
        question: "How do I know if a stove problem is a safety issue?",
        answer:
          "A gas smell, a changed or yellow flame, a hot or burnt-smelling plug or a breaker that keeps tripping are safety issues. Stop using the appliance, follow the gas safety steps if there is a smell and have it inspected.",
      },
      {
        question: "What do you need to diagnose a stove or oven fault?",
        answer:
          "A photo of the appliance, a photo of the model label, whether it is gas or electric and a description of the fault, including any error code.",
      },
      {
        question: "Do you confirm the price before repairing?",
        answer:
          "Yes. We diagnose the fault first and confirm the price before work starts.",
      },
    ],
    sources: [
      {
        label: "Gulf News: Gas cylinder safety in UAE, essential LPG tips every resident should know",
        url: "https://gulfnews.com/living-in-uae/safety-security/uae-gas-cylinder-safety-tips-lpg-home-guide-1.500630243",
      },
      {
        label: "NFPA: Home cooking fires (Hall and McGree, September 2023)",
        url: "https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/home-cooking-fires",
      },
    ],
    relatedServiceSlugs: ["appliance-repair", "electrical", "deep-cleaning"],
  },
  {
    slug: "bathroom-deep-cleaning-dubai",
    author: "maghaz",
    title: "Bathroom Deep Cleaning in Dubai: What It Covers and How to Do It Right",
    metaTitle: "Bathroom Deep Cleaning in Dubai: What's Included",
    description:
      "Bathroom deep cleaning in Dubai: what is included, how to tackle limescale, grout and mould, what not to mix and when to call a cleaning team.",
    keyword: "bathroom deep cleaning",
    published: "2026-12-09",
    updated: "2026-12-09",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/bathroom-tile-scrubbing-gloves-dubai.jpg",
      alt: "Gloved hand scrubbing bathroom tiles during a deep clean",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Bathroom deep cleaning goes beyond a daily wipe: it removes limescale, soap scum, grime in the grout, mould around seals and buildup in drains and fans. Clean with soap and water first, then disinfect if needed, as the CDC advises, and never mix bleach with ammonia or other cleaners.",
    keyTakeaways: [
      "A deep clean covers the places a quick wipe misses: grout, shower screens, taps, drains, extractor fans, silicone seals and behind fixtures.",
      "The CDC advises cleaning with soap and water first and disinfecting afterwards if needed. Cleaning alone removes most harmful viruses and bacteria from surfaces.",
      "The CDC says never to mix bleach with ammonia or any other cleaner.",
      "The U.S. EPA says the key to mould control is moisture control, so find out why a bathroom stays damp.",
    ],
    sections: [
      {
        heading: "What does bathroom deep cleaning include?",
        blocks: [
          {
            type: "ul",
            items: [
              "Walls, tiles and grout lines scrubbed, not just wiped.",
              "Limescale removed from taps, showerheads, glass screens and the base of the shower.",
              "Toilet, basin, bath and shower cleaned inside and out, including under rims and behind the bowl.",
              "Drains and floor drains cleared of hair and buildup.",
              "Extractor fan cover and grille cleaned.",
              "Silicone seals checked for mould and discolouration.",
              "Mirrors, glass and fittings cleaned and polished.",
              "Floor scrubbed and rinsed.",
            ],
          },
          {
            type: "p",
            text: "Our [[deep cleaning service|/services/deep-cleaning]] covers [[bathroom cleaning|/services/bathroom-deep-cleaning-dubai]] and limescale removal as part of a wider deep clean, and our page on [[bathroom deep cleaning|/services/deep-cleaning/bathroom-deep-cleaning]] explains what is done. See also our guide to [[what deep cleaning in Dubai includes|/blog/deep-cleaning-dubai-what-included]].",
          },
        ],
      },
      {
        heading: "How do you deep clean a bathroom step by step?",
        blocks: [
          {
            type: "ol",
            items: [
              "Open a window or switch on the extractor fan, and remove toiletries, mats and towels.",
              "Spray the surfaces with a bathroom cleaner suited to them and leave it for the time stated on the label.",
              "Clean from top to bottom: fittings and glass, then tiles and grout, then the bath or shower, basin and toilet, then the floor.",
              "Use a brush on grout lines and around taps, and a non-scratch pad on glass and fittings.",
              "Rinse well and dry glass and chrome to prevent water marks.",
              "Clear the drains and wipe the extractor fan cover.",
            ],
          },
          {
            type: "p",
            text: "The CDC says to clean surfaces with soap and water, or a cleaning product suited to the surface, before disinfecting, and that cleaning alone removes most harmful viruses and bacteria. Disinfect afterwards if you need to, following the product label.",
          },
        ],
      },
      {
        heading: "How do you remove limescale in a Dubai bathroom?",
        blocks: [
          {
            type: "p",
            text: "White crust on taps, screens and tiles is usually limescale left when hard water dries. The U.S. Geological Survey explains that hardness comes from dissolved calcium and magnesium. Use a descaler made for bathrooms on the type of surface, check the label and test a small area first, because some products damage stone, chrome or coatings. Our guide on [[hard water and limescale in Dubai|/blog/hard-water-dubai-taps-heaters]] explains why scale returns.",
          },
          {
            type: "p",
            text: "Wiping the glass and taps dry after use slows scale from building up again.",
          },
        ],
      },
      {
        heading: "How do you deal with mould and black grout?",
        blocks: [
          {
            type: "p",
            text: "The U.S. EPA says the key to mould control is moisture control. A bathroom that stays damp grows mould again after cleaning, so use the extractor fan, wipe wet surfaces and look for the cause, such as a leaking pipe, a failed seal or poor ventilation. If mould keeps returning on a ceiling or wall, or the surface is damp or stained, the source may be a leak, as our guides on [[bathroom waterproofing|/blog/bathroom-waterproofing-dubai]] and [[hidden water leaks|/blog/water-leak-detection-hidden-leaks-dubai]] explain.",
          },
          {
            type: "p",
            text: "If you use bleach, the CDC says never to mix bleach with ammonia or any other cleaner, and to use it in a ventilated space. Grout that stays stained after scrubbing may need re-grouting. See our guide on [[regrouting or retiling|/blog/regrouting-vs-retiling-dubai]].",
          },
        ],
      },
      {
        heading: "When should you call a bathroom deep cleaning team?",
        blocks: [
          {
            type: "ul",
            items: [
              "Heavy limescale, stained grout or mould you can't shift.",
              "Before moving in or out, or before a handover. Our [[move-in and move-out cleaning guide|/blog/move-in-move-out-cleaning-dubai]] covers the whole home.",
              "After renovation, when dust and grout haze stay on tiles and fittings.",
              "Several bathrooms to do in one visit.",
            ],
          },
          {
            type: "p",
            text: "Send us a photo of the bathroom and tell us how many you have, and we confirm the price before work starts. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "What is the difference between bathroom cleaning and bathroom deep cleaning?",
        answer:
          "Regular cleaning wipes the visible surfaces. A deep clean scrubs the grout, removes limescale and mould, clears the drains and cleans the extractor fan, seals and the places behind and under fixtures.",
      },
      {
        question: "Can I mix bleach with other cleaners to make them stronger?",
        answer:
          "No. The CDC says never to mix bleach with ammonia or any other cleaner. Use one product at a time, rinse between products and ventilate the room.",
      },
      {
        question: "Do I need to disinfect the bathroom after cleaning?",
        answer:
          "The CDC says cleaning with soap and water first removes most harmful viruses and bacteria from surfaces. Disinfect afterwards if you need to, such as when someone is sick, and follow the label.",
      },
      {
        question: "Why does limescale keep coming back?",
        answer:
          "Hard water leaves dissolved calcium and magnesium behind when it dries. Drying glass and taps after use slows it, and a descaler removes what has built up.",
      },
      {
        question: "Why does mould come back after I clean it?",
        answer:
          "Because the moisture is still there. The EPA says the key to mould control is moisture control, so use the fan, wipe wet surfaces and check for leaks or failed seals.",
      },
    ],
    sources: [
      {
        label: "U.S. CDC: Cleaning and disinfecting your home",
        url: "https://www.cdc.gov/hygiene/cleaning/cleaning-your-home.html",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "U.S. Geological Survey: Hardness of water",
        url: "https://www.usgs.gov/special-topics/water-science-school/science/hardness-water",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "plumbing", "tiling"],
  },
  {
    slug: "post-construction-floor-cleaning-dubai",
    author: "maghaz",
    title: "Post-Construction Floor Cleaning in Dubai: Dust, Cement and Grout Haze",
    metaTitle: "Post-Construction Floor Cleaning in Dubai",
    description:
      "Post-construction floor cleaning in Dubai: how to remove dust, cement, paint and grout haze safely, in the right order, and when to call a cleaning team.",
    keyword: "post construction floor cleaning",
    published: "2026-12-10",
    updated: "2026-12-10",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/post-renovation-dust-vacuum-cleaning-dubai.jpg",
      alt: "Cleaner vacuuming fine construction dust from a floor after renovation",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Post-construction floor cleaning removes dust, cement, adhesive, paint and grout haze after the trades finish. Vacuum dry dust first with a HEPA vacuum, then clean with wet methods and match the cleaner to the floor. OSHA's construction rules warn against dry sweeping and compressed air where dust is a hazard.",
    keyTakeaways: [
      "Do the floors last, after painting, fixing and any dusty work are finished, and clean top to bottom.",
      "Start with a HEPA-filtered vacuum, then wet methods. OSHA's silica standard for construction says not to allow dry sweeping or dry brushing where it could add to exposure, unless wet sweeping, HEPA vacuuming or other methods are not feasible.",
      "OSHA also says compressed air must not be used to clean surfaces, except where a ventilation system captures the dust or no alternative is feasible.",
      "Match the cleaner to the floor. Check the label and test a small area before using strong or acidic products.",
    ],
    sections: [
      {
        heading: "What is post-construction floor cleaning?",
        blocks: [
          {
            type: "p",
            text: "After building, fit-out or renovation, floors carry a mix of fine dust, cement and plaster residue, paint splashes, adhesive, silicone smears and a white film left by grout or tile adhesive, often called grout haze. Ordinary mopping spreads the dust around and can scratch the surface, so the job has a set order.",
          },
          {
            type: "p",
            text: "It is part of our wider [[post-renovation cleaning|/services/deep-cleaning/post-renovation-cleaning]] and sits within our [[deep cleaning service|/services/deep-cleaning]], which covers cleaning after renovation or painting.",
          },
        ],
      },
      {
        heading: "In what order should construction cleaning be done?",
        blocks: [
          {
            type: "ol",
            items: [
              "Wait until painting, fixing, tiling and any other dusty work are finished.",
              "Remove debris, offcuts, protective sheets and tape.",
              "Dust high surfaces first, such as ceilings, lights, ledges and frames, so dust falls to the floor, not onto clean surfaces.",
              "Vacuum the floor with a HEPA-filtered vacuum, including the edges, skirting and corners.",
              "Remove the stubborn residue: scrape paint and adhesive carefully, and treat cement and grout haze with a suitable product.",
              "Clean with wet methods, rinse and dry the floor.",
              "Do a final inspection in good light and repeat any missed areas.",
            ],
          },
        ],
      },
      {
        heading: "Why avoid dry sweeping and compressed air?",
        blocks: [
          {
            type: "p",
            text: "Construction dust can contain fine particles that are hazardous to breathe, and dry methods throw them into the air. OSHA's construction standard for respirable crystalline silica, 29 CFR 1926.1153, says employers shall not allow dry sweeping or dry brushing where it could contribute to exposure, unless wet sweeping, HEPA-filtered vacuuming or other methods that minimise exposure are not feasible. It also says compressed air shall not be used to clean clothing or surfaces, with narrow exceptions.",
          },
          {
            type: "p",
            text: "That standard governs workers on construction sites in the US, but the principle applies in a home or office too: capture the dust with a HEPA vacuum or damp methods instead of blowing or brushing it into the air. The standard defines a HEPA filter as one that is at least 99.97 percent efficient at removing particles of 0.3 micrometres. Open windows while you work, and wear a suitable mask.",
          },
        ],
      },
      {
        heading: "How do you choose the right cleaner for the floor?",
        blocks: [
          {
            type: "ul",
            items: [
              "Porcelain and ceramic tiles: usually tolerate cleaners made for tiles, but check the label.",
              "Marble and natural stone: avoid strong or acidic products, which can etch some stones. Test a small hidden area and use a stone-safe cleaner.",
              "Wood and laminate: use as little water as possible and dry the floor straight away.",
              "Vinyl and epoxy: use the cleaner the manufacturer recommends and avoid scraping that can scratch.",
              "Grout haze: choose a product made for the grout or tile type, and rinse thoroughly afterwards.",
            ],
          },
          {
            type: "p",
            text: "If a product's label does not mention your floor type, ask before you use it. Never mix cleaning products. If tiles are cracked or hollow-sounding after the work, our guide on [[regrouting or retiling|/blog/regrouting-vs-retiling-dubai]] explains your options.",
          },
        ],
      },
      {
        heading: "When should you hire a post-construction cleaning team?",
        blocks: [
          {
            type: "ul",
            items: [
              "The renovation was large, or dust has settled through the whole property.",
              "You need floors, windows, kitchens and bathrooms cleaned to a handover standard.",
              "The floors are stone, wood or another surface that is easy to damage.",
              "You are moving in or handing the property over soon. See our [[move-in and move-out cleaning guide|/blog/move-in-move-out-cleaning-dubai]] and [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]].",
            ],
          },
          {
            type: "p",
            text: "Tell us the size of the property, the floor types and what work was done, ideally with photos, and we confirm the price before work starts. To book, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "When should post-construction cleaning be done?",
        answer:
          "After all the trades have finished, including painting, tiling and fixing. Cleaning earlier means dust settles again and the floors need redoing.",
      },
      {
        question: "Why shouldn't I sweep construction dust with a broom?",
        answer:
          "Dry sweeping throws fine dust into the air. OSHA's construction standard says not to allow dry sweeping where it could contribute to exposure, unless wet sweeping, HEPA vacuuming or other methods are not feasible. Use a HEPA vacuum and damp cleaning instead.",
      },
      {
        question: "How do I remove the white haze left on tiles after grouting?",
        answer:
          "Grout haze is a film left by grout or adhesive. Use a product made for the tile and grout type, follow the label, test a small area and rinse well.",
      },
      {
        question: "Can I use acid on marble floors after construction?",
        answer:
          "Be careful. Acidic products can etch some natural stones. Test a hidden area first, use a stone-safe cleaner or ask a cleaning team to handle it.",
      },
      {
        question: "What should I send to get a quote for post-construction cleaning?",
        answer:
          "The size of the property, the floor types, what work was done and a few photos. We confirm the price before work starts.",
      },
    ],
    sources: [
      {
        label: "OSHA: 29 CFR 1926.1153, Respirable crystalline silica (construction)",
        url: "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1153",
      },
    ],
    relatedServiceSlugs: ["deep-cleaning", "tiling", "renovation-fit-out"],
  },
  {
    slug: "door-repair-dubai",
    author: "maghaz",
    title: "Door Repair in Dubai: What Can Be Fixed and When to Replace",
    metaTitle: "Door Repair in Dubai: What Can Be Fixed",
    description:
      "Door repair in Dubai: fixing doors that stick, sag, won't latch or have damaged edges and locks, what a carpenter can repair and when to replace the door.",
    keyword: "door repair",
    published: "2026-12-11",
    updated: "2026-12-11",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/lock-repair-screwdriver-door-dubai.jpg",
      alt: "Carpenter repairing a door lock and latch with a screwdriver",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Door repair in Dubai covers most problems: a door that sticks, drags, sags, won't latch or has a loose handle or damaged edge. A carpenter adjusts hinges, strike plates and fitting, repairs or replaces hardware and refinishes the wood. Replace the door when it is warped, rotted or too damaged to repair.",
    keyTakeaways: [
      "Sticking, dragging and sagging are usually fixed by adjusting the hinges, strike plate or door fit, not by replacing the door.",
      "Wood takes up and gives off moisture, so a door can swell in damp air and shrink in dry air, according to the U.S. Forest Products Laboratory.",
      "Replace a door when the damage is structural, such as a warped slab, rot or a split frame that won't hold hardware.",
      "In a rented home, ask the landlord first. Dubai Law No. 26 of 2007 makes the landlord responsible for repairs affecting use, and tenants may not make changes without permission.",
    ],
    sections: [
      {
        heading: "What door problems can be repaired?",
        blocks: [
          {
            type: "ul",
            items: [
              "A door that sticks, rubs or drags on the frame or floor.",
              "A door that sags or has dropped on its hinges.",
              "A door that won't latch, or the latch doesn't line up with the strike plate.",
              "A loose or broken handle, hinge or latch.",
              "A damaged edge, a split panel, a dented or peeling veneer.",
              "A swollen bottom edge from water.",
              "A lock that sticks or won't turn. See our guide on [[changing locks in Dubai|/blog/change-locks-moving-into-new-home-dubai]].",
            ],
          },
          {
            type: "p",
            text: "Our [[carpentry service|/services/carpentry]] covers door repairs, adjustment and replacement, plus hinge, lock and handle fitting, and wood repair and refinishing. Our [[door repair and adjustment page|/services/carpentry/door-repair-adjustment]] explains what the visit involves.",
          },
        ],
      },
      {
        heading: "Why do doors stick or stop closing?",
        blocks: [
          {
            type: "p",
            text: "Wood is not a fixed size. The U.S. Forest Products Laboratory's Wood Handbook explains that the moisture in wood tends to come into balance with the humidity of the surrounding air, so doors swell in damp conditions and shrink when the air is dry. Hinge screws that loosen, a frame that has moved and a door that has dropped can also stop it closing squarely. Our guide on [[why doors stick and swell in Dubai|/blog/why-doors-stick-swell-dubai]] explains the causes in detail.",
          },
        ],
      },
      {
        heading: "How are common door problems fixed?",
        blocks: [
          {
            type: "ul",
            items: [
              "Sagging door: tighten or replace the hinge screws, use longer screws into the frame or shim a hinge, then check the gaps.",
              "Sticking door: find where it rubs, check the hinges first, then plane or sand the edge only if it is still tight, and seal the bare wood.",
              "Door that won't latch: adjust the strike plate or move it so the latch lines up.",
              "Loose handle or lock: tighten the fixings, or replace the hardware if it is worn.",
              "Damaged edge or panel: fill, repair and refinish, or replace the damaged section.",
              "Swollen bottom edge: dry and repair, then seal the edge so it doesn't take up water again.",
            ],
          },
          {
            type: "p",
            text: "Planing a door that is only temporarily swollen can leave a gap when it dries, so a carpenter checks the cause before cutting wood. Repaired and refinished doors can be repainted. Our [[painting service|/services/painting]] handles interior and entrance doors.",
          },
        ],
      },
      {
        heading: "When should you replace the door instead?",
        blocks: [
          {
            type: "ul",
            items: [
              "The door is warped or twisted so it will not sit flat in the frame.",
              "The wood is rotted, split or crumbling where hinges and locks fix to it.",
              "The frame is damaged and can no longer hold the door.",
              "The repair would cost about as much as a new door, or the door no longer suits the room.",
              "You want a different type of door, such as a solid or fire-rated door.",
            ],
          },
          {
            type: "p",
            text: "Our carpenters tell you honestly whether repair or replacement makes more sense. If the door is glass or aluminium, such as a sliding door, send us a photo and we will say what is involved.",
          },
        ],
      },
      {
        heading: "Who is responsible for door repairs in a rented home?",
        blocks: [
          {
            type: "p",
            text: "Check your tenancy contract. Under Article 16 of Dubai Law No. 26 of 2007, the landlord is responsible, unless otherwise agreed, for maintenance and for repairing any defect that affects the tenant's intended use of the property. Article 19 says the tenant may not make changes or carry out restoration or maintenance works unless the landlord permits it. If a door is defective, tell your landlord or property manager first. This is general information, not legal advice.",
          },
          {
            type: "p",
            text: "Send us a photo of the door and describe the problem, and we confirm the price before work starts. To book a repair, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can a door that drags on the floor be repaired?",
        answer:
          "Usually yes. A carpenter checks the hinges, the frame and the door fit first, tightens or shims the hinges and then, if needed, trims the bottom edge and seals it.",
      },
      {
        question: "Why does my door stick in summer?",
        answer:
          "Wood takes up moisture from humid air and swells, according to the U.S. Forest Products Laboratory, so doors can stick when the air is damp. Check the hinges and frame before any wood is removed.",
      },
      {
        question: "Can you repair a door lock and handle as well?",
        answer:
          "Yes. Our carpentry service fits and repairs hinges, locks and handles, and our locksmith service can repair, replace or change locks.",
      },
      {
        question: "Is it cheaper to repair or replace a door?",
        answer:
          "Repair is usually cheaper when the door is basically sound. Replacement makes sense when the door is warped, rotted or too damaged to hold its hardware. We confirm the price before work starts.",
      },
      {
        question: "Do I need my landlord's permission to repair a door in a rented flat?",
        answer:
          "Tell your landlord or property manager first. Dubai Law No. 26 of 2007 makes the landlord responsible for repairs that affect use, unless otherwise agreed, and says tenants may not make changes without permission.",
      },
    ],
    sources: [
      {
        label: "U.S. Forest Products Laboratory: Wood Handbook, wood as an engineering material",
        url: "https://research.fs.usda.gov/treesearch/7143",
      },
      {
        label: "Dubai Legislation Portal: Law No. 26 of 2007 Regulating the Relationship between Landlords and Tenants in the Emirate of Dubai (Articles 16 and 19)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["carpentry", "locksmith", "handyman"],
  },
  {
    slug: "floor-drain-smell-dubai",
    author: "maghaz",
    title: "Floor Drain Smell in Dubai: Why Floor Traps Stink and How to Fix It",
    metaTitle: "Floor Drain Smell in Dubai: Causes and Fixes",
    callLabel: "Call a Plumber",
    description:
      "Smell coming from a floor drain or floor trap in your Dubai home? Why it happens, what to try first and when to call a plumber.",
    keyword: "floor drain smell dubai",
    published: "2026-11-28",
    updated: "2026-11-28",
    readingMinutes: 5,
    image: {
      src: "/images/services/dubai/floor-drain-clogged-hair-cleaning-dubai.jpg",
      alt: "Stainless steel floor drain cover in a tiled bathroom with a clump of hair on it",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "A smell from a floor drain, often called a floor trap in Dubai, usually comes from a trap that has dried out, most often in a bathroom, balcony or utility room that is rarely used. Pouring clean water into the drain refills the trap and often stops the smell. If it comes back, a blocked drain, a leak or a vent problem needs a plumber to check it.",
    keyTakeaways: [
      "A floor drain has a trap, a bend in the pipe that holds a plug of water. The water seals the pipe and keeps drain gas out of the room.",
      "Drains that rarely get water, such as in a spare bathroom, on a balcony or in a home left empty, are the ones most likely to dry out.",
      "Pouring in clean water is the first thing to try. The Wisconsin Department of Health Services advises flushing floor and sink drains with water so the traps do not dry out.",
      "If the smell returns, or water drains slowly, the cause may be a blockage, a leak or a vent problem, and a plumber should look at it.",
      "Never mix bleach with ammonia or other cleaners to deal with a smell. The CDC warns that mixing bleach and ammonia is dangerous.",
    ],
    sections: [
      {
        heading: "Why does a floor drain smell?",
        blocks: [
          {
            type: "p",
            text: "A floor drain, which many people in Dubai call a floor trap, has a bend in the pipe under the grate that holds a small plug of water. That water is a seal: it stops gas from the drainage pipes coming up into the room. If the seal dries out, drain gas can rise through the drain and you smell it.",
          },
          {
            type: "p",
            text: "The Wisconsin Department of Health Services lists a floor drain, and a leaking or blocked roof plumbing vent, as ways sewer gas can enter a home. A dry trap is only one possible cause, so the sections below also cover blockages, leaks and vents.",
          },
        ],
      },
      {
        heading: "Which floor drains dry out most often?",
        blocks: [
          {
            type: "p",
            text: "The water seal evaporates, so the drains that get no water of their own lose it first. In a home, that usually means:",
          },
          {
            type: "ul",
            items: [
              "The floor drain in a spare, guest or maid's room bathroom that is rarely used.",
              "Balcony, terrace and utility-room drains, which only see water when someone washes the floor.",
              "Drains in a villa or apartment that stays empty while the owner is away, for example over the summer.",
              "A shower drain in a bathroom nobody has used for a while.",
            ],
          },
          {
            type: "p",
            text: "Evaporation is faster in warm, dry air, so a drain that is never used will lose its seal sooner or later.",
          },
        ],
      },
      {
        heading: "How do you fix a smelly floor drain?",
        blocks: [
          {
            type: "ol",
            items: [
              "Lift the grate and remove hair, soap scum and debris, using gloves or a small tool.",
              "Pour clean water into the drain steadily, a jug at a time, so the trap fills and the water runs away. Repeat a few times.",
              "Leave the room ventilated, wipe the grate and put it back.",
              "Check the drain again after a few hours and the next day to see whether the smell has gone.",
            ],
          },
          {
            type: "p",
            text: "Use plain water first. A cleaner does not refill the trap, and the CDC warns never to mix bleach with ammonia, because that can release toxic gases. If you do use a cleaner, use one product at a time and rinse well.",
          },
          {
            type: "p",
            text: "If the grate and trap are clogged, or you cannot get at them, our [[floor drain cleaning|/services/drain-cleaning/floor-drain-cleaning]] service clears and cleans the trap and pipe and checks that the trap holds water.",
          },
        ],
      },
      {
        heading: "How can you stop the smell coming back?",
        blocks: [
          {
            type: "p",
            text: "The Wisconsin Department of Health Services advises flushing floor and sink drains with water to keep the traps from drying out. It gives no fixed interval, so the practical rule is to run water into any drain you rarely use:",
          },
          {
            type: "ul",
            items: [
              "Whenever you notice a smell.",
              "Before you go away for a long trip, and again when you return.",
              "After a spare bathroom or utility room has been unused for a while.",
            ],
          },
          {
            type: "p",
            text: "For a home that stays empty for long periods, ask someone to run water in the drains while you are away, or look at our [[holiday home maintenance|/services/holiday-home-maintenance]] service for regular inspections.",
          },
        ],
      },
      {
        heading: "When is the smell not a dry trap?",
        blocks: [
          {
            type: "p",
            text: "Refilling a dry trap should help within minutes. If it does not, or the smell returns, look for these signs:",
          },
          {
            type: "ul",
            items: [
              "The smell comes back soon after you refill the trap, which can mean the trap or the pipe is leaking.",
              "Water drains away slowly or backs up, which points to a blockage in the drain line.",
              "The smell is in several rooms, or comes from drains you use every day, which can point to a blocked or leaking vent or a problem further along the drainage.",
              "There is damp, staining or a musty smell around the drain, the tiles or the ceiling below, which can point to a leak.",
            ],
          },
          {
            type: "p",
            text: "These need a plumber. Our [[plumbing team|/services/plumbing]] traces the cause, and if a leak is involved our [[leak detection service|/services/leak-detection]] finds where the water is going. In an apartment, tell building management as well, because the drainage pipes may be shared with other units.",
          },
        ],
      },
      {
        heading: "Is a floor drain smell dangerous?",
        blocks: [
          {
            type: "p",
            text: "At low levels, sewer gas is mainly an unpleasant smell. The Wisconsin Department of Health Services says low levels of hydrogen sulfide, one of the gases involved, can irritate the eyes and airways, and that symptoms such as headaches, dizziness, drowsiness and nausea are a reason to see a doctor. For high concentrations it advises leaving the building and calling the fire department, which in Dubai means Civil Defence.",
          },
        ],
      },
      {
        heading: "Who is responsible for a smelly drain in a rented home?",
        blocks: [
          {
            type: "p",
            text: "Dubai Law No. 26 of 2007 makes the landlord responsible for maintaining the property unless the contract says otherwise, so check your tenancy contract. Refilling a dry trap in a bathroom you use is a quick job anyone can do, while a leak, a blocked pipe or a shared drainage problem is something to report to the landlord or building management.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why does my floor drain smell even after I pour water in?",
        answer:
          "If the smell returns soon after you refill the trap, the cause may be elsewhere: a trap or pipe that is leaking, a blocked drain line or a blocked vent. A plumber can find out which.",
      },
      {
        question: "What is a floor trap?",
        answer:
          "In Dubai the term is often used for a floor drain, the grated drain in a bathroom, balcony, kitchen or utility room. Under the grate there is a trap, a bend in the pipe that holds water to block drain gas.",
      },
      {
        question: "Can I pour bleach down a smelly floor drain?",
        answer:
          "Plain water is the first thing to try, because the smell often comes from a trap that has dried out and a cleaner does not refill it. If you use a cleaner, use one product at a time, rinse well and never mix bleach with ammonia, as the CDC warns.",
      },
      {
        question: "How do I stop a floor drain smelling in a home I leave empty?",
        answer:
          "Refill the traps before you leave and again when you return. For a long absence, ask someone to run water in the drains while you are away, or arrange regular inspections.",
      },
      {
        question: "Is the smell from a floor drain harmful?",
        answer:
          "At low levels it is mainly a nuisance, but sewer gas can irritate the eyes and airways, and symptoms such as headaches, dizziness or nausea are a reason to ventilate the room and see a doctor. If the smell is overwhelming, leave the building and call Civil Defence.",
      },
      {
        question: "How much does it cost to fix a smelly floor drain in Dubai?",
        answer:
          "It depends on the cause. Refilling a dry trap costs nothing, while clearing a blockage or repairing a leaking pipe is a plumber's job. We confirm the price before any work starts.",
      },
    ],
    sources: [
      {
        label: "Wisconsin Department of Health Services: Air: Sewer Gas",
        url: "https://dhs.wisconsin.gov/air/sewergas.htm",
      },
      {
        label: "U.S. CDC: How to safely clean and sanitize with bleach",
        url: "https://www.cdc.gov/natural-disasters/safety/how-to-safely-clean-and-sanitize-with-bleach.html",
      },
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["drain-cleaning", "plumbing", "leak-detection", "holiday-home-maintenance"],
  },
  {
    slug: "move-out-repairs-dubai",
    author: "maghaz",
    title: "Move-Out Repairs in Dubai: What to Fix Before You Hand Back the Keys",
    metaTitle: "Move-Out Repairs in Dubai: Handover Checklist",
    description:
      "Move-out repairs in Dubai: what to fix, clean and photograph before handing back a rental, and what the tenancy law says about wear and tear.",
    keyword: "move out repair services dubai",
    published: "2026-11-28",
    updated: "2026-11-28",
    readingMinutes: 6,
    image: {
      src: "/images/painting/putty-knife-repairing-damaged-wall-dubai.jpg",
      alt: "Hand smoothing filler onto a wall with a trowel before repainting",
      width: 1600,
      height: 968,
    },
    quickAnswer:
      "Move-out repairs in Dubai are the fixes a tenant makes before handing back a rental so it matches the condition received. Dubai Law No. 26 of 2007 requires tenants to return the property as they received it, apart from ordinary wear and tear, so fill holes, fix leaks and broken fittings, and photograph everything. Your tenancy contract may add terms, so read it first.",
    keyTakeaways: [
      "Article 21 of Dubai Law No. 26 of 2007 requires a tenant to return the property in the condition received, except for ordinary wear and tear.",
      "Your move-in photos and condition report are the best record of what was already there.",
      "Fix damage, not wear: holes, stains, leaks and broken fittings are repairs, while faded paint and light scuffs are usually ordinary wear.",
      "Tenancy contracts can add terms, such as AC servicing or repainting, so read yours before you plan the work.",
      "Book early. Handovers cluster at the end of the month, and a move-out often needs several trades.",
    ],
    sections: [
      {
        heading: "What do you have to repair before moving out of a rental in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Article 21 of Dubai Law No. 26 of 2007 says the tenant must hand the property back in the same condition in which they received it, except for ordinary wear and tear. The law also makes the landlord responsible for maintenance unless the contract says otherwise. So the starting point is your tenancy contract and your move-in condition report: they show what you must put right and what was already there.",
          },
          {
            type: "p",
            text: "The law does not list examples of repairs or wear, so the lists below are a practical guide, not a legal test. If you disagree with your landlord about a repair, Dubai's Rental Disputes Settlement Centre handles tenancy disputes.",
          },
        ],
      },
      {
        heading: "What counts as wear and tear, and what counts as damage?",
        blocks: [
          {
            type: "p",
            text: "Ordinary wear and tear is the gradual ageing that comes from normal living. Damage is something beyond that. As a guide:",
          },
          {
            type: "ul",
            items: [
              "Usually wear and tear: faded paint, light scuffs, slightly worn flooring in walkways and minor marks from everyday use.",
              "Usually damage: holes and gouges in walls, stains, burn marks, cracked tiles and broken handles, hinges or cabinet doors.",
            ],
          },
        ],
      },
      {
        heading: "Which repairs should you check, room by room?",
        blocks: [
          {
            type: "ul",
            items: [
              "Walls and ceilings: fill nail and screw holes, touch up or repaint marks, and note any damp stains so you can report them.",
              "Doors, handles and locks: tighten loose handles, fix doors that stick or will not latch, and make sure every key works and is handed back.",
              "Kitchen: check cabinet doors, hinges and drawers, the taps and sink for leaks, and that any supplied appliances work.",
              "Bathrooms: check taps, showers and the toilet flush for leaks, drains for slow flow or smells, and the sealant and grout for damage.",
              "AC: make sure every unit cools and the filters are clean, and check whether your contract asks for servicing before handover.",
              "Electrical and water heater: replace dead bulbs, check sockets and switches, and make sure the water heater works.",
            ],
          },
          {
            type: "p",
            text: "For marks on the walls, see our guide to [[move out painting in Dubai|/blog/move-out-painting-dubai]]. For smells from a bathroom or balcony drain, see [[floor drain smell in Dubai|/blog/floor-drain-smell-dubai]].",
          },
        ],
      },
      {
        heading: "How do you record the condition before handover?",
        blocks: [
          {
            type: "p",
            text: "Photograph or film every room once the repairs and cleaning are done, and compare the photos with your move-in record. If you did not make one, our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] shows what to look at, and the same list works in reverse. Walk through the property with the landlord or agent where you can, and agree any remaining items in writing.",
          },
        ],
      },
      {
        heading: "When should you book move-out repairs, and who should do them?",
        blocks: [
          {
            type: "p",
            text: "As soon as you know your move-out date. A move-out often needs several trades: painting, plumbing, carpentry, AC and cleaning. Using one team for the lot means one booking and one visit schedule. Our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] service covers these together, and our [[handyman service|/services/handyman]] covers small fixes such as handles, hinges and fittings. For the cleaning side, see our [[move-in and move-out cleaning guide|/blog/move-in-move-out-cleaning-dubai]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Do I have to repair everything before I move out of my Dubai rental?",
        answer:
          "No. The law requires you to return the property in the condition you received it, apart from ordinary wear and tear, so you must put right damage but not normal ageing. Your tenancy contract may add terms, so check it.",
      },
      {
        question: "Can my landlord deduct repair costs from my security deposit?",
        answer:
          "That depends on your tenancy contract and on whether the property is in worse condition than ordinary wear and tear. If you disagree with a deduction, discuss it with your landlord first. Dubai's Rental Disputes Settlement Centre handles disputes you cannot resolve.",
      },
      {
        question: "Should I fix small holes and marks myself?",
        answer:
          "Small nail holes and light marks can often be filled and touched up before handover. A touch-up can show as a patch if the paint has faded or the colour is not an exact match, so repainting the whole wall may look better.",
      },
      {
        question: "Does my AC need servicing before I move out?",
        answer:
          "Some tenancy contracts require AC servicing at handover, so check yours. Either way, make sure every unit cools and has clean filters, and photograph that it works.",
      },
      {
        question: "How early should I book move-out repairs?",
        answer:
          "As soon as you know your move-out date, especially if it falls near the end of the month, when handovers are busiest.",
      },
      {
        question: "Can one company handle painting, plumbing and AC repairs for a move-out?",
        answer:
          "Yes. Our move-in and move-out maintenance covers painting, plumbing, electrical, AC, carpentry and general repairs with one team, so you book once and get a written quote first.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["move-in-move-out-maintenance", "painting", "handyman", "apartment-maintenance"],
  },
  {
    slug: "heavy-rain-home-checklist-dubai",
    author: "maghaz",
    title: "Heavy Rain in Dubai: A Home Checklist for Before and After the Storm",
    metaTitle: "Heavy Rain in Dubai: Your Home Checklist",
    description:
      "Heavy rain home checklist for Dubai: what to check before the storm, how to stay safe during it, and what to inspect after, from drains to sockets.",
    keyword: "heavy rain dubai home checklist",
    published: "2026-12-21",
    updated: "2026-12-21",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/roof-balcony-water-leak-dubai.jpg",
      alt: "Ceiling with water damage and peeling, bubbled paint above a window with a teal curtain",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Before heavy rain in Dubai, clear roof, gutter and balcony drains, close outdoor electrical covers, secure loose items and lift valuables off the floor. During the storm, stay indoors and keep away from windows, floodwater and wet electrics. Afterwards, check ceilings, walls, sockets and AC units for water, photograph any damage and have wet electrics inspected before use.",
    keyTakeaways: [
      "A heavy rain home checklist for Dubai has three parts: prepare drains, doors, electrics and belongings before the storm, stay safe while it rains, and inspect the home once it stops.",
      "Dubai Municipality advises owners and residents to keep the rainwater drains in homes and residential buildings clean and working, and to report rainwater accumulation to its Contact Centre on 800900 or its official WhatsApp service.",
      "The US EPA says that if wet or damp materials are dried within 24 to 48 hours of a leak, in most cases mold will not grow, so drying out quickly after a storm matters.",
      "Never touch wet electrics. Have a qualified electrician inspect any sockets, switches or distribution board that water has reached before they are used again.",
    ],
    sections: [
      {
        heading: "What should a heavy rain home checklist in Dubai include?",
        blocks: [
          {
            type: "p",
            text: "A good home checklist for heavy rain in Dubai covers three moments: the day or two before the storm, the hours while it rains, and the first walk round once it stops.",
          },
          {
            type: "p",
            text: "Rain is rare in Dubai, so most homes are not set up for it, and when it comes it can be heavy. The April 2024 storm showed how quickly water can reach balconies, ground floors and ceilings that had never leaked before. A short checklist, done each time a rain warning is issued, keeps most of that water out.",
          },
          {
            type: "p",
            text: "This checklist is about the home itself: drains, doors, AC units, electrics and belongings. If you want the roof surface checked properly before winter, read our guide to [[roof waterproofing in Dubai|/blog/roof-waterproofing-dubai]]. For the rest of the year, our [[villa maintenance checklist|/blog/villa-maintenance-checklist-dubai]] covers routine jobs.",
          },
        ],
      },
      {
        heading: "What should you do before heavy rain in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Before the rain, make sure water has a clear way out, keep it away from electrics, and move anything valuable out of its path.",
          },
          {
            type: "p",
            text: "Dubai Municipality advises residents to follow the weather bulletins issued by the UAE authorities. Once a rain warning is issued, work through these steps.",
          },
          {
            type: "ol",
            items: [
              "Clear roof drains, gutters and downpipe openings of sand, leaves and plastic. Dubai Municipality advises owners and residents to keep the rainwater drains in homes and residential buildings clean and working. Only go onto a roof with safe access and a proper parapet.",
              "Test each balcony and terrace drain by pouring a bucket of water near it. If it drains slowly, clear it. Move plant pots, mats and storage boxes that sit over the drain or block the flow towards it.",
              "Clean the tracks of sliding balcony doors and check that the small drainage slots at the bottom of the frame are open. Blocked tracks let water spill over the threshold into the room.",
              "For doors at ground level, keep rolled towels or a door flood barrier ready, especially where the floor outside is level with, or higher than, the floor inside.",
              "Look at the AC outdoor units. Check that they sit firmly on their brackets or stands, that nothing loose is stored around them, and that the cover of the isolator switch beside the unit is closed and undamaged. Do not wrap a unit that is still running: it needs airflow.",
              "Close the covers on outdoor sockets, meter boxes and electrical cabinets outside the home, and have any cracked or missing cover replaced. Outdoor sockets and light fittings should be the weatherproof type.",
              "Bring in or tie down loose outdoor furniture, parasols, cushions and anything on the roof or balcony that wind could lift.",
              "Lift valuables, documents, electronics and rugs off the floor in ground-floor rooms and rooms with balcony doors. Move them away from windows and from under any ceiling that has leaked before.",
              "Take a few photos of each room, the ceilings and the outside of the home. They give you a record of the condition before the storm.",
              "Charge phones and a torch, keep a first aid kit to hand, and save Dubai Municipality's Contact Centre number, 800900, for reporting rainwater accumulation.",
            ],
          },
          {
            type: "p",
            text: "If you find a drain that will not clear, damaged waterproofing on a balcony or a socket cover that will not close, get it fixed before the rain rather than after. Our [[waterproofing service|/services/waterproofing]] covers roofs, balconies and terraces.",
          },
        ],
      },
      {
        heading: "What should you do while it is raining?",
        blocks: [
          {
            type: "p",
            text: "While it rains, stay indoors, keep an eye on the places where water gets in, and never deal with electrics if water is near them.",
          },
          {
            type: "ul",
            items: [
              "Stay inside and keep away from glass windows and doors. Do not walk through flowing water outside, and stay away from power lines.",
              "Check balcony doors and ground-floor thresholds every so often. Mop and use towels early, before water spreads under skirting and built-in wardrobes.",
              "If a ceiling starts to drip, put a bucket under it, move furniture and electronics away and protect the floor. Our guide on a [[ceiling water leak in a Dubai apartment|/blog/ceiling-water-leak-dubai-apartment]] explains the next steps.",
              "Unplug devices in damp areas if you can do so from a dry spot, and do not touch exposed wires or electrical equipment that may have been in contact with water.",
              "If water is rising inside the home, switch off the main electrical panel only if you can reach it without standing in water, then move to the highest, safest spot.",
              "If the power goes off while water is in the home, do not switch it back on until a qualified electrician has checked the wiring.",
              "Report rainwater collecting around the home, and related emergencies, to Dubai Municipality's Contact Centre on 800900 or its official WhatsApp service, with the exact location.",
            ],
          },
        ],
      },
      {
        heading: "What should you check after heavy rain?",
        blocks: [
          {
            type: "p",
            text: "After the rain, walk through the whole home, top floor first, and look for water in the ceilings, walls, floors, electrics and AC units.",
          },
          {
            type: "ol",
            items: [
              "Check every ceiling, especially rooms below the roof, a balcony, a terrace or an AC platform. Look for stains, bubbled or peeling paint, cracks in gypsum and any sagging. A sagging ceiling may hold water: keep people out of the room underneath.",
              "Look at the walls around windows, door frames and balcony doors, and along the skirting. Swollen skirting, flaking paint and a damp smell all mean water got in.",
              "Lift rugs and check the bottoms of wardrobes, kitchen cabinets and wooden doors, which soak up water and swell.",
              "Check sockets, switches and cords for water damage, and do not use any that are damaged. If water reached sockets, the distribution board or an outdoor isolator, have a qualified electrician inspect the system before it is used.",
              "If a breaker trips after the rain, do not keep resetting it. Read [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]] and have the circuit checked.",
              "If floodwater reached an AC outdoor unit, leave it switched off until a technician has checked it.",
              "Start drying wet areas straight away: mop up, open windows when the rain has stopped, run fans or the AC, and lift wet rugs and cushions off the floor. The US EPA says that if wet or damp materials are dried within 24 to 48 hours of a leak, in most cases mold will not grow. Anything still wet after two days needs a closer look.",
              "Clear sand and debris that the rain washed into roof drains, balcony drains and door tracks, so they are ready for the next storm.",
              "Look again a few days later. Water can travel through slabs and walls, so a stain may only show once it has had time to spread.",
            ],
          },
        ],
      },
      {
        heading: "How should you photograph and record rain damage?",
        blocks: [
          {
            type: "p",
            text: "Photograph the damage before you clean or move anything, and keep a short written note of what happened and when.",
          },
          {
            type: "ol",
            items: [
              "Take a wide photo of each affected room, then close-ups of every stain, crack, wet patch and damaged item.",
              "Record a short video walking through the home, saying what you see, so the order of rooms is clear.",
              "Note the date, the time you first saw water and where it came in: ceiling, balcony door, window or front door.",
              "Compare with the photos you took before the storm, so you can show what is new.",
              "Keep damaged items until your landlord or insurer has seen them, or ask them first what they need before you throw anything away.",
              "If you rent, send the photos and notes to your landlord or building management in writing as soon as you can.",
            ],
          },
          {
            type: "p",
            text: "A clear record makes it easier to agree who fixes what, and it helps a technician find the source faster.",
          },
        ],
      },
      {
        heading: "When should you call a professional after the storm?",
        blocks: [
          {
            type: "p",
            text: "Call a professional when water has reached the electrics, when a ceiling sags, or when a stain or damp patch keeps growing after the rain has stopped.",
          },
          {
            type: "ul",
            items: [
              "Water got into sockets, switches, the distribution board or an outdoor isolator.",
              "A ceiling is sagging, or gypsum boards have softened or cracked.",
              "A stain keeps spreading days after the rain, which points to trapped water or a hidden leak path.",
              "A balcony or terrace floods into the home in every heavy shower.",
              "A damp, musty smell stays in a room after it has dried out.",
            ],
          },
          {
            type: "p",
            text: "Top Tier Technical Services can trace where the water is getting in with our [[leak detection service|/services/leak-detection]], deal with urgent damage through [[emergency maintenance|/services/emergency-maintenance]], and add drain, balcony and roof checks to a [[villa maintenance plan|/services/villa-maintenance]] so they are done before each rainy season. We work 8 AM to 8 PM, 7 days a week. To book a visit, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should I cover my AC outdoor unit when heavy rain is forecast?",
        answer:
          "No. Outdoor units are designed to sit outside in the rain, and wrapping one that is running blocks the airflow it needs. Make sure it is secure on its bracket and the isolator cover is closed. If floodwater reached the unit, keep it switched off until a technician has checked it.",
      },
      {
        question: "Who should I tell if rain gets into my rented apartment in Dubai?",
        answer:
          "Tell your landlord, or the building management if the water came through a common area such as the roof, in writing and with photos. Do it as soon as you can, because water damage spreads. Your tenancy contract and building rules set out who repairs what.",
      },
      {
        question: "Can I just paint over a ceiling stain after the rain?",
        answer:
          "Not straight away. Paint over a damp ceiling will bubble and the stain will come back. Find and fix where the water is coming from, let the ceiling dry fully, then seal the stain with a stain-blocking primer before repainting.",
      },
      {
        question: "How can I tell if rainwater got inside my walls?",
        answer:
          "Look for bubbling or flaking paint, swollen skirting boards, a white salty residue on the wall and a musty smell. A technician can confirm it with a moisture meter or thermal camera without opening the wall.",
      },
      {
        question: "Why do my doors stick after heavy rain?",
        answer:
          "Wooden doors and frames take up moisture from wet air and water at the threshold, and swell. Many settle again once the home dries out. If a door still sticks after a few dry weeks, see our guide on [[why doors stick and swell in Dubai|/blog/why-doors-stick-swell-dubai]].",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality: Dubai Municipality ready for rainy season",
        url: "https://www.dm.gov.ae/dubai-municipality-ready-for-rainy-season/",
      },
      {
        label: "US EPA: A Brief Guide to Mold, Moisture and Your Home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
    ],
    relatedServiceSlugs: ["waterproofing", "villa-maintenance", "emergency-maintenance", "leak-detection"],
  },
  {
    slug: "leaving-home-empty-holidays-dubai",
    author: "maghaz",
    title: "Pre-Travel Home Checklist for Dubai: Leaving Your Home Empty Over the Holidays",
    metaTitle: "Pre-Travel Home Checklist for Dubai Homes",
    description:
      "A pre-travel home checklist for Dubai: what to switch off, what to leave on, and how to protect water, AC, fridge and security before the holidays.",
    keyword: "pre travel home checklist dubai",
    published: "2026-12-22",
    updated: "2026-12-22",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/water-pressure-valve-gauge-check-dubai.jpg",
      alt: "Hand turning the lever of the main water valve next to a pressure gauge and filter on a wall-mounted water pipe",
      width: 1920,
      height: 1166,
    },
    quickAnswer:
      "Before leaving a Dubai home empty over the holidays, close the main water valve, switch off the water heater, unplug electronics, empty the fridge of perishables, top up floor traps, lock every door and window, and decide whether the AC stays on at a higher setting. When you return, open the water slowly and check for leaks.",
    keyTakeaways: [
      "Water causes the most damage in an empty home, so closing the main valve and switching off the water heater come first.",
      "Leave on only what needs power while you are away, such as the fridge, a timer light or a router for cameras, and unplug the rest.",
      "Floor traps in a closed home can dry out and let in drain smells. Top them up before you leave and again when you get back.",
      "The US EPA advises keeping indoor humidity below 60 percent, ideally 30 to 50 percent, and using air conditioners or dehumidifiers when needed. That is the case for leaving the AC on a higher setting in a home prone to damp.",
      "When you get back, open the water slowly, run every tap, and look under sinks and at ceilings before you unpack.",
    ],
    sections: [
      {
        heading: "What should be on a pre-travel home checklist in Dubai?",
        blocks: [
          {
            type: "p",
            text: "A pre-travel home checklist for Dubai covers six things: water, electricity, the AC, security, the fridge and your plants. Most of it takes under an hour, and doing it in the same order each time means nothing gets forgotten on the last morning.",
          },
          {
            type: "p",
            text: "A fault that gets noticed within hours in an occupied home can run for days in one left empty over the winter holidays. The checklist below is grouped by system, with a short list for the day you come back.",
          },
        ],
      },
      {
        heading: "What should you do about the water before you travel?",
        blocks: [
          {
            type: "p",
            text: "Close the main water valve and switch off the water heater, because a leak in an empty home has nobody to stop it.",
          },
          {
            type: "ol",
            items: [
              "Find the main isolation valve. In many Dubai apartments it is in the kitchen, a utility cupboard or near the water heater. In a villa it is usually where the supply enters the property, and there may be separate valves on the tank outlet. Turn it fully clockwise, then open a tap to confirm the flow stops.",
              "If your villa has a water tank and a pump, closing the inlet alone does not stop water reaching the taps: the tank keeps feeding the house. Close the valve on the tank outlet as well, or switch the pump off, if you know which one it is. If you are not sure, ask a plumber to label the valves before you go.",
              "Switch the water heater off at its isolator switch. There is no point heating a full tank for weeks. If it already shows rust or drips at the base, read our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]] before you leave it.",
              "Close the small valves under the washing machine and dishwasher, if they have their own.",
              "Pour a jug of clean water into every floor drain, including the ones in spare bathrooms, the balcony and the utility room. Traps that dry out let drain smells into a closed home. Our article on [[floor drain smell|/blog/floor-drain-smell-dubai]] explains why this happens.",
            ],
          },
          {
            type: "p",
            text: "Closing the main valve also stops any garden irrigation, so arrange hand watering if the trip is long.",
          },
          {
            type: "p",
            text: "A valve that will not turn, or that drips once closed, is worth fixing before you travel rather than after. A [[plumber|/services/plumbing]] can replace a seized isolation valve in a short visit.",
          },
        ],
      },
      {
        heading: "What electrical items should you switch off, and what should stay on?",
        blocks: [
          {
            type: "p",
            text: "Unplug anything that does not need power while you are away, and leave on only the few things that do.",
          },
          { type: "h3", text: "Switch off or unplug" },
          {
            type: "ul",
            items: [
              "The water heater, at its isolator (see above).",
              "TVs, sound systems, computers, game consoles and their chargers.",
              "Kitchen appliances on the counter: kettle, coffee machine, toaster, microwave.",
              "Irons, hair tools and anything with a heating element.",
              "Extension leads and adaptors, especially older ones or any that have felt warm.",
            ],
          },
          { type: "h3", text: "Leave on" },
          {
            type: "ul",
            items: [
              "The fridge and freezer, if you are keeping anything in them.",
              "The AC, if you decide to leave it running (see the next section).",
              "The internet router, if you use cameras, a smart doorbell or a smart lock.",
              "One or two lamps on plug-in timers, so the home does not sit dark every evening.",
            ],
          },
          {
            type: "p",
            text: "Do not switch off the main breaker if the fridge or AC needs to stay on. If a breaker in your distribution board has been tripping recently, have it looked at before you go: a trip while you are away can switch off the fridge for days. Our article on [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]] covers the common causes.",
          },
        ],
      },
      {
        heading: "Should you leave the AC on while you are away?",
        blocks: [
          {
            type: "p",
            text: "For a short trip in the cooler months you can switch the AC off; leave it on at a higher setting if your home has had damp, mould or musty smells before.",
          },
          {
            type: "p",
            text: "A closed home with no air moving can hold moisture, particularly in bathrooms without windows and in wardrobes against outside walls, and damp air is what turns a flat musty and lets mould grow. The US EPA advises keeping indoor humidity below 60 percent, ideally between 30 and 50 percent, and using air conditioners or dehumidifiers when needed. That is why some owners leave the AC running a few degrees warmer than they normally would: it keeps air moving and takes some moisture out, without cooling an empty home to living temperature. Some units have a dry or dehumidify mode, which does the same job.",
          },
          { type: "p", text: "Whichever you choose, before you leave:" },
          {
            type: "ol",
            items: [
              "Clean or replace the filters, so the unit is not pulling air through dust for weeks.",
              "Check that water from the drain pipe is flowing freely and there are no drips from the indoor unit. A blocked drain on a unit left running can overflow onto walls and floors while you are away. Our guide to [[a split AC leaking water|/blog/split-ac-leaking-water-indoor-unit]] shows what to look for.",
              "Close curtains or blinds on sun-facing windows to reduce the heat the AC has to deal with.",
              "If you switch the AC off, leave interior doors open so air can move between rooms.",
            ],
          },
          {
            type: "p",
            text: "If an indoor unit has been dripping or smelling, book [[AC maintenance and repair|/services/ac-maintenance-repair]] before you travel rather than leaving it to run unattended.",
          },
        ],
      },
      {
        heading: "How do you keep an empty home secure over the holidays?",
        blocks: [
          {
            type: "p",
            text: "Lock every entry point, make the home look lived in, and make sure one trusted person knows you are away.",
          },
          {
            type: "ol",
            items: [
              "Lock the front door, balcony doors, windows and any door to a garden or roof terrace. Sliding doors are often the ones left on the latch.",
              "Set lamps on timers rather than leaving lights on all day.",
              "Pause regular deliveries, such as drinking water and newspapers, and ask a neighbour or building security to collect anything left at the door.",
              "Tell building management or your security guard the dates you are away, and who, if anyone, has permission to enter.",
              "Leave a spare key with one person you trust, not under a mat or in a meter cupboard.",
              "Keep travel photos off social media until you are home.",
            ],
          },
          {
            type: "p",
            text: "If you have just moved in and do not know who else holds keys, our article on [[changing the locks when you move into a new home|/blog/change-locks-moving-into-new-home-dubai]] explains your options.",
          },
        ],
      },
      {
        heading: "What should you do with the fridge, bins and appliances?",
        blocks: [
          {
            type: "p",
            text: "Empty the fridge of anything that will spoil, empty every bin, and leave appliances dry and open.",
          },
          {
            type: "ul",
            items: [
              "Use up or throw away milk, fresh food and leftovers. Keep only long-life items and frozen food.",
              "If you switch the fridge off completely, empty it, wipe it dry and prop the door open so mould and smells do not build up inside.",
              "If you keep the freezer running, put a cup of frozen water in it with a coin on top. If the coin has sunk to the bottom when you get back, the power went off long enough for the ice to melt.",
              "Empty kitchen and bathroom bins, and take the rubbish out on your way out.",
              "Run the dishwasher and washing machine empty or unload them, then leave their doors open to dry.",
            ],
          },
        ],
      },
      {
        heading: "How do you look after plants while you travel?",
        blocks: [
          {
            type: "p",
            text: "Water indoor plants well, move them out of direct sun, and arrange help for anything that will not last the trip.",
          },
          {
            type: "ul",
            items: [
              "Group indoor plants together out of direct sun, so they dry out more slowly.",
              "Stand pots in trays of water, or use self-watering spikes, for trips of a week or two.",
              "Ask a neighbour or friend to water balcony and garden plants if the trip is longer, or if you have closed the main valve and the irrigation with it.",
            ],
          },
        ],
      },
      {
        heading: "What should you check when you get back?",
        blocks: [
          {
            type: "p",
            text: "Open the water slowly, run every tap, and look for signs of a leak before you unpack.",
          },
          {
            type: "ol",
            items: [
              "Look at ceilings, walls and floors near bathrooms, the kitchen and the water heater for stains or damp patches before turning anything on.",
              "If you find a leak, stop it and dry the wet area quickly. The US EPA says that if damp materials are dried within 24 to 48 hours of a leak, in most cases mould will not grow.",
              "Open the main valve slowly, then open each tap and shower for a minute to clear water that has been standing in the pipes.",
              "Pour water into every floor drain to refill the traps.",
              "Switch the water heater back on and give it time to heat up before you shower.",
              "Check the fridge, and the coin in the freezer cup.",
              "Switch the AC on, and watch the indoor units for drips in the first hour.",
              "Open windows for a short while to air the home.",
            ],
          },
          {
            type: "p",
            text: "If you find a stain, a smell that does not go after the floor traps are refilled, or a unit that will not start, get it looked at before it gets worse. For a villa, these checks fit neatly into a regular [[villa maintenance checklist|/blog/villa-maintenance-checklist-dubai]].",
          },
        ],
      },
      {
        heading: "Can someone check the property while you are away?",
        blocks: [
          {
            type: "p",
            text: "Yes: a neighbour or friend can do a quick walk-through, and for a longer trip a maintenance company can do the pre-travel checks for you.",
          },
          {
            type: "p",
            text: "Top Tier Technical Services can label and test your valves, check the water heater and AC drains, and look over the electrics before you leave, through our [[villa maintenance|/services/villa-maintenance]] and [[apartment maintenance|/services/apartment-maintenance]] services. Our team works 8 AM to 8 PM, 7 days a week. [[Contact us|/contact]] with your travel dates and the type of home, and we will tell you what we can check.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should I turn off the main electricity breaker before going on holiday?",
        answer:
          "Only if nothing needs power while you are away. If you are keeping the fridge, freezer, AC, router or timer lights on, leave the main breaker on and switch off or unplug individual items instead.",
      },
      {
        question: "Is it safe to leave the water heater on while I travel?",
        answer:
          "There is no benefit in heating water nobody will use, so switch it off at its isolator. It takes a while to reheat when you get back, so turn it on as soon as you arrive.",
      },
      {
        question: "Why does my home smell of drains after a holiday?",
        answer:
          "The water in floor traps that nobody uses can dry out, letting drain gas into the room. Refilling them with clean water usually stops it. If the smell comes back, a plumber should check for a blockage or a vent problem.",
      },
      {
        question: "Should I tell my landlord or building management that I am travelling?",
        answer:
          "It helps to tell building management and security your dates and who may enter. If the building needs access for an emergency such as a leak from the flat above, they then know whom to call.",
      },
      {
        question: "Do I need to close the main water valve for a weekend away?",
        answer:
          "It is a good habit for any trip, but most important for trips of a week or more. Closing it takes a minute and limits any leak to the water already in the pipes.",
      },
    ],
    sources: [
      {
        label: "US EPA: A Brief Guide to Mold, Moisture and Your Home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
    ],
    relatedServiceSlugs: ["villa-maintenance", "apartment-maintenance", "plumbing", "ac-maintenance-repair"],
  },
  {
    slug: "damp-condensation-mould-dubai-apartment",
    author: "maghaz",
    title: "Damp, Condensation and Mould in Dubai Apartments: Causes and Fixes",
    metaTitle: "Mould in a Dubai Apartment: Causes and Fixes",
    description:
      "Mould in your apartment in Dubai? Tell condensation from a leak or damp, what you can clean yourself, when to call a pro and how to stop it returning.",
    keyword: "mold in apartment dubai",
    published: "2026-12-23",
    updated: "2026-12-23",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/ceiling-leak-stain-damage-dubai.jpg",
      alt: "Brown water stain with flaking, bubbled paint on a white apartment ceiling next to a cornice",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Mould in an apartment in Dubai always comes from moisture: condensation where cold AC air meets warm, humid air, a leak from pipes, an AC drain or the unit above, or damp coming through walls and roofs. Clean small patches with detergent and water, find and fix the moisture source, then repaint with mould-resistant paint.",
    keyTakeaways: [
      "The U.S. EPA says the key to mould control is moisture control: cleaning without fixing the source only buys time.",
      "Condensation forms on cold surfaces such as AC diffusers, ducts and pipes; a leak or penetrating damp shows up regardless of how you use the AC.",
      "The EPA says you can usually clean mould yourself if the patch is smaller than about 10 square feet, roughly 3 by 3 feet.",
      "The EPA advises keeping indoor relative humidity below 60%, ideally between 30% and 50%.",
      "WHO links damp and mould in buildings to more respiratory symptoms, allergies and asthma.",
    ],
    sections: [
      {
        heading: "What causes mould in an apartment in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Mould in an apartment in Dubai grows wherever a surface stays damp, so the real question is where the water comes from. The U.S. Environmental Protection Agency (EPA) puts it simply: the key to mould control is moisture control.",
          },
          {
            type: "p",
            text: "In practice the moisture has one of three sources: condensation from the air inside the flat, a leak from a pipe, drain or the unit above, or damp coming in through the building itself. Each needs a different fix, which is why scrubbing the black spots and repainting rarely works for long.",
          },
          {
            type: "p",
            text: "It is worth dealing with early. The World Health Organization's guidelines on dampness and mould link damp buildings to increased respiratory symptoms, allergies and asthma, and WHO says the most important way to avoid these effects is to prevent persistent dampness and microbial growth on indoor surfaces and inside the building structure.",
          },
        ],
      },
      {
        heading: "Is it condensation, a leak or damp?",
        blocks: [
          {
            type: "p",
            text: "You can usually tell condensation from a leak or damp by where the patch is, when it gets worse and whether the surface is cold. Compare what you see with this list.",
          },
          {
            type: "ul",
            items: [
              "Condensation: droplets or a fine film on cold surfaces such as AC diffusers, the ceiling around them, ducts, copper pipes and the corners of rooms near AC outlets. Mould spreads in spots over a wide area rather than from one point, and it gets worse when the AC runs hard and the air is humid.",
              "Plumbing or AC drain leak: a patch that spreads out from one point, often with a brown tide mark, near a bathroom, kitchen, AC unit or the flat above. It grows whatever the weather and may get worse after someone showers or runs a machine.",
              "Penetrating damp: water coming in from outside through a roof, terrace, balcony, cracked render or a badly sealed window frame. It appears on outside walls or top-floor ceilings and gets worse after rain or after the building's facade is washed.",
              "Rising damp: moisture drawn up from the ground into walls. It is rare above the ground floor; in an apartment it is mostly a concern for ground-floor units and podium levels, with a damp band and salt marks along the bottom of the wall.",
            ],
          },
          {
            type: "p",
            text: "If you are still unsure, try this simple check:",
          },
          {
            type: "ol",
            items: [
              "Clean and dry the patch completely, then mark its edge lightly with a pencil.",
              "Tape a square of cling film or foil tightly over part of the wall and leave it for a day or two.",
              "If moisture forms on the room side of the film, the problem is condensation in the air. If the wall underneath is wet, the water is coming from inside the wall.",
              "Watch the pencil line. A patch that keeps growing beyond it, especially without heavy AC use, points to a leak or damp.",
            ],
          },
          {
            type: "p",
            text: "A leak from the flat above needs a different first response. Our guide to [[water leaking from the ceiling in a Dubai apartment|/blog/ceiling-water-leak-dubai-apartment]] covers what to do and who to tell.",
          },
        ],
      },
      {
        heading: "Why do Dubai apartments get so much condensation?",
        blocks: [
          {
            type: "p",
            text: "Dubai apartments get condensation because AC keeps indoor surfaces cold while the air around them, from outside, cooking or showers, is warm and humid. When humid air touches a surface colder than its dew point, the water in it turns into droplets.",
          },
          { type: "p", text: "The usual trouble spots are:" },
          {
            type: "ul",
            items: [
              "AC diffusers and grilles: very cold air leaves the diffuser and chills the surrounding ceiling. Warm air in the room, or humid air leaking into the ceiling void, condenses there, and mould often appears as a dark ring around the vent.",
              "Ducts and refrigerant pipes: where insulation is torn, missing or poorly sealed, condensation forms on the duct or pipe and drips onto the ceiling board below. This is easy to mistake for a pipe leak.",
              "AC drains: the indoor unit removes water from the air and sends it down a drain. If the drain is blocked, sagging or disconnected, that water soaks into the ceiling or wall. Our guide to [[a split AC leaking water indoors|/blog/split-ac-leaking-water-indoor-unit]] explains the causes and fixes.",
              "Bathrooms without a working extract fan: many apartment bathrooms have no window, so the fan is the only way out for shower steam. A fan that is dead, clogged with dust or barely moving air leaves the ceiling, grout and silicone wet for hours.",
              "Kitchens and laundry: cooking without the hood on, and drying clothes indoors, add a lot of water to the air.",
              "Closed-up flats: an apartment left shut for weeks in the humid months with the AC off can get damp and musty, especially in wardrobes and behind furniture against outside walls.",
            ],
          },
        ],
      },
      {
        heading: "What mould can you safely clean yourself?",
        blocks: [
          {
            type: "p",
            text: "You can usually clean small patches of mould on hard surfaces yourself: the EPA says that if the mouldy area is less than about 10 square feet, roughly a 3 by 3 foot patch, in most cases you can handle the job yourself.",
          },
          {
            type: "ol",
            items: [
              "Find and stop the source of moisture first, or the mould will be back.",
              "Wear rubber gloves and avoid breathing in the dust or spores; open a window or run the extract fan.",
              "Scrub mould off hard surfaces such as tiles, glass, sealed paintwork and metal grilles with detergent and water, as the EPA advises.",
              "Dry the surface completely. The EPA notes that in most cases mould will not grow if damp materials are dried within 24 to 48 hours.",
              "Bag up and throw away mouldy porous items you cannot clean properly. The EPA warns that absorbent or porous materials may need to be thrown away, because mould can grow into their gaps and be impossible to remove completely.",
            ],
          },
          {
            type: "p",
            text: "Do not paint or caulk over mould. The EPA says to clean the mould and dry the surface before painting, because paint applied over mouldy surfaces is likely to peel.",
          },
        ],
      },
      {
        heading: "When should you call for leak detection or waterproofing?",
        blocks: [
          {
            type: "p",
            text: "Call a professional when the moisture is coming from inside the wall, floor or ceiling, or when the mould is too large or keeps coming back. Book a check if:",
          },
          {
            type: "ul",
            items: [
              "The mould covers more than about 10 square feet. The EPA points people to its professional remediation guidance for larger areas and for extensive water damage.",
              "The wall underneath the film test was wet, or the patch keeps spreading from one point.",
              "There is mould or damp beside a shower, bath or kitchen sink, or on the ceiling below the flat above.",
              "Tiles sound hollow, grout keeps cracking, or a damp patch appears in the room next to a bathroom.",
              "Damp appears on an outside wall or top-floor ceiling after rain.",
              "Mould returns within weeks of a thorough clean.",
            ],
          },
          {
            type: "p",
            text: "Hidden pipe leaks need [[leak detection|/services/leak-detection]] before anyone opens a wall; see how plumbers find [[hidden water leaks without breaking walls|/blog/water-leak-detection-hidden-leaks-dubai]]. Water coming through a bathroom floor, roof, terrace or balcony needs [[waterproofing|/services/waterproofing]], and our [[bathroom waterproofing guide|/blog/bathroom-waterproofing-dubai]] covers the signs. If the cause is the AC, our [[AC maintenance and repair|/services/ac-maintenance-repair]] technicians can clear the drain, repair duct and pipe insulation and check the diffusers. If you rent, report the problem to your landlord or building management before arranging work.",
          },
        ],
      },
      {
        heading: "How do you stop mould coming back?",
        blocks: [
          {
            type: "p",
            text: "Mould stays away when the surface stays dry, so fix the cause, control humidity, and only then repaint.",
          },
          {
            type: "ul",
            items: [
              "Keep indoor humidity in check. The EPA advises keeping relative humidity below 60%, ideally between 30% and 50%. A cheap humidity meter tells you where you stand.",
              "Run the bathroom fan or open the window when showering, as the EPA suggests, and leave the fan running for a while afterwards. Get a dead or weak extract fan repaired.",
              "Use the cooker hood when cooking, and avoid drying laundry indoors without ventilation.",
              "Keep the AC serviced so the drain is flushed and the insulation on ducts and pipes stays intact.",
              "Leave a gap between furniture and outside walls, and keep wardrobe doors open now and then so air can move.",
            ],
          },
          {
            type: "p",
            text: "Repaint only after the cause is fixed and the wall or ceiling is clean and fully dry. In bathrooms, kitchens and around [[AC vents|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]], a mould-resistant paint helps the surface resist new spots, but it will not stop mould if the moisture is still there. Our [[painting service|/services/painting]] can prepare and repaint the area once the repair is done.",
          },
          {
            type: "p",
            text: "Top Tier Technical Services works across Dubai from 8 AM to 8 PM, 7 days a week. If you are not sure what is causing the mould in your apartment, [[contact us|/contact]] and a technician will check the source before recommending any work.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is mold in an apartment in Dubai a health risk?",
        answer:
          "It can be. WHO's guidelines on dampness and mould link damp, mouldy buildings to more respiratory symptoms, allergies and asthma, and to effects on the immune system. WHO notes that rising rates of asthma and allergies mean more people are susceptible, so clean small patches promptly and fix the moisture source.",
      },
      {
        question: "Why is there mould around my AC vents?",
        answer:
          "The diffuser blows very cold air that chills the ceiling around it. When warm, humid air reaches that cold surface, it condenses and mould grows. Check the duct insulation, the seal around the diffuser and the AC settings.",
      },
      {
        question: "Will a dehumidifier help?",
        answer:
          "It can, in rooms that stay humid, such as a windowless bathroom, a laundry room or a flat left shut up. Use a humidity meter and aim for the EPA's range of 30% to 50%. It will not fix a leak, so rule that out first.",
      },
      {
        question: "Does mould-resistant paint stop mould?",
        answer:
          "It helps the paint surface resist mould, but it does not deal with moisture. If the wall is wet from a leak or condensation, mould will come back. The EPA advises against painting over mould: clean it and dry the surface first.",
      },
      {
        question: "Can mould grow behind tiles or inside a false ceiling?",
        answer:
          "Yes. Mould can grow wherever materials stay damp, including the back of gypsum board and the void above a false ceiling. A musty smell with no visible mould is a reason to have the area checked.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA: A brief guide to mold, moisture and your home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "U.S. EPA: What are the basic mold cleanup steps?",
        url: "https://www.epa.gov/mold/what-are-basic-mold-cleanup-steps",
      },
      {
        label: "U.S. EPA: Mold cleanup in your home",
        url: "https://www.epa.gov/mold/mold-cleanup-your-home",
      },
      {
        label: "World Health Organization: WHO guidelines for indoor air quality: dampness and mould",
        url: "https://www.who.int/publications/i/item/9789289041683",
      },
    ],
    relatedServiceSlugs: ["waterproofing", "ac-maintenance-repair", "leak-detection", "painting"],
  },
  {
    slug: "holiday-home-turnaround-checklist-dubai",
    author: "maghaz",
    title: "Holiday Home Maintenance in Dubai: A Between-Guest Checklist",
    metaTitle: "Holiday Home Maintenance Checklist, Dubai",
    description:
      "Holiday home maintenance in Dubai: a between-guest checklist for AC, water heater, taps, lights, locks, appliances and balcony, plus what to log each time.",
    keyword: "holiday home maintenance dubai",
    published: "2026-12-24",
    updated: "2026-12-24",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/holiday-home-balcony-sea-view-dubai.jpg",
      alt: "Holiday apartment living room with a lit floor lamp and curtains, and an open glass door onto a balcony with a white chair, a small table and a glass railing overlooking the sea",
      width: 1920,
      height: 1375,
    },
    quickAnswer:
      "Between guests, run the AC on Cool and check its drain, switch the water heater on and look for drips, run every tap and flush every toilet, test the lights, sockets and smoke detectors, try every lock, start each appliance and check the balcony drain. Log what you found, and leave deeper checks to a monthly visit.",
    keyTakeaways: [
      "A turnaround maintenance check is a separate pass from cleaning: someone tests that things work, not that they look clean.",
      "The faults guests notice first are AC that doesn't cool, no hot water, slow drains, dead bulbs and locks that won't open.",
      "Run water into every drain and flush every toilet, because traps dry out while a unit stands empty.",
      "Log each check with the date, what was found and what was fixed, so repeat faults show up early.",
      "Smoke detector tests, filter cleaning in appliances, leak checks under sinks and sealant checks fit a monthly schedule rather than every turnaround.",
    ],
    sections: [
      {
        heading: "What does holiday home maintenance in Dubai involve between guests?",
        blocks: [
          {
            type: "p",
            text: "Holiday home maintenance in Dubai between guests is a short, fixed walk-through that tests every system a guest will use, so faults are found before check-in instead of in a review. It is not the same job as cleaning. A cleaner checks that a room looks right; a maintenance check makes sure the AC cools, the water runs hot, the doors lock and the appliances start.",
          },
          {
            type: "p",
            text: "The checklist below runs system by system, in the order most people walk a unit: AC first (so it has time to cool the rooms while you work), then water, electrics, locks, appliances and outside space. It suits an apartment or a villa, and the same list can be handed to a host, a property manager or a technician. For what a full clean covers, see [[what deep cleaning includes|/blog/deep-cleaning-dubai-what-included]].",
          },
          {
            type: "p",
            text: "If the unit is licensed as a holiday home, check the Department of Economy and Tourism's current standards for the safety items it must have. This article covers keeping things working, not licensing.",
          },
        ],
      },
      {
        heading: "What should you check on the AC between guests?",
        blocks: [
          {
            type: "p",
            text: "Switch every AC unit on as soon as you arrive and confirm each one blows cold air and drains properly.",
          },
          {
            type: "ol",
            items: [
              "Set each unit to Cool at a normal setting and check the remote or thermostat responds. Replace weak remote batteries now rather than after a guest calls.",
              "After a few minutes, hold your hand at the outlet: the air should be noticeably cold and the airflow even.",
              "Open the front panel and look at the filter. If it is grey with dust, clean it. Our guide to [[AC vents and ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]] explains what you can clean yourself and what needs a technician.",
              "Check below the indoor unit and along the wall for drips or stains, which point to a blocked condensate drain.",
              "Where you can reach it safely, check the drain outlet outside or on the balcony is running and not blocked.",
              "Listen for rattles, clicks or a fan that runs without cooling, and note them in the log.",
            ],
          },
          {
            type: "p",
            text: "A unit that won't cool, leaks or smells musty needs more than a filter rinse. Our [[AC cleaning service|/services/ac-cleaning]] cleans the coil, fan and drain so the unit stays reliable through a busy season.",
          },
        ],
      },
      {
        heading: "How do you check the water heater, taps and toilets?",
        blocks: [
          {
            type: "p",
            text: "Turn the water heater on early, then run every tap, shower and toilet once so you see leaks, slow drains and dry traps before a guest does.",
          },
          {
            type: "ol",
            items: [
              "If the water heater was switched off between stays, switch it on first so it has time to heat. Check the heater and its valves for drips or rust marks.",
              "Run hot and cold at every basin, sink and shower. Hot water should arrive at each one; weak flow often means a scaled aerator or shower head.",
              "Watch each basin, shower and sink drain away. Standing water means a blockage starting.",
              "Run water into every floor drain for a few seconds. In an empty unit the trap dries out and lets drain smells in; see [[why floor drains smell|/blog/floor-drain-smell-dubai]].",
              "Flush every toilet, then check it stops filling. A cistern that keeps running wastes water and is often a worn flush valve or fill valve.",
              "Look at the floor around each toilet and under the sinks for water.",
              "Try the bidet spray and any mixer that guests use, since these are easy to miss.",
            ],
          },
          {
            type: "p",
            text: "If there is no hot water, or the heater trips the breaker, it needs a technician. See our [[water heater repair and maintenance|/services/water-heater]] page.",
          },
        ],
      },
      {
        heading: "Which electrical checks matter before each check-in?",
        blocks: [
          {
            type: "p",
            text: "Switch every light on, test the sockets guests will use, and press the test button on each smoke detector you can reach.",
          },
          {
            type: "ul",
            items: [
              "Lights: every ceiling light, lamp, mirror light and balcony light. Replace dead bulbs and note any that flicker.",
              "Sockets: bedside sockets, desk and kitchen sockets, and any USB outlets. A phone charger is a quick tester.",
              "Switches and dimmers: loose, cracked or hot to the touch means an electrician should look at it.",
              "Distribution board: check that nothing has tripped. A breaker that trips again after a reset is a fault to report, not to keep resetting.",
              "Smoke detectors: press the test button and listen for the alarm. Replace the battery if it chirps or the test is weak.",
              "Safety equipment: check that anything the unit provides, such as a fire extinguisher, fire blanket or first aid kit, is in place and has not been used.",
            ],
          },
        ],
      },
      {
        heading: "How do you check door locks and smart locks?",
        blocks: [
          {
            type: "p",
            text: "Lock and unlock every door from both sides, and on a smart lock check the battery and the backup way in.",
          },
          {
            type: "ol",
            items: [
              "Open and lock the main door with the key and, if fitted, the code, card or app. The bolt should move fully without lifting or pushing the door.",
              "Check the smart lock's battery level and replace batteries before they run low. Guests can't be left outside with a flat lock.",
              "Confirm the backup key or mechanical override works and is stored where your team can reach it.",
              "Reset or expire the previous guest's access code.",
              "Lock and unlock the balcony door, bedroom and bathroom doors. A bathroom lock that sticks can trap a guest.",
              "Check door closers, hinges and handles for looseness, and that windows and sliding doors close and latch.",
            ],
          },
          {
            type: "p",
            text: "Loose handles, sticking latches and worn cylinders are small jobs for our [[handyman team|/services/handyman]], usually done in the same visit as other repairs.",
          },
        ],
      },
      {
        heading: "What appliance checks should you do between guests?",
        blocks: [
          {
            type: "p",
            text: "Start each appliance briefly and look at the parts that wear out with heavy use: seals, filters, knobs and doors.",
          },
          {
            type: "ul",
            items: [
              "Fridge and freezer: cold inside, door seals closing all the way round, no water pooling underneath.",
              "Hob and oven: each burner or zone lights or heats, the oven heats and its light works, knobs are firm.",
              "Microwave, kettle and coffee machine: each one powers on and the door or lid closes properly.",
              "Washing machine and dishwasher: the door seal is intact, the door locks, and nothing is left in the drum or filter.",
              "Extractor hood and bathroom fans: they run, and the fan is not unusually noisy.",
              "TV and Wi-Fi router: both power on and the remote works. These are not maintenance items, but they are among the first things guests try.",
            ],
          },
        ],
      },
      {
        heading: "What should you check on the balcony and pool?",
        blocks: [
          {
            type: "p",
            text: "Check that outside space is safe and drains freely; leave pool water testing to the pool routine.",
          },
          {
            type: "ul",
            items: [
              "Balcony drain: clear sand, leaves and litter so rain and AC water can run away.",
              "Railings and glass panels: firm, with no loose fixings or cracked glass.",
              "Sliding door track: free of sand so the door runs smoothly and locks.",
              "Outdoor furniture: no broken chairs or wobbly tables, and nothing light enough to blow off the balcony.",
              "Pool, if there is one: the water looks clear, the pump is running and any gate or cover closes. Use our [[villa pool maintenance checklist|/blog/pool-maintenance-checklist-dubai-villa]] for testing and cleaning.",
            ],
          },
        ],
      },
      {
        heading: "What should you log after every turnaround?",
        blocks: [
          {
            type: "p",
            text: "Log enough to show what was checked, what was wrong and what was done, so a pattern shows up before it becomes a complaint.",
          },
          {
            type: "ul",
            items: [
              "The date, the unit and who did the check.",
              "Each fault found, with a photo, and whether it was fixed on the spot or needs a technician.",
              "Consumables replaced: bulbs, remote and lock batteries, smoke detector batteries.",
              "Anything guests reported during their stay, even if it seemed fine on the day.",
              "The next date for each monthly task below.",
            ],
          },
          {
            type: "p",
            text: "A shared spreadsheet or a form on a phone is enough. When the same AC unit leaks twice in a month, or the same toilet keeps running, the log tells you it is time for a proper repair rather than another quick fix.",
          },
        ],
      },
      {
        heading: "Which tasks belong on a monthly schedule instead?",
        blocks: [
          {
            type: "p",
            text: "Anything that takes longer than a few minutes, or only changes slowly, fits a monthly visit better than a busy turnaround.",
          },
          {
            type: "ul",
            items: [
              "Test every smoke detector, including ones that need a ladder.",
              "Look under sinks, behind toilets and around the water heater with a torch for slow leaks, damp or corrosion.",
              "Check the sealant around showers, baths and basins for gaps or black mould.",
              "Clean washing machine, dishwasher and extractor hood filters.",
              "Descale aerators and shower heads where flow has dropped.",
              "Tighten loose fittings: towel rails, curtain rails, cabinet hinges and handles.",
              "Clean or check AC filters on every unit, including rooms that were not used.",
              "Run water in all drains and flush toilets if the unit has been empty for weeks.",
            ],
          },
          {
            type: "p",
            text: "Professional AC cleaning, water heater servicing and pool equipment checks sit on a longer cycle again. Our [[holiday home maintenance service|/services/holiday-home-maintenance]] can take on the monthly visits, and a [[maintenance contract|/maintenance-contracts]] keeps them scheduled across several units.",
          },
          {
            type: "p",
            text: "If you manage a holiday home from abroad or have more units than time, Top Tier Technical Services can group the repairs from your log into one visit. [[Contact us|/contact]] with your booking gaps and the faults you have logged.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Should the cleaning team do the maintenance checks?",
        answer:
          "They can do the quick ones, such as trying lights, running taps and noting drips, if they have a written list. Faults should be passed to someone who can fix them, and electrical, AC and water heater problems need a technician.",
      },
      {
        question: "How do you look after a holiday home that stays empty for weeks?",
        answer:
          "Visit at least once between long gaps to run the taps, flush the toilets, run water into floor drains, start the AC and check for leaks. Before the next guest arrives, do the full turnaround check, because faults can develop while nobody is there.",
      },
      {
        question: "What spare items should a holiday home keep?",
        answer:
          "Keep spare bulbs for each fitting, batteries for remotes, smoke detectors and the smart lock, a spare key in a secure place, and a few basic tools. That lets most small faults be fixed during the turnaround.",
      },
      {
        question: "What should I do if a guest reports a fault mid-stay?",
        answer:
          "Ask for a photo or a short video, check the log to see whether it has happened before, and arrange a repair at a time that suits the guest. Record it, so the next turnaround check confirms it is fixed.",
      },
      {
        question: "Which turnaround faults need a professional rather than a quick fix?",
        answer:
          "AC units that don't cool or keep leaking, no hot water, breakers that trip again after a reset, hot or cracked sockets and switches, and leaks you can't trace. These are safety or damage risks, not jobs to patch between guests.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["holiday-home-maintenance", "deep-cleaning", "ac-cleaning", "handyman"],
  },
  {
    slug: "year-end-landlord-maintenance-checklist-dubai",
    author: "maghaz",
    title: "Year-End Landlord Maintenance Checklist for Dubai",
    description:
      "A year-end landlord maintenance checklist for Dubai: what to inspect in occupied units, how to plan next year by season, records to keep and tenant access.",
    keyword: "landlord maintenance checklist dubai",
    published: "2026-12-25",
    updated: "2026-12-25",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/property-agent-tablet-inspecting-empty-room-dubai.jpg",
      alt: "Man in a suit holding a tablet and looking up at the ceiling while inspecting a room",
      width: 1600,
      height: 1066,
    },
    quickAnswer:
      "Once a year, a Dubai landlord should inspect each occupied unit: service the AC, check the water heater, the waterproofing and sealant in wet areas, the electrical distribution board and the smoke detectors, and, in a villa, the water tank. Then plan next year's work by season, keep dated photos and invoices, and agree access with the tenant.",
    keyTakeaways: [
      "A yearly inspection of an occupied unit covers the AC, water heater, wet-area waterproofing and sealant, electrical distribution board, smoke detectors and, in villas, the water tank.",
      "Under Article 16 of Dubai Law No. 26 of 2007, the landlord is responsible for the property's maintenance works and for repairing any defect or damage, unless the landlord and tenant have agreed otherwise.",
      "Article 19 of the same law says the tenant may not carry out maintenance works without the landlord's permission.",
      "Plan the next year around Dubai's seasons: AC work before the summer heat, roofs, terraces and drains before the rainy months.",
      "Dated photos, invoices and service reports for each unit make repairs, renewals and handovers easier to settle.",
    ],
    sections: [
      {
        heading: "Why should Dubai landlords do a year-end maintenance review?",
        blocks: [
          {
            type: "p",
            text: "A year-end review lets you catch small faults in an occupied unit before they become expensive repairs or tenant complaints. This landlord maintenance checklist in Dubai is for owners of apartments and villas that are let and lived in, not empty units between tenancies. If you are preparing a unit for a new tenant, our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] and our guide to [[move-out repairs|/blog/move-out-repairs-dubai]] cover that stage.",
          },
          {
            type: "p",
            text: "Tenants often live with a slow drain, a weak AC or a cracked bead of sealant without reporting it. A single planned visit once a year shows you the real condition of the unit, gives you a list of jobs to schedule, and starts next year's records with a clear baseline.",
          },
        ],
      },
      {
        heading: "What should a yearly inspection of an occupied unit cover?",
        blocks: [
          {
            type: "p",
            text: "Cover the systems that fail quietly and cause the most damage when they do: cooling, hot water, wet areas, electrics and fire detection, plus the water tank in a villa.",
          },
          { type: "h3", text: "AC units" },
          {
            type: "p",
            text: "Have every indoor and outdoor unit serviced, with the coils, filters and condensate drains cleaned and checked. Ask the technician to note anything that is wearing out, such as a noisy fan or a unit that struggles to reach the set temperature, so you can budget for it before summer. Our [[AC maintenance and repair team|/services/ac-maintenance-repair]] can do this as part of the visit.",
          },
          { type: "h3", text: "Water heater" },
          {
            type: "p",
            text: "Look for rust or drips at the base and around the fittings, check that the safety valve is not leaking, and ask the tenant whether the hot water has become slower or less hot. Note the age and brand of the heater, so a replacement can be planned rather than forced on you by a failure.",
          },
          { type: "h3", text: "Waterproofing and sealant in wet areas" },
          {
            type: "ul",
            items: [
              "Silicone sealant around showers, bathtubs, basins and kitchen worktops: look for black mould, gaps or sealant that has lifted.",
              "Grout in shower areas: look for cracks or missing sections.",
              "Ceilings and walls next to bathrooms: look for stains, bubbling paint or damp patches.",
              "Floor drains: run water and check it drains away quickly.",
              "Balconies and, in villas, the roof and terraces: look for cracks, lifting edges and standing water.",
            ],
          },
          {
            type: "p",
            text: "Resealing a shower is a small job. Water that has been getting behind the tiles for months is not.",
          },
          { type: "h3", text: "Electrical distribution board" },
          {
            type: "p",
            text: "Ask a qualified electrician to check the distribution board (DB) for scorch marks, loose or warm connections, missing labels and breakers that trip often. Ask the tenant whether any breaker trips regularly and when it happens, because that points the electrician to the right circuit.",
          },
          { type: "h3", text: "Smoke detectors" },
          {
            type: "p",
            text: "Press the test button on each detector, and check that none has been covered, painted over or taken down. Follow the manufacturer's instructions for batteries and replacement. In an apartment building the detectors may be part of the building's fire alarm system, so report any fault to building management rather than disconnecting it.",
          },
          { type: "h3", text: "Water tank (villas)" },
          {
            type: "p",
            text: "Check the lid, the float valve and the visible pipework, and confirm when the tank was last cleaned. Our guide to the [[signs your water tank needs cleaning|/blog/signs-your-water-tank-needs-cleaning]] explains what to look for and how often to clean it.",
          },
        ],
      },
      {
        heading: "How do you arrange access with the tenant?",
        blocks: [
          {
            type: "p",
            text: "Agree a date in writing, explain what will be checked and keep the visit as short as you can.",
          },
          {
            type: "ol",
            items: [
              "Read your tenancy contract for any terms on access and inspections.",
              "Message the tenant with two or three possible dates, the expected duration and the purpose of the visit.",
              "Ask them to list any problems in advance, so the right trades come on the same day.",
              "Book the technicians for one visit, ideally the AC, plumbing and electrical checks together.",
              "On the day, check each item on the list and photograph what you find.",
              "Send the tenant a short summary afterwards, with the dates of any follow-up work.",
            ],
          },
          {
            type: "p",
            text: "Tenants are more willing to give access when the visit is planned, short and clearly about keeping the home in good order.",
          },
        ],
      },
      {
        heading: "How should you plan next year's landlord maintenance in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Plan the year around two pressures: the long summer, when the AC works hardest, and the rainy months, when roofs, terraces and drains are tested.",
          },
          {
            type: "ul",
            items: [
              "Year end (now): the yearly inspection above, plus any resealing, waterproofing and electrical repairs it turns up.",
              "Spring: AC servicing before the heat arrives. Our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]] covers what the service should include.",
              "Summer: deal quickly with tenant reports of weak cooling or AC leaks, because a unit that struggles in summer gets worse, not better. Ask tenants to clean washable filters regularly.",
              "Before the rainy months: clear roof and balcony drains, check terraces and window seals, and repair cracks in external walls.",
              "Through the year: book recurring jobs, such as water tank cleaning in villas and pest control, on fixed dates so they don't depend on someone remembering.",
            ],
          },
          {
            type: "p",
            text: "Put the dates in one calendar for all your units. If you own several properties, grouping visits by building or area saves time for you and your tenants.",
          },
        ],
      },
      {
        heading: "What maintenance records should a landlord keep?",
        blocks: [
          {
            type: "p",
            text: "Keep a simple file for each unit with dated photos, invoices and reports, so you can show what was done and when.",
          },
          {
            type: "ul",
            items: [
              "Dated photos of each room, the wet areas, the DB and each AC unit from the yearly inspection.",
              "Invoices and service reports for every job, with the company name and what was done.",
              "The make, model and installation date of each AC unit and water heater, plus any manufacturer's warranty papers.",
              "A log of tenant reports: the date, the problem and when it was fixed.",
              "Your written messages with the tenant about access and repairs.",
            ],
          },
          {
            type: "p",
            text: "These records help when a tenancy is renewed or ends, when you sell, and when you compare quotes, because you can see which units keep needing the same repair.",
          },
        ],
      },
      {
        heading: "Who is responsible for maintenance under Dubai tenancy law?",
        blocks: [
          {
            type: "p",
            text: "Unless the landlord and tenant have agreed otherwise, the landlord is responsible for maintenance during the tenancy.",
          },
          {
            type: "p",
            text: "Dubai's tenancy law is Law No. 26 of 2007 regulating the relationship between landlords and tenants. Article 16 makes the landlord responsible for the property's maintenance works and for repairing any defect or damage, unless the landlord and tenant have agreed otherwise.",
          },
          {
            type: "p",
            text: "Article 19 sets out the tenant's side: the tenant may not carry out maintenance works without the landlord's permission. So a tenant who notices a fault should report it to the landlord rather than arrange the repair.",
          },
          {
            type: "p",
            text: "In practice, your tenancy contract decides the split for items such as AC filter cleaning or minor repairs, so write it down clearly. For what a tenant must put right at the end of a tenancy, see our guide to [[move-out repairs in Dubai|/blog/move-out-repairs-dubai]]. This is general information, not legal advice.",
          },
        ],
      },
      {
        heading: "Should you handle it yourself or use a maintenance contract?",
        blocks: [
          {
            type: "p",
            text: "If you own one unit and live nearby, you can arrange the yearly visit yourself. With several units, a contract keeps the inspections and seasonal jobs on a fixed schedule.",
          },
          {
            type: "p",
            text: "Top Tier Technical Services offers [[property maintenance|/services/property-maintenance]] for landlords in Dubai, covering [[apartments|/services/apartment-maintenance]] and [[villas|/services/villa-maintenance]]. Our [[maintenance contracts|/maintenance-contracts]] put the visits in this checklist on a plan, and our guide to [[annual maintenance contracts|/blog/annual-maintenance-contract-dubai]] explains what a good one should include. To book a year-end inspection, [[contact us|/contact]]. We work from 8 AM to 8 PM, 7 days a week.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "When is the best time of year for a landlord inspection in Dubai?",
        answer:
          "The cooler months work well. Technicians are less busy than in summer, tenants are more comfortable with the AC off for a while, and you have time to fix anything before the heat and the next tenancy renewal.",
      },
      {
        question: "Do I need to inspect a unit if the tenant hasn't reported any problems?",
        answer:
          "Yes. Many faults, such as failing sealant, a slow leak under a sink or a water heater starting to rust, don't bother a tenant enough to report. A yearly visit finds them while they are still small repairs.",
      },
      {
        question: "Who pays for AC servicing in a rented property in Dubai?",
        answer:
          "Under Article 16 of Law No. 26 of 2007, maintenance falls to the landlord unless the parties agree otherwise. Many tenancy contracts set out who handles routine items such as AC servicing, so check yours and agree it in writing.",
      },
      {
        question: "Can a tenant arrange repairs themselves?",
        answer:
          "Article 19 of Law No. 26 of 2007 says the tenant may not carry out maintenance works without the landlord's permission. A tenant should report the problem in writing and agree the repair with the landlord first. For a specific dispute, take legal advice.",
      },
      {
        question: "How long should I keep maintenance records for a rental unit?",
        answer:
          "Keep them at least for the whole tenancy, and keep records for each AC unit and water heater for as long as you own the equipment. They show its age and repair history when you decide whether to repair or replace it.",
      },
    ],
    sources: [
      {
        label: "Dubai Law No. (26) of 2007 regulating the relationship between landlords and tenants (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["apartment-maintenance", "villa-maintenance", "property-maintenance", "ac-maintenance-repair"],
  },
  {
    slug: "refresh-kitchen-bathroom-without-renovation-dubai",
    author: "maghaz",
    title: "Kitchen and Bathroom Refresh in Dubai Without a Full Renovation",
    metaTitle: "Kitchen and Bathroom Refresh in Dubai",
    description:
      "A kitchen or bathroom refresh in Dubai: the jobs that change the most for the least disruption, the right order, and when you need a renovation instead.",
    keyword: "kitchen bathroom refresh dubai",
    published: "2026-12-26",
    updated: "2026-12-26",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/bathroom-fittings-plumber-new-vanity-dubai.jpg",
      alt: "Technician kneeling to fit a new wooden vanity unit with a white basin and black tap in a white-tiled bathroom",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "You can refresh a tired kitchen or bathroom without a full renovation by resealing silicone, regrouting, changing taps, shower heads and handles, adjusting or repainting cabinet doors, repainting with a moisture-resistant paint, updating lights, and replacing just the vanity or worktop. A refresh only works if nothing underneath is leaking or loose.",
    keyTakeaways: [
      "New silicone, clean grout, new taps and handles, and fresh paint change how a room looks more than almost anything else, with little disruption.",
      "Replacing one large item, such as the vanity or the worktop, keeps the existing plumbing, tiles and cabinets in place.",
      "The U.S. EPA says the key to mould control is moisture control, and advises against painting or caulking over mouldy surfaces.",
      "WaterSense-labelled showerheads use no more than 2.0 gallons (about 7.6 litres) per minute.",
      "Hidden leaks, failed waterproofing and loose tiles over a large area need repair or renovation, not a refresh.",
    ],
    sections: [
      {
        heading: "What does a kitchen and bathroom refresh in Dubai involve?",
        blocks: [
          {
            type: "p",
            text: "A kitchen and bathroom refresh in Dubai means replacing the surfaces and fittings that look worn while keeping the layout, pipes, waterproofing and most of the tiles. A full renovation strips the room back. A refresh works on what you see and touch every day: sealant lines, grout, taps, handles, cabinet doors, paint and lights.",
          },
          {
            type: "p",
            text: "It suits a kitchen or bathroom that works but looks tired: yellowed silicone, dull grout, dated taps, chipped cabinet doors, stained ceilings. Most of the jobs take a day or two each, and you can usually keep using the rest of the home while they are done.",
          },
        ],
      },
      {
        heading: "Which jobs give the most change for the least disruption?",
        blocks: [
          {
            type: "p",
            text: "Start with the jobs that touch the most visible surfaces and need the least demolition. Roughly in order of impact against disruption:",
          },
          { type: "h3", text: "1. Reseal the silicone" },
          {
            type: "p",
            text: "Old silicone around the bath, shower tray, basin and worktop goes yellow, black or peels away, and it makes a clean room look dirty. Cutting it out, cleaning and drying the joint and running a new bead of sanitary silicone is one of the quickest visible improvements. Leave the shower unused for the full cure time printed on the cartridge. If the old silicone was black with mould, find out why the joint stays wet before you reseal.",
          },
          { type: "h3", text: "2. Regrout, if the tiles are sound" },
          {
            type: "p",
            text: "Clean, even grout makes old tiles look newer. It only works if the tiles themselves are firmly bonded. Our guide to [[regrouting vs retiling|/blog/regrouting-vs-retiling-dubai]] explains how to check, and our [[tiling service|/services/tiling]] does both.",
          },
          { type: "h3", text: "3. Change taps, shower heads and hardware" },
          {
            type: "p",
            text: "A new mixer, shower set, towel rail and cabinet handles in one matching finish give the room a new look for a small amount of work. When you choose a shower head, check its flow rate. The U.S. EPA's WaterSense label goes only to showerheads that use no more than 2.0 gallons (about 7.6 litres) per minute. A lower-flow head uses less water. If your current taps are crusted with scale, read our guide to [[hard water damage to taps and showers|/blog/hard-water-dubai-taps-heaters]] first, so the new ones last.",
          },
          { type: "h3", text: "4. Adjust, repaint or re-face cabinet doors" },
          {
            type: "p",
            text: "Kitchen carcasses usually outlast the doors. Before you replace anything, check whether the cabinets just need adjusting.",
          },
          {
            type: "ul",
            items: [
              "Adjust: doors that sag, rub or won't close are often fixed by adjusting or replacing the hinges.",
              "Repaint: sound doors can be cleaned, sanded, primed and repainted with a paint made for cabinets.",
              "Re-face: new doors and drawer fronts fitted to the existing carcasses change the whole look without removing the worktop or plumbing.",
              "Replace hardware: new handles and soft-close hinges make old cabinets feel newer.",
            ],
          },
          {
            type: "p",
            text: "Our [[carpentry team|/services/carpentry]] repairs and adjusts kitchen and wardrobe cabinets, including doors, drawers and hinges. If grease is the main problem, see our [[kitchen deep cleaning guide|/blog/kitchen-deep-cleaning-dubai]] before you decide to repaint.",
          },
          { type: "h3", text: "5. Repaint walls and ceilings with a moisture-resistant paint" },
          {
            type: "p",
            text: "Steam and cooking vapour make kitchen and bathroom paint stain, blister and peel sooner than in other rooms. Use a paint sold for kitchens and bathrooms, in a washable finish. Don't paint over mould: the U.S. EPA advises against painting or caulking mouldy surfaces, says to clean up the mould and dry the surface first, and warns that paint applied over mouldy surfaces is likely to peel. Our guide to [[how long interior paint lasts|/blog/how-long-does-interior-paint-last-dubai]] covers when to repaint, and our [[painting service|/services/painting]] handles the work.",
          },
          { type: "h3", text: "6. Swap the lighting" },
          {
            type: "p",
            text: "Brighter, better-placed lights make a kitchen easier to work in and a bathroom look cleaner. Replacing a fitting on the same point is a small job. Under-cabinet lights or a lit mirror may need a new supply. In bathrooms, use fittings made for wet rooms and have an electrician do the work.",
          },
          { type: "h3", text: "7. Replace one big item: the vanity or the worktop" },
          {
            type: "p",
            text: "Replacing only the vanity unit in a bathroom, or only the worktop in a kitchen, gives a large visual change while the tiles, cabinets and pipework stay where they are. Measure the old unit and the positions of the waste and supply pipes first. A replacement that fits the same footprint avoids moving pipes and retiling.",
          },
        ],
      },
      {
        heading: "In what order should refresh jobs be done?",
        blocks: [
          {
            type: "p",
            text: "Work from the top down and from dirty jobs to clean ones, so each finished surface is not damaged by the next trade.",
          },
          {
            type: "ol",
            items: [
              "Check for leaks, loose tiles and damp before anything else (see the next section).",
              "Do any electrical and plumbing changes, such as new light points or moving a tap.",
              "Fit the new vanity or worktop.",
              "Regrout and repair tiles.",
              "Paint ceilings, then walls.",
              "Fit taps, shower heads, cabinet doors, handles and light fittings.",
              "Reseal the silicone last, once everything else is fixed in place.",
            ],
          },
        ],
      },
      {
        heading: "How do you stop a refreshed bathroom going mouldy again?",
        blocks: [
          {
            type: "p",
            text: "Control the moisture, because new paint, grout and silicone will go black again if the room stays damp. The U.S. EPA says the key to mould control is moisture control. Its advice includes:",
          },
          {
            type: "ul",
            items: [
              "Run the bathroom fan or open a window when you shower.",
              "Use exhaust fans in bathrooms and kitchens that take the moist air outside.",
              "Fix leaks and water problems as soon as you find them.",
              "Keep indoor humidity below 60%, ideally between 30% and 50%.",
            ],
          },
          {
            type: "p",
            text: "If the extract fan runs but the mirror still stays misted long after a shower, have the fan and its duct checked as part of the refresh.",
          },
        ],
      },
      {
        heading: "When is a refresh not enough?",
        blocks: [
          {
            type: "p",
            text: "A refresh is not enough when the problem is under the surface, because new finishes over a hidden fault will fail again. Stop and repair first if you find:",
          },
          {
            type: "ul",
            items: [
              "Signs of a hidden leak: stains on the ceiling below, damp skirting, a musty smell, or a water meter that moves with every tap off. Our guide to [[finding hidden leaks|/blog/water-leak-detection-hidden-leaks-dubai]] explains how plumbers locate them.",
              "Failed waterproofing in the shower or bathroom floor. Read about the [[signs of failed bathroom waterproofing|/blog/bathroom-waterproofing-dubai]] before spending money on new finishes.",
              "Loose or hollow-sounding tiles over a large area, which point to a failed bond or a moving base rather than worn grout.",
              "Swollen or soft cabinet bases under the sink, which usually mean water has been getting in for some time.",
              "A layout that doesn't work, such as too little worktop or a shower in the wrong place.",
            ],
          },
          {
            type: "p",
            text: "In these cases the room needs repair, and sometimes a full renovation. Our [[renovation and fit-out service|/services/renovation-fit-out]] coordinates the trades, from plumbing and waterproofing to tiling and joinery.",
          },
        ],
      },
      {
        heading: "Do you need permission to refresh a kitchen or bathroom in a Dubai apartment?",
        blocks: [
          {
            type: "p",
            text: "Often yes, so check with your building management and, if you rent, your landlord before any work starts.",
          },
          {
            type: "ul",
            items: [
              "Tenants: Article 19 of Dubai Law No. 26 of 2007 says tenants may not carry out maintenance works without the landlord's permission. Get the landlord's consent in writing and keep a copy. This is general information, not legal advice.",
              "Owners in apartment buildings: check with building management first. Many buildings set their own rules for contractor access, working hours and noisy work.",
              "Everyone: tell the neighbours below if water will be turned off, and protect lifts and corridors when materials come in.",
            ],
          },
          {
            type: "p",
            text: "Top Tier Technical Services works in Dubai from 8 AM to 8 PM, 7 days a week. To plan a kitchen or bathroom refresh, [[contact us|/contact]] and a technician will check the room and tell you which jobs it needs.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I refresh a bathroom without removing the tiles?",
        answer:
          "Yes, if the tiles are firmly bonded and there is no leak. New grout and silicone, new taps and a shower head, fresh paint on the ceiling and a new vanity or mirror can change the room while the tiles stay. Hollow, loose or cracked tiles are a different job.",
      },
      {
        question: "Can you paint over bathroom or kitchen tiles?",
        answer:
          "Tile paints exist, but painted tiles wear quickly where water and cleaning are constant, such as inside a shower or behind a sink. A deep clean and regrout usually last longer on wet walls. Painted tiles are more practical on dry areas away from direct water.",
      },
      {
        question: "Is it cheaper to replace kitchen cabinet doors than the whole kitchen?",
        answer:
          "Usually, because the carcasses, worktop, sink and plumbing stay where they are. It only makes sense if the carcasses are sound. Swollen or soft cabinet bases, especially under the sink, should be repaired or replaced first.",
      },
      {
        question: "How long does a kitchen or bathroom refresh take?",
        answer:
          "It depends on how many jobs you combine. Resealing, changing taps or fitting new handles are short jobs. Regrouting, painting and fitting a new vanity or worktop take longer, and each product needs its curing or drying time before the room is used.",
      },
      {
        question: "Should I refresh before moving out of a rented flat?",
        answer:
          "Only with the landlord's written consent, and check your tenancy contract first. Cleaning and minor repairs are a different matter from changing fittings or finishes, which the landlord has to agree to.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA, A Brief Guide to Mold, Moisture and Your Home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
      {
        label: "U.S. EPA, What are the main ways to control moisture in your home?",
        url: "https://www.epa.gov/mold/what-are-main-ways-control-moisture-your-home",
      },
      {
        label: "U.S. EPA WaterSense, Specification for Showerheads",
        url: "https://www.epa.gov/sites/default/files/2018-07/documents/ws-products-specification-showerheads-v1-1.pdf",
      },
      {
        label: "Dubai Law No. 26 of 2007 (Dubai Legislation Portal)",
        url: "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20(26)%20of%202007%20Regarding%20regulation%20between%20the%20lessor%20and%20the%20lessee.html",
      },
    ],
    relatedServiceSlugs: ["renovation-fit-out", "tiling", "painting", "carpentry"],
  },
  {
    slug: "washing-machine-not-draining-dubai",
    author: "maghaz",
    title: "Washing Machine Not Draining? Causes and What to Check First",
    metaTitle: "Washing Machine Not Draining? What to Check",
    callLabel: "Book a Repair",
    description:
      "Washing machine not draining? The usual causes, the safe checks to do yourself in a Dubai home, and when the pump, hose or waste pipe needs a technician.",
    keyword: "washing machine not draining",
    published: "2026-12-28",
    updated: "2026-12-28",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/technician-repairing-washing-machine-dubai.jpg",
      alt: "Technician kneeling beside a front-loading washing machine to check it for a drainage fault",
      width: 1920,
      height: 1600,
    },
    quickAnswer:
      "A washing machine that is not draining usually has a blocked pump filter, a kinked or blocked drain hose, or a blocked waste pipe under the sink. Unplug it, turn off the tap, check the hose and clean the filter. If it still holds water, the drain pump or the controls need a technician.",
    keyTakeaways: [
      "Most drainage faults start at the pump filter, the drain hose or the waste pipe the hose empties into.",
      "If the kitchen sink is also slow, or water rises in the sink while the machine drains, the blockage is in the plumbing, not the machine.",
      "A humming machine that moves no water often has something stuck in the pump.",
      "Always unplug the machine and turn off its water tap before you open the filter or move the machine.",
      "Pouring chemical drain unblocker into the drum or the filter can damage seals and is not a fix for a pump fault.",
    ],
    sections: [
      {
        heading: "Why is my washing machine not draining?",
        blocks: [
          {
            type: "p",
            text: "When a washing machine is not draining, the water has nowhere to go: something is blocking the filter, the pump, the hose or the pipe it empties into, or the pump is not running. The first three are often things you can check yourself in a few minutes.",
          },
          {
            type: "ul",
            items: [
              "Blocked pump filter: coins, hair grips, buttons, tissue and lint collect in the trap in front of the pump.",
              "Kinked or squashed drain hose: common after the machine has been pushed back against the wall or moved for cleaning.",
              "Blocked waste pipe: in most Dubai apartments the hose empties into the kitchen sink waste or a standpipe behind the machine, and grease or lint can build up there.",
              "Failed drain pump: the pump hums but moves no water, or makes no sound at all.",
              "A programme or control problem: a setting that holds the water, a door-lock fault or a fault in the controls.",
            ],
          },
        ],
      },
      {
        heading: "What should you check before calling anyone?",
        blocks: [
          {
            type: "p",
            text: "Work from the easiest check to the messiest one, and stop as soon as you find the cause.",
          },
          {
            type: "ol",
            items: [
              "Unplug the machine and turn off the water tap that feeds it.",
              "Check the programme. Some options stop the machine before it drains or spins. Look up the manual for your model and cancel or reset the cycle.",
              "Pull the machine forward a little and look at the drain hose. Straighten any kink and make sure nothing is pressing on it.",
              "If the hose goes into a standpipe, check it is not pushed too far down. If it connects under the sink, run the sink tap: if the sink drains slowly too, the blockage is in the pipe.",
              "Clean the pump filter, as described in the next section.",
              "Plug the machine back in, turn the tap on and run a rinse and spin cycle while you watch the hose and the floor.",
            ],
          },
          {
            type: "p",
            text: "If the machine was installed recently and has never drained properly, check the sink connection. New sink waste connectors are sometimes fitted with a sealing disc that has to be removed before a hose can drain into them.",
          },
        ],
      },
      {
        heading: "How do you clean a washing machine pump filter?",
        blocks: [
          {
            type: "p",
            text: "On most front-loading machines the pump filter sits behind a small panel at the bottom front corner. Expect several litres of water to come out, so prepare before you open it.",
          },
          {
            type: "ol",
            items: [
              "Wait for the water to cool if the last wash was hot.",
              "Lay towels on the floor and put a shallow tray or baking dish under the panel. A bucket usually won't fit under the opening.",
              "If your machine has a small emergency drain tube next to the filter, pull it out and drain the water into the tray first.",
              "Turn the filter slowly anticlockwise, letting the water out a little at a time.",
              "Remove the filter, clear out lint and objects, rinse it under the tap and look inside the opening for anything caught on the pump.",
              "Refit the filter firmly and check it does not drip when the machine next runs.",
            ],
          },
          {
            type: "p",
            text: "Top-loading machines vary more, and some have no filter you can reach. Follow your model's manual, and don't open the machine's casing yourself.",
          },
        ],
      },
      {
        heading: "Is the problem the washing machine or the plumbing?",
        blocks: [
          {
            type: "p",
            text: "Watch what happens when the machine tries to drain, because the symptoms point to different places.",
          },
          {
            type: "ul",
            items: [
              "The sink is slow or gurgles as well: the waste pipe is blocked. This is a plumbing job, not a machine repair. Our [[kitchen sink unblocking|/services/drain-cleaning/kitchen-sink-unblocking]] service clears it.",
              "Water rises in the sink while the machine empties: the shared waste pipe can't take the flow and is partly blocked.",
              "The machine hums and no water moves: something is probably stuck in the pump, or the pump has failed.",
              "No pumping sound at all: the pump or its control may have failed.",
              "An error code appears: look it up in the manual for your model, because codes differ between brands.",
            ],
          },
          {
            type: "p",
            text: "If a drain in the floor next to the machine smells, read our guide to [[floor drain smells|/blog/floor-drain-smell-dubai]]. A dry trap is a separate problem from a blocked one.",
          },
        ],
      },
      {
        heading: "When should you call a technician?",
        blocks: [
          {
            type: "p",
            text: "Call a technician when the filter is clean and the hose and pipe are clear but the machine still holds water. Also call one if you see any of these:",
          },
          {
            type: "ul",
            items: [
              "A burning smell, sparks or a tripping breaker. Switch it off at the socket and don't use it.",
              "Water leaking from underneath the machine, not from the filter cap.",
              "The same drainage error coming back after you cleared it.",
              "A door that stays locked with water inside after you have cancelled the cycle.",
            ],
          },
          {
            type: "p",
            text: "Our [[washing machine repair|/services/appliance-repair/washing-machine-repair]] technicians check the pump, filter, hose and controls, and the water and waste connections around the machine. Other appliances are covered by our [[appliance repair service|/services/appliance-repair]].",
          },
        ],
      },
      {
        heading: "How can you stop it happening again?",
        blocks: [
          {
            type: "ul",
            items: [
              "Empty pockets before every wash. Coins and hair grips are the most common things found in pump filters.",
              "Wash small items and underwired bras in a mesh wash bag.",
              "Clean the pump filter as often as your manual recommends, and more often if you wash a lot of towels or pet bedding.",
              "Use the detergent dose on the pack. Too much foam can stop some machines draining or spinning properly.",
              "Keep the drain hose in a smooth curve when you push the machine back.",
            ],
          },
          {
            type: "p",
            text: "Top Tier Technical Services works in Dubai from 8 AM to 8 PM, 7 days a week. If your machine still won't drain, [[contact us|/contact]] with the model and a photo of the fault.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I pour drain unblocker into my washing machine?",
        answer:
          "No. Chemical drain unblockers are made for pipes, not appliances, and can damage the pump, seals and hoses. Clean the filter by hand. If the waste pipe is blocked, have it cleared from the pipe side.",
      },
      {
        question: "Is it normal for a little water to stay in the washing machine?",
        answer:
          "A small amount of water in the bottom of the drum or the filter housing is normal on many machines. Water that covers the bottom of the drum after a spin cycle is not, and means the machine did not drain.",
      },
      {
        question: "Why can't I open the washing machine door after it stops draining?",
        answer:
          "Most front-loaders keep the door locked while there is water inside, for safety. Drain the machine through the filter or the emergency tube first. If the door still won't open, the door lock may be faulty.",
      },
      {
        question: "Why does water come up in my kitchen sink when the washing machine drains?",
        answer:
          "The machine and the sink usually share a waste pipe. When that pipe is partly blocked, the water from the machine has nowhere to go and rises in the sink. The pipe needs clearing.",
      },
      {
        question: "Should I keep using the washing machine if it drains slowly?",
        answer:
          "Clean the filter and check the hose first. A machine that keeps draining slowly is working its pump harder and may stop mid-cycle with a full drum, so get it checked.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["appliance-repair", "drain-cleaning", "plumbing"],
  },
  {
    slug: "wall-cracks-before-painting-dubai",
    author: "nadem",
    title: "Wall Cracks Before Painting: Filler, Flexible Sealant or Repair?",
    metaTitle: "Wall Cracks Before Painting: Fill or Repair?",
    description:
      "Wall cracks before painting in Dubai: when to use filler, flexible sealant or crack-bridging paint, and which cracks need checking before anyone paints.",
    keyword: "wall cracks before painting",
    published: "2026-12-29",
    updated: "2026-12-29",
    readingMinutes: 6,
    image: {
      src: "/images/painting/wall-repair-white-filler-spatula-dubai.jpg",
      alt: "Painter smoothing white filler over a crack in a wall with a spatula before painting",
      width: 1600,
      height: 1067,
    },
    quickAnswer:
      "Fine, static wall cracks in plaster can be raked out, filled, sanded and primed before painting. Cracks at joints that move, such as around door frames and skirting, need a flexible sealant instead. Wide cracks, cracks that keep growing and cracks with damp need to be checked before anyone paints over them.",
    keyTakeaways: [
      "Paint alone doesn't hide cracks for long. Most cracks need raking out and filling first.",
      "Rigid filler suits fine static cracks. Joints between materials that move need a flexible, paintable sealant.",
      "Filled patches should be primed before the top coats, or they can show through as dull patches.",
      "Cracks that widen, run diagonally through blockwork or come with damp need checking before painting.",
      "The U.S. EPA advises increasing ventilation when you use products that release VOCs, such as paints and solvents.",
    ],
    sections: [
      {
        heading: "Which wall cracks can a painter fix before painting?",
        blocks: [
          {
            type: "p",
            text: "A painter can fix the cracks that sit in the surface: fine lines in plaster or paint, small gaps where a wall meets a door frame or skirting, and cracks over joints in plasterboard. These are part of normal preparation before painting.",
          },
          {
            type: "p",
            text: "Other cracks are signs of a problem behind the surface, and filling them only hides it until it comes back. Before I quote for painting, I sort the cracks in a room into those two groups.",
          },
          {
            type: "ul",
            items: [
              "Usually preparation work: hairline cracks in plaster, cracks around door and window frames, cracks along a ceiling corner, and small cracks over patched holes.",
              "Needs checking first: cracks you can fit a coin into, cracks that are wider than they were a few weeks ago, diagonal or stepped cracks through blockwork, and any crack with damp, rust staining or bubbling paint around it.",
            ],
          },
        ],
      },
      {
        heading: "What is the difference between filler, flexible sealant and crack-bridging paint?",
        blocks: [
          {
            type: "p",
            text: "They do different jobs, and using the wrong one is the most common reason a crack reappears after painting.",
          },
          {
            type: "ul",
            items: [
              "Filler: a powder you mix or a ready-mixed paste that sets hard and can be sanded smooth. Fillers come in grades: fine surface fillers for hairlines and shallow marks, and deeper-fill grades for larger cracks and holes. Use it on cracks that don't move.",
              "Flexible decorator's sealant (acrylic caulk): stays slightly flexible after it dries and takes paint. Use it where two materials meet and move a little, such as around door frames, skirting and the joint between a wall and a gypsum ceiling.",
              "Joint tape or scrim: a mesh or paper tape bedded into filler over a joint that keeps cracking, such as the seam between two plasterboards.",
              "Crack-bridging or elastomeric paint: a thicker, stretchy coating that can span hairline cracks. It is mostly used on exterior walls. It is not a substitute for repairing wider cracks.",
            ],
          },
        ],
      },
      {
        heading: "How should wall cracks be repaired before painting?",
        blocks: [
          {
            type: "p",
            text: "The repair has to bond to sound material and sit flush with the wall, or it will show through the new paint. This is the order I work in:",
          },
          {
            type: "ol",
            items: [
              "Rake out loose plaster and old filler with a scraper until the edges of the crack are firm.",
              "Open fine cracks slightly into a shallow V so the filler has something to grip.",
              "Brush out the dust and, if the product label says so, dampen or prime the crack.",
              "Fill slightly proud of the surface. Fill deep cracks in layers, letting each one dry as the label says.",
              "Sand the dry filler flush with the wall and wipe off the dust.",
              "Spot-prime every filled area. Filler absorbs paint differently from the wall around it.",
              "Apply the top coats over the whole wall, not just the patch, so the finish matches.",
            ],
          },
          {
            type: "p",
            text: "Paints, fillers and solvents release vapours while you use them. The U.S. EPA advises increasing ventilation when using products that emit VOCs and following label instructions carefully. Keep windows open where you can, and run extract fans while you sand and paint.",
          },
        ],
      },
      {
        heading: "Why do cracks come back after painting?",
        blocks: [
          {
            type: "p",
            text: "Cracks come back when the cause is still there or the repair was not bonded properly. The usual reasons are:",
          },
          {
            type: "ul",
            items: [
              "A rigid filler was used on a joint that moves, so it cracked again along the same line.",
              "The crack was painted over without being raked out, so the paint film split along it.",
              "The filler was painted before it was fully dry and shrank afterwards.",
              "Water behind the wall kept the plaster damp, so the paint blistered and the crack opened.",
              "The wall is still moving, which needs investigating before any repair will last.",
            ],
          },
        ],
      },
      {
        heading: "When is a wall crack a sign of a bigger problem?",
        blocks: [
          {
            type: "p",
            text: "A crack is a sign of a bigger problem when it keeps changing or comes with water. Mark the ends of the crack with a pencil and the date, and look again after a few weeks. If it has grown, don't paint over it.",
          },
          {
            type: "ul",
            items: [
              "Cracks with damp or staining: find the water first. Our guide to [[damp, condensation and mould|/blog/damp-condensation-mould-dubai-apartment]] helps you tell the causes apart.",
              "Cracks in outside walls that let rain in: these need [[crack repair and sealing|/services/waterproofing/crack-repair-and-sealing]] before any exterior paint.",
              "Doors or windows that start sticking at the same time as a crack appears: report it to building management or, in a villa, have it checked by a qualified engineer.",
              "Cracks in a gypsum ceiling: see our guide to [[gypsum false ceiling cracks|/blog/gypsum-false-ceiling-cracks-dubai]].",
            ],
          },
        ],
      },
      {
        heading: "Can you leave cracks unfilled if you are moving out?",
        blocks: [
          {
            type: "p",
            text: "Fine cracks from normal wear are a common item on move-out inspections, and filling them is part of a normal repaint. If you rent, check your tenancy contract and ask the landlord what they expect before you hand back the keys. Our [[move-out painting guide|/blog/move-out-painting-dubai]] explains what to plan for.",
          },
          {
            type: "p",
            text: "Our [[wall repair and crack filling|/services/painting/wall-repair-crack-filling]] service prepares walls before painting, and our [[painting team|/services/painting]] repaints whole rooms. To have the cracks in a room checked, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can I just paint over hairline cracks?",
        answer:
          "Paint may hide a hairline crack for a short time, but it usually reappears because the paint film splits along the same line. Rake it out, fill, sand and prime it first, or use a flexible sealant if the crack is at a joint.",
      },
      {
        question: "Does crack-bridging paint fix cracks?",
        answer:
          "It can cover hairline cracks because the coating stretches, and it is used mainly on exterior walls. It does not repair the cause. Wider or moving cracks need repairing first.",
      },
      {
        question: "Why does the filled patch look dull after painting?",
        answer:
          "Filler absorbs paint differently from the wall around it, so an unprimed patch can dry duller or shinier than the rest. Spot-prime each repair before the top coats.",
      },
      {
        question: "How long should filler dry before painting?",
        answer:
          "It depends on the product, how deep the crack is and the conditions in the room. Follow the drying time on the label, and allow longer for deep fills done in layers.",
      },
      {
        question: "Are cracks normal in a new apartment?",
        answer:
          "Fine cracks often appear at joints and corners in the first months as new plaster dries. Report any cracks to the developer or landlord, especially if they keep growing.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA, Volatile Organic Compounds' Impact on Indoor Air Quality",
        url: "https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality",
      },
    ],
    relatedServiceSlugs: ["painting", "wall-painting", "waterproofing"],
  },
  {
    slug: "roof-waterproofing-signs-dubai",
    author: "maghaz",
    title: "Does Your Roof Need Waterproofing? Signs to Check Before the Rain",
    metaTitle: "Roof Waterproofing: Signs to Check Before Rain",
    description:
      "Roof waterproofing in Dubai: the signs a flat roof needs it, what to check before the rain, which parts leak first, and what to do if water gets in.",
    keyword: "roof waterproofing",
    published: "2026-12-30",
    updated: "2026-12-30",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/roof-waterproofing-membrane-application-dubai.jpg",
      alt: "Technician applying a waterproofing membrane to a flat concrete roof in Dubai",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "A flat roof needs waterproofing work when the top-floor ceiling stains after rain, water stays in pools on the roof, or the membrane or coating is cracked, blistered or lifting at the edges. Check the roof drains, upstands and pipe openings before the rain, and have leaks traced before the whole roof is redone.",
    keyTakeaways: [
      "Stains on top-floor ceilings after rain are the clearest sign that roof waterproofing has failed somewhere.",
      "Drains, upstands and the openings around pipes and fixings are where flat roofs usually leak first.",
      "Dubai Municipality advises property owners and residents to keep rainwater drains in homes and buildings clean and working.",
      "The U.S. EPA says that drying wet materials within 24 to 48 hours after a leak usually prevents mould from growing.",
      "Finding the leak first decides whether a local repair is enough or the whole roof needs a new system.",
    ],
    sections: [
      {
        heading: "How do you know if a roof needs waterproofing?",
        blocks: [
          {
            type: "p",
            text: "A flat roof needs new roof waterproofing, or a repair to it, when water is getting through or is about to. Rain is rare in Dubai, so a failed roof can go unnoticed for months and then show itself in a single storm. Look for:",
          },
          {
            type: "ul",
            items: [
              "Brown stains, bubbling paint or damp patches on the ceilings of top-floor rooms, especially after rain.",
              "Water that stays in pools on the roof long after the rain has stopped.",
              "A membrane or coating that is cracked, blistered, split or peeling at the edges.",
              "Gaps or cracks where the roof meets the parapet walls, plant bases or the stair room.",
              "A musty smell or mould in rooms directly under the roof.",
            ],
          },
        ],
      },
      {
        heading: "What should you check on a flat roof before the rain?",
        blocks: [
          {
            type: "p",
            text: "Check only if you can reach the roof safely, through a door or a fixed ladder, with a parapet or guardrail around the edge. Don't go up in rain or strong wind. In an apartment building the roof is usually a common area, so report problems to building management instead.",
          },
          {
            type: "ol",
            items: [
              "Clear leaves, sand and rubbish from every roof drain and outlet. Dubai Municipality has asked property owners and residents to make sure rainwater drains in homes and buildings are kept clean and working.",
              "Look for dark tide marks or dried silt, which show where water has been pooling.",
              "Walk the edges and look at the upstands, where the waterproofing turns up the wall. Check that it is still stuck down and not cracked or lifting.",
              "Check around everything that passes through the roof: AC pipes, cable entries, vent pipes, and the legs of water tanks and plant stands.",
              "Look for cracks in the protective screed or tiles over the membrane.",
              "Take photos of anything you find, with something in the frame to show the size.",
            ],
          },
        ],
      },
      {
        heading: "Which parts of a flat roof usually leak first?",
        blocks: [
          {
            type: "p",
            text: "Leaks usually start where the waterproofing is cut, joined or turned, not in the middle of an open roof.",
          },
          {
            type: "ul",
            items: [
              "Roof drains: the joint between the membrane and the drain body, and drains that block and let water build up.",
              "Upstands and parapets: where the membrane turns up the wall and where the coping on top of the wall has open joints.",
              "Penetrations: AC refrigerant pipes, conduits and vent pipes added after the roof was waterproofed.",
              "Fixings: brackets for satellite dishes, solar or plant frames, and water tank supports bolted through the membrane.",
              "Cracks in the screed that have opened up as the roof heats and cools.",
            ],
          },
          {
            type: "p",
            text: "Water travels under the membrane before it comes through, so a stain inside is not always directly below the fault. Our [[roof and balcony leak detection|/services/leak-detection/roof-and-balcony-leaks]] service traces where the water gets in.",
          },
        ],
      },
      {
        heading: "Should you repair the roof or waterproof it again?",
        blocks: [
          {
            type: "p",
            text: "Repair it when the fault is local and the rest of the system is sound. Waterproof it again when the membrane has failed across the roof.",
          },
          {
            type: "ul",
            items: [
              "Local repair: one failed drain detail, a split at an upstand, or a new pipe that was never sealed. These can be cut out and patched with a compatible material.",
              "New system: a membrane that is brittle, blistered or lifting across large areas, or a roof that leaks in several places.",
              "Tiled or screeded roofs: the membrane is under the finish, so the tiles or screed often have to be lifted where the leak is.",
            ],
          },
          {
            type: "p",
            text: "Our [[roof waterproofing|/services/waterproofing/roof-waterproofing]] service covers both repairs and new systems, and our main [[waterproofing service|/services/waterproofing]] also covers balconies, terraces and wet areas.",
          },
        ],
      },
      {
        heading: "What should you do if the roof leaks during rain?",
        blocks: [
          {
            type: "p",
            text: "Protect the room first, then deal with the roof once the rain has stopped.",
          },
          {
            type: "ol",
            items: [
              "Move furniture and electronics away from the leak and catch the water in a bucket.",
              "If water is near light fittings, sockets or a ceiling fan, switch off that circuit at the distribution board.",
              "Once it is safe, check whether a blocked roof drain is making the water build up.",
              "Take photos of the ceiling and the roof for the repair and for your landlord, building management or insurer.",
              "Dry wet materials as quickly as you can. The U.S. EPA says that if wet or damp materials are dried within 24 to 48 hours after a leak, mould will not grow in most cases.",
            ],
          },
          {
            type: "p",
            text: "Dubai Municipality asks residents to report rainwater pooling and related emergencies to its Contact Centre on 800900. For a checklist covering the whole home, read our guide to [[preparing your home for heavy rain|/blog/heavy-rain-home-checklist-dubai]].",
          },
        ],
      },
      {
        heading: "Who is responsible for roof waterproofing in Dubai?",
        blocks: [
          {
            type: "p",
            text: "In a villa, the owner usually is. In an apartment building, the roof is normally a common area looked after by building management or the owners' association, so report leaks to them. Tenants should report leaks to the landlord, with photos and dates.",
          },
          {
            type: "p",
            text: "Top Tier Technical Services works in Dubai from 8 AM to 8 PM, 7 days a week. To have a roof checked before the rain, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "When is the best time to waterproof a roof in Dubai?",
        answer:
          "In dry weather, before the rain is expected. Most waterproofing products need a clean, dry surface and a curing time before they get wet, and the product data sheet gives the temperature range for applying them.",
      },
      {
        question: "Can a roof be waterproofed over the existing tiles?",
        answer:
          "Some liquid systems can be applied over sound, well-bonded tiles after the right preparation. Loose or hollow tiles, or a leak under the tiles, mean the tiles have to be lifted first. An inspection decides which applies.",
      },
      {
        question: "Will a coat of paint stop a roof leak?",
        answer:
          "No. Ordinary paint is not a waterproofing system. Roof coatings made for waterproofing are applied at a set thickness and detailed around drains and upstands. Paint over a leaking roof only hides the fault.",
      },
      {
        question: "Is water pooling on a flat roof normal?",
        answer:
          "A thin film that dries soon after rain is normal. Water that stays for a long time points to a blocked drain or a roof without enough fall, and it puts extra strain on the waterproofing.",
      },
      {
        question: "How long does roof waterproofing last?",
        answer:
          "It depends on the system, how well it was applied and how well the roof is maintained. Ask for the manufacturer's stated service life for the system, and check the drains and details every year before the rain.",
      },
    ],
    sources: [
      {
        label: "Dubai Municipality, Dubai Municipality ready for rainy season",
        url: "https://www.dm.gov.ae/dubai-municipality-ready-for-rainy-season/",
      },
      {
        label: "U.S. EPA, A Brief Guide to Mold, Moisture and Your Home",
        url: "https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home",
      },
    ],
    relatedServiceSlugs: ["waterproofing", "leak-detection", "villa-maintenance"],
  },
  {
    slug: "curtains-or-blinds-dubai",
    author: "maghaz",
    title: "Curtains or Blinds? How to Choose and Measure for a Dubai Home",
    metaTitle: "Curtains or Blinds? How to Choose and Measure",
    description:
      "Curtains or blinds for a Dubai home: which suits each room, how to measure windows and balcony doors, and what to check before anything is drilled.",
    keyword: "curtains or blinds",
    published: "2026-12-31",
    updated: "2026-12-31",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/curtain-installation-technician-dubai.jpg",
      alt: "Technician installing a curtain track above a large window in a Dubai apartment",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Choose curtains for bedrooms and living rooms where you want softness and full blackout, and blinds for kitchens, bathrooms, studies and narrow windows. Measure each window separately: for curtains, measure the track width and the drop; for blinds, decide inside or outside the recess and measure in three places.",
    keyTakeaways: [
      "Curtains suit bedrooms and living rooms. Blinds suit kitchens, bathrooms, studies and windows with little space around them.",
      "Measure every window on its own, even ones that look the same size.",
      "For a blind inside a recess, measure the width and height in three places and use the smallest figure.",
      "Gypsum ceilings and boards need the right fixings, or the track has to be fixed into solid backing.",
      "Keep blind and curtain cords and chains out of children's reach.",
    ],
    sections: [
      {
        heading: "Should you choose curtains or blinds?",
        blocks: [
          {
            type: "p",
            text: "Choose by room, because each room needs something different from its windows. Many homes in Dubai use both: curtains in the bedrooms and living room, and blinds in the kitchen, bathroom and study.",
          },
          {
            type: "ul",
            items: [
              "Bedrooms: blackout curtains, or a blackout roller blind behind lighter curtains, to block early morning light.",
              "Living rooms: curtains with a sheer layer, so you have privacy in the day and full cover at night.",
              "Kitchens and bathrooms: blinds made from materials that tolerate moisture and wipe clean. Keep fabric away from the hob.",
              "Studies and home offices: roller or vertical blinds that cut glare on screens without closing off the room.",
              "Balcony sliding doors: curtains on a track, or vertical blinds, that slide fully clear of the door.",
            ],
          },
        ],
      },
      {
        heading: "What should you check about your windows first?",
        blocks: [
          {
            type: "p",
            text: "Look at what is around the window before you choose, because it decides where a track or blind can go.",
          },
          {
            type: "ul",
            items: [
              "Window handles and locks that stick out and stop a blind sitting inside the recess.",
              "Sliding doors and windows, which need the curtain or blind to clear the opening completely.",
              "Floor-to-ceiling glass, common in towers, which often means a ceiling-fixed track.",
              "Curtain boxes or pelmets built into a gypsum ceiling, which set the space you have for the track.",
              "AC grilles, sockets and light switches near the window that the curtain shouldn't cover.",
              "Building rules: some buildings ask residents to keep what shows from outside a certain colour. Ask building management before you order.",
            ],
          },
        ],
      },
      {
        heading: "How do you measure for curtains?",
        blocks: [
          {
            type: "p",
            text: "Decide where the track or rod goes before you measure, because every other measurement comes from it.",
          },
          {
            type: "ol",
            items: [
              "Choose the fixing position: on the ceiling, or on the wall above the window frame.",
              "Measure the width the track will cover. Let it run past the frame on each side, so the curtains can open fully clear of the glass.",
              "Measure the drop from the track to where the curtain should end: just above the floor, on the floor, or at the sill.",
              "Measure at both ends and in the middle. Floors and ceilings are not always level.",
              "Write down each window separately, with its room and position.",
            ],
          },
          {
            type: "p",
            text: "Give the curtain maker the track width and the drop, and tell them which heading style you want. They work out how much fabric the heading needs. Our [[curtain track and rod fitting|/services/curtains-blinds/curtain-track-rod-fitting]] service fits the track, and our [[curtain hanging|/services/curtains-blinds/curtain-hanging]] service hangs and dresses the curtains.",
          },
        ],
      },
      {
        heading: "How do you measure for blinds?",
        blocks: [
          {
            type: "p",
            text: "Decide first whether the blind will sit inside the window recess or outside it on the wall.",
          },
          { type: "h3", text: "Inside the recess" },
          {
            type: "ol",
            items: [
              "Measure the width at the top, middle and bottom of the recess. Use the smallest figure.",
              "Measure the height on the left, in the middle and on the right. Use the smallest figure.",
              "Measure the depth of the recess, and check it is deep enough for the brackets and for the window handles.",
            ],
          },
          { type: "h3", text: "Outside the recess" },
          {
            type: "ol",
            items: [
              "Measure the opening, then add an overlap on each side and above, so light doesn't leak round the edges.",
              "Check there is flat wall above the window for the brackets.",
              "Make sure the blind won't hit a window handle, a light switch or a door that opens next to it.",
            ],
          },
          {
            type: "p",
            text: "Our [[blinds installation|/services/curtains-blinds/blinds-installation]] service measures, fits and levels roller, vertical and other blinds.",
          },
        ],
      },
      {
        heading: "What does curtain and blind installation involve?",
        blocks: [
          {
            type: "p",
            text: "Installation is mostly about fixing into the right material and getting the track or blind level.",
          },
          {
            type: "ul",
            items: [
              "Concrete and blockwork: drilled and plugged with fixings sized for the weight.",
              "Gypsum ceilings and boards: need fixings made for hollow boards, or the track fixed through to the timber, metal frame or slab behind. Heavy curtains on gypsum alone can pull away.",
              "Hidden pipes and cables: the wall is checked before drilling, especially above windows where cables often run.",
              "Heavy or wide curtains: more brackets along the track so it doesn't sag.",
              "Cords and chains: fitted with a tensioner or cleat and kept out of children's reach. Cordless or motorised blinds avoid loose cords altogether.",
            ],
          },
        ],
      },
      {
        heading: "Can you take curtains and blinds to a new home?",
        blocks: [
          {
            type: "p",
            text: "Often yes, if the windows are a similar size. Measure the new windows before you move, and keep the brackets and fixings with each blind. Our [[curtain and blind removal and refitting|/services/curtains-blinds/remove-refit-curtains-blinds]] service takes them down and fits them in the new home.",
          },
          {
            type: "p",
            text: "If you rent, ask the landlord before drilling new holes, and check your tenancy contract for what has to be made good when you leave. Our [[move-out repairs guide|/blog/move-out-repairs-dubai]] covers filling old fixing holes. To book a measure or an installation through our [[curtains and blinds service|/services/curtains-blinds]], [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Are curtains or blinds better for blocking light in a bedroom?",
        answer:
          "Blackout curtains that run past the window on each side and down to the floor block the most light. A blackout roller blind inside the recess still lets some light in around the edges, so many people use both.",
      },
      {
        question: "Can a curtain track be fixed to a gypsum ceiling?",
        answer:
          "Yes, with fixings made for hollow boards for light curtains, or by fixing through to the frame or slab above for heavier ones. Gypsum alone is not strong enough for heavy curtains.",
      },
      {
        question: "Can blinds be fitted on sliding balcony doors?",
        answer:
          "Yes. Vertical blinds or a track that clears the opening work best, so the door can slide fully. A blind fixed to the door panel itself is another option for some doors.",
      },
      {
        question: "Should I measure windows myself or have them measured?",
        answer:
          "You can measure yourself using the steps above. For blinds made to measure, many people have the installer measure, so any mistake in the size is the installer's to fix.",
      },
      {
        question: "Which blinds suit a bathroom?",
        answer:
          "Choose blinds made for wet rooms, in materials that tolerate moisture and wipe clean. Avoid fabric blinds in a shower area.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["curtains-blinds", "handyman", "gypsum-false-ceiling"],
  },
  {
    slug: "painting-old-furniture-dubai",
    author: "nadem",
    title: "Painting Old Furniture: Preparation, Paint and Mistakes to Avoid",
    metaTitle: "Painting Old Furniture: Prep, Paint and Mistakes",
    description:
      "Furniture painting in Dubai: whether a piece is worth painting, the right primer for each surface, the preparation steps and how to ventilate safely.",
    keyword: "furniture painting",
    published: "2027-01-01",
    updated: "2027-01-01",
    readingMinutes: 6,
    image: {
      src: "/images/painting/spraying-wooden-chair-paint-booth-dubai.jpg",
      alt: "Painter spraying a wooden chair with paint in a spray booth",
      width: 1600,
      height: 1068,
    },
    quickAnswer:
      "To paint old furniture so it lasts, check it is solid first, then clean and degrease it, repair damage, sand to give the surface a key, and use a primer that suits the surface: wood, varnish, laminate or metal. Apply thin coats and let the paint cure fully before the piece is used.",
    keyTakeaways: [
      "Paint changes how furniture looks, not how it is built. Loose joints and swollen boards need repairing first.",
      "The primer has to suit the surface: bare wood, varnish, laminate and metal each need a different one.",
      "Thin coats with a light sand in between give a smoother, tougher finish than one thick coat.",
      "The U.S. EPA says paints and varnishes contain organic solvents and release organic compounds while you use them, so ventilate well.",
      "The EPA lists refinishing old furniture among activities that can expose people to lead, and advises against dry sanding lead paint.",
    ],
    sections: [
      {
        heading: "Is your furniture worth painting?",
        blocks: [
          {
            type: "p",
            text: "Furniture is worth painting when the frame is sound and only the surface looks worn. Before I quote for furniture painting, I check the piece itself.",
          },
          {
            type: "ul",
            items: [
              "Worth painting: solid wood or good plywood with scratches, faded varnish or a dated colour; sound metal frames; wardrobes and cabinets that open and close properly.",
              "Repair first: wobbly joints, loose legs, doors that sag or drawers that stick. Our [[cabinet and wardrobe repair|/services/carpentry/cabinet-wardrobe-repair]] service fixes these.",
              "Not usually worth it: chipboard that has swollen from water, or veneer lifting over a large area.",
              "Think twice: antiques and pieces with a valuable original finish. Painting them can lower their value.",
            ],
          },
        ],
      },
      {
        heading: "Which primer does each furniture surface need?",
        blocks: [
          {
            type: "p",
            text: "The primer is what makes the paint stick, so choose it for the surface you are painting.",
          },
          {
            type: "ul",
            items: [
              "Bare wood: a wood primer. Some woods, such as oak and mahogany, contain tannins that can bleed through light paint, so use a stain-blocking primer on them.",
              "Varnished or lacquered wood: clean, sand to dull the shine, then use a bonding primer made for glossy surfaces.",
              "Laminate and melamine: a primer sold for laminate or for hard, shiny surfaces. Ordinary primer peels off them.",
              "Metal: remove loose rust back to sound metal, then use a rust-inhibiting metal primer.",
              "Outdoor furniture: primers and paints rated for exterior use, because sun and heat break down interior paints.",
            ],
          },
        ],
      },
      {
        heading: "How do you prepare and paint old furniture?",
        blocks: [
          {
            type: "p",
            text: "Most of the work is preparation. This is the order I follow:",
          },
          {
            type: "ol",
            items: [
              "Take off handles, knobs and hinges, and label where each one goes.",
              "Clean and degrease the piece. Kitchen and dining furniture often carries grease that stops paint sticking.",
              "Fill dents, holes and open joints with a wood filler and let it dry.",
              "Sand the whole surface to dull it and give the primer a key, then remove all the dust.",
              "Apply the primer and let it dry as the label says.",
              "Apply thin top coats, sanding lightly between them with a fine abrasive.",
              "Let the paint cure before you put things on it, refit the hardware or close doors and drawers fully. Curing takes longer than drying, so follow the label.",
            ],
          },
          {
            type: "p",
            text: "Kitchen cabinet doors follow the same steps. For other ways to update a kitchen, read our guide to a [[kitchen and bathroom refresh without a full renovation|/blog/refresh-kitchen-bathroom-without-renovation-dubai]].",
          },
        ],
      },
      {
        heading: "Should you brush, roll or spray furniture paint?",
        blocks: [
          {
            type: "ul",
            items: [
              "Brush: good for detail, mouldings and small pieces. A good-quality brush and a paint that levels well reduce brush marks.",
              "Small foam roller: gives a smoother finish on flat doors, tops and panels.",
              "Spray: gives the smoothest, most even finish, especially on chairs, louvred doors and detailed pieces. It needs masking, space and good extraction, so it is usually done in a workshop or spray booth rather than in an apartment.",
            ],
          },
          {
            type: "p",
            text: "Our [[spray painting service|/services/spray-painting]] handles pieces that need a factory-like finish.",
          },
        ],
      },
      {
        heading: "Is it safe to sand and paint furniture indoors?",
        blocks: [
          {
            type: "p",
            text: "It can be, with good ventilation and care with old paint. The U.S. EPA notes that paints, varnishes and wax contain organic solvents and release organic compounds while you use them. It says levels of many VOCs are consistently higher indoors, up to ten times higher, than outdoors. It advises increasing ventilation when using these products and following label instructions carefully.",
          },
          {
            type: "p",
            text: "Old paint needs extra care. The EPA lists refinishing old furniture among activities that can expose people to lead, and its advice on lead-based paint is not to remove it yourself. If you must sand, wet the area first, sand as little as possible and clean up thoroughly. Most furniture in Dubai homes is too recent to have lead paint, but antiques and old imported pieces may not be. If you don't know what an old finish is, don't dry-sand it.",
          },
          {
            type: "ul",
            items: [
              "Open windows, and work near a window or on a covered balcony.",
              "Wear a dust mask when sanding, and vacuum the dust rather than sweeping it.",
              "Keep children and pets away while you sand and paint.",
              "Store and close tins and solvents away from the living area.",
            ],
          },
        ],
      },
      {
        heading: "Which finishes last on furniture in Dubai?",
        blocks: [
          {
            type: "p",
            text: "Choose the finish for how the piece is used. Tables, chairs and kitchen cabinets need a hard-wearing, washable paint. Bedroom furniture can take a softer finish. Outdoor furniture faces strong sun, heat and dust, so use exterior-rated paints, and remember that dark colours get hotter in the sun than light ones.",
          },
          {
            type: "p",
            text: "Don't paint outdoors in direct midday sun. Paint can dry too quickly to level out, and the label gives the temperature range for applying it.",
          },
          {
            type: "p",
            text: "Our [[furniture painting service|/services/furniture-painting]] repaints indoor and outdoor furniture, wood and metal. For doors, see our [[door painting service|/services/door-painting]]. To get a piece checked and quoted, [[contact us|/contact]] with a photo.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Can you paint furniture without sanding?",
        answer:
          "Some bonding primers are sold for use with little or no sanding, but a light sand still helps paint grip, especially on varnish and gloss. Cleaning and degreasing can never be skipped.",
      },
      {
        question: "Can you paint laminate or flat-pack furniture?",
        answer:
          "Yes, with a primer made for laminate or shiny surfaces, after cleaning and a light sand. Without the right primer, paint peels off laminate easily. Chipboard that has swollen from water should be replaced, not painted.",
      },
      {
        question: "How long should painted furniture be left before use?",
        answer:
          "Paint can feel dry within hours but take much longer to cure and harden. Follow the cure time on the label before you put heavy or hot items on it, or close doors and drawers fully.",
      },
      {
        question: "Is chalk paint durable on furniture?",
        answer:
          "Chalk-style paints are easy to use but usually need a sealing wax or topcoat to resist marks and water. On tables and kitchen furniture, a hard-wearing paint lasts longer.",
      },
      {
        question: "Should I paint or replace my kitchen cabinets?",
        answer:
          "If the cabinet boxes are sound and only the doors look tired, painting or replacing the doors is usually enough. Swollen or soft cabinet bases, especially under the sink, need repairing or replacing first.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA, Volatile Organic Compounds' Impact on Indoor Air Quality",
        url: "https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality",
      },
      {
        label: "U.S. EPA, Reduce the Risk of Lead Exposure at Home",
        url: "https://www.epa.gov/lead/protect-your-family-sources-lead",
      },
    ],
    relatedServiceSlugs: ["furniture-painting", "spray-painting", "carpentry"],
  },
  {
    slug: "washing-machine-repair-or-replace-dubai",
    author: "maghaz",
    title: "Washing Machine Repair or Replace? How to Decide",
    callLabel: "Book a Repair",
    description:
      "Washing machine repair or replace? Which faults are usually worth repairing in Dubai, which often mean a new machine, and what to ask before deciding.",
    keyword: "washing machine repair or replace",
    published: "2027-01-02",
    updated: "2027-01-02",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/washing-machine-drum-belt-repair-dubai.jpg",
      alt: "Technician replacing the drive belt on the drum of an opened washing machine",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Repair a washing machine when one replaceable part has failed, such as the drain pump, door seal, door lock, inlet valve or belt, and the rest of the machine is in good condition. Consider replacing it when the drum bearings fail on a sealed-tub model, the frame is rusting, parts are no longer available or faults keep coming back.",
    keyTakeaways: [
      "Drain pumps, door seals, door locks, inlet valves, hoses and belts are usually worth replacing.",
      "Worn drum bearings on a machine with a sealed tub often mean replacing the whole tub, which can make a new machine the better choice.",
      "Compare the full repair cost, including labour, with a similar new machine, and ask how old the machine is and what has failed before.",
      "Check whether the machine is still under the manufacturer's warranty before anyone else repairs it.",
      "A level machine, the right detergent dose and a clean filter help it last longer.",
    ],
    sections: [
      {
        heading: "Should you repair or replace a washing machine?",
        blocks: [
          {
            type: "p",
            text: "Repair a washing machine when the fault is one part and the machine is otherwise sound. Replace it when the fault is in the drum, tub or frame, when parts can no longer be found, or when it has had several faults in a short time.",
          },
          {
            type: "p",
            text: "The decision comes down to three things: what has failed, how old the machine is, and whether the parts are available. A technician can tell you the first and third after checking the machine. You know the second, and how often it has broken down before.",
          },
        ],
      },
      {
        heading: "Which washing machine faults are usually worth repairing?",
        blocks: [
          {
            type: "p",
            text: "Faults in parts that can be changed on their own are usually worth repairing.",
          },
          {
            type: "ul",
            items: [
              "Drain pump: a blocked or failed pump stops the machine draining. A blockage is often cleared without new parts. See our guide to a [[washing machine not draining|/blog/washing-machine-not-draining-dubai]].",
              "Door seal: a torn or mouldy seal on a front-loader leaks onto the floor, and can be replaced.",
              "Door lock: a faulty lock stops the machine starting or keeps the door shut after the cycle.",
              "Inlet valve and hoses: faults that stop the machine filling, or let it fill when it shouldn't.",
              "Drive belt: a worn or slipping belt stops the drum turning properly while the motor runs.",
              "Heating element: clothes come out cold, or the breaker trips when the machine heats.",
            ],
          },
        ],
      },
      {
        heading: "Which faults often mean replacing the washing machine?",
        blocks: [
          {
            type: "p",
            text: "Faults in the drum, the tub or the main structure are often the point where a new machine makes more sense.",
          },
          {
            type: "ul",
            items: [
              "Drum bearings on a sealed tub: loud rumbling on spin is often worn bearings. On many machines the tub is sealed, so the bearings can't be changed on their own and the whole tub has to be replaced.",
              "A cracked tub or a broken drum support (the spider arm), which can make the drum sag or knock.",
              "A failed main control board on an older model, when a replacement board is hard to find.",
              "Rust through the cabinet or frame.",
              "Several faults in a short time, which usually means more are coming.",
            ],
          },
        ],
      },
      {
        heading: "What should you ask before deciding?",
        blocks: [
          {
            type: "ol",
            items: [
              "How old is the machine, and what has been repaired before?",
              "What exactly has failed, and is the part available? How long will it take to arrive?",
              "What is the full repair cost, including labour, and how does it compare with a similar new machine?",
              "Is the machine still under the manufacturer's warranty? Repairs by someone else can affect the warranty, so check the warranty terms first.",
              "If you replace it, will the new machine fit the space and use the same water, waste and power connections?",
            ],
          },
          {
            type: "p",
            text: "If a repair costs close to the price of a new machine, and the machine is already old, replacing it is usually the better value. If the fault is a single part on a machine in good condition, repair usually is.",
          },
        ],
      },
      {
        heading: "How can you make a washing machine last longer?",
        blocks: [
          {
            type: "ul",
            items: [
              "Level the machine using its adjustable feet. A machine that rocks on spin puts extra wear on the bearings and suspension.",
              "Don't overload the drum. Follow the load size in the manual for each programme.",
              "Use the detergent dose on the pack. Too much detergent leaves residue and can cause foam faults.",
              "Leave the door and the detergent drawer open after washing so they dry, and wipe the door seal.",
              "Clean the pump filter as often as the manual says.",
              "Check the inlet hoses once in a while and replace any that bulge, crack or drip.",
            ],
          },
          {
            type: "p",
            text: "Hard water leaves scale on heating elements and fittings. Our guide to [[hard water damage to taps and heaters|/blog/hard-water-dubai-taps-heaters]] explains what scale does in Dubai homes.",
          },
        ],
      },
      {
        heading: "What happens when you book a washing machine repair?",
        blocks: [
          {
            type: "p",
            text: "Send us the make and model, a photo or video of the fault and any error code on WhatsApp. A technician checks the machine and its water, waste and power connections, then tells you what has failed and what the repair costs before any work starts. If the machine isn't worth repairing, we tell you.",
          },
          {
            type: "p",
            text: "Our [[washing machine repair|/services/appliance-repair/washing-machine-repair]] service covers front-loading and top-loading machines, and our [[appliance repair service|/services/appliance-repair]] covers other kitchen appliances. Top Tier Technical Services works in Dubai from 8 AM to 8 PM, 7 days a week. [[Contact us|/contact]] to book a visit.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How long does a washing machine last?",
        answer:
          "It varies with the make, how often the machine is used and how well it is looked after. Check the manufacturer's information for your model, and expect a machine used every day to wear sooner than one used a few times a week.",
      },
      {
        question: "Is it worth repairing an old washing machine?",
        answer:
          "It can be if the fault is a single part, the rest of the machine is sound and the part is available. If it needs a major part such as the tub or the main board, a new machine is often better value.",
      },
      {
        question: "Can the drum bearings be replaced?",
        answer:
          "On some machines, yes. On many newer machines the bearings sit in a sealed tub, so the whole tub has to be replaced, which costs much more.",
      },
      {
        question: "Is it safe to use a washing machine that leaks?",
        answer:
          "Water near an appliance plugged into the mains is a risk. Stop using it, unplug it, turn off its tap, dry the floor and find where the water comes from before using it again.",
      },
      {
        question: "Should I call the manufacturer or a local technician?",
        answer:
          "If the machine is still under the manufacturer's warranty, contact the manufacturer or its authorised service centre first. Outside the warranty, a local technician can check it and tell you whether it is worth repairing.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["appliance-repair", "plumbing", "handyman"],
  },
  {
    slug: "underground-water-tank-cleaning-after-rain-dubai",
    author: "maghaz",
    title: "Underground Water Tank Cleaning After Heavy Rain: What to Check",
    metaTitle: "Underground Water Tank Cleaning After Rain",
    callLabel: "Book a Tank Check",
    description:
      "Underground water tank cleaning after heavy rain in Dubai: how runoff gets in, what to check after a storm and when to stop using the water.",
    keyword: "underground water tank cleaning",
    published: "2027-01-04",
    updated: "2027-01-04",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/large-white-ground-water-storage-tank-dubai.jpg",
      alt: "Large white water storage tank standing at ground level beside a building in Dubai",
      width: 1600,
      height: 1120,
    },
    quickAnswer:
      "After heavy rain, check an underground water tank's manhole cover, vents and overflow pipe for standing water or gaps, and look at the water for cloudiness, colour, smell or debris. If runoff may have got in, stop drinking the water and have the tank drained, cleaned and disinfected before using it again.",
    keyTakeaways: [
      "Underground and ground-level tanks sit below or close to the surface, so rain runoff can reach them through loose manhole covers, vents, overflow pipes and cracks.",
      "After a storm, look at the tank's surroundings first: standing water over or around the manhole is the clearest warning sign.",
      "Cloudy, discoloured or smelly water, or silt and debris in the tank, means it needs cleaning and disinfecting before the water is used again.",
      "The WHO says microbial contamination from faeces poses the greatest risk to drinking-water safety, and runoff can carry it.",
      "Boiling kills bacteria, viruses and protozoa but does not remove chemicals, so it is a stopgap, not a substitute for cleaning the tank.",
    ],
    sections: [
      {
        heading: "Why does heavy rain matter for an underground water tank?",
        blocks: [
          {
            type: "p",
            text: "Heavy rain matters because an underground water tank sits at the lowest point of the water system, where runoff collects. A rooftop tank has rain falling on its lid. An underground or ground-level tank can have muddy water pooling around and over its manhole for hours after a storm.",
          },
          {
            type: "p",
            text: "Runoff in Dubai picks up whatever is on the ground: soil, sand, garden fertiliser, oil from driveways and, in places, sewage from overflowing drains. If that water finds a way into the tank, it mixes with the water you drink, cook with and shower in. This guide covers underground water tank cleaning after rain: how water gets in, what to check and when the tank needs to be cleaned. For the general signs that any tank is overdue, see our guide to the [[signs your water tank needs cleaning|/blog/signs-your-water-tank-needs-cleaning]].",
          },
        ],
      },
      {
        heading: "How can rainwater get into an underground tank?",
        blocks: [
          {
            type: "p",
            text: "Rainwater usually gets in through an opening that was never meant to be under water.",
          },
          {
            type: "ul",
            items: [
              "Manhole covers that are loose, cracked, missing a seal or set flush with the ground, so surface water flows straight over the edge.",
              "Air vents that open close to ground level, where standing water can reach them.",
              "Overflow pipes that run into a drain or a low part of the garden. When the drain backs up, water can flow the wrong way into the tank.",
              "Cracks in the tank walls or the concrete chamber around it, and gaps where pipes pass through.",
              "Inspection chambers and pump rooms next to the tank that flood and drain into it.",
            ],
          },
          {
            type: "p",
            text: "Most of these are easy to miss in dry weather. The first heavy rain of the winter is often when they show up.",
          },
        ],
      },
      {
        heading: "What should you check after a storm?",
        blocks: [
          {
            type: "p",
            text: "Check the outside of the tank first, then the water. Do not climb into the tank or lean into the opening: tank chambers are confined spaces, and the air inside can be unsafe.",
          },
          {
            type: "ol",
            items: [
              "Look at the ground around the manhole. Is there standing water, mud or a silt line over or around the cover?",
              "Check the cover. Is it in place, closed properly and undamaged? Is the seal or gasket still there?",
              "Find the vents and the overflow pipe. Were they under water, or is there debris around them?",
              "Look at the drain the overflow runs into. Did it back up or overflow during the rain?",
              "Run a cold tap fed from the tank into a clear glass. Look for cloudiness, colour, particles or a new smell.",
              "If you can see into the tank safely from outside, with a torch, look for a brown tint, floating debris or a layer of silt that wasn't there before.",
              "Take photos of anything you find. They help whoever cleans the tank see what happened.",
            ],
          },
          {
            type: "p",
            text: "If the area around your home flooded, work through the rest of our [[heavy rain home checklist|/blog/heavy-rain-home-checklist-dubai]] too. It covers roofs, drains and electrics after a storm.",
          },
        ],
      },
      {
        heading: "What are the signs that runoff has got into the tank?",
        blocks: [
          {
            type: "p",
            text: "The signs are changes in the water, and evidence that water reached the tank's openings.",
          },
          {
            type: "ul",
            items: [
              "Water from the taps that is cloudy, brown or yellow, or that leaves sediment in a glass.",
              "A musty, earthy or sewage smell from cold taps that wasn't there before the rain.",
              "Silt, sand, leaves or insects floating in the tank or collecting in tap filters.",
              "A mud or water line on the inside of the manhole cover or around the tank opening.",
              "Stomach upsets in the household after the rain. Tell your doctor the water may be affected.",
            ],
          },
          {
            type: "p",
            text: "Clear water is not proof that the tank is safe. Bacteria can't be seen, so if runoff reached an opening, treat the tank as affected even if the water looks normal.",
          },
        ],
      },
      {
        heading: "When should you stop drinking the tank water?",
        blocks: [
          {
            type: "p",
            text: "Stop drinking the water as soon as you suspect runoff got in, and use bottled water until the tank has been cleaned and disinfected.",
          },
          {
            type: "p",
            text: "The World Health Organization says microbial contamination of drinking water with faeces poses the greatest risk to drinking-water safety, and that contaminated water can transmit diseases such as diarrhoea, cholera, dysentery and typhoid. Runoff that has passed through drains and gardens can carry exactly that kind of contamination.",
          },
          {
            type: "p",
            text: "Until the tank is cleaned, the U.S. Environmental Protection Agency's emergency advice applies: only use bottled water or properly disinfected water for drinking, cooking, making drinks, washing dishes and brushing teeth. Boiling water at a rolling boil for at least one minute kills bacteria, viruses and protozoa. It does not remove heavy metals, salts or most other chemicals, so boiling is a short-term measure, not a fix for a contaminated tank.",
          },
        ],
      },
      {
        heading: "What does underground water tank cleaning after rain involve?",
        blocks: [
          {
            type: "p",
            text: "Cleaning after rain is the same full clean as a routine one, with extra attention to the silt and to where the water got in.",
          },
          {
            type: "ol",
            items: [
              "The water supply to the tank is isolated and the tank is pumped out.",
              "Silt, sand and sludge are removed from the floor of the tank.",
              "The walls, floor and underside of the cover are scrubbed and flushed.",
              "The tank is disinfected, then rinsed so no disinfectant is left in the water.",
              "The cover, seal, vents, overflow and any cracks are checked, and the way the runoff got in is noted so it can be fixed.",
              "The tank is refilled, and the household is told when the water can be used again.",
            ],
          },
          {
            type: "p",
            text: "Ask for a written note of what was found and what was done. Our [[underground water tank cleaning|/services/water-tank-cleaning/ground-underground-tank-cleaning]] service follows these steps for ground and underground tanks, and our [[water tank cleaning service|/services/water-tank-cleaning]] covers rooftop tanks as well.",
          },
        ],
      },
      {
        heading: "How can you stop rain getting into the tank next time?",
        blocks: [
          {
            type: "p",
            text: "Keep the openings above the water and the covers sealed.",
          },
          {
            type: "ul",
            items: [
              "Replace a cracked or loose manhole cover, and make sure its seal is in place.",
              "Where water pools over the cover, consider raising the manhole frame above the surrounding ground.",
              "Fit screens on vents and overflow pipes, and keep their openings clear of the ground.",
              "Keep the drain that takes the overflow clear, so it can't back up into the tank.",
              "Have cracks in the tank or its chamber repaired, and the gaps around pipes sealed.",
              "Before the rainy months, check that garden levels and paving slope away from the tank.",
            ],
          },
        ],
      },
      {
        heading: "What happens when you book a tank check after rain?",
        blocks: [
          {
            type: "p",
            text: "Send us photos of the manhole, the area around the tank and a glass of tap water on WhatsApp, with the type and rough size of the tank. We tell you whether it needs cleaning and arrange a visit. You can also [[contact us|/contact]] by phone or email.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Does every underground tank need cleaning after rain?",
        answer:
          "No. If the cover is sealed, the openings stayed above the water and the water looks, smells and tastes normal, the tank may be fine. If runoff reached the manhole, vents or overflow, have it checked and cleaned.",
      },
      {
        question: "Can I use the tank water for showering while I wait?",
        answer:
          "If you suspect contamination, it is safest to avoid using the water on broken skin, in the eyes or for young children until the tank has been cleaned. Use bottled water for drinking, cooking and brushing teeth.",
      },
      {
        question: "Is a rooftop tank affected by rain in the same way?",
        answer:
          "Less so, because runoff doesn't pool around it. A rooftop tank with a damaged or loose lid can still let in rainwater, dust and insects, so check the lid after a storm as well.",
      },
      {
        question: "Will adding chlorine to the tank myself make the water safe?",
        answer:
          "Not reliably. Silt and sludge in the tank use up the disinfectant, and the wrong dose can leave the water unsafe or unpleasant. The tank needs emptying and cleaning first, then disinfecting and rinsing.",
      },
      {
        question: "How soon after the rain should the tank be cleaned?",
        answer:
          "As soon as you can arrange it once you suspect runoff got in. Use bottled water until then, and keep the manhole closed so more debris can't get in.",
      },
    ],
    sources: [
      {
        label: "World Health Organization, Drinking-water fact sheet",
        url: "https://www.who.int/news-room/fact-sheets/detail/drinking-water",
      },
      {
        label: "U.S. EPA, Emergency Disinfection of Drinking Water",
        url: "https://www.epa.gov/ground-water-and-drinking-water/emergency-disinfection-drinking-water",
      },
    ],
    relatedServiceSlugs: ["water-tank-cleaning", "plumbing", "leak-detection"],
  },
  {
    slug: "ac-thermostat-not-working-dubai",
    author: "maghaz",
    title: "AC Thermostat Not Working? What to Check Before Replacing It",
    metaTitle: "AC Thermostat Not Working? Checks to Do First",
    callLabel: "Book a Repair",
    description:
      "AC thermostat not working? Check the display, settings, placement and breaker first, then learn when the fault is the thermostat or the AC unit in Dubai.",
    keyword: "ac thermostat not working",
    published: "2027-01-05",
    updated: "2027-01-05",
    readingMinutes: 6,
    image: {
      src: "/images/work/thermostat-installation/thermostat-wall-unit-cooling-28c-dubai.jpg",
      alt: "Digital AC thermostat on a wall showing a cooling setting of 28°C",
      width: 1440,
      height: 988,
    },
    quickAnswer:
      "When an AC thermostat is not working, first check the batteries where the model uses them, the mode and fan settings, the AC breaker, and whether sun, a lamp or a draught is affecting its reading. If those are fine, the fault may be the thermostat, its wiring or the AC unit, so have it tested before replacing anything.",
    keyTakeaways: [
      "A blank screen is often a power problem: flat batteries, a tripped breaker or a loose connection, not always a dead thermostat.",
      "A thermostat in direct sun, above a lamp or next to a door reads the wrong temperature and makes the AC run too long or too little.",
      "If the thermostat asks for cooling and the AC blows warm air, the problem is usually in the AC unit, such as low gas or a dirty coil, not the thermostat.",
      "Test the thermostat, its wiring and the AC unit before fitting a new thermostat, so you don't replace a part that works.",
    ],
    sections: [
      {
        heading: "Why is my AC thermostat not working?",
        blocks: [
          {
            type: "p",
            text: "An AC thermostat stops working for one of three reasons: it has no power, it is set or placed wrongly, or something has failed in the thermostat, its wiring or the AC unit it controls. The first two you can usually check yourself in a few minutes.",
          },
          {
            type: "p",
            text: "The thermostat is the switch and sensor on the wall. It measures the room temperature and tells the AC when to cool and when to stop. In a Dubai home that might control a split unit, a ducted system in a villa, or a fan coil unit on a chilled-water system in an apartment building. The controls look similar, but what sits behind them is different, and that matters when you work out where the fault is.",
          },
        ],
      },
      {
        heading: "What do the symptoms usually point to?",
        blocks: [
          {
            type: "p",
            text: "Match what you see to the most likely cause. This is a starting point, not a diagnosis.",
          },
          {
            type: "ul",
            items: [
              "Blank or flickering screen: flat batteries on models that use them, a tripped breaker or isolator, or a loose wire behind the thermostat.",
              "Screen on but the AC does not respond: the wrong mode is selected, a schedule or timer is overriding you, or the wiring between the thermostat and the AC has a fault.",
              "Room temperature shown is clearly wrong: the thermostat is in sun, near a heat source or in a draught, or its sensor has failed.",
              "AC runs non-stop or keeps switching on and off: a misreading thermostat, a setting far below the room temperature, or an AC that cannot reach the setting because it needs service.",
              "Buttons do nothing: a locked keypad (check the manual for the unlock step), a frozen display that needs a power reset, or a failed thermostat.",
              "Thermostat asks for cooling but the air is warm: usually the AC unit, such as low refrigerant gas, a dirty coil or filter, or a fault in the outdoor unit, not the thermostat.",
            ],
          },
        ],
      },
      {
        heading: "What can you check yourself first?",
        blocks: [
          {
            type: "p",
            text: "Work through these in order. Stop if you see burnt marks, smell burning or find loose wires, and call a technician instead.",
          },
          {
            type: "ol",
            items: [
              "Look at the display. If it is blank and the model uses batteries, fit new ones of the type shown in the manual.",
              "Check the mode. It should be on cool (often a snowflake symbol), not fan only, heat or dry.",
              "Set the temperature a few degrees below what the room shows, and wait a few minutes. Many systems have a short delay before the compressor starts.",
              "Check the fan setting. On auto the fan stops between cycles, which some people mistake for a fault.",
              "Turn off any schedule, timer, holiday or away mode, and check the keypad is not locked.",
              "Check the AC breaker and any isolator switch near the unit. If a breaker has tripped, reset it once. If it trips again, leave it off and see our guide to [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]].",
              "In an apartment on chilled water, ask building management whether the chilled-water supply or the fan coil unit has a known problem on your floor.",
            ],
          },
        ],
      },
      {
        heading: "Could the thermostat's position be the problem?",
        blocks: [
          {
            type: "p",
            text: "Yes. A thermostat only knows the temperature of the air around it, so a bad position gives a bad reading even when the thermostat works perfectly.",
          },
          {
            type: "ul",
            items: [
              "Direct sun through a window warms the thermostat, so it keeps calling for cooling after the room is cold.",
              "A lamp, TV or other warm appliance right below it has the same effect.",
              "A spot next to a door or in the path of the AC's own airflow cools it faster than the rest of the room, so the AC stops too early.",
              "An outside wall can be warmer than the room itself in summer.",
            ],
          },
          {
            type: "p",
            text: "If you suspect this, hold a separate room thermometer at the same height in the middle of the room and compare. A large gap that changes with the sun or the lights points to placement, not a fault. Moving a thermostat means new wiring, so it is a job for a technician.",
          },
        ],
      },
      {
        heading: "How do you tell a faulty thermostat from a faulty AC?",
        blocks: [
          {
            type: "p",
            text: "If the thermostat clearly asks for cooling and the AC does not cool, the AC is usually the problem. If the AC works but does not follow the thermostat, the thermostat or its wiring is more likely.",
          },
          {
            type: "p",
            text: "Warm air with the fan running is the classic AC fault, and our guide to [[a split AC not cooling with the fan running|/blog/split-ac-not-cooling-fan-running]] covers it. Low gas, a blocked filter, a dirty coil, a failed capacitor and outdoor unit faults all cause it, and none of them are fixed by a new thermostat. For rooms that cool poorly for other reasons, see [[why an AC is not cooling|/blog/why-is-my-ac-not-cooling]].",
          },
          {
            type: "p",
            text: "On the other side, a thermostat that shows the wrong temperature, ignores button presses after a power reset, or loses its settings is more likely to be at fault. Between the two sits the wiring and, on some systems, a control board in the AC unit that receives the thermostat's signal. A technician tests each part before deciding what to replace.",
          },
        ],
      },
      {
        heading: "When should the thermostat be replaced?",
        blocks: [
          {
            type: "p",
            text: "Replace the thermostat when testing shows it is the part that has failed, or when you want features an old one lacks.",
          },
          {
            type: "ul",
            items: [
              "The display stays blank with power confirmed at the thermostat.",
              "It reads the wrong temperature in a good position and cannot be recalibrated.",
              "Buttons or the touchscreen no longer respond after a reset.",
              "It is an old dial type and you want a digital thermostat with a schedule.",
              "Parts or a matching model are no longer available after a failure.",
            ],
          },
          {
            type: "p",
            text: "A replacement has to suit your system. Split, ducted and chilled-water systems are wired differently, and a thermostat that works with one may not work with another, so check compatibility before buying one yourself.",
          },
        ],
      },
      {
        heading: "What happens when you book a thermostat check?",
        blocks: [
          {
            type: "p",
            text: "Send us a photo of the thermostat, a short description of what it does, and the type of AC you have on WhatsApp. A technician checks whether the thermostat, the wiring or the AC unit is at fault before recommending a replacement, so you don't pay for a part that works.",
          },
          {
            type: "p",
            text: "Our [[thermostat installation and replacement|/services/thermostat-installation]] service fits, wires and tests new thermostats and sets them up with you. If the fault is in the AC itself, our [[AC maintenance and repair|/services/ac-maintenance-repair]] team handles it. You can also [[contact us|/contact]] with any questions.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Why is my thermostat screen blank?",
        answer:
          "The most common reasons are flat batteries on models that use them, a tripped breaker or isolator, or a loose connection. If power is confirmed at the thermostat and the screen stays blank, the thermostat has probably failed.",
      },
      {
        question: "Can a faulty thermostat stop the AC from cooling?",
        answer:
          "Yes. If it misreads the room or does not send the signal to cool, the AC won't cool properly. But if the thermostat asks for cooling and the air coming out is warm, the fault is usually in the AC unit.",
      },
      {
        question: "Why does my AC turn on and off every few minutes?",
        answer:
          "Short cycling can come from a thermostat placed in a draught or in the AC's own airflow, a misreading sensor, or a problem in the AC unit. Check the thermostat's position first, then have the system checked.",
      },
      {
        question: "Can I replace an AC thermostat myself?",
        answer:
          "It involves isolating the power and connecting wiring that differs between split, ducted and chilled-water systems. A wrong connection can damage the thermostat or the AC, so it is safer to have a technician fit it.",
      },
      {
        question: "Do I need a new thermostat when I service my AC?",
        answer:
          "No. A thermostat only needs replacing if it is faulty or you want different features. A routine AC service looks after the unit itself, and the technician can check the thermostat responds at the same time.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["thermostat-installation", "ac-maintenance-repair", "electrical"],
  },
  {
    slug: "why-epoxy-flooring-peels-dubai",
    author: "nadem",
    title: "Why Does Epoxy Flooring Peel? Causes and How to Prevent It",
    metaTitle: "Epoxy Flooring Peeling? Causes and Fixes",
    callLabel: "Get a Floor Quote",
    description:
      "Epoxy flooring peeling, lifting or bubbling? The usual causes, from damp concrete and poor preparation to hot tyres, and how a peeling floor is put right.",
    keyword: "epoxy flooring peeling",
    published: "2027-01-06",
    updated: "2027-01-06",
    readingMinutes: 7,
    image: {
      src: "/images/work/epoxy-flooring/epoxy-floor-coating-edge-detail-site-dubai.jpg",
      alt: "White epoxy coating applied over a grey primed concrete floor in a studio, with spiked shoes and paint tins on the uncoated part",
      width: 1600,
      height: 720,
    },
    quickAnswer:
      "Epoxy flooring peels when the coating never bonds properly to the concrete. The usual causes are damp rising through the slab, a surface that was not ground and cleaned, oil or an old sealer left underneath, coats that were too thin, or a product not made for the traffic. Peeling areas must be removed, not painted over.",
    keyTakeaways: [
      "Most epoxy flooring peeling is a bond failure between the coating and the concrete, not a fault in the top surface.",
      "Damp in the slab, dust or laitance, oil stains and old sealers are the most common reasons epoxy lets go.",
      "Epoxy that peels only under car tyres usually points to hot tyre pickup or a coating not made for vehicles.",
      "Never coat over peeling epoxy: the loose coating has to come off and the cause has to be fixed first.",
      "The back of a peeled flake often shows the cause: clean concrete, white dust, oil or a wet patch.",
    ],
    sections: [
      {
        heading: "Why does epoxy flooring peel?",
        blocks: [
          {
            type: "p",
            text: "Epoxy flooring peels because the coating has lost its grip on the floor underneath. Epoxy itself is hard and tough once it has cured, so when it lifts in sheets, flakes at the edges or rises in bubbles, the problem is almost always at the bond between the coating and the concrete or screed.",
          },
          {
            type: "p",
            text: "That bond depends on what happened before the first coat went down: how dry the slab was, how it was prepared and what was on the surface. This guide covers the usual causes of epoxy flooring peeling, how to tell which one you are looking at, and how a peeling floor is repaired so the new coating lasts.",
          },
        ],
      },
      {
        heading: "Which causes of epoxy flooring peeling are most common?",
        blocks: [
          {
            type: "p",
            text: "Most peeling floors trace back to one of these, and sometimes to two at once.",
          },
          {
            type: "ul",
            items: [
              "Damp in the concrete. Moisture rising through a ground-floor slab pushes against the coating from below. It is common on slabs laid without a damp barrier and on new concrete coated before it had dried out.",
              "Laitance and dust. Fresh concrete is left with a weak, powdery top layer called laitance. Coating over it, or over dust left after sweeping, bonds the epoxy to something that crumbles.",
              "No surface profile. Smooth, power-floated concrete is too slick for epoxy to key into. It normally needs grinding or shot blasting to open the surface first.",
              "Oil, grease and chemicals. Old oil stains in a garage or workshop, or residue from cleaning products, stop the primer from wetting the concrete.",
              "An old coating or sealer. Epoxy laid over floor paint, a curing compound or a previous sealer is only as strong as that old layer's grip on the floor.",
              "Coats that are too thin, or the wrong product. A thin floor paint used where a garage or workshop needs a full coating system wears through and lifts under traffic.",
              "Mixing and curing mistakes. Epoxy is two parts that must be mixed in the right ratio and used within its working time. Poor mixing leaves soft or sticky patches, and a second coat put on too early or too late can fail to bond to the first.",
              "Heat and humidity while it is laid. Working in a very hot garage, in direct sun or in high humidity can shorten the working time and affect how the surface cures.",
            ],
          },
        ],
      },
      {
        heading: "How can you tell what made your epoxy peel?",
        blocks: [
          {
            type: "p",
            text: "Pick up a loose flake and look at its underside. The back of the coating, and the floor it came off, usually tell you what went wrong.",
          },
          {
            type: "ul",
            items: [
              "Clean, smooth grey concrete with nothing stuck to the flake: the surface was not ground or profiled, so the epoxy never keyed in.",
              "A layer of white or grey powder on the back of the flake: laitance or dust was coated over.",
              "Dark, damp-looking concrete, blisters with liquid inside, or a white crust: moisture is coming up through the slab.",
              "An oily or shiny patch where the coating let go: oil or grease was left on the surface.",
              "Old paint or sealer attached to the back of the flake: the new coating was laid on a layer that was itself coming loose.",
              "The top coat separating from the coat below it: the recoat time between coats was missed or the first coat was contaminated.",
              "Soft, tacky spots that never hardened: the two parts were not mixed properly or in the right ratio.",
            ],
          },
          {
            type: "p",
            text: "If the floor is damp, fix that first. Nothing else matters until the slab is dry enough to coat, because any coating laid on a wet slab is likely to lift again.",
          },
        ],
      },
      {
        heading: "Why does garage epoxy peel where the car tyres sit?",
        blocks: [
          {
            type: "p",
            text: "Peeling in two neat strips where the car parks is usually hot tyre pickup. Tyres get hot on the road, and when a hot tyre sits on the coating and then pulls away, it can lift a coating that is too soft or not made for vehicles.",
          },
          {
            type: "p",
            text: "In a Dubai villa garage, where a car comes in off hot roads for much of the year, this matters more than in a cooler climate. The fix is a coating system made for vehicle traffic, applied at the right thickness on a properly ground floor, and left to cure fully before the car is parked on it.",
          },
        ],
      },
      {
        heading: "Can you put a new coat over peeling epoxy?",
        blocks: [
          {
            type: "p",
            text: "No. A new coat laid over peeling epoxy is only as good as the old coating underneath, and that has already lost its bond. The loose coating has to come off first.",
          },
          {
            type: "p",
            text: "If only a small area is lifting and the rest of the floor is firmly bonded, a patch repair can work: the loose area is cut back to sound coating, the concrete is prepared and the area is recoated. If the coating is lifting in many places, the whole floor usually needs stripping back to bare concrete.",
          },
        ],
      },
      {
        heading: "How is a peeling epoxy floor repaired?",
        blocks: [
          {
            type: "ol",
            items: [
              "Find the cause. Check the flakes and the bare concrete, and test the slab for damp, for example with a moisture meter or a sheet of plastic taped to the floor to see if moisture collects under it.",
              "Remove all loose coating by scraping and grinding until only firmly bonded coating or bare concrete is left.",
              "Fix the cause: degrease oil stains, grind off laitance and old sealers, and deal with damp before any new coating goes on. A slab with rising damp may need a damp-tolerant primer or a different system.",
              "Repair cracks, holes and joints so they don't show through the new finish.",
              "Vacuum the floor so no dust is left.",
              "Prime, then apply the base and top coats in stages, within the recoat times on the product data sheet.",
              "Keep foot traffic and cars off the floor until it has cured for the time the manufacturer gives.",
            ],
          },
          {
            type: "p",
            text: "Our [[epoxy flooring service|/services/epoxy-flooring]] covers recoating and repairing existing epoxy floors as well as new floors, with the surface checked, cleaned, ground and patched before coating.",
          },
        ],
      },
      {
        heading: "How do you stop a new epoxy floor peeling?",
        blocks: [
          {
            type: "ul",
            items: [
              "Check the slab for damp before coating, especially on ground-floor slabs and new concrete.",
              "Grind or shot blast the surface, and vacuum it clean, rather than relying on sweeping.",
              "Remove oil stains, old paint and sealers completely.",
              "Choose a product made for the traffic: a garage or workshop needs more than a decorative floor paint.",
              "Mix each batch in the ratio on the data sheet, and use it within its working time.",
              "Lay it in the conditions the product allows, out of direct sun, and keep to the recoat and curing times.",
              "Ventilate while it is applied and while it cures. The U.S. Environmental Protection Agency advises increasing ventilation when using products that release VOCs, such as paints and solvents, and following the label precautions.",
            ],
          },
          {
            type: "p",
            text: "After a new-build or renovation, a floor is often full of dust and cement residue. Our guide to [[floor cleaning after construction|/blog/post-construction-floor-cleaning-dubai]] explains what that clean involves.",
          },
        ],
      },
      {
        heading: "What should you send us if your epoxy is peeling?",
        blocks: [
          {
            type: "p",
            text: "Send a few photos on WhatsApp: the whole floor, a close-up of the peeling area and the back of a loose flake if you can. Tell us whether it is a garage, a studio, a shop or a workshop, whether it is on the ground floor, and roughly when it was coated. We will tell you what the photos suggest and what the repair is likely to involve, then confirm it on site.",
          },
          {
            type: "p",
            text: "You can [[contact us|/contact]] for a free quote from photos.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is peeling epoxy covered by a warranty?",
        answer:
          "It depends on who laid it and what they agreed in writing. Check the quotation or contract from the original installer, and contact them first if the floor is still within any period they gave.",
      },
      {
        question: "How long should epoxy cure before I park a car on it?",
        answer:
          "It depends on the product and the temperature, so follow the curing times on the manufacturer's data sheet. Parking on it too early is one of the reasons garage coatings lift under the tyres.",
      },
      {
        question: "Can I use epoxy on a floor with rising damp?",
        answer:
          "Ordinary epoxy laid on a damp slab is likely to blister or lift. Some primers are made to tolerate a degree of moisture, but the damp has to be measured first so the right system can be chosen.",
      },
      {
        question: "Why is my epoxy floor bubbling?",
        answer:
          "Bubbles that appear soon after coating are often air or solvent trapped while the coating cured. Blisters that grow later, or hold liquid, usually mean moisture is coming up through the concrete.",
      },
    ],
    sources: [
      {
        label: "U.S. EPA, Volatile Organic Compounds' Impact on Indoor Air Quality",
        url: "https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality",
      },
    ],
    relatedServiceSlugs: ["epoxy-flooring", "painting", "industrial-painting"],
  },
  {
    slug: "pool-losing-water-evaporation-or-leak-dubai",
    author: "maghaz",
    title: "Is Your Pool Losing Water? Evaporation or a Leak",
    callLabel: "Book a Pool Check",
    description:
      "Pool losing water in Dubai? How to tell normal evaporation from a leak with the bucket test, where leaks usually are and what to check before calling.",
    keyword: "pool losing water",
    published: "2027-01-07",
    updated: "2027-01-07",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/pool-pump-pit-technician-toolbox-dubai.jpg",
      alt: "Pool technician with a toolbox beside the pump and filter in a villa pool plant pit",
      width: 1600,
      height: 1069,
    },
    quickAnswer:
      "A pool losing water is not always leaking. Sun, heat, wind and splashing all lower the level. To tell the difference, do a bucket test: if the pool drops noticeably more than a bucket of pool water beside it over the same days, the pool is probably leaking and the pump, filter and pipework should be checked.",
    keyTakeaways: [
      "Every outdoor pool loses some water to evaporation, and Dubai's sun, heat and wind make that loss higher than many owners expect.",
      "The bucket test compares the pool with a bucket of its own water, so weather affects both the same way.",
      "If the pool drops faster than the bucket, a leak is likely. If the two drop by about the same amount, it is evaporation.",
      "Most leaks a homeowner can see are in the plant room: the pump, filter, valves and the pipework around them.",
      "Leaks in buried pipes or in the pool shell usually need a specialist leak-detection or pool contractor to find.",
    ],
    sections: [
      {
        heading: "Why is my pool losing water?",
        blocks: [
          {
            type: "p",
            text: "A pool loses water for three reasons: evaporation, water carried out of the pool, and leaks. Only the last one is a fault. The first two are part of owning an outdoor pool in Dubai, and the trick is to know how much of each to expect before you start looking for a leak.",
          },
          {
            type: "ul",
            items: [
              "Evaporation: water turns to vapour from the surface. Strong sun, warm water, dry air and wind all speed it up.",
              "Water carried out: splashing, swimmers getting out wet, and backwashing the filter, which sends pool water to the drain on purpose.",
              "Leaks: water escaping through the equipment, the pipes or the pool itself.",
            ],
          },
          {
            type: "p",
            text: "If the pool has been busy with swimmers, or the filter was backwashed recently, a drop in the level is expected. If none of that happened and the level still falls steadily day after day, it is worth testing.",
          },
        ],
      },
      {
        heading: "How does Dubai's weather affect evaporation?",
        blocks: [
          {
            type: "p",
            text: "Dubai's weather makes evaporation higher than in cooler, more humid places, so a falling level on its own does not mean a leak.",
          },
          {
            type: "p",
            text: "Long hours of strong sun warm the water and the surface. Wind across the pool carries the moist air away and lets more water evaporate. Dry days speed it up further. A pool heated in winter can also lose more water than an unheated one, because warm water evaporates faster than cool water. A pool cover, used when the pool is not in use, reduces evaporation.",
          },
          {
            type: "p",
            text: "Because the loss changes with the weather, there is no single figure that tells you what is normal for your pool. That is why the bucket test compares the pool with itself, under the same conditions.",
          },
        ],
      },
      {
        heading: "How do you do the bucket test?",
        blocks: [
          {
            type: "p",
            text: "The bucket test puts a bucket of pool water on the pool step, so it sits in the same sun, wind and temperature as the pool. Then you compare how far each one drops.",
          },
          {
            type: "ol",
            items: [
              "Top the pool up to its normal level, and don't add water again until the test is finished.",
              "Fill a plastic bucket with pool water to about 10 cm from the top and stand it on the first or second step, so the water inside and outside the bucket is at a similar level. Put a weight in the bucket if it might float or tip.",
              "Mark the water level inside the bucket with a waterproof marker or tape.",
              "Mark the pool's water level on the outside of the bucket, or on the skimmer opening or a tile.",
              "Leave the pump running on its normal schedule for 24 hours, and don't use the pool or backwash during the test.",
              "After 24 hours, compare the drop inside the bucket with the drop in the pool.",
              "Repeat the test with the pump switched off for 24 hours. This shows whether the leak is on the pressure side of the system, which is pushing water back to the pool.",
            ],
          },
          {
            type: "p",
            text: "If the pool dropped noticeably more than the bucket, there is probably a leak. If the two dropped by about the same amount, the loss is evaporation. If the pool loses more with the pump running than with it off, look first at the equipment and the return pipes. If the loss is the same either way, the leak is more likely in the pool itself or the pipes below the water line.",
          },
        ],
      },
      {
        heading: "Where do pool leaks usually happen?",
        blocks: [
          {
            type: "p",
            text: "Most pool leaks are at joints and fittings, where parts meet and seals wear, rather than in the middle of the pool wall.",
          },
          {
            type: "ul",
            items: [
              "The pump: a worn shaft seal, a cracked housing or a loose lid can drip water, or let air in on the suction side.",
              "The filter: a damaged lid O-ring, a loose drain plug or a cracked tank.",
              "Valves: the backwash or multiport valve can let water bypass to the drain when it should be closed.",
              "Plant room pipework and unions: joints that drip, or pipes that crack after years in the heat.",
              "Skimmers and return fittings: the seal between the fitting and the pool wall can crack or shrink.",
              "Light niches: water can escape around the light housing or along its cable conduit.",
              "The pool shell: cracks in the render, or tiles that have lifted or fallen off, can mean water is getting behind the finish.",
              "Buried pipes between the plant room and the pool, which can't be seen without specialist equipment.",
            ],
          },
        ],
      },
      {
        heading: "What can you check yourself before calling someone?",
        blocks: [
          {
            type: "p",
            text: "You can look for most of the visible signs without opening any equipment.",
          },
          {
            type: "ul",
            items: [
              "Damp ground, puddles or green patches near the plant room or between it and the pool.",
              "Water dripping under the pump or filter, or rust and white scale on fittings, which shows where water has been escaping.",
              "Air bubbles in the pump's strainer basket, or bubbles coming out of the return jets, which can mean air is getting into the suction side.",
              "Water running from the backwash line into the drain when the filter is not being backwashed.",
              "Cracks, loose tiles or gaps around skimmers, lights and return fittings. Check these from the pool edge when the water is calm.",
              "A water bill or a tank that suddenly needs refilling more than usual, if your pool is topped up automatically.",
            ],
          },
          {
            type: "p",
            text: "Switch the pump off at its isolator before touching anything in the plant room. Don't open the pump, filter or electrical parts, and don't run the pump dry. If the pool uses an automatic filler, note that it can hide a leak by refilling the pool, so turn it off during the bucket test.",
          },
        ],
      },
      {
        heading: "What does Top Tier check and repair?",
        blocks: [
          {
            type: "p",
            text: "Our [[swimming pool maintenance|/services/swimming-pool-maintenance]] team checks the pump, the strainer basket, the filter and the pipework in the plant room, and looks at the skimmers and fittings around the pool.",
          },
          {
            type: "ul",
            items: [
              "Leaking pump seals, filter lids, unions and plant room pipe joints are repaired, and worn seals replaced.",
              "If a pump or filter is not worth repairing, we can replace it. See our [[pool pump and filter maintenance|/services/swimming-pool-maintenance/pump-filter-maintenance]] service.",
              "We tell you about cracked tiles, leaks or worn equipment we notice during the visit.",
            ],
          },
          {
            type: "p",
            text: "If the leak is in the buried pipework or in the pool shell itself, finding it usually needs a specialist leak-detection or pool construction contractor. We will tell you if the signs point that way, so you can call the right people.",
          },
          {
            type: "p",
            text: "Regular care helps you spot a problem early. Our [[swimming pool maintenance checklist for Dubai villas|/blog/pool-maintenance-checklist-dubai-villa]] covers the daily, weekly and monthly checks.",
          },
        ],
      },
      {
        heading: "How do you book a pool check?",
        blocks: [
          {
            type: "p",
            text: "Send us your bucket test result, photos of the plant room and any damp patches, and your community or address on WhatsApp, or use our [[contact page|/contact]]. We will arrange a visit to check the equipment and fittings.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "How long should a bucket test run?",
        answer:
          "Run it for at least 24 hours with the pump on its normal schedule, then repeat it for 24 hours with the pump off. Don't swim, backwash or top up the pool while the test is running.",
      },
      {
        question: "Can rain or a windy day spoil the bucket test?",
        answer:
          "Rain adds water to both the bucket and the pool, so it can hide a small loss. Wind affects both the same way. If it rains during the test, start it again.",
      },
      {
        question: "Why does my pool lose more water when the pump is running?",
        answer:
          "That usually points to a leak on the pressure side, between the pump and the return fittings, such as a valve, a union or a return pipe. The pump pushes water out through the leak only while it runs.",
      },
      {
        question: "Is a leaking pool dangerous?",
        answer:
          "A small leak is mainly a waste of water, but water escaping under the ground can wash out soil and damage paving or the ground near the pool over time. Water near the pump's electrics is a risk, so keep the plant room dry and switch off at the isolator if there is water around the equipment.",
      },
      {
        question: "Should I keep topping up a leaking pool?",
        answer:
          "Keep the water above the skimmer opening so the pump doesn't draw in air, but have the leak found soon. Constant topping up also changes the water chemistry, so test and balance the water more often until it is fixed.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["swimming-pool-maintenance", "villa-maintenance", "plumbing"],
  },
  {
    slug: "signs-home-needs-rewiring-dubai",
    author: "maghaz",
    title: "Does Your Home Need Rewiring? Warning Signs to Look For",
    metaTitle: "Home Rewiring: Warning Signs to Look For",
    callLabel: "Book an Electrician",
    description:
      "Home rewiring warning signs: repeated tripping, warm sockets, burning smells, too few sockets. What to do now and what a partial or full rewire involves.",
    keyword: "home rewiring",
    published: "2027-01-08",
    updated: "2027-01-08",
    readingMinutes: 6,
    image: {
      src: "/images/services/dubai/conduit-cables-rewiring-wall-dubai.jpg",
      alt: "New electrical cables run through conduit chased into a wall during a home rewiring job",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "A home may need rewiring when breakers or the RCD trip again and again, sockets or switches feel warm or look scorched, you smell burning or hear buzzing, lights flicker, or you rely on extension leads. An electrician should test the wiring first, because many of these faults can be repaired without a full rewire.",
    keyTakeaways: [
      "A burning smell, scorch marks, smoke or a socket that is hot to touch are reasons to switch off and call an electrician the same day.",
      "Repeated tripping, flickering lights and constant use of extension leads are signs to have the wiring tested soon.",
      "Not every sign means a full rewire: a single circuit, socket or board is often repaired or replaced on its own.",
      "A renovation, a new kitchen, extra ACs or an EV charger is the right moment to check whether the wiring and board can take the load.",
      "In Dubai, the electricity supply comes through DEWA, so any change to the supply or the load should be planned with a qualified electrician.",
    ],
    sections: [
      {
        heading: "Which home rewiring warning signs need action today?",
        blocks: [
          {
            type: "p",
            text: "Some signs mean heat is building up somewhere in the wiring, and they should not wait. If you notice any of these, stop using the circuit and call an electrician the same day.",
          },
          {
            type: "ul",
            items: [
              "A burning or hot plastic smell near a socket, switch, light fitting or the distribution board.",
              "Scorch marks, brown or black discolouration, or melted plastic on a socket, plug or switch.",
              "A socket, switch or plug that feels hot to touch, rather than just slightly warm from a heavy appliance.",
              "Sparks or crackling when you plug something in or flick a switch.",
              "Smoke from any electrical fitting. Leave the room, switch off at the board if it is safe to reach, and call for help.",
            ],
          },
        ],
      },
      {
        heading: "Which signs mean you should have the wiring checked soon?",
        blocks: [
          {
            type: "p",
            text: "Other signs are not emergencies on their own, but they point to wiring that is overloaded, ageing or damaged. Book an electrician to test it before the problem grows.",
          },
          {
            type: "ol",
            items: [
              "Breakers or the RCD trip again and again, especially on the same circuit. Our guide to [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]] explains the usual causes and what you can safely check yourself.",
              "Lights flicker or dim when a large appliance or the AC starts.",
              "A buzzing or humming sound from a socket, switch or the board.",
              "Sockets that are loose, so plugs fall out or only work at an angle.",
              "Too few sockets, so extension leads and adaptors are plugged in around the home, sometimes one into another.",
              "Cable that looks brittle, cracked or crumbling where it enters a fitting, or wiring in several different colours and types added at different times.",
              "Parts of the home wired after the original build, for example a converted garage or a room added on, where nobody knows how the wiring was done.",
            ],
          },
        ],
      },
      {
        heading: "Does every warning sign mean a full home rewiring?",
        blocks: [
          {
            type: "p",
            text: "No. A full rewire replaces the wiring throughout the home, and it is usually the answer only when the installation as a whole is old, damaged or far too small for how the home is used today.",
          },
          {
            type: "p",
            text: "Many faults are local. A scorched socket may need a new socket and a remade connection. A circuit that trips may have one faulty appliance or one damaged length of cable. An old board may need upgrading while the cables in the walls are still sound. An electrician finds out which of these it is by testing, not by looking at the fittings alone.",
          },
          {
            type: "ul",
            items: [
              "Repair: one socket, switch, joint or length of cable is faulty and the rest of the circuit tests well.",
              "Partial rewiring: one circuit or one area, such as the kitchen or a room added later, is overloaded or damaged.",
              "Full rewiring: the wiring is old, damaged in many places, or its condition is unknown, and the home now carries far more load than it was wired for.",
            ],
          },
        ],
      },
      {
        heading: "When should you check the wiring even without a fault?",
        blocks: [
          {
            type: "p",
            text: "Some changes to a home are a good moment to ask whether the wiring and the board can carry what you are adding, before anything goes wrong.",
          },
          {
            type: "ul",
            items: [
              "A renovation or fit-out, when walls and ceilings are opened anyway and new cables are easier to run.",
              "A new kitchen with an electric oven, hob, dishwasher and other large appliances on their own circuits.",
              "Extra AC units, a larger water heater or a home office with several computers and screens.",
              "An electric vehicle charger, which is a large load that normally needs its own circuit.",
              "Buying or renting an older villa or apartment whose wiring history you don't know.",
              "After a water leak or flooding has reached sockets, switches, the board or cables in the walls or ceiling.",
            ],
          },
          {
            type: "p",
            text: "In Dubai, homes take their electricity supply from DEWA (Dubai Electricity and Water Authority). If the new load means the supply itself needs to change, that has to be arranged through DEWA, so plan it with a qualified electrician before you buy large new equipment.",
          },
        ],
      },
      {
        heading: "What should you do while you wait for an electrician?",
        blocks: [
          {
            type: "ol",
            items: [
              "Stop using the socket, switch or circuit that shows the problem, and unplug what is connected to it if it is safe to touch.",
              "Switch off that circuit's breaker at the distribution board. If you can't tell which one it is, or the board itself smells or looks scorched, switch off the main switch.",
              "Don't open the board, take fittings off the wall or try to rewire anything yourself.",
              "Don't keep resetting a breaker or RCD that trips straight away. It is tripping to protect the circuit.",
              "Take photos of the fitting, the board and any marks, and note when the problem happens, for example only when the AC or the oven is on. This helps the electrician find the cause faster.",
            ],
          },
        ],
      },
      {
        heading: "What does home rewiring involve?",
        blocks: [
          {
            type: "p",
            text: "A rewire is a planned job, not just new cable. It starts with a survey of the existing wiring and a conversation about how the home is used, so the new circuits match the load.",
          },
          {
            type: "ol",
            items: [
              "Plan the circuits: how many are needed, where the sockets, switches and light points go, and what each circuit must carry.",
              "Remove the old wiring, or isolate it and make it safe, so no dead or unsafe cable is left in the walls.",
              "Run new cables in conduit or trunking, with joints in proper enclosures.",
              "Fit the new sockets, switches and light points in the agreed positions.",
              "Fit or upgrade the distribution board with suitable protection where the installation needs it.",
              "Test and label every circuit before the power is restored, then make good the walls and ceilings ready for painting.",
            ],
          },
          {
            type: "p",
            text: "The work can often be phased room by room, so part of the home stays in use. Opening walls is the disruptive part, which is why a rewire fits well with a renovation that replaces the finishes anyway.",
          },
        ],
      },
      {
        heading: "How do you book a wiring check with Top Tier?",
        blocks: [
          {
            type: "p",
            text: "Send photos of the problem socket, switch or board on WhatsApp, with a note of what happens and when. We check the wiring and tell you whether a repair is enough or whether [[home rewiring|/services/electrical/home-rewiring]] is worth considering, and we agree the scope and price before any work starts.",
          },
          {
            type: "p",
            text: "Smaller faults such as sockets, switches, lights and tripping circuits are covered by our [[electrical works|/services/electrical]] service. To arrange a visit, [[contact us|/contact]].",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is a warm socket normal?",
        answer:
          "A socket can feel slightly warm while a heavy appliance such as a heater or iron runs on it. A socket that is hot, discoloured or smells of burning is not normal. Switch it off and have it checked.",
      },
      {
        question: "Can I use extension leads instead of rewiring?",
        answer:
          "Extension leads are fine for occasional use, but relying on them in every room, or plugging one into another, can overload a socket. Needing them everywhere is a sign the home needs more sockets or circuits.",
      },
      {
        question: "Can I stay at home during a rewire?",
        answer:
          "Often, yes, if the work is phased by area so that some rooms keep power while others are rewired. Agree the phasing before the job starts.",
      },
      {
        question: "Does a new AC or EV charger mean I need rewiring?",
        answer:
          "Not always. It may only need a new dedicated circuit. An electrician checks whether the existing wiring, the board and the supply can take the extra load before it is installed.",
      },
      {
        question: "Should I have the wiring checked after a water leak?",
        answer:
          "Yes. If water has reached sockets, switches, the board or cables in a wall or ceiling, switch off the affected circuits and have them tested before you use them again.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["electrical", "handyman", "renovation-fit-out"],
  },
  {
    slug: "gypsum-partition-or-block-wall-dubai",
    author: "maghaz",
    title: "Gypsum Partition or Block Wall? Choosing for a Dubai Home or Office",
    metaTitle: "Gypsum Partition or Block Wall? How to Choose",
    callLabel: "Get a Partition Quote",
    description:
      "Gypsum partition or block wall? Compare speed, weight, mess, sound, moisture and fixings to choose the right wall for a Dubai apartment, villa or office.",
    keyword: "gypsum partition",
    published: "2027-01-09",
    updated: "2027-01-09",
    readingMinutes: 7,
    image: {
      src: "/images/services/dubai/gypsum-partition-metal-frame-dubai.jpg",
      alt: "Metal stud frame of a gypsum partition wall being built inside a room before boarding",
      width: 1920,
      height: 1280,
    },
    quickAnswer:
      "Choose a gypsum partition when you want a new wall built quickly, with little mess and little weight on the floor slab, in a dry room such as a bedroom or office. Choose a block wall where the wall will be wet, must carry very heavy fixings along its length, or where your building asks for one.",
    keyTakeaways: [
      "A gypsum partition is a non-structural wall: a light metal-stud frame with gypsum board fixed on both sides.",
      "Gypsum partitions go up faster, weigh far less and make less dust and debris than block walls.",
      "Insulation in the cavity and extra layers of board improve sound privacy in a gypsum partition.",
      "Heavy items such as wall-mounted TVs and cabinets need backing fixed inside the frame before it is closed.",
      "In Dubai towers and many communities, ask building management for their fit-out rules and approvals before any new wall is built.",
    ],
    sections: [
      {
        heading: "What is the difference between a gypsum partition and a block wall?",
        blocks: [
          {
            type: "p",
            text: "A gypsum partition is a light, dry-built wall, and a block wall is a heavy, wet-built one. Both can divide a room, but they are made, fixed and finished in very different ways.",
          },
          {
            type: "p",
            text: "A gypsum partition starts with metal tracks fixed to the floor and ceiling. Metal studs stand between them, cables and insulation go inside, and gypsum boards are screwed to both sides. The joints are taped and finished so the wall is ready for paint. A block wall is built from concrete blocks laid in mortar, then plastered on both sides once the mortar has set.",
          },
          {
            type: "p",
            text: "Neither wall in a fit-out holds up the building. Partitions of either kind are added inside an existing structure, so any change to the structure itself is a different job for an engineer.",
          },
        ],
      },
      {
        heading: "How do gypsum partitions and block walls compare?",
        blocks: [
          {
            type: "p",
            text: "Here are the two side by side on the points that usually decide it.",
          },
          {
            type: "p",
            text: "Gypsum partition:",
          },
          {
            type: "ul",
            items: [
              "Speed: built and boarded in a short time, with no waiting for mortar or plaster to cure.",
              "Weight: light, so it adds little load to the floor slab, which matters on upper floors.",
              "Mess: cutting boards and fixing screws makes far less dust and rubble than blockwork.",
              "Services: cables and small pipes run inside the frame before the boards go on.",
              "Changes later: easier to open up, alter or remove.",
              "Finish: smooth board surface ready for painting once the joints are finished.",
            ],
          },
          {
            type: "p",
            text: "Block wall:",
          },
          {
            type: "ul",
            items: [
              "Speed: slower, because the mortar and plaster need time to set and dry.",
              "Weight: heavy, so the floor has to be able to take the extra load.",
              "Mess: cutting blocks and mixing mortar and plaster makes much more dust and waste.",
              "Services: cables and pipes are chased into the blocks after the wall is built.",
              "Changes later: harder and messier to alter or remove.",
              "Strength: a solid surface that takes heavy fixings almost anywhere along the wall.",
            ],
          },
        ],
      },
      {
        heading: "Is a gypsum partition good enough for sound privacy?",
        blocks: [
          {
            type: "p",
            text: "A gypsum partition can give good privacy between rooms if it is built for it, but a plain single-board wall with an empty cavity will let noticeably more sound through.",
          },
          {
            type: "p",
            text: "To make a gypsum partition quieter:",
          },
          {
            type: "ol",
            items: [
              "Fill the cavity with insulation. This is the biggest single improvement.",
              "Use two layers of board on each side instead of one.",
              "Take the wall right up to the structural ceiling, not just to a false ceiling, or sound travels over the top.",
              "Seal the gaps at the floor, the ceiling and around sockets and door frames.",
              "Fit a solid door with seals. A hollow door in a well-built wall is usually the weakest point.",
            ],
          },
          {
            type: "p",
            text: "For a bedroom, a home office or a meeting room, tell whoever quotes for the wall that privacy matters, so insulation and extra boards are included in the price from the start.",
          },
        ],
      },
      {
        heading: "Can you use a gypsum partition in a bathroom or kitchen?",
        blocks: [
          {
            type: "p",
            text: "Yes, in the right place and with the right board. Standard gypsum board is for dry rooms. Where there is steam or occasional splashing, moisture-resistant board is used instead.",
          },
          {
            type: "ul",
            items: [
              "Kitchens and utility rooms: moisture-resistant board is the usual choice behind splashback areas.",
              "Bathrooms away from the shower: moisture-resistant board, with the finish chosen for a humid room.",
              "Shower walls and areas that get soaked every day: these need a wall and waterproofing system made for constant water, and many people choose blockwork with a tiled finish there.",
            ],
          },
          {
            type: "p",
            text: "Steam and condensation cause damp in bathrooms, so a working extractor fan matters whichever wall you choose.",
          },
        ],
      },
      {
        heading: "Can you hang a TV or cabinets on a gypsum partition?",
        blocks: [
          {
            type: "p",
            text: "Yes, if the wall is planned for it. Heavy items need solid backing fixed between the studs before the boards go on.",
          },
          {
            type: "p",
            text: "Backing can be timber or metal fixed inside the frame at the height of the TV bracket, the kitchen wall cabinets, the basin or the shelves. Light items such as pictures and small mirrors can use fixings made for hollow walls, but a large TV or a run of cabinets should never hang from the board alone.",
          },
          {
            type: "p",
            text: "This is why it helps to decide where the heavy items will go before the wall is built. Adding backing later means opening the board, fixing the backing and making the wall good again.",
          },
        ],
      },
      {
        heading: "What about doors, sockets and fire safety?",
        blocks: [
          {
            type: "p",
            text: "All three are planned at the framing stage, so decide them before work starts.",
          },
          {
            type: "ul",
            items: [
              "Doors: the opening is framed with extra studs so the door hangs square and does not make the wall shake when it closes.",
              "Sockets, switches and data points: the cables run inside the frame, and the boxes are fixed in line with the finished board.",
              "Fire-rated walls: fire-rated gypsum boards exist, and some locations, such as walls next to corridors or between offices, may need a wall built to a set fire rating. Follow your building's and the authorities' requirements, and ask the building's fit-out team what applies to your unit.",
            ],
          },
        ],
      },
      {
        heading: "What do you need to check before building a new wall?",
        blocks: [
          {
            type: "p",
            text: "Check the building's rules first, then the practical details.",
          },
          {
            type: "ol",
            items: [
              "Ask your building management or developer for their fit-out rules and approvals. Many Dubai towers and communities need approval for new walls, and set working hours and rules for moving materials.",
              "If you rent, get the landlord's written agreement first.",
              "Check that each new room will still have air conditioning, light and, for bedrooms, a window and a safe way out.",
              "Check for smoke detectors, sprinklers and AC vents near the new wall, and ask the building whether they need to be moved or added.",
              "Mark where sockets, switches, the TV and any cabinets will go.",
              "Agree the finish: joints only, or primed and painted.",
            ],
          },
        ],
      },
      {
        heading: "What affects the cost of a gypsum partition?",
        blocks: [
          {
            type: "p",
            text: "The price depends on the size of the wall and how much goes into it.",
          },
          {
            type: "ul",
            items: [
              "The length and height of the partition.",
              "The number of door and glazing openings.",
              "Whether you need insulation, fire-rated or moisture-resistant boards.",
              "How many cables, sockets and services run through the wall.",
              "Backing for heavy fixings such as TVs and cabinets.",
              "Whether painting and other finishing are included.",
            ],
          },
          {
            type: "p",
            text: "Send a plan or photos with measurements and say where the doors, sockets and heavy items need to go. A quote based on those details is much more accurate than a price per square metre.",
          },
        ],
      },
      {
        heading: "How do we build gypsum partitions?",
        blocks: [
          {
            type: "p",
            text: "Our [[gypsum partition walls|/services/gypsum-false-ceiling/gypsum-partitions]] service covers the whole wall: setting out the line, fixing the floor and ceiling tracks, erecting the studs, placing cables and backing in the frame, adding insulation where needed, then boarding, taping and jointing both sides ready for painting. Door and glazing openings are framed so they are strong and square.",
          },
          {
            type: "p",
            text: "We also install false ceilings as part of our [[gypsum and false ceiling work|/services/gypsum-false-ceiling]]. If an existing ceiling is cracking, read our guide to [[cracks in gypsum false ceilings|/blog/gypsum-false-ceiling-cracks-dubai]]. To plan a new wall, [[send us the layout and photos|/contact]] on WhatsApp.",
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is a gypsum partition a permanent wall?",
        answer:
          "It stays in place for as long as you need it, like any other wall. The difference is that it is non-structural and dry-built, so it is easier to alter or remove later than a block wall.",
      },
      {
        question: "Is a gypsum partition strong enough for a door?",
        answer:
          "Yes. The door opening is framed with extra studs, and a proper frame is fixed to them, so the door hangs square and the wall stays firm when it closes.",
      },
      {
        question: "Can a gypsum partition be painted or tiled?",
        answer:
          "It can be painted once the joints are finished and the board is primed. Tiles can go on suitable board in the right place, but check that the board and adhesive are made for tiles, and for wet areas use a waterproofing system first.",
      },
      {
        question: "Does a gypsum partition need approval in a Dubai building?",
        answer:
          "Often, yes. Many towers and communities ask for approval before fit-out work such as new walls. Ask your building management or developer for their rules before work is booked.",
      },
      {
        question: "Can cables and AC ducts go inside a gypsum partition?",
        answer:
          "Cables and small pipes can run inside the frame before the boards go on. Larger items such as AC ducts need space planned for them, and they can also be boxed in with gypsum.",
      },
    ],
    sources: [],
    relatedServiceSlugs: ["gypsum-false-ceiling", "renovation-fit-out", "carpentry"],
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
