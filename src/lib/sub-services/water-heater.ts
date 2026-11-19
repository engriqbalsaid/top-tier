import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["water-heater"];

export const waterHeaterSubServices: SubServicePage[] = [
  {
    parent: "water-heater",
    slug: "water-heater-installation",
    cardTitle: "Water Heater Installation",
    title: "Water Heater Installation",
    seoTitle: "Water Heater Installation",
    metaDescription:
      "Water heater installation in Dubai: new or replacement electric and gas units sized to your home, safely connected, relief valve fitted, old unit removed.",
    tagline: "A new water heater sized for your home and connected safely",
    quickAnswer:
      "Water heater installation in Dubai is fitting a new storage or instant water heater, or replacing an old one, with the water supply, a pressure relief valve and the electrical connection done safely. We help choose a size that matches your hot water demand, remove the old unit and test the new one before we leave.",
    intro: [
      "A water heater works hard every day, so it is worth getting the size, position and connections right at the start. A unit that is too small runs out of hot water; one that is too large wastes energy keeping water hot. The position matters too: the closer it sits to the taps that use it most, the less water you waste waiting for it to run hot, and the unit has to be somewhere it can be reached for servicing and where any leak will do little harm.",
      "We confirm the size, position and electrical supply before we quote, so the price reflects the real job. Then we disconnect and remove the old unit, fit the new one, connect the water supply and the pressure relief valve with a drain, connect power through a suitable isolator, and test everything for leaks and heating. Electrical and gas connections are checked on every water heater installation in Dubai, whether it is a new unit for a fit-out or a straight replacement. If your old unit has only just failed, see [[water heater repair in Dubai|/services/water-heater]] first: a failed thermostat or element is often cheaper to fix than replacing the whole heater.",
    ],
    signs: [
      "The old water heater is leaking from the tank or has failed",
      "The unit is old and repairs are becoming frequent or costly",
      "You are moving in, renovating a bathroom or kitchen, or adding a bathroom",
      "The current heater is too small and hot water runs out too quickly",
      "You want to move the heater to a better position or switch to a different type",
    ],
    scope: [
      { title: "Size and Position Advice", text: "We advise on a size that matches how much hot water your household or business really uses, and on a position that suits the pipework and servicing." },
      { title: "Removing the Old Unit", text: "The old heater is drained, disconnected and removed, and disposed of responsibly as part of the job." },
      { title: "Plumbing Connections", text: "The cold supply and hot outlet are connected with suitable fittings and isolating valves so the unit can be shut off for servicing." },
      { title: "Pressure Relief Valve and Drain", text: "A pressure relief valve is fitted with a drain pipe routed to a safe place, and we test that it operates." },
      { title: "Electrical Connection", text: "Power is connected through a suitable isolator, with the supply isolated before any connection is made and the earth connection checked." },
      { title: "Testing Before Handover", text: "We fill the unit, check for leaks, confirm it heats, set the temperature and explain how to use it." },
    ],
    steps: [
      { title: "Tell Us About Your Hot Water Use", description: "Say how many people use the hot water, which taps and appliances it feeds, and send a photo of the old unit and its label." },
      { title: "Confirm Size, Position and Supply", description: "We agree the unit size and position, check the pipework and electrical supply, and confirm the price before starting." },
      { title: "Remove and Fit", description: "The old unit is drained and taken out, and the new one is mounted, connected to water and power, and fitted with its relief valve." },
      { title: "Test and Hand Over", description: "We check for leaks, confirm heating and the relief valve, set the temperature and show you the isolator and controls." },
    ],
    factors: [
      "The type and capacity of the unit",
      "Whether the old unit's position, pipework and supply can be reused",
      "Whether a new circuit, isolator or larger breaker is needed",
      "How accessible the location is, for example in a ceiling void or a tight cupboard",
      "Whether the unit is being moved to a new position or replaced where it stood",
    ],
    faqs: [
      {
        question: "What size water heater do I need?",
        answer:
          "It depends on how many people use hot water, how many bathrooms and appliances it feeds, and how heavily it is used. We recommend a size when we see the property or your details.",
      },
      {
        question: "How much does a water heater replacement cost in Dubai?",
        answer:
          "A water heater replacement in Dubai typically starts from AED 650. The price depends on the capacity and brand of the new heater and on access, for example a tank above a false ceiling. We confirm it in a written quote before any work starts.",
      },
      {
        question: "Does a leaking water heater always need replacing?",
        answer:
          "No. Only a leak from the tank body means replacement. A drip from a fitting, the drain valve or the relief valve is usually a repair. Our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]] shows how to tell the difference.",
      },
      {
        question: "Do you remove my old water heater?",
        answer:
          "Yes. We remove the old unit and dispose of it responsibly as part of the installation.",
      },
      {
        question: "Why is a pressure relief valve fitted?",
        answer:
          "It protects the tank by releasing pressure if it builds too high. We fit one with a drain pipe and test that it works, as it is a key safety part.",
      },
      {
        question: "Can you move my water heater to a different place?",
        answer:
          "Often, yes, if the pipework and electrical supply can reach the new position. We confirm what is involved and the price before we start.",
      },
      {
        question: "How much does water heater installation cost in Dubai?",
        answer:
          "It depends on the type and capacity of the unit, whether the existing pipework and electrical supply can be reused, and how easy the position is to reach. We confirm the size and position first and give a written price before we start.",
      },
      {
        question: "Do you do water heater replacement as well as new installations?",
        answer:
          "Yes. Most of our water heater installation jobs in Dubai are replacements: we drain and remove the old unit, fit the new one in the same visit and test it before we leave.",
      },
      {
        question: "How long does it take to install a water heater?",
        answer:
          "A straightforward replacement is usually a short job, but the time depends on access, pipework and electrical work. We give you an idea when we confirm the price.",
      },
    ],
    image: sp[0],
    related: ["plumbing", "electrical", "apartment-maintenance"],
  },
  {
    parent: "water-heater",
    slug: "thermostat-and-element-replacement",
    cardTitle: "Thermostat & Element Replacement",
    title: "Water Heater Thermostat and Element Replacement",
    seoTitle: "Water Heater Thermostat & Element Replacement",
    metaDescription:
      "Thermostat and element replacement in Dubai for electric water heaters: failed parts tested, replaced with matched parts, then the unit refilled and heat-tested.",
    tagline: "Failed thermostats and heating elements replaced to the unit's rating",
    quickAnswer:
      "Thermostat and element replacement in Dubai is swapping the parts that control and produce heat in an electric water heater. The thermostat sets the water temperature and the element heats the water. When either fails, the water may stay cold, overheat or trip the breaker, and the part is replaced with one matched to the unit.",
    intro: [
      "In an electric storage water heater, the heating element is the part that gets hot and the thermostat is the part that decides when to switch it on and off. Both work in hard conditions: constantly heated, sitting in water and exposed to scale. Over time an element can burn out or become coated in scale, and a thermostat can stick, drift or fail.",
      "We test the parts first, because a tripped safety cut-out or a power problem can look the same. If a part has failed, we replace it with one matched to the unit's rating, drain the tank where needed to reach it, refit and refill the unit, and test heating and the safety devices. Thermostat and element replacement is the most common fix within our wider [[water heater repair in Dubai|/services/water-heater]], and because scale is what usually kills elements here, it pairs well with [[water heater descaling and maintenance|/services/water-heater/descaling-and-maintenance]]. If the tank is corroded or the unit is old, we will tell you if [[replacing the unit|/services/water-heater/water-heater-installation]] is better value than fitting new parts.",
    ],
    signs: [
      "The water stays cold or is only lukewarm even though the unit has power",
      "The water becomes too hot, or the temperature swings",
      "The breaker trips as soon as the heater switches on",
      "The unit takes much longer to heat than it used to",
      "A test shows the element or thermostat is faulty",
    ],
    scope: [
      { title: "Testing Before Replacing", text: "Elements and thermostats are tested so a part is replaced because it has failed, not because it was suspected." },
      { title: "Heating Element Replacement", text: "A failed or scaled-up element is replaced with one matched to the heater's rating and fitting." },
      { title: "Thermostat Replacement", text: "A faulty thermostat is replaced and set so the water temperature is controlled correctly." },
      { title: "Draining and Refilling", text: "The tank is drained where needed to reach the part, then refilled and checked for leaks and air before it is switched on." },
      { title: "Safety Device Check", text: "The safety cut-out and pressure relief valve are checked at the same time, since overheating and faults often involve them." },
      { title: "Test and Temperature Set", text: "We confirm the unit heats, that the temperature is stable and that the breaker holds." },
    ],
    steps: [
      { title: "Tell Us the Symptoms", description: "Describe what the heater is doing, its age and type, and send a photo of the unit label so we can match parts." },
      { title: "Test the Parts", description: "We isolate the power and test the element, thermostat and cut-out to find the failed part." },
      { title: "Replace and Refill", description: "We replace the failed part, refill the tank and check for leaks, with the price confirmed before work." },
      { title: "Heat Test and Handover", description: "We switch on, confirm heating and temperature control, and explain what was found." },
    ],
    factors: [
      "Whether the element, thermostat or both have failed",
      "The type, age and rating of the heater and availability of matching parts",
      "How scaled or corroded the unit is",
      "How accessible the heater and its access panel are",
      "Whether replacing the whole unit is better value than new parts",
    ],
    faqs: [
      {
        question: "How do I know if my heating element has failed?",
        answer:
          "If the unit has power but the water stays cold or lukewarm, or the breaker trips when it switches on, the element may be at fault. We test it to confirm.",
      },
      {
        question: "How much does thermostat and element replacement cost in Dubai?",
        answer:
          "It depends on which part has failed, the heater's rating and whether a matching part is in stock. We test the unit first and confirm the price of the thermostat and element replacement before we start.",
      },
      {
        question: "Can you use any element or thermostat?",
        answer:
          "No. Parts must match the heater's rating and fitting. We check the unit label and fit matched parts.",
      },
      {
        question: "Does the tank need to be drained?",
        answer:
          "Often, yes, to reach the part safely. We drain, replace the part, refill and check for leaks before switching on.",
      },
      {
        question: "Why does my water get too hot?",
        answer:
          "A faulty thermostat may fail to switch the element off. This should be fixed promptly, and we also check the safety cut-out and relief valve.",
      },
      {
        question: "Should I replace the part or the whole heater?",
        answer:
          "It depends on the age of the unit and how scaled or corroded it is. We tell you honestly which is better value. See [[water heater installation|/services/water-heater/water-heater-installation]] if replacement makes sense.",
      },
    ],
    image: sp[2],
    related: ["electrical", "plumbing", "apartment-maintenance"],
  },
  {
    parent: "water-heater",
    slug: "descaling-and-maintenance",
    cardTitle: "Descaling & Maintenance",
    title: "Water Heater Descaling and Maintenance",
    seoTitle: "Water Heater Descaling & Maintenance",
    metaDescription:
      "Water heater descaling and maintenance in Dubai: hard-water scale flushed from the tank, element, thermostat and safety valve checked to keep hot water reliable.",
    tagline: "Scale cleared and safety parts checked to keep the heater working",
    quickAnswer:
      "Water heater descaling and maintenance in Dubai is flushing scale out of the tank, checking the heating element and thermostat, and testing the pressure relief valve and safety cut-out. Scale makes a heater slower and noisier and can shorten its life, and a routine check can catch problems before they become a failure.",
    intro: [
      "Dubai's hard water is the main reason heaters here need regular descaling. Every time a heater warms water, minerals can settle out as scale on the element and the bottom of the tank. A coating of scale makes the element work harder to heat the water, so the heater takes longer, uses more electricity and can run hotter than it should. Scale on the element is also a common reason elements fail, and a build-up in the tank can cause rumbling or banging as water heats.",
      "A maintenance visit gives the unit a thorough check: we flush the tank to remove loose scale and sediment, inspect the element and thermostat, test the pressure relief valve, check the safety cut-out and the electrical connection, and look for leaks and corrosion. How often this is worth doing depends on your water and how heavily the heater is used, and we advise based on what we find. If a fault turns up, see [[water heater repair in Dubai|/services/water-heater]], and if the heater is past saving, [[water heater installation|/services/water-heater/water-heater-installation]].",
    ],
    signs: [
      "The heater takes longer to heat than it used to",
      "The tank rumbles, bangs or hisses while heating",
      "Hot water runs out faster than before",
      "The unit has never been serviced and is several years old",
      "White or gritty flakes appear in the hot water",
    ],
    scope: [
      { title: "Tank Flushing", text: "The tank is drained and flushed to remove loose scale and sediment from the bottom." },
      { title: "Element and Thermostat Inspection", text: "We look at the heating element for scale and wear, and check the thermostat is working properly." },
      { title: "Pressure Relief Valve Test", text: "The relief valve is tested and replaced if it does not operate or is leaking." },
      { title: "Safety Cut-Out and Electrical Check", text: "The safety cut-out and the electrical connection are checked, including the isolator and wiring to the unit." },
      { title: "Leak and Corrosion Check", text: "We look for leaks at joints and valves and for signs of corrosion on the tank and fittings." },
      { title: "Care Advice", text: "We explain the temperature setting and what to watch for so you can spot problems early." },
    ],
    steps: [
      { title: "Tell Us About the Heater", description: "Say how old the unit is, whether it has been serviced and what you have noticed, such as noise or slow heating." },
      { title: "Isolate and Drain", description: "We isolate the power, close the supply and drain the tank so scale and sediment can be flushed out." },
      { title: "Inspect and Test", description: "The element, thermostat, relief valve and safety devices are inspected and tested." },
      { title: "Refill and Report", description: "The unit is refilled, checked for leaks and switched on, and we report what we found." },
    ],
    factors: [
      "The size and type of the heater",
      "How much scale has built up and how long since it was last serviced",
      "Whether parts need replacing after inspection",
      "How accessible the heater and its drain are",
      "How many units are being serviced on the visit",
    ],
    faqs: [
      {
        question: "How often should a water heater be serviced?",
        answer:
          "It depends on your water, how heavily the heater is used and its age. We can advise on an interval when we inspect it.",
      },
      {
        question: "How much does water heater descaling and maintenance cost in Dubai?",
        answer:
          "It depends on the size of the heater, how much scale has built up and how many units are serviced on the visit. We confirm the price before we start, and any part found to need replacing is quoted separately.",
      },
      {
        question: "What causes scale in a water heater?",
        answer:
          "Minerals in the water settle on the element and the bottom of the tank when the water is heated. Over time, this builds into a hard coating.",
      },
      {
        question: "Will descaling make my water heater last longer?",
        answer:
          "Removing scale and checking the safety parts can help the unit run properly and avoid avoidable failures, though it cannot reverse corrosion or age.",
      },
      {
        question: "Is it safe to flush the tank myself?",
        answer:
          "It involves electricity, hot water and pressure, so it is best left to a technician. The power must be isolated first, and the safety valve and element should be checked at the same time.",
      },
      {
        question: "What if you find a fault during maintenance?",
        answer:
          "We explain what we found and what it will cost before repairing anything. See [[thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]] for what that can involve.",
      },
    ],
    image: sp[3],
    related: ["plumbing", "apartment-maintenance", "villa-maintenance"],
  },
];
