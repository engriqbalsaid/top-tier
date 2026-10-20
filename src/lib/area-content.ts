import type { Service } from "@/types";
import type { DubaiArea } from "./dubai-areas";

// Generates area-specific intro paragraphs for /services/[slug]/[area] pages so
// the area name appears naturally throughout the body copy, not just in headings.
export function getAreaIntroParagraphs(service: Service, area: DubaiArea): string[] {
  const label = area.alias ? `${area.name} (${area.alias})` : area.name;
  return [
    `${label} is one of Dubai's well-established communities, known for its ${area.character}. Properties in ${area.name} need dependable ${service.shortTitle} just like anywhere else in the city, and our technicians are familiar with the building access rules and layouts common across ${area.name}.`,
    `"${service.problems[0]}" is one of the most common calls we get from properties in ${area.name}, and it's exactly the kind of issue our ${service.shortTitle} service is built to catch early — before it turns into a bigger repair.`,
    `If you're based in ${label} and need ${service.shortTitle}, get in touch for a free quote. We can usually schedule a visit within the same week for homes and businesses across ${area.name}.`,
  ];
}

export interface AreaGuide {
  title: string;
  paragraphs: string[];
  faqs: { question: string; answer: string }[];
}

// Hand-written, area-specific content for service+area pages that need to be
// more than the shared template. Add an entry only with facts that are true.
const areaGuides: Record<string, AreaGuide> = {
  "ac-maintenance-repair:dubai-marina": {
    title: "AC Repair in Dubai Marina: What to Know",
    paragraphs: [
      "Many towers here run on district cooling, so the AC in your apartment is a fan coil unit (FCU) connected to the building's chilled water rather than a split unit with its own compressor. When a Marina apartment stops cooling, the cause is usually inside the unit: clogged filters, a dirty coil, a blocked condensate drain, a faulty thermostat or a fan motor — all things we can service and repair in the apartment.",
      "Sea air and humidity along the waterfront make coils and drain trays collect dust and grime faster, which is why AC cleaning every few months makes a noticeable difference to cooling and smells in Marina apartments.",
      "Most towers ask contractors to register with building management and work within set hours. Tell us your tower and we will arrange access before the visit.",
    ],
    faqs: [
      {
        question: "Why is my Dubai Marina apartment AC not cooling?",
        answer:
          "In district-cooled towers the most common causes are dirty filters and coils, a blocked drain line, a faulty thermostat or a weak fan motor in the fan coil unit. If the building's chilled water supply is the problem, we will tell you so you can raise it with building management.",
      },
      {
        question: "Do you offer AC cleaning in Dubai Marina?",
        answer:
          "Yes. We clean filters, coils, drain trays and blowers in Marina apartments, and recommend a clean every three to four months because of the humidity and sea air.",
      },
    ],
  },
  "ac-maintenance-repair:business-bay": {
    title: "AC Repair in Business Bay Apartments and Offices",
    paragraphs: [
      "Many towers here run on district cooling, so the AC in your apartment is a fan coil unit (FCU) connected to the building's chilled water rather than a split unit with its own compressor. Most Business Bay AC calls come down to the indoor side: filters, coils, thermostats, drain lines and fan motors in the fan coil units of apartments and office floors.",
      "Offices in Business Bay often run their AC for long hours every day, so filters and coils clog faster than in homes. We can schedule AC servicing for offices early in the morning or after working hours to avoid disrupting staff.",
      "Building management in Business Bay towers usually requires contractor registration and approved working hours. We handle the access arrangements with your building before we arrive.",
    ],
    faqs: [
      {
        question: "Do you repair AC in Business Bay offices as well as apartments?",
        answer:
          "Yes. We service and repair AC in both apartments and office units in Business Bay, and can work outside business hours for offices.",
      },
      {
        question: "How often should AC be serviced in a Business Bay office?",
        answer:
          "Offices that run AC all day benefit from servicing every three months, with filter cleaning in between. Homes can usually go three to four months between services.",
      },
    ],
  },
  "ac-maintenance-repair:dubai-hills-estate": {
    title: "AC Repair in Dubai Hills Estate Villas and Townhouses",
    paragraphs: [
      "Villas and townhouses in Dubai Hills Estate typically use split or ducted AC systems, with an outdoor condensing unit for each indoor unit or zone. That means more equipment to maintain than in an apartment, and outdoor units that take the full force of summer heat and dust.",
      "Common calls in Dubai Hills include rooms that cool unevenly, units tripping the breaker, water leaking from indoor units and gas (refrigerant) top-ups. Cleaning both indoor coils and outdoor condensers keeps the system efficient and lowers DEWA bills.",
      "Many Dubai Hills homes are still relatively new, so some systems may be under developer warranty. Check yours first — for anything outside warranty, we can inspect and quote.",
    ],
    faqs: [
      {
        question: "Do you service ducted AC systems in Dubai Hills Estate?",
        answer:
          "Yes. We service and repair split and ducted AC systems in Dubai Hills villas and townhouses, including duct, coil and condenser cleaning.",
      },
      {
        question: "Why does one room in my Dubai Hills villa not cool properly?",
        answer:
          "Uneven cooling is usually a blocked filter or coil, a low refrigerant charge, a faulty thermostat or a duct issue in that zone. We test each one to find the cause rather than simply topping up gas.",
      },
    ],
  },
  "ac-maintenance-repair:emirates-hills": {
    title: "AC Maintenance for Emirates Hills Villas",
    paragraphs: [
      "Emirates Hills mansions are large, multi-storey homes that often run several ducted AC systems, each with its own outdoor unit. With that much equipment, a planned maintenance schedule matters more than one-off repairs.",
      "We service each system in turn: filters, coils, drain lines, refrigerant levels and condensers, and flag ageing components before they fail in the middle of summer. Duct and coil cleaning also helps with dust and air quality in large homes.",
      "Visits are arranged around the household's schedule and any estate access rules, and we keep work areas clean and protected throughout.",
    ],
    faqs: [
      {
        question: "Do you offer an AC maintenance contract for Emirates Hills villas?",
        answer:
          "Yes. For large villas with several systems we recommend a contract with scheduled visits through the year and priority response if something fails.",
      },
      {
        question: "Can you repair AC in Emirates Hills the same day?",
        answer:
          "We aim to attend AC breakdowns as quickly as possible. Contract clients receive priority response.",
      },
    ],
  },
  "ac-maintenance-repair:al-barsha": {
    title: "AC Repair in Al Barsha",
    paragraphs: [
      "Al Barsha mixes villas in Al Barsha 1, 2 and 3 with apartment buildings around Al Barsha South and near Mall of the Emirates, so we work on everything from split units in villas to fan coil units in apartments.",
      "Many properties in Al Barsha are older, and older AC units are more likely to need gas top-ups, capacitor or fan motor replacements and thorough coil cleaning. We also advise honestly when replacing an ageing unit will cost less over time than repeated repairs.",
      "For landlords with several units in the area, we can service them on the same day to keep costs down.",
    ],
    faqs: [
      {
        question: "Do you repair old AC units in Al Barsha villas?",
        answer:
          "Yes. We repair older split and ducted units, including gas top-ups, capacitors and fan motors, and tell you when replacement makes more sense than another repair.",
      },
      {
        question: "Do you offer AC cleaning in Al Barsha?",
        answer:
          "Yes, for both villas and apartments. A full clean of filters, coils and drain trays restores airflow and reduces dust and odours.",
      },
    ],
  },
  "ac-maintenance-repair:jumeirah-beach-residence": {
    title: "AC Repair in JBR Apartments",
    paragraphs: [
      "Many towers here run on district cooling, so the AC in your apartment is a fan coil unit (FCU) connected to the building's chilled water rather than a split unit with its own compressor. When a JBR apartment stops cooling, the issue is usually the fan coil unit, its filters and coil, the drain line or the thermostat.",
      "Being right on the beach, JBR apartments deal with salty, humid air that speeds up grime and corrosion on AC components. Regular cleaning keeps cooling steady and helps prevent leaks and musty smells.",
      "Many JBR apartments are holiday homes or rentals, so we can coordinate with owners abroad, tenants or property managers and send photo updates after the visit.",
    ],
    faqs: [
      {
        question: "Do you service AC in JBR holiday homes and rentals?",
        answer:
          "Yes. We coordinate access with owners, tenants or managers and send photos and a summary after each visit.",
      },
      {
        question: "Why is my JBR apartment AC leaking water?",
        answer:
          "A blocked condensate drain or dirty drain tray in the fan coil unit is the most common cause. Clearing and cleaning the drain usually solves it.",
      },
    ],
  },
  "ac-maintenance-repair:arabian-ranches": {
    title: "AC Maintenance for Arabian Ranches Villas",
    paragraphs: [
      "Arabian Ranches is one of Dubai's older villa communities, and many homes are still running AC systems that have been in place for years. Older split and ducted units need more attention: refrigerant top-ups, worn capacitors and fan motors, and thorough coil and condenser cleaning.",
      "Outdoor condensing units in villa gardens collect sand and leaves, which cuts efficiency in summer. Cleaning them, along with indoor coils and filters, is one of the simplest ways to restore cooling and reduce bills.",
      "If an ageing system keeps breaking down, we will give you a straight comparison of repairing it versus replacing it.",
    ],
    faqs: [
      {
        question: "Should I repair or replace an old AC unit in my Arabian Ranches villa?",
        answer:
          "If a unit needs frequent repairs or a compressor replacement, replacement is often better value. If it is a capacitor, fan motor or gas issue, repair is usually worthwhile. We advise after inspecting it.",
      },
      {
        question: "Do you clean outdoor AC units in Arabian Ranches?",
        answer:
          "Yes. We clean condensers along with indoor coils and filters, which restores airflow and efficiency.",
      },
    ],
  },
  "ac-maintenance-repair:jumeirah-lake-towers": {
    title: "AC Repair and Cleaning in JLT",
    paragraphs: [
      "Many towers here run on district cooling, so the AC in your apartment is a fan coil unit (FCU) connected to the building's chilled water rather than a split unit with its own compressor. JLT has a mix of residential and office towers, and in both, most AC problems are found in the fan coil units, thermostats and drain lines.",
      "AC cleaning is one of our most requested services in JLT: filters, coils and drain trays clog with dust, cutting airflow and causing smells or leaks. A proper clean every three to four months keeps the system efficient.",
      "Each JLT cluster has its own building management and access rules. We arrange access and work within permitted hours.",
    ],
    faqs: [
      {
        question: "Do you offer AC cleaning in JLT?",
        answer:
          "Yes. We clean fan coil units, filters, coils and drain trays in JLT apartments and offices.",
      },
      {
        question: "Do you repair AC in JLT offices?",
        answer:
          "Yes, and we can schedule office visits outside working hours.",
      },
    ],
  },
  "villa-maintenance:mirdif": {
    title: "Villa Maintenance in Mirdif",
    paragraphs: [
      "Mirdif is an established family area of villas and townhouses, many of them older than homes in newer communities. Older villas tend to need more regular attention: ageing AC units, water heaters and pumps, plumbing leaks, electrical upgrades and repainting.",
      "Because many Mirdif villas are larger family homes with gardens, outdoor AC units, boundary walls and exterior paint take a beating from sun and sand. A planned maintenance schedule catches small problems before they become expensive repairs.",
      "We cover AC, plumbing, electrical, painting and general repairs in one visit where possible, for owners, tenants and landlords across Mirdif.",
    ],
    faqs: [
      {
        question: "Do you offer villa maintenance contracts in Mirdif?",
        answer:
          "Yes. We offer annual villa maintenance contracts with scheduled visits for AC, plumbing, electrical and general repairs, plus one-off visits when needed.",
      },
      {
        question: "Can you maintain older villas in Mirdif?",
        answer:
          "Yes. Older villas are a large part of our work — we service ageing systems and advise when an upgrade or replacement will save money over repeated repairs.",
      },
    ],
  },
  "painting:dubai-marina": {
    title: "Painting a Dubai Marina Apartment: What to Know",
    paragraphs: [
      "Most Marina towers ask owners and tenants to notify building management before painting or maintenance work starts, and set permitted working hours and lift-booking rules. Requirements differ from tower to tower, so it is worth checking yours before you book — we plan the job around whatever your building requires.",
      "Sea air, humidity and strong sun are hard on paint in waterfront towers. Good preparation matters more than the paint itself: filling cracks, sanding and priming before the first coat is what stops paint bubbling or peeling, and moisture-resistant finishes suit bathrooms and humid rooms.",
      "Many Marina painting jobs are timed around a tenancy change, either repainting before handover or before new tenants arrive. Tell us your dates and we will schedule around them, with floors and furniture covered and the apartment left clean.",
      "Façades and common areas are managed by the tower's management, so apartment painting work focuses on interior walls, ceilings, doors and skirting.",
    ],
    faqs: [
      {
        question: "Do I need building approval to paint my Dubai Marina apartment?",
        answer:
          "Most towers ask you to notify building management before work starts and to follow set working hours, and some require contractor details or a permit. The rules differ by building, so check with yours — we will plan the job around what your tower requires.",
      },
      {
        question: "Can you repaint my Marina apartment before I move out?",
        answer:
          "Yes. Move-out painting for tenants and landlords is a common job in the Marina. Tell us your handover date and we will schedule the work to finish before it.",
      },
      {
        question: "Which paint suits Dubai Marina's sea air and humidity?",
        answer:
          "Durable, washable finishes work well for living areas, and moisture-resistant paint suits bathrooms and other humid rooms. We advise on the right finish for each room during the quotation visit.",
      },
    ],
  },
};

export function getAreaGuide(serviceSlug: string, areaSlug: string): AreaGuide | null {
  return areaGuides[`${serviceSlug}:${areaSlug}`] ?? null;
}
