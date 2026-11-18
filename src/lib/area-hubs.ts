import type { LucideIcon } from "lucide-react";
import {
  Building2,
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
    intro:
      "Property maintenance in Meydan for villa owners, tenants and landlords. AC, plumbing, electrical, painting, tiling and renovation, handled by one team.",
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
        heading: "AC Repair in Meydan",
        icon: Snowflake,
        summary: "Split, ducted and central AC systems repaired and serviced.",
        points: ["Units not cooling, leaks and noise", "Thermostat faults fixed", "Coil, filter and duct checks"],
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "Plumber in Meydan",
        icon: Wrench,
        summary: "Plumbing work done carefully to protect your finishes.",
        points: ["Leaks and blocked drains", "Water heaters and pumps", "Mixers, toilets and bathroom fittings"],
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Meydan",
        icon: Zap,
        summary: "Electrical faults found safely and tested before we leave.",
        points: ["Tripping breakers", "Sockets, switches and lighting", "DB checks"],
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Painting Services in Meydan",
        icon: Paintbrush,
        summary: "Interior and exterior painting, from one room to the whole villa.",
        points: ["Move-in and move-out repaints", "Surfaces prepared properly", "Floors and furniture protected"],
        href: "/services/painting",
        linkText: "Painting services",
        image: "/images/painting/villa-exterior-painting-dubai.jpg",
      },
      {
        heading: "Waterproofing in Meydan",
        icon: ShieldCheck,
        summary: "Leaks and damp stopped before they reach ceilings and walls.",
        points: ["Roofs and terraces", "Balconies", "Bathrooms and wet areas"],
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/balcony-terrace-waterproofing-membrane-dubai.jpg",
      },
      {
        heading: "Tiling Works in Meydan",
        icon: Layers,
        summary: "Floor and wall tiling for bathrooms, kitchens and living areas.",
        points: ["Regrouting", "Cracked tile replacement", "Large-format tiling"],
        href: "/services/tiling",
        linkText: "Tiling works",
        image: servicePhotos["tiling"],
      },
      {
        heading: "Carpentry in Meydan",
        icon: Hammer,
        summary: "Doors, wardrobes, cabinets and custom joinery.",
        points: ["Repairs and adjustments", "Kitchen cabinets and wardrobes", "Skirting and custom joinery"],
        href: "/services/carpentry",
        linkText: "Carpentry works",
        image: servicePhotos["carpentry"],
      },
      {
        heading: "Villa Renovation in Meydan",
        icon: Home,
        summary: "From bathroom upgrades to complete fit-outs, managed by one team.",
        points: ["Bathroom and kitchen upgrades", "Complete fit-outs", "One team from quote to handover"],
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
        heading: "AC Repair in Downtown Dubai",
        icon: Snowflake,
        summary: "Fan coil units, split units and thermostats repaired in the apartment.",
        points: ["Weak cooling, leaks and smells", "District-cooled fan coil units", "Coil and filter cleaning"],
        href: "/services/ac-maintenance-repair",
        linkText: "AC maintenance & repair",
        image: servicePhotos["ac-maintenance-repair"],
      },
      {
        heading: "Plumber in Downtown Dubai",
        icon: Wrench,
        summary: "Leaks fixed at the cause before they reach the flat below.",
        points: ["Leaks and blocked drains", "Water heaters and mixers", "Bathroom fittings"],
        href: "/services/plumbing",
        linkText: "Plumbing works",
        image: servicePhotos["plumbing"],
      },
      {
        heading: "Electrician in Downtown Dubai",
        icon: Zap,
        summary: "Electrical faults found and fixed, tested before we leave.",
        points: ["Tripping breakers", "Sockets and switches", "Lighting and fault finding"],
        href: "/services/electrical",
        linkText: "Electrical works",
        image: servicePhotos["electrical"],
      },
      {
        heading: "Apartment Painting in Downtown Dubai",
        icon: Paintbrush,
        summary: "Move-in, move-out and refresh painting with a clean handover.",
        points: ["Floors and furniture protected", "Move-in and move-out repaints", "Clean handover"],
        href: "/services/apartment-painting",
        linkText: "Apartment painting",
        image: "/images/painting/apartment-painting-living-room-dubai.jpg",
      },
      {
        heading: "Apartment Renovation in Downtown Dubai",
        icon: Home,
        summary: "From kitchen updates to complete apartment refits.",
        points: ["Kitchen updates", "Bathroom renovation", "New tiling and fixtures"],
        href: "/services/renovation-fit-out",
        linkText: "Renovation & fit-out",
        image: servicePhotos["renovation-fit-out"],
      },
      {
        heading: "Tiling Works in Downtown Dubai",
        icon: Layers,
        summary: "Floor and wall tiling for bathrooms and kitchens.",
        points: ["Regrouting", "Damaged tile replacement", "Bathroom and kitchen tiling"],
        href: "/services/tiling",
        linkText: "Tiling works",
        image: "/images/services/dubai/tile-grout-float-marble-joints-dubai.jpg",
      },
      {
        heading: "Waterproofing in Downtown Dubai",
        icon: ShieldCheck,
        summary: "Wet areas sealed so a small leak doesn't damage the flat below.",
        points: ["Bathrooms", "Balconies", "Wet areas"],
        href: "/services/waterproofing",
        linkText: "Waterproofing",
        image: "/images/services/dubai/bathroom-wet-area-new-shower-build-dubai.jpg",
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
