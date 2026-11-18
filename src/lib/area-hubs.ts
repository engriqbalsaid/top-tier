import type { LucideIcon } from "lucide-react";
import {
  Bath,
  Building2,
  Fan,
  Clock,
  Droplets,
  FileCheck,
  Hammer,
  Home,
  Layers,
  Paintbrush,
  ShieldCheck,
  Snowflake,
  Sun,
  Users,
  VolumeX,
  Wrench,
  Zap,
} from "lucide-react";
import type { FAQItem } from "@/types";
import { servicePhotos } from "./images";

// Area hub pages (/areas/<slug>): one page per community covering every service
// we offer there, linking to the service pages and, where they exist, to the
// service + area pages for that community. Content supplied by the owner.
// A community with a hub has no service + area pages of its own (Downtown Dubai's
// were retired and 301 here, see movedAreaPages in service-area-rules.ts), so the
// hub is the one page for that community.

export interface AreaHubService {
  heading: string; // H3 on the card
  icon: LucideIcon;
  summary: string; // one short sentence
  points: string[]; // two or three short bullet points
  places: string[]; // communities or buildings named on this card (vary them across cards)
  href: string; // internal path of the service page
  linkText: string;
  image: string; // card photo (licensed stock or our own job photos; alt text in images.ts)
}

export interface AreaHubHighlight {
  icon: LucideIcon;
  title: string;
  text: string;
}

