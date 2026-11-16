import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["commercial-painting"];

export const commercialPaintingSubServices: SubServicePage[] = [
  {
    parent: "commercial-painting",
    slug: "shop-showroom-painting",
    cardTitle: "Retail Shop & Showroom Painting",
    title: "Retail Shop and Showroom Painting",
    seoTitle: "Retail Shop Painting Services",
    metaDescription:
      "Retail shop painting services in Dubai: shop and showroom interiors repainted to a clean, consistent finish around trading hours. Free quote.",
    tagline: "Retail interiors repainted to a clean, consistent finish",
    quickAnswer:
      "Retail shop painting repaints shop and showroom interiors to a clean, consistent finish, with the work planned around trading hours so the space is closed for as short a time as possible. We protect stock, fittings and flooring and inspect the finish with you before reopening.",
    intro: [
      "A shop's walls are part of its brand. Scuffed paint near shelving, marks left by removed displays and uneven patches show under retail lighting, and a tired space affects how customers see the products. But a shop cannot stay closed for long, so the work has to be quick and well planned.",
      "We survey the premises and note access, ceiling heights and trading hours, agree a schedule that keeps closure short, such as out-of-hours or phased work, and protect stock, fittings and flooring before painting starts. Walls are prepared and painted evenly, and we inspect the finish with you before the shop reopens. For fit-out work see [[renovation and fit-out|/services/renovation-fit-out]]. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Scuffed or marked walls around shelving and displays",
      "Marks left by removed fixtures and signage",
      "A refit, rebrand or new colour scheme",
      "A new lease for a shop unit",
      "A showroom that no longer looks fresh",
    ],
    scope: [
      { title: "Premises Survey", text: "We survey the shop, noting access, ceiling height and trading hours." },
      { title: "Scheduling Around Trading", text: "The schedule is agreed so closure time is as short as possible, using out-of-hours or phased work." },
      { title: "Protection", text: "Stock, fittings and flooring are protected before painting starts." },
      { title: "Preparation", text: "Walls are filled, sanded and primed for an even, consistent finish." },
      { title: "Walls, Ceilings and Trims", text: "Walls, ceilings, doors and trims are painted to match your scheme." },
      { title: "Inspection", text: "We inspect the finish with you before the space reopens." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos, the size of the shop and your trading hours on WhatsApp." },
      { title: "Survey and Quote", description: "We survey larger premises, agree the schedule and confirm the price." },
      { title: "Protect and Paint", description: "Stock and fittings are covered, then the walls are prepared and painted." },
      { title: "Inspect and Reopen", description: "We inspect the finish with you before you reopen." },
    ],
    factors: [
      "The size of the shop and the ceiling height",
      "The condition of the walls",
      "Trading hours and the length of closure allowed",
      "Colour matching to brand colours",
      "Whether the frontage is also included",
    ],
    faqs: [
      {
        question: "Can you paint without closing our business?",
        answer:
          "Often yes, by working out of hours or in sections. Larger jobs may need a short closure, which we plan with you.",
      },
      {
        question: "Do you protect stock and fittings?",
        answer:
          "Yes. Stock, fittings and flooring are protected before painting starts.",
      },
      {
        question: "Can you match our brand colours?",
        answer:
          "Yes. We can match existing colours or a colour you supply, and advise on how it will look under your lighting.",
      },
      {
        question: "Do you handle painting as part of a fit-out?",
        answer:
          "Yes. We can coordinate painting with partitions, ceilings and other trades under one team.",
      },
      {
        question: "How much does shop and showroom painting cost?",
        answer:
          "It depends on the size, the condition and the timing. We survey larger premises before quoting.",
      },
    ],
    image: sp[0],
    related: ["renovation-fit-out", "office-painting", "commercial-maintenance"],
  },
  {
    parent: "commercial-painting",
    slug: "restaurant-cafe-painting",
    cardTitle: "Restaurant & Cafe Painting",
    title: "Restaurant and Cafe Painting",
    seoTitle: "Restaurant & Cafe Painting",
    metaDescription:
      "Restaurant and cafe painting in Dubai: dining areas painted around service hours, with furniture and equipment protected. Free quote.",
    tagline: "Dining areas painted around service hours",
    quickAnswer:
      "Restaurant and cafe painting repaints dining areas and front-of-house walls around your service hours, usually overnight or on quiet days. We protect furniture, fittings and flooring, prepare walls that take steam, grease and knocks and hand the space back ready for service.",
    intro: [
      "A dining room takes more from its walls than most spaces: steam, cooking grease and the knocks of chairs and trolleys. A tired dining room puts customers off, and a restaurant cannot afford to be closed for long, so painting has to be quick and tidy.",
      "We survey the premises, agree a schedule around service hours, for example overnight or on quiet days, and protect furniture, fittings and flooring. Walls are cleaned and prepared, since grease and dirt stop new paint bonding, and painted with a durable finish. Tell us if your premises have specific requirements for kitchens or food areas, and we confirm what we can do before quoting. For ongoing upkeep see [[commercial maintenance|/services/commercial-maintenance]]. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Walls stained by steam, grease or smoke",
      "Scuffs from chairs, trolleys and customers",
      "A dining room that looks tired",
      "A refresh ahead of a relaunch or new menu",
      "A new lease for a restaurant or cafe unit",
    ],
    scope: [
      { title: "Premises Survey", text: "We survey the restaurant or cafe and agree a schedule around service hours." },
      { title: "Protection", text: "Furniture, fittings, equipment and flooring are protected before painting starts." },
      { title: "Cleaning and Preparation", text: "Grease and dirt are cleaned off the walls, and surfaces are filled, sanded and primed." },
      { title: "Walls and Ceilings", text: "Dining area walls and ceilings are painted with a durable, washable finish where suitable." },
      { title: "Doors, Frames and Trims", text: "Doors, frames and skirting are painted to match." },
      { title: "Ready for Service", text: "The space is cleaned and checked, so it is ready for the next service." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos and your service hours on WhatsApp, and tell us about any specific requirements." },
      { title: "Survey and Quote", description: "We agree the schedule, the finish and the price." },
      { title: "Protect and Paint", description: "Furniture and equipment are covered, then walls are cleaned, prepared and painted." },
      { title: "Hand Back", description: "We clean up, check the finish with you and hand the space back for service." },
    ],
    factors: [
      "The size of the dining area and ceiling height",
      "The condition of the walls, such as grease and staining",
      "The service hours and the closure allowed",
      "The finish chosen, such as washable",
      "Whether the frontage is included",
    ],
    faqs: [
      {
        question: "Can you paint around our service hours?",
        answer:
          "Yes. We can work overnight, on quiet days or in sections, whatever suits your service. Tell us your hours and we plan around them.",
      },
      {
        question: "Can you paint a restaurant kitchen?",
        answer:
          "Tell us about the area and any rules that apply to it. We confirm what we can do before quoting.",
      },
      {
        question: "Will grease marks affect the paint?",
        answer:
          "They stop paint bonding, so we clean and prepare the walls first.",
      },
      {
        question: "Do you protect furniture and equipment?",
        answer:
          "Yes. Furniture, fittings and flooring are protected before painting starts.",
      },
      {
        question: "How much does restaurant and cafe painting cost?",
        answer:
          "It depends on the size, the condition and the timing. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[1],
    related: ["commercial-maintenance", "deep-cleaning", "renovation-fit-out"],
  },
  {
    parent: "commercial-painting",
    slug: "clinic-office-painting",
    cardTitle: "Clinic & Practice Painting",
    title: "Clinic and Practice Painting",
    seoTitle: "Clinic & Practice Painting",
    metaDescription:
      "Clinic and practice painting in Dubai: low-odour, washable finishes for clinics and dental practices, planned around appointments. Free quote.",
    tagline: "Quiet, clean finishes for professional spaces",
    quickAnswer:
      "Clinic and practice painting gives clinics, dental practices and treatment rooms a quiet, clean finish, with the work planned around appointments and working hours. We use low-odour, washable paint where suitable, protect equipment and furniture and hand each room back clean.",
    intro: [
      "Clinics, dental practices and other treatment spaces need walls that look calm and clean and that stay that way. People are in the space for appointments, so the work has to avoid noise, strong smells and dust, and it must not disturb patients or clients.",
      "We plan around your hours, working in sections or out of hours, and recommend washable, low-odour emulsions that resist scuffs. Equipment, furniture and flooring are protected, walls are prepared properly and each room is cleaned and checked before handing back. If your premises have specific requirements for treatment areas, tell us and we confirm what we can do. For offices and workplaces, see our [[office painting company|/services/office-painting]] page. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Scuffed or marked walls in waiting areas and consulting rooms",
      "A clinic or office that looks tired",
      "A rebrand or a refreshed colour scheme",
      "A new lease for professional premises",
      "Marks around equipment and furniture",
    ],
    scope: [
      { title: "Planning Around Appointments", text: "We plan around appointments and working hours, in sections or out of hours." },
      { title: "Low-Odour, Washable Finishes", text: "We recommend washable, low-odour emulsions that resist scuffs and suit professional spaces." },
      { title: "Protection", text: "Equipment, furniture and flooring are protected before any paint is opened." },
      { title: "Preparation", text: "Walls are filled, sanded and primed for a clean, even finish." },
      { title: "Walls, Ceilings and Trims", text: "Walls, ceilings, doors, frames and trims are painted to match." },
      { title: "Clean Hand-Back", text: "Each room is cleaned and checked before it is handed back." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos, the premises size and your hours on WhatsApp." },
      { title: "Plan and Quote", description: "We agree the schedule and finish and confirm the price." },
      { title: "Paint in Sections", description: "Rooms are protected, prepared and painted in turn." },
      { title: "Hand Back", description: "We check each room with you and clear up." },
    ],
    factors: [
      "The number and size of rooms",
      "The condition of the walls",
      "The finish chosen",
      "Whether work is out of hours",
      "Any requirements for treatment areas",
    ],
    faqs: [
      {
        question: "Can you paint while the clinic is open?",
        answer:
          "Often by working in sections or out of hours. Tell us your appointment hours and we plan around them.",
      },
      {
        question: "Will there be a strong paint smell?",
        answer:
          "We recommend low-odour emulsions for interiors, and tell you the recommended drying time for the paint used.",
      },
      {
        question: "Do you protect equipment?",
        answer:
          "Yes. Equipment, furniture and flooring are covered before any paint is opened.",
      },
      {
        question: "Do you paint treatment rooms?",
        answer:
          "Tell us the room and any requirements, and we confirm what we can do before quoting.",
      },
      {
        question: "How much does clinic and practice painting cost?",
        answer:
          "It depends on the size, condition and timing. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[2],
    related: ["office-painting", "commercial-maintenance", "deep-cleaning"],
  },
  {
    parent: "commercial-painting",
    slug: "frontage-exterior-walls-painting",
    cardTitle: "Commercial Exterior Painting",
    title: "Commercial Exterior Painting",
    seoTitle: "Commercial Exterior Painting Services",
    metaDescription:
      "Commercial exterior painting services in Dubai: shopfronts, frontages and outside walls cleaned, repaired and repainted, subject to building permissions.",
    tagline: "Exterior walls and shopfronts refreshed",
    quickAnswer:
      "Commercial exterior painting refreshes shopfronts and the outside walls of commercial premises. We clean and repair the surface first, then paint with weather-resistant coatings, subject to building permissions, and plan the work around trading hours.",
    intro: [
      "The frontage is a business's first impression, and it takes the sun, dust and humidity. Faded, stained or peeling paint outside signals neglect before a customer has stepped in.",
      "We inspect the walls, clean them, repair cracks and loose paint, prime where needed and apply weather-resistant coatings suited to UV, heat and humidity. Exterior work on commercial buildings is usually subject to permissions from the landlord, the building owner or authorities, so tell us what applies and we plan around it. See [[exterior painting|/services/exterior-painting]] for the full exterior service. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Faded, chalking or peeling exterior paint",
      "Stains and dust marks on the frontage",
      "Cracks in render around the shopfront",
      "A rebrand or new signage",
      "A building frontage that looks tired compared with neighbours",
    ],
    scope: [
      { title: "Inspection", text: "We inspect the walls for cracks, damp and loose paint." },
      { title: "Cleaning and Repair", text: "Surfaces are cleaned and repaired before any paint is applied." },
      { title: "Priming", text: "Primer and coats are chosen to suit the surface." },
      { title: "Weather-Resistant Coatings", text: "Exterior walls and frontage are painted with weather-resistant coatings." },
      { title: "Doors, Shutters and Trims", text: "Doors, frames and shutters can be painted to match." },
      { title: "Permissions and Scheduling", text: "We check permissions with you and schedule the work around trading hours." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the frontage and exterior walls on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, check permissions and access needs and confirm the price." },
      { title: "Clean, Repair and Paint", description: "The surface is cleaned, repaired, primed and painted." },
      { title: "Check", description: "We check the finish in daylight with you." },
    ],
    factors: [
      "The size and height of the frontage",
      "The condition of the walls and any repairs",
      "Access, scaffolding or equipment needs",
      "Permissions from the landlord or building owner",
      "Trading hours and timing",
    ],
    faqs: [
      {
        question: "Can you paint the exterior and frontage?",
        answer:
          "Yes. Exterior walls and frontage are included, subject to building permissions.",
      },
      {
        question: "Do I need permission to repaint the frontage?",
        answer:
          "Often yes, from the landlord, building owner or authorities. Check what applies, and we plan around it.",
      },
      {
        question: "Can you work without closing the shop?",
        answer:
          "Often yes. Exterior work can usually be done around trading hours. We agree the plan with you.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. Cracks and damaged render are repaired first, because paint will not hold over them.",
      },
      {
        question: "How much does frontage painting cost?",
        answer:
          "It depends on the size, access and condition. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[3],
    related: ["exterior-painting", "waterproofing", "commercial-maintenance"],
  },
];
