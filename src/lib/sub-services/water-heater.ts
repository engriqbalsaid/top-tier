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
      "Water heater installation and replacement in Dubai: right-sized unit, safe electrical and plumbing connections, pressure relief valve fitted, old unit removed.",
    tagline: "A new water heater sized for your home and connected safely",
    quickAnswer:
      "Water heater installation is fitting a new storage or instant water heater, or replacing an old one, with the water supply, a pressure relief valve and the electrical connection done safely. We help choose a size that matches your hot water demand, remove the old unit and test the new one before we leave.",
    intro: [
      "A water heater works hard every day, so it is worth getting the size, position and connections right at the start. A unit that is too small runs out of hot water; one that is too large wastes energy keeping water hot. The position matters too: the closer it sits to the taps that use it most, the less water you waste waiting for it to run hot, and the unit has to be somewhere it can be reached for servicing and where any leak will do little harm.",
      "We confirm the size, position and electrical supply before we quote, so the price reflects the real job. Then we disconnect and remove the old unit, fit the new one, connect the water supply and the pressure relief valve with a drain, connect power through a suitable isolator, and test everything for leaks and heating. Electrical and gas connections are checked as part of every job, as on our main [[water heater|/services/water-heater]] page. If your old unit has failed, see [[water heater repair|/services/water-heater/water-heater-repair]] to check whether repair is the better choice first.",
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
    slug: "water-heater-repair",
    cardTitle: "Water Heater Repair",
    title: "Water Heater Repair",
    seoTitle: "Water Heater Repair",
    metaDescription:
      "Water heater repair in Dubai: no hot water, lukewarm water, leaks, tripping and noisy units diagnosed and repaired, with the safety valve checked.",
    tagline: "No hot water, lukewarm water or a leak? Diagnosed and fixed",
    quickAnswer:
      "Water heater repair means finding why a heater gives no hot water, only lukewarm water, leaks or trips the breaker, and fixing the cause. Common faults are a failed heating element or thermostat, a tripped safety cut-out, scale build-up or a leaking valve. A leaking tank usually means replacement.",
    intro: [
      "A water heater that stops working rarely does so without warning. The water takes longer to heat, runs out faster, turns lukewarm or makes banging or hissing noises. Some faults are simple: a tripped breaker or safety cut-out. Others need a part replaced, such as a heating element or thermostat. A few, like a corroded tank that leaks, cannot be repaired and the unit has to be replaced.",
      "We diagnose before we repair. We check the power supply, the thermostat and the elements, the safety cut-out and the pressure relief valve, and look for leaks and scale. We then explain what has failed and whether repair is worth it for the age of the unit. Part replacement is covered in [[thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]], and regular care in [[descaling and maintenance|/services/water-heater/descaling-and-maintenance]]. Where replacement is the better route, see [[water heater installation|/services/water-heater/water-heater-installation]].",
    ],
    signs: [
      "There is no hot water at all",
      "The water is only lukewarm or runs out quickly",
      "Water leaks from the tank, pipework or the relief valve",
      "The breaker trips when the heater switches on",
      "The unit makes banging, hissing or rumbling noises, or the water smells",
    ],
    scope: [
      { title: "Power and Supply Checks", text: "We check that the heater is getting power, and that the breaker, isolator and wiring to the unit are sound." },
      { title: "Thermostat and Element Testing", text: "Thermostats and heating elements are tested to see whether they are working, rather than replaced on a guess." },
      { title: "Safety Cut-Out Check", text: "If the heater has overheated, the safety cut-out may have tripped, and we find out why before resetting it." },
      { title: "Leak Diagnosis", text: "We find where water is escaping: a pipe joint, a valve, or the tank itself, and explain whether it can be repaired." },
      { title: "Pressure Relief Valve Test", text: "The relief valve is tested, not assumed to be working, and replaced if it leaks or does not operate." },
      { title: "Repair or Replace Advice", text: "We tell you honestly whether repair is worthwhile for the age of the unit or whether replacement makes more sense." },
    ],
    steps: [
      { title: "Describe the Fault", description: "Tell us what the heater is doing, the age and type of the unit, and whether there are any leaks. A photo of the unit label helps." },
      { title: "Diagnose the Cause", description: "We check power, thermostat, elements, safety devices and the relief valve, and look for leaks and scale." },
      { title: "Agree the Repair", description: "We explain what has failed and whether to repair or replace it, and confirm the price before starting." },
      { title: "Repair and Test", description: "The part is repaired or replaced, then we test heating, safety devices and leaks before leaving." },
    ],
    factors: [
      "What has failed: a thermostat or element is a smaller job than a tank or a wiring fault",
      "The age and type of the heater and whether parts are available",
      "Whether scale or corrosion has damaged the unit",
      "How accessible the heater is",
      "Whether repair or replacement is better value",
    ],
    faqs: [
      {
        question: "Why is my water heater not heating?",
        answer:
          "Common causes are a tripped breaker or safety cut-out, a failed thermostat or a failed heating element. We test each to find which, before repairing anything.",
      },
      {
        question: "Why does my water heater trip the breaker?",
        answer:
          "It can be a faulty element, a damaged wire or moisture inside the unit. It should be checked before the breaker is reset again. See [[distribution board repair|/services/electrical/distribution-board-repair]] if the fault is on the circuit.",
      },
      {
        question: "My water heater is leaking. Can it be fixed?",
        answer:
          "A leaking pipe joint or valve can often be repaired. If the tank itself is leaking, it cannot be repaired and the unit has to be replaced.",
      },
      {
        question: "Why is my relief valve dripping?",
        answer:
          "A small amount of dripping can mean the valve is worn or that pressure is building too high. We test the valve and the system and replace the valve if needed.",
      },
      {
        question: "Is it worth repairing an old water heater?",
        answer:
          "It depends on its age and what has failed. We tell you honestly whether repair is worthwhile or whether replacement is better value.",
      },
    ],
    image: sp[1],
    related: ["electrical", "plumbing", "emergency-maintenance"],
  },
  {
    parent: "water-heater",
    slug: "thermostat-and-element-replacement",
    cardTitle: "Thermostat & Element Replacement",
    title: "Water Heater Thermostat and Element Replacement",
    seoTitle: "Water Heater Thermostat & Element Replacement",
    metaDescription:
      "Water heater thermostat and heating element replacement in Dubai: failed parts tested and replaced like-for-like, with the unit refilled and tested.",
    tagline: "Failed thermostats and heating elements replaced to the unit's rating",
    quickAnswer:
      "Thermostat and element replacement is swapping the parts that control and produce heat in an electric water heater. The thermostat sets the water temperature and the element heats the water. When either fails, the water may stay cold, overheat or trip the breaker, and the part is replaced with one matched to the unit.",
    intro: [
      "In an electric storage water heater, the heating element is the part that gets hot and the thermostat is the part that decides when to switch it on and off. Both work in hard conditions: constantly heated, sitting in water and exposed to scale. Over time an element can burn out or become coated in scale, and a thermostat can stick, drift or fail.",
      "We test the parts first, because a tripped safety cut-out or a power problem can look the same. If a part has failed, we replace it with one matched to the unit's rating, drain the tank where needed to reach it, refit and refill the unit, and test heating and the safety devices. This is part of our wider [[water heater repair|/services/water-heater/water-heater-repair]]. If the tank is corroded or the unit is old, we will tell you if [[replacing the unit|/services/water-heater/water-heater-installation]] is better value than fitting new parts.",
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
      "Water heater descaling and maintenance in Dubai: tank flushed, elements and safety valve checked, to improve heating and extend the life of the unit.",
    tagline: "Scale cleared and safety parts checked to keep the heater working",
    quickAnswer:
      "Water heater descaling and maintenance is flushing scale out of the tank, checking the heating element and thermostat, and testing the pressure relief valve and safety cut-out. Scale makes a heater slower and noisier and can shorten its life, and a routine check can catch problems before they become a failure.",
    intro: [
      "Every time a heater warms water, minerals can settle out as scale on the element and the bottom of the tank. A coating of scale makes the element work harder to heat the water, so the heater takes longer, uses more electricity and can run hotter than it should. Scale on the element is also a common reason elements fail, and a build-up in the tank can cause rumbling or banging as water heats.",
      "A maintenance visit gives the unit a thorough check: we flush the tank to remove loose scale and sediment, inspect the element and thermostat, test the pressure relief valve, check the safety cut-out and the electrical connection, and look for leaks and corrosion. How often this is worth doing depends on your water and how heavily the heater is used, and we advise based on what we find. If a fault turns up, see [[water heater repair|/services/water-heater/water-heater-repair]].",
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
