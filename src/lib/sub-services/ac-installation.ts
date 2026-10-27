import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["ac-installation"];

export const acInstallationSubServices: SubServicePage[] = [
  {
    parent: "ac-installation",
    slug: "new-split-ac-installation",
    cardTitle: "New Split AC Installation",
    title: "New Split AC Installation",
    seoTitle: "New Split AC Installation",
    metaDescription:
      "New split AC installation in Dubai: position and size advice, indoor and outdoor units fitted, pipework and drain run, cooling tested. Free quote.",
    tagline: "A new split unit fitted in the right place and tested before we leave",
    quickAnswer:
      "New split AC installation is fitting a wall-mounted indoor unit and a matching outdoor unit in a room that has no AC, or an extra unit in a room that needs more cooling. It covers choosing the position, mounting both units, running the pipework and drain, connecting power and testing the cooling.",
    intro: [
      "A split AC cools a room with an indoor unit on the wall and an outdoor unit outside, joined by copper pipes, a drain and cables. Where those units go matters a great deal: the indoor unit needs clear airflow across the room and not straight onto a bed or desk, the outdoor unit needs space to release heat, and the pipe route should be short and tidy. A well-placed unit cools better, runs more quietly and is easier to service later.",
      "We confirm the position, pipe route and electrical supply before we quote, so the price reflects the real job. Then we mount the units, run and insulate the pipes, fit the drain, connect power and test cooling. Cooling size depends on the room, its sun exposure and how it is used, so we advise on unit size rather than fitting whatever is cheapest. If you are replacing an existing unit, see [[AC replacement|/services/ac-installation/ac-replacement]]; the wider service is on our [[AC installation|/services/ac-installation]] page.",
    ],
    signs: [
      "A room, extension or converted space has no AC",
      "One unit is not enough for a large or sun-facing room",
      "A new villa, apartment or office is being fitted out",
      "You are adding a bedroom, majlis or office to the property",
      "The existing system cannot be extended to the new room",
    ],
    scope: [
      { title: "Position and Size Advice", text: "We recommend where the indoor and outdoor units should go and what capacity suits the room, before we quote." },
      { title: "Indoor Unit Mounting", text: "The mounting plate is fixed securely to the wall and the indoor unit fitted level, with the airflow clear of obstructions." },
      { title: "Outdoor Unit Placement", text: "The outdoor unit is placed on a bracket or base with space around it for airflow and service access." },
      { title: "Pipework and Drain", text: "Copper pipes are run and insulated, and the drain is routed with a continuous fall so condensate leaves the unit." },
      { title: "Power Connection", text: "The unit is connected to power safely, with the supply isolated before any electrical connection is made." },
      { title: "Cooling Test and Handover", text: "We run the unit, check cooling and drainage, and show you how to use the remote and clean the filters." },
    ],
    steps: [
      { title: "Share the Room and Wall Details", description: "Send photos of the room and the wall where you want the unit, plus where the outdoor unit could go." },
      { title: "Confirm Position, Pipe Route and Power", description: "We agree positions, check the pipe route and electrical supply, and confirm the price before starting." },
      { title: "Install Indoor and Outdoor Units", description: "Both units are mounted, pipes and drain are run and insulated, and power is connected." },
      { title: "Test and Hand Over", description: "We test cooling and drainage, tidy up and explain how to use and care for the unit." },
    ],
    factors: [
      "The capacity needed for the room's size and sun exposure",
      "The length and route of the pipe run between indoor and outdoor units",
      "Whether the wall can take the mounting and where the outdoor unit can sit",
      "Whether new power points or a dedicated circuit are needed",
      "Building rules about where outdoor units may be mounted",
    ],
    faqs: [
      {
        question: "What size split AC do I need for my room?",
        answer:
          "It depends on the room size, how much sun it gets, how many people use it and what is in it. We recommend a capacity when we see the room or your photos.",
      },
      {
        question: "Where should a split AC be placed in a room?",
        answer:
          "High on a wall with clear airflow across the room, and not directly above a bed or desk. The outdoor unit should have space around it and a short pipe run to the indoor unit.",
      },
      {
        question: "Do I need approval to install an AC in a rented property?",
        answer:
          "Check with your landlord, and in apartment buildings follow the building's rules about outdoor unit positions and wall penetrations.",
      },
      {
        question: "Does installation include the pipes and drain?",
        answer:
          "Yes. Pipework, insulation, drain and electrical connection are part of the job and are confirmed in the quote. See [[pipework and electrical|/services/ac-installation/ac-pipework-and-electrical]] for what that involves.",
      },
      {
        question: "How much does a new split AC installation cost?",
        answer:
          "It depends on the unit, the pipe run and any electrical work. We confirm the price before work starts.",
      },
    ],
    image: sp[0],
    related: ["ac-maintenance-repair", "electrical", "apartment-maintenance"],
  },
  {
    parent: "ac-installation",
    slug: "ac-replacement",
    cardTitle: "AC Replacement",
    title: "AC Replacement",
    seoTitle: "AC Replacement",
    metaDescription:
      "AC replacement in Dubai: old split units removed and responsibly disposed of, new units fitted using suitable pipework, and cooling tested. Free quote.",
    tagline: "Old unit out, new unit in, with the existing pipework checked and reused where suitable",
    quickAnswer:
      "AC replacement is removing an old air conditioner and fitting a new one in its place. We take out the old units and dispose of them responsibly, check whether the existing pipework, drain and wiring can be reused, fit the new unit and test the cooling.",
    intro: [
      "Air conditioners wear out. A unit that is old, keeps breaking down or costs more to repair than it is worth is a good candidate for replacement. Because the new unit goes where the old one was, much of the work is already in place: the wall mounting, the pipe route and the drain. The key job is checking those parts are still suitable, because old pipework and a worn drain can cause problems with a new unit.",
      "If your old unit can be repaired economically, we will say so, and our [[AC repair|/services/ac-maintenance-repair]] team will look at it first. Where replacement is the better route, we remove the old unit and dispose of it responsibly, inspect the pipes and drain, fit the new unit and test the cooling. For a room that never had AC, see [[new split AC installation|/services/ac-installation/new-split-ac-installation]].",
    ],
    signs: [
      "The AC is many years old and repairs are becoming frequent",
      "A repair would cost close to the price of a new unit",
      "The unit uses a lot of electricity for the cooling it gives",
      "Replacement parts for the model are hard to find",
      "The compressor or coil has failed",
    ],
    scope: [
      { title: "Repair or Replace Advice", text: "We look at the unit and tell you honestly whether repair is worthwhile or replacement makes more sense." },
      { title: "Removal of the Old Unit", text: "Indoor and outdoor units are disconnected and removed, with the refrigerant handled correctly." },
      { title: "Responsible Disposal", text: "Old units are taken away and disposed of responsibly, so you are not left with them." },
      { title: "Checking Pipes, Drain and Wiring", text: "Existing pipework, drain and power supply are inspected, and reused only where they are in good condition." },
      { title: "Fitting the New Unit", text: "The new indoor and outdoor units are mounted and connected, using new pipework where the old is not suitable." },
      { title: "Cooling Test", text: "The new unit is tested for cooling and drainage before we consider the job complete." },
    ],
    steps: [
      { title: "Tell Us About the Old Unit", description: "Send a photo of the unit label and say what is wrong. We tell you whether repair or replacement is the better route." },
      { title: "Inspect the Existing Set-Up", description: "We check the wall mounting, pipes, drain and power so the quote covers what really needs doing." },
      { title: "Remove and Fit", description: "The old unit is removed and the new one fitted, with pipes, drain and wiring connected or renewed." },
      { title: "Test and Take Away", description: "We test cooling, then take the old unit away and leave the area tidy." },
    ],
    factors: [
      "The size and type of unit being replaced",
      "Whether the existing pipework and drain can be reused",
      "Whether the new unit needs a different position or capacity",
      "The condition of the wall mounting and the power supply",
      "How easy the old outdoor unit is to remove, for example on a roof or high ledge",
    ],
    faqs: [
      {
        question: "Is it better to repair or replace my AC?",
        answer:
          "It depends on the age of the unit and what has failed. If repair is economical, we say so. If the unit is old, inefficient or keeps failing, replacement is usually the better choice.",
      },
      {
        question: "Do you take away the old AC unit?",
        answer:
          "Yes. We remove the old units and dispose of them responsibly as part of the job.",
      },
      {
        question: "Can the old pipes be reused?",
        answer:
          "Sometimes. We inspect them for damage and suitability. If they are not in good condition, we fit new pipework.",
      },
      {
        question: "Can I upgrade to a bigger unit when replacing?",
        answer:
          "Often, yes, but a bigger unit needs a suitable power supply and pipe size. We check this and advise before quoting.",
      },
      {
        question: "How long does an AC replacement take?",
        answer:
          "A single unit is usually a straightforward job, but the time depends on access, pipework and electrical work. We give you an idea when we confirm the price.",
      },
    ],
    image: sp[1],
    related: ["ac-maintenance-repair", "electrical", "commercial-maintenance"],
  },
  {
    parent: "ac-installation",
    slug: "outdoor-unit-mounting",
    cardTitle: "Outdoor Unit Mounting",
    title: "Outdoor AC Unit Mounting",
    seoTitle: "Outdoor AC Unit Mounting",
    metaDescription:
      "Outdoor AC unit mounting in Dubai: brackets or bases fitted, units lifted into place and levelled with room for airflow and service. Free quote.",
    tagline: "Condenser units mounted securely, level and with room to breathe",
    quickAnswer:
      "Outdoor AC unit mounting is fixing the outdoor unit of a split system on a wall bracket, roof stand or ground base, so it sits level and secure with enough space around it for airflow and servicing. A poor mounting causes noise, vibration and shorter equipment life.",
    intro: [
      "The outdoor unit is heavy and has a fan that vibrates when it runs. Mounted badly, it can rattle against a wall, shake loose from a weak bracket or sit in a spot where it recirculates its own hot air and cools poorly. Mounted well, it is level, solidly fixed, clear of obstructions and reachable for servicing.",
      "We choose a position that suits the pipe run and the building, fit a bracket or base rated for the unit, lift it into place and secure it, then connect the pipes and cables. In apartment buildings the position is often set by building rules, so we work within them. Mounting is part of [[AC installation|/services/ac-installation]] and is done together with [[pipework and electrical|/services/ac-installation/ac-pipework-and-electrical]]; for a unit that is already in place and dirty, see [[outdoor AC unit cleaning|/services/ac-cleaning/outdoor-ac-unit-cleaning]].",
    ],
    signs: [
      "The outdoor unit vibrates or rattles against a wall or bracket",
      "The bracket is rusted, bent or loose",
      "The unit sits in a corner where hot air cannot escape",
      "A unit is being moved because of a balcony or roof change",
      "A new outdoor unit needs a place to go",
    ],
    scope: [
      { title: "Choosing the Position", text: "We pick a place with clear airflow, a short pipe run and safe access for installation and later servicing." },
      { title: "Bracket and Base Fitting", text: "Wall brackets, roof stands or ground bases suited to the unit's weight are fixed securely to the structure." },
      { title: "Lifting and Securing the Unit", text: "The unit is lifted into place safely, bolted down and checked for level and stability." },
      { title: "Vibration Control", text: "Rubber mounts or pads are used where they help reduce vibration and noise transmitted to the wall." },
      { title: "Clearance Check", text: "We make sure there is space around the unit for air to enter and leave and for a technician to reach it." },
      { title: "Connecting the Pipes and Cables", text: "Pipes and cables are connected and protected, and the unit is run to check it is steady and quiet." },
    ],
    steps: [
      { title: "Show Us the Location", description: "Send photos of the wall, balcony, roof or ground area where the unit could go and any building restrictions." },
      { title: "Plan Position and Support", description: "We agree the spot, choose a bracket or base, and confirm the price before starting." },
      { title: "Fix, Lift and Level", description: "The support is fixed to the structure, the unit lifted into place, bolted down and levelled." },
      { title: "Connect and Check", description: "Pipes and cables are connected, and we run the unit to check it is quiet, steady and has airflow clearance." },
    ],
    factors: [
      "The weight and size of the outdoor unit",
      "The mounting surface: concrete wall, block, roof slab or ground",
      "The height and how safely the unit can be reached and lifted",
      "Whether a custom bracket or stand is needed",
      "Building rules about where outdoor units can go",
    ],
    faqs: [
      {
        question: "Where can an outdoor AC unit be mounted?",
        answer:
          "On a wall bracket, a roof stand or a ground base, depending on the building. The position should allow free airflow and servicing, and in apartment buildings it must follow building rules.",
      },
      {
        question: "Why does my outdoor unit vibrate and make noise?",
        answer:
          "It can be a loose bracket, an uneven base, a worn fan or a contact with the wall. We check the mounting and the unit to find which, and fix the support where that is the cause.",
      },
      {
        question: "Can you move an existing outdoor unit?",
        answer:
          "Often, yes. Moving it affects the pipe run and may need the gas to be recovered and recharged, so we confirm the work and price before starting.",
      },
      {
        question: "Is the bracket included?",
        answer:
          "We confirm the bracket or base in the quote, based on the unit and the surface it is fixed to.",
      },
      {
        question: "Do you work at height on balconies and roofs?",
        answer:
          "Where we can reach and lift units safely, yes. We confirm access and the method before we visit.",
      },
    ],
    image: sp[2],
    related: ["ac-maintenance-repair", "waterproofing", "apartment-maintenance"],
  },
  {
    parent: "ac-installation",
    slug: "ac-pipework-and-electrical",
    cardTitle: "Pipework & Electrical",
    title: "AC Pipework and Electrical Connection",
    seoTitle: "AC Pipework & Electrical Connection",
    metaDescription:
      "AC pipework and electrical connection in Dubai: refrigerant pipes run and insulated, drain routed with a fall, power and control cables connected safely.",
    tagline: "Insulated pipes, a clear drain and a safe power connection",
    quickAnswer:
      "AC pipework and electrical connection is the part of an installation that links the indoor and outdoor units: insulated copper refrigerant pipes, a drain that falls away from the unit, and power and control cables. Done properly, it makes the system efficient, leak-free and safe.",
    intro: [
      "Between the two units of a split AC run a pair of copper pipes carrying refrigerant, a drain for condensate and the cables that power and control the system. These lines decide how well the unit performs long after installation. Poorly bent pipes restrict flow, uninsulated pipes sweat and drip, a drain without a steady fall blocks, and a wrong cable size can overheat.",
      "We run pipes the shortest sensible way, bend them without kinking, insulate them fully and fix them neatly, route the drain with a continuous fall, and connect power and control cables with the supply isolated first. Where the electrical side needs more than the AC itself, such as a new circuit or a larger breaker, our [[electrical team|/services/electrical]] can do it. This page is one part of [[AC installation|/services/ac-installation]] and works together with [[outdoor unit mounting|/services/ac-installation/outdoor-unit-mounting]].",
    ],
    signs: [
      "Water drips from uninsulated or damaged pipe insulation",
      "Pipes are kinked, crushed or visibly untidy",
      "The drain pipe runs flat or uphill, and water backs up",
      "The AC trips the breaker or the supply is shared with other loads",
      "A new unit is being added and the existing pipework or circuit is not suitable",
    ],
    scope: [
      { title: "Refrigerant Pipe Run", text: "Copper pipes are run by the shortest sensible route, bent carefully and fixed so they are not strained or kinked." },
      { title: "Full Pipe Insulation", text: "Both pipes are insulated and protected so they do not sweat or drip and lose less cooling on the way." },
      { title: "Drain Routing", text: "The condensate drain is routed with a continuous fall away from the unit and ends where water can leave without causing a nuisance." },
      { title: "Power and Control Cabling", text: "Power and control cables are sized and connected correctly, with the supply isolated before any connection." },
      { title: "Protective Covers and Trunking", text: "Pipes and cables are covered or trunked where they are visible, for a tidy, protected finish." },
      { title: "Leak and Operation Test", text: "Joints and connections are checked and the system is run to confirm normal pressures and that nothing leaks or drips." },
    ],
    steps: [
      { title: "Survey the Route", description: "We check where the pipes, drain and cables can run between the two units and where they can pass through walls." },
      { title: "Plan the Drain and Power", description: "We confirm the drain's fall and exit and check the electrical supply, then confirm the price before starting." },
      { title: "Run, Insulate and Connect", description: "Pipes, drain and cables are run, insulated, fixed and connected, with power isolated first." },
      { title: "Check for Leaks and Flow", description: "Joints are checked, the system is run, and we confirm the drain flows and the supply is stable." },
    ],
    factors: [
      "The distance between the indoor and outdoor units",
      "The number of walls or floors the pipes have to pass through",
      "Whether pipes can be hidden or need trunking",
      "The condition and capacity of the existing power supply",
      "Whether the drain can fall naturally or needs a different route",
    ],
    faqs: [
      {
        question: "How long can the pipes between the units be?",
        answer:
          "Each unit has a maximum pipe length and height difference set by its maker. We check this for your unit and choose a position that keeps within it.",
      },
      {
        question: "Why is the AC pipe insulation dripping?",
        answer:
          "Damaged, thin or incomplete insulation allows moisture from the air to condense on the cold pipe. We re-insulate and seal the pipes so they no longer sweat.",
      },
      {
        question: "Does the AC need its own circuit?",
        answer:
          "Larger units often do. We check the load and the existing supply and, where needed, our [[electrical works|/services/electrical]] team adds or upgrades the circuit.",
      },
      {
        question: "Can pipes be hidden inside the wall?",
        answer:
          "In some cases, yes, but it means opening walls and is easier at construction or renovation stage. We discuss options and the extra work before quoting.",
      },
      {
        question: "Can you fix the pipework of an AC that someone else installed?",
        answer:
          "Yes. We can repair, re-insulate or re-route pipework and drains on an existing installation.",
      },
    ],
    image: sp[3],
    related: ["electrical", "ac-maintenance-repair", "renovation-fit-out"],
  },
];
