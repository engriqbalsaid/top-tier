import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["appliance-repair"];

export const applianceRepairSubServices: SubServicePage[] = [
  {
    parent: "appliance-repair",
    slug: "washing-machine-repair",
    cardTitle: "Washing Machine Repair",
    title: "Washing Machine Repair",
    seoTitle: "Washing Machine Repair",
    metaDescription:
      "Washing machine repair in Dubai: drainage, spin, noise and leak faults diagnosed and repaired, with the water and power connections checked. Free quote.",
    tagline: "Drainage, spin and leak faults diagnosed and repaired",
    quickAnswer:
      "Washing machine repair diagnoses why a machine will not drain, spin, fill or run quietly, or why it is leaking, and fixes the fault. We check the plumbing and electrical connections as well as the machine, and tell you honestly if repair is not worthwhile.",
    intro: [
      "Most washing machine faults come from a few places: a blocked pump or filter that stops draining, a worn drum bearing or belt that makes noise and affects spinning, a failed door seal or hose that leaks, or a fault in the controls. The symptom usually points to the cause, which is why we diagnose before repairing.",
      "We ask for the model and a photo of the fault first, then check the machine and the connections around it, because a slow drain or a loose hose is sometimes in the plumbing rather than the machine. If it is not worth repairing, we tell you. For blocked waste lines, see [[drain cleaning|/services/drain-cleaning]]. The full service is on our [[appliance repair|/services/appliance-repair]] page.",
    ],
    signs: [
      "Water left in the drum after the cycle",
      "The machine does not spin or stops mid-cycle",
      "Water leaking onto the floor from the door or underneath",
      "Loud banging, grinding or squealing while spinning",
      "An error code appears or the machine will not start",
    ],
    scope: [
      { title: "Fault Diagnosis", text: "We run through the symptoms and test the machine to find the fault before replacing any part." },
      { title: "Drain Pump and Filter", text: "We check and clear the pump, filter and waste hose where they are blocked or faulty." },
      { title: "Leaks and Seals", text: "Door seals, hoses and connections are checked to find where water is escaping." },
      { title: "Drum, Bearings and Belt", text: "Noise and spin faults are checked at the drum, bearings, belt and suspension." },
      { title: "Controls and Door Lock", text: "We check error codes, the door lock and the controls, and repair faults where possible." },
      { title: "Connections Check", text: "We check the water inlet, waste connection and power supply, because faults can start there." },
    ],
    steps: [
      { title: "Tell Us the Problem", description: "Send the model, a photo or video of the fault and any error code on WhatsApp." },
      { title: "Diagnose", description: "We check the machine and its connections and tell you the fault and the repair cost." },
      { title: "Repair", description: "With your agreement, we repair the fault and fit any parts needed." },
      { title: "Test", description: "We run the machine to check it drains, spins and does not leak, then clean up." },
    ],
    factors: [
      "The fault and whether we have to order a part",
      "The make and model, and how easily we can find parts",
      "The age and condition of the machine",
      "Whether the plumbing or electrical connection also needs work",
      "Whether the machine is front-loading or top-loading",
    ],
    faqs: [
      {
        question: "Why is my washing machine not draining?",
        answer:
          "A blocked pump filter, a kinked or blocked waste hose or a blocked drain are common causes. We check each to find which it is.",
      },
      {
        question: "Why is my washing machine leaking?",
        answer:
          "It can be a worn door seal, a loose or split hose, a blocked filter or a failed pump. The place the water appears usually points to the cause, and we trace it.",
      },
      {
        question: "Is it worth repairing an old washing machine?",
        answer:
          "It depends on the fault, the cost of parts and the age of the machine. If repair is not worthwhile, we will say so.",
      },
      {
        question: "Do you need the model number before coming?",
        answer:
          "It helps, because we can then plan for likely parts. A photo of the label and a short video of the fault are usually enough.",
      },
      {
        question: "How much does washing machine repair cost?",
        answer:
          "It depends on the fault and any parts needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["drain-cleaning", "plumbing", "electrical"],
  },
  {
    parent: "appliance-repair",
    slug: "dishwasher-repair",
    cardTitle: "Dishwasher Repair",
    title: "Dishwasher Repair",
    seoTitle: "Dishwasher Repair",
    metaDescription:
      "Dishwasher repair in Dubai: standing water, poor cleaning, leaks and cycle faults diagnosed and fixed, with plumbing checked. Free quote.",
    tagline: "Standing water and cleaning faults fixed",
    quickAnswer:
      "Dishwasher repair diagnoses why a dishwasher leaves standing water, does not clean properly, leaks or will not complete a cycle, and fixes the fault. We check the water and waste connections too, and say so if repair is not worthwhile.",
    intro: [
      "A dishwasher depends on water going in, being heated and sprayed, and going out again. A fault at any of those stages shows up as standing water, dishes that stay dirty, a leak on the floor or a cycle that stops. The cause is often a clogged filter, a blocked spray arm or a drain problem rather than a major failure.",
      "We start by asking about the symptoms and the model, then check the machine and the sink waste and water supply connections it relies on. We tell you the fault and the cost before repairing. For a blocked sink waste see [[kitchen sink unblocking|/services/drain-cleaning/kitchen-sink-unblocking]], and for the supply side see [[plumbing|/services/plumbing]]. The full service is on our [[appliance repair|/services/appliance-repair]] page.",
    ],
    signs: [
      "Water left at the bottom after a cycle",
      "Dishes come out dirty, cloudy or with food left on them",
      "Water leaks from the door or underneath",
      "The cycle stops, will not start or does not dry",
      "A bad smell or a gurgling sound from the sink when it runs",
    ],
    scope: [
      { title: "Fault Diagnosis", text: "We check the symptoms and test the dishwasher to find the fault before replacing any part." },
      { title: "Filters and Drain", text: "We check and clear the filter, drain pump and waste connection where they are blocked." },
      { title: "Spray Arms and Jets", text: "Spray arms and jets are checked for blockages that stop water reaching the dishes." },
      { title: "Door Seal and Leaks", text: "The door seal, hoses and connections are checked to find where water is escaping." },
      { title: "Heating and Controls", text: "We check the heating element, controls and cycle, and repair faults where possible." },
      { title: "Plumbing and Power Check", text: "We check the water inlet, sink waste connection and power supply." },
    ],
    steps: [
      { title: "Tell Us the Problem", description: "Send the model, a photo or video and what the dishwasher is doing on WhatsApp." },
      { title: "Diagnose", description: "We check the dishwasher and its connections and tell you the fault and the repair cost." },
      { title: "Repair", description: "With your agreement, we repair the fault and fit any parts needed." },
      { title: "Test", description: "We run a cycle to check it fills, cleans and drains, then clean up." },
    ],
    factors: [
      "The fault and whether we have to order a part",
      "The make and model, and how easily we can find parts",
      "The age and condition of the dishwasher",
      "Whether the sink waste or water supply also needs work",
      "Whether it is built in or freestanding",
    ],
    faqs: [
      {
        question: "Why is there standing water in my dishwasher?",
        answer:
          "A blocked filter, a blocked drain hose or a drain pump fault are common causes. A blocked sink waste can also stop it draining, so we check both.",
      },
      {
        question: "Why are my dishes not coming out clean?",
        answer:
          "Blocked spray arms, a clogged filter, a heating fault or limescale can all be the reason. We check each in turn.",
      },
      {
        question: "Can you repair a built-in dishwasher without removing the kitchen?",
        answer:
          "We can usually slide the dishwasher out for access. If you send photos, we check how it is installed before the visit.",
      },
      {
        question: "Is it worth repairing an older dishwasher?",
        answer:
          "It depends on what has failed and how old the dishwasher is. A blocked filter, drain pump or door seal is usually worth fixing; if the control board or heater has gone on an old machine, replacing it can make more sense, and we will tell you which.",
      },
      {
        question: "How much does dishwasher repair cost?",
        answer:
          "It depends on the fault, such as a blocked drain pump, a leaking door seal or water that no longer heats, and on the parts needed. The price is confirmed before any work starts.",
      },
    ],
    image: sp[1],
    related: ["plumbing", "drain-cleaning", "deep-cleaning"],
  },
  {
    parent: "appliance-repair",
    slug: "fridge-freezer-repair",
    cardTitle: "Fridge & Freezer Repair",
    title: "Fridge and Freezer Repair",
    seoTitle: "Fridge & Freezer Repair",
    metaDescription:
      "Fridge and freezer repair in Dubai: cooling faults, ice build-up, leaks and noise diagnosed and repaired. Free quote.",
    tagline: "Cooling problems traced and repaired",
    quickAnswer:
      "Fridge and freezer repair finds out why an appliance is not cooling properly, is icing up, leaking or making noise, and fixes the fault. We check the controls, fans, seals and power supply, and tell you honestly if repair is not worthwhile.",
    intro: [
      "A fridge that is not cold enough puts food at risk, so it is worth acting quickly. The cause may be simple, such as a door seal that no longer closes properly, a blocked vent or a dirty condenser, or it may be a faulty fan, thermostat, defrost system or compressor.",
      "We ask about the symptoms, the model and how long it has been happening, then check the appliance and its power supply, since an unstable supply can also cause cooling faults. We tell you what we find and what repair would involve before starting. If a repair is not worthwhile, we will say so. For electrical supply concerns see [[electrical services|/services/electrical]]. The full service is on our [[appliance repair|/services/appliance-repair]] page.",
    ],
    signs: [
      "Food spoils sooner or the fridge does not feel cold enough",
      "Ice builds up in the freezer or at the back of the fridge",
      "Water pools inside or under the appliance",
      "The motor runs constantly or switches on and off repeatedly",
      "Unusual humming, rattling or clicking noises",
    ],
    scope: [
      { title: "Cooling Diagnosis", text: "We check temperatures, controls and airflow to find why the appliance is not cooling properly." },
      { title: "Door Seals", text: "Door gaskets are checked for gaps and wear that let warm air in and cause ice and sweating." },
      { title: "Fans, Thermostat and Controls", text: "We test the evaporator and condenser fans, the thermostat and the control board." },
      { title: "Defrost and Ice Build-Up", text: "We check the defrost system and drain where ice or water builds up." },
      { title: "Condenser and Ventilation", text: "We check and clean the condenser area and surrounding ventilation where dust limits cooling." },
      { title: "Power Supply Check", text: "We check the socket and power supply, because an unstable supply can cause faults." },
    ],
    steps: [
      { title: "Tell Us the Problem", description: "Send the make, model, a photo or video and when the problem started on WhatsApp." },
      { title: "Diagnose", description: "We check the appliance and tell you the fault and the repair cost." },
      { title: "Repair", description: "With your agreement, we repair the fault and fit any parts needed." },
      { title: "Test and Advise", description: "We confirm it is cooling properly and advise on settings and care." },
    ],
    factors: [
      "The fault and whether we have to order a part",
      "The make and model, and how easily we can find parts",
      "The age and condition of the appliance",
      "Whether it is a fridge, freezer, or combined unit",
      "Whether the power supply or ventilation around it needs attention",
    ],
    faqs: [
      {
        question: "Why is my fridge not cold enough?",
        answer:
          "Causes include a worn door seal, a blocked vent, dusty condenser, faulty fan or thermostat, or a sealed-system problem. Checking the simple ones first tells us whether it is a minor or a major fault.",
      },
      {
        question: "Why does my freezer keep building up ice?",
        answer:
          "A door seal that lets warm moist air in, or a defrost system fault, are common causes. We check both.",
      },
      {
        question: "Should I move my food while waiting for the repair?",
        answer:
          "Yes, if it is not staying cold. Move perishable food to another fridge or a cool box with ice, and tell us the temperature if you can.",
      },
      {
        question: "Is it worth repairing an old fridge?",
        answer:
          "It depends on the fault, the cost of parts and the age of the fridge. If repair is not worthwhile, we will say so.",
      },
      {
        question: "How much does fridge and freezer repair cost?",
        answer:
          "It depends on whether the fault is a part such as a thermostat, fan or door seal, or the cooling system itself, and on the parts needed. The price is confirmed before any work starts.",
      },
    ],
    image: sp[2],
    related: ["electrical", "deep-cleaning", "handyman"],
  },
  {
    parent: "appliance-repair",
    slug: "oven-cooker-repair",
    cardTitle: "Oven & Cooker Repair",
    title: "Cooker and Oven Repair",
    seoTitle: "Cooker & Oven Repair",
    metaDescription:
      "Cooker and oven repair in Dubai, gas and electric: burners, heating, temperature and control faults diagnosed and repaired. Free quote.",
    tagline: "Heating and control faults repaired",
    quickAnswer:
      "Cooker and oven repair diagnoses why a gas or electric cooker or oven will not heat, heats unevenly, has the wrong temperature or has a failed control, and fixes the fault. We check the electrical or gas connection, and tell you honestly if repair is not worthwhile.",
    intro: [
      "Ovens and cookers fail in a few typical ways: a heating element that no longer glows, a thermostat or sensor that reads the wrong temperature, a worn door seal or hinge that lets heat escape, or a control or timer fault. Hob rings and burners can also stop working separately from the oven.",
      "We ask what the appliance is doing and the model, then test the element, thermostat and controls and check the supply to the appliance. Where the problem is the power supply or the circuit, we say so; see [[electrical services|/services/electrical]]. We tell you the fault and the cost before repairing, and if repair is not worthwhile, we will say so. The full service is on our [[appliance repair|/services/appliance-repair]] page.",
      "Our guides take each question on its own: [[why an oven will not heat|/blog/oven-repair-in-dubai]], [[gas and electric cooker faults|/blog/cooker-repair-dubai]] and [[whether to repair or replace a stove oven|/blog/stove-oven-repair-dubai]]. When you are ready to book, this page is where the repair starts.",
    ],
    signs: [
      "A gas burner will not light, or the flame is weak or yellow",
      "The oven does not heat up or takes much longer than before",
      "Food cooks unevenly or the temperature seems wrong",
      "A hob ring or burner does not work",
      "The display, timer or knobs do not respond",
      "The oven trips the breaker or the door does not close properly",
    ],
    scope: [
      { title: "Gas Cookers and Stoves", text: "We repair burners, igniters, knobs and valves on gas cookers and stoves. If you smell gas, switch off the cylinder valve, ventilate, leave and call your gas supplier or UAE Civil Defence on 997 before anything else." },
      { title: "Fault Diagnosis", text: "We test the appliance to find why it is not heating or controlling the temperature properly." },
      { title: "Heating Elements", text: "We test and replace the oven and grill elements where they have failed." },
      { title: "Thermostat and Sensor", text: "We check the thermostat and temperature sensor where the temperature is wrong or uneven." },
      { title: "Door Seal and Hinges", text: "We check the door seal, hinges and latch where heat escapes or the door does not close." },
      { title: "Hob and Controls", text: "We check hob rings, knobs, timers and controls, and repair faults where possible." },
      { title: "Supply Check", text: "We check the power supply, isolator and connections, because faults can start there." },
    ],
    steps: [
      { title: "Tell Us the Problem", description: "Send the make, model and a photo or description of what the oven or cooker is doing on WhatsApp." },
      { title: "Diagnose", description: "We test the appliance and tell you the fault and the repair cost." },
      { title: "Repair", description: "With your agreement, we repair the fault and fit any parts needed." },
      { title: "Test", description: "We heat the appliance to check it reaches and holds temperature and the controls work." },
    ],
    factors: [
      "The fault and whether we have to order a part",
      "The make and model, and how easily we can find parts",
      "The age and condition of the appliance",
      "Whether it is electric or gas, built-in or freestanding",
      "Whether the supply or circuit to the appliance also needs work",
    ],
    faqs: [
      {
        question: "Why is my oven not heating up?",
        answer:
          "A failed heating element, thermostat, sensor or control board are common causes, and sometimes the supply. We test to find which.",
      },
      {
        question: "Why does my oven cook unevenly?",
        answer:
          "It can be a failing element, a faulty thermostat or sensor, a fan fault in a fan oven or a worn door seal. We check each.",
      },
      {
        question: "Can you repair both electric and gas appliances?",
        answer:
          "Tell us the type and model when you contact us, and we confirm what we can do before booking.",
      },
      {
        question: "Is it worth repairing an old oven or cooker?",
        answer:
          "It depends on the fault, the cost of parts and the age of the appliance. If repair is not worthwhile, we will say so.",
      },
      {
        question: "How much does cooker and oven repair cost?",
        answer:
          "It depends on the fault and any parts needed. We confirm the price before any work starts. The price guide on our [[appliance repair page|/services/appliance-repair]] shows the typical oven repair price.",
      },
      {
        question: "Do you repair gas cookers and stoves as well as ovens?",
        answer:
          "Yes. We repair gas and electric cookers, stoves and ovens, including burners, igniters, knobs, heating elements, thermostats and controls. A gas smell is an emergency: leave, and call your gas supplier or UAE Civil Defence on 997.",
      },
      {
        question: "Can you repair the stove and the oven in one visit?",
        answer:
          "Yes, where we can diagnose both and have the parts. Tell us the make and model and what each part is doing when you contact us, and we confirm what is possible before booking.",
      },
    ],
    image: sp[3],
    related: ["electrical", "deep-cleaning", "handyman"],
  },
];
