import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["commercial-painting"];

export const commercialPaintingSubServices: SubServicePage[] = [
  {
    parent: "commercial-painting",
    slug: "shop-showroom-painting",
    cardTitle: "Retail Shop & Showroom Painting",
    title: "Retail Shop and Showroom Painting Services",
    seoTitle: "Retail Shop Painting Services",
    metaDescription:
      "Retail shop painting services in Dubai for mall units, high-street shops and showrooms: out-of-hours work, stock protected, brand colours matched. Free quote.",
    tagline: "Retail interiors repainted to a clean, consistent finish",
    quickAnswer:
      "Retail shop painting repaints shop and showroom interiors to a clean, consistent finish, with the work planned around trading hours so the space is closed for as short a time as possible. We protect stock, fittings and flooring and inspect the finish with you before reopening.",
    intro: [
      "A shop's walls are part of its brand. Scuffed paint near shelving, marks left by removed displays and uneven patches show under retail lighting, and a tired space affects how customers see the products. But a shop cannot stay closed for long, so the work has to be quick and well planned.",
      "We survey the premises and note access, ceiling heights and trading hours, agree a schedule that keeps closure short, such as out-of-hours or phased work, and protect stock, fittings and flooring before painting starts. We prepare and paint the walls evenly, and inspect the finish with you before the shop reopens. For fit-out work, see [[renovation and fit-out|/services/renovation-fit-out]]. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
      "We paint shops in malls and on high streets across Dubai. Mall units follow the mall's contractor rules, usually a work permit and set working hours, often at night, so tell us the mall and we plan around them. For shopfronts and outside walls, see [[commercial exterior painting|/services/commercial-painting/frontage-exterior-walls-painting]].",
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
      { title: "Scheduling Around Trading", text: "We agree a schedule that keeps closure as short as possible, with out-of-hours or phased work." },
      { title: "Protection", text: "We protect stock, fittings and flooring before painting starts." },
      { title: "Preparation", text: "We fill, sand and prime the walls for an even, consistent finish." },
      { title: "Walls, Ceilings and Trims", text: "Walls, ceilings, doors and trims are painted to match your scheme." },
      { title: "Inspection", text: "We inspect the finish with you before the space reopens." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos, the size of the shop and your trading hours on WhatsApp." },
      { title: "Survey and Quote", description: "We survey larger premises, agree the schedule and confirm the price." },
      { title: "Protect and Paint", description: "We cover stock and fittings, then prepare and paint the walls." },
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
          "Yes. We protect the stock, fittings and flooring before painting starts.",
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
      {
        question: "Can you paint a shop inside a Dubai mall?",
        answer:
          "Yes. Malls set their own contractor rules, such as work permits and night-time working hours. Tell us the mall and the unit, and we plan the work around its requirements.",
      },
      {
        question: "How long does it take to repaint a shop?",
        answer:
          "Small units can often be repainted out of hours in a short window, while larger shops and showrooms are painted in phases. We confirm the timing in writing after the survey.",
      },
    ],
    image: sp[0],
    related: ["renovation-fit-out", "office-painting", "commercial-maintenance"],
  },
  {
    parent: "commercial-painting",
    slug: "restaurant-cafe-painting",
    cardTitle: "Restaurant & Café Painting",
    title: "Restaurant and Café Painting",
    seoTitle: "Restaurant & Café Painting",
    metaDescription:
      "Restaurant and café painting in Dubai: dining areas painted around service hours, with furniture and equipment protected. Free quote.",
    tagline: "Dining areas painted around service hours",
    quickAnswer:
      "Restaurant and café painting repaints dining areas and front-of-house walls around your service hours, usually overnight or on quiet days. We protect furniture, fittings and flooring, prepare walls that take steam, grease and knocks, and hand the space back ready for service.",
    intro: [
      "A dining room takes more from its walls than most spaces: steam, cooking grease and the knocks of chairs and trolleys. A tired dining room puts customers off, and a restaurant cannot afford to be closed for long, so painting has to be quick and tidy.",
      "We survey the premises, agree a schedule around service hours, for example overnight or on quiet days, and protect furniture, fittings and flooring. We clean and prepare the walls, because grease and dirt stop new paint bonding, then paint them with a durable finish. Tell us if your premises have specific requirements for kitchens or food areas, and we confirm what we can do before quoting. For ongoing upkeep, see [[commercial maintenance|/services/commercial-maintenance]]. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
    ],
    signs: [
      "Walls stained by steam, grease or smoke",
      "Scuffs from chairs, trolleys and customers",
      "A dining room that looks tired",
      "A refresh ahead of a relaunch or new menu",
      "A new lease for a restaurant or café unit",
    ],
    scope: [
      { title: "Premises Survey", text: "We survey the restaurant or café and agree a schedule around service hours." },
      { title: "Protection", text: "We protect the furniture, fittings, equipment and flooring before painting starts." },
      { title: "Cleaning and Preparation", text: "We clean grease and dirt off the walls, then fill, sand and prime the surfaces." },
      { title: "Walls and Ceilings", text: "Dining area walls and ceilings are painted with a durable, washable finish where suitable." },
      { title: "Doors, Frames and Trims", text: "Doors, frames and skirting are painted to match." },
      { title: "Ready for Service", text: "We clean and check the space, so it is ready for the next service." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos and your service hours on WhatsApp, and tell us about any specific requirements." },
      { title: "Survey and Quote", description: "We agree the schedule, the finish and the price." },
      { title: "Protect and Paint", description: "We cover furniture and equipment, then clean, prepare and paint the walls." },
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
          "Yes. We protect the furniture, fittings and flooring before painting starts.",
      },
      {
        question: "How much does restaurant and café painting cost?",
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
      "We plan around your hours, working in sections or out of hours, and recommend washable, low-odour emulsions that resist scuffs. We protect equipment, furniture and flooring, prepare the walls properly, and clean and check each room before handing it back. If your premises have specific requirements for treatment areas, tell us and we confirm what we can do. For offices and workplaces, see our [[office painting company|/services/office-painting]] page. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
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
      { title: "Protection", text: "We protect equipment, furniture and flooring before we open any paint." },
      { title: "Preparation", text: "We fill, sand and prime the walls for a clean, even finish." },
      { title: "Walls, Ceilings and Trims", text: "Walls, ceilings, doors, frames and trims are painted to match." },
      { title: "Clean Hand-Back", text: "We clean and check each room before we hand it back." },
    ],
    steps: [
      { title: "Send Photos and Hours", description: "Send photos, the premises size and your hours on WhatsApp." },
      { title: "Plan and Quote", description: "We agree the schedule and finish and confirm the price." },
      { title: "Paint in Sections", description: "We protect, prepare and paint each room in turn." },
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
          "Yes. We cover equipment, furniture and flooring before we open any paint.",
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
      "Commercial exterior painting in Dubai: shopfronts, offices and warehouse walls cleaned, cracks repaired and repainted in UV-resistant coatings. Free quote.",
    tagline: "Exterior walls and shopfronts refreshed",
    quickAnswer:
      "Commercial exterior painting refreshes shopfronts and the outside walls of commercial premises. We clean and repair the surface first, then paint with weather-resistant coatings, subject to building permissions, and plan the work around trading hours.",
    intro: [
      "The frontage is a business's first impression, and it takes the sun, dust and humidity. Faded, stained or peeling paint outside signals neglect before a customer has stepped in.",
      "We inspect the walls, clean them, repair cracks and loose paint, prime where needed and apply weather-resistant coatings suited to UV, heat and humidity. Exterior work on commercial buildings is usually subject to permissions from the landlord, the building owner or authorities, so tell us what applies and we plan around it. See [[exterior painting|/services/exterior-painting]] for the full exterior service. The full service is on our [[commercial painting|/services/commercial-painting]] page.",
      "We repaint the outside of shops, showrooms, offices, warehouses and other commercial buildings across Dubai. Where the render has fine hairline cracks, a crack-bridging coating helps the new finish stay sound; see [[exterior crack repair and crack-bridging paint|/services/exterior-painting/crack-render-repair]]. For the inside of large units, see [[warehouse painting|/services/industrial-painting/warehouse-wall-ceiling-painting]].",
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
      { title: "Cleaning and Repair", text: "We clean and repair surfaces before applying any paint." },
      { title: "Priming", text: "Primer and coats are chosen to suit the surface." },
      { title: "Weather-Resistant Coatings", text: "Exterior walls and frontage are painted with weather-resistant coatings." },
      { title: "Doors, Shutters and Trims", text: "Doors, frames and shutters can be painted to match." },
      { title: "Permissions and Scheduling", text: "We check permissions with you and schedule the work around trading hours." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the frontage and exterior walls on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, check permissions and access needs and confirm the price." },
      { title: "Clean, Repair and Paint", description: "We clean, repair, prime and paint the surface." },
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
          "Yes. We include exterior walls and frontage, subject to building permissions.",
      },
      {
        question: "Do I need permission to repaint the frontage?",
        answer:
          "Often yes, from the landlord, building owner or authorities. Check what applies, and we plan around it.",
      },
      {
        question: "Can you work without closing the shop?",
        answer:
          "Often, yes. We can usually do exterior work around trading hours, and we agree the plan with you.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. We repair the cracks and damaged render first, because paint will not hold over them.",
      },
      {
        question: "How much does frontage painting cost?",
        answer:
          "It depends on the size, access and condition. We confirm the scope and price before work starts.",
      },
      {
        question: "What paint is best for commercial exterior walls in Dubai?",
        answer:
          "An exterior coating made for strong sun, heat and humidity, applied over a clean, repaired and primed surface. Walls with hairline cracks can take a flexible crack-bridging coating, and textured finishes help hide small surface marks. We recommend the system after inspecting the wall.",
      },
      {
        question: "Do you paint the outside of warehouses and industrial buildings?",
        answer:
          "Yes, within the access and permissions the site allows. We survey the building, plan access for the height and quote in writing.",
      },
    ],
    image: sp[3],
    related: ["exterior-painting", "waterproofing", "commercial-maintenance"],
  },
];
