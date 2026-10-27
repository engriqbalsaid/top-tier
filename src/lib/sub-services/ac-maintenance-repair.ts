import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["ac-maintenance-repair"];

export const acMaintenanceSubServices: SubServicePage[] = [
  {
    parent: "ac-maintenance-repair",
    slug: "ac-gas-refilling",
    cardTitle: "AC Gas Refilling",
    title: "AC Gas Refilling",
    seoTitle: "AC Gas Refilling",
    metaDescription:
      "AC gas refilling in Dubai: pressure checks, leak checks and refrigerant top-up for split, ducted and central units that are not cooling. Free quote.",
    tagline: "Refrigerant checked, leaks found and gas topped up to the unit's specification",
    quickAnswer:
      "AC gas refilling is topping up the refrigerant in an air conditioner whose gas level has dropped, after checking pressures and looking for the leak that caused the loss. The sealed system should not normally lose gas, so a unit that needs regular refills usually has a leak that should be found.",
    intro: [
      "An air conditioner moves heat using refrigerant that circulates in a sealed circuit. In normal running that gas is not used up, which is why a unit that has lost its cooling because of low gas almost always has a leak somewhere: a joint, a pipe connection, a flare nut or the coil. Refilling alone can bring the cooling back for a while, but if the leak is not found the gas will drain away again and the compressor works harder in the meantime.",
      "We start with pressure and temperature checks to confirm that low gas really is the problem, because weak cooling can just as easily come from dirty filters, a failing capacitor or a blocked coil. If gas is low we look for the leak, repair it where it is accessible, and top the system up with the refrigerant type the unit is designed for. Gas work sits alongside our wider [[AC maintenance and repair|/services/ac-maintenance-repair]] service, and a dirty coil can mimic a gas problem, so we often recommend an [[AC cleaning|/services/ac-cleaning]] first.",
    ],
    signs: [
      "The AC runs but blows only slightly cool or warm air",
      "Ice forms on the indoor coil or on the copper pipes",
      "The unit takes much longer than before to cool the room",
      "You can hear hissing near the indoor or outdoor unit, or see oily marks at pipe joints",
      "Your electricity bill has risen without a change in how you use the AC",
    ],
    scope: [
      { title: "Pressure and Temperature Checks", text: "Readings from the system are taken first to confirm whether the refrigerant level is really the cause of the poor cooling." },
      { title: "Leak Checking", text: "We inspect joints, connections and the coils for signs of a leak, so the gas loss is dealt with and not just masked." },
      { title: "Leak Repair Where Accessible", text: "Loose flare connections and accessible joints are tightened or re-made, and we tell you if the leak is in a part that needs replacing." },
      { title: "Refrigerant Top-Up to Specification", text: "The system is charged with the refrigerant type shown on the unit, to the level it is designed for, not simply until it feels cold." },
      { title: "Coil and Filter Check", text: "Dirty filters and coils are checked at the same time, since they cause the same symptoms and put extra load on the compressor." },
      { title: "Cooling Test Before We Leave", text: "We measure cooling after the work and listen for abnormal noise before we consider the job complete." },
    ],
    steps: [
      { title: "Describe the Weak Cooling", description: "Tell us the unit type and age, how long it has been weak and whether you have noticed ice or hissing. A photo of the unit label helps us confirm the refrigerant type." },
      { title: "Measure Before Refilling", description: "A technician takes pressure and temperature readings to confirm low gas, and rules out airflow and electrical causes first." },
      { title: "Find and Fix the Leak", description: "We look for the source of the gas loss and repair what can be repaired, then explain what we found and what it will cost before charging." },
      { title: "Charge and Test", description: "Gas is added to the specification for the unit, and we check cooling, pressures and noise before leaving." },
    ],
    factors: [
      "The refrigerant type the unit uses and how much is needed",
      "Whether a leak is found and whether it can be repaired or needs a part replaced",
      "The type and size of the unit, such as a small split or a large ducted system",
      "How easy the pipework and outdoor unit are to reach",
      "Whether dirty coils or filters also need cleaning to restore cooling",
    ],
    faqs: [
      {
        question: "How often does an AC need gas refilling?",
        answer:
          "A sealed AC system should not need regular refills. If a unit keeps losing cooling because of low gas, there is a leak, and we recommend finding and repairing it, not simply topping up again.",
      },
      {
        question: "My AC is not cooling. Is it definitely the gas?",
        answer:
          "Not necessarily. Dirty filters, a blocked coil, a failing capacitor or a faulty fan can cause the same symptom. We take readings before adding any gas, so you only pay for refrigerant if it is actually needed.",
      },
      {
        question: "Do you use the right gas for my unit?",
        answer:
          "Yes. We use the refrigerant type the unit is designed for, shown on its label. Different refrigerants are not interchangeable, so we check before charging.",
      },
      {
        question: "Can you fix the leak instead of just adding gas?",
        answer:
          "Where the leak is at an accessible joint or connection, yes. If it is inside a coil or a hard-to-reach pipe, we explain the options, including whether replacement makes more sense. Our [[AC maintenance and repair|/services/ac-maintenance-repair]] page covers wider repairs.",
      },
      {
        question: "How much does AC gas refilling cost?",
        answer:
          "It depends on the refrigerant type, how much is needed and whether a leak has to be repaired. We confirm the price before any gas is added.",
      },
    ],
    image: sp[0],
    related: ["ac-cleaning", "ac-installation", "emergency-maintenance"],
  },
  {
    parent: "ac-maintenance-repair",
    slug: "central-ac-system-repair",
    cardTitle: "Central AC System Repair",
    title: "Central AC System Repair",
    seoTitle: "Central AC System Repair",
    metaDescription:
      "Central and ducted AC repair in Dubai: no cooling in some rooms, noisy blowers, leaks and tripping faults diagnosed and repaired. Free quote.",
    tagline: "Ducted and central cooling diagnosed and repaired, room by room",
    quickAnswer:
      "Central AC system repair is diagnosing and fixing faults in ducted or central cooling: the air handling or fan coil unit, blower, controls, drainage and the ducts and vents that carry cool air to each room. We find the cause first, then repair or replace the failed part.",
    intro: [
      "Central and ducted systems cool the whole property from one set of equipment, so a single fault can affect every room, or only the far ones. The usual causes are a blocked filter or coil, a failed blower motor or capacitor, a thermostat or control fault, a blocked condensate drain that trips the unit, or restricted airflow in the ducts. Because the equipment is often above a ceiling or in a plant cupboard, problems can build up for a long time before anyone notices.",
      "We check the whole system, from the thermostat and the indoor unit to the supply and return air and the drain, so the repair addresses the real fault and not only the room that complains. In buildings with a chilled-water supply, if the fault turns out to be on the building's supply and not in your unit, we will tell you so you can take it up with building management. Related work includes [[AC duct cleaning|/services/ac-duct-cleaning]] and a general [[AC service|/services/ac-maintenance-repair]].",
    ],
    signs: [
      "Some rooms are cool while others stay warm",
      "The indoor unit is noisy, rattles or the blower will not start",
      "Water drips from the ceiling unit or the drain tray overflows",
      "The system trips the breaker or shuts off after a short time",
      "Airflow from the vents is weak even though the unit is running",
    ],
    scope: [
      { title: "Fault Diagnosis Across the System", text: "We check the thermostat, indoor unit, blower, supply and return air and the outdoor unit in turn, instead of guessing which part has failed." },
      { title: "Blower, Motor and Capacitor Repair", text: "Failed blower motors, fan bearings and run capacitors are repaired or replaced when they are the cause of weak airflow or tripping." },
      { title: "Controls and Thermostat Faults", text: "We check thermostats and control wiring when the system does not respond, cycles on and off, or cools the wrong zone." },
      { title: "Drain and Leak Problems", text: "Blocked condensate drains and overflowing drain trays are cleared so water stops dripping from the ceiling unit." },
      { title: "Airflow and Duct Checks", text: "We look at filters, vents and accessible ductwork for blockages that restrict airflow to the rooms that are not cooling." },
      { title: "Performance Check After Repair", text: "Cooling and airflow are checked room by room after the repair, and any worn parts we noticed are reported." },
    ],
    steps: [
      { title: "Tell Us Which Rooms Are Affected", description: "Describe where cooling is weak, any noise or leaking, and when it started. Photos of the indoor unit and thermostat help." },
      { title: "Inspect the Whole System", description: "A technician checks the unit, controls, airflow and drain, and finds the fault before any parts are ordered." },
      { title: "Agree the Repair", description: "We explain what has failed, whether it should be repaired or replaced, and confirm the price before starting." },
      { title: "Repair and Check Room by Room", description: "After the repair, we confirm airflow and cooling in the rooms that were affected and note anything that needs attention." },
    ],
    factors: [
      "The type of system: ducted split, package unit or fan coil units on a chilled-water supply",
      "Which part has failed and whether it can be repaired or must be replaced",
      "How easy the indoor unit is to reach above ceilings or in a plant cupboard",
      "The number of zones or units affected",
      "Whether duct or filter cleaning is needed alongside the repair",
    ],
    faqs: [
      {
        question: "Why do some rooms stay warm when the central AC is on?",
        answer:
          "Common causes are blocked filters, restricted ducts, closed or blocked vents, a weak blower or a control fault. We check airflow and the equipment to find which applies to your system.",
      },
      {
        question: "Why is water leaking from my ceiling AC unit?",
        answer:
          "It is usually a blocked condensate drain or an overflowing drain tray. We clear the drain and check the tray so it stops dripping. Our [[AC cleaning service|/services/ac-cleaning]] also clears drain lines.",
      },
      {
        question: "Is it a repair for my AC or a problem with the building's cooling?",
        answer:
          "If your building supplies chilled water, a fault can be on the building's supply and not in your unit. We check your equipment first and tell you if the issue lies with the building so you can raise it with management.",
      },
      {
        question: "Should I repair or replace an old central AC system?",
        answer:
          "It depends on the age of the equipment and how many faults it has. We tell you honestly whether repair is worth it, and if not we can discuss [[replacement|/services/ac-installation]].",
      },
      {
        question: "How much does central AC repair cost?",
        answer:
          "It depends on the fault, the parts and how accessible the unit is. We diagnose first and confirm the price before repairing.",
      },
    ],
    image: sp[3],
    related: ["ac-duct-cleaning", "ac-cleaning", "commercial-maintenance"],
  },
];
