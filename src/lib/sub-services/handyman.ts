import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

// The handyman cards reuse the carpentry, plumbing and electrical card photos.
const carpentry = images.subServices.carpentry;
const plumbing = images.subServices.plumbing;
const electrical = images.subServices.electrical;

export const handymanSubServices: SubServicePage[] = [
  {
    parent: "handyman",
    slug: "door-fittings-repair",
    cardTitle: "Door & Fittings Repair",
    title: "Door and Fittings Repair",
    seoTitle: "Door & Fittings Repair",
    metaDescription:
      "Handyman door and fittings repair in Dubai: hinges, locks, handles and doors that stick or will not close fixed, with small jobs grouped into one visit. Free quote.",
    tagline: "Hinges, locks, handles and doors that stick or won't close",
    quickAnswer:
      "Door and fittings repair covers the small faults that make everyday doors awkward: loose handles, sagging hinges, doors that stick or will not latch, and worn locks. A handyman fixes them in one visit, and larger jobs go to the right specialist on the same team.",
    intro: [
      "Door problems are usually small but irritating. A handle that spins, a hinge that has worked loose, a latch that will not catch or a door that rubs the frame can all be sorted quickly if you know what to look for, and rarely justify a separate call-out each.",
      "We ask for a photo first so we arrive with the right tools and parts, group the small jobs into one visit, and fix them. If a door is badly warped or a frame is damaged, our [[carpentry|/services/carpentry]] team can take it on, and for lock replacement see [[lock repair|/services/locksmith/lock-repair]]. See our [[door repair and adjustment|/services/carpentry/door-repair-adjustment]] page for the carpentry side. The full service is on our [[handyman|/services/handyman]] page.",
    ],
    signs: [
      "A handle that is loose, drops or spins",
      "A hinge that squeaks, sags or has loose screws",
      "A door that sticks, rubs or will not stay closed",
      "A latch that does not catch or rattles",
      "A lock that is stiff or hard to turn",
    ],
    scope: [
      { title: "Handle and Knob Repair", text: "Loose handles and knobs are tightened, and broken ones are replaced to suit the door." },
      { title: "Hinge Repair", text: "Loose hinges are re-secured and worn or bent hinges are replaced." },
      { title: "Door Adjustment", text: "Doors that stick or rub are adjusted so they open and close freely." },
      { title: "Latch and Strike Plate", text: "Latches and strike plates are adjusted or replaced so the door catches properly." },
      { title: "Lock Fixes", text: "Stiff or loose locks are cleaned, tightened and adjusted, and we advise if replacement is better." },
      { title: "Several Jobs Together", text: "Small jobs on several doors are done in one visit, and anything bigger is handled by the right trade." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the doors and fittings and describe the problems on WhatsApp." },
      { title: "Confirm Scope and Price", description: "We tell you what is involved and the price, and agree a visit time." },
      { title: "Fix the Problems", description: "We repair and adjust the fittings, protecting floors and clearing up as we go." },
      { title: "Test", description: "We open, close and lock each door to check it works properly." },
    ],
    factors: [
      "The number of doors and fittings",
      "Whether parts need replacing and how easily they can be found",
      "The door material and condition",
      "Whether the door or frame needs carpentry rather than a small fix",
      "Whether other small jobs can be done in the same visit",
    ],
    faqs: [
      {
        question: "Can a handyman fix a door that sticks or won't close?",
        answer:
          "For many problems, yes: loose hinges, a misaligned latch or a slightly swollen edge. A badly warped door or damaged frame may need a carpenter, and the same team can take that on.",
      },
      {
        question: "Can you replace a broken door handle?",
        answer:
          "Yes. Send a photo of the handle and door so we bring a suitable replacement, or tell us if you have bought one.",
      },
      {
        question: "Can you do several small door jobs in one visit?",
        answer:
          "Yes. Grouping small jobs into one visit is how we keep call-out costs down. Send photos of everything that needs doing.",
      },
      {
        question: "Do you also fix cupboard doors and hinges?",
        answer:
          "Yes, we fix hinges and handles on cupboards and wardrobes as well as room doors.",
      },
      {
        question: "How much does door repair cost?",
        answer:
          "It depends on the jobs and any parts needed. We confirm the price before any work starts.",
      },
    ],
    image: carpentry[0],
    related: ["carpentry", "locksmith", "furniture-assembly"],
  },
  {
    parent: "handyman",
    slug: "small-plumbing-fixes",
    cardTitle: "Small Plumbing Fixes",
    title: "Small Plumbing Fixes",
    seoTitle: "Small Plumbing Fixes",
    metaDescription:
      "Small plumbing fixes in Dubai: dripping taps, loose mixers and toilet fittings repaired by a handyman, with bigger jobs passed to a plumber. Free quote.",
    tagline: "Dripping taps, loose mixers and toilet fittings repaired",
    quickAnswer:
      "Small plumbing fixes cover everyday faults such as a dripping tap, a loose or leaking mixer, a toilet that runs or a worn fitting. A handyman repairs them quickly, and anything bigger, such as hidden leaks or blocked drains, goes to our plumbers.",
    intro: [
      "A dripping tap wastes water and stains the basin, a loose mixer wobbles and can leak into the cabinet below, and a toilet that keeps running makes noise and wastes water. These are usually cheap to fix, but they get worse if ignored, and a small leak under a basin can damage the cabinet.",
      "We ask for a photo first so we arrive with likely parts, fix the fault and test it for leaks. If we find the problem is bigger, such as a pipe leaking in the wall or a blocked drain, we pass it to our plumbers rather than patching it. See [[plumbing|/services/plumbing]] and [[leak detection|/services/leak-detection]] for that. The full service is on our [[handyman|/services/handyman]] page.",
    ],
    signs: [
      "A tap that drips or will not turn off fully",
      "A mixer that is loose, wobbles or leaks around the base",
      "A toilet that keeps running, rocks or leaks at the base",
      "Water under the basin or around a fitting",
      "A shower head, hose or flexible pipe that has worn out",
    ],
    scope: [
      { title: "Tap Repairs", text: "Dripping and stiff taps are repaired, usually by replacing the worn washer, cartridge or seal." },
      { title: "Mixer Tightening and Replacement", text: "Loose mixers are secured, and worn or leaking ones are replaced." },
      { title: "Toilet Fittings", text: "Toilet seats, flush fittings and the connection to the supply are repaired or replaced." },
      { title: "Flexible Pipes and Valves", text: "Worn flexible hoses and isolating valves are replaced so basins and toilets can be shut off." },
      { title: "Showers and Accessories", text: "Shower heads, hoses and holders are replaced or tightened." },
      { title: "Leak Check", text: "Every fix is tested for leaks, and if the cause is bigger we pass it to a plumber." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos or a short video of the fault on WhatsApp, and tell us what you have noticed." },
      { title: "Confirm Scope and Price", description: "We tell you what is involved, the likely parts and the price." },
      { title: "Fix the Fault", description: "We repair or replace the faulty fitting, with the water isolated and your floor protected." },
      { title: "Test for Leaks", description: "We test the repair and check for leaks before we leave." },
    ],
    factors: [
      "The type and brand of tap, mixer or fitting",
      "Whether parts are readily available or a full replacement is better",
      "Whether the supply can be isolated locally",
      "Whether there is wider pipe damage or a hidden leak",
      "The number of small fixes in the same visit",
    ],
    faqs: [
      {
        question: "Can a handyman fix a dripping tap?",
        answer:
          "Yes. A dripping tap is usually a worn washer or cartridge, and a handyman can replace it. We confirm the likely parts from a photo.",
      },
      {
        question: "Can your handyman fix plumbing and electrical problems?",
        answer:
          "Small, common plumbing faults such as taps, mixers and toilet fittings, yes. Bigger jobs, such as hidden leaks, blocked drains or electrical faults, go to our plumbing and electrical teams.",
      },
      {
        question: "My toilet keeps running. Can you fix it?",
        answer:
          "Usually yes. It is commonly a worn flush valve or fill valve, which can be replaced.",
      },
      {
        question: "Can you replace a mixer tap?",
        answer:
          "Yes. We can fit a replacement, whether you have bought one or want advice on a suitable type.",
      },
      {
        question: "How much do small plumbing fixes cost?",
        answer:
          "It depends on the fault and the parts. We confirm the price before any work starts.",
      },
    ],
    image: plumbing[0],
    related: ["plumbing", "leak-detection", "drain-cleaning"],
  },
  {
    parent: "handyman",
    slug: "sockets-lights",
    cardTitle: "Sockets & Lights",
    title: "Sockets and Lights",
    seoTitle: "Sockets & Lights",
    metaDescription:
      "Socket, switch and light fitting replacement in Dubai: worn sockets, switches and lights replaced by a handyman, with wiring faults passed to an electrician. Free quote.",
    tagline: "Worn sockets, switches and light fittings replaced safely",
    quickAnswer:
      "Sockets and lights work replaces worn, cracked or loose sockets, switches and light fittings with new ones, with the circuit isolated first. Faults in the wiring itself, such as repeated tripping or burn marks, are passed to a qualified electrician.",
    intro: [
      "Sockets and switches wear out. Contacts loosen so plugs fall out, faceplates crack, switches stick and light fittings flicker or fail. Replacing the visible part is a quick job, but it has to be done with the circuit isolated and the connections made correctly.",
      "We replace sockets, switches and light fittings and test them after fitting. If we find signs of a deeper fault, such as scorch marks, a breaker that keeps tripping or damaged cables, we stop and refer it to our electricians instead of covering it up. See our [[electrical services|/services/electrical]] and [[socket and switch replacement|/services/electrical/socket-and-switch-replacement]] page for the electrical side. The full service is on our [[handyman|/services/handyman]] page.",
    ],
    signs: [
      "A socket that is loose, cracked or no longer grips plugs",
      "A switch that sticks, crackles or does not always work",
      "A light fitting that flickers, hums or has failed",
      "Scorch marks, a burning smell or a warm faceplate (stop using and call us)",
      "New light fittings or spotlights to be swapped in",
    ],
    scope: [
      { title: "Socket Replacement", text: "Worn, cracked or loose sockets are replaced with new ones, with the circuit isolated and the connections checked." },
      { title: "Switch Replacement", text: "Faulty switches and dimmers are replaced and tested." },
      { title: "Light Fitting Replacement", text: "Light fittings, spotlights and ceiling lights are swapped for new ones, including ones you have bought." },
      { title: "Faceplates and Covers", text: "Cracked faceplates and cover plates are replaced to match." },
      { title: "Testing", text: "Each socket, switch and light is tested after fitting." },
      { title: "Referral for Wiring Faults", text: "If we see signs of a wiring or circuit fault, we tell you and refer it to an electrician." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the sockets, switches or lights and describe what is wrong on WhatsApp." },
      { title: "Confirm Scope and Price", description: "We tell you what is involved and the price, and agree a visit time." },
      { title: "Replace Safely", description: "The circuit is isolated, the old fitting removed and the new one connected and secured." },
      { title: "Test", description: "We test every fitting, restore the supply and clean up." },
    ],
    factors: [
      "The number and type of sockets, switches and lights",
      "Whether the fittings are standard or special, such as dimmers or smart switches",
      "The ceiling height and access for light fittings",
      "Whether there are wiring faults behind the fitting",
      "Whether the fittings are supplied by you or by us",
    ],
    faqs: [
      {
        question: "Can your handyman fix plumbing and electrical problems?",
        answer:
          "Small, common jobs such as replacing sockets, switches and light fittings, yes. Faults in the wiring or circuit are passed to our electricians.",
      },
      {
        question: "Can you replace a light fitting I bought myself?",
        answer:
          "Yes. We can fit light fittings that you have bought, or advise on a suitable type.",
      },
      {
        question: "Why does my light flicker?",
        answer:
          "It can be a failing bulb, a loose connection or a faulty fitting. If it is the wiring, we pass it to an electrician rather than guess.",
      },
      {
        question: "What should I do if a socket is burnt or hot?",
        answer:
          "Stop using it and switch off that circuit if you can safely do so, then contact us. Burn marks or heat can point to a wiring fault that needs an electrician.",
      },
      {
        question: "How much does socket and light replacement cost?",
        answer:
          "It depends on the number and type of fittings. We confirm the price before any work starts.",
      },
    ],
    image: electrical[0],
    related: ["electrical", "furniture-assembly", "plumbing"],
  },
];
