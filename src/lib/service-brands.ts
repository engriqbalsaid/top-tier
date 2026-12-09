import { tx } from "@/i18n/translate";

// Product brands the owner says Top Tier uses, installs and maintains (given 2026-12-09).
// The wording is "we use / we install and maintain" only. Do not call Top Tier an authorised
// dealer, partner or approved installer of any brand unless the owner confirms it.
// Brand names are proper nouns and are not translated; only the labels and sentences are.

export interface BrandGroup {
  label: string;
  brands: string[];
}

export interface BrandTrade {
  // Heading on the About page.
  trade: string;
  // Service slugs whose pages show this list (sub-service pages use their parent's slug).
  slugs: string[];
  intro: string;
  groups: BrandGroup[];
}

export const brandTrades: BrandTrade[] = [
  {
    trade: tx("Air conditioning"),
    slugs: ["ac-maintenance-repair", "ac-installation", "ac-cleaning"],
    intro: tx("We install and maintain air conditioners from these brands."),
    groups: [
      {
        label: tx("Air conditioner brands"),
        brands: ["O General", "Carrier", "Mitsubishi", "LG", "Samsung", "Midea", "Super General", "Hisense", "TCL", "Aftron"],
      },
    ],
  },
  {
    trade: tx("Water heaters"),
    slugs: ["water-heater"],
    intro: tx("We use water heaters from these brands."),
    groups: [{ label: tx("Water heater brands"), brands: ["Ariston", "Milano"] }],
  },
  {
    trade: tx("Painting"),
    // Every painting page except spray and furniture painting, which use different products.
    slugs: [
      "painting",
      "wall-painting",
      "villa-painting",
      "apartment-painting",
      "studio-painting",
      "office-painting",
      "commercial-painting",
      "industrial-painting",
      "exterior-painting",
      "door-painting",
      "move-out-painting",
    ],
    intro: tx("We use paints from these brands."),
    groups: [{ label: tx("Paint brands"), brands: ["Jotun", "Dulux", "Caparol", "National Paints"] }],
  },
  {
    trade: tx("Plumbing"),
    slugs: ["plumbing"],
    intro: tx("We use plumbing products from these brands, including for the piping and drainage behind the wall."),
    groups: [
      {
        label: tx("Plumbing brands"),
        brands: ["Geberit", "Grohe", "Hansgrohe", "RAK Ceramics", "RAKtherm", "Cosmoplast", "Hepworth"],
      },
    ],
  },
  {
    trade: tx("Electrical"),
    slugs: ["electrical"],
    intro: tx("We use products from these brands for electrical work."),
    groups: [
      { label: tx("Switches and sockets"), brands: ["Schneider Electric", "Legrand", "MK Electric"] },
      { label: tx("Switchgear and circuit breakers"), brands: ["ABB", "Hager"] },
      { label: tx("Cables"), brands: ["Ducab", "RR Kabel"] },
      { label: tx("Lighting"), brands: ["Philips", "Osram"] },
    ],
  },
];

export function getBrandTrade(serviceSlug: string): BrandTrade | undefined {
  return brandTrades.find((trade) => trade.slugs.includes(serviceSlug));
}
