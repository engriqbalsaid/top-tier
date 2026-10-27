import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices.plumbing;

export const plumbingSubServices: SubServicePage[] = [
  {
    parent: "plumbing",
    slug: "bathroom-fittings-installation",
    cardTitle: "Bathroom Fittings Installation",
    title: "Bathroom Fittings Installation",
    seoTitle: "Bathroom Fittings Installation",
    metaDescription:
      "Bathroom fittings installation in Dubai: mixers, basins, toilets and shower fittings fitted, sealed and pressure-tested. Free quote.",
    tagline: "Taps, basins, toilets and showers fitted properly and tested for leaks",
    quickAnswer:
      "Bathroom fittings installation is fitting or replacing taps and mixers, basins, toilets, showers and their supply and waste connections. A good installation is level, sealed and pressure-tested, with isolating valves that let you shut off water to each fitting.",
    intro: [
      "A new bathroom fitting looks simple once it is in place, but most of the work is hidden: the supply connections, the waste pipe, the seals and the valves behind the wall or under the unit. If those are done poorly, the problem shows up weeks later as a slow drip under a basin, a loose toilet or a stained ceiling in the room below.",
      "We fit the fitting you have chosen, connect the supply and waste, seal around it and pressure-test the connections before we leave. We can also advise on whether your existing pipework suits a new fitting. Bathroom work often leads to other jobs: our [[leak detection|/services/leak-detection]] team can trace a leak behind tiles, and [[tiling|/services/tiling]] and [[waterproofing|/services/waterproofing]] cover the surfaces around the fitting. The wider [[plumbing service|/services/plumbing]] covers pipes, valves and drainage.",
    ],
    signs: [
      "A tap, mixer or shower fitting is old, corroded or no longer works smoothly",
      "A basin, toilet or bidet has loosened or leaks at its base",
      "You are renovating a bathroom and new fittings need to be installed",
      "Isolating valves are missing, seized or leaking",
      "A new fitting has been bought and needs fitting properly",
    ],
    scope: [
      { title: "Taps, Mixers and Shower Fittings", text: "Basin and bath taps, mixers and shower sets are fitted, connected and checked for smooth operation and leaks." },
      { title: "Basins and Vanity Units", text: "Basins and vanities are mounted level and secure, with waste and supply connected and sealed." },
      { title: "Toilets and Bidets", text: "Toilets and bidets are fixed firmly, connected to supply and waste, and tested for flush and leaks." },
      { title: "Isolating Valves and Connections", text: "Isolating valves and flexible connectors are fitted so each fitting can be shut off without cutting water to the whole property." },
      { title: "Sealing and Finishing", text: "Joints and edges are sealed so water cannot get behind the fitting, and the area is left clean." },
      { title: "Pressure and Leak Test", text: "Connections are pressure-tested and the fitting is run through its full range before we leave." },
    ],
    steps: [
      { title: "Tell Us What Is Being Fitted", description: "Send the fitting's model or a photo, and the bathroom layout, so we can check it suits the existing pipework." },
      { title: "Check Supply and Waste", description: "We inspect the existing pipes, valves and waste position and confirm the price before starting." },
      { title: "Fit and Connect", description: "Old fittings are removed, new ones mounted and connected to supply and waste, with water shut off beforehand." },
      { title: "Test and Tidy", description: "We test for leaks and operation, seal around the fitting and clean the area." },
    ],
    factors: [
      "The type and number of fittings",
      "Whether the existing supply and waste pipes suit the new fittings",
      "Whether fittings are wall-hung or need work inside the wall",
      "The condition of isolating valves and old connections",
      "Whether tiling or waterproofing needs repair around the fitting",
    ],
    faqs: [
      {
        question: "Can you fit bathroom fittings I have bought myself?",
        answer:
          "Yes. Send us the model or a photo and we check it suits your pipework. We confirm the price for fitting before starting.",
      },
      {
        question: "Why is my new tap or basin leaking?",
        answer:
          "Common causes are a loose connection, a damaged seal or the fitting not being level. We trace the point of leakage and re-make the connection.",
      },
      {
        question: "Do you replace old isolating valves?",
        answer:
          "Yes. Seized or leaking isolating valves are worth replacing when a fitting is changed, because they let you shut off one fitting without stopping the water to the whole home.",
      },
      {
        question: "Can you install a wall-hung toilet or concealed cistern?",
        answer:
          "Yes, if the structure and pipework allow. These need a frame and careful connection, so we check the wall and confirm the work before quoting.",
      },
      {
        question: "Will you repair the tiling if it is damaged during the work?",
        answer:
          "We try to avoid damage. If tiles need replacing or regrouting, our [[tiling team|/services/tiling]] can do it.",
      },
    ],
    image: sp[2],
    related: ["tiling", "waterproofing", "renovation-fit-out"],
  },
  {
    parent: "plumbing",
    slug: "water-pressure-correction",
    cardTitle: "Water Pressure Correction",
    title: "Water Pressure Correction",
    seoTitle: "Water Pressure Correction",
    metaDescription:
      "Water pressure problems in Dubai fixed: low pressure traced to blocked fittings, valves or pipes, and high pressure brought under control. Free quote.",
    tagline: "Low or excessive water pressure traced and corrected",
    quickAnswer:
      "Water pressure correction means finding why water pressure at your taps and showers is too low or too high, and fixing the cause. Low pressure usually comes from blocked fittings, partly closed valves or scaled pipes. High pressure is controlled with a pressure-reducing valve and protects fittings and appliances.",
    intro: [
      "Weak water flow from one tap is often a blocked aerator or a partly closed valve. Weak flow from every tap points to something further back: a faulty valve, scaled pipework, a pump or the supply to your building. Pressure that is too high is just as troublesome, causing noisy pipes, dripping taps and early failure of mixers, hoses and appliances.",
      "We check pressure at the main supply and at several outlets to find where it drops, then fix what is in your property: clean or replace blocked fittings, open or replace valves, install or adjust a pressure-reducing valve, or repair pipes that restrict flow. In some buildings water passes through shared tanks and booster pumps, and if the fault lies on that side we will tell you so you can raise it with building management. This work belongs to our [[plumbing service|/services/plumbing]], and leaks that cause pressure loss are covered by [[leak detection|/services/leak-detection]].",
    ],
    signs: [
      "Showers or taps run weak, especially at certain times of day",
      "Only one tap or shower is weak while others are fine",
      "Pipes bang or shudder when a tap is turned off",
      "Taps or toilet fill valves spit, drip or fail early",
      "A water heater or washing machine fills slowly",
    ],
    scope: [
      { title: "Pressure Testing at the Supply", text: "We measure pressure where water enters the property and compare it with what reaches taps and showers." },
      { title: "Blocked Fittings and Aerators", text: "Aerators, shower heads and filters clogged with scale or debris are cleaned or replaced." },
      { title: "Valves and Isolators", text: "Partly closed, seized or faulty valves are opened, repaired or replaced where they restrict flow." },
      { title: "Pressure-Reducing Valves", text: "Where pressure is too high, we fit or adjust a pressure-reducing valve to bring it to a safe working level." },
      { title: "Pipe Restrictions", text: "We look for narrowed, scaled or damaged pipes that restrict flow and advise on repair or replacement." },
      { title: "Before-and-After Check", text: "Pressure is measured again after the work so you can see the difference." },
    ],
    steps: [
      { title: "Describe the Pressure Problem", description: "Tell us which taps or showers are affected, at what times, and whether pipes make noise." },
      { title: "Measure and Trace", description: "We take pressure readings at the supply and at the outlets to find where the pressure changes." },
      { title: "Fix the Cause", description: "We clean, repair or replace the fitting, valve or pipe responsible, or fit a pressure-reducing valve." },
      { title: "Confirm the Result", description: "Pressure is checked again at the supply and outlets, and we explain what was found." },
    ],
    factors: [
      "Whether the problem is at one outlet, several, or the whole property",
      "The condition and age of the pipework and valves",
      "Whether a pressure-reducing valve is needed or already fitted",
      "Whether the cause is inside your property or on the building's supply side",
      "How easy it is to reach valves and pipework",
    ],
    faqs: [
      {
        question: "Why is the water pressure low in only one tap?",
        answer:
          "Usually a blocked aerator, a clogged shower head or a partly closed isolating valve at that fitting. Cleaning or replacing the part often fixes it.",
      },
      {
        question: "Why is my water pressure low everywhere?",
        answer:
          "It can be a restriction in your main pipework, a faulty valve, or an issue with the supply to the building. We measure at the supply to find out which.",
      },
      {
        question: "Can pressure be too high?",
        answer:
          "Yes. Too much pressure causes noisy pipes, dripping taps and early wear of fittings and appliances. A pressure-reducing valve brings it back to a safe level.",
      },
      {
        question: "Could a hidden leak cause low pressure?",
        answer:
          "It can. If a leak is suspected, our [[leak detection|/services/leak-detection]] team traces it.",
      },
      {
        question: "What if the problem is on the building's side?",
        answer:
          "We check your property first, and if the fault lies with the building's supply, such as shared tanks or pumps, we tell you so you can raise it with building management.",
      },
    ],
    image: sp[3],
    related: ["leak-detection", "water-heater", "apartment-maintenance"],
  },
];
