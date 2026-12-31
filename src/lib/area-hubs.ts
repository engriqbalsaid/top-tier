import type { LucideIcon } from "lucide-react";
import {
  Bath,
  Building2,
  Fan,
  Clock,
  DoorOpen,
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
  Waves,
  Wrench,
  Zap,
} from "lucide-react";
import type { FAQItem } from "@/types";
import { paintingPhotos, servicePhotos } from "./images";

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
  serviceType?: string; // schema serviceType; defaults to property maintenance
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
  contractLink?: { href: string; label: string }; // defaults to the maintenance contracts page
  stepsImage?: string; // photo beside "How it works"; defaults to the apartment maintenance photo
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
    metaTitle: "Villa Maintenance in Meydan | AC & Plumbing",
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
        heading: "AC Duct Cleaning in Meydan",
        icon: Fan,
        summary: "Dust cleared from the ducts, grilles and diffusers of ducted and central AC.",
        points: ["Ducts and grilles cleaned", "Filters and drains checked", "Airflow tested room by room"],
        places: ["District One", "Meydan Heights", "Millennium Estates"],
        href: "/services/ac-duct-cleaning",
        linkText: "AC duct cleaning",
        image: servicePhotos["ac-duct-cleaning"],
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
        heading: "Apartment Maintenance in Meydan",
        icon: Building2,
        summary: "Apartment AC, plumbing, electrical and handyman work, grouped into one visit.",
        points: ["Several jobs in one visit", "Move-in and handover snagging", "Work planned around building rules"],
        places: ["Polo Residence", "Azizi Riviera", "Meydan One"],
        href: "/services/apartment-maintenance",
        linkText: "Apartment maintenance",
        image: servicePhotos["apartment-maintenance"],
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
        question: "What should I look for when choosing a handyman in Meydan?",
        answer:
          "Check that the company is licensed, gives a written price before starting, and can cover the jobs Meydan homes usually need, such as snagging fixes in newer villas, mounting, sealing and small plumbing or electrical repairs, without sending you to separate contractors. Our guide on [[how to choose a handyman in Dubai|/blog/how-to-choose-handyman-dubai]] lists the questions to ask.",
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
        question: "Do you offer AC maintenance in Meydan?",
        answer:
          "Yes. We service split, ducted and central AC in Meydan villas and apartments: coils, filters, drains and gas checks. Regular AC maintenance can be part of an annual maintenance contract for your villa.",
      },
      {
        question: "Do you do AC duct cleaning in District One and Meydan Heights?",
        answer:
          "Yes. We clean ducts, grilles and diffusers in ducted and central AC systems across Meydan, and check the filters and drains at the same visit.",
      },
      {
        question: "Can you repaint my villa or apartment in Meydan before handover?",
        answer:
          "Yes. We do villa painting and apartment painting in Meydan, including move-out repaints before a handover inspection, with floors and furniture protected.",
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
    metaTitle: "Apartment Maintenance in Downtown Dubai",
    metaDescription:
      "Apartment maintenance in Downtown Dubai: AC repair, plumbers, electricians, handyman, painting and fit-out in Boulevard Point, Burj Vista and more.",
    h1: "Apartment Maintenance in Downtown Dubai",
    intro:
      "Apartment maintenance in Downtown Dubai for owners, tenants, landlords and property managers. One team for AC, plumbing, electrical, painting and renovation, working to your building's rules.",
    propertyHeading: "Maintenance Built for Downtown Apartments",
    propertyIntro: "Downtown Dubai is mostly high-rise apartments, where maintenance comes with its own rules.",
    highlights: [
      { icon: FileCheck, title: "Permits Handled", text: "We coordinate access and work permits with building management." },
      { icon: Clock, title: "Set Working Hours", text: "We plan the work within your tower's permitted hours." },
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
        points: ["Tripping breakers", "Sockets and switches", "Lighting and fault-finding"],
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
        question: "Do you repair AC in Downtown Dubai apartments?",
        answer:
          "Yes. We repair and service AC in Downtown Dubai apartments and offices: weak cooling, leaks, smells, thermostats and fan coil units, with coils and filters cleaned at the same visit.",
      },
      {
        question: "Can I get urgent AC repair in Downtown Dubai?",
        answer:
          "Yes, from 8:00 AM to 8:00 PM, seven days a week. Call or WhatsApp us with your building name and a photo or video of the unit, and we confirm when a technician can reach you. Many Downtown towers need a work permit or contractor access from building management, so have your unit number and the building's contact ready. Our [[emergency maintenance|/services/emergency-maintenance]] page explains how urgent jobs are handled.",
      },
      {
        question: "Do you offer AC duct cleaning near me in Downtown Dubai?",
        answer:
          "Yes. We clean AC ducts, grilles and diffusers in Downtown Dubai apartments and offices, and check the filters and drains. Tell us your building and we arrange access with its management.",
      },
      {
        question: "Do you do move-out painting in Downtown Dubai?",
        answer:
          "Yes. We repaint Downtown apartments before handover, with floors and furniture protected and the work planned within your tower's permitted hours.",
      },
      {
        question: "Who is responsible for water tank cleaning in my Downtown tower?",
        answer:
          "In most towers the water tanks serve every apartment and are looked after by the building management, so report any smell, cloudy water or low flow to them. We can help with the plumbing inside your apartment.",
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
  {
    // Single-trade hub: painting is the one service, so the cards are the kinds of
    // painting work on the island. Replaces /services/painting-palm-jumeirah-dubai
    // (movedAreaPages in service-area-rules.ts).
    slug: "painting-services-palm-jumeirah",
    name: "Palm Jumeirah, Dubai",
    serviceType: "Painting services",
    metaTitle: "Villa Painting Services in Palm Jumeirah",
    metaDescription:
      "Painting in Palm Jumeirah for frond villas and Shoreline, Golden Mile and tower apartments: interiors, exteriors, railings and holiday home repaints.",
    h1: "Villa Painting Services in Palm Jumeirah",
    intro:
      "Interior and exterior painting on Palm Jumeirah for frond villas, trunk apartments and holiday homes. Surfaces prepared for sea air, furniture protected, and the work finished on the date we agree.",
    propertyHeading: "Why Painting on the Palm Is Different",
    propertyIntro: "Every home on the island sits close to the sea, so paint ages faster here than it does inland.",
    highlights: [
      { icon: Waves, title: "Salt in the Air", text: "Salt settles on walls and metal and dulls the finish." },
      { icon: Sun, title: "Sea-Facing Sun", text: "Terraces and sea-view walls take strong sun and glare." },
      { icon: Droplets, title: "Closed-Up Rooms", text: "Humidity builds up in homes left empty for weeks." },
      { icon: Building2, title: "Building Rules", text: "We plan the job around your tower's access and work hours." },
    ],
    servicesHeading: "Our Painting Services in Palm Jumeirah",
    services: [
      {
        heading: "Villa Painting on the Fronds",
        icon: Home,
        summary: "Interior repaints for frond villas, one room or the whole house.",
        points: ["Double-height halls and stairwells", "Furniture moved and covered", "Colours matched to your existing walls"],
        places: ["Signature Villas", "Garden Homes", "Frond villas"],
        href: "/services/villa-painting",
        linkText: "Villa painting",
        image: paintingPhotos.luxuryLivingRoom,
      },
      {
        heading: "Villa Exterior Painting",
        icon: Sun,
        summary: "Exterior and boundary walls repainted with coatings made for the coast.",
        points: ["Chalky, faded paint washed and primed", "Hairline cracks filled first", "Existing colour matched where required"],
        places: ["Canal Cove villas", "Signature Villas", "Garden Homes"],
        href: "/services/exterior-painting",
        linkText: "Exterior painting",
        image: paintingPhotos.villaExterior,
      },
      {
        heading: "Railings, Gates & Pergolas",
        icon: ShieldCheck,
        summary: "Rusting metalwork cleaned back, primed and repainted.",
        points: ["Loose rust removed before painting", "Rust-inhibiting primer", "Brush or spray finish"],
        places: ["Shoreline Apartments", "Frond villas", "Golden Mile"],
        href: "/services/spray-painting",
        linkText: "Spray painting",
        image: paintingPhotos.balconyRailing,
      },
      {
        heading: "Apartment Painting on the Palm",
        icon: Building2,
        summary: "Repaints for trunk and tower apartments, with lifts and corridors protected.",
        points: ["Single rooms or full apartments", "Walls, ceilings and woodwork", "Work kept to building hours"],
        places: ["Shoreline Apartments", "Golden Mile", "Marina Residences"],
        href: "/services/apartment-painting",
        linkText: "Apartment painting",
        image: paintingPhotos.apartmentWall,
      },
      {
        heading: "Holiday Home Repaints",
        icon: Clock,
        summary: "Touch-ups and repaints planned around your guest bookings.",
        points: ["Scuffs and marks removed", "Finished before the next check-in", "Rooms cleaned after painting"],
        places: ["Tiara Residences", "Oceana Residences", "Palm Views"],
        href: "/services/move-out-painting",
        linkText: "Between-tenancy repaints",
        image: paintingPhotos.coveredSofa,
      },
      {
        heading: "Move-Out Painting",
        icon: Paintbrush,
        summary: "A repaint before you hand back a rented Palm villa or apartment.",
        points: ["Holes filled and walls sanded", "Original colour restored", "Ready for the handover inspection"],
        places: ["Golden Mile", "Marina Residences", "Shoreline Apartments"],
        href: "/services/move-out-painting",
        linkText: "Move-out painting",
        image: paintingPhotos.moveOut,
      },
      {
        heading: "Feature Walls",
        icon: Layers,
        summary: "Accent walls for living rooms, bedrooms and entrances.",
        points: ["Colour samples before we start", "Clean, straight edges", "Matt, satin or washable finishes"],
        places: ["Azure Residences", "Seven Palm", "One Palm"],
        href: "/services/wall-painting",
        linkText: "Wall painting",
        image: paintingPhotos.darkFeature,
      },
      {
        heading: "Doors & Woodwork",
        icon: DoorOpen,
        summary: "Front doors, internal doors and frames repainted.",
        points: ["Sanded and primed", "Hinges and handles masked", "Brushed or sprayed finish"],
        places: ["Garden Homes", "Canal Cove villas", "Palm Views"],
        href: "/services/door-painting",
        linkText: "Door painting",
        image: paintingPhotos.interiorDoor,
      },
      {
        heading: "Damp & Ceiling Stains",
        icon: Droplets,
        summary: "Stained ceilings and damp patches treated before repainting.",
        points: ["Cause checked first", "Stain-blocking primer", "Mould-resistant paint in wet areas"],
        places: ["Tiara Residences", "Oceana Residences", "Fairmont Residences"],
        href: "/services/apartment-painting/ceiling-stain-repainting",
        linkText: "Ceiling stain repainting",
        image: paintingPhotos.ceilingRoller,
      },
    ],
    contractHeading: "Repainting for Landlords & Holiday Homes",
    contractBody: "Keep a Palm property ready for the next tenant or guest.",
    contractPoints: [
      "Painting and small repairs in one visit",
      "Scheduled around tenancies and guest bookings",
      "Written quote before any work starts",
      "Suits owners, landlords and holiday home operators",
    ],
    contractLink: { href: "/services/holiday-home-maintenance", label: "See holiday home maintenance" },
    stepsImage: paintingPhotos.maskingTeam,
    coverHeading: "Where We Paint on Palm Jumeirah",
    coverIntro: "We paint villas and apartments across the island, including:",
    communities: [
      "The Fronds",
      "Signature Villas",
      "Garden Homes",
      "Canal Cove villas",
      "Palm Trunk",
      "Shoreline Apartments",
      "Golden Mile",
      "Marina Residences",
      "Palm Views",
      "The Crescent",
      "Palm West Beach",
    ],
    buildings: {
      heading: "Palm Jumeirah Towers and Residences",
      intro: "We also take on painting work in the island's towers and residences, including:",
      names: [
        "Tiara Residences",
        "Oceana Residences",
        "Azure Residences",
        "Seven Palm",
        "Palm Tower",
        "One Palm",
        "Serenia Residences",
        "Muraba Residences",
        "Balqis Residence",
        "Royal Amwaj",
        "Fairmont Residences",
        "The 8",
      ],
    },
    faqs: [
      {
        question: "How much do painting services cost in Palm Jumeirah?",
        answer:
          "The price depends on the size of the property, how many rooms or walls we paint, the condition of the surfaces and the paint system. We inspect first and send a written quote before any work starts.",
      },
      {
        question: "What paint works best for a sea-facing villa on the Palm?",
        answer:
          "Exterior walls need an exterior-grade paint over the right primer, and steel railings and gates need a rust-inhibiting primer under the topcoat. We recommend the system once we have seen the surface.",
      },
      {
        question: "Do I need approval to repaint my villa exterior on Palm Jumeirah?",
        answer:
          "A change of exterior colour normally needs approval from your community or the master developer. Repainting in the current colour is usually simpler, and we can match it, but check with your community before you book the work.",
      },
      {
        question: "Can you paint my Palm apartment while I am abroad?",
        answer:
          "Yes. You arrange access through your building or agent, we agree the scope and the quote with you on WhatsApp, and we tell you when the work is finished.",
      },
      {
        question: "Do you repaint holiday homes between guest bookings?",
        answer:
          "Yes. Tell us the dates between bookings and we plan the painting to finish before the next check-in, with furniture covered and the rooms cleaned afterwards.",
      },
      {
        question: "How long does it take to repaint a Palm Jumeirah apartment?",
        answer:
          "It depends on the size of the apartment and the state of the walls. After the inspection we give you the number of days in the quote, and we work within your building's permitted hours.",
      },
    ],
    ctaHeading: "Need Painters in Palm Jumeirah?",
    ctaBody: "Send us your frond or building and a few photos, and we'll arrange an inspection and a written quote.",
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
