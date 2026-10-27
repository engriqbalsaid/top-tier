import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["ac-cleaning"];

export const acCleaningSubServices: SubServicePage[] = [
  {
    parent: "ac-cleaning",
    slug: "split-ac-cleaning",
    cardTitle: "Split AC Cleaning",
    title: "Split AC Cleaning",
    seoTitle: "Split AC Cleaning",
    metaDescription:
      "Split AC cleaning in Dubai: filters, coil, blower and drain tray cleaned inside the indoor unit, with floors and furniture protected. Free quote.",
    tagline: "A deep clean of the wall-mounted indoor unit, not just a filter rinse",
    quickAnswer:
      "Split AC cleaning is a deep clean of the wall-mounted indoor unit: the filters, the cooling coil, the blower and the drain tray. The unit is covered, sprayed and rinsed in place so the dirt and water are caught and carried away, and cooling and airflow are checked afterwards.",
    intro: [
      "The indoor unit of a split AC pulls room air across a cold coil. Over months, dust and the film of moisture on the coil combine into a grey layer that restricts airflow, causes odours and, eventually, makes the unit drip. Rinsing the filter helps, but the coil and the blower behind it are where most of the dirt collects, and they cannot be reached without cleaning the unit itself.",
      "We protect the wall and floor, cover the unit with a collection sheet, clean the coil and blower, and rinse the dirt into a bucket so nothing runs down your wall. The drain tray and line are cleared at the same time. This page covers the indoor unit; the outside part is on [[outdoor AC unit cleaning|/services/ac-cleaning/outdoor-ac-unit-cleaning]], and our main [[AC cleaning|/services/ac-cleaning]] page lists everything included.",
    ],
    signs: [
      "A musty or damp smell when the AC starts",
      "Water drips from the bottom of the indoor unit",
      "Cooling has weakened although the unit seems to run normally",
      "Visible dust or black spotting on the louvres and behind the front panel",
      "The unit has not had a proper clean for three or four months or more",
    ],
    scope: [
      { title: "Filter and Front Panel Cleaning", text: "Filters and the front panel are removed, washed and dried, and the louvres are wiped clean." },
      { title: "Coil Cleaning", text: "The cooling coil behind the filter is cleaned so air can pass through it freely again." },
      { title: "Blower Wheel Cleaning", text: "The blower wheel is cleaned, since dust on its blades reduces airflow and adds noise and odour." },
      { title: "Drain Tray and Line Clearing", text: "The drain tray is cleaned and the condensate line is cleared so water leaves the unit and not through the front." },
      { title: "Protection and Collection", text: "The wall and floor are covered and the unit is wrapped with a sheet so dirty water is collected, not splashed." },
      { title: "Cooling and Airflow Check", text: "The unit is run after cleaning to check airflow, cooling and that nothing leaks." },
    ],
    steps: [
      { title: "Tell Us About the Unit", description: "Say how many split units you have and what you have noticed, such as smell, leaks or weak cooling. A photo of the unit helps." },
      { title: "Cover and Prepare", description: "Furniture and floor below the unit are protected and the collection sheet is fitted before any cleaning starts." },
      { title: "Clean Coil, Blower and Drain", description: "The coil, blower and drain tray are cleaned and rinsed, with the dirty water caught and taken away." },
      { title: "Reassemble and Test", description: "Filters and panels go back, the unit is run to check cooling and drainage, and the area is cleaned up." },
    ],
    factors: [
      "The number of indoor units",
      "How dirty the coil and blower are",
      "Whether the drain is blocked as well",
      "How easy the unit is to reach, for example above a door or a high wall",
      "Whether the outdoor units are also being cleaned",
    ],
    faqs: [
      {
        question: "How often should a split AC be cleaned?",
        answer:
          "In Dubai, where units run for most of the year and dust is constant, a proper clean every three to four months is a sensible guide. We can adjust that to your unit and how heavily it is used.",
      },
      {
        question: "Is washing the filter enough?",
        answer:
          "Washing the filter helps, but the coil and blower behind it collect most of the dirt and need cleaning to restore airflow and stop odours.",
      },
      {
        question: "Will cleaning make a mess of my wall?",
        answer:
          "No. We cover the wall and floor and wrap the unit so the dirty water runs into a collection bag and bucket.",
      },
      {
        question: "Will it stop my AC leaking?",
        answer:
          "If the leak is caused by a blocked drain tray or line, yes, we clear them. If it is caused by something else, such as a damaged tray or a pipe fault, we tell you. See [[drain line clearing|/services/ac-cleaning/ac-drain-line-clearing]].",
      },
      {
        question: "Can you clean several units in one visit?",
        answer:
          "Yes. Multi-unit cleaning in one visit is common for villas and apartments, and we confirm the price for all units before starting.",
      },
    ],
    image: sp[0],
    related: ["ac-maintenance-repair", "ac-duct-cleaning", "apartment-maintenance"],
  },
  {
    parent: "ac-cleaning",
    slug: "outdoor-ac-unit-cleaning",
    cardTitle: "Outdoor Unit Cleaning",
    title: "Outdoor AC Unit Cleaning",
    seoTitle: "Outdoor AC Unit Cleaning",
    metaDescription:
      "Outdoor AC unit cleaning in Dubai: condenser coil and fan washed to remove sand and dust, improving cooling and easing the load on the compressor.",
    tagline: "Condenser coil and fan cleaned of sand and dust so heat can escape",
    quickAnswer:
      "Outdoor AC unit cleaning is washing the condenser coil and fan of the unit outside, where sand, dust and debris collect. A clean coil lets the system release heat properly, which helps cooling and reduces strain on the compressor.",
    intro: [
      "The outdoor unit has the job of getting rid of the heat the indoor unit removes from your rooms. It does this by blowing outside air across a coil of thin metal fins. In Dubai those fins pick up sand, dust and sometimes plant debris or grease from the air, and when they clog, the unit cannot shed heat. The compressor then runs hotter and longer for less cooling.",
      "We clean the coil from the inside out where possible, wash the fan and housing, and check that the unit sits level with clear space around it. Because the outdoor unit works with the indoor unit as a pair, many customers book both together; see [[split AC cleaning|/services/ac-cleaning/split-ac-cleaning]] for the indoor side and our [[AC cleaning|/services/ac-cleaning]] page for the full service. If the unit is also low on cooling after cleaning, [[AC gas checks|/services/ac-maintenance-repair/ac-gas-refilling]] are the next step.",
    ],
    signs: [
      "The outdoor fins are visibly grey or clogged with dust and debris",
      "The AC cools less on hot afternoons than it used to",
      "The outdoor unit is very hot, noisy or cycles on and off often",
      "The unit sits on a balcony, roof or ledge with a lot of dust or sand exposure",
      "Your electricity bill has crept up without a change in use",
    ],
    scope: [
      { title: "Coil Washing", text: "The condenser coil is washed with water and cleaner to remove packed-in sand and dust from between the fins." },
      { title: "Fan and Housing Cleaning", text: "The fan blades, grille and casing are cleaned so air moves freely through the unit." },
      { title: "Debris Removal Around the Unit", text: "Leaves, dust and debris around the unit are cleared so it can breathe." },
      { title: "Fin Straightening", text: "Bent fins that block airflow are carefully straightened where possible." },
      { title: "Visual Check of the Unit", text: "We look for loose mountings, corroded fittings and damaged insulation while we are there." },
      { title: "Run and Check", text: "The unit is run after cleaning to check the fan, noise and that it cycles normally." },
    ],
    steps: [
      { title: "Tell Us Where the Units Are", description: "Say how many outdoor units there are and where, for example on a balcony, roof or ground level." },
      { title: "Make Access Safe", description: "We confirm safe access to each unit and isolate it before cleaning starts." },
      { title: "Wash Coil and Fan", description: "The coil, fan and housing are washed and rinsed, and surrounding surfaces are protected from the water." },
      { title: "Restart and Check", description: "The unit is restarted and checked for normal running before we leave." },
    ],
    factors: [
      "The number and size of the outdoor units",
      "How clogged the coil is",
      "Whether units are on a ground level, balcony or roof and how safe the access is",
      "Whether a ladder or extra equipment is needed to reach them",
      "Whether the indoor units are being cleaned on the same visit",
    ],
    faqs: [
      {
        question: "Why does the outdoor AC unit need cleaning?",
        answer:
          "Sand and dust clog the condenser coil's fins and stop the unit releasing heat. A clean coil helps the system cool and eases the load on the compressor.",
      },
      {
        question: "How often should the outdoor unit be cleaned?",
        answer:
          "It depends on how dusty the location is. We can suggest an interval after we see the condition of the coil, and many people clean it when they clean the indoor units.",
      },
      {
        question: "Can I just hose it down myself?",
        answer:
          "A light rinse of an easy-to-reach unit can help, but packed-in dust between the fins needs proper washing. Units on roofs or high ledges should be left to a technician, and the power should be isolated first.",
      },
      {
        question: "Will cleaning fix a unit that is not cooling?",
        answer:
          "It helps if a dirty coil is the cause. If cooling is still weak, the cause may be low gas or an electrical fault, which we can check.",
      },
      {
        question: "Do you clean outdoor units on roofs and high balconies?",
        answer:
          "Where we can reach them safely, yes. We confirm access before we visit.",
      },
    ],
    image: sp[1],
    related: ["ac-maintenance-repair", "apartment-maintenance", "villa-maintenance"],
  },
  {
    parent: "ac-cleaning",
    slug: "ac-drain-line-clearing",
    cardTitle: "Drain Line Clearing",
    title: "AC Drain Line Clearing",
    seoTitle: "AC Drain Line Clearing",
    metaDescription:
      "AC drain line clearing in Dubai: blocked condensate pipes cleared and drain trays cleaned to stop water dripping from split and ducted units.",
    tagline: "Blocked condensate lines cleared so water stops dripping from the unit",
    quickAnswer:
      "AC drain line clearing removes the blockage in the pipe that carries condensate water away from the indoor unit. A blocked line is the most common reason for an air conditioner leaking inside, and clearing it stops the dripping and protects walls and ceilings from damage.",
    intro: [
      "An air conditioner removes moisture from the air as it cools it. That water collects in a tray under the coil and leaves the building through a small drain pipe. In a humid city that is a lot of water, and the pipe slowly fills with slime, dust and sometimes insects. Once it is blocked, the tray overflows and the water finds its own way out, usually through the front of the unit, down the wall or through the ceiling below.",
      "We trace the drain from the unit to where it ends, clear the blockage and check that water now flows freely, then clean the tray so the problem does not return quickly. If water has already damaged a wall or ceiling, we will tell you what we see; see [[leak detection|/services/leak-detection]] if the source of a leak is unclear. Drain clearing is part of our [[AC cleaning|/services/ac-cleaning]] service and is also done during [[a filter and drain check|/services/ac-duct-cleaning/ac-filter-and-drain-check]] on ducted systems.",
    ],
    signs: [
      "Water drips from the front or bottom of the indoor unit",
      "A stain or damp patch appears on the wall or ceiling below the AC",
      "The drain pipe outside never drips even when the AC has been running for hours",
      "A gurgling sound comes from the unit or drain pipe",
      "The AC shuts off or shows a water or drain error",
    ],
    scope: [
      { title: "Tracing the Drain Line", text: "We follow the drain pipe from the tray to its outlet so we know where the blockage is likely to be." },
      { title: "Clearing the Blockage", text: "Slime, dust and debris are cleared from the line, and the flow is checked until water runs freely." },
      { title: "Drain Tray Cleaning", text: "The tray under the coil is cleaned so dirt does not wash straight back into the pipe." },
      { title: "Checking the Slope and Joints", text: "We look for sagging pipe or loose joints that could cause water to pool and block the line again." },
      { title: "Overflow Protection Check", text: "Where the unit has a float switch or overflow protection, we check that it works." },
      { title: "Leak Check After Clearing", text: "The unit is run and watched for a while to confirm that water now drains and nothing leaks." },
    ],
    steps: [
      { title: "Tell Us Where It Drips", description: "Say which unit leaks and where the water appears. A photo of the stain or drip helps." },
      { title: "Trace the Line", description: "We find the drain pipe, check the tray and work out where the blockage is." },
      { title: "Clear and Clean", description: "The line is cleared and the tray cleaned, with floors and furniture protected from any water." },
      { title: "Run and Watch", description: "The unit is run to confirm water drains away and we advise on any damage or recurring causes." },
    ],
    factors: [
      "How the drain pipe runs and how easy it is to reach",
      "How badly the line is blocked",
      "Whether the pipe is sagging or has loose joints",
      "Whether the tray is cracked or damaged",
      "Whether water has already damaged the wall or ceiling",
    ],
    faqs: [
      {
        question: "Why is my split AC dripping water inside?",
        answer:
          "A blocked condensate drain is the most common cause. Water collects in the tray and, with nowhere to go, overflows through the unit. Clearing the line usually stops it.",
      },
      {
        question: "Can a blocked AC drain damage my ceiling or wall?",
        answer:
          "Yes. Repeated dripping can stain paint and soak plaster. If damage has already happened, we tell you what we see so you can decide on repairs.",
      },
      {
        question: "How do I stop the drain blocking again?",
        answer:
          "Regular cleaning is the best protection, along with keeping filters clean so less dust reaches the tray. We can advise on how often to clear the line for your unit.",
      },
      {
        question: "Is a leak always the drain?",
        answer:
          "Not always. A damaged tray, a frozen coil or a refrigerant pipe fault can also cause water. We check the unit and tell you what we find.",
      },
      {
        question: "Do you clear drains on ducted and ceiling units?",
        answer:
          "Yes. Ducted, ceiling and cassette units have drains too, and we clear and check them.",
      },
    ],
    image: sp[3],
    related: ["leak-detection", "ac-maintenance-repair", "apartment-maintenance"],
  },
];
