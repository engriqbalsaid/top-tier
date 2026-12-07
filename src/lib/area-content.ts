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
  // Replaces the template title (keep it under ~49 characters: " | Top Tier" is appended).
  // Use it when Search Console shows the page ranking for a wording the template misses.
  metaTitle?: string;
}

// Hand-written, area-specific content for service+area pages that need to be
// more than the shared template. Add an entry only with facts that are true.
export const areaGuides: Record<string, AreaGuide> = {
  "ac-maintenance-repair:dubai-marina": {
    title: "AC Repair in Dubai Marina: What to Know",
    metaDescription:
      "AC repair in Dubai Marina for district-cooled towers: fan coil units, thermostats, drain leaks and AC cleaning, with building access arranged. Free quote.",
    paragraphs: [
      "A district cooling plant cools most Marina towers, so your apartment has fan coil units (FCUs) fed with chilled water from the building instead of split units with their own compressors. When a Marina apartment stops cooling, the cause is usually inside the unit: clogged filters, a dirty coil, a blocked condensate drain, a faulty thermostat or a fan motor. We can service and repair all of these in the apartment.",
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
      "Business Bay towers are largely on district cooling: each apartment or office floor has fan coil units (FCUs) that take chilled water from the building, with no compressor of their own. Most Business Bay AC calls come down to the indoor side: filters, coils, thermostats, drain lines and fan motors in the fan coil units of apartments and office floors.",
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
    metaDescription:
      "AC maintenance and repair for Emirates Hills villas: each ducted system serviced in turn, coils, drains and gas checked, and contracts with priority response.",
    paragraphs: [
      "Emirates Hills mansions are large, multi-storey homes that often run several ducted AC systems, each with its own outdoor unit. With that much equipment, a planned maintenance schedule matters more than one-off repairs.",
      "We service each system in turn: filters, coils, drain lines, refrigerant levels and condensers, and flag ageing components before they fail in the middle of summer. Duct and coil cleaning also helps with dust and air quality in large homes.",
      "We arrange visits around the household's schedule and any estate access rules, and keep work areas clean and protected throughout.",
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
      "Central or district cooling generally serves JBR's residential blocks, so the AC you control in your flat is a fan coil unit (FCU) running on chilled water rather than a split system. When a JBR apartment stops cooling, the problem is usually the fan coil unit, its filters and coil, the drain line or the thermostat.",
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
      "The signs are easy to spot once you know them: dark streaks or dust around the vents, a room that cools more slowly than the others, a musty smell when the AC starts, or dust returning to furniture a day or two after cleaning. None of these proves the ducts are dirty, because a blocked filter or a faulty unit can cause the same things. We look inside before recommending anything.",
      "On the day, we open the access points, loosen the dust from the duct walls, extract it, and wash and dry the grilles and diffusers. The filter and the condensate drain are checked on the same visit, since a blocked drain is a common cause of water stains near vents. Airflow is tested at each room at the end, so you can feel the difference.",
      "How often to clean ducts depends on the house, the number of occupants and pets, and how much dust builds up. A sensible approach is to inspect first and clean only when the inspection shows dust or other problems worth fixing. Our [[AC duct cleaning service|/services/ac-duct-cleaning]] page explains what a visit includes.",
      "Many Arabian Ranches villas also have outdoor condensers and older indoor units that benefit from a service at the same time. We can combine duct cleaning with [[AC maintenance and repair in Arabian Ranches|/services/ac-maintenance-repair/arabian-ranches]] in one visit, or plan it as part of [[villa maintenance|/services/villa-maintenance/arabian-ranches]].",
    ],
    figures: [
      {
        after: 1,
        src: "/images/services/dubai/duct-cleaning-specialist-ventilation-dubai.jpg",
        alt: "Technician fitting insulated ductwork connections on an AC system",
        caption: "We check the ductwork from the access points before any cleaning starts.",
      },
      {
        after: 2,
        src: "/images/work/ac-cleaning/ac-diffuser-removed-for-cleaning-dubai.jpg",
        alt: "Square AC diffuser panel taken down so it can be cleaned",
        caption: "We take down, wash and dry the diffusers and grilles.",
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
          "Yes. We take down, wash and dry the supply and return grilles and diffusers, and remove the dust behind them. We check the filter and drain on the same visit.",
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
      "For regular checks of the whole villa, see [[villa maintenance in Arabian Ranches|/services/villa-maintenance/arabian-ranches]]; handyman jobs can be added to the same plan.",
    ],
    faqs: [
      {
        question: "Can a handyman fix garden gates and outdoor fittings in Arabian Ranches?",
        answer:
          "Yes, for small repairs such as gate latches, hinges, outdoor light fittings and loose fixings. Larger metalwork or landscaping goes to the right specialist, and we tell you if so.",
      },
      {
        question: "Is it worth booking a handyman before handing back a rented Ranches villa?",
        answer:
          "Often, yes. Filling holes, refitting handles, fixing doors and replacing missing fittings before the inspection helps avoid deductions from the deposit.",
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
        question: "Can a handyman repair older fittings in a Mirdif villa?",
        answer:
          "Yes. Many Mirdif villas still have original doors, handles and fittings. We repair what can be saved and replace what cannot with a close match.",
      },
      {
        question: "Can one handyman handle a long list in a large Mirdif villa?",
        answer:
          "Yes. Send the list with photos and we estimate the time, so a single technician can work through the villa in one visit, or two if the list is long.",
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
        question: "Can a handyman help me settle into a new JVC apartment?",
        answer:
          "Yes. Common move-in jobs in JVC are mounting TVs, hanging curtains and mirrors, assembling furniture and adjusting doors that rub after handover. Send the list and we plan one visit.",
      },
      {
        question: "Do you work in JVC townhouses as well as apartments?",
        answer:
          "Yes. Townhouses add jobs like garden gates, outdoor lights and shelving in storage rooms, and we cover those on the same visit.",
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
        question: "Can a handyman drill into the walls of my Dubai Marina apartment?",
        answer:
          "Usually, yes. Many Marina towers have concrete or block walls with some gypsum partitions, so we check what the wall is made of and use the right fixings. Some buildings restrict drilling hours, so we book the visit within them.",
      },
      {
        question: "Do I need building approval for handyman work in a Marina tower?",
        answer:
          "Small jobs inside the apartment rarely need approval, but most towers ask contractors to register at reception. Tell us your tower when you book and we arrange it.",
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
        question: "Do you take handyman jobs in both Al Barsha villas and apartments?",
        answer:
          "Yes. Villa jobs tend to be more varied, while apartment jobs are often about wear: loose handles, dripping taps, blinds and cabinet doors. We cover both.",
      },
      {
        question: "Can a handyman get my Al Barsha flat ready for a new tenant?",
        answer:
          "Yes. We go through the flat fixing handles, hinges, taps, blinds and fittings so it is ready to let, and send photos when it is done.",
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
        question: "Can you mount a TV on the walls in a new Dubai Hills home?",
        answer:
          "Yes. We check whether the wall is block or gypsum before drilling, use fixings rated for the TV and bracket, and can hide cables where the wall allows.",
      },
      {
        question: "Do you assemble furniture for new Dubai Hills homes?",
        answer:
          "Yes. We assemble flat-pack beds, wardrobes, desks and shelving, and fix tall furniture to the wall so it cannot tip.",
      },
    ],
  },
  "ac-duct-cleaning:al-barsha": {
    title: "AC Duct Cleaning in Al Barsha: What to Know",
    metaDescription:
      "AC duct cleaning in Al Barsha for ducted and central AC: ducts, vents and grilles cleaned and airflow checked. Free quote on WhatsApp.",
    quickAnswer:
      "AC duct cleaning in Al Barsha removes dust and debris from the ducts, vents, grilles and diffusers of a ducted or central AC system. Top Tier Technical Services cleans the ductwork and grilles, checks the filter and drain, and tests airflow room by room. We inspect first and recommend cleaning only when it helps.",
    paragraphs: [
      "Al Barsha has independent villas and low-rise apartment buildings. If your home has ducted or central AC, the ducts, vents, grilles and diffusers collect dust over time, and some of it is blown back into the rooms when the AC runs.",
      "Dust or dark streaks around the vents, a stale smell when the AC starts, or one room that cools more slowly than the rest can point to dirty ducts. A blocked filter or a faulty unit can cause the same signs, though. We look inside first, then clean the ducts, wash the grilles and diffusers, check the filter and drain, and test the airflow. See our full [[AC duct cleaning|/services/ac-duct-cleaning]] page for the details, or [[AC cleaning|/services/ac-cleaning]] for units without ducts.",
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
      "AC is usually the first item on a wider plan for an older Ranches villa; see [[villa maintenance in Arabian Ranches|/services/villa-maintenance/arabian-ranches]] for plumbing, electrical and painting in the same visit.",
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
      "In most JLT towers, cooling comes from a district cooling network and reaches each flat through fan coil units (FCUs); there is no outdoor unit or compressor belonging to the apartment. JLT has a mix of residential and office towers, and in both, most AC problems are found in the fan coil units, thermostats and drain lines.",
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
  "ac-maintenance-repair:jumeirah-village-circle": {
    title: "AC Repair in Jumeirah Village Circle (JVC)",
    paragraphs: [
      "JVC is mostly mid-rise apartment buildings and townhouse clusters. Many apartments here have split AC units with an outdoor condenser on the balcony or roof, and townhouses may have ducted systems, so the first step on any visit is identifying which type of system you have and where the fault sits.",
      "The most common AC calls in JVC are units that run but do not cool properly, water dripping from the indoor unit, units that trip the breaker and refrigerant leaks. Many of these come back to dirty filters and coils or a blocked drain, which is why a clean and inspection often fixes the problem without major parts.",
      "Many JVC apartments are rented, and landlords and property managers often look after several units at once. We can service multiple units in the same visit and give an itemised quote for each.",
      "For what a cleaning visit covers and how to prepare an apartment or townhouse, read our guide to [[AC cleaning in JVC|/blog/ac-cleaning-in-jvc-dubai]].",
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
          "Common causes are a blocked filter or coil in that unit, low refrigerant, a faulty thermostat or a room extended without enough cooling capacity. We test each cause rather than guess.",
      },
    ],
  },
  "ac-maintenance-repair:the-springs-and-the-meadows": {
    title: "AC Service and Repair in The Springs and The Meadows",
    paragraphs: [
      "The Springs and The Meadows are established townhouse and villa communities around landscaped lakes. Families have lived in many homes here for years, so some original AC systems are ageing and need more frequent attention: gas top-ups, worn capacitors and fan motors, blocked drains, and thorough coil and condenser cleaning.",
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
      "Villa maintenance in Al Barari covers AC, plumbing, electrical, painting and general repairs for low-density gated villas set among landscaped gardens. Garden moisture, large floor plans and high-specification finishes mean careful, planned upkeep. You can book a single visit or a yearly contract, and the quote follows an inspection of the villa and its gardens.",
    paragraphs: [
      "Al Barari is a low-density community of gated villas set among landscaped gardens. Garden irrigation and extra moisture around the property make it worth checking exterior walls, sealants, drainage and outdoor fittings more often than in a drier setting.",
      "Many villas here are large and finished to a high specification, with several AC zones, long plumbing runs and finishes that are costly to replace. We protect floors and furniture throughout each visit and keep a record of the work done.",
      "One team can cover AC, plumbing, electrical, painting and joinery together. See our main [[villa maintenance in Dubai|/services/villa-maintenance]] page for what a contract includes and typical prices, or ask for a yearly plan for your Al Barari villa.",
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
      "Villa and townhouse maintenance in Motor City covers AC, plumbing, electrical, painting and general repairs. Homes here often have several AC units and outdoor condensers exposed to dust and sun, so servicing is the usual starting point. Motor City owners and landlords can book one visit or a yearly contract, quoted in writing once we have inspected the home.",
    paragraphs: [
      "Motor City is a community around the Dubai Autodrome, with townhouses and villa-style homes as well as apartment buildings. Multi-storey homes usually run hotter upstairs, so maintenance here often starts with the AC: filters, ducts, thermostats and outdoor condensers.",
      "Outdoor units and exterior walls collect dust and take the full sun, and plumbing, water heaters and electrical boards are easier and cheaper to look after before small faults appear.",
      "One visit can cover AC, plumbing, electrical and small repairs together, whether you own, rent or let the home. For packages and typical prices, see our main [[villa maintenance in Dubai|/services/villa-maintenance]] page.",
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
      "Sun and dust hit outdoor AC units and exterior paint, and gardens and terraces add drainage and fittings to check. We can line up several trades for the same day, so we don't disturb a DAMAC Hills home repeatedly.",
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
      "Villa maintenance on Palm Jumeirah: AC, plumbing, electrical and painting for beachfront villas, with salt-air checks. Contracts or one-off. Free quote.",
    quickAnswer:
      "Villa maintenance on Palm Jumeirah covers AC, plumbing, electrical, painting and general repairs for beachfront villas. Sea air and humidity wear outdoor AC units, metal fittings and exterior paint faster, so regular checks matter. Frond villa owners can choose a one-off visit or a yearly plan, priced in writing after we have seen the property.",
    paragraphs: [
      "Palm Jumeirah villas sit on a palm-shaped island, so sea air, salt and humidity are part of everyday upkeep. Outdoor AC condensers, metal fittings, sliding doors and exterior paint are the first things to show wear, and the ones we check most closely.",
      "Many villas here are large, with several AC zones and long plumbing runs. A planned schedule catches small leaks and ageing units before a summer breakdown, and we keep a record of every visit.",
      "We build a Palm plan around two things: salt air and empty periods. For packages and typical prices, see our main [[villa maintenance in Dubai|/services/villa-maintenance]] page, or ask for a yearly contract for your Palm Jumeirah villa.",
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
          "Yes. The quotation sets out the trades included and how often we visit, so you know what you are paying for.",
      },
    ],
  },
  "villa-maintenance:mirdif": {
    title: "Villa Maintenance in Mirdif",
    metaDescription:
      "Villa maintenance in Mirdif for large, established villas: AC servicing, plumbing, electrical, painting and pool care, one-off or yearly. Free quote.",
    quickAnswer:
      "Villa maintenance in Mirdif looks after the area's spacious independent villas, many of them well established: AC servicing and repairs, plumbing and electrical faults, painting and general repairs, with gardens and pools on larger plots. Book a one-off visit or a planned yearly schedule, quoted in writing after an inspection.",
    paragraphs: [
      "Mirdif is an established family area of villas and townhouses, many of them older than homes in newer communities. Older villas tend to need more regular attention: ageing AC units, water heaters and pumps, plumbing leaks, electrical upgrades and repainting.",
      "Because many Mirdif villas are larger family homes with gardens, outdoor AC units, boundary walls and exterior paint take a beating from sun and sand. A planned maintenance schedule catches small problems before they become expensive repairs.",
      "We cover AC, plumbing, electrical, painting and general repairs in one visit where possible, for owners, tenants and landlords across Mirdif.",
      "If you would rather have one team keep the whole villa in order, our [[professional villa maintenance services|/services/villa-maintenance]] cover planned visits and yearly contracts across Dubai, and Mirdif pool owners can add [[pool maintenance in Mirdif|/services/swimming-pool-maintenance/mirdif]] to the same plan.",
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
    metaDescription:
      "Villa maintenance in Arabian Ranches: AC, plumbing, electrical, painting and pool care for family villas on the desert edge. Yearly or one-off visits.",
    quickAnswer:
      "Villa maintenance in Arabian Ranches covers the community's detached family villas: AC servicing before summer, plumbing and electrical repairs, painting, and the dust and sand that come with living on the edge of the desert. You can book single visits or a yearly plan, priced in writing after we inspect the villa.",
    paragraphs: [
      "Arabian Ranches is one of Dubai's older villa communities, so many homes now have ageing AC units, water heaters and pumps that fail one after another. A single inspection across the whole villa shows which of these need attention first, instead of finding out one breakdown at a time.",
      "Gardens and outdoor units collect sand and leaves, and exterior paint and sealants take the full force of the sun. Arabian Ranches villa maintenance therefore leans on outdoor AC condensers, exterior walls and plumbing runs as much as on the rooms inside.",
      "For owners and landlords we can cover AC, plumbing, electrical, painting and general repairs in one visit, or set up a regular schedule through a maintenance contract.",
      "For the wider picture, our [[villa maintenance and repair services|/services/villa-maintenance]] explain contracts and typical prices. Ranches owners often combine a service with [[AC duct cleaning in Arabian Ranches|/services/ac-duct-cleaning/arabian-ranches]] or [[pool maintenance in Arabian Ranches|/services/swimming-pool-maintenance/arabian-ranches]].",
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
      {
        question: "Which parts of Arabian Ranches do you cover?",
        answer:
          "All of Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3. In the original Ranches that includes Alvorada, Savannah, Mirador, Saheel, Al Reem and Palmera, and in Ranches 2 it includes Rosa, Rasha, Yasmin, Samara, Lila and Casa.",
      },
    ],
  },
  "villa-maintenance:dubai-hills-estate": {
    title: "Villa Maintenance in Dubai Hills Estate",
    metaDescription:
      "Villa maintenance in Dubai Hills Estate for newer villas and townhouses: AC, plumbing, electrical, snagging and painting, one-off or yearly. Free quote.",
    quickAnswer:
      "Villa maintenance in Dubai Hills Estate looks after the community's newer villas and townhouses: AC servicing, plumbing and electrical faults, snagging items that appear after handover, and painting. Book a one-off visit or a yearly plan, quoted in writing after an inspection; check first whether anything is still under developer warranty.",
    paragraphs: [
      "Many Dubai Hills Estate villas and townhouses are still relatively new, so some systems may be under developer warranty. Check your warranty first; for anything outside it, or for routine upkeep between warranty visits, our team can inspect and quote.",
      "Two-storey homes here usually run hotter upstairs, so villa maintenance in Dubai Hills often starts with the AC: filters, ducts, thermostats and condensers, checked alongside electrical and plumbing in the same visit.",
      "Newer villas still benefit from regular checks. Water heaters, drainage and exterior seals are easier and cheaper to look after before small faults appear.",
      "Our main page on [[villa maintenance across Dubai|/services/villa-maintenance]] sets out contracts and typical prices. In Dubai Hills, owners often add [[AC duct cleaning in Dubai Hills Estate|/services/ac-duct-cleaning/dubai-hills-estate]] after handover, or [[pool repair in Dubai Hills|/services/swimming-pool-maintenance/dubai-hills-estate]] for a private pool.",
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
    metaDescription:
      "Villa maintenance in Emirates Hills for large luxury villas: planned AC, plumbing, electrical and finishing care, coordinated with staff. Quote first.",
    quickAnswer:
      "Villa maintenance in Emirates Hills is planned care for large luxury villas: AC systems with several zones, plumbing and electrical work, high-end finishes and pools, scheduled around the household and its staff. We inspect first and set out the scope, visit plan and price in writing before any contract starts.",
    paragraphs: [
      "Emirates Hills mansions are large, multi-storey homes that often run several ducted AC systems, each with its own outdoor unit, plus multiple water heaters and long plumbing runs. At that scale a planned maintenance schedule matters more than reacting to faults.",
      "We look after AC, plumbing, electrical, painting and joinery together, flag ageing components before they fail in summer, and keep a record of work done so the next visit starts from the facts.",
      "We arrange visits around the household and any estate access rules, and protect floors, furniture and finishes throughout.",
      "Our page on [[complete villa maintenance|/services/villa-maintenance]] explains how contracts work and what they cover. Emirates Hills owners can also book [[AC service in Emirates Hills|/services/ac-maintenance-repair/emirates-hills]] and [[swimming pool maintenance in Emirates Hills|/services/swimming-pool-maintenance/emirates-hills]] from the same team.",
      "Emirates Hills is the gated community of large private villas around the Montgomerie golf course, next to The Springs, The Meadows and Jumeirah Lake Towers. It is not the same as the newer Dubai Hills Estate, which has its own [[villa maintenance page|/services/villa-maintenance/dubai-hills-estate]].",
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
          "Yes. For large villas, we recommend a contract with scheduled visits through the year and priority response if something fails. We set out the scope and price before you sign.",
      },
      {
        question: "Can you look after an Emirates Hills villa while the owner is abroad?",
        answer:
          "Yes. We agree a visit plan with the owner or property manager, work with the household staff on site, and send a short report with photos after each visit.",
      },
    ],
  },
  "villa-maintenance:the-springs-and-the-meadows": {
    title: "Villa Maintenance in The Springs and The Meadows",
    metaDescription:
      "Villa maintenance in The Springs and The Meadows: AC, water heaters, plumbing, electrical and painting for established townhouses and villas. Free quote.",
    quickAnswer:
      "Villa maintenance in The Springs and The Meadows looks after established townhouses and villas, many with original AC units, water heaters and pumps that now need planned care rather than repeated repairs. We cover AC, plumbing, electrical and painting, as one-off visits or a yearly plan quoted after an inspection.",
    paragraphs: [
      "Homes in The Springs and The Meadows date from the early 2000s onwards and sit around the communities' lakes and parks. Many homes have been lived in for years, so original AC units, water heaters, pumps and paintwork are reaching the point where repeated repairs cost more than planned upkeep.",
      "Smaller gardens and rooftops put outdoor AC units close to dust and leaves, and exterior paint and sealants wear with the sun. A seasonal check of these keeps small faults from becoming larger repairs.",
      "We cover AC, plumbing, electrical, painting and general repairs for owners, tenants and landlords, and give an honest view on when repairing is better value than replacing.",
      "Owners who want one team for the whole home can read about our [[villa maintenance contracts|/services/villa-maintenance]], and add [[AC service in The Springs and The Meadows|/services/ac-maintenance-repair/the-springs-and-the-meadows]] or [[pool repair in The Meadows|/services/swimming-pool-maintenance/the-springs-and-the-meadows]] to the same visit.",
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
      {
        question: "Which parts of The Springs and The Meadows do you cover?",
        answer:
          "All of them: Springs 1 to 15 and Meadows 1 to 9, from the Springs townhouses to the larger Meadows villas.",
      },
    ],
  },
  "painting:dubai-marina": {
    title: "Painting a Dubai Marina Apartment: What to Know",
    metaDescription:
      "Painting services in Dubai Marina for apartments: walls, ceilings and doors repainted within tower rules, with moisture-resistant finishes. Free quote.",
    quickAnswer:
      "Painting services in Dubai Marina are mostly apartment interiors: we repaint walls, ceilings, doors and skirting within each tower's working hours and approval rules. Waterfront humidity makes preparation and moisture-resistant finishes important, and many jobs fit around a tenancy change.",
    paragraphs: [
      "Most Marina towers ask owners and tenants to notify building management before painting or maintenance work starts, and set permitted working hours and lift-booking rules. Requirements differ from tower to tower, so it is worth checking yours before you book — we plan the job around whatever your building requires.",
      "Sea air, humidity and strong sun are hard on paint in waterfront towers. Good preparation matters more than the paint itself: filling cracks, sanding and priming before the first coat is what stops paint bubbling or peeling, and moisture-resistant finishes suit bathrooms and humid rooms.",
      "Many Marina painting jobs fit around a tenancy change, either a repaint before handover or before new tenants arrive. Tell us your dates and we will schedule around them, cover floors and furniture, and leave the apartment clean.",
      "The tower's management looks after façades and common areas, so apartment painting focuses on interior walls, ceilings, doors and skirting.",
      "For the whole flat, our [[apartment painting|/services/apartment-painting]] page shows what each apartment size includes, and [[move-out painting|/services/move-out-painting]] covers the repaint at the end of a lease. Our other services in the area are on the [[Dubai Marina|/areas/dubai-marina]] page.",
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
      {
        question: "Can you paint my Marina apartment while I am still living in it?",
        answer:
          "Yes. We work room by room, move and cover furniture, and use low-odour paint, so you can keep using the rest of the apartment during the job.",
      },
    ],
  },
  "swimming-pool-maintenance:dubai-hills-estate": {
    title: "Swimming Pool Repair and Maintenance in Dubai Hills Estate",
    metaTitle: "Swimming Pool Repair in Dubai Hills Estate",
    metaDescription:
      "Swimming pool repair in Dubai Hills Estate: pump and filter repairs, leaks, cloudy or green water, and regular cleaning for villa pools. Quote first.",
    quickAnswer:
      "Swimming pool repair in Dubai Hills Estate deals with the faults that stop a villa pool working: noisy or leaking pumps, filters that no longer hold pressure, poor circulation and cloudy or green water. We diagnose the cause first, quote before any work, and can keep the pool on a regular cleaning and balancing schedule afterwards.",
    paragraphs: [
      "A villa pool in Dubai Hills Estate stays clear and safe only with regular attention. Our pool service covers skimming, brushing, vacuuming, testing and balancing the water, and pump and filter checks, so small problems are caught before they turn into a green pool or a failed pump.",
      "If something is already wrong, such as a noisy or leaking pump, water that isn't circulating, or cloudy or green water, tell us what you see and we will diagnose it first and quote before any work starts.",
      "For problems with the pool shell, tiles or finishes, describe what you see when you contact us and we will confirm whether it is something we can handle before you commit to a visit.",
      "Many Dubai Hills pools are only a few years old, so the developer's or pool installer's warranty may still cover a fault. Check that first. For anything outside warranty, we inspect the pump, filter, valves and pipework in the plant room and tell you whether a part can be repaired or needs replacing.",
      "We cover private villa pools across Dubai Hills Estate, including Sidra, Golf Place, Club Villas, Fairway Vistas and Parkway Vistas. For the rest of the villa, our [[villa maintenance in Dubai Hills Estate|/services/villa-maintenance/dubai-hills-estate]] covers AC, plumbing and electrical work in the same visit.",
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
      {
        question: "Can you repair a pool pump in Dubai Hills Estate?",
        answer:
          "Yes. We check whether the noise, leak or loss of pressure comes from the pump, its seals, the strainer or a valve, and quote for the repair or a replacement pump before starting.",
      },
      {
        question: "Is Dubai Hills Estate the same as Emirates Hills?",
        answer:
          "No. Dubai Hills Estate is the newer community between Al Khail Road and Umm Suqeim Street, around the Dubai Hills golf course. Emirates Hills is the older gated community next to The Springs and The Meadows. We cover both; see [[swimming pool repair in Emirates Hills|/services/swimming-pool-maintenance/emirates-hills]].",
      },
    ],
  },
  "swimming-pool-maintenance:jumeirah": {
    title: "Swimming Pool Repair and Maintenance in Jumeirah",
    metaDescription:
      "Pool repair and maintenance for Jumeirah villas: cleaning, water balancing, pump and filter repairs and help with older pool equipment. Quote first.",
    quickAnswer:
      "Swimming pool repair and maintenance in Jumeirah covers the private pools of the area's villas, many of them older than those in newer communities. We handle regular cleaning and water balancing, and diagnose and repair pumps, filters and circulation problems, with a quote before any work starts.",
    paragraphs: [
      "Villa pools across Jumeirah face the same demands as any pool in Dubai: sun that uses up chlorine, dust and debris in the skimmers, and warm water that lets algae take hold quickly. Regular cleaning, water testing and balancing, and pump and filter checks keep the water clear.",
      "If your pool already has a fault, such as a pump that is noisy or leaking, poor circulation, or green or cloudy water, we diagnose the cause first and quote before any work starts.",
      "Owners of older Jumeirah villas have often replaced pool equipment piece by piece over the years, so the pump, filter and valves may not match. We check how the system is plumbed before recommending a part, so a new pump suits the filter and pipework it has to work with.",
    ],
    faqs: [
      {
        question: "Do you offer swimming pool repair in Jumeirah, including Jumeirah Bay Island?",
        answer:
          "Yes, we look after villa pools across Jumeirah, covering pump and filter faults, circulation problems and cloudy or green water, as well as regular cleaning and water balancing. If your villa is on Jumeirah Bay Island, tell us when you book so we can arrange access.",
      },
      {
        question: "Do you work on older pool equipment in Jumeirah villas?",
        answer:
          "Yes. We service and repair older pumps, filters and valves where parts are available, and tell you honestly when replacing a part is better value.",
      },
    ],
  },
  "leak-detection:jumeirah": {
    title: "Leak Detection in Jumeirah Villas",
    metaDescription:
      "Leak detection in Jumeirah villas: hidden pipe, garden and irrigation leaks traced in older homes, then repaired. Quote before any work.",
    quickAnswer:
      "Leak detection in Jumeirah finds hidden water leaks in the area's villas and low-rise buildings: pipes inside walls and floors, underground supply lines in the garden, irrigation leaks and drains. Many Jumeirah villas are decades old, so ageing pipework is often the cause. We trace the source first and quote before repairing.",
    paragraphs: [
      "Jumeirah is one of Dubai's older residential areas, and many villas still have their original plumbing, sometimes with later extensions and repairs on top. Old joints and pipes buried in walls or under floors can start to weep without any visible drip. The first sign is often a damp patch, a lifted tile or a water bill that climbs month after month.",
      "Large villa gardens add their own leaks. A cracked underground supply pipe or an irrigation line can leak for weeks before the ground turns soft or a patch of lawn stays unusually green. We isolate the house, the garden and the irrigation in turn to narrow down where the water is going, before anything is dug up.",
      "Once we find the source, we repair the pipe, fitting or valve, and tell you whether a wall, floor or ceiling needs making good afterwards. For a villa that is often empty, our owner inspections can check for new leaks on a schedule you choose. If your home is on the island rather than on the Jumeirah coast, see our page on [[leak detection on Palm Jumeirah|/services/leak-detection/palm-jumeirah]].",
    ],
    faqs: [
      {
        question: "My Jumeirah villa's water bill keeps rising. Could it be a hidden leak?",
        answer:
          "It could be. Turn off every tap and check whether the meter still moves. If it does, there is a leak somewhere, and we trace whether it is in the house, the garden supply or the irrigation.",
      },
      {
        question: "Will you need to break walls or floors to find the leak?",
        answer:
          "We narrow the leak down first by isolating sections of the system, so that any opening up is as small as possible and only where the leak is.",
      },
    ],
  },
  "leak-detection:palm-jumeirah": {
    title: "Leak Detection for Palm Jumeirah Homes",
    metaDescription:
      "Leak detection on Palm Jumeirah: leaks traced in frond villas and apartments, with scheduled checks while you are away. Quote before any repair.",
    quickAnswer:
      "Leak detection on Palm Jumeirah traces hidden leaks in frond villas and apartment buildings: concealed pipes, bathroom and kitchen fittings, AC condensate lines and drains. Many Palm homes are holiday homes or empty for long periods, so leaks often go unnoticed until they have spread, which makes finding the exact source the first job.",
    paragraphs: [
      "When a Palm home sits empty for weeks, a slow leak from a concealed pipe, a toilet cistern or an AC drain has time to soak into walls, ceilings and joinery. Owners often find out from a neighbour below, the building management or a cleaner, rather than from a visible drip. We start by working out where the water is coming from, not just where it shows.",
      "In apartments, water from an upstairs flat, a shared riser or a balcony above can look exactly like a leak in your own home. We check your pipes and fittings first, and if the source is outside your unit, we give you the findings to share with the building or your neighbour.",
      "In frond villas, AC condensate lines and drains are common culprits, because the units run hard in the humid sea air. After a repair we can arrange regular owner inspections, so a new leak is caught early even when nobody is home.",
    ],
    faqs: [
      {
        question: "Water is coming through my Palm apartment ceiling. Is it my leak?",
        answer:
          "Not necessarily. It may come from the flat above, a shared riser or a balcony. We check your own pipes and fittings and, if the leak is not yours, give you the findings to take to the building or your neighbour.",
      },
      {
        question: "Is there a service that checks a Palm Jumeirah villa for leaks while I am away?",
        answer:
          "Yes. Our owner inspections check a villa or apartment on a schedule you choose, looking for leaks, AC and electrical problems and damp, and send you photos and a short report. If an inspection finds a leak, we trace the source and quote before any repair.",
      },
    ],
  },
  // ---- Swimming pool maintenance ----
  "swimming-pool-maintenance:jumeirah-village-circle": {
    title: "Pool Maintenance for JVC Townhouses and Villas",
    metaDescription:
      "Private pool cleaning, water balancing and pump and filter care for JVC townhouses and villas. Diagnosis first, quote before work.",
    quickAnswer:
      "Pool maintenance in Jumeirah Village Circle covers the private pools of JVC townhouses and villas: skimming, brushing and vacuuming, testing and balancing the water, and checking the pump and filter. Apartment buildings normally look after their shared pools, so we focus on pools that belong to your home.",
    paragraphs: [
      "Private pools in JVC tend to be compact plunge or lap pools in a walled garden, with the pump and filter in a small plant room or cabinet close by. A small pool has less water to dilute sweat, sunscreen and dust, so its chemistry swings faster than a large pool's, and a missed week shows sooner.",
      "Building work is still going on around parts of the community, and the fine dust it raises settles on the water and ends up in the skimmer basket and filter. A filter that clogs quickly is the most common reason a JVC pool turns cloudy even when the chlorine reading looks right, so we check the filter pressure and backwash or clean it on every visit.",
      "If you are moving into a JVC townhouse with a pool that has been sitting unused, we start with a recovery clean: clearing debris, shocking and balancing the water, and checking that the pump primes and the filter holds pressure before the pool goes on a regular schedule.",
    ],
    faqs: [
      {
        question: "Do you maintain shared pools in JVC apartment buildings?",
        answer:
          "Shared pools are usually the building's responsibility, so we work mainly on private pools in JVC townhouses and villas. Building managers can contact us about a shared pool and we will confirm what we can take on.",
      },
      {
        question: "Why does my small JVC pool turn cloudy so quickly?",
        answer:
          "A small pool's chemistry changes faster, and nearby building dust clogs the filter. Most cloudy water we see comes from a dirty filter or unbalanced water, both of which we check and correct on a visit.",
      },
      {
        question: "Can you bring an unused pool back into service?",
        answer:
          "Yes. We clear debris, shock and balance the water and check the pump and filter, then suggest a regular schedule once the water is clear.",
      },
    ],
  },
  "swimming-pool-maintenance:al-barsha": {
    title: "Villa Pool Maintenance in Al Barsha",
    metaDescription:
      "Pool cleaning, water testing and pump and filter care for Al Barsha villas, including older pools and equipment. Free quote on WhatsApp.",
    quickAnswer:
      "Pool maintenance in Al Barsha covers the private pools of the community's independent villas: regular cleaning, water testing and balancing, and pump and filter care. Many Al Barsha pools and plant rooms are older than those in newer communities, so we pay close attention to worn equipment, leaking valves and filters past their best.",
    paragraphs: [
      "Al Barsha's villas range from homes built in the early 2000s to more recent rebuilds, and the pools vary just as much. Some owners added a pool after the villa was built and tucked the pump and filter into a corner of the garden rather than a proper plant room. Equipment in the open sun ages faster, so a service includes checking the seals, unions and pump motor for leaks and overheating.",
      "Large gardens with mature trees are common here, and leaves and flowers are the main source of debris in the water. A full skimmer basket or a pump strainer packed with leaves cuts circulation, which in summer heat is often all it takes for algae to appear. Emptying the baskets and brushing the walls and steps are part of every visit.",
      "If you are renting a villa in Al Barsha, check your tenancy contract for who pays for pool upkeep. We can work for the tenant or the landlord, and send a short report after each visit so both sides can see the state of the pool.",
    ],
    faqs: [
      {
        question: "My Al Barsha pool pump is old and noisy. Should I replace it?",
        answer:
          "Not necessarily. Noise often comes from a blocked strainer, air in the system or worn bearings. We diagnose the cause first and quote for a repair, or a replacement only if the pump needs it.",
      },
      {
        question: "Can you give my landlord a report after each visit?",
        answer:
          "Yes. We can send a short report of the work and any faults we found, which helps when a tenant and landlord share responsibility for the pool.",
      },
    ],
  },
  "swimming-pool-maintenance:mirdif": {
    title: "Swimming Pool Care for Mirdif Villas",
    metaDescription:
      "Swimming pool cleaning, water balancing and pump and filter checks for Mirdif villas. We diagnose problems first and quote before work.",
    quickAnswer:
      "Pool maintenance in Mirdif looks after the private pools of the area's spacious independent villas: cleaning, testing and balancing the water, and keeping the pump and filter working. With large plots and gardens, debris and irrigation run-off are the main things that upset the water here.",
    paragraphs: [
      "Mirdif villas sit on larger plots than most Dubai communities, and lawn and planting surround many pools. When sprinklers spray close to the edge, garden irrigation and fertiliser can wash into the pool and add nutrients that feed algae. If your pool keeps turning green despite chlorine, we look at where the sprinklers spray as well as at the water itself.",
      "Mirdif sits under the flight path into Dubai International Airport and close to busy roads, and fine dust settles on the water every day. Regular vacuuming and filter cleaning matter more than extra chemicals for keeping the water clear.",
      "Families with young children often ask us about safety as well as cleanliness. We keep the water balanced and check that drain and suction covers are fitted and intact. We also remind owners that Dubai Municipality's guidance for private pools asks owners to test the water before use.",
    ],
    faqs: [
      {
        question: "Why does my Mirdif pool keep going green?",
        answer:
          "Common causes are low or unstable chlorine, a dirty filter and nutrients from garden irrigation reaching the water. We test the water, clean the filter and check whether sprinklers or run-off are part of the problem.",
      },
      {
        question: "Do you check pool safety as well as cleaning?",
        answer:
          "We check that drain and suction covers are fitted and intact and that the water is balanced, and we tell you about anything that needs attention.",
      },
    ],
  },
  "swimming-pool-maintenance:the-springs-and-the-meadows": {
    title: "Private Pool Maintenance in The Springs and The Meadows",
    metaTitle: "Pool Maintenance & Repair in Springs & Meadows",
    metaDescription:
      "Pool repair and maintenance for private pools in The Springs and The Meadows: pump and filter repairs, cleaning and water balancing. Free WhatsApp quote.",
    quickAnswer:
      "Pool maintenance in The Springs and The Meadows covers private pools in the communities' villas and the townhouses that have one: cleaning, water testing and balancing, and pump and filter care. The master community runs the community pools, so we work on the pool in your own garden.",
    paragraphs: [
      "The Meadows' larger villas commonly have a private pool, while most townhouse owners in The Springs use the community pools and only some have added a pool of their own. Pools added to a townhouse garden are often small and close to the house, with the pump and filter in a compact enclosure with little airflow. We check that the motor is not overheating and that the enclosure drains properly.",
      "Both communities surround landscaped lakes, and the greenery that makes them pleasant also drops leaves, seed pods and pollen into pools. In spring, pollen can leave a yellow film that looks like algae, so we tell the two apart before deciding on treatment.",
      "If you are adding or modifying a pool, you usually need community approval first. We maintain and repair existing pools, and we tell you honestly if structural work is outside what we do.",
      "For the rest of the home, see [[villa maintenance in The Springs and The Meadows|/services/villa-maintenance/the-springs-and-the-meadows]].",
    ],
    faqs: [
      {
        question: "Do you service community pools in The Springs or The Meadows?",
        answer:
          "The master community manages the community pools, so we work on private pools at individual villas and townhouses.",
      },
      {
        question: "Is the yellow film on my pool algae?",
        answer:
          "Not always. Pollen from the surrounding planting can form a yellow film in spring. We check before treating, since pollen needs filtering and skimming rather than heavy chemicals.",
      },
      {
        question: "Do you repair private pools in The Springs and The Meadows?",
        answer:
          "Yes. We repair pumps, filters, valves and circulation faults, clear cloudy or green water, and set up regular cleaning and balancing visits for private pools across Springs 1 to 15 and Meadows 1 to 9. We quote before any repair.",
      },
    ],
  },
  "swimming-pool-maintenance:emirates-hills": {
    title: "Swimming Pool Maintenance for Emirates Hills Villas",
    metaTitle: "Swimming Pool Repair in Emirates Hills",
    metaDescription:
      "Swimming pool repair in Emirates Hills: pumps, filters, leaks, overflow edges and water features in large villa pools. We diagnose first, then quote.",
    quickAnswer:
      "As a swimming pool contractor in Emirates Hills, we look after large private villa pools, often with water features, multiple pumps or a separate spa. A visit covers cleaning, testing and balancing the water, and checking the pumps, filters and any features, with the work planned around the household and the property's staff.",
    paragraphs: [
      "Pools in Emirates Hills are usually larger and more complex than elsewhere in Dubai: overflow or infinity edges with a balance tank, spas, fountains and lighting, each with its own pump or valve. More equipment means more to check, and a problem in one part, such as a balance tank running low, can show up somewhere else as a pump drawing air.",
      "Large pools hold a lot of water, so getting the chemistry wrong is expensive to correct. We test before adding anything, record the readings and adjust gradually rather than dosing heavily, which also protects finishes such as natural stone and glass mosaic.",
      "Many villas here have household staff and security at the gate. We agree visit times in advance, check in on arrival and leave a short report of the work, so the owner has a record even when they are away.",
      "Emirates Hills is the gated villa community around the Montgomerie golf course, next to The Springs, The Meadows and Jumeirah Lake Towers. It is a different community from the newer Dubai Hills Estate. Many of its pools have been running for years, so repairs often involve ageing pumps, valves and pipework in the plant room. For the rest of the villa, see [[villa maintenance in Emirates Hills|/services/villa-maintenance/emirates-hills]].",
    ],
    faqs: [
      {
        question: "Do you maintain infinity and overflow pools in Emirates Hills?",
        answer:
          "Yes. We check the balance tank level and the pumps that feed the overflow edge, as well as the main pool, since faults in an overflow system often show up away from their cause.",
      },
      {
        question: "Can you work with our household staff and security?",
        answer:
          "Yes. We agree visit times in advance, follow the gate procedure and leave a report after each visit for the owner.",
      },
      {
        question: "Do you repair swimming pools in Emirates Hills, or only clean them?",
        answer:
          "We repair the faults our pool service covers: pumps, filters, valves, circulation problems, leaks at the equipment and cloudy or green water. We diagnose the cause and quote before any work. For shell, tile or structural problems, send photos and we will confirm whether we can help before a visit.",
      },
      {
        question: "Why is my Emirates Hills pool losing water?",
        answer:
          "Some loss is evaporation, especially in summer. A steady drop usually points to a leak at the pump, valves, pipework, balance tank or shell. We check the plant room and equipment first, and tell you if the shell needs a specialist leak test.",
      },
    ],
  },
  "swimming-pool-maintenance:palm-jumeirah": {
    title: "Pool Maintenance for Palm Jumeirah Villas",
    metaDescription:
      "Villa pool cleaning, water balancing and pump and filter care on Palm Jumeirah, with extra attention to salt air, sand and wind. Quote first.",
    quickAnswer:
      "Pool maintenance on Palm Jumeirah looks after the private pools of the frond villas: cleaning, testing and balancing the water, and pump and filter care. Being on the sea, these pools take in more wind-blown sand and salt spray than pools inland, which affects both the water and the equipment.",
    paragraphs: [
      "Frond villas sit right on the water, and the sea breeze carries fine sand onto the pool deck and into the water most days. The sand sinks to the floor and the pump pulls it into the filter, so vacuuming and filter cleaning matter more than chemicals in a Palm pool service.",
      "Salt in the air also settles on metal around the pool: pump housings, ladders, handrails and light fittings. We look for corrosion on fittings and connections during each visit, because a corroded union or clamp is a common cause of slow leaks and air getting into the pump.",
      "Many Palm villas are holiday homes or are empty for part of the year. A pool left without circulation turns green within days in summer, so for owners who are away we can keep a regular schedule and send photos after each visit.",
    ],
    faqs: [
      {
        question: "Does sea air affect my Palm Jumeirah pool?",
        answer:
          "Yes. Salt spray speeds up corrosion on metal fittings and pump parts, and wind-blown sand loads the filter. We check both on every visit.",
      },
      {
        question: "Can you look after my pool while I am away?",
        answer:
          "Yes. We keep the pool on a regular schedule and can send photos after each visit so you know it is clear and the equipment is running.",
      },
    ],
  },
  "swimming-pool-maintenance:arabian-ranches": {
    title: "Villa Pool Maintenance in Arabian Ranches",
    metaDescription:
      "Pool cleaning, water balancing and pump and filter care for Arabian Ranches villas, where desert dust is the main challenge. Free quote.",
    quickAnswer:
      "Pool maintenance in Arabian Ranches covers the private pools in the community's family villas: skimming, brushing and vacuuming, testing and balancing the water, and pump and filter care. Sitting on the edge of the desert, Ranches pools collect more fine sand than most, so filter care is a big part of the job.",
    paragraphs: [
      "On windy days and during sandstorms, Arabian Ranches pools can collect a visible layer of sand in a single afternoon. Fine sand passes through a skimmer and loads the filter, and a filter that is not backwashed or cleaned in time slows the circulation and lets the water turn cloudy. After a storm we vacuum to waste where needed and clean the filter before balancing the water.",
      "Many villas in the original Ranches phases are now well established, and their pool equipment may be original too. Pumps and filters that have run for many years are worth a closer look, and we tell you plainly whether a part is due for replacement or still has life left in it.",
      "Families use their pools hard in the cooler months, and the pools often sit unused in the hottest weeks. We adjust the visit schedule to how you use the pool, rather than following a fixed plan, and keep the water balanced year round.",
      "For the rest of the villa, our [[villa maintenance in Arabian Ranches|/services/villa-maintenance/arabian-ranches]] covers AC, plumbing, electrical and painting, and the pool can join the same plan.",
    ],
    faqs: [
      {
        question: "What should I do with my pool after a sandstorm?",
        answer:
          "Empty the skimmer baskets and run the pump, then have the pool vacuumed and the filter cleaned. Adding extra chlorine alone will not clear sand from the water.",
      },
      {
        question: "My Arabian Ranches villa has its original pool pump. Should I replace it?",
        answer:
          "Only if it is failing or inefficient. We check it for leaks, noise and overheating and tell you honestly whether to repair, replace or leave it.",
      },
    ],
  },
  // ---- Apartment maintenance ----
  "apartment-maintenance:dubai-marina": {
    title: "Apartment Maintenance in Dubai Marina Towers",
    metaDescription:
      "Apartment maintenance in Dubai Marina: AC fan coil units, bathroom damp, plumbing and electrical repairs, with tower access arranged for you.",
    quickAnswer:
      "Apartment maintenance in Dubai Marina covers the repairs and upkeep inside your flat: AC fan coil units, plumbing, electrical, doors and fittings, and the damp and mould that humid waterfront air encourages. We arrange access with your tower's management, so a single visit can deal with several jobs.",
    paragraphs: [
      "Humidity is the defining problem in Marina apartments. Warm, moist air from the waterfront meets cold AC coils and ducts, and the result is condensation: dripping fan coil units, damp patches on ceilings near the AC, and black mould in bathrooms with weak extract fans. We deal with the cause, such as a blocked condensate drain or a failed extract fan, rather than only cleaning the mould.",
      "Many Marina towers are on district cooling, so the AC in your flat is a fan coil unit served by the building's chilled water. The unit, its thermostat and its drain are usually the occupant's responsibility, while the chilled water supply is the building's. We tell you which side a fault is on.",
      "Towers here normally require contractors to register with building management and work within set hours, and some need a work permit for anything noisy. Tell us your tower when you book and we will arrange access before the visit.",
    ],
    faqs: [
      {
        question: "Why is there mould in my Dubai Marina bathroom?",
        answer:
          "Usually because nothing extracts the moist air. A weak or failed extract fan, or a door kept closed after showers, lets condensation sit on cold surfaces. We check and repair the fan and treat the affected areas.",
      },
      {
        question: "Do you arrange access with my tower management?",
        answer:
          "Yes. Tell us your tower and unit when you book, and we register with building management and book an approved time for the visit.",
      },
      {
        question: "Can you handle several small jobs in one visit?",
        answer:
          "Yes. Send us a list with photos, and we bring the right parts and tools to deal with them in one visit where possible.",
      },
    ],
  },
  "apartment-maintenance:al-barsha": {
    title: "Apartment Maintenance in Al Barsha Buildings",
    metaDescription:
      "Apartment maintenance in Al Barsha: plumbing, AC, electrical and wear-and-tear repairs in established low-rise buildings. Free quote.",
    quickAnswer:
      "Apartment maintenance in Al Barsha deals with the repairs that come with established low-rise buildings: ageing plumbing and fittings, split and ducted AC that needs regular service, tired electrics and general wear and tear. We work for tenants, landlords and property managers, and quote before any work.",
    paragraphs: [
      "Many of Al Barsha's apartment buildings have been occupied for well over a decade, through several tenancies. The faults we see most reflect that: dripping mixers and cisterns, slow drains, loose sockets and switches, worn door hardware and kitchen cabinets that no longer close properly. Fixing them together on one visit is usually cheaper than calling separate trades.",
      "Unlike the district-cooled towers in newer areas, many Al Barsha buildings use split units or a building-wide system with units inside each flat. Split units in particular need their filters, coils and drains cleaned regularly in Dubai's dust and heat.",
      "Al Barsha has a high turnover of tenants near Mall of the Emirates and the metro. Before a new tenancy starts, landlords often ask us to check and repair the whole flat in one go, so the new tenant moves into a home that works.",
    ],
    faqs: [
      {
        question: "Who pays for repairs in a rented Al Barsha apartment?",
        answer:
          "It depends on the tenancy contract. Major repairs are typically the landlord's, while minor upkeep is often the tenant's. We can work for either and itemise the quote so it is clear what each job is.",
      },
      {
        question: "Can you prepare an apartment between tenants?",
        answer:
          "Yes. We check plumbing, electrics, AC, doors and fittings and repair what is needed, so the flat is ready for the next tenant.",
      },
    ],
  },
  "apartment-maintenance:damac-hills": {
    title: "Apartment Maintenance in DAMAC Hills",
    metaDescription:
      "Apartment maintenance in DAMAC Hills: snagging follow-up, AC, plumbing and electrical repairs in newer buildings, with access arranged. Quote first.",
    quickAnswer:
      "Apartment maintenance in DAMAC Hills covers repairs and upkeep in the community's newer apartment buildings: AC, plumbing, electrical, doors and fittings, and the snagging issues that tend to surface in the first years after handover. Check whether your developer warranty still covers a defect before you pay for a repair.",
    paragraphs: [
      "Most DAMAC Hills apartments are relatively new, so many calls are about problems that appear in the first years of use. Typical ones are sealant gaps around baths and showers, doors that drop or rub as the building settles, loose fittings and sockets, and AC units nobody commissioned properly. These are small jobs, but they get worse if left.",
      "If your unit is still within the developer's defects liability period, the developer may have to fix a structural or installation defect. We point out when a fault looks like it may be covered, so you can raise it before paying for a repair.",
      "Owners who bought to rent out often live elsewhere. We can handle the repairs, send photos before and after, and coordinate with your tenant for access so you do not need to be there.",
    ],
    faqs: [
      {
        question: "Is my DAMAC Hills apartment still under warranty?",
        answer:
          "Check your sale documents for the defects liability period. We will tell you when a fault looks like a defect the developer may cover, so you can raise it with them first.",
      },
      {
        question: "Can you deal with my tenant directly?",
        answer:
          "Yes. We arrange access with the tenant, carry out the repair and send you photos and a short report.",
      },
    ],
  },
  "apartment-maintenance:business-bay": {
    title: "Apartment Maintenance in Business Bay",
    metaDescription:
      "Apartment maintenance in Business Bay: AC, plumbing, electrical and handover repairs in canal-side towers, with visits planned around work hours.",
    quickAnswer:
      "Apartment maintenance in Business Bay covers repairs inside the area's residential towers: AC fan coil units, plumbing, electrical, doors and fittings. Many residents work long hours and investors own many units, so we plan visits early, late or with a keyholder, and arrange building access in advance.",
    paragraphs: [
      "Business Bay mixes residential and office towers, and residents are often out all day. We offer early-morning and evening slots where the building allows, and can collect keys from a concierge or property manager so a repair can happen while you are at work.",
      "Investors own a large share of Business Bay apartments and let them through agents. When a tenant reports a fault, we can inspect, send photos and an itemised quote to the owner or agent, and carry out the repair once they approve it, so nobody has to coordinate it in person.",
      "Buildings along the canal are mostly on district cooling, and the most common AC complaints are water dripping from the fan coil unit and rooms that stay warm. Both usually trace back to a blocked drain or dirty coil inside the apartment rather than the building's chilled water.",
    ],
    faqs: [
      {
        question: "Can you repair my Business Bay apartment while I am at work?",
        answer:
          "Yes, if the building allows it. We can collect keys from the concierge or your property manager and send photos when the job is done.",
      },
      {
        question: "Do you send quotes to landlords or agents for approval?",
        answer:
          "Yes. We inspect, then send photos and an itemised quote to whoever approves the work, and start once they agree.",
      },
    ],
  },
  "apartment-maintenance:jumeirah-village-circle": {
    title: "Apartment Maintenance in JVC",
    metaDescription:
      "Apartment maintenance in Jumeirah Village Circle: snagging, AC, plumbing and electrical repairs for owners and tenants in mid-rise buildings.",
    quickAnswer:
      "Apartment maintenance in Jumeirah Village Circle covers repairs in the community's many mid-rise apartment buildings: snagging and handover issues in newly completed buildings, AC service and repair, plumbing, electrical, doors and fittings. We work for owners, tenants and property managers across JVC's districts.",
    paragraphs: [
      "Developers are still completing new buildings across JVC, and handover is when many small defects come to light: doors that do not close, missing sealant around wet areas, loose or dead sockets, and AC units that leak or still have protective film on the coil. Fixing a snagging list early saves bigger repairs later.",
      "Older JVC buildings have their own pattern of faults: split AC units overdue for cleaning, mixer taps and cisterns that drip, and wear from several tenancies. We handle both kinds of building, and can combine several small jobs into a single visit.",
      "JVC's roads and building entrances can be confusing to find, and parking is limited at some buildings. Share your building name and district number when you book, and we will plan the visit so the technician arrives on time.",
    ],
    faqs: [
      {
        question: "Can you fix the snagging list in my new JVC apartment?",
        answer:
          "Yes, for the items that are ours to fix, such as doors, fittings, sealant and small electrical or plumbing faults. Defects the developer must correct should be raised with them first.",
      },
      {
        question: "Do you cover all JVC districts?",
        answer:
          "Yes. Give us your building name and district number when you book so we can plan access and parking.",
      },
    ],
  },
  "apartment-maintenance:jumeirah-lake-towers": {
    title: "Apartment Maintenance in JLT",
    metaDescription:
      "Apartment maintenance in Jumeirah Lake Towers: AC fan coil units, plumbing, electrical and wear repairs in cluster towers, with access arranged.",
    quickAnswer:
      "Apartment maintenance in Jumeirah Lake Towers covers repairs inside the cluster towers around the lakes: AC fan coil units, plumbing, electrical, doors and fittings. It also covers the wear that comes with buildings people have lived in since the late 2000s. We arrange building access and work within each tower's rules.",
    paragraphs: [
      "Many JLT towers have been occupied for over fifteen years, so original fittings are reaching the end of their life: mixer cartridges that drip, cisterns that keep running, worn door closers and hinges, and light fittings that flicker. Replacing them together often costs less than repeated call-outs.",
      "Most JLT towers run on district cooling, with a fan coil unit in each room or zone. Older units with years of dust on the coil cool poorly and can drip, and a thorough clean of the coil, drain and blower usually restores them without replacing anything.",
      "JLT towers sit in clusters, and each building has its own management and access rules. Tell us your cluster letter and tower when you book, and we will arrange registration with the building before the visit.",
    ],
    faqs: [
      {
        question: "My JLT apartment AC is weak. Does it need replacing?",
        answer:
          "Usually not. In district-cooled towers, weak cooling is most often a dirty coil, a clogged filter or a slow fan in the fan coil unit, which cleaning or a part replacement can fix. We check before recommending anything bigger.",
      },
      {
        question: "Do you need my cluster and tower details?",
        answer:
          "Yes. Each JLT tower has its own access rules, so your cluster letter and tower name help us arrange the visit with building management.",
      },
    ],
  },
  // ---- AC duct cleaning ----
  "ac-duct-cleaning:motor-city": {
    title: "AC Duct and Vent Cleaning in Motor City",
    metaDescription:
      "AC duct and vent cleaning for Motor City apartments and townhouses: ducts, grilles, filters and drains cleaned, airflow tested. Free quote.",
    quickAnswer:
      "AC duct cleaning in Motor City removes the dust that builds up in the ducts, vents and grilles of the area's apartments and townhouses. We inspect first, clean the ductwork and every grille, check the filter and condensate drain, and test the airflow in each room before we leave.",
    paragraphs: [
      "Motor City sits next to open land and the Dubai Autodrome, and on windy days fine dust finds its way into homes through doors, windows and the AC's fresh-air intake. Over time, it collects inside the ducts and on the vents, and the first sign is often grey streaks around the ceiling grilles or dust settling again soon after cleaning.",
      "Apartments in Motor City's buildings usually have a ducted unit in a false ceiling serving several rooms, while townhouses have longer runs across two floors. In both, people often mistake a dirty filter or a blocked return grille for dirty ducts, so we check those first and recommend full duct cleaning only when the inspection shows the ducts need it.",
      "If one room in a Motor City townhouse is always warmer, the cause may be a crushed or disconnected flexible duct above the ceiling rather than dirt. We look for this while the ceiling access is open and tell you if it needs a repair.",
    ],
    faqs: [
      {
        question: "Do you clean AC vents in Motor City apartments?",
        answer:
          "Yes. We clean the ducts, supply and return grilles and diffusers in apartments and townhouses, and check the filter and drain at the same visit.",
      },
      {
        question: "How do I know if my ducts need cleaning?",
        answer:
          "Dust around the grilles, dust returning quickly after cleaning, or a musty smell when the AC starts are common signs. We inspect before recommending a clean, because a dirty filter can cause the same symptoms.",
      },
    ],
  },
  "ac-duct-cleaning:al-barari": {
    title: "AC Duct Cleaning for Al Barari Villas",
    metaDescription:
      "AC duct cleaning for Al Barari villas: large ducted systems cleaned, grilles washed, drains checked and airflow tested room by room. Quote first.",
    quickAnswer:
      "AC duct cleaning in Al Barari is for the large ducted AC systems of the community's villas: cleaning the ductwork, grilles and diffusers, checking filters and condensate drains, and testing the airflow in every room. With extensive gardens and irrigation around each villa, humidity and pollen are as much a concern as dust.",
    paragraphs: [
      "Al Barari is known for dense planting and water features, and the villas sit inside lush, irrigated gardens. That greenery raises the humidity around the house and adds pollen to the air drawn into the AC. Damp dust inside ducts and on cooling coils is what leads to musty smells, so we check for moisture and growth as well as dust.",
      "Villas here typically have several air handling units serving different zones, often with long duct runs through ceiling voids. We work zone by zone, so part of the house stays cool while we clean, and we record the condition of each unit and its drain.",
      "Condensate drains matter more in humid surroundings. A drain that is slow or blocked can overflow into the ceiling and stain it, so clearing and testing each drain line is part of every Al Barari duct cleaning visit.",
    ],
    faqs: [
      {
        question: "Why does my Al Barari villa's AC smell musty?",
        answer:
          "Musty smells usually come from moisture on the coil, in the drain tray or inside the ducts, which the humid garden surroundings can encourage. We find where it is coming from and clean and clear it.",
      },
      {
        question: "Can you clean one zone at a time?",
        answer:
          "Yes. We clean the system zone by zone so the rest of the villa stays cool while we work.",
      },
    ],
  },
  "ac-duct-cleaning:dubai-hills-estate": {
    title: "AC Duct Cleaning in Dubai Hills Estate Homes",
    metaDescription:
      "AC duct cleaning in Dubai Hills Estate villas, townhouses and apartments: construction dust removed from ducts and grilles, airflow tested.",
    quickAnswer:
      "AC duct cleaning in Dubai Hills Estate removes dust from the ducts, vents and grilles of the community's villas, townhouses and apartments. In a community where building work has continued for years, construction dust inside new homes' ducts is one of the most common reasons owners book a clean.",
    paragraphs: [
      "Developers have built Dubai Hills Estate in phases, and many homes were handed over while neighbouring plots were still under construction. Fine cement and gypsum dust can enter the ductwork during fit-out or settle in the system afterwards, and the AC blows it back into the rooms when it runs. A first duct clean after moving into a newly handed-over home is a common request.",
      "Villas and townhouses here use ducted systems with ceiling grilles in every room, while apartments usually have a ducted unit above a false ceiling. We inspect the ducts with the access panels open and show you what we find before cleaning.",
      "If your home also needs the AC units serviced, our [[AC maintenance and repair in Dubai Hills Estate|/services/ac-maintenance-repair/dubai-hills-estate]] team can do it on the same visit, so the ducts and the units are both clean.",
    ],
    faqs: [
      {
        question: "Should I clean the ducts after moving into a new Dubai Hills home?",
        answer:
          "It is worth inspecting them. Construction and fit-out dust often gets into new ductwork, and if the inspection shows it, a clean stops it being blown into the rooms.",
      },
      {
        question: "Do you clean ducts in Dubai Hills apartments too?",
        answer:
          "Yes. We clean the ducted units and grilles in apartments as well as villas and townhouses.",
      },
    ],
  },
  // ---- Water tank cleaning ----
  "water-tank-cleaning:mirdif": {
    title: "Villa Water Tank Cleaning in Mirdif",
    metaDescription:
      "Water tank cleaning for Mirdif villas: tanks drained, sediment removed, cleaned and disinfected, and lids and fittings checked. Free quote.",
    quickAnswer:
      "Water tank cleaning in Mirdif covers the storage tanks that supply many of the area's villas: draining the tank, removing sediment, cleaning and disinfecting the inside, and checking the lid, float valve and fittings. Many Mirdif villas are long-established, so their tanks may hold years of sediment if nobody has cleaned them regularly.",
    paragraphs: [
      "Mirdif villas commonly have a ground or rooftop storage tank that feeds the house. In an older villa, the tank, its lid and the pipework around it may be original, and sediment builds up on the floor of the tank over the years. Signs of a tank that needs attention include sandy or discoloured water at the taps, a smell from the water, and filters or aerators that clog quickly.",
      "We drain the tank, remove the sediment, scrub and rinse the walls and floor, disinfect it and refill it. While it is empty we check the float valve, overflow and outlet, and whether the lid seals properly, since a loose or broken lid lets in dust, insects and sunlight.",
      "Plan the cleaning for a time when you can manage without stored water for a few hours, and tell us how large the tank is and where it sits so we bring the right equipment.",
    ],
    faqs: [
      {
        question: "How long will my Mirdif villa be without water?",
        answer:
          "Usually a few hours, depending on the tank size and how much sediment there is. We tell you the expected time when we confirm the visit.",
      },
      {
        question: "Can you repair the tank lid or float valve?",
        answer:
          "Yes. We check them while the tank is empty and can repair or replace a lid, float valve or fitting that is not working.",
      },
    ],
  },
  "water-tank-cleaning:arabian-ranches": {
    title: "Water Tank Cleaning for Arabian Ranches Villas",
    metaDescription:
      "Water tank cleaning for Arabian Ranches villas: draining, sediment removal, cleaning, disinfection and lid and fitting checks. Quote first.",
    quickAnswer:
      "Water tank cleaning in Arabian Ranches is for villas that store their water in a tank: we drain it, remove sediment, clean and disinfect the inside and refill it, then check the lid and fittings. Desert dust getting into a poorly sealed tank is the problem we see most in the Ranches.",
    paragraphs: [
      "Arabian Ranches borders the desert, and the wind carries fine sand into anything that is not sealed. A tank lid that has warped, cracked or lost its seal lets sand settle in the tank. It then shows up as grit in the taps and wears washers and cartridges faster, so checking the lid, and replacing it if needed, matters as much as cleaning the tank.",
      "If your villa has a water filter or softener, a tank full of sediment shortens its life. Cleaning the tank first, then changing the filter cartridges, gets the most out of the system.",
      "Not every Ranches villa has a storage tank. If you are not sure whether yours does, or where it is, send us a photo of the plant area and we will tell you before booking.",
    ],
    faqs: [
      {
        question: "Why is there sand in my Arabian Ranches villa's water?",
        answer:
          "A common cause is a tank lid that no longer seals, letting desert sand settle in the tank. We clean the tank and check or replace the lid.",
      },
      {
        question: "Does my villa have a water tank?",
        answer:
          "Many villas do, but not all. Send us a photo of the plant area or the roof, and we will confirm before you book.",
      },
    ],
  },
  // ---- Painting ----
  "painting:dubai-hills-estate": {
    title: "Painting Services in Dubai Hills Estate",
    metaDescription:
      "Painting services in Dubai Hills Estate for villas, townhouses and apartments: move-in repaints, feature walls and sun-faded exterior walls. Free quote.",
    quickAnswer:
      "Painting services in Dubai Hills Estate cover the villas of Sidra, Maple, Club Villas and the Vistas, and the apartments of Park Heights, Collective and the buildings near Dubai Hills Mall. Common jobs are repainting before moving in or out, feature walls, refreshing walls marked by everyday life and restoring sun-faded exterior surfaces in the same or an approved colour.",
    paragraphs: [
      "Developers handed over many Dubai Hills homes in the last few years with standard neutral paint. Owners often repaint before moving in to choose their own colours, add a feature wall or cover marks left by the move. Interior work in a new home is usually straightforward, because the walls are in good condition and need only light preparation.",
      "Exterior walls, boundary walls and garden features face the full afternoon sun, and some colours fade or chalk within a few years. Communities like Dubai Hills usually set rules for exterior colours, so check with the community before changing a colour; repainting in the original colour is normally simpler.",
      "For tenants, many contracts ask for walls to be returned in their original condition. A move-out repaint in the same colour, with marks and holes filled first, is one of the most common painting jobs we do in the community.",
      "Dubai Hills apartments, in buildings such as Park Heights and Collective, are mostly interior work: walls, ceilings and doors repainted within the building's working hours. Townhouses and villas add stairwells, double-height living rooms and boundary walls, which need access equipment and more preparation, so we quote villas and apartments differently.",
      "Villa owners can read about full repaints on [[villa painting|/services/villa-painting]] and outside walls on [[exterior painting|/services/exterior-painting]]. Everything else we do in the community is on the [[Dubai Hills Estate|/areas/dubai-hills-estate]] area page.",
    ],
    faqs: [
      {
        question: "Can I change the exterior colour of my Dubai Hills villa?",
        answer:
          "Check with your community first, because it usually controls exterior colours. Repainting in the existing colour is normally allowed, and we can match it.",
      },
      {
        question: "Do you repaint Dubai Hills apartments when tenants move out?",
        answer:
          "Yes. We fill holes and marks and repaint in the original colour so the apartment is ready for handover.",
      },
      {
        question: "Can you paint a feature wall in my Dubai Hills villa?",
        answer:
          "Yes. We can paint a feature wall in a colour of your choice, or a textured or decorative finish, and leave the rest of the room in the developer's neutral colour.",
      },
    ],
  },
  // ---- Painting (more areas) ----
  "painting:al-barsha": {
    title: "Painting Villas and Apartments in Al Barsha",
    metaDescription:
      "Painting services in Al Barsha for villas and apartments: crack repair, damp patches, move-out repaints and villa exteriors. Free quote.",
    quickAnswer:
      "Painting services in Al Barsha cover the area's independent villas and low-rise apartment buildings: interior repaints, crack and damp repair before painting, move-in and move-out repaints, and villa exterior and boundary walls. Many properties here are well established, so preparation is a bigger part of the job than in newer communities.",
    paragraphs: [
      "Walls in an older Al Barsha villa or apartment have usually had several coats over the years, sometimes in different types of paint. Hairline cracks, flaking patches and old repairs nobody sanded flat show through a new coat, so we scrape, fill, sand and prime the problem areas before painting rather than rolling straight over them.",
      "Damp patches near bathrooms, AC units and external walls are common in older buildings. Painting over them without finding the cause means the stain comes back, so we tell you if the source needs a plumbing or AC repair first.",
      "Al Barsha has a steady turnover of tenants, and move-out repaints are one of our most frequent jobs here: holes filled, marks removed and walls returned to their original colour before the handover inspection. For villa owners, we also repaint exterior and boundary walls faded by the sun.",
      "Independent villas often pair inside work with [[exterior painting|/services/exterior-painting]] of the boundary wall and gate; [[villa painting|/services/villa-painting]] sets out the full scope, and the [[Al Barsha|/areas/al-barsha]] page lists our other services here.",
    ],
    faqs: [
      {
        question: "My Al Barsha apartment has damp patches. Can you just paint over them?",
        answer:
          "Not while the cause is still there. We check where the damp comes from first. Once someone fixes the leak or AC drain and the wall has dried, we treat and repaint it.",
      },
      {
        question: "Do you repaint Al Barsha villas outside as well as inside?",
        answer:
          "Yes. We repaint villa exteriors and boundary walls, with cracks repaired and surfaces primed so the new coat lasts in the sun.",
      },
    ],
  },
  "painting:jumeirah": {
    title: "Painting Jumeirah Villas: What to Know",
    metaDescription:
      "Painting services in Jumeirah for older villas and their extensions: crack and render repair, coastal exteriors and full interior repaints. Free quote.",
    quickAnswer:
      "Painting services in Jumeirah are mostly for the area's established villas, many of them decades old and extended over the years. Typical jobs are interior repaints, exterior walls exposed to coastal sun and humidity, and the crack and render repairs these older walls need before any paint goes on.",
    paragraphs: [
      "Builders put up Jumeirah's villas over several decades, and owners have extended or remodelled many of them, so one house can have walls of different ages and materials. Where an extension meets the original structure, cracks often open along the joint. We open up and fill these properly before painting, because a crack that is only painted over reappears within months.",
      "Villas near the beach take both strong sun and humid, salty air. Exterior paint fades and chalks faster on sun-facing walls, and render can blister where moisture is trapped. We start a coastal exterior job by washing the walls, repairing loose render and priming, then apply a coating suited to the conditions.",
      "Large Jumeirah villas often have high ceilings, staircases and decorative details such as cornices and arches. We plan safe access for double-height areas and paint detailed work by hand, so we can finish a full interior repaint room by room while you live in the house.",
      "A full repaint usually takes in doors, frames and skirting as well as the walls, see [[door painting|/services/door-painting]]; for the whole house, see [[villa painting|/services/villa-painting]]. Our other Jumeirah services are on the [[Jumeirah|/areas/jumeirah]] page.",
    ],
    faqs: [
      {
        question: "Why does my Jumeirah villa keep cracking where the extension joins?",
        answer:
          "Old and new parts of a building move slightly differently, so the joint between them tends to crack. We open and fill the crack with a flexible filler before painting, which holds far better than paint alone.",
      },
      {
        question: "Can you paint high ceilings and staircases in a Jumeirah villa?",
        answer:
          "Yes. We set up safe access for double-height walls and stairwells and paint cornices and other details by hand.",
      },
    ],
  },
  // ---- Batch 1 of the service + area expansion (Nov 2026): pairs with verified search
  // demand (Ubersuggest UAE volumes, Search Console impressions) and no page before.
  "pest-control:international-city": {
    title: "Pest Control in International City Apartments",
    metaDescription:
      "Pest control in International City: cockroach, bed bug and ant treatment for apartments, shops and restaurants in the country clusters. Inspection first.",
    quickAnswer:
      "Pest control in International City treats apartments, shops and restaurants across the country clusters for cockroaches, bed bugs, ants and rodents. Buildings here are low-rise, densely occupied and often rented to several tenants in turn, so we find where the pests come from before treating, then advise what the tenant and the building each need to do.",
    paragraphs: [
      "International City is made up of low-rise blocks where many flats share walls, drains and service ducts, and units change tenants often. Cockroaches and bed bugs move easily between neighbouring flats in that kind of building, so a treatment works best when we inspect the whole flat, not just the kitchen.",
      "Ground-floor shops, restaurants and food outlets in the clusters attract pests to the bin areas and drains around the buildings. We treat commercial units outside trading hours where possible and tell owners which entry points to seal.",
      "If neighbouring flats or the building's garbage room are part of the problem, we say so plainly, so you can raise it with the landlord or building management rather than paying for repeat treatments.",
    ],
    faqs: [
      {
        question: "Can you treat bed bugs in an International City flat?",
        answer:
          "Yes. We inspect beds, sofas, skirting and furniture joints, treat the affected rooms and explain how to prepare the flat. Bed bugs usually need a follow-up visit, which we agree with you at the start.",
      },
      {
        question: "Do you do pest control for shops and restaurants in International City?",
        answer:
          "Yes. We treat kitchens, stores and drains in food outlets and shops, scheduled around opening hours, and point out gaps and drains where pests are getting in.",
      },
    ],
  },
  "pest-control:deira": {
    title: "Pest Control in Deira Homes, Shops and Restaurants",
    metaDescription:
      "Pest control in Deira for apartments, shops, restaurants and warehouses: cockroaches, rodents, bed bugs and ants treated after an inspection.",
    quickAnswer:
      "Pest control in Deira covers older apartment buildings, shops, restaurants, warehouses and staff accommodation around the Creek and the souks. Cockroaches and rodents are the most common problems in this dense, older district, so each job starts with finding the entry points and harbourage before any treatment.",
    paragraphs: [
      "Builders put up much of Deira decades ago, with tightly packed buildings, shared drainage and ground-floor trading. Older drain lines, gaps around pipes and cluttered store rooms give cockroaches and rodents places to hide, so after treating we advise on sealing and clearing.",
      "Restaurants, groceries and food stores need treatment that fits around trading and stock. We plan visits early, late or on quieter days and treat kitchens, store rooms and drains without contaminating food areas.",
      "Staff accommodation and shared flats need every room treated together; treating one room while pests live on in the next is the usual reason a problem keeps coming back.",
    ],
    faqs: [
      {
        question: "Do you deal with rats and mice in Deira?",
        answer:
          "Yes. We look for droppings, gnaw marks and runs to find how rodents are getting in, treat the problem and tell you which openings, drains or stored goods need attention so they do not return.",
      },
      {
        question: "Can you treat a Deira restaurant without closing it?",
        answer:
          "Usually, yes. We schedule the treatment outside service hours and explain what you need to cover or move, so the kitchen can reopen as planned.",
      },
    ],
  },
  "pest-control:jumeirah-village-circle": {
    title: "Pest Control in JVC Apartments and Townhouses",
    metaDescription:
      "Pest control in JVC for apartments, townhouses and villas: cockroaches, ants, bed bugs and garden pests treated after inspection. Move-in treatments too.",
    quickAnswer:
      "Pest control in Jumeirah Village Circle covers the mid-rise apartment buildings and the townhouses and villas between them. Apartments mostly need cockroach, ant and bed bug treatment, while homes with gardens also see ants, mosquitoes and rodents, so we inspect first and treat what the property actually has.",
    paragraphs: [
      "JVC has a steady turnover of tenants, and many people book a treatment before moving in, so a flat starts clean rather than inheriting the last occupant's pests. A move-in treatment is easiest while the flat is still empty.",
      "Building work on plots across the community can push pests towards finished buildings, and new buildings still have gaps around pipes and fittings. We point out openings in kitchens and bathrooms that are worth sealing after the treatment.",
      "Townhouses and villas with gardens add outdoor sources: standing water in planters and drains for mosquitoes, and ant trails coming in from the garden. Treating the perimeter as well as the inside gives longer-lasting results.",
    ],
    faqs: [
      {
        question: "Should I get pest control before moving into a JVC apartment?",
        answer:
          "It is worth it, especially if the flat has had several tenants. An empty flat is quicker to treat thoroughly, and you know the kitchen and bathrooms are clear before you unpack.",
      },
      {
        question: "Do you treat gardens at JVC townhouses?",
        answer:
          "Yes. We treat the garden perimeter, drains and planters as well as the inside, and advise on clearing standing water that breeds mosquitoes.",
      },
    ],
  },
  "pest-control:al-barsha": {
    title: "Pest Control for Al Barsha Villas and Apartments",
    metaDescription:
      "Pest control in Al Barsha for independent villas and apartments: cockroaches, ants, rodents, bed bugs and garden pests, treated after an inspection.",
    quickAnswer:
      "Pest control in Al Barsha covers the independent villas of Al Barsha 1, 2 and 3 and Al Barsha South, and the apartment buildings near Mall of the Emirates. Villas with gardens and older buildings both give pests places to hide, so we find the source and entry points before choosing a treatment.",
    paragraphs: [
      "Independent villas in Al Barsha are not maintained by a community, so the owner is responsible for pests inside and out. Gardens, outdoor stores, roof water tanks and drains are common sources, and rodents can get in through gaps around garden walls and pipes.",
      "In the older apartment buildings, cockroaches tend to come up through kitchen and bathroom drains and shared shafts. Treating the drains and sealing gaps around pipes helps a flat stay clear between tenants.",
      "We can treat villas used as offices or clinics, which are common in parts of Al Barsha, outside working hours.",
    ],
    faqs: [
      {
        question: "Do you treat rodents in Al Barsha villas?",
        answer:
          "Yes. We trace how rodents are getting in, usually through gaps at walls, doors, pipes or drains, treat the problem and advise on sealing the openings.",
      },
      {
        question: "Why do cockroaches keep coming back in my Al Barsha apartment?",
        answer:
          "Often they are coming from drains or neighbouring units. We treat the drains and kitchen areas and show you which gaps to seal, which makes a repeat problem much less likely.",
      },
    ],
  },
  "pest-control:dubai-marina": {
    title: "Pest Control in Dubai Marina Towers",
    metaDescription:
      "Pest control in Dubai Marina apartments: cockroach, bed bug and ant treatment in towers and holiday lets, with access arranged with your building.",
    quickAnswer:
      "Pest control in Dubai Marina is mostly treatment inside high-rise apartments and holiday lets: cockroaches coming up through drains and service shafts, ants, and bed bugs that arrive with luggage. We arrange access with your tower's management and plan the visit so you can use the flat again the same day where possible.",
    paragraphs: [
      "In a tower, pests rarely start in one flat. Cockroaches travel through drains, shared risers and garbage chute rooms, so we treat kitchen and bathroom drains and the gaps around pipes, not just the cupboards where you saw them.",
      "Many Marina apartments are short-term rentals, where bed bugs arrive in guests' luggage. Owners and operators can book a treatment between bookings and prepare the room beforehand, so it can be cleaned and re-let quickly.",
      "If the source is a shared area such as a chute room or a neighbouring flat, we tell you, so you can ask building management to deal with it.",
    ],
    faqs: [
      {
        question: "Can you treat bed bugs in a Dubai Marina holiday home between guests?",
        answer:
          "Yes. Tell us the gap between bookings and we plan the treatment and any follow-up around it, with instructions on preparing the room.",
      },
      {
        question: "Do I need building permission for pest control in my Marina tower?",
        answer:
          "Most towers ask contractors to register before working in an apartment. Give us the tower name and we arrange access with building management.",
      },
    ],
  },
  "pest-control:business-bay": {
    title: "Pest Control for Business Bay Apartments and Offices",
    metaDescription:
      "Pest control in Business Bay for apartments, offices and food outlets: cockroaches, ants and bed bugs treated, with office visits outside working hours.",
    quickAnswer:
      "Pest control in Business Bay covers apartments, hotel apartments, offices and food outlets in the towers along the canal. Office pantries and restaurant kitchens attract cockroaches and ants, while apartments and short lets need cockroach and bed bug treatment, so we inspect each unit and time the visit around its use.",
    paragraphs: [
      "Offices in Business Bay usually want pest control done when staff are out. We treat pantries, kitchens, washrooms and drains early in the morning, in the evening or at weekends, as your building allows.",
      "Cafés and restaurants on the lower floors of the towers need regular treatment of kitchens and drains, planned around service to protect food areas.",
      "In residential towers, as in the rest of Business Bay, pests travel through drains and service shafts, so treating the drains and sealing gaps around pipes matters as much as treating the visible areas.",
    ],
    faqs: [
      {
        question: "Can you do pest control in a Business Bay office after hours?",
        answer:
          "Yes, if the building allows it. We agree the timing with you and building management so the office is ready to use the next working day.",
      },
      {
        question: "Do you treat hotel apartments in Business Bay?",
        answer:
          "Yes. We treat serviced and hotel apartments for cockroaches, ants and bed bugs, timed around guest bookings.",
      },
    ],
  },
  "ac-maintenance-repair:palm-jumeirah": {
    title: "AC Repair and Servicing on Palm Jumeirah",
    metaDescription:
      "AC repair and maintenance on Palm Jumeirah for frond villas and trunk apartments: salt-air coil cleaning, leaks, noisy units and holiday home checks.",
    quickAnswer:
      "AC repair on Palm Jumeirah covers the ducted and split systems in frond villas and the fan coil units in the island's apartment buildings. Salt in the sea air corrodes outdoor condensers and clogs coils faster than inland, so regular cleaning and early repairs keep cooling steady through the summer.",
    paragraphs: [
      "Frond villas have their condensers outside, a short distance from the sea. Salt settles on the fins, corrodes copper and aluminium and makes the unit work harder, so we clean and inspect outdoor units more often here and spot corrosion before it causes a gas leak.",
      "Many apartment buildings on the trunk run on district cooling, where your AC is a fan coil unit fed with chilled water. Problems there are usually inside the unit: filters, coils, drain trays, thermostats and fan motors, which we service in the apartment.",
      "Palm homes left empty while owners travel can have AC faults and drain leaks go unnoticed. We can check and run the system before you or your guests arrive.",
    ],
    faqs: [
      {
        question: "Why does my Palm Jumeirah villa AC need servicing so often?",
        answer:
          "Salt and humidity build up on the outdoor coil and fins, reducing cooling and corroding parts. Cleaning and checking the outdoor units every few months slows that down and helps avoid gas leaks.",
      },
      {
        question: "Can you check my Palm apartment's AC before guests arrive?",
        answer:
          "Yes. With access arranged through your building or agent, we test cooling, clean filters, check the drain line and tell you if anything needs repair.",
      },
    ],
  },
  "ac-maintenance-repair:international-city": {
    title: "AC Repair in International City Apartments",
    metaDescription:
      "AC repair and maintenance in International City: cooling faults, water leaks, noise and gas checks for apartments, shops and offices in the clusters.",
    quickAnswer:
      "AC repair in International City covers apartments, shops and small offices across the country clusters. Most calls are for units that stop cooling, leak water or get noisy after years of heavy summer use. We check which system the building has, find the fault and quote before repairing.",
    paragraphs: [
      "Buildings in International City are a mix of older and newer blocks, and the AC system depends on the building. We check whether your flat has its own split units or takes cooling from a central system before diagnosing, because the fix and who is responsible for it differ.",
      "Many flats are rented, and AC units often go without regular cleaning between tenants. The usual causes of weak cooling and water dripping indoors are dirty filters and coils, blocked drain lines and worn fan motors.",
      "Shops and offices on the ground floors run their AC all day. We can service them early or late to avoid closing during business hours.",
    ],
    faqs: [
      {
        question: "Why is water dripping from my International City AC?",
        answer:
          "Usually, dust and sludge block the drain line or tray, or a dirty filter has iced up the coil. We clean the drain and coil and check the unit drains properly.",
      },
      {
        question: "Do you repair AC for shops in International City?",
        answer:
          "Yes. We service and repair AC in shops and offices, timed around opening hours where possible.",
      },
    ],
  },
  "ac-maintenance-repair:deira": {
    title: "AC Repair in Deira Homes, Shops and Offices",
    metaDescription:
      "AC repair in Deira for apartments, shops, offices and staff accommodation: split, window and ducted units serviced, leaks and cooling faults fixed.",
    quickAnswer:
      "AC repair in Deira covers older apartment buildings, shops, offices and staff accommodation, where split units, older window units and ducted systems are all common. Many units here run hard for years, so we diagnose whether a repair is worth it or whether replacement makes more sense, and quote before any work.",
    paragraphs: [
      "Deira's older buildings often have AC units that are many years old. When an old unit fails, we tell you honestly whether a repair is worth the cost or whether a replacement will save money over the next few summers.",
      "Shops, restaurants and offices need cooling all day, so a breakdown costs trade. We prioritise getting the unit working and can schedule servicing before or after opening hours.",
      "Staff accommodation with several units benefits from a regular service plan, cleaning filters and coils on a schedule so units do not fail one after another in the hottest months.",
    ],
    faqs: [
      {
        question: "Do you still repair window AC units in Deira?",
        answer:
          "Yes. We service and repair window units as well as split and ducted systems, and tell you when replacing an old unit is better value than repairing it.",
      },
      {
        question: "Can you service all the AC units in a Deira staff accommodation building?",
        answer:
          "Yes. We can clean and service every unit in one planned visit or on a regular schedule, which helps avoid breakdowns in summer.",
      },
    ],
  },
  "ac-maintenance-repair:al-barari": {
    title: "AC Repair and Maintenance in Al Barari Villas",
    metaDescription:
      "AC repair and maintenance in Al Barari villas and apartments: ducted and split systems serviced, leaks, damp-related issues and noisy units fixed.",
    quickAnswer:
      "AC repair in Al Barari covers large villas with ducted and split systems and the community's low-rise apartment buildings. Dense planting and water features keep humidity higher than in most of Dubai, so coils, drain lines and outdoor units need regular cleaning to keep the AC cooling and stop leaks.",
    paragraphs: [
      "Al Barari's gardens are its signature, but leaves, pollen and irrigation spray collect on outdoor condensers that sit among the planting. We clear and clean outdoor units and check there is enough space around them for air to flow.",
      "Large villas usually have ducted systems serving several zones. When one area stops cooling, the cause can be a thermostat, a damper, a blocked filter or the unit itself, so we test the whole system rather than just the room you mention.",
      "Higher humidity means more condensate, so blocked drain lines and stained ceilings are a common call here. Clearing the drains as part of servicing prevents water damage.",
    ],
    faqs: [
      {
        question: "Why does my Al Barari villa AC leak water?",
        answer:
          "Most often the condensate drain is blocked, and humidity makes that more likely. We clear and flush the drain line, check the tray and pump if fitted, and look for the cause.",
      },
      {
        question: "Do you service ducted AC in Al Barari villas?",
        answer:
          "Yes. We service ducted and split systems, including filters, coils, drains, thermostats and duct connections, and can add duct cleaning if needed.",
      },
    ],
  },
  "plumbing:jumeirah-village-circle": {
    title: "Plumber in JVC: Apartments and Townhouses",
    metaDescription:
      "Plumber in JVC for apartments and townhouses: leaks, dripping mixers, blocked drains, water heaters and handover snags fixed. Quote before work starts.",
    quickAnswer:
      "Plumbing services in Jumeirah Village Circle cover the community's apartment buildings and its townhouses and villas. Typical jobs are leaks under sinks, dripping mixers, slow shower drains, water heater faults and snags in newly handed-over units, all diagnosed first and quoted before work starts.",
    paragraphs: [
      "Many JVC buildings are recently finished, and new units often have small plumbing snags: loose connections under basins, mixers that drip, shower drains that empty slowly or toilets that keep running. These are quick fixes, and worth doing before they damage cabinets or flooring.",
      "With tenants moving in and out regularly, landlords often book a plumbing check between tenancies to fix leaks and blockages before the next handover inspection.",
      "Townhouses and villas add jobs apartments do not have, such as outdoor taps, garden irrigation connections and the home's own water heater.",
    ],
    faqs: [
      {
        question: "Can you fix plumbing snags in a new JVC apartment?",
        answer:
          "Yes. Send us your snag list and photos, and we fix leaks, loose fittings, running toilets and slow drains in one visit where possible.",
      },
      {
        question: "Who fixes a leak in my JVC apartment, me or the building?",
        answer:
          "Leaks inside your apartment, from its pipes, fittings and appliances, are usually the owner's or tenant's responsibility. Leaks from shared risers or the floor above are normally for building management. We tell you which it is.",
      },
    ],
  },
  "plumbing:international-city": {
    title: "Plumber in International City",
    metaDescription:
      "Plumber in International City: blocked drains, leaks, low water pressure, water heaters and bathroom repairs for apartments, shops and restaurants.",
    quickAnswer:
      "Plumbing services in International City cover apartments, shops and restaurants across the country clusters. In these well-used buildings, the most common jobs are blocked kitchen and bathroom drains, leaking pipes and fittings, weak water flow and worn water heaters. We check and quote each one before repairing it.",
    paragraphs: [
      "Several people often share an International City flat, and kitchen drains block with grease and food waste. We clear the blockage and check the trap and pipework, so it does not come back a week later.",
      "Worn mixers, cistern parts and water heater thermostats are common in older units. We replace them with parts that match what is installed and tell you when an old heater is better replaced.",
      "Restaurants and food outlets on the ground floors need grease-related drain work done quickly and outside service where possible.",
    ],
    faqs: [
      {
        question: "Can you unblock a kitchen drain in International City today?",
        answer:
          "Send us your cluster and building on WhatsApp and we confirm the earliest slot. We clear the drain and check the pipework under the sink.",
      },
      {
        question: "Why is the water pressure low in my International City flat?",
        answer:
          "It can be scale in the mixers or aerators, a partly closed valve, a fault in the flat's pipework or a problem with the building's supply. We check the flat side and tell you if the building needs to look at its pumps.",
      },
    ],
  },
  "plumbing:dubai-marina": {
    title: "Plumber in Dubai Marina Apartments",
    metaDescription:
      "Plumber in Dubai Marina for apartments and penthouses: leaks to the flat below, blocked drains, water heaters and fittings, with tower access arranged.",
    quickAnswer:
      "Plumbing services in Dubai Marina are almost all inside high-rise apartments and penthouses: leaks that reach the flat below, blocked drains, water heater faults and worn bathroom fittings. We arrange access with your tower's management and work within its permitted hours.",
    paragraphs: [
      "In a tower, a small leak rarely stays small: water finds its way into the ceiling of the apartment below, and building management may ask you to fix it quickly. We trace the source, whether a fitting, a waste connection or a pipe in the wall, and repair it with as little opening up as possible.",
      "Many Marina apartments have their own electric water heater inside a cupboard or above a false ceiling. Thermostat and element faults are common, and we replace parts or the heater as needed.",
      "Older towers in the Marina still have original mixers, cisterns and shower fittings. Replacing worn ones stops drips and running toilets that waste water.",
    ],
    faqs: [
      {
        question: "My Dubai Marina neighbour says water is coming through their ceiling. What should I do?",
        answer:
          "Turn off the water to the affected fixture if you can, and book a plumber. We find the source in your apartment, repair it and tell you if the leak is actually from a shared pipe that building management must fix.",
      },
      {
        question: "Do you fix water heaters in Dubai Marina apartments?",
        answer:
          "Yes. We repair and replace electric water heaters, including those installed above false ceilings, and check the valves and connections.",
      },
    ],
  },
  // ---- Batch 2 of the service + area expansion (Nov 2026) ----
  "electrical:dubai-marina": {
    title: "Electrician for Dubai Marina Apartments",
    metaDescription:
      "Electrician in Dubai Marina for apartments and penthouses: tripping breakers, dead sockets, lighting and DB faults, with tower access arranged.",
    quickAnswer:
      "Electrical services in Dubai Marina are mostly inside high-rise apartments and penthouses: breakers that keep tripping, sockets or lights that stop working, distribution board faults and new lighting or appliance points. We arrange access with your tower's management, find the cause before replacing anything and quote first.",
    paragraphs: [
      "Every Marina apartment has its own distribution board, usually in a cupboard near the entrance or kitchen. When a breaker trips again and again, the cause is often one appliance or one wet circuit, such as a balcony socket, a bathroom fan or a water heater, so we test circuit by circuit instead of just resetting the board.",
      "Lighting is the most common upgrade in Marina apartments: replacing old downlights with LED fittings, adding dimmers or fitting pendant lights over a dining table or kitchen island. We work with the existing false ceiling and tell you before cutting any new openings.",
      "If a fault is on the building's side, such as the supply to your unit or a shared riser, we explain what we found so building management can deal with it.",
    ],
    faqs: [
      {
        question: "Why does the breaker keep tripping in my Dubai Marina apartment?",
        answer:
          "Usually a faulty appliance, a damp socket or an overloaded circuit. We isolate each circuit to find the cause, repair it and only replace the breaker if it is faulty itself.",
      },
      {
        question: "Can you change the lights in my Marina apartment to LED?",
        answer:
          "Yes. We replace downlights and fittings, add dimmers where they are compatible and make sure the new fittings suit the existing ceiling cut-outs.",
      },
    ],
  },
  "electrical:international-city": {
    title: "Electrician in International City",
    metaDescription:
      "Electrician in International City for apartments, shops and restaurants: sockets, lights, tripping breakers, DB repairs and new points, quoted before work.",
    quickAnswer:
      "Electrical services in International City cover apartments, shops and restaurants across the country clusters. Typical calls are sockets and switches that have stopped working, lights that flicker, breakers that trip under heavy load and new points for appliances, all diagnosed and quoted before the repair.",
    paragraphs: [
      "Several people often share an International City flat and run several appliances at once: AC units, fridges, water heaters, kettles and washing machines. Overloaded extension leads and adaptors are a common cause of tripping and scorched sockets, so we add properly rated sockets where you need them instead of more adaptors.",
      "Shops and restaurants on the ground floors run fridges, display lighting and kitchen equipment all day. We repair faults quickly and can schedule rewiring or new points outside trading hours.",
      "In older units, worn switches, loose connections and tired light fittings are worth replacing before they fail. We tell you which parts are fine to keep.",
    ],
    faqs: [
      {
        question: "My International City flat's socket is burnt. Is it dangerous?",
        answer:
          "A scorched socket means a loose connection or an overload, so stop using it. Switch off that circuit at the board and book a repair; we replace the socket and check the wiring behind it.",
      },
      {
        question: "Can you add sockets in my International City shop?",
        answer:
          "Yes. We add sockets and dedicated points for fridges, counters and equipment, sized for the load, and can do the work outside opening hours.",
      },
    ],
  },
  "villa-maintenance:al-barsha": {
    title: "Villa Maintenance in Al Barsha",
    metaDescription:
      "Villa maintenance in Al Barsha for independent family villas: AC, plumbing, electrical, roof tanks, painting and repairs, one-off or yearly.",
    quickAnswer:
      "Villa maintenance in Al Barsha looks after independent family villas in Al Barsha 1, 2, 3 and Al Barsha South. No master community handles shared systems here, so the owner is responsible for everything from the roof tank to the boundary wall. We cover AC, plumbing, electrical, painting and repairs in one visit or on a yearly plan.",
    paragraphs: [
      "Many Al Barsha villas have stood for twenty years or more, and owners have extended or reworked them over time. Pumps, roof water tanks, water heaters and electrical boards from different periods sit side by side, so we inspect before we quote.",
      "Each villa has its own pump and rooftop or underground water tank. Low pressure, noisy pumps and dirty tanks are common calls, and they are easy to include in a regular maintenance visit.",
      "Boundary walls, gates, outdoor majlis areas and flat roofs face the sun every day. Repainting, resealing and waterproofing them before the summer avoids larger repairs later.",
    ],
    faqs: [
      {
        question: "Can you maintain an older villa in Al Barsha?",
        answer:
          "Yes. We inspect the AC, plumbing, pump, tank and electrics first, tell you what is worth repairing and what needs replacing, and quote before starting.",
      },
      {
        question: "Do you service water pumps and roof tanks in Al Barsha villas?",
        answer:
          "Yes. We repair and replace villa water pumps and clean and disinfect rooftop and underground tanks.",
      },
    ],
  },
  "villa-maintenance:jumeirah-park": {
    title: "Villa Maintenance in Jumeirah Park",
    metaDescription:
      "Villa maintenance in Jumeirah Park for Legacy, Regional and Heritage villas: AC, plumbing, electrical, garden lighting and painting, one-off or on a plan.",
    quickAnswer:
      "Villa maintenance in Jumeirah Park covers the community's detached Legacy, Regional and Heritage villas: AC, plumbing, electrical, garden lighting, painting and general repairs. With homes now well over a decade old, owners and landlords are moving from fixing breakdowns to planned upkeep, which we offer as one-off visits or a yearly plan.",
    paragraphs: [
      "Jumeirah Park villas are large, with several AC zones, more than one water heater and long runs of pipework to bathrooms on both floors. A planned visit checks all of them together, so we replace a worn part before it fails in the summer.",
      "The three villa styles differ in layout and finishes, and many owners have extended or remodelled. We note how your villa is set up on the first visit, so later visits start from what is actually installed.",
      "Gardens on the bigger plots bring outdoor work too: irrigation leaks near the house, garden and façade lighting, and paint and sealant on exterior walls and pergolas.",
    ],
    faqs: [
      {
        question: "Do you offer yearly maintenance plans for Jumeirah Park villas?",
        answer:
          "Yes. After inspecting the villa we propose a plan with scheduled AC, plumbing and electrical checks and agreed call-outs, quoted in writing.",
      },
      {
        question: "Can you get a Jumeirah Park villa ready for new tenants?",
        answer:
          "Yes. We check and repair AC, plumbing, electrics and fittings and repaint where needed so the villa is ready for handover.",
      },
    ],
  },
  "leak-detection:the-springs-and-the-meadows": {
    title: "Leak Detection in The Springs and The Meadows",
    metaDescription:
      "Water leak detection in The Springs and The Meadows: hidden leaks in townhouses and villas traced to the source, from bathrooms to garden pipes.",
    quickAnswer:
      "Leak detection in The Springs and The Meadows traces hidden water leaks in the communities' townhouses and villas. With homes now around twenty years old, the usual sources are the original pipework, bathroom waterproofing and garden supply lines, so we find the exact point of the leak before we open anything up.",
    paragraphs: [
      "In older Springs townhouses, a damp patch on a ground-floor ceiling is often a failed shower tray seal or bathroom waterproofing upstairs rather than a burst pipe. Finding which one it is decides whether the repair is a small reseal or a bathroom that needs re-waterproofing.",
      "A water bill that has risen with no visible leak can point to a pipe under the floor or a garden supply line. We check the meter with everything off, then narrow the leak down to a section of pipe.",
      "In The Meadows' larger villas, pool and irrigation lines run close to the house, and a leak there can show up as damp at the base of a wall. We check outdoor lines as well as the plumbing inside.",
    ],
    faqs: [
      {
        question: "My Springs townhouse has a damp ceiling below the bathroom. What is leaking?",
        answer:
          "Most often the shower or bath seal, a waste connection or the waterproofing under the tiles. We test each to find the source, then quote the repair.",
      },
      {
        question: "My water bill went up but I cannot see a leak. Can you find it?",
        answer:
          "Yes. We check the meter with all taps off to confirm a leak, then trace it room by room and along the garden lines to the exact spot.",
      },
    ],
  },
  "carpentry:international-city": {
    title: "Carpenter in International City",
    metaDescription:
      "Carpenter in International City for flats and shops: door repairs, locks and hinges, kitchen cabinets, wardrobes and shop counters and shelving.",
    quickAnswer:
      "Carpentry services in International City cover apartments, shops and restaurants across the country clusters. Typical jobs are doors that stick or will not lock, broken hinges and cabinet doors, worn kitchen and wardrobe units, and shelving or counters for shops, measured and quoted before the work.",
    paragraphs: [
      "Busy, often shared flats wear doors, hinges and handles quickly. Realigning a sagging door, replacing hinges or fitting a new lock is usually a single visit, and stops a small problem turning into a damaged frame.",
      "Kitchen cabinets around the sink take water damage over time, with swollen boards and doors that no longer close. We replace damaged panels and doors to match the existing units where possible, rather than the whole kitchen.",
      "Shops and food outlets on the ground floors often need shelving, display units, counters or storage. We measure on site and build to fit the space.",
    ],
    faqs: [
      {
        question: "Can you fix a bedroom door that will not close in my International City flat?",
        answer:
          "Yes. We adjust or replace the hinges, plane the door if it is catching and refit the latch or lock so it closes properly.",
      },
      {
        question: "Do you make shelving for shops in International City?",
        answer:
          "Yes. We measure the space and build shelving, counters and storage to suit what you sell.",
      },
    ],
  },
  "deep-cleaning:mirdif": {
    title: "Deep Cleaning for Mirdif Villas and Apartments",
    metaTitle: "Deep & Floor Cleaning in Mirdif",
    metaDescription:
      "Deep cleaning in Mirdif for family villas and apartments: kitchens, bathrooms, floors and majlis areas, move-in and move-out cleans. Scope agreed first.",
    quickAnswer:
      "Deep cleaning in Mirdif covers the area's large family villas and townhouses and the apartments in Uptown Mirdif and Mirdif Hills. Villas here have big floor areas, majlis rooms and outdoor spaces, so we agree exactly which rooms, floors and areas the clean includes, and price on that scope.",
    paragraphs: [
      "Large Mirdif villas mean large floor areas, often tiled or marble, plus staircases and several bathrooms. Floors, grout and bathroom tiles are where most of the time goes, and where a deep clean shows most.",
      "Majlis rooms, outdoor seating areas and covered parking collect the fine dust that blows in from the desert side of the city. We include them only if you want, so you pay for the areas you use.",
      "Families moving between Mirdif villas often book a clean before moving in or after moving out, and after renovation or painting, when dust gets into cupboards, vents and window tracks.",
    ],
    faqs: [
      {
        question: "Do you clean marble and tiled floors in Mirdif villas?",
        answer:
          "Yes. Floors, skirting and grout are part of the deep clean. Tell us the floor types when you book so we bring suitable products.",
      },
      {
        question: "Can you clean a Mirdif villa after painting or renovation?",
        answer:
          "Yes. A post-renovation clean removes dust from floors, cupboards, vents, windows and fittings so the villa is ready to live in.",
      },
    ],
  },
  "renovation-fit-out:al-barari": {
    title: "Villa Renovation in Al Barari",
    metaTitle: "Villa Renovation & Fit-Out in Al Barari",
    metaDescription:
      "Villa renovation in Al Barari: bathrooms, kitchens, flooring, joinery and interior upgrades, coordinated as one project with the scope agreed upfront.",
    quickAnswer:
      "Renovation in Al Barari is mostly upgrading large villas: bathrooms, kitchens, flooring, joinery, lighting and interior layouts, coordinated as one project. Al Barari homes have generous glazing, timber details and humid gardens around them, so we choose materials and waterproofing for that setting and agree the scope before work starts.",
    paragraphs: [
      "Bathroom renovation is the most common request here. Removing old finishes, re-waterproofing the wet areas and fitting new sanitaryware is done in that order, because the waterproofing under the tiles is what protects the rooms below.",
      "The humid microclimate of Al Barari's gardens affects timber and joinery. For new doors, wardrobes and kitchen units we use materials and finishes that cope with moisture, and seal joinery near outside doors and glazing.",
      "Exterior changes and extensions in Al Barari usually need the community's approval before work starts. We give you a written scope of the work to include with your application, and keep interior work separate so it can start straight away.",
    ],
    faqs: [
      {
        question: "Can you renovate the bathrooms in my Al Barari villa?",
        answer:
          "Yes. We strip out, re-waterproof, re-tile and fit new sanitaryware and fittings, with the full scope and price agreed first.",
      },
      {
        question: "Do I need approval to renovate my Al Barari villa?",
        answer:
          "Interior work often does not, but exterior changes and extensions usually need community approval. Check with your community first; we can give you a written scope of work for the application.",
      },
    ],
  },
  "painting:motor-city": {
    title: "Painters in Motor City",
    metaDescription:
      "Painting services in Motor City for Uptown apartments and Green Community townhouses: interior repaints, move-out painting and exterior walls. Free quote.",
    quickAnswer:
      "Painting services in Motor City cover the low-rise apartments of Uptown Motor City and the townhouses and villas of Green Community. Most jobs are interior repaints between tenancies, refreshing rooms after years of family life and repainting sun-faded garden walls and terraces on the townhouses.",
    paragraphs: [
      "Uptown Motor City apartments change tenants regularly, and landlords and tenants often need a repaint in the original colour before handover. We fill holes from pictures and shelves, repaint walls and ceilings and leave the apartment clean.",
      "Green Community townhouses have stairwells and double-height spaces that need proper access equipment, and walls marked by years of use. Filling and sanding before painting is what makes an older wall look new again.",
      "Garden walls, terrace parapets and pergolas on the townhouses take strong sun and irrigation spray. Exterior-grade paint and good preparation stop flaking; check community rules before changing an exterior colour.",
      "Uptown landlords can compare apartment sizes and prices on [[apartment painting|/services/apartment-painting]], and Green Community owners can see [[villa painting|/services/villa-painting]] for townhouses. The [[Motor City|/areas/motor-city]] page lists our other services in the community.",
    ],
    faqs: [
      {
        question: "Can you repaint my Uptown Motor City apartment before I hand it back?",
        answer:
          "Yes. Tell us the handover date. We fill marks and holes, repaint in the original colour and finish before the inspection.",
      },
      {
        question: "Do you paint stairwells in Motor City townhouses?",
        answer:
          "Yes. We use suitable access equipment for stairwells and high walls and protect the stairs and floors while we work.",
      },
    ],
  },
};

export function getAreaGuide(serviceSlug: string, areaSlug: string): AreaGuide | null {
  return areaGuides[`${serviceSlug}:${areaSlug}`] ?? null;
}
