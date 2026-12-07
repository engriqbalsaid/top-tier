import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices.electrical;

export const electricalSubServices: SubServicePage[] = [
  {
    parent: "electrical",
    slug: "distribution-board-repair",
    cardTitle: "Distribution Board (DB) Repair",
    title: "Distribution Board (DB) Repair",
    seoTitle: "Distribution Board (DB) Repair",
    metaDescription:
      "Distribution board (DB) repair in Dubai: tripping breakers, faulty MCBs and RCDs, loose connections and overloaded circuits diagnosed and repaired.",
    tagline: "Tripping breakers and faulty distribution boards diagnosed and repaired",
    quickAnswer:
      "Distribution board (DB) repair diagnoses and fixes faults in the panel that feeds every circuit in your property: breakers that trip, switches that will not stay on, loose or overheated connections, and overloaded circuits. We trace the cause first, then repair or replace the faulty part.",
    intro: [
      "The distribution board, often called the DB or fuse box, takes power in and shares it between the lights, sockets, AC and other circuits, each protected by its own breaker. When a breaker keeps tripping, it is doing its job: something on that circuit is drawing too much current, leaking current to earth or has a fault. Resetting it again and again, or replacing it with a larger one, hides the problem and can be dangerous.",
      "We isolate the supply before working on the board, then trace the cause by testing the circuit, disconnecting loads one at a time and checking connections for looseness or heat damage. The repair might be a faulty breaker, an overloaded circuit that needs splitting, a loose connection or a damaged appliance on the circuit. Work that affects the incoming supply follows the building's and the authorities' rules. Related pages are [[panel wiring and circuit repair|/services/electrical/panel-wiring-and-circuit-repair]] and our main [[electrical works|/services/electrical]] service; we handle emergencies under [[emergency maintenance|/services/emergency-maintenance]].",
    ],
    signs: [
      "A breaker trips repeatedly or will not reset",
      "Part of the property loses power while the rest still works",
      "A burning smell, buzzing or warm spot comes from the board",
      "Lights flicker or dim when a large appliance such as the AC starts",
      "The board is old, crowded or has unlabelled circuits",
    ],
    scope: [
      { title: "Safe Isolation", text: "We isolate the supply before any work on the board, and confirm it is dead before touching the connections." },
      { title: "Fault Tracing", text: "We test each circuit and disconnect loads one at a time to find what is causing the breaker to trip." },
      { title: "Breaker and RCD Replacement", text: "Faulty circuit breakers and earth-leakage protection devices are replaced with ones suited to the circuit." },
      { title: "Connection Checks", text: "We tighten or replace loose, burnt or overheated connections, because heat damage commonly causes faults." },
      { title: "Overloaded Circuits", text: "Where a circuit is carrying too much, we advise on splitting it or adding a circuit so the load is shared properly." },
      { title: "Labelling and Tidy-Up", text: "We label the circuits so you know what each breaker controls, and leave the board tidy and tested." },
    ],
    steps: [
      { title: "Describe What Trips", description: "Tell us which breaker trips, when it happens, and what was running at the time. Photos of the board help." },
      { title: "Isolate and Inspect", description: "We isolate the supply and inspect the board for damage, loose connections and unsuitable parts." },
      { title: "Trace and Repair", description: "We find the faulty circuit or part, explain what is wrong and confirm the price before repairing it." },
      { title: "Test and Label", description: "We test, label and switch the circuits back on, and show you what each breaker does." },
    ],
    factors: [
      "Whether the fault is in the board, a circuit or an appliance",
      "The age and condition of the board and its parts",
      "Whether we need to add or split circuits",
      "Whether the work affects the incoming supply or the building's approvals",
      "How accessible the board and wiring are",
    ],
    faqs: [
      {
        question: "Why does my breaker keep tripping?",
        answer:
          "It means a circuit is overloaded, has a short or is leaking current to earth. Common causes are a faulty appliance, damaged wiring or too many items on one circuit. We trace the cause instead of just resetting the breaker.",
      },
      {
        question: "Can I replace a tripping breaker with a bigger one?",
        answer:
          "No. A breaker protects the wiring behind it. Fitting a larger one can let the wire overheat. We find the cause and, if needed, split or upgrade the circuit.",
      },
      {
        question: "What should I do if the DB smells of burning?",
        answer:
          "Switch off at the main if it is safe to do so and call us. Do not keep using the circuit. See [[emergency maintenance|/services/emergency-maintenance]] for urgent faults.",
      },
      {
        question: "Can you add a circuit for a new AC or oven?",
        answer:
          "Yes, if the board and supply can take it. We check the load first and advise on what the job needs.",
      },
      {
        question: "Do you label the circuits?",
        answer:
          "Yes. Clear labelling helps you and any future electrician know what each breaker controls.",
      },
    ],
    image: sp[0],
    related: ["emergency-maintenance", "ac-installation", "commercial-maintenance"],
  },
  {
    parent: "electrical",
    slug: "socket-and-switch-replacement",
    cardTitle: "Socket & Switch Replacement",
    title: "Socket and Switch Replacement",
    seoTitle: "Socket & Switch Replacement",
    metaDescription:
      "Socket and switch replacement in Dubai: faulty, loose, burnt or outdated sockets and light switches replaced and tested. Free quote.",
    tagline: "Faulty, loose or outdated sockets and switches replaced safely",
    quickAnswer:
      "Socket and switch replacement is removing a worn, loose, cracked or burnt socket or light switch and fitting a new one, with the wiring checked and the circuit tested. It also covers adding USB sockets, dimmers or extra points where the existing wiring allows.",
    intro: [
      "Sockets and switches are the parts of the electrical system you touch every day, and they wear. Contacts loosen, plugs fall out, switches stick or feel hot, and plastic cracks or discolours. A socket that sparks, buzzes or has brown marks around it is a safety issue. Stop using it until someone checks it, because the cause is often a loose connection or an overloaded point.",
      "We isolate the circuit, remove the old fitting, check the wiring and the back box for damage or heat marks, fit the new socket or switch and test it. If we find damaged wiring or an overloaded circuit, we tell you and recommend the right repair. For wider faults on a circuit, see [[panel wiring and circuit repair|/services/electrical/panel-wiring-and-circuit-repair]]; the full range of work is on our [[electrical works|/services/electrical]] page. We also replace sockets and switches as part of [[home rewiring|/services/electrical/home-rewiring]] and renovations.",
    ],
    signs: [
      "A socket is loose, cracked, discoloured or has burn marks",
      "Plugs fall out or fit loosely",
      "A switch is stiff, crackles, feels warm or does not work reliably",
      "A socket works only at certain angles or stops working with a heavy appliance",
      "You want USB sockets, a dimmer or a different style of switch",
    ],
    scope: [
      { title: "Safe Isolation", text: "We switch off the circuit and confirm it is dead before removing any socket or switch." },
      { title: "Wiring and Back Box Check", text: "We check the wiring and the back box for loose connections, heat marks and damage, which are common causes of faults." },
      { title: "Replacing Sockets", text: "Single and double sockets, including outdoor and heavy-duty types, are replaced with ones suited to the load." },
      { title: "Replacing Switches and Dimmers", text: "We replace and check the light switches, multi-gang plates and dimmers for correct operation." },
      { title: "USB Sockets and Extra Points", text: "We add USB sockets and extra points where the circuit and wiring can take them." },
      { title: "Testing and Tidy Finish", text: "We test each fitting, fix the plate neatly and leave the area clean." },
    ],
    steps: [
      { title: "List the Fittings", description: "Tell us how many sockets and switches are affected, and what is wrong with each. A photo of the plates helps." },
      { title: "Check the Circuit", description: "We isolate the circuit and check the wiring behind each fitting before replacing it." },
      { title: "Replace and Connect", description: "We fit and connect new sockets and switches, and repair any damaged wiring." },
      { title: "Test and Switch On", description: "We test each point and switch the circuit back on, and flag anything that needs further work." },
    ],
    factors: [
      "The number of sockets and switches",
      "Whether the wiring behind them is damaged or needs repair",
      "The type of fitting chosen, such as USB, dimmer or outdoor-rated",
      "Whether the circuit is overloaded",
      "Whether walls have to be opened to reach damaged wiring",
    ],
    faqs: [
      {
        question: "Is a burnt or discoloured socket dangerous?",
        answer:
          "It can be. Heat marks usually mean a loose connection or overloaded point. Stop using it and have it checked and replaced.",
      },
      {
        question: "Why does my socket spark when I plug something in?",
        answer:
          "A small spark can be normal with some appliances, but frequent or large sparks, buzzing or heat suggest a loose or worn contact. We check and replace the socket.",
      },
      {
        question: "Can you add USB sockets or a dimmer?",
        answer:
          "Yes, where the circuit and wiring allow. We check before fitting and explain any limits.",
      },
      {
        question: "Can you replace sockets I have bought myself?",
        answer:
          "Yes, provided they suit the circuit and back box. We check and confirm the price before fitting.",
      },
      {
        question: "Do you replace outdoor and balcony sockets?",
        answer:
          "Yes. We use fittings suited to outdoor conditions and check that the circuit is protected. See [[distribution board repair|/services/electrical/distribution-board-repair]] for protection and tripping.",
      },
    ],
    image: sp[1],
    related: ["emergency-maintenance", "renovation-fit-out", "apartment-maintenance"],
  },
  {
    parent: "electrical",
    slug: "panel-wiring-and-circuit-repair",
    cardTitle: "Panel Wiring & Circuit Repair",
    title: "Panel Wiring and Circuit Repair",
    seoTitle: "Panel Wiring & Circuit Repair",
    metaDescription:
      "Panel wiring and circuit repair in Dubai: faulty circuits, damaged cables and untidy distribution board wiring traced, repaired and tested.",
    tagline: "Damaged circuits traced and board wiring made safe and tidy",
    quickAnswer:
      "Panel wiring and circuit repair traces and fixes faults in the wiring inside the distribution board and in the circuits it feeds: damaged cables, loose terminations, poor joints, mixed-up circuits and untidy or unsafe wiring. We find the fault, repair or replace the damaged wiring and test the circuit.",
    intro: [
      "Wiring faults are not always obvious. A circuit can lose power because of a loose termination in the panel, a damaged cable in the wall or ceiling, a poor joint or a connection that has overheated over time. Added circuits, extensions and quick fixes can also leave a panel with mixed or unlabelled wiring that makes any future fault harder to find.",
      "We isolate the supply, then trace the fault by testing the circuit and inspecting the terminations, joints and cable runs for heat marks, damage or incorrect connections. The repair might be re-terminating a connection, replacing a damaged length of cable, remaking a joint in a proper enclosure, or tidying and labelling the wiring in the panel. This page covers wiring faults; [[distribution board repair|/services/electrical/distribution-board-repair]] covers breaker tripping, and [[home rewiring|/services/electrical/home-rewiring]] covers full replacement. The overall service is on our [[electrical works|/services/electrical]] page.",
    ],
    signs: [
      "A circuit has no power but the breaker is on",
      "Lights or sockets work only some of the time",
      "Wiring in the panel is untidy, crowded or unlabelled",
      "There are signs of heat or burning at cables or terminals",
      "Drilling, rodents or earlier works have damaged the wires",
    ],
    scope: [
      { title: "Circuit Testing", text: "We test each affected circuit with the supply isolated to find where the continuity or insulation fails." },
      { title: "Terminal Inspection and Re-Termination", text: "We cut back and re-terminate loose, burnt or poorly made connections in the panel." },
      { title: "Damaged Cable Repair", text: "We repair or replace damaged cables and make joints in proper enclosures, never buried." },
      { title: "Tidying Panel Wiring", text: "We organise untidy or crowded wiring so each circuit is easy to follow and service." },
      { title: "Circuit Labelling", text: "We identify and label the circuits so the board is clear to anyone who works on it later." },
      { title: "Final Testing", text: "We test the repaired circuits and check them under load before restoring the power." },
    ],
    steps: [
      { title: "Tell Us What Has Failed", description: "Describe which lights, sockets or circuits are affected, and any signs of heat or damage." },
      { title: "Isolate and Trace", description: "We isolate the supply and test the circuit and terminations to find the fault." },
      { title: "Repair and Re-Make", description: "We repair or replace the damaged cable or connection and tidy the wiring we touch." },
      { title: "Test and Restore Power", description: "We test, label and switch the circuit back on, and explain what we found." },
    ],
    factors: [
      "Where the fault is: in the panel, in a joint or inside a wall or ceiling",
      "How much cable needs repairing or replacing",
      "Whether walls or ceilings have to be opened to reach the cable",
      "The condition and layout of the existing panel wiring",
      "Whether the repair is part of a wider upgrade",
    ],
    faqs: [
      {
        question: "Why has one circuit lost power when the breaker is on?",
        answer:
          "A loose termination, a damaged cable or a failed joint can break the circuit. We test it with the supply isolated and trace the fault.",
      },
      {
        question: "Is untidy wiring in my panel a problem?",
        answer:
          "Crowded or mixed wiring makes faults harder to find and can lead to loose or overheated connections. We tidy and label the wiring we work on.",
      },
      {
        question: "Can damaged wiring inside a wall be repaired?",
        answer:
          "Yes. We locate the damage, open the smallest area needed, repair or replace the cable and make good for finishing.",
      },
      {
        question: "Should I rewire the property or just repair the fault?",
        answer:
          "It depends on the age and condition of the wiring. We tell you honestly whether a repair is enough or whether [[home rewiring|/services/electrical/home-rewiring]] is worth considering.",
      },
      {
        question: "Do you test the circuit after repair?",
        answer:
          "Yes. We test it before restoring power and confirm it holds on load.",
      },
    ],
    image: sp[2],
    related: ["emergency-maintenance", "commercial-maintenance", "renovation-fit-out"],
  },
  {
    parent: "electrical",
    slug: "home-rewiring",
    cardTitle: "Home Rewiring",
    title: "Home Rewiring",
    seoTitle: "Home Rewiring Service",
    metaDescription:
      "Home rewiring service in Dubai for villas and apartments: unsafe wiring replaced, circuits planned, tested and made good. WhatsApp photos for a free quote.",
    tagline: "Old or overloaded wiring replaced with a planned, tested installation",
    quickAnswer:
      "Home rewiring replaces the cables, circuits and fittings in all or part of a home with a new, planned installation. People rewire when the wiring is old, damaged or overloaded, or as part of a renovation. We finish by testing the circuits and making good the walls.",
    intro: [
      "Wiring does not last forever, and the way we use it has changed. Where a home once had a few lights and sockets, it now has several ACs, kitchen appliances, chargers and electronics, all drawing power through circuits designed for much less. Old, brittle or damaged cable, overloaded circuits, too few sockets and a crowded board are common reasons to rewire, and a renovation is often the cheapest time to do it.",
      "We start by planning the circuits: how many, where the points go and what each circuit needs to carry, so the new installation matches how you use the home. We run cables in conduit or trunking, remove old wiring or make it safe, and fit a suitable distribution board if needed. We test every circuit before restoring the power, and make good where we opened walls and ceilings. Rewiring ties in with [[distribution board repair|/services/electrical/distribution-board-repair]], [[renovation and fit-out|/services/renovation-fit-out]] and, afterwards, [[painting|/services/painting]]. The overall service is on our [[electrical works|/services/electrical]] page.",
    ],
    signs: [
      "Frequent tripping, flickering lights or warm sockets and switches",
      "Wiring is old, brittle or damaged, or its condition is unknown",
      "Too few sockets, with extension leads used everywhere",
      "You are planning a renovation and the walls will be opened anyway",
      "Someone extended or changed part of the property with temporary wiring",
    ],
    scope: [
      { title: "Planning the Circuits", text: "We plan how many circuits you need, where the points go and what each must carry, before we run any cable." },
      { title: "Removing or Isolating Old Wiring", text: "We remove old cables or make them safe, so no dead or unsafe wiring stays in the walls." },
      { title: "Running New Cables", text: "New cables are run in conduit or trunking, with joints in proper enclosures and not buried in plaster." },
      { title: "Fittings and Points", text: "New sockets, switches and light points are fitted in the agreed positions." },
      { title: "Board and Protection", text: "We fit or upgrade a distribution board with suitable protection where the installation needs it." },
      { title: "Testing and Making Good", text: "We test every circuit before restoring the power, and make good the walls and ceilings ready for finishing." },
    ],
    steps: [
      { title: "Survey and Plan", description: "We look at the existing wiring and talk through how you use the home, then plan circuits and points." },
      { title: "Agree Scope and Price", description: "We confirm what we will rewire, how we will phase it and the price before starting." },
      { title: "Strip Out and Run New Wiring", description: "We remove or isolate the old wiring and install new cables, points and the board." },
      { title: "Test, Make Good and Hand Over", description: "We test and label the circuits, make good the walls and explain the new layout." },
    ],
    factors: [
      "The size of the property and the number of circuits and points",
      "Whether you are opening walls and ceilings for a renovation anyway",
      "Whether the existing board and supply can take the new load",
      "The amount of finishing needed afterwards, such as plastering and painting",
      "Whether we phase the work so you can keep using part of the home",
    ],
    faqs: [
      {
        question: "How do I know if my home needs rewiring?",
        answer:
          "Frequent tripping, warm or discoloured sockets, flickering lights, brittle or damaged cable, or an old installation of unknown condition are signs. We inspect and tell you whether a repair or a rewire makes sense.",
      },
      {
        question: "Can I live in the property during rewiring?",
        answer:
          "Often partly, if we phase the work by area. We discuss this when we plan the job.",
      },
      {
        question: "Does rewiring mean opening all the walls?",
        answer:
          "It can involve opening walls and ceilings to run cables. We plan routes to keep this to a minimum, and it is easier during a renovation, when you are replacing the finishes anyway.",
      },
      {
        question: "Will you repair the walls afterwards?",
        answer:
          "We make good after the electrical work, and our [[painting team|/services/painting]] can handle the plastering and painting.",
      },
      {
        question: "Do I need to rewire the whole home or can it be done in parts?",
        answer:
          "It can be done in parts, such as one floor or a kitchen, if the existing installation and board suit that. We advise on the safest approach.",
      },
    ],
    image: sp[3],
    related: ["renovation-fit-out", "painting", "villa-maintenance"],
  },
];
