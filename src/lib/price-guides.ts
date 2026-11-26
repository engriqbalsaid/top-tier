import type { Service } from "@/types";

// "Price guide" sections added to service pages (after each page's own extra
// sections). Prices are the list prices approved by the owner on 14 Nov 2026,
// taken from the review in docs/price-review-justlife-2026-11-14.md. Price cells
// are digits only so they need no translation; row labels and headings do.
//
// TODO (owner): decide whether to say prices include or exclude 5% VAT, then add
// it to PRICE_NOTE once (it is shown on every price guide).

type Section = NonNullable<Service["extraSections"]>[number];

const PRICE_NOTE =
  "Typical prices in AED for standard jobs in Dubai. The final price depends on the work, the property and access, and we confirm it in a written quote before any work starts.";

const JOB = "Job";
const PRICE = "Price (AED)";

// A heading, an optional note and one table. Only the first guide on a page
// repeats the standard price note.
function guide(
  title: string,
  caption: string,
  headers: string[],
  rows: string[][],
  paragraphs: string[] = [PRICE_NOTE]
): Section {
  return { title, paragraphs: [...priceRange(rows), ...paragraphs], table: { caption, headers, rows } };
}

// A direct answer above each table ("how much does it cost?"), worked out from the table's own
// prices so it can never disagree with them. Cells that are not plain numbers are ignored.
function priceRange(rows: string[][]): string[] {
  const amounts = rows
    .flatMap((row) => row.slice(1))
    .map((cell) => Number(cell.replace(/,/g, "")))
    .filter((amount) => Number.isFinite(amount) && amount > 0);
  if (amounts.length === 0) return [];
  const fmt = (amount: number) => amount.toLocaleString("en-US");
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  return [
    min === max
    ? `The typical price is AED ${fmt(min)}, depending on the job, the size of the property and access.`
    : `Typical prices run from AED ${fmt(min)} to AED ${fmt(max)}, depending on the job, the size of the property and access.`,
  ];
}

const hourlyRows = (trade: string, halfDay: string, fullDay: string): string[][] => [
  [`Hourly ${trade} (1 hour)`, "169"],
  ["90-minute session", "219"],
  ["2-hour session", "289"],
  ["3-hour session", "399"],
  ["Half-day call-out (4 hours)", halfDay],
  ["Full-day call-out (8 hours)", fullDay],
];

// Painting: the first price column is "Colour paint" and the second "White paint".
const paintingApartments = (note = true): Section =>
  guide(
    "Apartment Painting Prices in Dubai",
    "Typical apartment painting prices in Dubai (AED)",
    ["Apartment size", "Colour paint (AED)", "White paint (AED)"],
    [
      ["Studio", "600", "499"],
      ["1 bedroom", "950", "800"],
      ["2 bedroom", "1,500", "1,300"],
      ["3 bedroom", "1,950", "1,399"],
      ["4 bedroom", "2,500", "1,699"],
    ],
    note ? [PRICE_NOTE] : []
  );

const paintingVillas = (note = true): Section =>
  guide(
    "Villa Painting Prices in Dubai",
    "Typical villa painting prices in Dubai (AED)",
    ["Villa size", "Colour paint (AED)", "White paint (AED)"],
    [
      ["2 bedroom", "2,100", "1,799"],
      ["3 bedroom", "2,800", "2,299"],
      ["4 bedroom", "3,500", "2,499"],
      ["5 bedroom", "4,500", "2,999"],
    ],
    note ? [PRICE_NOTE] : []
  );

const paintingRooms = (note = true): Section =>
  guide(
    "Room Painting Prices in Dubai",
    "Typical prices for painting the walls of one room in Dubai (AED)",
    ["Room", "Colour paint (AED)", "White paint (AED)"],
    [
      ["Bedroom", "449", "399"],
      ["Bathroom", "349", "288"],
      ["Living room", "499", "449"],
      ["Kitchen", "–", "299"],
      ["Single wall", "399", "299"],
    ],
    note ? [PRICE_NOTE] : []
  );