export interface AreaHub {
  slug: string;
  name: string; // schema areaServed
  metaTitle: string; // "| Top Tier" is appended
  metaDescription: string;
  h1: string;
  intro: string; // one short paragraph under the H1
  propertyHeading: string;
  propertyIntro: string;
  highlights: AreaHubHighlight[]; // what is different about maintenance here
  servicesHeading: string;
  services: AreaHubService[];
  contractHeading: string;
  contractBody: string;
  contractPoints: string[];
  coverHeading: string;
  coverIntro: string;
  communities: string[];
  buildings?: { heading: string; intro: string; names: string[] };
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
      "Villa maintenance in Meydan, District One and Meydan Heights: AC, plumbing, electrical, painting, waterproofing and maintenance contracts. Free quote.",
    h1: "Villa Maintenance in Meydan",
    intro:
      "Property maintenance in Meydan for villa owners, tenants and landlords, from District One and Meydan Heights to Meydan South. AC, plumbing, electrical, painting and renovation, handled by one team.",
    propertyHeading: "Maintenance Built for Meydan Villas",
    propertyIntro: "Meydan has some of Dubai's newest villa communities, and newer homes still need regular care.",
    highlights: [
      { icon: Snowflake, title: "AC Works Hard", text: "AC systems run long hours through the summer heat." },
      { icon: Sun, title: "Exposed Waterproofing", text: "Roof and balcony waterproofing takes the full sun." },
      { icon: Droplets, title: "Daily Wear", text: "Wet areas, joints and fittings wear with everyday use." },
      { icon: Users, title: "One Company", text: "One team for AC, electrical, plumbing and finishing work." },
    ],
    servicesHeading: "Our Services in Meydan",
    services: [
      {
        heading: "AC Maintenance & Repair in Meydan",
        icon: Snowflake,
        summary: "AC maintenance and repair for split, ducted and central systems.",
        points: ["Units not cooling, leaks and noise", "Thermostat faults fixed", "Coil, filter and duct checks"],
        places: ["District One", "Meydan Heights", "District 11"],
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "Plumber in Meydan",
        icon: Wrench,
        summary: "Plumbing work done carefully to protect your finishes.",
        points: ["Leaks and blocked drains", "Water heaters and pumps", "Mixers, toilets and bathroom fittings"],
        places: ["Meydan South", "Millennium Estates", "Polo Residence"],
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Meydan",
        icon: Zap,
        summary: "Electrical faults found safely and tested before we leave.",
        points: ["Tripping breakers", "Sockets, switches and lighting", "DB checks"],
        places: ["Meydan Horizon", "Meydan Avenue", "District One"],
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Villa Painting in Meydan",
        icon: Paintbrush,
        summary: "Interior and exterior painting, from one room to the whole villa.",
        points: ["Move-in and move-out repaints", "Surfaces prepared properly", "Floors and furniture protected"],
        places: ["Meydan Heights", "Meydan South", "District 11"],
        href: "/services/villa-painting",
        linkText: "Villa painting",
        image: "/images/painting/villa-exterior-painting-dubai.jpg",
      },
      {
        heading: "Waterproofing in Meydan",
        icon: ShieldCheck,
        summary: "Leaks and damp stopped before they reach ceilings and walls.",
        points: ["Roofs and terraces", "Balconies", "Bathrooms and wet areas"],
        places: ["Millennium Estates", "Meydan Horizon", "District One"],
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/balcony-terrace-waterproofing-membrane-dubai.jpg",
      },
      {
        heading: "Handyman in Meydan",
        icon: Hammer,
        summary: "Small repairs, fixtures and mounting, several jobs in one visit.",
        points: ["Doors, handles and fittings", "TV, shelf and mirror mounting", "Sealing and small repairs"],
        places: ["Azizi Riviera", "Polo Residence", "Meydan One"],
        href: "/services/handyman",
        linkText: "Handyman services",
        image: servicePhotos["apartment-handyman"],
      },
      {
        heading: "Tiling Works in Meydan",
        icon: Layers,
        summary: "Floor and wall tiling for bathrooms, kitchens and living areas.",
        points: ["Regrouting", "Cracked tile replacement", "Large-format tiling"],
        places: ["Meydan One", "Sobha Hartland", "Meydan Horizon"],
        href: "/services/tiling",
        linkText: "Tiling works",
        image: servicePhotos["tiling"],
      },
      {
        heading: "Carpentry in Meydan",
        icon: Hammer,
        summary: "Doors, wardrobes, cabinets and custom joinery.",
        points: ["Repairs and adjustments", "Kitchen cabinets and wardrobes", "Skirting and custom joinery"],
        places: ["Meydan Avenue", "Sobha Hartland", "Meydan Heights"],
        href: "/services/carpentry",
        linkText: "Carpentry works",
        image: servicePhotos["carpentry"],
      },
      {
        heading: "Villa Renovation in Meydan",
        icon: Home,
        summary: "From bathroom upgrades to complete fit-outs, managed by one team.",
        points: ["Bathroom and kitchen upgrades", "Complete fit-outs", "One team from quote to handover"],
        places: ["District One", "Millennium Estates", "Meydan South"],
        href: "/services/renovation-fit-out",
        linkText: "Renovation & fit-out",
        image: "/images/services/dubai/room-prepared-for-renovation-dubai.jpg",
      },
    ],
    contractHeading: "Maintenance Contracts in Meydan",
    contractBody: "Planned care for your villa, with one point of contact.",
    contractPoints: [
      "Scheduled preventive visits",
      "AC, plumbing and electrical systems covered",
      "Priority response when something goes wrong",
      "Suits owners, landlords and tenants",
    ],
    coverHeading: "Areas We Cover in Meydan",
    coverIntro: "We maintain villas and apartments across Meydan and MBR City, including:",
    communities: [
      "Meydan Heights",
      "District One (MBR City)",
      "District 11",
      "Meydan South villas",
      "Millennium Estates",
      "Meydan Horizon",
      "Meydan Avenue",
      "Polo Residence",
      "Azizi Riviera",
      "Meydan One",
      "Sobha Hartland",
    ],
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
        question: "Do you maintain apartments in Polo Residence and Azizi Riviera?",
        answer:
          "Yes. As well as villas, we look after apartments in Meydan, including Polo Residence, Azizi Riviera and Meydan One: AC, plumbing, electrical, painting and handyman work.",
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
      "Apartment maintenance in Downtown Dubai: AC repair, plumbers, electricians, handyman, painting and fit-out in Boulevard Point, Burj Vista and more.",
    h1: "Apartment Maintenance in Downtown Dubai",
    intro:
      "Apartment maintenance in Downtown Dubai for owners, tenants, landlords and property managers. One team for AC, plumbing, electrical, painting and renovation, working to your building's rules.",
    propertyHeading: "Maintenance Built for Downtown Apartments",
    propertyIntro: "Downtown Dubai is mostly high-rise apartments, where maintenance comes with its own rules.",
    highlights: [
      { icon: FileCheck, title: "Permits Handled", text: "We coordinate access and work permits with building management." },
      { icon: Clock, title: "Set Working Hours", text: "Work is planned within your tower's permitted hours." },
      { icon: VolumeX, title: "Minimal Disruption", text: "Noise, dust and disruption kept to a minimum." },
      { icon: Building2, title: "Several Units", text: "Landlords can group requests across units into one plan." },
    ],
    servicesHeading: "Our Services in Downtown Dubai",
    services: [
      {
        heading: "AC Repair & Maintenance in Downtown Dubai",
        icon: Snowflake,
        summary: "Apartment AC service and repair for fan coil, split and ducted units.",
        points: ["Weak cooling, leaks and smells", "District-cooled fan coil units", "Coil and filter cleaning"],
        places: ["Boulevard Point", "South Ridge", "Burj Views"],
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "AC Duct Cleaning in Downtown Dubai",
        icon: Fan,
        summary: "Dust cleared from ducts, grilles and diffusers in apartments and offices.",
        points: ["Ducts and grilles cleaned", "Filters and drains checked", "Airflow tested room by room"],
        places: ["Mada Residences", "8 Boulevard Walk", "Upper Crest"],
        href: "/services/ac-duct-cleaning",
        linkText: "AC duct cleaning",
        image: servicePhotos["ac-duct-cleaning"],
      },
      {
        heading: "Plumber in Downtown Dubai",
        icon: Wrench,
        summary: "Leaks fixed at the cause before they reach the flat below.",
        points: ["Emergency leaks and blocked drains", "Water heaters and mixers", "Bathroom fittings"],
        places: ["Boulevard Central", "Burj Residences", "RP Heights"],
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Downtown Dubai",
        icon: Zap,
        summary: "Electrical faults found and fixed, tested before we leave.",
        points: ["Tripping breakers", "Sockets and switches", "Lighting and fault finding"],
        places: ["Emaar Square offices", "Standard Chartered Tower", "Claren Towers"],
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Handyman in Downtown Dubai",
        icon: Hammer,
        summary: "Small apartment repairs and fixtures, grouped into one visit.",
        points: ["Doors, handles and fittings", "TV, shelf and mirror mounting", "Sealing and small repairs"],
        places: ["Burj Vista", "The Signature", "South Ridge"],
        href: "/services/handyman",
        linkText: "Handyman services",
        image: servicePhotos["apartment-handyman"],
      },
      {
        heading: "Apartment Painting in Downtown Dubai",
        icon: Paintbrush,
        summary: "Move-in, move-out and refresh painting with a clean handover.",
        points: ["Move-out painting before handover", "Floors and furniture protected", "Clean handover"],
        places: ["Claren Towers", "Burj Views", "Boulevard Point"],
        href: "/services/apartment-painting",
        linkText: "Apartment painting",
        image: "/images/painting/apartment-painting-living-room-dubai.jpg",
      },
      {
        heading: "Bathroom Waterproofing in Downtown Dubai",
        icon: Bath,
        summary: "Wet areas sealed so a small leak doesn't damage the flat below.",
        points: ["Bathrooms and showers", "Balconies", "Wet areas"],
        places: ["Burj Residences", "Mada Residences", "Upper Crest"],
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/bathroom-wet-area-new-shower-build-dubai.jpg",
      },
      {
        heading: "Tiling Repair & Carpentry in Downtown Dubai",
        icon: Layers,
        summary: "Tile, door and cabinet repairs for apartments and offices.",
        points: ["Regrouting and damaged tiles", "Door and cabinet repairs", "Wardrobes and joinery"],
        places: ["The Signature", "8 Boulevard Walk", "RP Heights"],
        href: "/services/tiling",
        linkText: "Tiling works",
        image: "/images/services/dubai/tile-grout-float-marble-joints-dubai.jpg",
      },
      {
        heading: "Apartment Renovation & Office Fit-Out in Downtown Dubai",
        icon: Home,
        summary: "From apartment refits to office fit-outs, managed by one team.",
        points: ["Kitchen and bathroom renovation", "Office fit-out and partitions", "New tiling and fixtures"],
        places: ["Burj Vista", "Emaar Square", "Standard Chartered Tower"],
        href: "/services/renovation-fit-out",
        linkText: "Renovation & fit-out",
        image: servicePhotos["renovation-fit-out"],
      },
    ],
    contractHeading: "Annual Maintenance Contract in Downtown Dubai",
    contractBody: "Planned care for one apartment or a whole portfolio.",
    contractPoints: [
      "Scheduled AC, plumbing and electrical checks",
      "Priority response for breakdowns",
      "Suits landlords and property managers",
      "One unit or several",
    ],
    coverHeading: "Areas We Cover in and Around Downtown Dubai",
    coverIntro: "We provide apartment and office maintenance across Downtown Dubai and nearby, including:",
    communities: [
      "Burj Khalifa area and Mohammed Bin Rashid Boulevard",
      "Opera District",
      "Burj Royale and Burj Crown",
      "DIFC",
      "Business Bay",
    ],
    buildings: {
      heading: "Downtown Buildings We Serve",
      intro: "We work in residential towers and office buildings across Downtown Dubai, including:",
      names: [
        "Boulevard Point",
        "Burj Vista",
        "South Ridge",
        "Claren Towers",
        "Burj Views",
        "Mada Residences",
        "Boulevard Central",
        "8 Boulevard Walk",
        "Burj Residences",
        "Upper Crest",
        "The Signature",
        "RP Heights",
        "Emaar Square",
        "Standard Chartered Tower",
      ],
    },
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
      {
        question: "Do you work in Boulevard Point, Burj Vista and South Ridge?",
        answer:
          "Yes. We work in towers across Downtown Dubai, including Boulevard Point, Burj Vista, South Ridge and Claren Towers. Tell us your building and we arrange access with its management.",
      },
      {
        question: "Do you maintain offices in Emaar Square?",
        answer:
          "Yes. We handle office AC, electrical, painting and fit-out work in Emaar Square and Standard Chartered Tower, planned around your working hours.",
      },
      {
        question: "Is the AC in my Downtown apartment district cooled?",
        answer:
          "Most Downtown towers are. The fan coil unit, its drain and thermostat inside the apartment are usually yours to maintain, and that is where most faults are, so we can fix them in the apartment.",
      },
    ],
    ctaHeading: "Need Maintenance in Downtown Dubai?",
    ctaBody: "Tell us your building and what needs fixing, and we'll arrange an inspection and quotation.",
    otherArea: { href: "/areas/meydan-maintenance-services", label: "Villa maintenance in Meydan" },
  },
];

// Shared by every hub: the three promises under the hero and the four booking steps.
export const areaHubPromises: AreaHubHighlight[] = [
  { icon: FileCheck, title: "Inspection First", text: "We check the job before we quote." },
  { icon: ShieldCheck, title: "Written Quote", text: "You approve the price before work starts." },
  { icon: Users, title: "One Team", text: "Every trade from one company." },
];

export const areaHubSteps: AreaHubHighlight[] = [
  { icon: Wrench, title: "Tell Us What You Need", text: "Call, WhatsApp or send the form, ideally with a photo." },
  { icon: FileCheck, title: "We Inspect", text: "A technician checks the job and finds the cause." },
  { icon: ShieldCheck, title: "Approve the Quote", text: "You get a written price before any work starts." },
  { icon: Clock, title: "Work Done and Tested", text: "We finish, test the work and leave the area clean." },
];

export function getAreaHub(slug: string): AreaHub | undefined {
  return areaHubs.find((hub) => hub.slug === slug);
}
