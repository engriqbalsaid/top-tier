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
    nearby: ["jumeirah-beach-residence", "jumeirah-lake-towers", "palm-jumeirah", "dubai-harbour"],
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
    nearby: ["jumeirah", "al-barsha", "dubai-silicon-oasis", "city-walk"],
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
    nearby: ["al-barsha", "motor-city", "dubai-hills-estate", "jumeirah-village-triangle"],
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
    nearby: ["motor-city", "damac-hills", "the-springs-and-the-meadows", "tilal-al-ghaf"],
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
    nearby: ["al-barsha", "al-barari", "jumeirah-village-circle", "arjan"],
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
    nearby: ["jumeirah-village-circle", "dubai-hills-estate", "jumeirah", "al-sufouh"],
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
      "Owners have extended or altered many villas over the years, so pipework and wiring can be a mix of old and new. We check this before quoting.",
      "Flat roofs, water tanks on the roof and outdoor majlis areas are common here, and all of them need regular care in the summer heat.",
    ],
    places: ["Uptown Mirdif", "Mirdif Hills", "Ghoroob", "Shorooq", "Mirdif villas near City Centre Mirdif"],
    faqs: [
      {
        question: "I've extended my Mirdif villa. Can you work with the older wiring?",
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
    nearby: ["dubai-marina", "jumeirah-beach-residence", "emirates-hills", "jumeirah-islands"],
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
    nearby: ["the-springs-and-the-meadows", "jumeirah-lake-towers", "dubai-marina", "the-lakes"],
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
    nearby: ["dubai-marina", "jumeirah-beach-residence", "jumeirah", "dubai-harbour"],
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
    nearby: ["arabian-ranches", "damac-hills", "jumeirah-village-circle", "dubai-sports-city"],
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
      {
        question: "Do you do renovation and fit-out work in Damac Hills?",
        answer:
          "Yes. We renovate villas and apartments in Damac Hills, from kitchen and bathroom upgrades to flooring, tiling, ceilings, partitions and painting, with one team coordinating the trades. Alterations usually need approval from the community management first, and we tell you what needs approval when we quote. See our [[renovation and fit-out service|/services/renovation-fit-out]].",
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
      "Investors own and rent out many buildings, so landlords often need quick, practical repairs between tenancies.",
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
    nearby: ["al-barsha", "palm-jumeirah", "bur-dubai", "al-wasl"],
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
    nearby: ["bur-dubai", "mirdif", "international-city", "dubai-festival-city"],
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
      "Buildings in Karama and Mankhool are often older and well-used, so AC, water heaters and plumbing need regular attention.",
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
  {
    slug: "dubai-harbour",
    homes: ["apartment"],
    summary: "New beachfront towers between Dubai Marina and Palm Jumeirah.",
    metaTitle: "Dubai Harbour Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Dubai Harbour and Emaar Beachfront: AC, plumbing, electrical, painting and handyman work for new sea-view apartments. Free quote.",
    h1: "Home Maintenance in Dubai Harbour",
    intro: "Repairs and upkeep for the beachfront apartment towers of Dubai Harbour and Emaar Beachfront.",
    aboutHeading: "New Towers by the Sea",
    paragraphs: [
      "Dubai Harbour sits on the coast between Dubai Marina and Palm Jumeirah, with Emaar Beachfront's residential towers on their own stretch of beach.",
      "Most towers here were handed over recently, so snagging, first AC services and small changes after move-in are the most common jobs.",
      "Sea-facing balconies take salt and wind all year, which shows first on door seals, glass fixings and outdoor AC parts.",
    ],
    places: ["Emaar Beachfront", "Beach Vista", "Sunrise Bay", "Marina Vista", "Grand Bleu Tower", "Palace Beach Residence", "Seapoint", "Beachgate by Address"],
    faqs: [
      {
        question: "Can you fix snags in my new Emaar Beachfront apartment?",
        answer: "Yes. We go through your snag list and fix what falls within our trades, from paint and doors to fittings and silicone.",
      },
      {
        question: "Do you work within the building rules at Dubai Harbour?",
        answer: "Yes. We book access with building management in advance and keep to the permitted working hours.",
      },
      {
        question: "My balcony door lets in wind and sand. Can you fix it?",
        answer: "Usually, yes. We adjust the door, replace worn seals and brushes, and clean the track so it closes tightly.",
      },
    ],
    nearby: ["dubai-marina", "palm-jumeirah", "jumeirah-beach-residence"],
  },
  {
    slug: "al-sufouh",
    homes: ["villa", "apartment"],
    summary: "Coastal villas and newer apartments near Knowledge Park.",
    metaTitle: "Al Sufouh Home Services & Repairs",
    metaDescription:
      "Home services in Al Sufouh for villas and apartments: AC, plumbing, electrical, painting, handyman and water tank work near Knowledge Park. Free quote.",
    h1: "Home Services in Al Sufouh",
    intro: "Maintenance and repairs for villas and apartments in Al Sufouh 1 and Al Sufouh 2, between Al Barsha and the coast.",
    aboutHeading: "Between the Beach and Sheikh Zayed Road",
    paragraphs: [
      "Al Sufouh runs along the coast south of Umm Suqeim, with private villas near the sea, newer apartment buildings and the Knowledge Park campus.",
      "Many of the villas are independent homes, so owners look after their own roofs, tanks, pumps and outdoor areas.",
      "The newer apartment buildings attract tenants who work in Media City and Internet City, so move-in checks and AC servicing are frequent.",
    ],
    places: ["Al Sufouh 1", "Al Sufouh 2", "Dubai Knowledge Park", "Al Sufouh Road side", "Madinat Jumeirah area"],
    faqs: [
      {
        question: "Do you maintain independent villas in Al Sufouh?",
        answer: "Yes. We look after the whole villa, including the AC, plumbing, electrics, water tank, pump and roof waterproofing.",
      },
      {
        question: "Can you check an Al Sufouh apartment before I move in?",
        answer: "Yes. We test the AC, taps, drains, sockets and fittings and fix the faults before you move in.",
      },
      {
        question: "Do you also cover Al Sufouh 2?",
        answer: "Yes. We work in Al Sufouh 1 and Al Sufouh 2, as well as near Knowledge Park.",
      },
    ],
    nearby: ["al-barsha", "dubai-media-city", "jumeirah"],
  },
  {
    slug: "city-walk",
    homes: ["apartment"],
    summary: "Low-rise apartments above shops and restaurants in Al Wasl.",
    metaTitle: "City Walk Apartment Repairs & Maintenance",
    metaDescription:
      "Repairs and maintenance for City Walk apartments: AC, plumbing, electrical, painting and handyman work, arranged with your building. Free quote.",
    h1: "Home Maintenance in City Walk",
    intro: "Repairs and upkeep for the apartments of City Walk, the low-rise district of homes, shops and restaurants off Al Wasl Road.",
    aboutHeading: "Apartments Above the Street",
    paragraphs: [
      "City Walk is a walkable district of low-rise residential buildings set above shops, cafés and restaurants, with a newer phase around Central Park.",
      "Apartments here are finished to a high standard, so repairs need matching materials and careful protection of floors and joinery.",
      "Because the buildings sit over busy retail streets, contractors follow set routes, loading times and working hours.",
    ],
    places: ["City Walk residential buildings", "Central Park at City Walk", "City Walk Crestlane", "Coca-Cola Arena area", "Al Wasl Road side"],
    faqs: [
      {
        question: "Can you repair high-end finishes in a City Walk apartment?",
        answer: "Yes. We match paint, grout and fittings to what is installed and protect floors and joinery while we work.",
      },
      {
        question: "Do you arrange access with City Walk building management?",
        answer: "Yes. We book the visit, the loading time and any permit the building asks for before we arrive.",
      },
      {
        question: "Do you service the AC in City Walk apartments?",
        answer: "Yes. We clean and service the indoor units, clear drain lines and fix cooling faults and leaks.",
      },
    ],
    nearby: ["al-wasl", "jumeirah", "business-bay"],
  },
  {
    slug: "al-wasl",
    homes: ["villa"],
    summary: "Established family villas between Jumeirah and Sheikh Zayed Road.",
    metaTitle: "Al Wasl Villa Repairs & Home Services",
    metaDescription:
      "Home services in Al Wasl for older family villas: AC, plumbing, electrical, painting, waterproofing and water tank work near Safa Park. Free quote.",
    h1: "Home Services in Al Wasl",
    intro: "Maintenance and repairs for the family villas of Al Wasl, near Safa Park and Al Wasl Road.",
    aboutHeading: "Older Villas in the Heart of the City",
    paragraphs: [
      "Al Wasl is an established residential area of independent family villas, set between the Jumeirah coast and Sheikh Zayed Road.",
      "Many villas here are decades old. Their pipes, wiring and roof waterproofing often need more than a patch repair.",
      "Owners have turned some villas into offices, nurseries or clinics, which need work planned around their opening hours.",
    ],
    places: ["Al Wasl villas", "Safa Park area", "Al Wasl Road side", "Box Park area", "Al Satwa edge"],
    faqs: [
      {
        question: "Can you rewire parts of an older Al Wasl villa?",
        answer: "Yes. We test the circuits, replace the unsafe or overloaded parts and upgrade the distribution board if it needs it.",
      },
      {
        question: "Do you fix roof leaks in Al Wasl villas?",
        answer: "Yes. We find the point where water gets in, renew the roof waterproofing and repair the ceiling inside.",
      },
      {
        question: "Do you work in villas used as nurseries or offices?",
        answer: "Yes. We plan the work outside opening hours where possible and keep the site safe and tidy.",
      },
    ],
    nearby: ["city-walk", "jumeirah", "al-barsha"],
  },
  {
    slug: "jumeirah-village-triangle",
    homes: ["villa", "apartment"],
    summary: "Villas, townhouses and low-rise apartments in a quieter community.",
    metaTitle: "JVT Home Maintenance & Repair Services",
    metaDescription:
      "Home maintenance in JVT (Jumeirah Village Triangle) for villas, townhouses and apartments: AC, plumbing, electrical, painting and handyman work.",
    h1: "Home Maintenance in JVT",
    intro: "Repairs and maintenance in Jumeirah Village Triangle, for its villas and townhouses and for the low-rise apartment buildings.",
    aboutHeading: "Villas and Apartments in JVT",
    paragraphs: [
      "Jumeirah Village Triangle is split into numbered districts, with clusters of villas and townhouses and a growing number of low-rise apartment buildings.",
      "Many of the original villas are now old enough to need AC replacements, bathroom upgrades and roof waterproofing checks.",
      "The newer apartment buildings bring a different mix of jobs: snags in new units, AC servicing and repaints between tenants.",
    ],
    places: ["District 1", "District 2", "District 3", "District 4", "District 7", "District 9", "JVT villa clusters"],
    faqs: [
      {
        question: "Do you maintain the original villas in JVT?",
        answer: "Yes. We service and replace AC systems, repair plumbing and electrics and renew waterproofing in JVT villas.",
      },
      {
        question: "Can you repaint a JVT apartment between tenants?",
        answer: "Yes. We fill and sand the walls and repaint in the original colour, ready for the next tenant.",
      },
      {
        question: "Do you work in every JVT district?",
        answer: "Yes. We work across Jumeirah Village Triangle, in the villa clusters and the apartment buildings.",
      },
    ],
    nearby: ["jumeirah-village-circle", "jumeirah-park", "al-barsha"],
  },
  {
    slug: "al-furjan",
    homes: ["villa", "apartment"],
    summary: "Townhouses, villas and low-rise apartments near Ibn Battuta.",
    metaTitle: "Al Furjan Home Services & Repairs",
    metaDescription:
      "Home services in Al Furjan and Furjan West for townhouses, villas and apartments: AC, plumbing, electrical, painting and handyman work. Free quote.",
    h1: "Home Services in Al Furjan",
    intro: "Maintenance and repairs for townhouses, villas and apartments in Al Furjan and Furjan West.",
    aboutHeading: "A Growing Family Community",
    paragraphs: [
      "Al Furjan is a family community near Ibn Battuta and Sheikh Zayed Road, with townhouses, villas and low-rise apartment buildings around a central pavilion.",
      "The first townhouses date from the early 2010s, while many apartment buildings are recent, so the work ranges from worn fittings to new-build snags.",
      "Townhouse roofs and terraces face strong sun, so waterproofing and exterior paint need checking every few years.",
    ],
    places: ["Furjan West", "Quortaj villas", "Dubai Style villas", "Masakin Al Furjan", "Azizi buildings", "Al Furjan Pavilion area"],
    faqs: [
      {
        question: "Do you work in Furjan West as well as Al Furjan?",
        answer: "Yes. We cover the townhouses, villas and apartment buildings in both Al Furjan and Furjan West.",
      },
      {
        question: "Can you waterproof the roof of my Al Furjan townhouse?",
        answer: "Yes. We inspect the existing roof, renew the waterproofing and check the drains so water runs off properly.",
      },
      {
        question: "Do you fix snags in new Al Furjan apartments?",
        answer: "Yes. Send us your snag list and we fix the items in our trades, such as doors, paint, fittings and tiles.",
      },
    ],
    nearby: ["the-gardens", "jumeirah-park", "jebel-ali"],
  },
  {
    slug: "jumeirah-park",
    homes: ["villa"],
    summary: "Large detached villas in a leafy, gated community.",
    metaTitle: "Jumeirah Park Villa Repairs & Home Services",
    metaDescription:
      "Home services in Jumeirah Park for large detached villas: AC, plumbing, electrical, painting, pool, waterproofing and handyman work. Free quote.",
    h1: "Home Services in Jumeirah Park",
    intro: "Maintenance and repairs for the large family villas of Jumeirah Park, on big plots with private gardens.",
    aboutHeading: "Big Villas With Big Gardens",
    paragraphs: [
      "Jumeirah Park is a gated community of detached villas in three styles, Legacy, Regional and Heritage, on wide plots with mature trees.",
      "The villas were handed over from around 2010, so original AC systems, water heaters and pool equipment are often due for replacement.",
      "Large gardens mean more outdoor work: irrigation leaks, garden lighting, pergolas and pool repairs.",
    ],
    places: ["Legacy villas", "Regional villas", "Heritage villas", "Legacy Nova", "Jumeirah Park Pavilion area"],
    faqs: [
      {
        question: "Can you replace the AC in a Legacy villa in Jumeirah Park?",
        answer: "Yes. We check the existing system, recommend a replacement for each zone and handle the removal and installation.",
      },
      {
        question: "Do you repair garden lighting in Jumeirah Park?",
        answer: "Yes. We trace faults in outdoor circuits, replace damaged fittings and make the connections weatherproof.",
      },
      {
        question: "Do you service private pools in Jumeirah Park?",
        answer: "Yes. We service the pump and filter, balance the water and repair leaks and loose tiles.",
      },
    ],
    nearby: ["jumeirah-islands", "jumeirah-village-triangle", "the-lakes"],
  },
  {
    slug: "jumeirah-islands",
    homes: ["villa"],
    summary: "Villas on man-made islands surrounded by lakes.",
    metaTitle: "Jumeirah Islands Villa Repairs & Home Services",
    metaDescription:
      "Home services in Jumeirah Islands for lakeside villas: AC, plumbing, electrical, painting, pool, waterproofing and damp repairs. Free quote.",
    h1: "Home Services in Jumeirah Islands",
    intro: "Maintenance and repairs for the lakeside villas of Jumeirah Islands, cluster by cluster.",
    aboutHeading: "Living on the Water",
    paragraphs: [
      "Jumeirah Islands is a community of villa clusters built on man-made islands, each surrounded by lakes and linked by bridges.",
      "The surrounding water raises the humidity, so damp patches, swollen doors and mould in closed rooms are more common than in drier areas.",
      "Owners have extended or renovated many villas, so we check what has changed before we quote for plumbing or electrical work.",
    ],
    places: ["Entertainment Foyer villas", "Garden Hall villas", "Master View villas", "Jumeirah Islands Pavilion area", "Lakeside clusters"],
    faqs: [
      {
        question: "Why does my Jumeirah Islands villa get damp patches?",
        answer: "Lakeside humidity, a leak or poor ventilation are the usual causes. We find which one it is before treating and repainting the wall.",
      },
      {
        question: "Can you fix doors that swell and stick in humid months?",
        answer: "Yes. We adjust or plane the door, reseal the timber and check the hinges and frame.",
      },
      {
        question: "Do you work on renovated villas in Jumeirah Islands?",
        answer: "Yes. We check any changes made to the plumbing or wiring first, then quote for the work.",
      },
    ],
    nearby: ["jumeirah-park", "jumeirah-lake-towers", "the-lakes"],
  },
  {
    slug: "arjan",
    homes: ["apartment"],
    summary: "Newer mid-rise apartments near Dubai Miracle Garden.",
    metaTitle: "Arjan Apartment Maintenance & Repairs",
    metaDescription:
      "Maintenance and repairs for Arjan apartments near Dubai Miracle Garden: AC, plumbing, electrical, painting and handyman work. Free quote.",
    h1: "Home Maintenance in Arjan",
    intro: "Repairs and upkeep for the apartment buildings of Arjan, next to Dubai Miracle Garden.",
    aboutHeading: "Newer Apartments in Arjan",
    paragraphs: [
      "Arjan is a newer residential area of mid-rise apartment buildings beside Dubai Miracle Garden and the Butterfly Garden.",
      "With many buildings only a few years old, common jobs are snags, first AC services and small changes such as shelves, curtains and lights.",
      "A lot of units are rented out, so landlords often ask for quick repairs and repaints between tenants.",
    ],
    places: ["Dubai Miracle Garden area", "Arjan apartment buildings", "Butterfly Garden side", "Al Barsha South edge"],
    faqs: [
      {
        question: "Can you install curtains, shelves and lights in my Arjan apartment?",
        answer: "Yes. Our handyman fixes curtain rails, shelves, mirrors and light fittings, several in one visit.",
      },
      {
        question: "Do you service the AC in new Arjan buildings?",
        answer: "Yes. We clean and service the units and clear the drain lines, which often clog with dust in new buildings.",
      },
      {
        question: "Can you get an Arjan apartment ready for a new tenant?",
        answer: "Yes. We repaint, fix small faults and service the AC so the apartment is ready to let.",
      },
    ],
    nearby: ["al-barsha", "dubai-hills-estate", "motor-city"],
  },
  {
    slug: "dubai-sports-city",
    homes: ["apartment", "villa"],
    summary: "Apartment towers and villas around the cricket stadium and golf course.",
    metaTitle: "Dubai Sports City Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Dubai Sports City and Victory Heights: AC, plumbing, electrical, painting, handyman and pool work for apartments and villas.",
    h1: "Home Maintenance in Dubai Sports City",
    intro: "Repairs and maintenance for apartments in Dubai Sports City's towers and for the villas of Victory Heights.",
    aboutHeading: "Towers, Villas and a Stadium",
    paragraphs: [
      "Dubai Sports City grew up around the cricket stadium and a golf course, with apartment towers along the canal and villas in Victory Heights.",
      "Most towers date from the late 2000s and early 2010s, so their original AC units and water heaters are often near the end of their life.",
      "Victory Heights villas face the golf course, with gardens, pools and outdoor areas that need regular care.",
    ],
    places: ["Victory Heights", "Canal Residence", "The Bridges", "Elite Sports Residence", "Golf View Residence", "Stadium area"],
    faqs: [
      {
        question: "Do you maintain villas in Victory Heights?",
        answer: "Yes. We look after Victory Heights villas inside and out, including the AC, plumbing, pool and garden lighting.",
      },
      {
        question: "The water heater in my Sports City apartment is old. Can you replace it?",
        answer: "Yes. We remove the old heater, fit a new one of the right size and check the valves and pipework.",
      },
      {
        question: "Do you work in all the Dubai Sports City towers?",
        answer: "Yes. We work in the residential towers across Dubai Sports City, arranging access with each building.",
      },
    ],
    nearby: ["motor-city", "jumeirah-golf-estates", "arjan"],
  },
  {
    slug: "dubai-studio-city",
    homes: ["apartment", "office"],
    summary: "Film and TV studios, offices and apartment buildings.",
    metaTitle: "Dubai Studio City Maintenance & Repairs",
    metaDescription:
      "Maintenance in Dubai Studio City for apartments, offices and studios: AC, electrical, plumbing, painting and handyman work. Free quote.",
    h1: "Maintenance Services in Dubai Studio City",
    intro: "Repairs and maintenance for apartments, offices and studio buildings in Dubai Studio City.",
    aboutHeading: "Homes and Studios Side by Side",
    paragraphs: [
      "Dubai Studio City is a media zone with film and TV studios, office buildings and a growing number of apartment buildings.",
      "Offices and studios need work done around shoots and schedules, often early in the morning or in the evening.",
      "The apartments are popular with people working nearby, so tenants often ask for AC servicing and small repairs.",
    ],
    places: ["Studio City offices", "Studio City apartment buildings", "Studio area", "Sheikh Mohammed Bin Zayed Road side"],
    faqs: [
      {
        question: "Can you work in a Studio City office without stopping production?",
        answer: "Yes. We plan noisy or disruptive work around your schedule and agree the timing with you first.",
      },
      {
        question: "Do you maintain apartments in Dubai Studio City?",
        answer: "Yes. We carry out AC, plumbing, electrical and painting work in the apartment buildings.",
      },
      {
        question: "Do you fix lighting and power faults in offices?",
        answer: "Yes. We trace faults, repair circuits and sockets and replace lighting, testing everything before we leave.",
      },
    ],
    nearby: ["dubai-production-city", "motor-city", "arabian-ranches"],
  },
  {
    slug: "the-lakes",
    homes: ["villa"],
    summary: "Townhouses and villas set around lakes in Emirates Living.",
    metaTitle: "The Lakes Villa Repairs & Home Services",
    metaDescription:
      "Home services in The Lakes for townhouses and villas in Zulal, Ghadeer, Hattan, Deema and Forat: AC, plumbing, electrical, painting and pool work.",
    h1: "Home Services in The Lakes",
    intro: "Maintenance and repairs for the townhouses and villas of The Lakes, in the Emirates Living communities.",
    aboutHeading: "Mature Homes Around the Water",
    paragraphs: [
      "The Lakes is one of the Emirates Living communities, with townhouses and villas grouped into sub-communities around lakes and parks.",
      "Most homes were handed over in the early 2000s, so many owners are now replacing AC systems and renewing bathrooms and kitchens.",
      "Lakeside gardens bring irrigation leaks and damp walls near planters, which we trace before repairing.",
    ],
    places: ["Zulal", "Ghadeer", "Hattan", "Deema", "Forat", "Maeen", "Al Thayyal"],
    faqs: [
      {
        question: "Do you work in every sub-community of The Lakes?",
        answer: "Yes. We work in Zulal, Ghadeer, Hattan, Deema, Forat, Maeen and Al Thayyal.",
      },
      {
        question: "Can you replace the original AC in my Lakes villa?",
        answer: "Yes. We check what is installed, recommend a replacement and handle the removal and installation.",
      },
      {
        question: "My wall near the garden is damp. Can you fix it?",
        answer: "Yes. We check the irrigation and drainage first, fix the source and then treat and repaint the wall.",
      },
    ],
    nearby: ["emirates-hills", "the-springs-and-the-meadows", "jumeirah-islands"],
  },
  {
    slug: "jumeirah-golf-estates",
    homes: ["villa", "apartment"],
    summary: "Villas around two championship golf courses.",
    metaTitle: "Jumeirah Golf Estates Home Services & Repairs",
    metaDescription:
      "Home services in Jumeirah Golf Estates for villas and apartments: AC, plumbing, electrical, painting, pool and waterproofing work. Free quote.",
    h1: "Home Services in Jumeirah Golf Estates",
    intro: "Maintenance and repairs for villas around the Earth and Fire courses and for the apartments in Jumeirah Golf Estates.",
    aboutHeading: "Villas on the Fairways",
    paragraphs: [
      "Jumeirah Golf Estates is built around two championship golf courses, with villa communities along the fairways and a few apartment buildings.",
      "Villas here range from early homes to new launches, so jobs vary from AC replacements to snagging and upgrades.",
      "Homes on the fairways have large glazed areas and terraces, which need sealing, shading and regular cleaning of the AC outdoor units.",
    ],
    places: ["Redwood Park", "Lime Tree Valley", "Wildflower", "Sienna Lakes", "Fireside", "Flame Tree Ridge", "Whispering Pines", "Alandalus"],
    faqs: [
      {
        question: "Do you maintain villas in Jumeirah Golf Estates?",
        answer: "Yes. We look after villas across the estate, including the AC, plumbing, electrics, pools and terraces.",
      },
      {
        question: "Do you work in the Alandalus apartments?",
        answer: "Yes. We carry out AC, plumbing, electrical and painting work in the Alandalus apartment buildings.",
      },
      {
        question: "Can you reseal leaking terrace doors in a golf-course villa?",
        answer: "Yes. We replace worn seals, reseal the frames and check the drainage outside the door.",
      },
    ],
    nearby: ["dubai-sports-city", "jumeirah-park", "al-furjan"],
  },
  {
    slug: "tilal-al-ghaf",
    homes: ["villa"],
    summary: "New villas and townhouses around a lagoon.",
    metaTitle: "Tilal Al Ghaf Home Services & Repairs",
    metaDescription:
      "Home services in Tilal Al Ghaf for new villas and townhouses: snagging, AC, plumbing, electrical, painting, pool and handyman work. Free quote.",
    h1: "Home Services in Tilal Al Ghaf",
    intro: "Maintenance, snagging and upgrades for the new villas and townhouses of Tilal Al Ghaf.",
    aboutHeading: "New Homes Around the Lagoon",
    paragraphs: [
      "Tilal Al Ghaf is a newer community of villas and townhouses built around a lagoon, off Hessa Street.",
      "Most homes have been handed over in the last few years, so owners mainly need snagging, first AC services and fit-out changes.",
      "Common upgrades include extra lighting, built-in wardrobes, shade structures and garden work once the family has moved in.",
    ],
    places: ["Harmony", "Elan", "Aura", "Serenity", "Lanai Island", "Lagoon side"],
    faqs: [
      {
        question: "Can you fix snags in my new Tilal Al Ghaf villa?",
        answer: "Yes. We work through your snag list and fix the items in our trades before or after you move in.",
      },
      {
        question: "Do you install wardrobes and extra lighting in Tilal Al Ghaf?",
        answer: "Yes. Our carpenters build wardrobes and our electricians add lighting points, and we tell you if anything needs approval.",
      },
      {
        question: "Does a new villa need AC servicing in the first year?",
        answer: "Yes. Dust from building work nearby clogs filters and coils, so an early service keeps the system efficient.",
      },
    ],
    nearby: ["arabian-ranches", "al-barari", "damac-hills"],
  },
  {
    slug: "dubai-media-city",
    homes: ["office"],
    summary: "Offices in Media City, Internet City and Knowledge Park.",
    metaTitle: "Office Maintenance in Media City & Internet City",
    metaDescription:
      "Office maintenance in Dubai Media City, Internet City and Knowledge Park: AC, electrical, plumbing, painting and partitions, outside working hours.",
    h1: "Office Maintenance in Dubai Media City & Internet City",
    intro: "Repairs and maintenance for offices in Dubai Media City, Dubai Internet City and Knowledge Park.",
    aboutHeading: "Keeping Offices Running",
    paragraphs: [
      "Dubai Media City, Dubai Internet City and Knowledge Park are free zones of office buildings for media, technology and education companies.",
      "Offices here need work done with as little disruption as possible, so most of our jobs are booked for evenings or weekends.",
      "Common requests are AC comfort complaints, lighting and power changes, repainting and partition changes when teams move.",
    ],
    places: ["Dubai Internet City", "Dubai Media City", "Dubai Knowledge Park", "Al Sufouh Road side"],
    faqs: [
      {
        question: "Can you work in our Media City office outside working hours?",
        answer: "Yes, if your building allows it. We agree evening or weekend work with you and building management in advance.",
      },
      {
        question: "Some desks in our office are too warm. Can you help?",
        answer: "Yes. We check the AC units, airflow and thermostats and balance the system so every zone cools properly.",
      },
      {
        question: "Do you repaint and change partitions when we reorganise the office?",
        answer: "Yes. We move or add partitions, change lighting and sockets and repaint, to a schedule agreed with you.",
      },
    ],
    nearby: ["al-sufouh", "dubai-marina", "jumeirah-lake-towers"],
  },
  {
    slug: "al-quoz",
    homes: ["office"],
    summary: "Warehouses, workshops, galleries and showrooms.",
    metaTitle: "Al Quoz Warehouse & Commercial Maintenance",
    metaDescription:
      "Maintenance in Al Quoz for warehouses, workshops, showrooms and galleries: AC, electrical, plumbing, painting and repairs. Free quote.",
    h1: "Commercial Maintenance in Al Quoz",
    intro: "Repairs and maintenance for warehouses, workshops, showrooms and creative spaces across Al Quoz.",
    aboutHeading: "Industrial Units and Creative Spaces",
    paragraphs: [
      "Al Quoz is an industrial area of warehouses and workshops that is also home to galleries, studios and showrooms, including Alserkal Avenue.",
      "Large units bring large jobs: high ceilings, big AC systems, heavy-duty electrical boards and wide floor areas.",
      "Showrooms and galleries need a clean finish, so repainting and lighting changes are often needed between exhibitions or product launches.",
    ],
    places: ["Al Quoz 1", "Al Quoz 2", "Al Quoz 3", "Al Quoz 4", "Al Quoz Industrial Area", "Alserkal Avenue", "Al Quoz Creative Zone"],
    faqs: [
      {
        question: "Can you repaint a warehouse or showroom in Al Quoz?",
        answer: "Yes. We repaint walls, ceilings and steelwork using access equipment for high ceilings, and protect stock and floors.",
      },
      {
        question: "Do you repair electrical faults in Al Quoz workshops?",
        answer: "Yes. We trace faults, repair circuits and distribution boards and test the installation before we leave.",
      },
      {
        question: "Can you change the lighting in a gallery between shows?",
        answer: "Yes. We move or add track lights and spotlights and repaint walls, timed around your exhibition schedule.",
      },
    ],
    nearby: ["al-barsha", "dubai-investment-park", "al-wasl"],
  },
  {
    slug: "jebel-ali",
    homes: ["office", "villa"],
    summary: "The port, the free zone and nearby villa communities.",
    metaTitle: "Jebel Ali Maintenance for Businesses & Villas",
    metaDescription:
      "Maintenance in Jebel Ali for free zone offices, warehouses and villas in Jebel Ali Village: AC, electrical, plumbing, painting. Free quote.",
    h1: "Maintenance Services in Jebel Ali",
    intro: "Repairs and maintenance for businesses in Jebel Ali Free Zone and the industrial area, and for the villas of Jebel Ali Village.",
    aboutHeading: "Business Units and Villa Living",
    paragraphs: [
      "Jebel Ali is best known for its port and free zone, with offices, warehouses and factories spread across the industrial area.",
      "Free zone sites have their own access and safety rules for contractors, which we follow on every visit.",
      "Jebel Ali Village has been rebuilt as a villa community, where owners need regular AC, plumbing and garden-side work.",
    ],
    places: ["Jebel Ali Free Zone (JAFZA)", "Jebel Ali Industrial Area", "Jebel Ali Village", "Jebel Ali Port area"],
    faqs: [
      {
        question: "Can you work on a site inside Jebel Ali Free Zone?",
        answer: "Yes. We arrange the gate pass and follow the site's safety rules for every visit.",
      },
      {
        question: "Do you maintain villas in Jebel Ali Village?",
        answer: "Yes. We carry out AC, plumbing, electrical, painting and pool work for villas in Jebel Ali Village.",
      },
      {
        question: "Do you service the AC in warehouses and offices?",
        answer: "Yes. We service and repair split, ducted and package units in warehouses and offices.",
      },
    ],
    nearby: ["the-gardens", "al-furjan", "dubai-investment-park"],
  },
  {
    slug: "dubai-production-city",
    homes: ["apartment", "office"],
    summary: "Apartment buildings and media offices, formerly IMPZ.",
    metaTitle: "Dubai Production City Home Maintenance",
    metaDescription:
      "Home maintenance in Dubai Production City (IMPZ) for apartments and offices: AC, plumbing, electrical, painting and handyman work. Free quote.",
    h1: "Home Maintenance in Dubai Production City",
    intro: "Repairs and maintenance for the apartment buildings and offices of Dubai Production City, formerly IMPZ.",
    aboutHeading: "Apartments Off the Main Roads",
    paragraphs: [
      "Dubai Production City, still often called IMPZ, has apartment buildings around a lake and office buildings for media and printing companies.",
      "Many apartments are rented out at mid-range prices, so landlords want practical repairs that last between tenancies.",
      "Older buildings here often need water heater replacements, AC servicing and plumbing repairs in bathrooms and kitchens.",
    ],
    places: ["Lakeside Residence", "Centrium Towers", "Midtown", "Oakwood Residency", "IMPZ offices"],
    faqs: [
      {
        question: "Do you work in Midtown and the Lakeside towers?",
        answer: "Yes. We carry out maintenance in Midtown, Lakeside, Centrium Towers and the other buildings in the area.",
      },
      {
        question: "Can you fix a leaking bathroom in my IMPZ apartment?",
        answer: "Yes. We find the source of the leak, repair the pipe or fitting and regrout or reseal where needed.",
      },
      {
        question: "Do you also maintain offices in Dubai Production City?",
        answer: "Yes. We carry out AC, electrical, plumbing and painting work for offices in the area.",
      },
    ],
    nearby: ["dubai-studio-city", "motor-city", "arabian-ranches"],
  },
  {
    slug: "dubai-investment-park",
    homes: ["office", "villa", "apartment"],
    summary: "Industrial units and offices, plus the Green Community villas.",
    metaTitle: "Dubai Investment Park Maintenance & Repairs",
    metaDescription:
      "Maintenance in Dubai Investment Park (DIP) for industrial units, offices, apartments and Green Community villas: AC, electrical, plumbing, painting.",
    h1: "Maintenance Services in Dubai Investment Park",
    intro: "Repairs and maintenance in DIP 1 and DIP 2, for industrial units and offices and for the homes of Green Community.",
    aboutHeading: "Work and Home in DIP",
    paragraphs: [
      "Dubai Investment Park is a large mixed area with factories, warehouses and offices alongside residential communities.",
      "Green Community is one of the older villa communities in the area, with mature gardens, townhouses and low-rise apartments.",
      "Industrial units here need dependable AC, lighting and electrical work, scheduled to keep production running.",
    ],
    places: ["DIP 1", "DIP 2", "Green Community", "Green Community West", "Ritaj", "DIP industrial units"],
    faqs: [
      {
        question: "Do you maintain villas in Green Community?",
        answer: "Yes. We look after Green Community villas and townhouses, including the AC, plumbing, electrics and gardens.",
      },
      {
        question: "Can you repair electrical faults in a DIP factory?",
        answer: "Yes. We trace faults, repair circuits and boards and plan the work to keep downtime short.",
      },
      {
        question: "Do you work in both DIP 1 and DIP 2?",
        answer: "Yes. We cover DIP 1 and DIP 2, including the residential buildings in Ritaj.",
      },
    ],
    nearby: ["jebel-ali", "al-furjan", "dubai-world-central"],
  },
  {
    slug: "dubai-world-central",
    homes: ["apartment", "villa"],
    summary: "New homes and business parks around Al Maktoum Airport.",
    metaTitle: "Dubai South Home Maintenance & Repairs",
    metaDescription:
      "Home maintenance in Dubai South (Dubai World Central) for new apartments and villas: snagging, AC, plumbing, electrical and painting. Free quote.",
    h1: "Home Maintenance in Dubai South",
    intro: "Repairs, snagging and maintenance for the new apartments and villas of Dubai South, also known as Dubai World Central.",
    aboutHeading: "A New District by the Airport",
    paragraphs: [
      "Dubai South, also called Dubai World Central, is a new district around Al Maktoum International Airport, with residential areas, logistics parks and business zones.",
      "Most homes are recent, so owners and tenants mainly need snagging, first AC services and small fit-out jobs.",
      "The area is open and dusty during construction, so AC filters and coils clog quickly and need cleaning more often.",
    ],
    places: ["Emaar South", "The Pulse", "Dubai South Residential District", "MAG 5 Boulevard", "Al Maktoum Airport area"],
    faqs: [
      {
        question: "Do you work in Emaar South and The Pulse?",
        answer: "Yes. We carry out maintenance in Emaar South, The Pulse and the other residential areas of Dubai South.",
      },
      {
        question: "Why does my AC in Dubai South need cleaning so often?",
        answer: "Dust from building work nearby clogs filters and coils. Regular cleaning keeps the AC cooling and saves power.",
      },
      {
        question: "Can you fix snags in a new Dubai South apartment?",
        answer: "Yes. We work through your snag list and fix the items in our trades, from paint to fittings and doors.",
      },
    ],
    nearby: ["dubai-investment-park", "jebel-ali", "tilal-al-ghaf"],
  },
  {
    slug: "dubai-festival-city",
    homes: ["villa", "apartment"],
    summary: "Waterfront villas and apartments by Dubai Creek.",
    metaTitle: "Dubai Festival City Home Services & Repairs",
    metaDescription:
      "Home services in Dubai Festival City for villas and apartments: AC, plumbing, electrical, painting, handyman and pool work by the Creek. Free quote.",
    h1: "Home Services in Dubai Festival City",
    intro: "Maintenance and repairs for the villas and apartments of Dubai Festival City, on the Creek near the airport.",
    aboutHeading: "Homes on the Creek",
    paragraphs: [
      "Dubai Festival City sits on the east bank of Dubai Creek, with villas in Al Badia, apartment buildings and the Festival City Mall.",
      "The Al Badia villas and townhouses are now well established, so AC replacements, bathroom upgrades and repainting are common.",
      "Creekside humidity means AC drain lines, door seals and wet areas need checking regularly.",
    ],
    places: ["Al Badia Hillside Village", "Al Badia Residences", "Marsa Plaza", "Festival City Mall area", "Creekside apartments"],
    faqs: [
      {
        question: "Do you maintain villas in Al Badia?",
        answer: "Yes. We look after Al Badia villas and townhouses, including the AC, plumbing, electrics and pools.",
      },
      {
        question: "Do you work in the Festival City apartment buildings?",
        answer: "Yes. We carry out AC, plumbing, electrical and painting work in the apartments, arranging access with each building.",
      },
      {
        question: "Can you upgrade the bathroom in my Festival City home?",
        answer: "Yes. We replace sanitaryware, tiles and fittings and waterproof the area before the new tiles go down.",
      },
    ],
    nearby: ["deira", "mirdif", "business-bay"],
  },
  {
    slug: "the-gardens",
    homes: ["apartment"],
    summary: "Low-rise apartment buildings among gardens near Ibn Battuta.",
    metaTitle: "The Gardens Apartment Maintenance & Repairs",
    metaDescription:
      "Maintenance and repairs for apartments in The Gardens near Ibn Battuta: AC, plumbing, electrical, painting, handyman and pest control. Free quote.",
    h1: "Home Maintenance in The Gardens",
    intro: "Repairs and upkeep for the low-rise apartment buildings of The Gardens, next to Ibn Battuta Mall.",
    aboutHeading: "Older Apartments Among the Trees",
    paragraphs: [
      "The Gardens is an established community of low-rise apartment buildings set among lawns and trees, next to Ibn Battuta Mall and the metro.",
      "The buildings date from the mid-2000s, so plumbing, water heaters and AC units in many flats are original and well-used.",
      "Green spaces around the buildings bring more insects than in towers, so pest control is a regular request.",
    ],
    places: ["The Gardens buildings", "Ibn Battuta Mall area", "Discovery Gardens edge", "Ibn Battuta metro side"],
    faqs: [
      {
        question: "Can you replace old plumbing in a Gardens apartment?",
        answer: "Yes. We replace worn pipes, valves and mixers and test for leaks before we close up.",
      },
      {
        question: "Do you offer pest control in The Gardens?",
        answer: "Yes. We treat apartments for cockroaches, ants and other pests and advise on keeping them out.",
      },
      {
        question: "Do you service old AC units in The Gardens?",
        answer: "Yes. We clean and service the units and tell you if one costs more to keep running than to replace.",
      },
    ],
    nearby: ["al-furjan", "jebel-ali", "jumeirah-park"],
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
