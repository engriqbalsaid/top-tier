import type { FAQItem } from "@/types";

// One page per Dubai area (/areas/<area-slug>): what the homes there are like,
// what they usually need, and links to every service we offer in that area
// (the service + area page where one exists, otherwise the service page).
// Hand-written per area: no sentence here is shared with another area, with the
// service + area guides in area-content.ts or with the service pages.
// Downtown Dubai and Meydan have area hub pages instead (area-hubs.ts), so they
// are listed on /areas but have no entry here.

export interface AreaPage {
  slug: string; // the area slug from dubai-areas.ts
  homes: ("villa" | "apartment" | "office")[]; // decides which services are linked
  summary: string; // one line for the card on /areas
  metaTitle: string; // "| Top Tier" is appended
  metaDescription: string;
  h1: string;
  intro: string;
  aboutHeading: string;
  paragraphs: string[]; // short paragraphs, one or two sentences each
  places: string[]; // communities, clusters or buildings within the area
  faqs: FAQItem[];
  nearby: string[]; // area slugs linked at the bottom of the page
}

export const areaPages: AreaPage[] = [
  {
    slug: "dubai-marina",
    homes: ["apartment"],
    summary: "Waterfront towers and penthouses around the marina canal.",
    metaTitle: "Dubai Marina Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Dubai Marina for apartments and penthouses: AC, plumbing, electrical, painting and handyman work, planned around your building's rules.",
    h1: "Home Maintenance in Dubai Marina",
    intro:
      "Repairs and upkeep for Dubai Marina apartments and penthouses, from a dripping tap to a full repaint, arranged around your tower's access rules.",
    aboutHeading: "Looking After a Dubai Marina Apartment",
    paragraphs: [
      "Dubai Marina is high-rise living almost from end to end, with towers lining the canal and the promenade. Many of them were finished in the 2000s.",
      "In the older towers, the original fittings are often what fails first: worn mixers, tired fan coil units and grout that has started to crack.",
      "Most buildings ask contractors for an access permit and set working hours. We send our documents ahead so the visit is not held up at reception.",
      "Humidity off the water means AC drain lines and balcony door seals need checking more often here than in inland communities.",
    ],
    places: [
      "Marina Promenade",
      "Marina Gate",
      "Cayan Tower",
      "Princess Tower",
      "Marina Walk",
      "Al Majara towers",
      "Marina Quays",
      "Dubai Marina Mall area",
    ],
    faqs: [
      {
        question: "Can you work in my Dubai Marina tower without disturbing the neighbours?",
        answer:
          "Yes. We keep noisy work within the hours your building allows and protect lifts and corridors when we bring materials in.",
      },
      {
        question: "Do you service fan coil AC units in Dubai Marina apartments?",
        answer:
          "Yes. Many Marina towers use fan coil units on central chilled water. We clean the coils, filters and drain trays and fix leaks and noise.",
      },
      {
        question: "Can I book one visit for a list of small jobs in my Marina apartment?",
        answer:
          "Yes. Send us the list and a few photos, and our handyman works through it in one visit. If a job needs a specialist, we tell you before we start.",
      },
    ],
    nearby: ["jumeirah-beach-residence", "jumeirah-lake-towers", "palm-jumeirah"],
  },
  {
    slug: "jumeirah-beach-residence",
    homes: ["apartment"],
    summary: "Beachfront apartment blocks along The Walk.",
    metaTitle: "JBR Home Maintenance & Repair Services",
    metaDescription:
      "Home maintenance in JBR (Jumeirah Beach Residence): AC, plumbing, electrical, painting and handyman repairs for beachfront apartments and holiday lets.",
    h1: "Home Maintenance in JBR",
    intro:
      "Maintenance and repairs for apartments in Jumeirah Beach Residence, for owners, tenants and holiday home operators.",
    aboutHeading: "What JBR Apartments Need",
    paragraphs: [
      "JBR is a row of apartment towers grouped into six clusters, right on the beach and above The Walk.",
      "Being this close to the sea, balcony railings, sliding door tracks and outdoor AC parts corrode faster than they would a few kilometres inland.",
      "A large share of JBR flats are short-term rentals. Repairs often need to fit into the gap between one guest and the next.",
      "Sand gets into balcony drains and door tracks, so cleaning them is part of keeping water out of the apartment in a storm.",
    ],
    places: ["Murjan", "Sadaf", "Bahar", "Rimal", "Amwaj", "Shams", "The Walk"],
    faqs: [
      {
        question: "Can you fix a JBR holiday let between two bookings?",
        answer:
          "Yes. Give us the check-out and check-in times and we plan the repair to finish in that window, leaving the apartment clean.",
      },
      {
        question: "Why do the sliding doors on my JBR balcony stick?",
        answer:
          "Usually sand and salt in the track, or worn rollers. We clean the track, replace rollers if needed and check the seals.",
      },
      {
        question: "Do you work in all six JBR clusters?",
        answer: "Yes. We work in Murjan, Sadaf, Bahar, Rimal, Amwaj and Shams.",
      },
    ],
    nearby: ["dubai-marina", "jumeirah-lake-towers", "palm-jumeirah"],
  },
  {
    slug: "business-bay",
    homes: ["apartment", "office"],
    summary: "Canal-side apartment and office towers next to Downtown.",
    metaTitle: "Business Bay Maintenance for Homes & Offices",
    metaDescription:
      "Maintenance in Business Bay for apartments and offices: AC, plumbing, electrical, painting, handyman and fit-out work, scheduled around your building.",
    h1: "Maintenance Services in Business Bay",
    intro:
      "Repairs and maintenance in Business Bay for apartment owners, tenants and businesses, in residential and office towers along the canal.",
    aboutHeading: "Homes and Offices in Business Bay",
    paragraphs: [
      "Business Bay mixes residential towers, hotel apartments and office buildings along the Dubai Water Canal.",
      "In offices, work often has to happen early, late or at weekends so the team can keep working. We agree the timing with you and the building first.",
      "Many of the residential towers are recent, so typical jobs are snagging, small fit-out changes and AC servicing rather than major repairs.",
      "Glass-fronted towers get a lot of sun, which puts extra load on the AC in west-facing units.",
    ],
    places: [
      "Bay Avenue",
      "Executive Towers",
      "Bay Square",
      "Marasi Drive",
      "Churchill Towers",
      "The Opus area",
      "Dubai Water Canal front",
    ],
    faqs: [
      {
        question: "Can you do office repairs in Business Bay outside working hours?",
        answer:
          "Yes, if your building allows it. We plan evening or weekend work with you and the building management in advance.",
      },
      {
        question: "Do you handle snagging in new Business Bay apartments?",
        answer:
          "Yes. We go through the snag list with you and fix the items that fall within our trades, such as paint, joinery, fittings and sealing.",
      },
      {
        question: "My west-facing apartment is hard to cool. Can you help?",
        answer:
          "We check the AC unit, filters, gas level and thermostat, and tell you whether the unit is working properly or is undersized for the room.",
      },
    ],
    nearby: ["jumeirah", "al-barsha", "dubai-silicon-oasis"],
  },
  {
    slug: "jumeirah-village-circle",
    homes: ["apartment", "villa"],
    summary: "Mid-rise apartments and townhouse clusters around a ring road.",
    metaTitle: "JVC Home Maintenance & Repair Services",
    metaDescription:
      "Home maintenance in JVC (Jumeirah Village Circle) for apartments and townhouses: AC, plumbing, electrical, painting and handyman repairs. Free quote.",
    h1: "Home Maintenance in JVC",
    intro:
      "Repairs and maintenance in Jumeirah Village Circle, for apartments in the mid-rise buildings and for the townhouses and villas between them.",
    aboutHeading: "Homes in Jumeirah Village Circle",
    paragraphs: [
      "JVC is laid out in numbered districts around a circular road, with a mix of mid-rise apartment buildings, townhouses and villas.",
      "Buildings here range from early ones to brand-new handovers, so jobs vary from replacing worn fittings to fixing snags in new units.",
      "Lots of JVC homes are rented out. Move-in and move-out repairs, repaints and AC servicing make up a big part of the work.",
      "Townhouses add jobs that apartments don't have, such as roof and terrace waterproofing and garden lighting.",
    ],
    places: ["District 10", "District 12", "District 13", "District 15", "District 16", "Circle Mall area", "Belgravia", "Bloom Heights"],
    faqs: [
      {
        question: "Do you repaint JVC apartments when a tenant moves out?",
        answer:
          "Yes. We fill holes and marks and repaint in the original colour, ready for the handover inspection.",
      },
      {
        question: "Can you fix snags in a newly handed-over JVC apartment?",
        answer:
          "Yes. Send us your snag list and we fix the items in our trades, such as paint, doors, fittings, silicone and tiles.",
      },
      {
        question: "Do you also maintain townhouses in JVC?",
        answer:
          "Yes. As well as apartments, we look after JVC townhouses and villas, including their roofs, terraces and outdoor lighting.",
      },
    ],
    nearby: ["al-barsha", "motor-city", "dubai-hills-estate"],
  },
  {
    slug: "arabian-ranches",
    homes: ["villa"],
    summary: "Family villas with gardens, around a golf course.",
    metaTitle: "Arabian Ranches Home Services & Repairs",
    metaDescription:
      "Home services in Arabian Ranches: AC, plumbing, electrical, painting, handyman, pool and water tank work for villas in Ranches 1, 2 and 3. Free quote.",
    h1: "Home Services in Arabian Ranches",
    intro:
      "Maintenance and repairs for villas across Arabian Ranches, Arabian Ranches 2 and Arabian Ranches 3, inside and out.",
    aboutHeading: "Villa Life in Arabian Ranches",
    paragraphs: [
      "Arabian Ranches is a family villa community built in phases, from the first Ranches to Ranches 2 and Ranches 3.",
      "The first phases were handed over in the early 2000s. Many of those villas now need AC replacement, rewiring of tired circuits or bathroom upgrades.",
      "Gardens, pools and water tanks are part of most homes here, so outdoor work is as common as indoor repairs.",
      "The community has rules on exterior changes and on contractor access. We follow them, and we tell you when a job needs approval first.",
    ],
    places: ["Alvorada", "Palmera", "Mirador", "Saheel", "Savannah", "Al Reem", "Hattan", "Terra Nova", "Rasha", "Samara", "Lila"],
    faqs: [
      {
        question: "Do you service the water tanks in Arabian Ranches villas?",
        answer:
          "Yes. We clean and disinfect villa water tanks and check the pump, float valve and pipework while we are there.",
      },
      {
        question: "Can you replace an old AC system in an original Ranches villa?",
        answer:
          "Yes. We check what is installed, recommend a replacement suited to the rooms and handle the removal and installation.",
      },
      {
        question: "Do I need community approval for exterior work in Arabian Ranches?",
        answer:
          "Changes to the look of the villa usually do. Like-for-like repairs often don't, but check with your community first and we can help with the details they ask for.",
      },
    ],
    nearby: ["motor-city", "damac-hills", "the-springs-and-the-meadows"],
  },
  {
    slug: "dubai-hills-estate",
    homes: ["villa", "apartment"],
    summary: "Newer villas, townhouses and apartments around a golf course and park.",
    metaTitle: "Dubai Hills Estate Home Services & Repairs",
    metaDescription:
      "Home services in Dubai Hills Estate for villas, townhouses and apartments: AC, plumbing, electrical, painting, handyman and pool work. Free quote.",
    h1: "Home Services in Dubai Hills Estate",
    intro:
      "Maintenance and repairs in Dubai Hills Estate for villa and townhouse owners and for the apartments around the park and the mall.",
    aboutHeading: "Homes in Dubai Hills Estate",
    paragraphs: [
      "Dubai Hills Estate is one of the newer master communities, with villas and townhouses around the golf course and apartment buildings near the park and Dubai Hills Mall.",
      "As the homes are relatively new, much of the work is preventive: first AC services, resealing wet areas and fixing small snags as the building settles.",
      "Villa owners often move on to upgrades, such as feature walls, extra lighting, built-in wardrobes and shade structures.",
    ],
    places: ["Sidra", "Maple", "Fairway Vistas", "Parkway Vistas", "Golf Place", "Club Villas", "Park Heights", "Collective", "Dubai Hills Mall area"],
    faqs: [
      {
        question: "My Dubai Hills villa is new. Does it still need AC servicing?",
        answer:
          "Yes. Dust from building work nearby clogs filters and coils, so a first service in the first year or two keeps the system efficient.",
      },
      {
        question: "Do you work in the Dubai Hills apartment buildings as well as villas?",
        answer:
          "Yes. We work in Park Heights, Collective and the other apartment buildings, as well as in the villa and townhouse clusters.",
      },
      {
        question: "Can you install extra lighting or a feature wall in my Dubai Hills home?",
        answer:
          "Yes. We add lighting points, install fittings and paint feature walls, and tell you if any change needs community approval.",
      },
    ],
    nearby: ["al-barsha", "al-barari", "jumeirah-village-circle"],
  },
  {
    slug: "al-barsha",
    homes: ["villa", "apartment"],
    summary: "Independent villas and low-rise apartments near Mall of the Emirates.",
    metaTitle: "Al Barsha Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Al Barsha for villas and apartments: AC, plumbing, electrical, painting, handyman and water tank work near Mall of the Emirates.",
    h1: "Home Maintenance in Al Barsha",
    intro:
      "Repairs and maintenance for the independent villas and apartment buildings of Al Barsha 1, 2, 3 and Al Barsha South.",
    aboutHeading: "Older Villas and Busy Apartment Blocks",
    paragraphs: [
      "Al Barsha is an established residential area: independent villas on their own plots, with low-rise apartment buildings closer to Mall of the Emirates and the main roads.",
      "Independent villas are not part of a managed community, so the owner is responsible for everything, from the roof to the water tank and the pump.",
      "Apartment buildings here see a lot of tenant turnover, which keeps move-out repairs and AC servicing in steady demand.",
    ],
    places: ["Al Barsha 1", "Al Barsha 2", "Al Barsha 3", "Al Barsha South", "Mall of the Emirates area", "Barsha Heights edge"],
    faqs: [
      {
        question: "Who maintains the water tank in an independent Al Barsha villa?",
        answer:
          "The owner or tenant, depending on the lease. We clean and disinfect the tank and check the pump and float valve.",
      },
      {
        question: "Can you fix a roof leak in an older Al Barsha villa?",
        answer:
          "Yes. We find where the water gets in, repair the waterproofing on the roof or terrace, and then repair the stained ceiling inside.",
      },
      {
        question: "Do you work in Al Barsha South as well?",
        answer: "Yes. We cover Al Barsha 1, 2 and 3 and Al Barsha South.",
      },
    ],
    nearby: ["jumeirah-village-circle", "dubai-hills-estate", "jumeirah"],
  },
  {
    slug: "mirdif",
    homes: ["villa", "apartment"],
    summary: "Spacious family villas near Uptown Mirdif and City Centre Mirdif.",
    metaTitle: "Mirdif Home Services & Villa Repairs",
    metaDescription:
      "Home services in Mirdif for family villas and apartments: AC, plumbing, electrical, painting, handyman, water tank and waterproofing work. Free quote.",
    h1: "Home Services in Mirdif",
    intro:
      "Maintenance and repairs for Mirdif's family villas and townhouses, and for the apartments in Uptown Mirdif and Mirdif Hills.",
    aboutHeading: "Family Homes in Mirdif",
    paragraphs: [
      "Mirdif is a long-established family area on the east side of the city, close to the airport, with large villas on independent plots and gated townhouse communities.",
      "Many villas have been extended or altered over the years, so pipework and wiring can be a mix of old and new. We check this before quoting.",
      "Flat roofs, water tanks on the roof and outdoor majlis areas are common here, and all of them need regular care in the summer heat.",
    ],
    places: ["Uptown Mirdif", "Mirdif Hills", "Ghoroob", "Shorooq", "Mirdif villas near City Centre Mirdif"],
    faqs: [
      {
        question: "My Mirdif villa has been extended. Can you work with the older wiring?",
        answer:
          "Yes. We trace the circuits first, tell you which parts are safe to keep and which need replacing, and quote before we start.",
      },
      {
        question: "Do you clean rooftop water tanks in Mirdif?",
        answer:
          "Yes. We clean and disinfect rooftop and underground tanks and check the cover so dust and insects stay out.",
      },
      {
        question: "Do you work in Ghoroob and Shorooq?",
        answer: "Yes. We work in the Ghoroob and Shorooq communities as well as in the independent villas across Mirdif.",
      },
    ],
    nearby: ["international-city", "dubai-silicon-oasis", "deira"],
  },
  {
    slug: "jumeirah-lake-towers",
    homes: ["apartment", "office"],
    summary: "Clusters of apartment and office towers around man-made lakes.",
    metaTitle: "JLT Maintenance for Apartments & Offices",
    metaDescription:
      "Maintenance in JLT (Jumeirah Lake Towers) for apartments and offices: AC, plumbing, electrical, painting, handyman and partition work. Free quote.",
    h1: "Maintenance Services in JLT",
    intro:
      "Repairs and maintenance in Jumeirah Lake Towers, for residents and for the many offices in the clusters around the lakes.",
    aboutHeading: "Apartments and Offices in JLT",
    paragraphs: [
      "JLT is made up of lettered clusters, each with towers set around man-made lakes. Some towers are residential, some are offices and some mix both.",
      "Most towers were finished between the late 2000s and early 2010s, so original AC units, water heaters and bathroom fittings are reaching the end of their life.",
      "Offices in JLT often need quick changes between tenants: partitions, repainting, lighting and data points, done before the new team moves in.",
    ],
    places: ["Cluster A to Z towers", "Almas Tower", "Lake Almas area", "Lake Elucio area", "JLT Park side"],
    faqs: [
      {
        question: "Can you refresh a JLT office before a new tenant moves in?",
        answer:
          "Yes. We repaint, repair partitions and ceilings, and change lighting and sockets to a schedule agreed with you and the building.",
      },
      {
        question: "The water heater in my JLT apartment is old. Can you replace it?",
        answer:
          "Yes. We remove the old heater, install a new one of the right size and check the valves and connections.",
      },
      {
        question: "Do you work in every JLT cluster?",
        answer: "Yes. We work in the residential and office towers across all JLT clusters.",
      },
    ],
    nearby: ["dubai-marina", "jumeirah-beach-residence", "emirates-hills"],
  },
  {
    slug: "the-springs-and-the-meadows",
    homes: ["villa"],
    summary: "Townhouses and villas around lakes and green spaces.",
    metaTitle: "Springs & Meadows Home Services & Repairs",
    metaDescription:
      "Home services in The Springs and The Meadows: AC, plumbing, electrical, painting, handyman, pool and garden-side repairs for townhouses and villas.",
    h1: "Home Services in The Springs & The Meadows",
    intro:
      "Maintenance and repairs for townhouses in The Springs and villas in The Meadows, part of the Emirates Living communities.",
    aboutHeading: "Townhouses and Villas Around the Lakes",
    paragraphs: [
      "The Springs is made up of compact townhouses, while The Meadows has larger detached villas. Both are set around lakes and green spaces.",
      "Most homes were handed over in the early 2000s. Common jobs now are AC replacements, kitchen and bathroom upgrades and fixing worn plumbing.",
      "Many owners also extend or reshape their outdoor space with pergolas, decking or new garden lighting.",
    ],
    places: ["Springs 1 to 15", "Meadows 1 to 9", "Springs Souk area", "Emirates Living"],
    faqs: [
      {
        question: "Can you upgrade the bathroom in my Springs townhouse?",
        answer:
          "Yes. We replace sanitaryware, tiles and fittings, and waterproof the wet area before the new tiles go down.",
      },
      {
        question: "Do you service swimming pools in The Meadows?",
        answer:
          "Yes. We maintain private villa pools, including the pump, filter and water balance, and repair leaks and tiles.",
      },
      {
        question: "Do you cover every Springs and Meadows phase?",
        answer: "Yes. We work across Springs 1 to 15 and Meadows 1 to 9.",
      },
    ],
    nearby: ["emirates-hills", "jumeirah-lake-towers", "arabian-ranches"],
  },
  {
    slug: "emirates-hills",
    homes: ["villa"],
    summary: "Large luxury mansions on private plots around a golf course.",
    metaTitle: "Emirates Hills Home Services & Repairs",
    metaDescription:
      "Home services in Emirates Hills for luxury villas: AC, plumbing, electrical, painting, pool, waterproofing and carpentry work by one careful team.",
    h1: "Home Services in Emirates Hills",
    intro:
      "Maintenance and repairs for the large private villas of Emirates Hills, carried out with care for high-end finishes.",
    aboutHeading: "Caring for an Emirates Hills Villa",
    paragraphs: [
      "Emirates Hills is made up of large custom-built villas on private plots, many of them overlooking the Montgomerie golf course and lakes.",
      "Every home is different, with its own systems, materials and finishes. We look at the job in person before we quote.",
      "Big homes mean big systems: central AC, several water heaters, pools, pumps and large lighting circuits that are worth maintaining on a schedule.",
      "Marble, timber and specialist paints need careful protection while we work, and we plan around household staff and family routines.",
    ],
    places: ["Sector E", "Sector L", "Sector P", "Sector R", "Montgomerie golf course side", "Emirates Hills lakes"],
    faqs: [
      {
        question: "Do you offer a maintenance plan for a large Emirates Hills villa?",
        answer:
          "Yes. A maintenance contract covers scheduled visits for the AC, plumbing, electrical systems and pool, with one point of contact.",
      },
      {
        question: "Can you work around marble and timber finishes?",
        answer:
          "Yes. We cover and protect floors, stairs and joinery before we start and clean up at the end of each day.",
      },
      {
        question: "Do you service central AC systems in Emirates Hills?",
        answer:
          "Yes. We service and repair central and ducted AC systems, including air handling units and duct cleaning.",
      },
    ],
    nearby: ["the-springs-and-the-meadows", "jumeirah-lake-towers", "dubai-marina"],
  },
  {
    slug: "dubai-silicon-oasis",
    homes: ["apartment", "villa", "office"],
    summary: "A technology park with apartments, townhouses and villas.",
    metaTitle: "Dubai Silicon Oasis Home Maintenance",
    metaDescription:
      "Home maintenance in Dubai Silicon Oasis (DSO) for apartments, townhouses and villas: AC, plumbing, electrical, painting and handyman work. Free quote.",
    h1: "Home Maintenance in Dubai Silicon Oasis",
    intro:
      "Repairs and maintenance in Dubai Silicon Oasis, for the apartment buildings, the villa communities and the offices around the technology park.",
    aboutHeading: "Living and Working in DSO",
    paragraphs: [
      "Dubai Silicon Oasis began as a technology free zone and grew into a residential area, with apartment buildings, gated villa communities and offices side by side.",
      "Apartments here are popular with tenants who stay for a few years, so move-in checks, AC servicing and repaints are frequent requests.",
      "In the villa communities, like Cedre Villas, work tends to be on AC, water heaters and the outdoor areas of the home.",
    ],
    places: ["Cedre Villas", "Semmer Villas", "Silicon Gates", "Axis Residence", "Le Solarium", "Silicon Oasis HQ area"],
    faqs: [
      {
        question: "Do you work in the villa communities in DSO?",
        answer: "Yes. We work in Cedre Villas, Semmer Villas and the other villa clusters, as well as in the apartment buildings.",
      },
      {
        question: "Can you check an apartment in DSO before I move in?",
        answer:
          "Yes. We check the AC, plumbing, electrical points and fittings and fix what needs fixing before you move your things in.",
      },
      {
        question: "Do you also maintain offices in Dubai Silicon Oasis?",
        answer: "Yes. We carry out AC, electrical, plumbing and painting work in DSO offices, outside working hours if needed.",
      },
    ],
    nearby: ["international-city", "mirdif", "business-bay"],
  },
  {
    slug: "palm-jumeirah",
    homes: ["villa", "apartment"],
    summary: "Frond villas, shoreline apartments and towers on the island.",
    metaTitle: "Palm Jumeirah Home Services & Repairs",
    metaDescription:
      "Home services on Palm Jumeirah for frond villas and apartments: AC, plumbing, electrical, painting, pool, leak detection and handyman work. Free quote.",
    h1: "Home Services on Palm Jumeirah",
    intro:
      "Maintenance and repairs on Palm Jumeirah for villas on the fronds, apartments on the trunk and homes rented out to holiday guests.",
    aboutHeading: "Island Living Brings Its Own Jobs",
    paragraphs: [
      "Palm Jumeirah has detached villas along the fronds, apartment buildings along the trunk, and hotels and residences on the Crescent.",
      "Every home on the island sits beside the sea. Salt and humidity wear AC condensers, metalwork and outdoor fittings faster than inland.",
      "Many owners live abroad for part of the year, so leaks and AC faults can go unnoticed. Regular checks catch them before they spread.",
      "Getting onto a frond or into a tower means following access rules, which we arrange with you and the building or community before the visit.",
    ],
    places: ["The Fronds", "Signature Villas", "Garden Homes", "Canal Cove villas", "Shoreline Apartments", "Golden Mile", "The Crescent", "Palm West Beach"],
    faqs: [
      {
        question: "Can you check my Palm Jumeirah home while I am away?",
        answer:
          "Yes. With access arranged through your building or agent, we check the AC, look for leaks and report back to you on WhatsApp.",
      },
      {
        question: "Why does the AC on my Palm villa need servicing more often?",
        answer:
          "Salt air corrodes the outdoor unit's coil and fins. Regular cleaning and checks slow that down and keep the unit cooling properly.",
      },
      {
        question: "Do you work on the Shoreline and Golden Mile apartments?",
        answer: "Yes. We work in the trunk apartments as well as in the frond villas and the towers on the island.",
      },
    ],
    nearby: ["dubai-marina", "jumeirah-beach-residence", "jumeirah"],
  },
  {
    slug: "al-barari",
    homes: ["villa", "apartment"],
    summary: "Villas and apartments set in dense, landscaped greenery.",
    metaTitle: "Al Barari Home Services & Repairs",
    metaDescription:
      "Home services in Al Barari for villas and apartments: AC, plumbing, electrical, painting, waterproofing and pool work in a garden setting. Free quote.",
    h1: "Home Services in Al Barari",
    intro:
      "Maintenance and repairs for villas and apartments in Al Barari, the green, heavily landscaped community off Al Ain Road.",
    aboutHeading: "Homes Among the Gardens",
    paragraphs: [
      "Al Barari is known for its gardens, water features and mature trees, with large villas and a few low-rise apartment buildings.",
      "All that greenery brings more moisture and insects than most Dubai communities. Door seals, window frames and damp-prone walls need attention.",
      "Villas here often have large glass areas, timber details and outdoor living spaces, which need regular care to stay in good condition.",
    ],
    places: ["Bromellia", "Camellia", "Jasmine", "Desert Leaf", "Acacia", "Ashjar", "Seventh Heaven", "The Nest"],
    faqs: [
      {
        question: "Can you treat damp walls in an Al Barari villa?",
        answer:
          "Yes. We find the source first, whether irrigation, a leak or poor ventilation, then treat the wall and repaint it.",
      },
      {
        question: "Do you maintain the Al Barari apartment buildings too?",
        answer: "Yes. We work in Ashjar, Seventh Heaven and The Nest as well as in the villa clusters.",
      },
      {
        question: "Can you repair timber decking and pergolas in Al Barari?",
        answer:
          "Yes. Our carpenters replace damaged boards, refix loose parts and re-oil or repaint the timber.",
      },
    ],
    nearby: ["dubai-hills-estate", "damac-hills", "arabian-ranches"],
  },
  {
    slug: "motor-city",
    homes: ["apartment", "villa"],
    summary: "Apartments and townhouses beside the Dubai Autodrome.",
    metaTitle: "Motor City Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Motor City for apartments and townhouses: AC, plumbing, electrical, painting, handyman and waterproofing work. Free quote.",
    h1: "Home Maintenance in Motor City",
    intro:
      "Repairs and maintenance in Motor City, for the apartments in Uptown Motor City and the townhouses and villas of Green Community.",
    aboutHeading: "Homes Beside the Autodrome",
    paragraphs: [
      "Motor City grew up around the Dubai Autodrome, with low-rise apartment buildings in Uptown Motor City and townhouses and villas in Green Community Motor City.",
      "The apartments are mostly from the late 2000s, so tenants and owners often call about AC units, water heaters and worn bathroom fittings.",
      "In the townhouses, roofs and terraces need waterproofing checks, and small gardens bring irrigation and outdoor lighting jobs.",
    ],
    places: ["Uptown Motor City", "Green Community Motor City", "Dubai Autodrome area", "Motor City townhouses"],
    faqs: [
      {
        question: "Do you service AC units in Uptown Motor City apartments?",
        answer: "Yes. We clean, service and repair the AC in Uptown Motor City apartments, including leaks and noisy units.",
      },
      {
        question: "Can you waterproof a townhouse terrace in Motor City?",
        answer:
          "Yes. We remove failed coatings, apply a new waterproofing membrane and test it before the finish goes back on.",
      },
      {
        question: "Do you also work in Green Community Motor City?",
        answer: "Yes. We maintain the townhouses and villas in Green Community Motor City.",
      },
    ],
    nearby: ["arabian-ranches", "damac-hills", "jumeirah-village-circle"],
  },
  {
    slug: "damac-hills",
    homes: ["villa", "apartment"],
    summary: "Villas, townhouses and apartments around a championship golf course.",
    metaTitle: "Damac Hills Home Services & Repairs",
    metaDescription:
      "Home services in Damac Hills for villas, townhouses and apartments: AC, plumbing, electrical, painting, handyman and pool work. Free quote.",
    h1: "Home Services in Damac Hills",
    intro:
      "Maintenance and repairs in Damac Hills, for villas and townhouses near the golf course and for the apartment buildings in the community.",
    aboutHeading: "A Golf Community With Every Home Type",
    paragraphs: [
      "Damac Hills mixes detached villas, townhouses and apartment buildings around a championship golf course, with parks and a skate park.",
      "Many homes were handed over in the last few years. Owners often book us for snagging, first AC services and small upgrades.",
      "Apartments here are popular rentals, so repaints and repairs between tenants are common requests.",
    ],
    places: ["Artesia", "Carson", "Golf Horizon", "Loreto", "Bellavista", "Golf Promenade", "Damac Hills villas"],
    faqs: [
      {
        question: "Can you fix snags in my new Damac Hills villa?",
        answer:
          "Yes. We work through your snag list and fix the items in our trades, from paint and doors to fittings and sealant.",
      },
      {
        question: "Do you work in the Damac Hills apartment buildings?",
        answer: "Yes. We work in Artesia, Carson, Golf Horizon and the other apartment buildings, as well as in the villas.",
      },
      {
        question: "Do you maintain private pools in Damac Hills?",
        answer: "Yes. We service villa pools, including the pump and filter, and repair leaks and loose tiles.",
      },
    ],
    nearby: ["arabian-ranches", "motor-city", "al-barari"],
  },
  {
    slug: "international-city",
    homes: ["apartment", "office"],
    summary: "Country-themed clusters of low-rise apartment buildings.",
    metaTitle: "International City Maintenance & Repairs",
    metaDescription:
      "Maintenance in International City for apartments, shops and offices: AC, plumbing, electrical, painting, handyman and pest control. Free quote.",
    h1: "Maintenance Services in International City",
    intro:
      "Repairs and maintenance for apartments, shops and small offices in International City's country-themed clusters.",
    aboutHeading: "Apartments in the Country Clusters",
    paragraphs: [
      "International City is a large area of low-rise apartment buildings grouped into clusters, each designed around a country's architecture.",
      "Many buildings are owned by investors and rented out, so landlords often need quick, practical repairs between tenancies.",
      "Shops and small businesses on the ground floors also need AC, electrical and plumbing work done with little downtime.",
    ],
    places: ["China Cluster", "England Cluster", "France Cluster", "Greece Cluster", "Italy Cluster", "Morocco Cluster", "Persia Cluster", "Russia Cluster", "Spain Cluster", "Emirates Cluster"],
    faqs: [
      {
        question: "Can you get an International City apartment ready for a new tenant?",
        answer:
          "Yes. We repaint, fix plumbing and electrical faults, service the AC and treat for pests if needed, so the flat is ready to let.",
      },
      {
        question: "Do you work on shops in International City?",
        answer: "Yes. We carry out AC, electrical, plumbing and painting work for shops and small offices in the clusters.",
      },
      {
        question: "Do you cover every International City cluster?",
        answer: "Yes. We work in all the country clusters, from China Cluster to Spain Cluster.",
      },
    ],
    nearby: ["dubai-silicon-oasis", "mirdif", "deira"],
  },
  {
    slug: "jumeirah",
    homes: ["villa", "office"],
    summary: "Established beach-side villas from Jumeirah 1 to Umm Suqeim.",
    metaTitle: "Jumeirah Home Services & Villa Repairs",
    metaDescription:
      "Home services in Jumeirah and Umm Suqeim for villas: AC, plumbing, electrical, painting, waterproofing, pool and water tank work. Free quote.",
    h1: "Home Services in Jumeirah",
    intro:
      "Maintenance and repairs for the villas of Jumeirah 1, 2 and 3 and Umm Suqeim, from the coast road to Al Wasl.",
    aboutHeading: "Established Villas by the Beach",
    paragraphs: [
      "Jumeirah is one of Dubai's oldest villa areas, running along the coast from Jumeirah 1 towards Umm Suqeim and the Burj Al Arab.",
      "Villas range from decades-old family homes to recent rebuilds. Older ones often need new pipework, wiring upgrades and roof waterproofing.",
      "Because the area is close to the sea, outdoor AC units, gates and metal railings need more frequent care.",
      "Some villas are used as clinics, salons or offices, which brings commercial work as well as residential.",
    ],
    places: ["Jumeirah 1", "Jumeirah 2", "Jumeirah 3", "Umm Suqeim 1", "Umm Suqeim 2", "Umm Suqeim 3", "Al Safa", "La Mer area"],
    faqs: [
      {
        question: "Can you replace old pipework in a Jumeirah villa?",
        answer:
          "Yes. We check the existing pipes, replace corroded sections or whole runs, and make good the walls and tiles afterwards.",
      },
      {
        question: "Do you work in Umm Suqeim as well as Jumeirah?",
        answer: "Yes. We cover Jumeirah 1, 2 and 3, Umm Suqeim 1, 2 and 3, and Al Safa.",
      },
      {
        question: "Do you maintain villas used as clinics or offices in Jumeirah?",
        answer: "Yes. We carry out AC, electrical, plumbing and painting work for businesses in converted villas.",
      },
    ],
    nearby: ["al-barsha", "palm-jumeirah", "bur-dubai"],
  },
  {
    slug: "deira",
    homes: ["apartment", "office"],
    summary: "The historic trading district by the Creek, dense with apartments and shops.",
    metaTitle: "Deira Maintenance for Homes, Shops & Offices",
    metaDescription:
      "Maintenance in Deira for apartments, shops and offices: AC, plumbing, electrical, painting, handyman and water tank work. Free quote.",
    h1: "Maintenance Services in Deira",
    intro:
      "Repairs and maintenance in Deira for apartments, shops, offices and staff accommodation, from Al Rigga to Al Qusais.",
    aboutHeading: "Older Buildings in a Busy District",
    paragraphs: [
      "Deira is Dubai's historic trading district on the north side of the Creek, with dense streets of apartment buildings, shops and offices.",
      "Many buildings are several decades old. Water tanks, pumps, drainage and electrical boards often need more than a quick fix.",
      "Shops and restaurants need repairs done quickly and, where possible, outside opening hours.",
    ],
    places: ["Al Rigga", "Port Saeed", "Al Muraqqabat", "Al Garhoud", "Naif", "Hor Al Anz", "Al Qusais", "Al Mamzar"],
    faqs: [
      {
        question: "Can you clean the water tank of an older building in Deira?",
        answer:
          "Yes. We clean and disinfect building water tanks and check the pumps, valves and covers.",
      },
      {
        question: "Do you repair shops and restaurants in Deira?",
        answer: "Yes. We carry out AC, electrical, plumbing and painting work for shops and restaurants, timed around opening hours.",
      },
      {
        question: "Do you cover Al Qusais and Al Garhoud?",
        answer: "Yes. We work across Deira, including Al Qusais, Al Garhoud, Al Rigga and Port Saeed.",
      },
    ],
    nearby: ["bur-dubai", "mirdif", "international-city"],
  },
  {
    slug: "bur-dubai",
    homes: ["apartment", "office"],
    summary: "Old Dubai's residential and business area on the Creek's west bank.",
    metaTitle: "Bur Dubai Maintenance for Homes & Businesses",
    metaDescription:
      "Maintenance in Bur Dubai, Karama and Mankhool for apartments, shops and offices: AC, plumbing, electrical, painting and handyman work. Free quote.",
    h1: "Maintenance Services in Bur Dubai",
    intro:
      "Repairs and maintenance for apartments, shops and offices in Bur Dubai, Karama, Mankhool and Oud Metha.",
    aboutHeading: "Homes and Businesses in Old Dubai",
    paragraphs: [
      "Bur Dubai sits on the west bank of the Creek, with the Al Fahidi historic quarter, busy residential streets and mixed apartment and office buildings.",
      "Buildings in Karama and Mankhool are often older and well used, so AC, water heaters and plumbing need regular attention.",
      "Clinics, offices and shops here usually want work done at short notice and with little disruption to customers.",
    ],
    places: ["Al Mankhool", "Al Karama", "Al Raffa", "Oud Metha", "Umm Hurair", "Al Hamriya", "Al Fahidi"],
    faqs: [
      {
        question: "Do you work in Karama and Mankhool apartments?",
        answer: "Yes. We carry out AC, plumbing, electrical and painting work in apartments across Karama and Mankhool.",
      },
      {
        question: "Can you repair a clinic or office in Bur Dubai?",
        answer: "Yes. We schedule work outside opening hours where possible and keep the area clean and safe for patients and staff.",
      },
      {
        question: "My Bur Dubai water heater keeps tripping. Can you fix it?",
        answer:
          "Yes. We test the heating element, thermostat and wiring, then repair or replace the faulty part or the heater.",
      },
    ],
    nearby: ["deira", "jumeirah", "business-bay"],
  },
];

// Areas covered by an area hub page instead of an area page (area-hubs.ts).
export const areaHubLinks: { name: string; slug: string; summary: string; href: string }[] = [
  {
    name: "Downtown Dubai",
    slug: "downtown-dubai",
    summary: "Apartment towers around Burj Khalifa and Dubai Mall.",
    href: "/areas/downtown-dubai-maintenance-services",
  },
  {
    name: "Meydan",
    slug: "meydan",
    summary: "New villa communities around Meydan and MBR City.",
    href: "/areas/meydan-maintenance-services",
  },
];

export function getAreaPage(slug: string): AreaPage | undefined {
  return areaPages.find((page) => page.slug === slug);
}
