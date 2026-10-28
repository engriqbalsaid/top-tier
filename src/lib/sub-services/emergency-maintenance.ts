import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["emergency-maintenance"];

export const emergencyMaintenanceSubServices: SubServicePage[] = [
  {
    parent: "emergency-maintenance",
    slug: "urgent-repairs",
    cardTitle: "Urgent Repairs",
    title: "Urgent Repairs",
    seoTitle: "Urgent Repairs",
    metaDescription:
      "Urgent repairs in Dubai: urgent faults assessed and made safe, then fixed. Call or WhatsApp for fast help with problems that cannot wait.",
    tagline: "Other urgent faults assessed and made safe",
    quickAnswer:
      "Urgent repairs cover problems that cannot wait but are not a burst pipe, an electrical fault or an AC breakdown, such as a door that will not lock, a broken window, a blocked drain that is overflowing or a failed water heater. For urgent problems call us rather than using the form; we make the situation safe first and then fix the cause.",
    intro: [
      "Not every emergency fits a neat category. A front door that will not lock, a broken window, an overflowing drain, a water heater leaking or a fitting that has come loose and is a hazard can all be urgent, even though they are not the classic burst pipe or electrical fault.",
      "Call or WhatsApp us and tell us what is happening, with a photo if you can. We tell you what to switch off or isolate while we make our way, make the immediate danger safe first and then fix the cause. We respond as quickly as possible across Dubai. On Sundays we handle emergency call-outs only. For the common emergencies see [[leak detection|/services/leak-detection]], [[electrical services|/services/electrical]] and [[AC maintenance and repair|/services/ac-maintenance-repair]]. The full service is on our [[emergency maintenance|/services/emergency-maintenance]] page.",
    ],
    signs: [
      "A door or window that cannot be secured",
      "An overflowing or blocked drain",
      "A water heater that is leaking or failing",
      "A fitting, fixture or structure that has come loose and is a hazard",
      "Any fault that cannot wait until the next working day",
    ],
    scope: [
      { title: "Fast Assessment", text: "We ask what is happening, ideally with a photo, and tell you how urgent it is and what to do." },
      { title: "Isolation Advice", text: "We tell you what to switch off or isolate, such as water at the main valve or power at the breaker, if it is safe to do so." },
      { title: "Making Safe", text: "The immediate danger is made safe first, for example by securing a door or stopping water." },
      { title: "Repair of the Cause", text: "The cause is then repaired, or a follow-up visit is agreed if parts are needed." },
      { title: "Explanation", text: "We explain what caused the problem and what, if anything, still needs doing." },
      { title: "Priority for Contract Holders", text: "Contract holders get priority response as agreed in their contract." },
    ],
    steps: [
      { title: "Call or WhatsApp", description: "Tell us what is happening, with a photo if you can. For emergencies, call rather than using the form." },
      { title: "Make It Safe", description: "We advise what to isolate, and on arrival make the immediate danger safe." },
      { title: "Fix the Cause", description: "We repair the cause, or agree a follow-up if parts are needed." },
      { title: "Explain", description: "We explain what happened and what may still need doing." },
    ],
    factors: [
      "The nature of the fault and how safe it is to leave",
      "Whether parts are needed",
      "The time of the call, with Sundays for emergency call-outs only",
      "The location and access",
      "Whether you are a contract customer",
    ],
    faqs: [
      {
        question: "What counts as a maintenance emergency?",
        answer:
          "Anything that cannot wait, such as a burst pipe, a major leak, an electrical fault, a tripping breaker, an AC that has stopped cooling or a water heater that is leaking. If you are unsure, call and describe it.",
      },
      {
        question: "What should I do while I wait for a technician?",
        answer:
          "If it is safe to do so, switch off the water at the main valve or the power at the breaker, keep people away from hazards and send us a photo.",
      },
      {
        question: "Do you work on Sundays?",
        answer:
          "On Sundays we handle emergency call-outs only. Other enquiries are answered on the next working day.",
      },
      {
        question: "Do contract customers get priority?",
        answer:
          "Yes. Contract holders get priority response as set out in their contract.",
      },
      {
        question: "How much do urgent repairs cost?",
        answer:
          "It depends on the problem. Tell us what is happening and we confirm the price before work starts, wherever it is safe to wait for that.",
      },
    ],
    image: sp[3],
    related: ["plumbing", "electrical", "ac-maintenance-repair"],
  },
];