const paintingCeilings = (): Section =>
  guide(
    "Ceiling Painting Prices in Dubai",
    "Typical ceiling painting prices in Dubai (AED)",
    ["Apartment size", PRICE],
    [
      ["Studio", "349"],
      ["1 bedroom", "699"],
      ["2 bedroom", "999"],
      ["3 bedroom", "1,299"],
      ["5 bedroom", "1,699"],
    ],
    []
  );

export const priceGuides: Record<string, Section[]> = {
  handyman: [
    guide("Handyman Prices in Dubai", "Typical handyman prices in Dubai (AED)", [JOB, PRICE], [
      ...hourlyRows("handyman", "516", "1,032"),
      ["Drilling and hanging, up to 15 holes", "129"],
      ["TV and entertainment system mounting (one TV and speaker system)", "179"],
      ["Wall frame installation, up to 2", "120"],
      ["Fly-screen installation, 1 window", "169"],
    ]),
  ],

  plumbing: [
    guide("Plumbing Prices in Dubai", "Typical plumbing prices in Dubai (AED)", [JOB, PRICE], [
      ...hourlyRows("plumber", "516", "1,032"),
      ["Leak repair", "169"],
      ["Bathroom fixture install or repair", "169"],
      ["Bidet shower (shattaf) replacement, up to 2", "120"],
    ]),
  ],

  "leak-detection": [
    guide("Leak Repair Price in Dubai", "Typical leak repair price in Dubai (AED)", [JOB, PRICE], [
      ["Locate and repair a home leak", "169"],
    ]),
  ],

  "drain-cleaning": [
    guide("Drain Unblocking Price in Dubai", "Typical drain unblocking price in Dubai (AED)", [JOB, PRICE], [
      ["Drainage service (blockages and backups)", "169"],
    ]),
  ],

  electrical: [
    guide("Electrician Prices in Dubai", "Typical electrician prices in Dubai (AED)", [JOB, PRICE], [
      ...hourlyRows("electrician", "596", "1,192"),
      ["Switches and lights, install or replace", "169"],
      ["Single chandelier installation", "169"],
      ["Wiring and socket repairs", "179"],
    ]),
  ],

  "appliance-repair": [
    guide("Appliance Repair Prices in Dubai", "Typical appliance repair prices in Dubai (AED)", [JOB, PRICE], [
      ["Oven repair and maintenance", "179"],
      ["Washing machine repair and maintenance", "179"],
      ["Dishwasher repair and maintenance", "179"],
      ["Dryer repair and maintenance", "179"],
      ["Refrigerator repair and maintenance", "179"],
    ]),
  ],

  locksmith: [
    guide("Lock Change and Repair Price in Dubai", "Typical lock change and repair price in Dubai (AED)", [JOB, PRICE], [
      ["Door lock install or repair, 1 lock", "169"],
    ]),
  ],

  "furniture-assembly": [
    guide("Furniture Assembly Prices in Dubai", "Typical furniture assembly prices in Dubai (AED)", [JOB, PRICE], [
      ["Furniture installation (assembly or repair)", "169"],
      ["Dining chairs, set of 4", "130"],
      ["Single office or gaming chair", "130"],
    ]),
  ],

  "curtains-blinds": [
    guide("Curtain and Blind Installation Price in Dubai", "Typical curtain and blind installation price in Dubai (AED)", [JOB, PRICE], [
      ["Curtains and blinds installation", "129"],
    ]),
  ],

  "ac-cleaning": [
    guide(
      "AC Cleaning Prices in Dubai",
      "Typical AC cleaning prices in Dubai (AED)",
      [JOB, "1 unit (AED)", "2 units (AED)", "3 units (AED)", "4 units (AED)", "5 units (AED)"],
      [
        ["Basic AC cleaning (filter and vent)", "235", "470", "705", "940", "1,175"],
        ["Single split AC cleaning (one unit)", "185", "–", "–", "–", "–"],
      ]
    ),
  ],

  "ac-duct-cleaning": [
    guide(
      "AC Duct Cleaning Prices in Dubai",
      "Typical AC duct cleaning prices in Dubai (AED)",
      [JOB, "1 unit (AED)", "2 units (AED)", "3 units (AED)", "4 units (AED)", "5 units (AED)"],
      [
        ["Deep clean (filter and duct)", "559", "1,129", "1,699", "2,259", "2,829"],
        ["Full clean (filter, duct and coil)", "1,119", "1,600", "2,000", "2,399", "2,899"],
        ["Coil clean (coil and filter)", "749", "1,399", "1,999", "2,499", "3,149"],
      ]
    ),
  ],

  "ac-maintenance-repair": [
    guide("AC Repair Prices in Dubai", "Typical AC repair prices in Dubai (AED)", [JOB, PRICE], [
      ["Hourly AC technician (repairs, excludes cleaning)", "195"],
    ]),
  ],

  "pest-control": [
    guide(
      "Pest Control Prices in Dubai",
      "Typical pest control prices in Dubai by property size (AED)",
      ["Property", "General pest control (AED)", "Cockroaches, ants, bed bugs or rodents (AED)", "Mosquitoes (AED)"],
      [
        ["Apartment, studio", "199", "179", "169"],
        ["Apartment, 1 bedroom", "229", "199", "199"],
        ["Apartment, 2 bedroom", "249", "249", "219"],
        ["Apartment, 3 bedroom", "299", "299", "249"],
        ["Apartment, 4 bedroom", "349", "349", "369"],
        ["Apartment, 5 bedroom", "399", "399", "429"],
        ["Villa, 2 bedroom", "299", "299", "239"],
        ["Villa, 3 bedroom", "349", "349", "259"],
        ["Villa, 4 bedroom", "399", "399", "359"],
        ["Villa, 5 bedroom", "449", "449", "409"],
        ["Kitchen only (cockroach treatment)", "–", "139", "–"],
        ["Bathroom only (cockroach treatment)", "–", "129", "–"],
      ]
    ),
  ],

  "sofa-carpet-cleaning": [
    guide("Sofa and Mattress Cleaning Prices in Dubai", "Typical sofa and mattress cleaning prices in Dubai (AED)", [JOB, PRICE], [
      ["Sofa, single seat", "99"],
      ["Sofa, 2-seater", "149"],
      ["Sofa, 3-seater", "189"],
      ["Sofa, 4-seater", "289"],
      ["Sofa, 5-seater", "370"],
      ["Sofa, 7-seater", "420"],
      ["L-shaped sofa, 3-seater", "199"],
      ["L-shaped sofa, 4-seater", "299"],
      ["L-shaped sofa, 5-seater", "370"],
      ["Mattress, single", "249"],
      ["Mattress, queen", "229"],
      ["Mattress, king", "259"],
    ]),
    guide(
      "Carpet Cleaning Prices in Dubai",
      "Typical carpet cleaning prices in Dubai (AED)",
      [JOB, PRICE],
      [
        ["Small carpet (150 x 300 cm)", "150"],
        ["Medium carpet (180 x 275 cm)", "170"],
        ["Large carpet (240 x 365 cm)", "300"],
        ["Extra-large carpet", "350"],
        ["Wall-to-wall carpet", "250"],
        ["Prayer mat", "59"],
      ],
      []
    ),
  ],

  "deep-cleaning": [
    guide(
      "Deep Cleaning Prices for Furnished Apartments",
      "Typical deep cleaning prices for furnished apartments in Dubai (AED)",
      ["Size", "Lite deep clean (AED)", "Intense deep clean (AED)"],
      [
        ["Studio", "499", "699"],
        ["1 bedroom", "599", "799"],
        ["2 bedroom", "799", "1,199"],
        ["3 bedroom", "999", "1,399"],
        ["4 bedroom", "1,399", "1,799"],
      ]
    ),
    guide(
      "Move-In and Move-Out Cleaning Prices (Unfurnished)",
      "Typical move-in and move-out cleaning prices for unfurnished properties in Dubai (AED)",
      ["Size", "Apartment (AED)", "Villa (AED)"],
      [
        ["Studio", "599", "–"],
        ["1 bedroom", "799", "999"],
        ["2 bedroom", "899", "1,299"],
        ["3 bedroom", "1,299", "1,599"],
        ["4 bedroom", "1,699", "1,899"],
        ["5 bedroom", "–", "2,199"],
        ["6 bedroom", "–", "2,599"],
      ],
      []
    ),
    guide(
      "Deep Cleaning Prices for Furnished Villas",
      "Typical deep cleaning prices for furnished villas in Dubai (AED)",
      ["Size", "Lite deep clean (AED)", "Intense deep clean (AED)"],
      [
        ["1 bedroom", "999", "1,399"],
        ["2 bedroom", "1,299", "1,699"],
        ["3 bedroom", "1,399", "1,999"],
        ["4 bedroom", "1,699", "2,599"],
        ["5 bedroom", "1,999", "2,999"],
        ["6 bedroom", "2,499", "3,699"],
      ],
      []
    ),
    guide(
      "Kitchen and Bathroom Deep Cleaning Prices",
      "Typical kitchen and bathroom deep cleaning prices in Dubai (AED)",
      [JOB, PRICE],
      [
        ["Kitchen deep clean, without appliance cleaning", "350"],
        ["Kitchen deep clean, with appliance cleaning", "465"],
        ["Bathroom deep clean, 2 bathrooms", "319"],
        ["Bathroom deep clean, 3 bathrooms", "420"],
        ["Bathroom deep clean, 4 bathrooms", "495"],
      ],
      []
    ),
  ],

  painting: [paintingApartments(), paintingVillas(false), paintingRooms(false), paintingCeilings()],
  "apartment-painting": [paintingApartments()],
  "villa-painting": [paintingVillas()],
  "wall-painting": [paintingRooms()],

  // Indicative per sq ft rates supplied by the owner on 15 Nov 2026, taken from another Dubai
  // contractor's published page. Confirm they match Top Tier's own costs.
  "gypsum-false-ceiling": [
    guide(
      "False Ceiling Cost in Dubai",
      "Indicative false ceiling rates in Dubai (AED per sq ft)",
      ["Ceiling type", "Indicative rate (AED per sq ft)"],
      [
        ["Plain gypsum board ceiling", "From 100"],
        ["Designed gypsum ceiling with cove and LED lighting", "120 to 150"],
        ["POP decorative ceiling", "110 to 170"],
        ["PVC ceiling", "130 to 170"],
        ["Ceiling repair", "Quoted per job"],
      ],
      [
        "False ceiling cost in Dubai depends mainly on the design. A flat ceiling costs less than one with several levels, curves and built-in lighting. These are indicative rates per square foot.",
        "The final price also depends on the room size, the lighting and any repair work, so we confirm the scope and the price in a written quote before work starts. We quote ceiling repairs per job once we have seen the damage and found the cause of the leak.",
      ]
    ),
  ],

  "swimming-pool-maintenance": [
    guide(
      "Swimming Pool Cleaning Prices in Dubai",
      "Typical swimming pool cleaning prices in Dubai by pool size (AED)",
      ["Service", "Small pool (AED)", "Medium pool (AED)", "Large pool (AED)"],
      [
        ["Basic cleaning", "199", "299", "399"],
        ["Chemical cleaning", "299", "399", "499"],
        ["Intensive deep cleaning", "499", "699", "999"],
      ],
      [PRICE_NOTE, "A pool inspection costs AED 149."]
    ),
  ],

  "water-heater": [
    guide(
      "Water Heater Repair and Replacement Prices in Dubai",
      "Typical water heater repair and replacement prices in Dubai (AED)",
      [JOB, PRICE],
      [
        ["Water heater repair", "From 250"],
        ["Water heater replacement", "From 650"],
      ],
      [
        PRICE_NOTE,
        "Repair prices depend on the part that has failed. Replacement prices depend on the heater's capacity and brand, and on access, for example a tank above a false ceiling.",
      ]
    ),
  ],

  "water-tank-cleaning": [
    guide("Water Tank Cleaning Prices in Dubai", "Typical water tank cleaning prices in Dubai (AED)", [JOB, PRICE], [
      ["Tank up to 1,000 gallons", "949"],
      ["Tank up to 2,000 gallons", "1,599"],
    ]),
  ],
};
