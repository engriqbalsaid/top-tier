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
        heading: "What if the cleaning uncovers other problems?",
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
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

// Newest first.
export const sortedBlogPosts = [...blogPosts].sort((a, b) => b.published.localeCompare(a.published));
