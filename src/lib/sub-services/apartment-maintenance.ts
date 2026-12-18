import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["apartment-maintenance"];

export const apartmentMaintenanceSubServices: SubServicePage[] = [
  {
    parent: "apartment-maintenance",
    slug: "apartment-ac-servicing",
    cardTitle: "Apartment AC Servicing",
    title: "Apartment AC Servicing",
    seoTitle: "Apartment AC Servicing",
    metaDescription:
      "Apartment AC servicing in Dubai: regular servicing suited to apartment living, with building access coordinated and results reported. Free quote.",
    tagline: "Regular AC servicing suited to apartment living",
    quickAnswer:
      "Apartment AC servicing cleans and checks the units in an apartment so they cool well and drain properly, with visits arranged around tenants and building access rules. We coordinate with building management where needed and report what we found.",
    intro: [
      "AC runs for much of the year in Dubai, and apartments add their own complications: units often sit in small spaces, drain lines run through shared structures, and building management may need notice before a technician can enter or use the lift. Missed servicing shows up as weak cooling, smells and leaks.",
      "We service the units, check drainage and airflow, coordinate access with building management and respect tenants' time and privacy. Owners abroad get photo updates. For the technical side see [[AC cleaning|/services/ac-cleaning]] and [[AC maintenance and repair|/services/ac-maintenance-repair]]. The full service is on our [[apartment maintenance|/services/apartment-maintenance]] page.",
    ],
    signs: [
      "Weak cooling or uneven temperatures between rooms",
      "Water dripping from an indoor unit or the ceiling",
      "A musty smell when the AC starts",
      "Ice forming on the unit or noisy operation",
      "An apartment about to be let, or one that has been empty",
    ],
    scope: [
      { title: "Unit Cleaning", text: "We clean the filters and indoor units so air flows freely and cooling improves." },
      { title: "Drainage Check", text: "We check and clear the drain lines and pans to reduce leaks and smells." },
      { title: "Operation Check", text: "We test the cooling, thermostat and fan and note any faults." },
      { title: "Access Coordination", text: "We coordinate with building management where you need access, parking or a lift booking." },
      { title: "Tenant-Friendly Scheduling", text: "Visits are scheduled to respect tenants' time and privacy." },
      { title: "Photo Updates", text: "Owners abroad get photos before and after the work." },
    ],
    steps: [
      { title: "Tell Us About the Apartment", description: "Tell us the number of units, building and any problems on WhatsApp." },
      { title: "Arrange Access", description: "We agree a time with you or your tenant and coordinate with building management where needed." },
      { title: "Service the Units", description: "We clean, check and test the AC units." },
      { title: "Report", description: "We report what we found, with photos where useful, and quote for any repairs." },
    ],
    factors: [
      "The number and type of AC units",
      "How long since the last servicing",
      "Building access rules and any permits needed",
      "Whether the unit needs repairs beyond servicing",
      "Whether servicing is one-off or regular",
    ],
    faqs: [
      {
        question: "Can you coordinate access with my building's management?",
        answer:
          "Yes. We coordinate directly with building management where we need access, so owners and tenants do not have to chase it.",
      },
      {
        question: "Can you service the AC while the tenant is living there?",
        answer:
          "Yes. We schedule visits to respect tenants' time and privacy, and can liaise with the tenant directly.",
      },
      {
        question: "I live outside the UAE. Can you arrange it for me?",
        answer:
          "Yes. We coordinate access, carry out the work and send photo updates, so you can approve work with confidence.",
      },
      {
        question: "How often should an apartment AC be serviced?",
        answer:
          "Regular servicing before and during the hot months helps. We suggest a schedule after seeing the units and how you use them.",
      },
      {
        question: "How much does apartment AC servicing cost?",
        answer:
          "It depends on the number and type of units. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["ac-cleaning", "ac-maintenance-repair", "holiday-home-maintenance"],
  },
  {
    parent: "apartment-maintenance",
    slug: "apartment-plumbing-electrical",
    cardTitle: "Apartment Plumbing & Electrical",
    title: "Apartment Plumbing and Electrical",
    seoTitle: "Apartment Plumbing & Electrical",
    metaDescription:
      "Apartment plumbing and electrical repairs in Dubai: leaks, taps, sockets and breakers fixed, with building access coordinated. Free quote.",
    tagline: "Plumbing and electrical repairs for apartment units",
    quickAnswer:
      "Apartment plumbing and electrical repairs fix everyday faults inside a unit, such as leaking taps and mixers, blocked drains, failing sockets and tripping breakers. We coordinate access with building management, send photo updates to owners abroad and handle small repairs without a separate call-out.",
    intro: [
      "Apartment faults can affect neighbours as well as the unit itself: a leak can reach the flat below, and an electrical fault in a shared building raises safety concerns. Fixing them promptly, and in a way that respects building rules, matters.",
      "We repair plumbing and electrical faults inside the unit, coordinate access with building management, and flag anything that may be a shared-system or building responsibility, so you can report it properly. For larger work, see [[plumbing|/services/plumbing]], [[leak detection|/services/leak-detection]] and [[electrical services|/services/electrical]]. The full service is on our [[apartment maintenance|/services/apartment-maintenance]] page.",
    ],
    signs: [
      "A dripping tap, leaking mixer or running toilet",
      "Water stains on a ceiling or wall",
      "Sockets, switches or lights that no longer work",
      "A breaker that trips repeatedly",
      "A blocked sink, shower or floor drain",
    ],
    scope: [
      { title: "Taps, Mixers and Toilets", text: "We repair or replace the dripping taps, loose mixers and faulty toilet fittings." },
      { title: "Leak Checks", text: "We look for the source of leaks and tell you if the cause is inside the unit or in a shared part of the building." },
      { title: "Drain Clearing", text: "We clear the blocked sinks, showers and floor drains." },
      { title: "Sockets, Switches and Lights", text: "We replace and test the faulty sockets, switches and lights." },
      { title: "Breaker Faults", text: "We trace tripping breakers and repair or report the faults we find." },
      { title: "Access and Updates", text: "We coordinate access with building management and send photo updates to owners." },
    ],
    steps: [
      { title: "Describe the Fault", description: "Send photos or a short video of the problem on WhatsApp, and tell us the building and unit." },
      { title: "Arrange Access", description: "We coordinate access with you, your tenant and building management and confirm the price." },
      { title: "Repair", description: "With your agreement, we repair the fault and test it." },
      { title: "Report", description: "We tell you what the cause was, with photos, and whether anything else needs attention." },
    ],
    factors: [
      "The nature of the fault and whether it is inside the unit",
      "Whether we need to order parts",
      "Building access rules and permits",
      "Whether several small repairs can be done in one visit",
      "Whether a leak involves neighbouring units",
    ],
    faqs: [
      {
        question: "Do you handle small repairs, not just large jobs?",
        answer:
          "Yes. We handle small repairs without a separate call-out, and we can do several in one visit.",
      },
      {
        question: "Who pays for apartment repairs in Dubai, the tenant or the landlord?",
        answer:
          "It depends on the tenancy contract and the cause. Check your contract, and we can describe the fault and cause clearly to help you decide.",
      },
      {
        question: "Can you liaise directly with my tenant?",
        answer:
          "Yes. We can arrange visits with your tenant and keep you updated, with photos before and after.",
      },
      {
        question: "What if a leak comes from the apartment above?",
        answer:
          "We tell you what we find. If the source appears to be outside your unit, you may need to report it to building management, and we can document it.",
      },
      {
        question: "How much do apartment plumbing and electrical repairs cost?",
        answer:
          "It depends on the fault, for example a dripping mixer, a running cistern or a socket that has stopped working, and on the parts needed. The price is confirmed before any work starts.",
      },
    ],
    image: sp[1],
    related: ["plumbing", "leak-detection", "electrical"],
  },
  {
    parent: "apartment-maintenance",
    slug: "remote-owner-coordination",
    cardTitle: "Remote Owner Coordination",
    title: "Remote Owner Coordination",
    seoTitle: "Remote Owner Coordination",
    metaDescription:
      "Remote owner coordination in Dubai: inspections, repairs and photo updates for apartment owners managing property from abroad. Free quote.",
    tagline: "Inspections and updates for owners managing property from abroad",
    quickAnswer:
      "Remote owner coordination looks after an apartment for owners who are not in the UAE. We inspect, coordinate access with tenants and building management, quote before work, carry it out and send photos before and after, so you can approve each step with confidence.",
    intro: [
      "Owning an apartment in Dubai while living elsewhere means relying on others for everything: access, repairs, tenants and building management. Small problems can sit unnoticed, and approving work without seeing it is uncomfortable.",
      "We act as your point of contact on the ground: we inspect the unit, send photos, quote before any work, coordinate access with tenants and building management and report afterwards. You decide what gets done. For rented units, see [[tenant handover checks|/services/move-in-move-out-maintenance]]. The full service is on our [[apartment maintenance|/services/apartment-maintenance]] page.",
    ],
    signs: [
      "You own an apartment in Dubai but live abroad",
      "You have not seen the unit for months",
      "A tenant has reported a problem and you want it checked",
      "The unit is empty between tenants",
      "You want regular checks without arranging each one",
    ],
    scope: [
      { title: "Inspection with Photos", text: "We inspect the unit and send photos of its condition, including any problems." },
      { title: "Quote Before Work", text: "We describe what the job needs and quote, so you can approve it before we do anything." },
      { title: "Access Coordination", text: "We coordinate with tenants and building management for access." },
      { title: "Repairs", text: "We carry out the approved repairs, with photos before and after." },
      { title: "Regular Checks", text: "We can visit on a schedule to check the unit and flag issues early." },
      { title: "Clear Reporting", text: "You receive a plain-language summary of what we found and did." },
    ],
    steps: [
      { title: "Tell Us About the Unit", description: "Send the building, unit details and what you would like checked on WhatsApp." },
      { title: "Inspect and Report", description: "We visit, inspect and send photos and a summary." },
      { title: "Approve the Work", description: "We quote for anything needed, and you approve before we start." },
      { title: "Carry Out and Confirm", description: "We carry out the work and confirm with photos." },
    ],
    factors: [
      "How often inspections are needed",
      "Whether someone lives in the unit or it is empty",
      "The amount of repair work found",
      "Building access arrangements",
      "Whether this becomes a regular arrangement",
    ],
    faqs: [
      {
        question: "I live outside the UAE. Can you manage repairs on my behalf?",
        answer:
          "Yes. We coordinate access, quote before work, carry out the repairs and send photo updates, so you can approve work with confidence.",
      },
      {
        question: "Do you coordinate with my tenant?",
        answer:
          "Yes. We can arrange visits with your tenant and keep you informed.",
      },
      {
        question: "Can you inspect an empty apartment regularly?",
        answer:
          "Yes. Regular inspections of an empty unit, with photos, are possible. Tell us how often you want them.",
      },
      {
        question: "Will you do work without my approval?",
        answer:
          "No. We quote first and wait for your approval before carrying out non-urgent work.",
      },
      {
        question: "How much does remote owner coordination cost?",
        answer:
          "It depends on the visit frequency and the work needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["move-in-move-out-maintenance", "holiday-home-maintenance", "property-maintenance"],
  },
];
