import type { FAQItem } from "@/types";
import { servicePhotos } from "./images";

// Area hub pages (/areas/<slug>): one page per community covering every service
// we offer there, linking to the service pages and, where they exist, to the
// service + area pages for that community. Content supplied by the owner.
// A community with a hub has no service + area pages of its own (Downtown Dubai's
// were retired and 301 here, see movedAreaPages in service-area-rules.ts), so the
// hub is the one page for that community.

export interface AreaHubService {
  heading: string; // H2
  body: string; // may contain [[text|/path]] links
  href: string; // internal path of the service page
  linkText: string;
  image: string; // card photo (licensed stock or our own job photos; alt text in images.ts)
}

export interface AreaHub {
  slug: string;
  name: string; // schema areaServed
  metaTitle: string; // "| Top Tier" is appended
  metaDescription: string;
  h1: string;
  intro: string[];
  image?: string;
  propertyHeading: string;
  propertyBody: string[];
  services: AreaHubService[];
  contractHeading: string;
  contractBody: string;
  coverHeading: string;
  coverIntro: string;
  communities: string[];
  faqs: FAQItem[];
  ctaHeading: string;
  ctaBody: string;
  otherArea: { href: string; label: string };
}

export const areaHubs: AreaHub[] = [
  {
    slug: "meydan-maintenance-services",
    name: "Meydan, Dubai",
    metaTitle: "Villa Maintenance in Meydan | AC, Plumbing & Repairs",
    metaDescription:
      "Villa maintenance in Meydan for villas and townhouses: AC repair, plumbing, electrical, painting, waterproofing and maintenance contracts. Free quote.",
    h1: "Villa Maintenance in Meydan",
    intro: [
      "Top Tier Technical Services provides property maintenance in Meydan for villa owners, tenants and landlords. From AC repair and plumbing to painting, tiling and full villa renovation, one team handles the technical work that keeps your home running.",
      "Whether you need a single repair or regular upkeep under a maintenance contract, we inspect first, give you a clear written quotation, and schedule the work at a time that suits you.",
    ],
    propertyHeading: "Maintenance Built for Meydan Villas",
    propertyBody: [
      "Meydan is home to some of Dubai's newest villa communities. Newer homes still need care: AC systems work hard through the summer, roof and balcony waterproofing is exposed to the heat, and wet areas, joints and fittings wear with daily use.",
      "Our handyman and technical teams work on villas and townhouses of every size, so you can call one company in Meydan for AC, electrical, plumbing and finishing work instead of managing several contractors.",
    ],
    services: [
      {
        heading: "AC Repair in Meydan",
        body: "AC repair in Meydan for split, ducted and central systems: units not cooling, water leaks, noise and thermostat faults. We also offer AC maintenance and AC service in Meydan, including coil and filter cleaning and duct checks, to keep your villa cool and your bills down.",
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "Plumber in Meydan",
        body: "Need a plumber in Meydan? Our plumbing services in Meydan cover leaks, blocked drains, water heaters, pumps, mixers, toilets and bathroom fittings, with careful work that protects your finishes.",
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Meydan",
        body: "An electrician in Meydan for tripping breakers, faulty sockets and switches, lighting installation and DB checks. Our electrical works in Meydan are carried out safely and tested before we leave.",
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Painting Services in Meydan",
        body: "Interior and exterior painting services in Meydan, from a single room to complete villa painting in Meydan before you move in or hand back a rental. We prepare surfaces properly, protect floors and furniture, and leave a clean finish.",
        href: "/services/painting",
        linkText: "Painting services",
        image: "/images/painting/villa-exterior-painting-dubai.jpg",
      },
      {
        heading: "Waterproofing in Meydan",
        body: "Roof, terrace, balcony and wet-area waterproofing in Meydan to stop leaks and damp before they damage ceilings and walls.",
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/balcony-terrace-waterproofing-membrane-dubai.jpg",
      },
      {
        heading: "Tiling Works in Meydan",
        body: "Tiling works in Meydan for floors, walls, bathrooms and kitchens, including regrouting, replacing cracked tiles and large-format tiling.",
        href: "/services/tiling",
        linkText: "Tiling works",
        image: servicePhotos["tiling"],
      },
      {
        heading: "Carpentry in Meydan",
        body: "Carpentry in Meydan for doors, wardrobes, kitchen cabinets, skirting and custom joinery, including repairs and adjustments.",
        href: "/services/carpentry",
        linkText: "Carpentry works",
        image: servicePhotos["carpentry"],
      },
      {
        heading: "Villa Renovation in Meydan",
        body: "Villa renovation in Meydan, from bathroom and kitchen upgrades to complete fit-outs, managed by one team from quotation to handover.",
        href: "/services/renovation-fit-out",
        linkText: "Renovation & fit-out",
        image: "/images/services/dubai/room-prepared-for-renovation-dubai.jpg",
      },
    ],
    contractHeading: "Maintenance Contracts in Meydan",
    contractBody:
      "A maintenance contract in Meydan covers your villa with scheduled preventive visits for AC, plumbing and electrical systems, plus priority response when something goes wrong. It suits owners, landlords and tenants who want one point of contact for their property.",
    coverHeading: "Areas We Cover in Meydan",
    coverIntro: "We provide villa maintenance across Meydan and MBR City, including:",
    communities: ["District One (MBR City)", "Meydan Heights", "Meydan South", "Sobha Hartland", "Meydan One"],
    faqs: [
      {
        question: "Do you have a handyman in Meydan?",
        answer:
          "Yes. Our handyman team in Meydan handles small repairs, fixtures, mounting, sealing and general upkeep, and can bring in AC, plumbing or electrical technicians on the same visit if needed.",
      },
      {
        question: "Do you offer villa maintenance in District One?",
        answer:
          "Yes. We provide villa maintenance in District One, Meydan Heights and Meydan South, from one-off repairs to annual maintenance contracts.",
      },
      {
        question: "Can you repair my AC in Meydan Heights?",
        answer: "Yes. We carry out AC repair in Meydan Heights and across Meydan for split, ducted and central systems.",
      },
      {
        question: "How do I book property maintenance in Meydan?",
        answer:
          "Call or WhatsApp us with your location and the work you need. We confirm an inspection time, give you a written quotation, and schedule the work once you approve it.",
      },
    ],
    ctaHeading: "Need Maintenance in Meydan?",
    ctaBody: "Tell us your community and what needs fixing, and we'll arrange an inspection and quotation.",
    otherArea: { href: "/areas/downtown-dubai-maintenance-services", label: "Apartment maintenance in Downtown Dubai" },
  },
  {
    slug: "downtown-dubai-maintenance-services",
    name: "Downtown Dubai",
    metaTitle: "Apartment Maintenance in Downtown Dubai | AC & Plumbing",
    metaDescription:
      "Apartment maintenance in Downtown Dubai for apartments and offices: AC repair, plumbers, electricians, painting, renovation and annual contracts. Free quote.",
    h1: "Apartment Maintenance in Downtown Dubai",
    intro: [
      "Top Tier Technical Services provides property maintenance in Downtown Dubai for apartment owners, tenants, landlords and property managers. AC repair, plumbing, electrical, painting and renovation are handled by one team, working to building rules and around your schedule.",
      "We inspect first, give you a clear written quotation, and coordinate with your building management for access and work permits where needed.",
    ],
    propertyHeading: "Maintenance Built for Downtown Apartments",
    propertyBody: [
      "Downtown Dubai is mostly high-rise apartments, where maintenance comes with its own rules: work permits, set working hours, service lifts and neighbours close by. Our technicians are used to working in towers and keep noise, dust and disruption to a minimum.",
      "From an AC that stops cooling to a full apartment refresh before a new tenancy, our handyman and technical teams cover the work so you only deal with one company.",
      "Landlords and property managers with several units in Downtown can group their requests, so inspections, quotations and work are planned together rather than one call at a time.",
    ],
    services: [
      {
        heading: "AC Repair in Downtown Dubai",
        body: "AC repair in Downtown Dubai for fan coil units, split units and thermostats: weak cooling, leaks, bad smells and noise. Most Downtown towers are on district cooling, so the fault is usually in the apartment's fan coil unit, its drain or thermostat, which we can fix in the apartment. Regular AC maintenance, including coil and filter cleaning, keeps it comfortable through the summer.",
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "Plumber in Downtown Dubai",
        body: "A plumber in Downtown Dubai for leaks, blocked drains, water heaters, mixers and bathroom fittings. Leaks in a tower can quickly reach the apartment below, so we arrange a visit as soon as we can and fix the cause, not just the symptom.",
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Downtown Dubai",
        body: "An electrician in Downtown Dubai for tripping breakers, sockets, switches, lighting and fault finding, tested before we leave.",
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Apartment Painting in Downtown Dubai",
        body: "Apartment painting in Downtown Dubai for move-in, move-out and refresh work, with floors and furniture fully protected and a clean handover.",
        href: "/services/apartment-painting",
        linkText: "Apartment painting",
        image: "/images/painting/apartment-painting-living-room-dubai.jpg",
      },
      {
        heading: "Apartment Renovation in Downtown Dubai",
        body: "Apartment renovation in Downtown Dubai, from kitchen updates to complete refits. We also handle bathroom renovation in Downtown Dubai, including new tiling, fixtures and waterproofing.",
        href: "/services/renovation-fit-out",
        linkText: "Renovation & fit-out",
        image: servicePhotos["renovation-fit-out"],
      },
      {
        heading: "Tiling Works in Downtown Dubai",
        body: "Tiling works in Downtown Dubai for floors, walls, bathrooms and kitchens, including regrouting and replacing damaged tiles.",
        href: "/services/tiling",
        linkText: "Tiling works",
        image: "/images/services/dubai/tile-grout-float-marble-joints-dubai.jpg",
      },
      {
        heading: "Waterproofing in Downtown Dubai",
        body: "Waterproofing in Downtown Dubai for bathrooms, balconies and wet areas, so a small leak doesn't become damage to your ceiling or your neighbour's.",
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/bathroom-wet-area-new-shower-build-dubai.jpg",
      },
    ],
    contractHeading: "Annual Maintenance Contract in Downtown Dubai",
    contractBody:
      "An annual maintenance contract in Downtown Dubai gives your apartment scheduled AC, plumbing and electrical checks plus priority response for breakdowns. It works well for landlords and property managers looking after one unit or several.",
    coverHeading: "Areas We Cover in and Around Downtown Dubai",
    coverIntro: "We provide apartment maintenance across Downtown Dubai and nearby, including:",
    communities: [
      "Burj Khalifa area and Mohammed Bin Rashid Boulevard",
      "Opera District",
      "Burj Royale and Burj Crown",
      "DIFC",
      "Business Bay",
    ],
    faqs: [
      {
        question: "Do you have a handyman in Downtown Dubai?",
        answer:
          "Yes. Our handyman team in Downtown Dubai handles small repairs, fixtures, mounting, sealing and general upkeep in apartments and offices.",
      },
      {
        question: "Do you have an emergency plumber in Downtown Dubai?",
        answer:
          "Yes. Call or WhatsApp us for an emergency plumber in Downtown Dubai and we'll arrange a technician as quickly as possible to stop the leak and protect your property.",
      },
      {
        question: "Do you work near Burj Khalifa and in Business Bay?",
        answer:
          "Yes. We carry out AC repair near Burj Khalifa and work across the Boulevard, Opera District and Business Bay. If you need a maintenance company in Business Bay, the same team covers it.",
      },
      {
        question: "Can you handle building permits for work in my apartment?",
        answer:
          "We work with your building management on access and work permits. Some buildings need the owner or tenant to submit the request, and we'll tell you what's needed.",
      },
    ],
    ctaHeading: "Need Maintenance in Downtown Dubai?",
    ctaBody: "Tell us your building and what needs fixing, and we'll arrange an inspection and quotation.",
    otherArea: { href: "/areas/meydan-maintenance-services", label: "Villa maintenance in Meydan" },
  },
];

export function getAreaHub(slug: string): AreaHub | undefined {
  return areaHubs.find((hub) => hub.slug === slug);
}
