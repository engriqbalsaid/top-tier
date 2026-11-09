import type { Service } from "@/types";
import { dubaiAreaList, type DubaiArea } from "./dubai-areas";
import { services } from "./services-data";

// Picks `count` items starting at an offset that depends on the area and the
// service, so each service+area page foregrounds a different part of the
// service's real content instead of repeating the same list everywhere.
export function pickForArea<T>(items: T[], count: number, service: Service, area: DubaiArea, step = 1): T[] {
  if (items.length === 0) return [];
  const areaIndex = Math.max(0, dubaiAreaList.findIndex((a) => a.slug === area.slug));
  const serviceIndex = Math.max(0, services.findIndex((s) => s.slug === service.slug));
  const start = (areaIndex * step + serviceIndex) % items.length;
  const size = Math.min(count, items.length);
  return Array.from({ length: size }, (_, i) => items[(start + i) % items.length]);
}

// Generates area-specific intro paragraphs for /services/[slug]/[area] pages so
// the area name appears naturally throughout the body copy, not just in headings.
type Translator = (text: string, params?: Record<string, string | number>) => string;

// `t`, `service` and `area` are expected to be already localised for Arabic
// pages; for English the translator is the identity function.
export function getAreaIntroParagraphs(
  service: Service,
  area: DubaiArea,
  t: Translator = (text, params) => text.replace(/\{(\w+)\}/g, (m, key) => String(params?.[key] ?? m))
): string[] {
  const label = area.alias ? `${area.name} (${area.alias})` : area.name;
  return [
    t(
      "{label} is one of Dubai's well-established communities, known for {character}. Properties in {area} need dependable {service} just like anywhere else in the city, and our technicians are familiar with the building access rules and layouts common across {area}.",
      { label, character: area.character, area: area.name, service: service.shortTitle }
    ),
    t(
      "\"{problem}\" is one of the most common calls we get from properties in {area}, and it's exactly the kind of issue our {service} service is built to catch early — before it turns into a bigger repair.",
      { problem: pickForArea(service.problems, 1, service, area)[0], area: area.name, service: service.shortTitle }
    ),
    t(
      "For {propertyType} occupants in {area}, a typical {service} job covers \"{item}\" — and our technicians check the surrounding work at the same visit.",
      {
        propertyType: area.propertyType,
        area: area.name,
        service: service.shortTitle,
        item: pickForArea(service.included, 1, service, area, 2)[0],
      }
    ),
    t(
      "If you're based in {label} and need {service}, get in touch for a free quote. We can usually schedule a visit within the same week for homes and businesses across {area}.",
      { label, service: service.shortTitle, area: area.name }
    ),
  ];
}

export interface AreaGuideFigure {
  // Shown after the paragraph with this index.
  after: number;
  src: string;
  alt: string;
  caption?: string;
}

export interface AreaGuide {
  title: string;
  // A 40 to 60 word direct answer, shown first so search and answer engines can quote it.
  quickAnswer?: string;
  paragraphs: string[];
  figures?: AreaGuideFigure[];
  faqs: { question: string; answer: string }[];
  // Replaces the template meta description for this page.
  metaDescription?: string;
}

