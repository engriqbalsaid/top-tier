import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["swimming-pool-maintenance"];

export const swimmingPoolSubServices: SubServicePage[] = [
  {
    parent: "swimming-pool-maintenance",
    slug: "pool-cleaning",
    cardTitle: "Pool Cleaning",
    title: "Pool Cleaning",
    seoTitle: "Pool Cleaning",
    metaDescription:
      "Pool cleaning in Dubai: skimming, brushing, vacuuming and tile line cleaning for private villa pools, one-off or regular. Free quote.",
    tagline: "Skimming, brushing and vacuuming for a clean pool",
    quickAnswer:
      "Pool cleaning removes leaves, sand and debris from the surface and floor, brushes the walls, steps and tile line and empties the skimmer baskets. It is available as a one-off clean for a problem pool or on a regular schedule for private villa pools.",
    intro: [
      "In Dubai, sand blows in, leaves and insects collect on the surface, and the heat and sun mean algae can take hold within days if the walls and floor are not kept clean. Skimming the surface is not enough; the algae that start on the walls and in corners are the usual cause of a pool that suddenly turns green.",
      "We skim the surface, empty the baskets, brush the walls, floor and steps, vacuum the floor and clean the tile line where a ring of grime forms. We can visit once to sort out a dirty pool or regularly to keep it clear. Water chemistry is covered on our [[water testing and balancing|/services/swimming-pool-maintenance/water-testing-balancing]] page. The full service is on our [[swimming pool maintenance|/services/swimming-pool-maintenance]] page.",
    ],
    signs: [
      "Leaves, sand and dust floating on or settled at the bottom of the pool",
      "Green patches or slime on the walls, steps or floor",
      "A ring of grime or scale along the tile line",
      "Skimmer baskets that are full or clogged",
      "A pool that has not been cleaned for some time",
    ],
    scope: [
      { title: "Surface Skimming", text: "We skim the leaves, insects and floating debris from the surface." },
      { title: "Emptying Baskets", text: "We empty the skimmer and pump baskets so water can circulate freely." },
      { title: "Brushing", text: "We brush the walls, floor and steps so algae does not get a foothold." },
      { title: "Vacuuming", text: "The pool floor is vacuumed to remove settled sand, silt and debris." },
      { title: "Tile Line Cleaning", text: "We clean the tile line of the grime and scale that collects at the waterline." },
      { title: "Observations", text: "We tell you about any cracked tiles, leaks or worn equipment we notice." },
    ],
    steps: [
      { title: "Tell Us About the Pool", description: "Send a photo of the pool and tell us its size and how it looks on WhatsApp." },
      { title: "Agree Scope and Price", description: "We agree whether you want a one-off clean or a regular schedule and confirm the price." },
      { title: "Clean the Pool", description: "We skim, brush and vacuum the pool and clean the tile line." },
      { title: "Report", description: "We tell you what we found and recommend what the pool needs next." },
    ],
    factors: [
      "The size and shape of the pool",
      "How dirty the pool is and whether there is algae",
      "How often cleaning is needed",
      "Nearby trees, sand and dust exposure",
      "Whether the water chemistry or equipment also needs attention",
    ],
    faqs: [
      {
        question: "How often should a pool be cleaned in Dubai?",
        answer:
          "Most private pools need attention every week, and more often in summer, when heat and sun use up chlorine quickly. We suggest a schedule after seeing your pool and how you use it.",
      },
      {
        question: "Can you clean a pool that has not been maintained for a while?",
        answer:
          "Yes. A neglected pool needs a deeper first clean and some time to bring the water back into balance, after which regular visits keep it clear.",
      },
      {
        question: "Why does my pool turn green so quickly?",
        answer:
          "Green water usually means algae, caused by low chlorine or poor circulation. Brushing the walls and keeping the chemistry and filter right all help.",
      },
      {
        question: "Do you clean the tile line?",
        answer:
          "Yes, tile line cleaning is part of the service, since grime and scale collect there.",
      },
      {
        question: "How much does pool cleaning cost?",
        answer:
          "It depends on the size of the pool, its condition and how often we visit. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["villa-maintenance", "plumbing", "electrical"],
  },
  {
    parent: "swimming-pool-maintenance",
    slug: "water-testing-balancing",
    cardTitle: "Water Testing & Balancing",
    title: "Pool Water Testing and Balancing",
    seoTitle: "Pool Water Testing & Balancing",
    metaDescription:
      "Pool water testing and balancing in Dubai: chlorine and pH tested and corrected for private villa pools, so water stays clear. Free quote.",
    tagline: "Testing and correcting chlorine and pH levels",
    quickAnswer:
      "Pool water testing measures the chemistry of the water, including chlorine and pH, and balancing corrects it by adding only what the pool needs. Because we test on every visit, we add chemicals when the pool needs them, not out of habit, and the water stays clear.",
    intro: [
      "Clear water is not necessarily balanced water. In Dubai's heat, the pool uses up chlorine quickly, and the pH drifts as the water warms, as people swim and as rain, dust and top-ups change it. Water out of balance turns cloudy or green, irritates skin and eyes, and can affect the pool surface and equipment.",
      "We test the water on every visit, correct what is out of range and explain what we found, so you are not paying for chemicals the pool does not need. If the water stays cloudy or green despite correct chemistry, the problem is often the filter or circulation, covered on our [[pump and filter maintenance|/services/swimming-pool-maintenance/pump-filter-maintenance]] page. The full service is on our [[swimming pool maintenance|/services/swimming-pool-maintenance]] page.",
    ],
    signs: [
      "Cloudy or green water",
      "Eye or skin irritation after swimming",
      "A strong chemical smell, or no smell and fast algae growth",
      "White scale on the tiles or equipment",
      "Water that clears and then turns cloudy again within days",
    ],
    scope: [
      { title: "Water Testing", text: "We test the water for chlorine and pH, and other readings where needed, on every visit." },
      { title: "Chlorine Correction", text: "Chlorine is adjusted to a suitable level for the conditions and the pool's use." },
      { title: "pH Correction", text: "We correct the pH so the chlorine works well and the water is comfortable and gentle on the pool." },
      { title: "Cause Finding", text: "If the chemistry keeps drifting, we look for the cause, such as circulation, filtration or the water source." },
      { title: "Recovery of Neglected Pools", text: "We bring cloudy or green pools back into balance in steps, with the filter running." },
      { title: "Explanation", text: "We explain the results and what we added, so you understand what is happening." },
    ],
    steps: [
      { title: "Tell Us What You See", description: "Send a photo of the pool and describe the water, such as green, cloudy or irritating, on WhatsApp." },
      { title: "Test the Water", description: "We test the water on site and explain the results." },
      { title: "Correct the Chemistry", description: "We add only what the pool needs and run the pump so it circulates." },
      { title: "Follow Up", description: "We re-test on the next visit or after the agreed time to confirm the water is holding." },
    ],
    factors: [
      "The volume of the pool",
      "How far out of balance the water is",
      "Whether there is algae or a neglected pool to recover",
      "How often you use it and how hot it is",
      "Whether the filter or circulation is also faulty",
    ],
    faqs: [
      {
        question: "Why is my pool water green or cloudy?",
        answer:
          "Green water usually means algae, caused by low chlorine or poor circulation. Cloudy water often points to unbalanced chemistry or a filter that needs cleaning or backwashing. We test the water and check the pump and filter to find the cause.",
      },
      {
        question: "How often should pool water be tested?",
        answer:
          "We test it on every visit. In summer, more frequent checks help, because the pool uses up chlorine quickly. We suggest a schedule after seeing your pool.",
      },
      {
        question: "Is it safe to swim after the chemicals are added?",
        answer:
          "We tell you whether to wait before swimming, because it depends on what we added and the conditions.",
      },
      {
        question: "Why does my pool keep going cloudy after I add chlorine?",
        answer:
          "Chlorine alone cannot fix a pH that is off or a filter that is not working. Testing finds which it is.",
      },
      {
        question: "How much does water testing and balancing cost?",
        answer:
          "It depends on the pool and the state of the water. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["villa-maintenance", "plumbing", "electrical"],
  },
  {
    parent: "swimming-pool-maintenance",
    slug: "pump-filter-maintenance",
    cardTitle: "Pump & Filter Maintenance",
    title: "Pool Pump and Filter Maintenance",
    seoTitle: "Pool Pump & Filter Maintenance",
    metaDescription:
      "Pool pump and filter maintenance in Dubai: checks, backwashing and repairs for private villa pool pumps and filters. Free quote.",
    tagline: "Checks, backwashing and repairs for pool pumps and filters",
    quickAnswer:
      "Pool pump and filter maintenance checks that the pump is circulating properly, backwashes and cleans the filter and repairs or replaces worn parts. The pump and filter do the real work of keeping the water clear, so we check them each time, not only when something goes wrong.",
    intro: [
      "The pump pushes water through the filter, which removes the fine dirt that skimming and vacuuming cannot. If the pump is not moving enough water or the filter is clogged, even a well-balanced pool turns cloudy. A noisy pump, a pressure gauge that has crept up or a filter nobody has cleaned for a long time are all early warnings.",
      "We check the pump, strainer basket, filter and pipework, backwash or clean the filter and repair leaks or worn seals. We can replace a pump or filter when repair is not worth it. The pump is electrical, so any wiring concerns go to our electricians; see [[electrical services|/services/electrical]]. The full service is on our [[swimming pool maintenance|/services/swimming-pool-maintenance]] page.",
    ],
    signs: [
      "Water stays cloudy even though the chemistry is right",
      "Weak water flow from the return jets",
      "The pump is noisy, hot or loses prime",
      "Filter pressure that is high or rising",
      "Leaks around the pump, filter or valves",
    ],
    scope: [
      { title: "Pump Check", text: "We check the pump runs properly, with no unusual noise, heat or loss of prime." },
      { title: "Strainer Basket and Pipework", text: "We clear and check the strainer basket and visible pipework for blockages and air leaks." },
      { title: "Filter Backwashing and Cleaning", text: "We backwash or clean the filter so it removes fine dirt again." },
      { title: "Pressure and Flow Check", text: "Pressure and flow are checked to find signs of a blockage or a failing filter or pump." },
      { title: "Leak and Seal Repairs", text: "We repair or replace the worn seals, O-rings and leaking connections." },
      { title: "Replacement", text: "Where repair is not worth it, we advise on replacing the pump or filter and fit the new one." },
    ],
    steps: [
      { title: "Tell Us the Symptoms", description: "Tell us what the pump or filter is doing and send photos, including the pressure gauge, on WhatsApp." },
      { title: "Check the Equipment", description: "We check the pump, filter and pipework and tell you what is wrong and the price." },
      { title: "Service or Repair", description: "With your agreement, we clean, backwash, repair or replace what the system needs." },
      { title: "Test", description: "We run the system and check pressure, flow and leaks." },
    ],
    factors: [
      "The type and age of the pump and filter",
      "Whether it needs a repair, a new part or full replacement",
      "How accessible the equipment is",
      "Whether electrical work is also needed",
      "Whether servicing is combined with regular pool care",
    ],
    faqs: [
      {
        question: "Do you repair pool pumps and filters?",
        answer:
          "Yes, we check, service and repair pool pumps and filters, and can replace them where repair is not worth it.",
      },
      {
        question: "How often should the filter be backwashed?",
        answer:
          "It depends on the pool, the filter type and how dirty the water is. We check the pressure and tell you how often it should be done for your pool.",
      },
      {
        question: "Why is my pump making a loud noise?",
        answer:
          "Common causes are a worn bearing, a blocked strainer or air in the system. We check which it is before advising on a repair.",
      },
      {
        question: "Can you replace my pool pump?",
        answer:
          "Yes, where repair is not worthwhile. Send photos of the pump and its label and we confirm what the job involves.",
      },
      {
        question: "How much does pump and filter maintenance cost?",
        answer:
          "It depends on the equipment and the work needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["electrical", "plumbing", "villa-maintenance"],
  },
  {
    parent: "swimming-pool-maintenance",
    slug: "regular-villa-pool-care",
    cardTitle: "Regular Villa Pool Care",
    title: "Regular Villa Pool Care",
    seoTitle: "Regular Villa Pool Care",
    metaDescription:
      "Regular villa pool care in Dubai: scheduled visits to clean, test and check the pump and filter of private villa pools. Free quote.",
    tagline: "Scheduled visits for private villa pools",
    quickAnswer:
      "Regular villa pool care is a scheduled service that cleans the pool, tests and balances the water and checks the pump and filter on every visit. A regular visit keeps small problems from becoming green water or equipment failures, and can be combined with wider villa maintenance.",
    intro: [
      "A pool is cheapest and easiest to keep clear with regular care. Skipping a few weeks in Dubai's heat can turn a clear pool green, which then needs a deep clean and rebalancing, and equipment problems get spotted late.",
      "We agree a schedule that suits your pool and how you use it, and on each visit we clean, test the water, correct the chemistry and check the pump and filter. We tell you about any leaks, cracked tiles or worn equipment before they get worse. You can also combine pool care with AC, plumbing and electrical maintenance, so one team looks after the whole villa; see [[villa maintenance|/services/villa-maintenance]] and our [[maintenance contracts|/maintenance-contracts]]. The full service is on our [[swimming pool maintenance|/services/swimming-pool-maintenance]] page.",
    ],
    signs: [
      "A villa pool that you want looked after without having to think about it",
      "A pool that keeps turning green between occasional cleans",
      "A villa left empty or visited only occasionally",
      "A rental or holiday villa where the pool must always be ready",
      "Rising chemical bills or repeated equipment faults",
    ],
    scope: [
      { title: "Agreed Schedule", text: "We agree a visit schedule that suits the pool and how you use it, for example weekly." },
      { title: "Cleaning Every Visit", text: "Skimming, brushing, vacuuming and basket emptying are done on every visit." },
      { title: "Water Testing and Balancing", text: "We test and correct the water on every visit, so we add chemicals only because the pool needs them." },
      { title: "Pump and Filter Checks", text: "We check the pump and filter on every visit, not only when something goes wrong." },
      { title: "Early Warning", text: "We tell you about leaks, cracked tiles or worn equipment we notice before they get worse." },
      { title: "Combined Villa Care", text: "Pool care can be combined with other villa maintenance so one team handles it all." },
    ],
    steps: [
      { title: "Tell Us About the Villa Pool", description: "Send photos on WhatsApp and tell us the size, how often you use the pool and any problems." },
      { title: "Agree the Schedule", description: "We suggest a schedule after seeing the pool and confirm the price per visit." },
      { title: "Regular Visits", description: "We clean, test and check the equipment on each visit." },
      { title: "Report and Review", description: "We tell you what we find and review the schedule if the pool's needs change." },
    ],
    factors: [
      "The size of the pool and how you use it",
      "The visit frequency",
      "The season, with more attention needed in summer",
      "Whether the pool is in good condition or has recurring problems",
      "Whether pool care is combined with other maintenance",
    ],
    faqs: [
      {
        question: "How often should a pool be serviced in Dubai?",
        answer:
          "Weekly servicing suits most private villa pools, with extra visits in summer when heat and sun use up chlorine faster. The schedule is agreed after we have seen the pool and how often it is used.",
      },
      {
        question: "Can pool maintenance be added to a villa maintenance plan?",
        answer:
          "Yes, pool care can be combined with AC, plumbing and electrical maintenance so one team looks after the whole villa.",
      },
      {
        question: "Do you maintain pools in apartment buildings or compounds?",
        answer:
          "Our focus is private villa pools. For shared pools in buildings or compounds, contact us with the details and we will let you know what we can take on.",
      },
      {
        question: "What if I am away from the villa for a while?",
        answer:
          "Regular visits are especially useful then, because we keep the pool clear while you are away. Tell us when you will be away and we agree the schedule.",
      },
      {
        question: "How much does regular pool care cost?",
        answer:
          "It depends on the size of the pool, the visit frequency and the condition of the pool. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["villa-maintenance", "holiday-home-maintenance", "plumbing"],
  },
];