// Hand-written, area-specific content for service+area pages that need to be
// more than the shared template. Add an entry only with facts that are true.
export const areaGuides: Record<string, AreaGuide> = {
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
      {
        question: "Who fixes the AC in a Business Bay apartment, me or building management?",
        answer:
          "The fan coil unit inside your apartment is usually the owner's or tenant's responsibility, while the chilled water supply and plant belong to the building or district cooling provider. We identify which side the fault is on and tell you who needs to act.",
      },
      {
        question: "Do you offer AC cleaning in Business Bay?",
        answer:
          "Yes, for apartments and offices. We clean filters, coils, drain trays and blowers, and clear the condensate drain.",
      },
    ],
  },
  "ac-maintenance-repair:dubai-hills-estate": {
    title: "AC Repair in Dubai Hills Estate Villas and Townhouses",
    paragraphs: [
      "Villas and townhouses in Dubai Hills Estate typically use split or ducted AC systems, with an outdoor condensing unit for each indoor unit or zone. That means more equipment to maintain than in an apartment, and outdoor units that take the full force of summer heat and dust.",
      "Common calls in Dubai Hills include rooms that cool unevenly, units tripping the breaker, water leaking from indoor units and gas (refrigerant) top-ups. Cleaning both indoor coils and outdoor condensers keeps the system efficient and lowers DEWA bills.",
      "Many Dubai Hills homes are still relatively new, so some systems may be under developer warranty. Check yours first — for anything outside warranty, we can inspect and quote.",
      "In two-storey villas the upstairs usually runs hotter, because heat rises and the roof takes the sun. If upstairs bedrooms never reach temperature, the cause is often airflow or zoning rather than a failing unit, so we check filters, ducts and thermostats in that zone before suggesting a replacement.",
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
      {
        question: "How much does AC repair cost in Dubai Hills Estate?",
        answer:
          "It depends on the fault, the type of system and the parts needed, so we inspect first and give a clear quote before any work starts.",
      },
      {
        question: "Do you offer AC cleaning in Dubai Hills Estate?",
        answer:
          "Yes. We clean filters, indoor coils, drain trays and outdoor condensers, and for ducted systems we can also clean the ducts.",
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
      {
        question: "Can you service several AC units in one visit in Al Barsha?",
        answer:
          "Yes. We can service every unit in a villa or several apartments in one visit, which suits landlords and owners with more than one property.",
      },
      {
        question: "How much does AC repair cost in Al Barsha?",
        answer:
          "It depends on the fault, the type of unit and any parts needed. We inspect first and give a clear quote before work starts.",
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
  "ac-duct-cleaning:arabian-ranches": {
    title: "AC Duct Cleaning for Arabian Ranches Villas: What to Know",
    metaDescription:
      "AC duct cleaning for Arabian Ranches villas: ducts, vents and grilles cleaned and airflow checked in every room. Free quote on WhatsApp.",
    quickAnswer:
      "AC duct cleaning in Arabian Ranches removes dust and debris from the ducts, vents and grilles of a villa's ducted AC. We open the access points, clean the ductwork and every grille, check the filter and drain, and test the airflow room by room before we leave.",
    paragraphs: [
      "A villa usually has more ductwork than an apartment: longer runs, more vents and often more than one air handling unit. Dust from the desert edge, building work nearby and everyday living all settle inside the ducts over the years. When the AC runs, some of it is blown back into the rooms.",
      "The signs are easy to spot once you know them: dark streaks or dust around the vents, a room that cools more slowly than the others, a musty smell when the AC starts, or dust returning to furniture a day or two after cleaning. None of these proves the ducts are dirty, because a blocked filter or a faulty unit can cause the same things, so we look inside before recommending anything.",
      "On the day, we open the access points, loosen the dust from the duct walls, extract it, and wash and dry the grilles and diffusers. The filter and the condensate drain are checked on the same visit, since a blocked drain is a common cause of water stains near vents. Airflow is tested at each room at the end, so you can feel the difference.",
      "How often to clean ducts depends on the house, the number of occupants and pets, and how much dust builds up. A sensible approach is to inspect first and clean only when the inspection shows dust or other problems worth fixing. Our [[AC duct cleaning service|/services/ac-duct-cleaning]] page explains what a visit includes.",
      "Many Arabian Ranches villas also have outdoor condensers and older indoor units that benefit from a service at the same time. We can combine duct cleaning with [[AC maintenance and repair in Arabian Ranches|/services/ac-maintenance-repair/arabian-ranches]] in one visit, or plan it as part of [[villa maintenance|/services/villa-maintenance/arabian-ranches]].",
    ],
    figures: [
      {
        after: 1,
        src: "/images/services/dubai/duct-cleaning-specialist-ventilation-dubai.jpg",
        alt: "Technician fitting insulated ductwork connections on an AC system",
        caption: "Ductwork is checked from the access points before any cleaning starts.",
      },
      {
        after: 2,
        src: "/images/work/ac-cleaning/ac-diffuser-removed-for-cleaning-dubai.jpg",
        alt: "Square AC diffuser panel taken down so it can be cleaned",
        caption: "Diffusers and grilles are taken down, washed and dried.",
      },
      {
        after: 4,
        src: "/images/areas/villa-community-lakeside-homes-aerial-dubai.jpg",
        alt: "Aerial view of lakeside villas in a Dubai residential community",
      },
    ],
    faqs: [
      {
        question: "Do I need duct cleaning in my Arabian Ranches villa?",
        answer:
          "Not always. The US EPA says routine duct cleaning is not usually needed, but it can be worthwhile if there is visible mould, pests in the ducts, or ducts so full of dust that it is blown into the rooms. We inspect first and tell you honestly whether cleaning will help.",
      },
      {
        question: "Do you clean the vents and grilles as well as the ducts?",
        answer:
          "Yes. Supply and return grilles and diffusers are taken down, washed and dried, and the dust behind them is removed. The filter and drain are checked at the same visit.",
      },
      {
        question: "How long does duct cleaning take for a villa?",
        answer:
          "It depends on the number of vents, the size of the system and how much dust is inside. We confirm the time when we quote, after you tell us how many rooms and units the villa has.",
      },
      {
        question: "Is duct cleaning the same as AC servicing?",
        answer:
          "No. Servicing cleans the indoor unit's filters and coils and checks gas, parts and the drain. Duct cleaning cleans the air paths between the unit and the rooms. Many villas need both, and we can do them on the same day.",
      },
      {
        question: "How do I book duct cleaning in Arabian Ranches?",
        answer:
          "Send us your area, the number of vents and a photo of a vent on WhatsApp, or use the quote form. We confirm the scope and price before work starts.",
      },
    ],
  },
  "handyman:arabian-ranches": {
    title: "Handyman in Arabian Ranches: Small Jobs, One Visit",
    metaDescription:
      "Handyman in Arabian Ranches for doors, shelves, TVs, taps, sockets and furniture assembly. Several small jobs in one visit. Free quote.",
    quickAnswer:
      "A handyman in Arabian Ranches takes care of small repair and fixing jobs in detached family villas: doors, handles, shelves, mirrors, TVs, taps, sockets and flat-pack furniture. Top Tier Technical Services groups a list of jobs into one visit and gives a clear quotation before work starts.",
    paragraphs: [
      "Detached villas with private gardens have more doors, fittings and fixtures than an apartment, so the list of small jobs builds up quickly. Handles loosen, hinges drop and shelves need moving, and no single fix justifies its own call-out.",
      "Send a list and photos on WhatsApp and we group the work into one visit, so a single technician can go through the villa room by room. Jobs that need a specialist, such as a tripping breaker or a larger plumbing fault, go to our [[electrical team|/services/electrical]] or [[plumbing team|/services/plumbing]] without you starting again.",
      "If you want regular checks as well, a handyman can be added to a [[villa maintenance|/services/villa-maintenance/arabian-ranches]] plan for the villa.",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Arabian Ranches for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Arabian Ranches?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "handyman:mirdif": {
    title: "Handyman in Mirdif: One Technician for the Whole List",
    metaDescription:
      "Handyman in Mirdif for doors, locks, shelves, TVs, taps and sockets in villas. One visit for a list of small jobs. Free quote on WhatsApp.",
    quickAnswer:
      "A handyman in Mirdif handles small repair and fixing jobs in spacious independent villas: doors, handles, locks, shelves, mirrors, TVs, taps, sockets and light fittings. Top Tier Technical Services combines a list of small jobs into one visit and gives a clear quotation before any work starts.",
    paragraphs: [
      "Mirdif's independent villas have larger plots and more rooms to look after, so small faults appear in many places at once: a sticking door in one room, a loose socket in another, a shelf that never got hung. A handyman visit is the practical way to clear them together.",
      "Tell us what needs doing and send photos, and we bring the right tools and parts for the whole list. If a job turns out to need a specialist, the same team handles it, so you do not have to book again. Our [[carpentry team|/services/carpentry]] covers bigger woodwork repairs.",
      "Landlords with a villa to let can book the same service between tenancies, together with a [[move-in and move-out check|/services/move-in-move-out-maintenance]].",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Mirdif for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Mirdif?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "handyman:jumeirah-village-circle": {
    title: "Handyman in JVC: Small Repairs for Flats and Townhouses",
    metaDescription:
      "Handyman in Jumeirah Village Circle for doors, shelves, TVs, taps, sockets and furniture assembly in flats and townhouses. Free quote.",
    quickAnswer:
      "A handyman in Jumeirah Village Circle takes care of small repair and fixing jobs in flats and townhouses: doors, handles, shelves, mirrors, TVs, taps, sockets and flat-pack furniture. Top Tier Technical Services groups jobs into one visit, coordinates access where needed and quotes before work starts.",
    paragraphs: [
      "Jumeirah Village Circle has mid-rise apartment buildings and townhouse clusters, and the small jobs are similar in both: furniture to assemble after a move, a TV or shelf to mount, a dripping tap or a loose socket. A handyman covers these without a separate trade for each.",
      "In apartment buildings, we can coordinate access with building management where the building asks for it, and plan the visit so the whole list is done at once. Bigger faults go to our [[AC team|/services/ac-maintenance-repair]], [[electrical team|/services/electrical]] or [[plumbing team|/services/plumbing]].",
      "Owners who rent a unit out can add regular handyman visits to an [[apartment maintenance|/services/apartment-maintenance]] arrangement.",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Jumeirah Village Circle for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Jumeirah Village Circle?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "handyman:dubai-marina": {
    title: "Handyman in Dubai Marina: Apartment Repairs Done Neatly",
    metaDescription:
      "Handyman in Dubai Marina for TV and shelf mounting, doors, taps, sockets and furniture assembly in apartments. Free quote on WhatsApp.",
    quickAnswer:
      "A handyman in Dubai Marina handles small repair and fixing jobs in waterfront apartments: TV and shelf mounting, doors, handles, taps, sockets, light fittings and furniture assembly. Top Tier Technical Services coordinates access with building management where needed and gives a clear quotation before work starts.",
    paragraphs: [
      "Apartment towers along the marina promenade come with their own routines: lifts to book, access to arrange and neighbours to respect. A handyman who plans the visit around those rules gets the whole list done in one go, instead of several short call-outs.",
      "Many towers ask contractors to register with building management and work within set hours, so tell us your tower and we arrange access before the visit. Mounting a TV, hanging mirrors and shelves, replacing a socket or fixing a mixer are typical jobs, and anything bigger goes to the right specialist in our team.",
      "Owners who live abroad can ask for photo updates through our [[apartment maintenance|/services/apartment-maintenance/dubai-marina]] service.",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Dubai Marina for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Dubai Marina?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "handyman:al-barsha": {
    title: "Handyman in Al Barsha: Villas and Apartments Covered",
    metaDescription:
      "Handyman in Al Barsha for doors, locks, shelves, TVs, taps and sockets in villas and apartments. Several jobs in one visit. Free quote.",
    quickAnswer:
      "A handyman in Al Barsha takes care of small repair and fixing jobs in both independent villas and low-rise apartments: doors, locks, shelves, mirrors, TVs, taps, sockets and furniture assembly. Top Tier Technical Services groups jobs into one visit and gives a clear quotation before work starts.",
    paragraphs: [
      "Al Barsha mixes independent villas with low-rise apartment buildings, so the jobs vary: a garden-side door that drags in one house, a TV to mount in a flat down the road. We plan the visit around the property you have and the list you send.",
      "Send photos on WhatsApp and we arrive with the right tools and parts. If a job needs more than a handyman, such as a failing socket circuit or a leak behind a basin, our [[electrical|/services/electrical]] and [[plumbing|/services/plumbing]] teams take over, so the repair is not left half done.",
      "For regular upkeep, a handyman can be combined with a [[maintenance contract|/maintenance-contracts]].",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Al Barsha for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Al Barsha?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "handyman:dubai-hills-estate": {
    title: "Handyman in Dubai Hills Estate: Finishing the Small Jobs",
    metaDescription:
      "Handyman in Dubai Hills Estate for shelves, TVs, doors, taps, sockets and furniture assembly in villas and townhouses. Free quote.",
    quickAnswer:
      "A handyman in Dubai Hills Estate handles small repair and fixing jobs in modern villas and townhouses: shelves, mirrors, TVs, doors, handles, taps, sockets and flat-pack furniture. Top Tier Technical Services groups the list into one visit and gives a clear quotation before work starts.",
    paragraphs: [
      "Modern homes around the golf course still end up with a list of small jobs: shelves to hang, a TV to mount, furniture to assemble, a door that needs adjusting. A handyman clears the list in one visit, so you are not waiting on several tradespeople.",
      "Send the list and photos on WhatsApp and we plan the visit, bringing the right tools and parts. Bigger jobs are passed to our own teams, for example [[carpentry|/services/carpentry]] for woodwork repairs, so the same company stays responsible.",
      "Owners can also add handyman visits to a [[villa maintenance|/services/villa-maintenance/dubai-hills-estate]] plan.",
    ],
    faqs: [
      {
        question: "Can I book a handyman in Dubai Hills Estate for one small job?",
        answer:
          "Yes. Many of our handyman jobs are single small repairs, such as a loose handle or a wall-mounted TV. Send a photo on WhatsApp and we quote before we visit.",
      },
      {
        question: "Can you do several jobs in one visit in Dubai Hills Estate?",
        answer:
          "Yes. Send us the list and we group the jobs, so one visit can cover as many as possible.",
      },
    ],
  },
  "ac-duct-cleaning:al-barsha": {
    title: "AC Duct Cleaning in Al Barsha: What to Know",
    metaDescription:
      "AC duct cleaning in Al Barsha for ducted and central AC: ducts, vents and grilles cleaned and airflow checked. Free quote on WhatsApp.",
    quickAnswer:
      "AC duct cleaning in Al Barsha removes dust and debris from the ducts, vents, grilles and diffusers of a ducted or central AC system. Top Tier Technical Services cleans the ductwork and grilles, checks the filter and drain, and tests airflow room by room. We inspect first, so cleaning is recommended only when it helps.",
    paragraphs: [
      "Al Barsha has independent villas and low-rise apartment buildings. If your home has ducted or central AC, the ducts, vents, grilles and diffusers collect dust over time, and some of it is blown back into the rooms when the AC runs.",
      "Dust or dark streaks around the vents, a stale smell when the AC starts, or one room that cools more slowly than the rest can point to dirty ducts, though a blocked filter or a faulty unit causes the same things. We look inside first, then clean the ducts, wash the grilles and diffusers, check the filter and drain, and test the airflow. See our full [[AC duct cleaning|/services/ac-duct-cleaning]] page for the details, or [[AC cleaning in Al Barsha|/services/ac-cleaning/al-barsha]] for units without ducts.",
    ],
    faqs: [
      {
        question: "Do you clean AC ducts in Al Barsha villas and apartments?",
        answer:
          "Yes, if the property has ducted or central AC. Send us a photo of a vent and the number of rooms on WhatsApp and we will confirm.",
      },
      {
        question: "Is duct cleaning the same as AC cleaning?",
        answer:
          "No. AC cleaning washes the filters, coils, blower and drain of the unit. Duct cleaning cleans the ducts, vents, grilles and diffusers that carry the air. Many properties need both.",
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
      {
        question: "How often should I service the AC in my Arabian Ranches villa?",
        answer:
          "For units that run most of the year we recommend a service every three to four months, and at least twice a year for rooms used occasionally.",
      },
      {
        question: "Can you service every AC unit in my Arabian Ranches villa in one visit?",
        answer:
          "Yes. We can service all the units in a villa in one visit, or on a regular schedule through our maintenance contracts.",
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
  "ac-maintenance-repair:downtown-dubai": {
    title: "AC Repair and Cleaning in Downtown Dubai Towers",
    paragraphs: [
      "Many Downtown towers, including those around Burj Khalifa, Dubai Mall, Old Town and South Ridge, run on district cooling, so the AC in your apartment is usually a fan coil unit (FCU) fed by the building's chilled water rather than a split unit with its own compressor. When a Downtown apartment stops cooling or smells musty, the cause is most often inside the unit: dirty filters and coils, a blocked condensate drain, a faulty thermostat or a weak fan motor.",
      "Regular AC cleaning makes the biggest difference here. A proper clean of the filters, coils, drain tray and blower restores airflow, cuts dust and odours and reduces the chance of water leaking from the unit. We recommend a clean every three to four months for apartments that run AC most of the year.",
      "Downtown buildings generally ask contractors to register with building management, book the service lift and work within set hours. Tell us your tower and floor when you book and we will arrange access before the visit.",
    ],
    faqs: [
      {
        question: "Do you offer AC cleaning in Downtown Dubai?",
        answer:
          "Yes. We clean the filters, coils, drain tray and blower of fan coil and split units in Downtown apartments and offices, and clear the condensate drain at the same time.",
      },
      {
        question: "Why is my Downtown apartment AC blowing warm air?",
        answer:
          "In district-cooled towers the usual causes are dirty filters or coils, a faulty thermostat or valve, or a weak fan in the fan coil unit. If the problem is the building's chilled water supply, we will say so, so you can raise it with building management.",
      },
      {
        question: "Which Downtown buildings do you cover?",
        answer:
          "We cover apartments, serviced residences and offices across Downtown Dubai. Tell us your building when you request a quote and we will confirm access requirements.",
      },
    ],
  },
  "ac-maintenance-repair:jumeirah-village-circle": {
    title: "AC Repair in Jumeirah Village Circle (JVC)",
    paragraphs: [
      "JVC is mostly mid-rise apartment buildings and townhouse clusters. Many apartments here have split AC units with an outdoor condenser on the balcony or roof, and townhouses may have ducted systems, so the first step on any visit is identifying which type of system you have and where the fault sits.",
      "The most common AC calls in JVC are units that run but do not cool properly, water dripping from the indoor unit, units that trip the breaker and refrigerant leaks. Many of these come back to dirty filters and coils or a blocked drain, which is why a clean and inspection often fixes the problem without major parts.",
      "Many JVC apartments are rented, and landlords and property managers often look after several units at once. We can service multiple units in the same visit and give an itemised quote for each.",
    ],
    faqs: [
      {
        question: "Who pays for AC repair in a rented JVC apartment?",
        answer:
          "It depends on your tenancy contract. Routine servicing and major repairs are sometimes split between tenant and landlord, so check yours. Either way we give an itemised quote for the work before we start.",
      },
      {
        question: "Can you service several AC units in one JVC visit?",
        answer:
          "Yes. We can service multiple units in the same apartment or across several apartments in one visit, which suits landlords and property managers.",
      },
      {
        question: "Why is water leaking from my JVC apartment AC?",
        answer:
          "The usual cause is a blocked condensate drain or a dirty drain tray, and sometimes a frozen coil from low airflow or low refrigerant. We clear the drain and check the coil to find the cause.",
      },
    ],
  },
  "ac-maintenance-repair:mirdif": {
    title: "AC Repair and Maintenance for Mirdif Villas",
    paragraphs: [
      "Mirdif is a villa community with larger plots, and many homes have several AC units: split units in bedrooms and living areas and sometimes extra units for majlis rooms, extensions or maids' rooms. More units mean more filters, coils and condensers to keep clean, and more places for a fault to start.",
      "Common AC calls in Mirdif villas are rooms that cool unevenly, gas top-ups, water leaking from indoor units, and outdoor units that run noisily or trip the breaker. We check each unit separately, so one failing unit is not mistaken for a problem with the whole villa.",
      "For owners and landlords who want to avoid breakdowns in summer, we can service every unit on a schedule and flag ageing parts early. See our maintenance contracts for scheduled visits across the year.",
    ],
    faqs: [
      {
        question: "Can you service all the AC units in my Mirdif villa in one visit?",
        answer:
          "Yes. We can service every unit in a villa in one visit, or spread the work over a few visits if the villa has many units.",
      },
      {
        question: "Why does one room in my Mirdif villa cool less than the others?",
        answer:
          "Common causes are a blocked filter or coil in that unit, low refrigerant, a faulty thermostat or a room that has been extended without enough cooling capacity. We test each cause rather than guess.",
      },
    ],
  },
  "ac-maintenance-repair:the-springs-and-the-meadows": {
    title: "AC Service and Repair in The Springs and The Meadows",
    paragraphs: [
      "The Springs and The Meadows are established townhouse and villa communities built around landscaped lakes. Many homes here have been lived in for years, so some original AC systems are ageing and need more frequent attention: gas top-ups, worn capacitors and fan motors, blocked drains and thorough coil and condenser cleaning.",
      "Outdoor units in smaller gardens and on rooftops collect dust and leaves, which lowers efficiency in summer. Cleaning the condenser along with the indoor filters and coils is one of the simplest ways to restore cooling.",
      "If a system keeps failing, we will give you an honest comparison of repairing it against replacing it, so you are not paying for repeated repairs on a unit that is near the end of its life.",
    ],
    faqs: [
      {
        question: "Do you offer AC service and repair in The Springs & The Meadows?",
        answer:
          "Yes. We service, repair and clean split and ducted AC in townhouses and villas across The Springs and The Meadows, including gas top-ups, capacitor and fan motor replacement and drain clearing.",
      },
      {
        question: "Do you offer AC cleaning in The Meadows?",
        answer:
          "Yes. We clean filters, indoor coils, drain trays and outdoor condensers, which restores airflow and reduces dust and odours.",
      },
      {
        question: "Should I repair or replace an older AC in The Springs?",
        answer:
          "If a unit needs a capacitor, fan motor or gas top-up, repair is usually worthwhile. If it needs a compressor or fails repeatedly, replacement is often better value. We advise after inspecting it.",
      },
    ],
  },
  "ac-maintenance-repair:dubai-silicon-oasis": {
    title: "AC Repair in Dubai Silicon Oasis",
    paragraphs: [
      "Dubai Silicon Oasis is a mixed community of apartment buildings and villas, so the AC systems vary from split units on balconies to ducted systems in villas. We identify the system type first, then diagnose the fault rather than assuming a gas top-up will fix it.",
      "The most common AC calls are units that run but do not cool, water leaking from the indoor unit, noisy outdoor units and units that trip the breaker. Cleaning filters, coils and drains and checking refrigerant levels fixes many of these.",
      "Building management in apartment blocks may ask contractors to register and work within set hours. Tell us your building when you book and we will arrange access before the visit.",
    ],
    faqs: [
      {
        question: "Do you repair AC in Silicon Oasis apartments and villas?",
        answer:
          "Yes. We repair and service split and ducted AC in both apartments and villas in Dubai Silicon Oasis.",
      },
      {
        question: "Why is my AC running but not cooling in Silicon Oasis?",
        answer:
          "Common causes are dirty filters or coils, low refrigerant, a failing capacitor or fan, or a dirty outdoor condenser. We inspect each one to find the cause.",
      },
    ],
  },
  "villa-maintenance:jumeirah": {
    title: "Villa Maintenance in Jumeirah",
    metaDescription:
      "Villa maintenance in Jumeirah: AC, plumbing, electrical and painting for coastal villas, with salt-air checks. Contracts or one-off visits. Free quote.",
    quickAnswer:
      "Villa maintenance in Jumeirah covers AC, plumbing, electrical, painting and general repairs for standalone coastal villas. Salt air and humidity wear outdoor AC units, exterior paint and fittings faster, so regular checks matter. Top Tier offers one-off visits and yearly contracts, with a free written quote after we inspect your villa.",
    paragraphs: [
      "Jumeirah is a coastal area of standalone villas, many of them older homes with larger plots. Salt in the air and high humidity are harder on outdoor AC condensers, metal fittings, gates and exterior paint than inland, so these are the first things we check.",
      "Older Jumeirah villas also tend to have ageing plumbing runs, water heaters and electrical boards that were never upgraded. A single walk-through of the whole villa shows what needs attention now and what can wait, so you can plan the work instead of reacting to breakdowns.",
      "We cover AC, plumbing, electrical, painting, carpentry and general repairs in one visit where possible. For the full scope, packages and typical prices, see our main [[villa maintenance in Dubai|/services/villa-maintenance]] page, or ask for a yearly contract for your Jumeirah villa.",
    ],
    faqs: [
      {
        question: "Does salt air affect villa maintenance in Jumeirah?",
        answer:
          "Yes. Coastal air and humidity corrode outdoor AC units, metal fixtures and gates faster and wear exterior paint, so we check these more closely on Jumeirah villas.",
      },
      {
        question: "Can you maintain older Jumeirah villas?",
        answer:
          "Yes. We service ageing AC, plumbing and electrical systems and tell you when a repair makes sense and when replacement will cost less over time.",
      },
    ],
  },
  "villa-maintenance:al-barari": {
    title: "Villa Maintenance in Al Barari",
    metaDescription:
      "Villa maintenance in Al Barari: careful AC, plumbing, electrical and finishing care for gated garden villas. One point of contact. Free quote.",
    quickAnswer:
      "Villa maintenance in Al Barari covers AC, plumbing, electrical, painting and general repairs for low-density gated villas set among landscaped gardens. Garden moisture, large floor plans and high-specification finishes mean careful, planned upkeep. Top Tier offers one-off visits and yearly contracts, with a free written quote after we inspect your villa.",
    paragraphs: [
      "Al Barari is a low-density community of gated villas set among landscaped gardens. Garden irrigation and extra moisture around the property make it worth checking exterior walls, sealants, drainage and outdoor fittings more often than in a drier setting.",
      "Many villas here are large and finished to a high specification, with several AC zones, long plumbing runs and finishes that are costly to replace. We protect floors and furniture throughout each visit and keep a record of the work done.",
      "One team can cover AC, plumbing, electrical, painting and joinery together. See our main [[villa maintenance in Dubai|/services/villa-maintenance]] page for what is included and typical contract prices, or ask for a yearly plan for your Al Barari villa.",
    ],
    faqs: [
      {
        question: "Do you maintain large villas in Al Barari?",
        answer:
          "Yes. We look after larger, high-specification villas with protected floors and furniture, one point of contact and a written record of every visit.",
      },
      {
        question: "Can you set up a yearly contract for an Al Barari villa?",
        answer:
          "Yes. We agree the trades, visit schedule and price in a written quotation before you commit.",
      },
    ],
  },
  "villa-maintenance:motor-city": {
    title: "Villa Maintenance in Motor City",
    metaDescription:
      "Villa and townhouse maintenance in Motor City: AC, plumbing, electrical and painting by one team. Contracts or one-off visits. Free quote.",
    quickAnswer:
      "Villa and townhouse maintenance in Motor City covers AC, plumbing, electrical, painting and general repairs. Homes here often have several AC units and outdoor condensers exposed to dust and sun, so servicing is the usual starting point. Top Tier offers one-off visits and yearly contracts, with a free written quote after we inspect your home.",
    paragraphs: [
      "Motor City is a community around the Dubai Autodrome, with townhouses and villa-style homes as well as apartment buildings. Multi-storey homes usually run hotter upstairs, so maintenance here often starts with the AC: filters, ducts, thermostats and outdoor condensers.",
      "Outdoor units and exterior walls collect dust and take the full sun, and plumbing, water heaters and electrical boards are easier and cheaper to look after before small faults appear.",
      "We cover AC, plumbing, electrical, painting and general repairs in one visit where possible, for owners, tenants and landlords. For packages and typical prices, see our main [[villa maintenance in Dubai|/services/villa-maintenance]] page.",
    ],
    faqs: [
      {
        question: "Do you maintain townhouses as well as villas in Motor City?",
        answer:
          "Yes. We maintain villas and townhouses across Motor City, either as one-off visits or on a regular schedule.",
      },
      {
        question: "Why is the upstairs of my Motor City home so hot?",
        answer:
          "Upper floors in multi-storey homes run hotter, and a dirty filter, blocked drain or weak condenser makes it worse. We check the whole AC system before suggesting any repair.",
      },
    ],
  },
  "villa-maintenance:damac-hills": {
    title: "Villa Maintenance in Damac Hills",
    metaDescription:
      "Villa maintenance in Damac Hills: AC, plumbing, electrical and painting for villas and townhouses by one team. Contracts or one-off visits. Free quote.",
    quickAnswer:
      "Villa maintenance in Damac Hills covers AC, plumbing, electrical, painting and general repairs for villas and townhouses around the golf course. Several AC units, outdoor condensers and exterior paint are the usual focus. Top Tier offers one-off visits and yearly contracts, with a free written quote after we inspect your home.",
    paragraphs: [
      "Damac Hills is a community of villas, townhouses and apartments around a golf course. Larger villas here often run more than one AC system and more than one water heater, so a single inspection across the whole home is the quickest way to see what needs attention first.",
      "Outdoor AC units and exterior paint are exposed to sun and dust, and gardens and terraces add drainage and fittings to check. We cover AC, plumbing, electrical, painting and general repairs in one visit where possible.",
      "See our main [[villa maintenance in Dubai|/services/villa-maintenance]] page for what a contract includes and typical prices, or ask us for a yearly plan for your Damac Hills home.",
    ],
    faqs: [
      {
        question: "Do you offer villa maintenance contracts in Damac Hills?",
        answer:
          "Yes. We offer yearly contracts with scheduled visits for AC, plumbing, electrical and general repairs, plus one-off visits when needed.",
      },
      {
        question: "Can you check the whole villa in one visit?",
        answer:
          "Yes. We walk the villa room by room and outside, list what needs repair now and what can wait, and quote it together.",
      },
    ],
  },
  "villa-maintenance:palm-jumeirah": {
    title: "Villa Maintenance on Palm Jumeirah",
    metaDescription:
      "Villa maintenance on Palm Jumeirah: AC, plumbing, electrical and painting for beachfront villas, with salt-air checks. Contracts or one-off visits. Free quote.",
    quickAnswer:
      "Villa maintenance on Palm Jumeirah covers AC, plumbing, electrical, painting and general repairs for beachfront villas. Sea air and humidity wear outdoor AC units, metal fittings and exterior paint faster, so regular checks matter. Top Tier offers one-off visits and yearly contracts, with a free written quote after we inspect your villa.",
    paragraphs: [
      "Palm Jumeirah villas sit on a palm-shaped island, so sea air, salt and humidity are part of everyday upkeep. Outdoor AC condensers, metal fittings, sliding doors and exterior paint are the first things to show wear, and the ones we check most closely.",
      "Many villas here are large, with several AC zones and long plumbing runs. A planned schedule catches small leaks and ageing units before a summer breakdown, and we keep a record of every visit.",
      "We cover AC, plumbing, electrical, painting and general repairs in one visit where possible. For packages and typical prices, see our main [[villa maintenance in Dubai|/services/villa-maintenance]] page, or ask for a yearly contract for your Palm Jumeirah villa.",
    ],
    faqs: [
      {
        question: "Does sea air affect villas on Palm Jumeirah?",
        answer:
          "Yes. Salt and humidity corrode outdoor AC units and metal fittings faster and wear exterior paint, so we check these more closely on Palm Jumeirah villas.",
      },
      {
        question: "Can you set up a yearly contract for a Palm Jumeirah villa?",
        answer:
          "Yes. We agree the trades, visit schedule and price in a written quotation before you commit.",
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
  "villa-maintenance:arabian-ranches": {
    title: "Villa Maintenance in Arabian Ranches",
    paragraphs: [
      "Arabian Ranches is one of Dubai's older villa communities, so many homes now have ageing AC units, water heaters and pumps that fail one after another. A single inspection across the whole villa shows which of these need attention first, instead of finding out one breakdown at a time.",
      "Gardens and outdoor units collect sand and leaves, and exterior paint and sealants take the full force of the sun. Arabian Ranches villa maintenance therefore leans on outdoor AC condensers, exterior walls and plumbing runs as much as on the rooms inside.",
      "For owners and landlords we can cover AC, plumbing, electrical, painting and general repairs in one visit, or set up a regular schedule through a maintenance contract.",
    ],
    faqs: [
      {
        question: "Do you offer villa maintenance contracts in Arabian Ranches?",
        answer:
          "Yes. Arabian Ranches villa owners and landlords can choose the trades to cover, with scheduled visits through the year and a single point of contact.",
      },
      {
        question: "Can you check an older Arabian Ranches villa from top to bottom?",
        answer:
          "Yes. We walk the villa room by room and outside, list what needs repair now and what can wait, and quote it together so you can plan the work.",
      },
    ],
  },
  "villa-maintenance:dubai-hills-estate": {
    title: "Villa Maintenance in Dubai Hills Estate",
    paragraphs: [
      "Many Dubai Hills Estate villas and townhouses are still relatively new, so some systems may be under developer warranty. Check your warranty first; for anything outside it, or for routine upkeep between warranty visits, our team can inspect and quote.",
      "Two-storey homes here usually run hotter upstairs, so villa maintenance in Dubai Hills often starts with the AC: filters, ducts, thermostats and condensers, checked alongside electrical and plumbing in the same visit.",
      "Newer villas still benefit from regular checks. Water heaters, drainage and exterior seals are easier and cheaper to look after before small faults appear.",
    ],
    faqs: [
      {
        question: "Should I use my developer warranty or a maintenance company in Dubai Hills?",
        answer:
          "Use the warranty for anything it covers. For faults outside it, routine servicing or work you want done on your schedule, we can inspect and give a written quote.",
      },
      {
        question: "Do you maintain townhouses as well as villas in Dubai Hills Estate?",
        answer:
          "Yes. We maintain villas and townhouses across Dubai Hills Estate, either as one-off visits or on a regular schedule.",
      },
    ],
  },
  "villa-maintenance:emirates-hills": {
    title: "Villa Maintenance in Emirates Hills",
    paragraphs: [
      "Emirates Hills mansions are large, multi-storey homes that often run several ducted AC systems, each with its own outdoor unit, plus multiple water heaters and long plumbing runs. At that scale a planned maintenance schedule matters more than reacting to faults.",
      "We look after AC, plumbing, electrical, painting and joinery together, flag ageing components before they fail in summer, and keep a record of work done so the next visit starts from the facts.",
      "Visits are arranged around the household and any estate access rules, and floors, furniture and finishes are protected throughout.",
    ],
    faqs: [
      {
        question: "Do you maintain large and luxury villas in Emirates Hills?",
        answer:
          "Yes. We look after larger, high-specification homes with careful workmanship, protected floors and furniture, and one point of contact for every trade.",
      },
      {
        question: "Can I get a yearly maintenance contract for an Emirates Hills villa?",
        answer:
          "Yes. For large villas we recommend a contract with scheduled visits through the year and priority response if something fails; the scope and price are set out before you sign.",
      },
    ],
  },
  "villa-maintenance:the-springs-and-the-meadows": {
    title: "Villa Maintenance in The Springs and The Meadows",
    paragraphs: [
      "The Springs and The Meadows are established townhouse and villa communities built around landscaped lakes. Many homes have been lived in for years, so original AC units, water heaters, pumps and paintwork are reaching the point where repeated repairs cost more than planned upkeep.",
      "Smaller gardens and rooftops put outdoor AC units close to dust and leaves, and exterior paint and sealants wear with the sun. A seasonal check of these keeps small faults from becoming larger repairs.",
      "We cover AC, plumbing, electrical, painting and general repairs for owners, tenants and landlords, and give an honest view on when repairing is better value than replacing.",
    ],
    faqs: [
      {
        question: "Do you maintain townhouses in The Springs and The Meadows?",
        answer:
          "Yes. We maintain townhouses and villas across The Springs and The Meadows, with one-off visits or regular scheduled checks.",
      },
      {
        question: "Can you prepare a villa in The Springs for new tenants?",
        answer:
          "Yes. We carry out move-in and move-out checks, repairs and touch-up painting so the villa is ready before the tenancy starts.",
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
  "swimming-pool-maintenance:dubai-hills-estate": {
    title: "Swimming Pool Repair and Maintenance in Dubai Hills Estate",
    paragraphs: [
      "A villa pool in Dubai Hills Estate stays clear and safe only with regular attention. Our pool service covers skimming, brushing, vacuuming, testing and balancing the water, and pump and filter checks, so small problems are caught before they turn into a green pool or a failed pump.",
      "If something is already wrong, such as a noisy or leaking pump, water that isn't circulating, or cloudy or green water, tell us what you see and we will diagnose it first and quote before any work starts.",
      "For problems with the pool shell, tiles or finishes, describe what you see when you contact us and we will confirm whether it is something we can handle before you commit to a visit.",
    ],
    faqs: [
      {
        question: "Do you offer swimming pool repair in Dubai Hills Estate?",
        answer:
          "Yes, for the faults our pool service covers: pump and filter problems, circulation issues and cloudy or green water. We diagnose first and quote before any work. For shell, tile or finish problems, contact us with details and we will confirm whether we can help.",
      },
      {
        question: "How often should a villa pool in Dubai Hills Estate be serviced?",
        answer:
          "Dubai Municipality's private pool guidelines ask owners to test pH, chlorine and temperature every day before use. Many owners arrange regular visits for cleaning, water balancing and equipment checks, and keep up the daily tests in between.",
      },
    ],
  },
  "swimming-pool-maintenance:jumeirah": {
    title: "Swimming Pool Repair and Maintenance in Jumeirah",
    paragraphs: [
      "Villa pools across Jumeirah face the same demands as any pool in Dubai: sun that uses up chlorine, dust and debris in the skimmers, and warm water that lets algae take hold quickly. Regular cleaning, water testing and balancing, and pump and filter checks keep the water clear.",
      "If your pool already has a fault, such as a pump that is noisy or leaking, poor circulation, or green or cloudy water, we diagnose the cause first and quote before any work starts.",
    ],
    faqs: [
      {
        question: "Do you offer swimming pool repair in Jumeirah, including Jumeirah Bay Island?",
        answer:
          "Yes, we look after villa pools across Jumeirah, covering pump and filter faults, circulation problems and cloudy or green water, as well as regular cleaning and water balancing. If your villa is on Jumeirah Bay Island, tell us when you book so we can arrange access.",
      },
    ],
  },
  "leak-detection:jumeirah": {
    title: "Leak Detection in Jumeirah Villas and Apartments",
    paragraphs: [
      "A leak in a villa or apartment that is empty or rented out can go unnoticed until it stains a ceiling or raises the water bill. We trace the source of the leak, repair leaking pipes, fittings, valves and drains, and advise on any waterproofing or ceiling repair that is needed.",
      "If you are away, our owner inspections check an empty or rented home on a schedule you choose, looking for leaks, AC and electrical problems and damp, and send you photos and a short report.",
    ],
    faqs: [
      {
        question: "Is there a service that checks my Jumeirah villa for leaks while I am away?",
        answer:
          "Yes. Our owner inspections check an empty or rented home on a schedule you choose, looking for leaks, AC and electrical problems and damp, and send you photos and a short report. If we find a leak we trace the source, quote before any work and repair it.",
      },
    ],
  },
  "leak-detection:palm-jumeirah": {
    title: "Leak Detection on Palm Jumeirah",
    paragraphs: [
      "A leak in a Palm Jumeirah villa or apartment that is empty while you are away can go unnoticed until it stains a ceiling or raises the water bill. We trace the source of the leak, repair leaking pipes, fittings, valves and drains, and advise on any waterproofing or ceiling repair that is needed.",
      "If you travel often, our owner inspections check an empty or rented home on a schedule you choose, looking for leaks, AC and electrical problems and damp, and send you photos and a short report.",
    ],
    faqs: [
      {
        question: "Is there a service that checks my Palm Jumeirah villa for leaks while I am away?",
        answer:
          "Yes. Our owner inspections check an empty or rented home on a schedule you choose, looking for leaks, AC and electrical problems and damp, and send you photos and a short report. If we find a leak we trace the source, quote before any work and repair it.",
      },
    ],
  },
};

export function getAreaGuide(serviceSlug: string, areaSlug: string): AreaGuide | null {
  return areaGuides[`${serviceSlug}:${areaSlug}`] ?? null;
}
