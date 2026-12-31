import {
  Wind,
  Zap,
  Wrench,
  PaintRoller,
  Hammer,
  Flame,
  Droplets,
  Grid3x3,
  PanelsTopLeft,
  Building2,
  Home,
  Building,
  Briefcase,
  Wallet,
  ShieldCheck,
  PhoneCall,
  ShieldAlert,
  Sparkles,
  Paintbrush,
  Sofa,
  Clock3,
  Ruler,
  CheckCircle2,
  Timer,
  Waves,
  Smile,
  Recycle,
  Users,
  FileText,
  Globe,
  Headphones,
  TrendingUp,
  Thermometer,
  AlertTriangle,
  Layers,
  Armchair,
  DoorOpen,
} from "lucide-react";
import type { Service } from "@/types";
import { images, workPhotos } from "./images";
import { priceGuides } from "./price-guides";
import { serviceProcess } from "./service-process";
import { serviceExtras } from "./service-extras";

export const services: Service[] = [
  {
    slug: "ac-maintenance-repair",
    category: "trade",
    title: "AC Maintenance & Repair",
    // "ac repair" is searched far more than "ac maintenance" in Dubai, so titles lead with it.
    seoTitle: "AC Repair & Maintenance",
    shortTitle: "AC Maintenance & Repair",
    tagline: "Keep every room cool, all year round",
    ctaHeading: "Ready to Cool Down Your Home?",
    description:
      "AC servicing, troubleshooting, repairs, gas charging, installation and replacement for split, central and ducted systems.",
    overview:
      "Dubai's heat puts constant strain on air conditioning systems, and a poorly maintained unit not only cools less effectively but also drives up electricity bills and shortens the equipment's lifespan. Our technicians service, repair and install split, ducted and central AC systems across villas, apartments and commercial properties, using proper gas-charging procedures and manufacturer-recommended practices. Whether it's a single unit that needs troubleshooting or a full system replacement, we handle the job from inspection to completion.",
    icon: Wind,
    image: images.services["ac-maintenance-repair"],
    heroImage: images.services["ac-maintenance-repair"],
    problems: [
      "AC blowing warm air or cooling weakly",
      "Unusual noises, vibration or bad odour from the unit",
      "Water leaking from the indoor unit",
      "Rising electricity bills from an inefficient system",
      "Old or faulty units in need of replacement",
    ],
    included: [
      "Full AC servicing and deep cleaning of coils and filters",
      "AC cleaning for indoor and outdoor units, including drain trays and blower",
      "Gas pressure checks and refrigerant gas charging",
      "Fault diagnosis and troubleshooting",
      "Compressor, capacitor and PCB repairs",
      "Split and central AC installation and replacement",
      "Drainage and condensate pipe clearing",
    ],
    benefits: [
      { title: "Lower Bills", description: "A well-serviced AC unit uses less power to cool the same space.", icon: Wallet },
      { title: "Better Air Quality", description: "Clean filters and coils reduce dust, odours and allergens.", icon: Wind },
      { title: "Fewer Breakdowns", description: "Preventive servicing catches small issues before they become costly repairs.", icon: ShieldCheck },
    ],
    approach: [
      "We inspect the unit before quoting, so pricing reflects the actual fault.",
      "We use only the correct refrigerant types and manufacturer-recommended parts.",
      "We test cooling performance before we consider the job complete.",
      "We check filters, coils and drainage as standard, not just the reported issue.",
    ],
    subServices: [
      { title: "AC Gas Refilling", description: "Refrigerant gas top-up and pressure checks to restore full cooling power.", image: images.subServices["ac-maintenance-repair"][0] },
      { title: "AC Duct Cleaning", description: "Deep cleaning of ductwork to improve airflow and indoor air quality.", image: images.subServices["ac-maintenance-repair"][1] },
      { title: "Split AC Installation", description: "Professional supply and installation of new split AC units.", image: images.subServices["ac-maintenance-repair"][2] },
      { title: "Central AC System Repair", description: "Diagnosis and repair of ducted and central cooling systems.", image: images.subServices["ac-maintenance-repair"][3] },
    ],
    process: serviceProcess["ac-maintenance-repair"],
    faqs: [
      {
        question: "Do you service both split and central AC units?",
        answer:
          "Yes, our technicians work on split, ducted and central AC systems across villas, apartments and commercial units.",
      },
      {
        question: "Can you supply and fit a new AC unit?",
        answer:
          "Yes, we handle AC installation and replacement, including removing the old unit and disposing of it responsibly.",
      },
      {
        question: "How often should AC units be serviced in Dubai?",
        answer:
          "Given the Dubai climate, we generally recommend servicing every 3–4 months for continuous-use units, and at least twice a year for occasional use.",
      },
      {
        question: "How long does an AC service usually take?",
        answer:
          "A standard service visit for one split unit usually takes under an hour; central or multi-unit jobs take longer depending on scope.",
      },
      {
        question: "Can you service AC units in an occupied office during work hours?",
        answer:
          "Yes, we can schedule AC servicing at a time that minimises disruption, including outside peak hours where needed.",
      },
      {
        question: "Do you offer AC cleaning in Dubai?",
        answer:
          "Yes. AC cleaning is part of our service for split, ducted and central systems. We clean the filters, coils, drain tray and blower and clear the condensate drain, which restores airflow and reduces dust and odours.",
      },
      {
        question: "How often does an AC need cleaning in Dubai?",
        answer:
          "For units that run most of the year, a thorough AC clean every three to four months is a sensible schedule, because dust and sand clog filters and coils faster here than in most climates.",
      },
      {
        question: "Which types of AC system do you repair?",
        answer:
          "Wall-mounted split units, ducted and central systems in villas, the fan coil units that run on district cooling in many apartment towers, and older window units. Each fails in different ways, so tell us which you have, or send a photo, and the technician brings the right parts.",
      },
      {
        question: "Can you repair my AC brand?",
        answer:
          "Send a photo of the unit's label with the brand, model and refrigerant type, and we confirm before the visit. If the unit is still under the manufacturer's warranty, contact the brand or its authorised service centre first, because outside repairs can affect the warranty.",
      },
      {
        question: "My AC stopped in the summer heat. What should I do?",
        answer:
          "Switch the unit off at the remote and the breaker, check the filter and the breaker, and call or WhatsApp us with a photo. Our [[emergency maintenance|/services/emergency-maintenance]] page explains how we handle urgent breakdowns. We are open from 8:00 AM to 8:00 PM, seven days a week.",
      },
      {
        question: "How much does AC repair cost in Dubai, and do I get a quote first?",
        answer:
          "AC repairs are charged at AED 195 an hour for the technician; cleaning and servicing are priced separately in the table on this page. The technician finds the fault first and gives you a written quote, showing the labour and any parts, before any repair starts. Nothing is replaced without your approval.",
      },
      {
        question: "What should I check before hiring an AC technician in Dubai?",
        answer:
          "Check that the company holds a trade licence for AC work, that the technician explains the fault before quoting, and that you get the price in writing before work starts, with parts listed separately. Ask whether the old part will be shown to you, and keep a record of what was done so a repeat fault is easy to trace.",
      },
      {
        question: "Can you find out why my AC is leaking water?",
        answer:
          "Yes. Most leaks come from a blocked condensate drain, a dirty filter that lets the coil freeze, a cracked drain tray or an indoor unit that is not level. We trace the cause before repairing it, clear or fix the drain, and check the ceiling or wall around the unit. Our guide to [[water leaking from a split AC|/blog/split-ac-leaking-water-indoor-unit]] explains the common causes.",
      },
      {
        question: "My AC is running but not cooling. Can you diagnose it?",
        answer:
          "Yes. The usual causes are a clogged filter or coil, a refrigerant leak, a failed fan or capacitor in the outdoor unit, or a thermostat fault. We check airflow, the outdoor unit, the electrical parts and the refrigerant, tell you what we found and quote the repair. See [[split AC not cooling but the fan is running|/blog/split-ac-not-cooling-fan-running]] for checks you can do first.",
      },
      {
        question: "Can you repair office AC outside business hours?",
        answer:
          "We work from 8:00 AM to 8:00 PM every day, including weekends, so office AC repairs can be booked early in the morning, in the evening or at the weekend, when the office is quiet. For regular servicing across several units, a [[commercial maintenance|/services/commercial-maintenance]] plan schedules the visits around your hours.",
      },
      {
        question: "Do AC repairs come with a warranty?",
        answer:
          "New parts usually carry the manufacturer's warranty, which depends on the brand and the part. Before you approve a repair, ask for the warranty on the parts and on the labour to be written on the quote, so you know exactly what is covered and for how long.",
      },
    ],
    relatedSlugs: ["ac-duct-cleaning", "electrical", "villa-maintenance", "ac-cleaning", "water-heater"],
    metaDescription:
      "Professional AC maintenance, AC cleaning, repair, gas charging and installation in Dubai. Fast response for villas, apartments and offices.",
    seoSection: {
      title: "AC Maintenance in Dubai's Climate",
      paragraphs: [
        "Dubai's long, hot summers put constant strain on air conditioning, and units that miss their service tend to lose cooling power, push up electricity bills and break down at the worst time. Dust and sand in the air also clog filters and coils faster than in most climates. That is why we recommend a proper AC service every three to four months for villas and apartments that run their units almost all year.",
        "AC problems rarely come alone. A tripping breaker or a unit that won't start often links back to the property's electrical supply, which is why the same team also offers [[Electrical Works|/services/electrical]]. If you manage a villa or building with several units, a [[maintenance contract|/maintenance-contracts]] gives you scheduled visits and priority response instead of waiting until something fails.",
        "Regular AC cleaning is the simplest way to keep a system efficient. A proper clean of the filters, coils, drain tray and blower restores airflow, reduces the dust and odours that build up in Dubai's climate, and helps catch small faults before they turn into repairs. We offer AC cleaning on its own or as part of a full service for split, ducted and central units.",
        "Ducted and central systems also collect dust inside the ductwork itself, which a unit service doesn't reach. Our [[AC duct cleaning|/services/ac-duct-cleaning]] service cleans the ducts, grilles and diffusers so cleaner air reaches every room.",
        "For AC-only jobs, you can also book our dedicated air conditioning brand, [[AC Experts Dubai|https://acexpertsdubai.com]], run by the same Top Tier team. It focuses only on AC repair, AC cleaning, gas refills and installation across Dubai.",
        "Before the hot months, use our [[pre-summer AC service checklist|/blog/pre-summer-ac-service-checklist-dubai]] to check the basics yourself and know what a proper service includes.",
        "If the problem is a blank display or a room that never reaches the set temperature, see our [[thermostat installation and replacement|/services/thermostat-installation]] page.",
        "Looking after the AC in a whole house? Our [[villa maintenance|/services/villa-maintenance]] service covers every AC unit in a villa alongside plumbing, electrical and painting, as one-off visits or an annual contract.",
        "Tenants and owners of flats can book AC servicing together with plumbing and electrical checks through our [[apartment maintenance|/services/apartment-maintenance]] service.",
        "Offices, shops and showrooms can have AC servicing planned outside trading hours through our [[commercial maintenance|/services/commercial-maintenance]] service.",
        "Two faults we are asked about most have their own guides: what to do when the [[outdoor AC unit stops working or trips the breaker|/blog/ac-outdoor-unit-repair-dubai]], and why there is no [[AC gas filling station near you|/blog/ac-gas-filling-station-near-me-dubai]], so a refill means a technician who finds the leak first.",
      ],
    },
  },
  {
    slug: "ac-duct-cleaning",
    category: "trade",
    title: "AC Duct Cleaning",
    seoTitle: "AC Duct Cleaning",
    pageSeoTitle: "AC Duct & Vent Cleaning Services",
    shortTitle: "AC Duct Cleaning",
    tagline: "Cleaner air from every vent",
    ctaHeading: "Ready for Cleaner Air?",
    description:
      "AC duct and vent cleaning for ducted and central air conditioning in villas, apartments and offices.",
    overview:
      "In a ducted or central AC system, every room's air passes through the same ductwork, and Dubai's dust and sand build up inside it over time. That dust is blown back into the rooms each time the AC runs, and a clogged system has to work harder to cool. We clean the ducts, the supply and return grilles and the diffusers, and check the AC unit's filters and drain while we're there, so cleaner air reaches every room.",
    icon: Wind,
    image: images.services["ac-duct-cleaning"],
    heroImage: images.services["ac-duct-cleaning"],
    problems: [
      "Dust blowing out of the AC vents",
      "Musty or stale smell when the AC switches on",
      "Dark dust marks around ceiling diffusers and grilles",
      "Weak airflow in some rooms",
      "Moving into a property where the ducts haven't been cleaned",
    ],
    included: [
      "Cleaning the supply and return ducts",
      "Removing and cleaning grilles and diffusers",
      "Checking and cleaning the AC filters",
      "Checking the drain tray and condensate drain",
      "Protecting floors and furniture while we work",
    ],
    benefits: [
      { title: "Cleaner Air", description: "Less dust blown into rooms every time the AC runs.", icon: Wind },
      { title: "Better Airflow", description: "Clean ducts and grilles let the system deliver its full airflow.", icon: TrendingUp },
      { title: "Less Strain on the AC", description: "A cleaner system doesn't have to work as hard to cool the property.", icon: ShieldCheck },
    ],
    approach: [
      "We check how the system is laid out first, so every duct run and vent is included.",
      "We cover floors and furniture before any grilles come down.",
      "We take down and clean grilles and diffusers, not just wipe them in place.",
      "We check the AC unit's filters and drain at the same time, since they affect air quality too.",
    ],
    subServices: [
      { title: "Duct Cleaning", description: "Removing dust and debris from supply and return ductwork.", image: images.subServices["ac-duct-cleaning"][0] },
      { title: "Diffuser & Grille Cleaning", description: "Cleaning ceiling diffusers, supply and return grilles.", image: images.subServices["ac-duct-cleaning"][1] },
      { title: "Ducted & Central AC Systems", description: "Duct cleaning for ducted splits and central AC in villas and offices.", image: images.subServices["ac-duct-cleaning"][2] },
      { title: "AC Filter & Drain Check", description: "Checking and cleaning the AC filters and condensate drain on the same visit.", image: images.subServices["ac-duct-cleaning"][3] },
      { title: "Villa Duct Cleaning", description: "Duct, diffuser and grille cleaning for every AC system in a villa.", image: images.subServices["ac-duct-cleaning"][4] },
    ],
    process: serviceProcess["ac-duct-cleaning"],
    faqs: [
      {
        question: "Do you clean AC vents and grilles as well as the ducts?",
        answer:
          "Yes. As well as cleaning the supply and return ducts, we remove and clean the grilles and diffusers, check and clean the AC filters, check the drain tray and condensate drain, and protect floors and furniture while we work.",
      },
      {
        question: "Where do you offer air duct and vent cleaning in Dubai?",
        answer:
          "We clean air ducts and vents in villas, apartments and offices across Dubai, including areas such as Downtown Dubai, [[Dubai Marina|/areas/apartment-maintenance-services-dubai-marina]], Al Barari and Arabian Ranches. Tell us your location and we can usually schedule a visit within the same week.",
      },
      {
        question: "Can you clean central air conditioning ducts?",
        answer:
          "Yes. For ducted and central AC systems we clean the ducts, grilles and diffusers, check the filters and clear the drain tray and condensate drain, protecting floors and furniture while we work.",
      },
      {
        question: "How often should AC ducts be cleaned in Dubai?",
        answer:
          "Dust and sand build up faster in Dubai than in most places, so ducts usually need cleaning more often than general guidance from other countries suggests. Cleaning them when you move in, and again whenever you notice dust from the vents or a musty smell, is a sensible approach. We can advise on timing after seeing your system.",
      },
      {
        question: "What are the signs my AC ducts need cleaning?",
        answer:
          "Dust blowing out of the vents, dark marks around ceiling diffusers, a musty smell when the AC starts, or weak airflow in some rooms are the most common signs.",
      },
      {
        question: "Do you clean ducts in apartments as well as villas?",
        answer:
          "Yes. Many Dubai apartments have ducted or concealed AC systems, and we clean those as well as villa and office systems.",
      },
      {
        question: "Is duct cleaning the same as AC cleaning?",
        answer:
          "No. AC cleaning covers the unit itself: filters, coils, drain tray and blower. Duct cleaning covers the ductwork, grilles and diffusers that carry the air to each room. Ducted systems usually need both.",
      },
      {
        question: "Do I need to leave the property during duct cleaning?",
        answer:
          "Usually not. We work room by room and cover floors and furniture. The AC needs to be off while we work, so we agree the timing with you in advance.",
      },
      {
        question: "Does AC duct cleaning actually work?",
        answer:
          "It works when the ducts are actually dirty: heavy dust, debris, vermin or visible mould inside them. The U.S. EPA does not recommend routine duct cleaning for every home, so we inspect first and recommend a clean only when we can see a reason. Our guide on [[how often AC ducts should be cleaned|/blog/how-often-clean-ac-ducts-dubai]] explains the signs.",
      },
      {
        question: "Can dirty AC ducts cause mould?",
        answer:
          "Dust in ducts can hold moisture, and mould needs moisture to grow. If you can see mould on the vents or inside the ducts, the moisture source, such as a blocked drain or a leak, needs fixing as well as the clean, or the mould comes back.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "villa-maintenance", "apartment-maintenance", "ac-cleaning"],
    metaTitle: "AC Vent & Duct Cleaning in Dubai: Free Quote",
    metaDescription:
      "AC vent and duct cleaning in Dubai for villas, apartments and offices: ducts, vents, grilles and diffusers cleaned for better airflow. Free quote.",
    seoSection: {
      title: "AC Duct Cleaning in Dubai's Dusty Climate",
      paragraphs: [
        "Dubai's dust and sand get into AC systems through return grilles, gaps in the ductwork and every open door or window. Filters catch some of it, but fine dust settles inside the ducts and builds up over months. When the AC runs, it blows some of that dust back into the rooms, which is why ducted systems in Dubai often need cleaning more often than people expect.",
        "Duct cleaning works best alongside a regular AC service. Our [[AC Maintenance & Repair|/services/ac-maintenance-repair]] team cleans the unit's filters, coils and drain, and duct cleaning deals with the air path to each room. Together they give the biggest improvement in air quality and airflow.",
        "We clean AC ducts and vents for apartments, villas and offices across Dubai. For properties that want it done on a schedule, duct cleaning can be added to a [[villa maintenance|/services/villa-maintenance]] or [[apartment maintenance|/services/apartment-maintenance]] plan.",
        "Not sure whether your ducts need cleaning? Our guide on [[how often AC ducts should be cleaned in Dubai|/blog/how-often-clean-ac-ducts-dubai]] explains what the U.S. EPA advises and the signs to look for.",
        "Searching for [[air conditioner duct cleaning near you|/blog/air-conditioner-duct-cleaning-near-me-dubai]]? That guide explains how to judge a company by its method, what a proper duct clean includes and what to ask before you book, and our guide to [[AC vents vs AC ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]] shows what you can clean yourself.",
      ],
    },
  },
  {
    slug: "electrical",
    category: "trade",
    title: "Electrical Works",
    seoTitle: "Electrician & Electrical Services",
    areaSeoTitle: "Electrician",
    shortTitle: "Electrical Works",
    tagline: "Safe, reliable electrical work you can trust",
    ctaHeading: "Ready to Power Up Your Property?",
    description:
      "Electrical repairs, lighting, switches, sockets, DB works and general electrical maintenance for homes and businesses.",
    overview:
      "Electrical faults are among the most common and most serious problems in Dubai homes and offices, from a single dead socket to a distribution board that keeps tripping. Our technicians diagnose the root cause instead of just treating the symptom, and carry out repairs, upgrades and new installations in line with safe wiring practice. From a quick fix to a full lighting upgrade, we handle electrical work for villas, apartments and commercial units alike.",
    icon: Zap,
    image: images.services.electrical,
    heroImage: images.services.electrical,
    problems: [
      "Sockets or switches that don't work or spark",
      "Frequent tripping of the distribution board",
      "Flickering or non-functioning lights",
      "Old wiring that needs inspection or upgrading",
      "New lighting or socket points required after a fit-out",
    ],
    included: [
      "Socket, switch and light fixture repairs and replacement",
      "Distribution board (DB) inspection and repairs",
      "Lighting installation, including LED upgrades",
      "Fault-finding for tripping circuits or power loss",
      "Wiring for new points, partitions and renovations",
      "General electrical safety checks",
    ],
    benefits: [
      { title: "Safety First", description: "Faulty electrics are a fire risk — our technicians diagnose and fix the root cause.", icon: ShieldCheck },
      { title: "Energy Efficient", description: "LED upgrades and correct wiring reduce unnecessary power consumption.", icon: Zap },
      { title: "One Call Away", description: "From a single socket repair to full DB works, one team handles it all.", icon: PhoneCall },
    ],
    approach: [
      "Every fault is traced to its root cause, not just the visible symptom.",
      "We isolate the power safely before any panel or wiring work begins.",
      "New installations follow correct load calculations, not guesswork.",
      "We test the fix and confirm it holds before we call the job done.",
    ],
    subServices: [
      { title: "Distribution Board (DB) Repair", description: "Inspection and repair of DBs that trip repeatedly or won't reset.", image: images.subServices["electrical"][0] },
      { title: "Socket & Switch Replacement", description: "Replacing worn, sparking or non-functioning sockets and switches.", image: images.subServices["electrical"][1] },
      { title: "Panel Wiring & Circuit Repair", description: "Fault-finding and repair of wiring inside distribution panels.", image: images.subServices["electrical"][2] },
      { title: "Home Rewiring", description: "Partial or full rewiring for older properties and renovations.", image: images.subServices["electrical"][3] },
    ],
    process: serviceProcess["electrical"],
    faqs: [
      {
        question: "What does an electrician in Dubai do?",
        answer:
          "An electrician diagnoses and repairs a property's electrical systems: sockets and switches, lighting, distribution boards and wiring faults. Our electricians trace the cause of tripping breakers, dead sockets and flickering lights, repair or replace the faulty part and test the circuit. We work in homes, apartments and offices across Dubai.",
      },
      {
        question: "Can you fix a distribution board that keeps tripping?",
        answer:
          "Yes, our technicians diagnose the circuit causing the trip and repair or safely rewire it as needed.",
      },
      {
        question: "Do you install new lighting points?",
        answer:
          "Yes, we install new lighting, sockets and switch points for renovations, fit-outs and general upgrades.",
      },
      {
        question: "Is electrical work available for commercial units?",
        answer:
          "Yes, we carry out electrical maintenance and repairs for offices, retail units and other commercial properties.",
      },
      {
        question: "Is it safe to leave a socket unused until you arrive?",
        answer:
          "If a socket is sparking, hot to the touch, or smells burnt, switch off the circuit at the DB and avoid using it until we've inspected it.",
      },
      {
        question: "Can you upgrade an old fuse box to a modern DB?",
        answer:
          "Yes, we can assess an older fuse box and upgrade it to a modern distribution board where needed.",
      },
      {
        question: "Do you handle electrical emergencies?",
        answer:
          "Yes. For a burning smell, sparking, a breaker that will not reset or water near the electrics, switch off at the main breaker if it is safe and call or WhatsApp us. See [[emergency maintenance|/services/emergency-maintenance]]. We are open from 8:00 AM to 8:00 PM, seven days a week.",
      },
      {
        question: "Do new circuits need DEWA approval?",
        answer:
          "DEWA's regulations require approval of the details of any new or additional electrical installation before the work begins. Like-for-like repairs, such as replacing a socket or a breaker, do not change the installation. We tell you which applies before we quote.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "gypsum-false-ceiling", "renovation-fit-out", "villa-maintenance"],
    metaDescription:
      "Licensed electrical repair and maintenance services in Dubai — sockets, lighting, DB works and fault-finding for homes and offices.",
    seoSection: {
      title: "Why Electrical Safety Matters in Dubai Properties",
      paragraphs: [
        "Many older villas and apartments in Dubai still run on distribution boards and wiring that nobody upgraded for today's load: several AC units, kitchen appliances and EV chargers all drawing power from the same panel. Warm sockets, breakers that trip repeatedly and flickering lights are early warning signs. Don't leave them, because electrical faults are one of the more preventable causes of property damage.",
        "AC units are usually the heaviest load on a home's electrical system, so electrical faults and cooling problems often go hand in hand. Our [[AC Maintenance & Repair|/services/ac-maintenance-repair]] team often works alongside our electricians on the same visit. For landlords with several units, a [[maintenance contract|/maintenance-contracts]] keeps distribution boards and wiring checked before small faults grow.",
        "A breaker that keeps tripping is a warning, not a nuisance. Our guide on [[why a breaker keeps tripping|/blog/why-does-my-breaker-keep-tripping]] explains the common causes and when to call an electrician.",
        "Electrical safety checks can be part of a regular [[villa maintenance|/services/villa-maintenance]] schedule, alongside AC, plumbing and painting.",
        "If a water heater keeps tripping the breaker, our [[water heater repair|/services/water-heater]] team checks the heating element and wiring together with the electrical connection.",
        "Socket, breaker and lighting repairs are part of our [[apartment maintenance|/services/apartment-maintenance]] service for tenants, owners and landlords.",
        "Businesses can add electrical safety checks and repairs to a planned [[commercial maintenance|/services/commercial-maintenance]] schedule, with visits outside business hours where needed.",
      ],
    },
  },
  {
    slug: "plumbing",
    category: "trade",
    title: "Plumbing Works",
    seoTitle: "Plumber & Plumbing Services",
    shortTitle: "Plumbing Works",
    tagline: "Leak-free pipes and reliable water flow",
    ctaHeading: "Ready to Fix Your Plumbing for Good?",
    description:
      "Leak repairs, pipe replacement, sanitary fittings, drainage and water-related repairs for every property type.",
    overview:
      "Water-related issues can escalate quickly in Dubai's climate, and a small leak left untreated often leads to damp walls, damaged flooring or a much larger repair bill. Our plumbers handle everything from leak detection and pipe replacement to sanitary ware installation and drain clearing, working cleanly and efficiently in occupied homes and offices. We aim to fix the underlying cause, not just the visible symptom.",
    icon: Wrench,
    image: images.services.plumbing,
    heroImage: images.services.plumbing,
    problems: [
      "Leaking pipes, taps or valves",
      "Blocked drains or slow-draining sinks",
      "Low or inconsistent water pressure",
      "Faulty toilets, mixers or sanitary fittings",
      "Water marks or damp patches from hidden leaks",
    ],
    included: [
      "Leak detection and pipe repairs",
      "Pipe and fitting replacement",
      "Toilet, mixer and sanitary ware installation and repair",
      "Drain unblocking and clearing",
      "Water pressure diagnosis and correction",
      "Bathroom and kitchen plumbing works",
    ],
    benefits: [
      { title: "Stop Damage Early", description: "Hidden leaks can damage walls, floors and ceilings — we find and fix them fast.", icon: ShieldAlert },
      { title: "Reliable Fittings", description: "Correctly installed sanitary ware lasts longer and performs better.", icon: Wrench },
      { title: "Clean, Tidy Work", description: "Our technicians protect your space and clean up after every job.", icon: Sparkles },
    ],
    approach: [
      "We trace leaks to their source before opening up walls or floors.",
      "Fittings are pressure-tested after installation, not just visually checked.",
      "We protect the work areas and clean up once the job is done.",
      "We explain what caused the issue, not just how we fixed it.",
    ],
    subServices: [
      { title: "Leak Detection & Repair", description: "Locating and fixing hidden leaks before they cause structural damage.", image: images.subServices["plumbing"][0] },
      { title: "Drain Unblocking", description: "Clearing blocked kitchen, bathroom and floor drains.", image: images.subServices["plumbing"][1] },
      { title: "Bathroom Fittings Installation", description: "Fitting toilets, mixers, basins and other sanitary ware.", image: images.subServices["plumbing"][2] },
      { title: "Water Pressure Correction", description: "Diagnosing and resolving low or inconsistent water pressure.", image: images.subServices["plumbing"][3] },
    ],
    process: serviceProcess["plumbing"],
    faqs: [
      {
        question: "What does a plumber in Dubai do?",
        answer:
          "A plumber installs, repairs and maintains a property's water supply, drainage and fittings. That includes leak repairs, drain unblocking, pipe and fitting replacement, mixers, toilets and water pressure problems. We work in homes and offices across Dubai, and we inspect first and quote before any work starts.",
      },
      {
        question: "What are plumbing works?",
        answer:
          "Plumbing works is the general term for installing, repairing and replacing the pipes, fittings and fixtures that bring water into a building and take waste out. In practice, it covers new installations in a fit-out as well as fixing leaks, blockages and faulty sanitary fittings.",
      },
      {
        question: "Do you offer sanitary pipe installation and repair services in Dubai?",
        answer:
          "Yes. Our plumbers replace and repair water supply and drain pipes and fittings, and install and repair toilets, mixers and other sanitary fittings, both for new installations and for faults in existing bathrooms and kitchens. We inspect first and quote before work starts.",
      },
      {
        question: "Can you find a hidden leak inside a wall or floor?",
        answer:
          "Yes, we investigate the source of hidden leaks and carry out the necessary pipe repairs or replacement.",
      },
      {
        question: "Do you replace bathroom fittings like mixers and toilets?",
        answer:
          "Yes, we supply and fit or install customer-supplied sanitary ware, mixers, toilets and accessories.",
      },
      {
        question: "Do you handle blocked drains?",
        answer:
          "Yes, drain unblocking and clearing for kitchens, bathrooms and floor drains is part of our plumbing service.",
      },
      {
        question: "What should I do if a pipe is actively leaking?",
        answer:
          "Shut off the water supply at the nearest valve if possible, then contact us — we'll prioritise active leaks.",
      },
      {
        question: "Can you match existing bathroom fittings?",
        answer:
          "We'll do our best to match existing fittings and finishes, though exact matches depend on what's currently available from suppliers.",
      },
      {
        question: "Do you repair villa water pumps?",
        answer:
          "Yes. We repair and replace the booster and transfer pumps that feed villa taps from the storage tank, and check the pressure switch and connections. Low pressure across the whole villa, a pump that cycles on and off, or a noisy pump are the usual signs. If the water itself looks cloudy or smells, the tank needs cleaning; see [[water tank cleaning in Dubai|/services/water-tank-cleaning]].",
      },
      {
        question: "Why is my DEWA water bill suddenly high?",
        answer:
          "A sudden rise with no change in use often points to a hidden leak. Turn off every tap and appliance, note the water meter, and check it again after two hours. If the reading has moved, book [[leak detection|/services/leak-detection]] so we find the source before opening any wall.",
      },
      {
        question: "Do you offer an emergency plumber in Dubai?",
        answer:
          "Yes, for burst pipes, major leaks and overflowing drains. Close the main water valve if you can reach it, then call or WhatsApp us. See [[emergency maintenance|/services/emergency-maintenance]] for how we handle urgent jobs. We are open from 8:00 AM to 8:00 PM, seven days a week.",
      },
    ],
    relatedSlugs: ["water-heater", "water-tank-cleaning", "waterproofing", "leak-detection", "villa-maintenance"],
    metaDescription:
      "Plumber in Dubai for leak repairs, drain unblocking, pipe replacement and sanitary fittings in homes and offices. Inspection first, quote before work.",
    quickAnswer:
      "A plumber in Dubai installs, repairs and maintains a property's water supply, drainage and fittings, from leaking pipes and blocked drains to mixers, toilets and low water pressure. Top Tier Technical Services inspects first, traces the cause of the problem and gives a clear quotation before any work starts.",
    extraSections: [
      {
        title: "Plumbing Problem? What to Do First",
        paragraphs: [
          "A few quick steps limit the damage while you wait for a plumber. They are safe for most homes, but if water is near electrical sockets or a ceiling is sagging, keep clear and call us straight away.",
        ],
        points: [
          { title: "Shut Off the Water", text: "Close the nearest isolation valve, or the main valve, to stop the flow. If a pipe is actively leaking, we prioritise it.", icon: Droplets },
          { title: "Protect the Area", text: "Move furniture and rugs, and use towels or a bucket to catch water so floors and the unit below are not damaged.", icon: ShieldAlert },
          { title: "Take a Photo", text: "Photograph the leak or fault. It helps us bring the right parts, and it is useful for your landlord or building management.", icon: FileText },
          { title: "Call Us With the Details", text: "Send the photo and your area on WhatsApp or call us. We confirm the scope and price before work starts.", icon: Wrench },
        ],
      },
      {
        title: "Plumbing Services for Homes and Offices",
        paragraphs: [
          "Most calls fall into a few groups. We handle all of them with the same team, so one visit can often cover more than one fault.",
        ],
        points: [
          { title: "Leaks and Pipework", text: "Leaking pipes, taps and valves traced to the source, then repaired or replaced.", icon: Droplets },
          { title: "Blocked Drains", text: "Kitchen, bathroom and floor drains cleared so water runs away properly.", icon: Wrench },
          { title: "Bathroom Fittings", text: "Mixers, toilets, basins, vanity units, showers and bidet sprays supplied and fitted, or fitted from your own supply.", icon: Sparkles },
          { title: "Water Pressure", text: "Low or uneven pressure diagnosed and corrected, from clogged fittings to supply problems.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.showerMixer, alt: "Chrome shower mixer with a rain head and hand shower on a tiled wall" },
          { src: workPhotos.vanityBasin, alt: "Wall-hung vanity unit with a basin and mirror in a bathroom" },
        ],
      },
      {
        title: "Plumbing Check Routine for Dubai Homes",
        paragraphs: [
          "Small checks catch leaks before they stain ceilings or lift floors. This is a typical routine. Dubai's hard water leaves scale on fittings, so taps and heaters in busy households may need more attention.",
        ],
        table: {
          caption: "Typical plumbing check routine for a Dubai home",
          headers: ["Check", "Typical frequency", "What to look for"],
          rows: [
            ["Taps and mixers", "Twice a year", "Drips, scale build-up and loose handles"],
            ["Hoses and pipes under sinks", "Twice a year", "Damp, corrosion and worn flexible hoses"],
            ["Drains and floor drains", "Twice a year, or when slow", "Slow draining, smells and standing water"],
            ["Toilets and flush fittings", "Twice a year", "Running cisterns, leaks at the base and loose seats"],
            ["Water heater connections", "Once a year", "Leaks at valves and fittings"],
            ["Water meter test", "If bills rise or damp appears", "Read the meter, leave all taps off for about two hours and read it again. Movement can mean a leak"],
          ],
        },
      },
    ],
    seoSection: {
      title: "Common Plumbing Issues in Dubai Homes",
      paragraphs: [
        "Dubai's water is notably hard, so limescale builds up in pipes, mixer taps and water heaters faster than in softer-water cities. In high-rise apartments, water pressure can vary a lot from floor to floor. Villas are more prone to slow, hidden leaks under tiled floors and behind walls, which often show only as a damp patch or a high water bill.",
        "A hidden leak can quietly damage flooring and paintwork before anyone notices it, so plumbing problems often turn up alongside other repairs. See some of the leak investigations in our [[recent projects|/projects]]. If your water heater is part of the problem, our [[Water Heater Services|/services/water-heater]] team can check it on the same visit instead of sending a second technician.",
        "Need a plumber fast for a single job? Our dedicated plumbing brand, [[Rapid Plumbers Dubai|https://rapidplumbersdubai.com]], handles [[emergency plumber call-outs|https://rapidplumbersdubai.com/services/emergency-plumber]], [[leakage repairs|https://rapidplumbersdubai.com/services/leakage-repair]], drain blockages and hourly plumber bookings across Dubai, backed by the same Top Tier team.",
        "White crust on taps, clogged showerheads and falling flow can be signs of hard water. Our guide to [[hard water in Dubai|/blog/hard-water-dubai-taps-heaters]] explains what to look for and what you can do.",
        "Villa owners can bundle plumbing checks with AC, electrical and painting under one [[villa maintenance contract|/services/villa-maintenance]], with a single point of contact.",
        "Our [[water heater repair and installation|/services/water-heater]] service covers leaking tanks, valves and connections, and it fits replacements too.",
        "Apartment owners and tenants can combine plumbing repairs with AC and electrical work in one visit through our [[apartment maintenance|/services/apartment-maintenance]] service.",
        "Our [[commercial maintenance|/services/commercial-maintenance]] service covers washroom and leak repairs for offices and shops, scheduled around trading hours.",
        "Pipes and valves hidden above a false ceiling are far easier to service with a [[ceiling access panel|/services/ceiling-access-panels]].",
      ],
    },
  },
  {
    slug: "painting",
    category: "trade",
    title: "Painting Services",
    seoTitle: "Painting Services",
    pageSeoTitle: "Home & House Painting Services",
    shortTitle: "Painting Services",
    tagline: "Beautiful spaces, lasting impressions",
    ctaHeading: "Ready to Transform Your Walls?",
    description:
      "Interior and exterior painting, touch-ups, villa painting and decorative finishes carried out with clean, tidy workmanship.",
    overview:
      "Whether it's home painting for a single room, house painting for a whole villa or move-out painting before you hand back the keys, a fresh coat of paint is one of the most effective ways to refresh a property. Dubai's heat and humidity make proper preparation essential for a finish that lasts. Our painters fill, sand and prime where needed before applying interior or exterior paint to villas, apartments and offices. We protect furniture and flooring throughout the job and leave the space clean when we finish.",
    icon: PaintRoller,
    image: images.services.painting,
    heroImage: images.paintingHero,
    problems: [
      "Faded, cracked or peeling paintwork",
      "Marks and scuffs on walls after tenant move-out",
      "Water-stained ceilings that need repainting",
      "Wanting a fresh look before selling or renting",
      "Uneven finishes from a previous paint job",
      "Struggling to find a reliable painting contractor nearby",
    ],
    included: [
      "Interior and exterior painting",
      "Wall preparation, filling and sanding",
      "Ceiling and touch-up painting",
      "Villa and apartment full repaints",
      "Decorative and feature-wall finishes",
      "Colour consultation on request",
      "Same-day quotes and move-out painting for tenants and landlords",
      "Villa boundary wall, door and frame painting",
      "Crack filling and plaster repair before repainting",
      "Furniture and floor protection throughout the job",
    ],
    benefits: [
      { title: "Smooth Finish", description: "Careful surface preparation gives a smoother, longer-lasting result.", icon: Paintbrush },
      { title: "Protected Furniture", description: "We cover and protect floors and furniture throughout the job.", icon: Sofa },
      { title: "On-Time Delivery", description: "We plan the work around your schedule and finish within the agreed timeline.", icon: Clock3 },
    ],
    approach: [
      "We properly fill, sand and prime surfaces before any paint goes on.",
      "Furniture and flooring are covered for the full duration of the job.",
      "We apply the number of coats needed for even coverage, not a fixed minimum.",
      "A final walkthrough catches any missed spots before we call it done.",
    ],
    subServices: [
      { title: "Interior Wall Painting", description: "Fresh, even interior finishes for any room in the property.", image: images.subServices["painting"][0] },
      { title: "Exterior & Villa Painting", description: "Weather-resistant exterior coatings suited to Dubai's climate.", image: images.subServices["painting"][1] },
      { title: "Ceiling & Touch-Up Painting", description: "Spot repairs and full ceiling repaints, including water-stain coverage.", image: images.subServices["painting"][2] },
      { title: "Decorative & Texture Finishes", description: "Venetian-style plaster, textured walls and accent finishes applied by hand.", image: workPhotos.plasterGrey },
      { title: "Move-Out & Apartment Painting", description: "Fast move out painting for tenants, landlords and owners before handover or a new tenancy.", image: images.subServices["painting"][4] },
      { title: "Boundary Wall Painting", description: "Durable exterior coatings for villa compound and boundary walls.", image: images.subServices["painting"][5] },
      { title: "Door & Frame Painting", description: "Clean, sharp-edged finishes on doors, frames and skirting.", image: images.subServices["painting"][6] },
      { title: "Wall Repair & Crack Filling", description: "Cracks, dents and damaged plaster filled and sanded before any paint goes on.", image: images.subServices["painting"][7] },
    ],
    process: serviceProcess["painting"],
    faqs: [
      {
        question: "What do painting services in Dubai include?",
        answer:
          "Painting services cover preparation, repair and painting: filling cracks, sanding, masking and protecting floors and furniture, then applying primer and finish coats. We paint interiors and exteriors for villas, apartments and offices, including move-out repainting before handover. Good surface preparation is what makes a finish last.",
      },
      {
        question: "Do you do home painting for houses, villas and apartments?",
        answer:
          "Yes. Home painting is our most requested painting service: we repaint single rooms, full apartments and complete houses and villas across Dubai, inside and out, with furniture and floors protected throughout.",
      },
      {
        question: "Do you paint occupied villas and apartments?",
        answer:
          "Yes. Where needed, we plan the work room by room so you can keep using an occupied property during painting.",
      },
      {
        question: "Can you match an existing wall colour?",
        answer:
          "Yes, our team can match existing colours or help you choose a new palette during the quotation visit.",
      },
      {
        question: "Do you handle exterior villa painting?",
        answer:
          "Yes, exterior painting for villas and low-rise buildings is part of our painting service.",
      },
      {
        question: "How long before I can use a room after painting?",
        answer:
          "Rooms are usually usable the same day; we'll let you know recommended drying times for the specific paint used.",
      },
      {
        question: "Do you provide the paint or should I supply it?",
        answer:
          "We can supply suitable paint as part of the quotation, or work with paint you've already chosen.",
      },
      {
        question: "Do you offer same-day or move-out painting?",
        answer:
          "For straightforward jobs we can often provide a same-day quote and fast scheduling, including move-out painting for tenants who need a property repainted before handing back the keys.",
      },
      {
        question: "How much does painting cost in Dubai?",
        answer:
          "The cost depends on the size of the property, the condition of the walls, the number of coats and the paint chosen. We provide a clear, itemised quotation after reviewing photos or visiting the property, so you know the price before work starts.",
      },
      {
        question: "How long does it take to paint an apartment or villa?",
        answer:
          "We can often finish a single room in a day. A full apartment usually takes a few days and a villa longer, depending on its size, the condition of the walls and the drying time between coats. We confirm the timeline in the quotation.",
      },
      {
        question: "What type of paint do you recommend for Dubai?",
        answer:
          "For interiors, we recommend washable, low-odour emulsions that resist scuffs. For exteriors, we use weather-resistant coatings made to handle UV, heat and humidity. We can advise on the best finish for each surface during the quotation.",
      },
      {
        question: "Can you paint offices and commercial spaces?",
        answer:
          "Yes, we paint offices, shops and other commercial units and can schedule the work outside business hours to keep disruption low.",
      },
      {
        question: "Is my furniture protected while you paint?",
        answer:
          "Yes. We cover and mask off furniture and floors before painting starts, and we clean the area once the job is finished.",
      },
      {
        question: "Do you repair cracks and damaged walls before painting?",
        answer:
          "Yes, we fill cracks, patch damaged plaster and sand the surface smooth first, because paint applied over an unprepared wall will not last.",
      },
      {
        question: "Are you a local painting contractor in Dubai?",
        answer:
          "Yes, Top Tier Technical Services is a Dubai-based painting contractor working across villas, apartments, flats and offices citywide.",
      },
    ],
    relatedSlugs: ["apartment-painting", "villa-painting", "wall-painting", "move-out-painting", "exterior-painting", "door-painting"],
    metaDescription:
      "Painting services in Dubai for villas, apartments and offices: interior & exterior, move-out painting and wall repair. Same-day quotes.",
    seoSection: {
      title: "Choosing the Right Paint for Dubai's Weather",
      paragraphs: [
        "Exterior walls in Dubai take a beating from intense sun, heat and occasional heavy rain, so interior-grade paint used outside fades, cracks or peels far faster than it would elsewhere. We use weather-resistant exterior coatings suited to the local climate. We always start with proper surface preparation, filling cracks and treating damp patches, because paint on an unprepared wall rarely lasts.",
        "Painting is one of the most common finishing touches on larger jobs. You'll see it paired with new partitions and flooring in many of our [[renovation and fit-out projects|/services/renovation-fit-out]], and it is one of the most requested items on a villa refresh checklist ([[see recent work|/projects]]). Whether it's one accent wall or a full exterior repaint, we protect furniture and flooring throughout.",
        "Whether you're searching for house painting, villa painting or apartment painting services near you, our painting contractors handle everything from a single bathroom touch-up to a full exterior repaint. We offer same-day quotes and fast scheduling, including move-out painting for tenants and landlords who need a flat or villa repainted before handover.",
        "Dubai's climate creates a specific set of painting problems. Strong UV fades colour, humidity and condensation can cause blistering and mould, sandstorms leave fine dust that spoils a poor finish, and daily heat swings make walls expand and crack. Alkaline plaster and the wrong paint specification make it worse. Our answer is the same each time: repair cracks and damp patches, prime properly, then apply a paint suited to the surface and exposure.",
        "For flats, the four apartment painting jobs we are booked for most each have their own page: a [[full apartment repaint|/services/apartment-painting/full-apartment-repaint]] with every room done in one planned job, [[single room and feature wall painting|/services/apartment-painting/single-room-feature-walls]] when only one space needs it, [[ceiling stain repainting|/services/apartment-painting/ceiling-stain-repainting]] once the leak above has been fixed, and a [[pre-tenancy apartment repaint|/services/apartment-painting/pre-tenancy-apartment-repaint]] between tenants.",
        "We carry out painting for apartments, villas, townhouses and offices across Dubai, from Dubai Marina, Downtown and Business Bay to JVC, Arabian Ranches and Dubai Hills. Whether it is a single feature wall, a boundary wall, doors and frames, or a full villa repaint, request a free quote and we will get back to you quickly.",
        "Wondering when it is time to repaint? Our guide on [[how long interior paint lasts in Dubai|/blog/how-long-does-interior-paint-last-dubai]] explains what shortens paint life and the signs to look for.",
        "For a villa that needs repainting along with other repairs, our [[villa maintenance|/services/villa-maintenance]] team can plan the painting together with AC, plumbing and electrical work.",
        "Doors and joinery that need repair before repainting go to our [[carpentry team|/services/carpentry]].",
      ],
    },
  },
  {
    slug: "carpentry",
    category: "trade",
    title: "Carpentry Works",
    seoTitle: "Carpenter & Carpentry Services",
    areaSeoTitle: "Carpenter",
    shortTitle: "Carpentry Works",
    tagline: "Doors, cabinets and custom woodwork",
    ctaHeading: "Ready to Upgrade Your Woodwork?",
    description:
      "Doors, cabinets, partitions, wood repairs and custom carpentry for residential and commercial properties.",
    overview:
      "From a door that won't close properly to a full set of custom shelving, carpentry issues affect the everyday usability of a property. Our carpenters repair, adjust and replace doors, cabinets and wardrobes, and can build custom joinery to fit your space exactly. We work with attention to measurement and finish so repairs blend in rather than stand out.",
    icon: Hammer,
    image: images.services.carpentry,
    heroImage: images.services.carpentry,
    problems: [
      "Doors that stick, sag or won't close properly",
      "Damaged or worn kitchen and wardrobe cabinets",
      "Broken hinges, locks or handles",
      "Need for custom shelving or partitions",
      "General wear and tear on wooden fixtures",
    ],
    included: [
      "Door repairs, adjustment and replacement",
      "Cabinet and wardrobe repairs",
      "Hinge, lock and handle fitting",
      "Custom shelving and partitions",
      "Wood repair and refinishing",
      "Furniture assembly and fixing",
    ],
    benefits: [
      { title: "Built to Last", description: "Solid joinery and correctly fitted hardware for lasting durability.", icon: Hammer },
      { title: "Custom Solutions", description: "Shelving, partitions and fittings made to fit your space.", icon: Ruler },
      { title: "Tidy Installation", description: "Careful measuring and fitting for a clean, professional result.", icon: CheckCircle2 },
    ],
    approach: [
      "We diagnose why a door or cabinet is failing, not just tighten what's loose.",
      "Hardware is matched to the material it's fitted to for a lasting repair.",
      "Custom pieces are measured on site, not estimated from a rough guess.",
      "We sand and seal finishes to blend with the existing woodwork.",
    ],
    subServices: [
      { title: "Door Repair & Adjustment", description: "Fixing doors that stick, sag or won't latch properly.", image: images.subServices["carpentry"][0] },
      { title: "Cabinet & Wardrobe Repair", description: "Repairing damaged kitchen and wardrobe cabinetry.", image: images.subServices["carpentry"][1] },
      { title: "Custom Shelving & Partitions", description: "Built-to-fit shelving and partitions for any space.", image: images.subServices["carpentry"][2] },
      { title: "Furniture Assembly", description: "Assembly and fixing of flat-pack and fitted furniture.", image: images.subServices["carpentry"][3] },
    ],
    process: serviceProcess["carpentry"],
    faqs: [
      {
        question: "How do I find a reliable carpenter in Dubai?",
        answer:
          "Look for a carpenter who inspects the job before quoting, explains the repair in plain terms and puts the scope in writing. Our carpenters repair doors, cabinets and wardrobes, build custom shelving and partitions, and assemble furniture for homes and offices across Dubai, with a clear quote before work starts.",
      },
      {
        question: "Can you fix a door that won't close properly?",
        answer:
          "Yes, we adjust hinges, frames and locking mechanisms, or replace the door if it's beyond repair.",
      },
      {
        question: "Do you repair kitchen and wardrobe cabinets?",
        answer:
          "Yes, cabinet and wardrobe repairs, including doors, drawers and hardware, are part of our carpentry service.",
      },
      {
        question: "Can you build custom shelving or partitions?",
        answer:
          "Yes, we design and install custom shelving and partitions to suit your space and requirements.",
      },
      {
        question: "Can you repair furniture instead of replacing it?",
        answer:
          "Where possible, we repair rather than replace — it's usually faster and more cost-effective.",
      },
      {
        question: "Do you build furniture to custom dimensions?",
        answer:
          "Yes, we measure on site and build shelving, partitions and similar pieces to fit your exact space.",
      },
      {
        question: "Do you carry out joinery repairs?",
        answer:
          "Yes, joinery repair is a core part of our carpentry service — doors, cabinets, shelving and other fitted woodwork.",
      },
      {
        question: "Can I book a carpenter for a small job in Dubai?",
        answer:
          "Yes. Many of our carpentry jobs are small ones, such as fixing a single door, adjusting a wardrobe or fitting new handles. Send us photos on WhatsApp and we will quote before we visit.",
      },
      {
        question: "Do you fit wooden doors and door frames?",
        answer:
          "Yes, we replace and fit internal doors and frames, including hanging the door, fitting hinges and locks, and adjusting it so it closes properly.",
      },
      {
        question: "Can you assemble flat-pack furniture?",
        answer:
          "Yes, we assemble beds, wardrobes, desks and other flat-pack furniture, and fix tall units to the wall where needed for safety.",
      },
    ],
    relatedSlugs: ["painting", "renovation-fit-out", "gypsum-false-ceiling", "furniture-assembly", "villa-maintenance"],
    metaDescription:
      "Need a carpenter in Dubai? Door repairs, cabinet and wardrobe fixing, custom shelving, partitions and furniture assembly for homes and offices.",
    guide: {
      eyebrow: "What Our Carpenters Do",
      title: "Carpentry Jobs We Handle Every Week",
      description:
        "Most carpentry calls in Dubai homes and offices fall into a few groups. Here is what each involves.",
      items: [
        {
          title: "Doors That Stick or Won't Close",
          text: "Usually loose or worn hinges, a frame that has moved, or a door that has swollen. We adjust, plane or rehang the door, or replace it if it is beyond repair.",
        },
        {
          title: "Kitchen Cabinet Repairs",
          text: "Sagging doors, broken hinges and worn drawer runners are the most common faults. Replacing the hardware usually brings the cabinets back to full working order.",
        },
        {
          title: "Wardrobe Repairs",
          text: "Sliding doors that jump off the track, broken hinges and loose shelves. We realign or replace the tracks and fittings so doors run smoothly again.",
        },
        {
          title: "Custom Shelving & Partitions",
          text: "Shelving, storage and partitions measured on site and built to fit the space, rather than adapting off-the-shelf units.",
        },
        {
          title: "Locks, Handles & Hinges",
          text: "Fitting and replacing door locks, handles and hinges, matched to the door and the material it is made of.",
        },
        {
          title: "Furniture Assembly & Wall Fixing",
          text: "Assembly of beds, wardrobes and desks, and fixing tall furniture and TV units securely to the wall.",
        },
      ],
    },
    quickAnswer:
      "Carpentry in Dubai covers repairing, adjusting and replacing doors, cabinets, wardrobes and other fitted woodwork, and building custom shelving and partitions. Top Tier Technical Services inspects the job first, repairs rather than replaces where it can, measures custom pieces on site and gives a written quotation before work starts.",
    extraSections: [
      {
        title: "Repair, Adjust, Replace or Build New?",
        paragraphs: [
          "Most carpentry calls end in one of four outcomes. We tell you honestly which one fits, because a repair is usually faster and cheaper than replacement, but not always.",
        ],
        points: [
          { title: "Adjust", text: "Doors that stick or won't close are often fixed by adjusting hinges, the frame or the lock, without replacing anything.", icon: Ruler },
          { title: "Repair", text: "We repair cabinets, wardrobes and joinery where possible, including doors, drawers and hardware.", icon: Hammer },
          { title: "Replace", text: "If a door or fitting is beyond repair, we replace and fit it, including hinges and locks.", icon: CheckCircle2 },
          { title: "Build to Fit", text: "Custom shelving and partitions are measured on site and built to your exact space.", icon: Wrench },
        ],
        images: [
          { src: workPhotos.doorLacquered, alt: "Glossy lacquered wooden entrance door with horizontal grooves" },
          { src: workPhotos.shelving, alt: "Black open shelving unit holding books and decorative items" },
        ],
      },
      {
        title: "Carpentry for Homes, Offices and Rental Units",
        paragraphs: [
          "The same repair can mean different things depending on who it is for. These are the situations we see most often.",
        ],
        points: [
          { title: "Villas and Family Homes", text: "Doors, wardrobes and kitchens that see daily use, repaired in one visit alongside other jobs where possible.", icon: Home },
          { title: "Tenants and Landlords", text: "Doors, cabinets and fittings put right before handover, so a unit can be re-let without delay.", icon: Users },
          { title: "Offices and Shops", text: "Partitions, shelving and door fixes scheduled around business hours.", icon: Briefcase },
          { title: "Flat-Pack and Fitted Furniture", text: "Assembly of beds, wardrobes and desks, with tall units fixed to the wall for safety.", icon: Armchair },
        ],
      },
      {
        title: "Woodwork Check Routine for Dubai Properties",
        paragraphs: [
          "Wood and board fittings move with heat and humidity, so a quick check twice a year catches problems early. This is a typical routine. Adjust it to the age and use of the property.",
        ],
        table: {
          caption: "Typical woodwork check routine for a Dubai home",
          headers: ["Check", "Typical frequency", "What to look for"],
          rows: [
            ["Doors and hinges", "Twice a year", "Sticking, dragging, uneven gaps and loose hinge screws"],
            ["Locks and handles", "Twice a year", "Stiff latches, loose handles and worn locks"],
            ["Kitchen cabinet hinges and drawer runners", "Once a year", "Sagging doors, noisy or sticking drawers"],
            ["Wardrobe sliding tracks", "Once a year", "Doors jumping the track and dirt in the runners"],
            ["Tall furniture fixed to the wall", "Once a year", "Loose fixings that need re-tightening"],
            ["Wood edges near bathrooms and kitchens", "As wear appears", "Swelling, lifting edges and damaged sealant"],
          ],
        },
      },
    ],
    seoSection: {
      title: "Common Carpentry Repairs in Dubai Properties",
      paragraphs: [
        "Dubai's heat and air conditioning make wood and MDF fittings expand and contract more than they would in milder climates. That is a common reason doors start sticking, sagging or failing to latch a year or two after installation. Cabinet hinges and drawer runners in kitchens and wardrobes wear out the same way, especially in rental properties that change tenants often.",
        "If you are looking for a carpenter in Dubai for a single repair, our carpenters can usually visit quickly for door, cabinet and wardrobe fixes. For bigger jobs, such as custom shelving, partitions or a full set of new internal doors, we measure on site and give a written quote before any work starts.",
        "Carpentry repairs often form part of a wider refresh: new shelving alongside a repaint, or wardrobe fixes while preparing a unit for a new tenant. That is why carpentry pairs well with our [[Renovation & Fit-Out|/services/renovation-fit-out]] service. If you're not sure whether a repair or a full replacement makes more sense for your fittings, [[get in touch|/contact]] and we'll advise after a quick inspection.",
        "Doors that stick or drag in summer are often a humidity problem. Our guide on [[why doors stick and swell in Dubai|/blog/why-doors-stick-swell-dubai]] explains the causes and how a carpenter fixes them.",
        "Once we repair a piece of furniture, our [[furniture painting|/services/furniture-painting]] service can give it a fresh finish.",
        "Doors, cabinets and joinery repairs can be handled in the same visit as other jobs through our [[villa maintenance|/services/villa-maintenance]] service.",
        "Our [[apartment maintenance|/services/apartment-maintenance]] service handles door, cabinet and fixture repairs in flats.",
      ],
    },
  },
  {
    slug: "water-heater",
    category: "trade",
    title: "Water Heater Repair",
    seoTitle: "Water Heater Repair",
    pageSeoTitle: "Water Heater Repair",
    areaSeoTitle: "Water Heater Repair",
    shortTitle: "Water Heater",
    tagline: "Hot water, whenever you need it",
    ctaHeading: "Ready for Reliable Hot Water?",
    description:
      "Water heater repair in Dubai for electric and gas units: no hot water, leaks and tripping heaters diagnosed and fixed.",
    overview:
      "Hot water is easy to take for granted until it stops. Water heater faults in Dubai properties range from lukewarm water to a heater that trips the breaker or leaks. Our water heater repair in Dubai covers electric and gas units. We find the fault first by checking the power supply, heating element, thermostat, safety cut-out and pressure relief valve, then repair it with matched parts. If a unit is not worth repairing, we tell you honestly and arrange a replacement.",
    icon: Flame,
    image: images.services["water-heater"],
    heroImage: images.services["water-heater"],
    problems: [
      "No hot water or inconsistent temperature",
      "Water heater leaking or making noise",
      "Lukewarm water, or hot water that runs out fast",
      "Relief valve dripping or water around the heater",
      "Tripping breaker linked to the water heater",
    ],
    included: [
      "Water heater installation and replacement",
      "Water heater fault diagnosis and repair",
      "Leak repairs and pressure relief valve checks",
      "Thermostat and heating element replacement",
      "Tripping breaker and safety cut-out faults",
      "Descaling and maintenance",
    ],
    benefits: [
      { title: "Consistent Hot Water", description: "Correctly sized and maintained units deliver reliable performance.", icon: Flame },
      { title: "Safety Checked", description: "We check the electrical and pressure components on every job.", icon: ShieldCheck },
      { title: "Extended Lifespan", description: "Regular maintenance and descaling helps units last longer.", icon: Timer },
    ],
    approach: [
      "We check the electrical and gas connections on every job, not just the tank.",
      "We test parts before replacing them, so you only pay for what has failed.",
      "We test pressure relief valves instead of assuming they work.",
      "We remove old units and dispose of them responsibly.",
    ],
    subServices: [
      { title: "Water Heater Installation", description: "Water heater installation and replacement for electric or gas units.", image: images.subServices["water-heater"][0] },
      { title: "Water Heater Repair", description: "Diagnosing and fixing units with no or inconsistent hot water.", image: images.subServices["water-heater"][1] },
      { title: "Thermostat & Element Replacement", description: "Thermostat and element replacement with parts matched to your heater.", image: images.subServices["water-heater"][2] },
      { title: "Descaling & Maintenance", description: "Descaling and maintenance to clear hard-water scale and keep heaters efficient.", image: images.subServices["water-heater"][3] },
    ],
    process: serviceProcess["water-heater"],
    faqs: [
      {
        question: "Do you offer water heater repair in Dubai?",
        answer:
          "Yes. We provide water heater repair across Dubai for villas, apartments and offices, covering electric and gas units of all brands. We inspect first, tell you honestly whether repair or replacement makes sense, and treat failed or leaking heaters as priority call-outs.",
      },
      {
        question: "How much does water heater repair cost in Dubai?",
        answer:
          "A water heater repair in Dubai typically starts from AED 250, and a replacement from AED 650. The final price depends on the fault, for example a thermostat or heating element compared with a leaking tank, the parts needed, your heater type and access. We inspect first and give a written quote before any work starts, so there are no surprises.",
      },
      {
        question: "Should I repair or replace my water heater?",
        answer:
          "A newer unit with a single fault, such as a failed thermostat or heating element, is usually worth repairing. An older unit with repeated faults, heavy scale build-up or a leaking tank body is usually better replaced. We will tell you honestly which makes sense after inspecting it.",
      },
      {
        question: "What is the difference between a vertical and a horizontal water heater?",
        answer:
          "Both are storage tanks. Vertical heaters stand upright, usually in a bathroom or utility space, while horizontal heaters lie on their side and suit tight spaces such as ceiling voids. The right choice depends on the space available and the connections already in place.",
      },
      {
        question: "How do I know if my water heater element or thermostat has failed?",
        answer:
          "Common signs are no hot water, water that never gets hot enough, hot water that runs out quickly, or the breaker tripping when the heater switches on. Switch the heater off and call us rather than resetting the breaker repeatedly.",
      },
      {
        question: "Can you install a new water heater?",
        answer:
          "Yes. When a heater is beyond repair, or you need one for a fit-out, see our [[water heater installation in Dubai|/services/water-heater/water-heater-installation]] page for sizing, connections and what the job involves.",
      },
      {
        question: "Why does my water heater keep tripping the breaker?",
        answer:
          "A faulty heating element or a wiring fault usually causes this. Our technicians diagnose and repair the cause safely.",
      },
      {
        question: "Do you service both electric and gas water heaters?",
        answer:
          "Yes, our team works on both electric and gas water heater systems.",
      },
      {
        question: "How long does a water heater repair take?",
        answer:
          "We finish most repairs, such as a thermostat or element swap or a valve replacement, on the first visit once we find the fault. A repair that needs a part ordered in takes longer, and we tell you before we start.",
      },
      {
        question: "Can you repair the heater and replace it in the same visit if needed?",
        answer:
          "Often, yes. If the diagnosis shows the tank has failed, we confirm the price of a replacement and can fit the new unit in the same visit where one is available.",
      },
      {
        question: "Will a qualified water heater technician handle the job?",
        answer:
          "Yes. An experienced technician who works on both electric and gas units carries out every water heater repair.",
      },
      {
        question: "Do you offer emergency water heater repair?",
        answer:
          "Yes. If your water heater has failed or is leaking badly, call us and we will arrange an emergency call-out as quickly as we can, from 8:00 AM to 8:00 PM, seven days a week. While you wait, switch the heater off at the isolator and close its isolation valve.",
      },
      {
        question: "Do you repair and replace geysers, including Ariston?",
        answer:
          "Yes. A geyser is simply a storage water heater, and we repair, service and replace electric and gas geysers of the common brands used in Dubai, including Ariston.",
      },
      {
        question: "My water heater is leaking from the tank \u2014 can it be repaired?",
        answer:
          "Usually not. A leak from the tank body means the inner tank has corroded and needs replacing. Leaks from valves, fittings or the pressure relief valve, on the other hand, are normally a simple repair. We check where the water is coming from before recommending either. Our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]] explains the five usual causes and what to do first.",
      },
      {
        question: "What does a yearly water heater service include?",
        answer:
          "We check the heating element and thermostat, test the temperature and pressure relief valve, inspect the anode and connections, and descale the tank where Dubai's hard water has left sediment. See [[water heater descaling and maintenance|/services/water-heater/descaling-and-maintenance]] for the full visit.",
      },
      {
        question: "Do you offer a hot water repair service when there is no hot water at all?",
        answer:
          "Yes. A failed element, a faulty thermostat or a tripped safety cut-out usually causes no hot water. Our water heater technician diagnoses the fault on the first visit and repairs it, often with a [[thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]], or replaces the heater if the tank itself has failed.",
      },
    ],
    relatedSlugs: ["plumbing", "electrical", "apartment-maintenance", "ceiling-access-panels"],
    metaTitle: "Water Heater & Geyser Repair in Dubai",
    metaDescription:
      "Water heater repair in Dubai for no hot water, leaks, tripping breakers and noisy geysers. Electric and gas units diagnosed and fixed. Free written quote.",
    guide: {
      eyebrow: "Troubleshooting",
      title: "Water Heater Problems: Repair or Replace?",
      description:
        "Most water heater faults come down to a few causes. Here is what each symptom usually means and whether repair or replacement is the likelier answer.",
      items: [
        {
          title: "No Hot Water",
          text: "Often a tripped breaker, a failed thermostat or a burnt-out heating element. These are usually repairable without replacing the unit.",
        },
        {
          title: "Not Hot Enough, or Runs Out Fast",
          text: "Limescale on the element or a faulty thermostat is the usual cause, and descaling or an element replacement often restores performance. If the tank is simply too small for the household, a larger unit is the real fix.",
        },
        {
          title: "Leaking Water Heater",
          text: "We can often repair leaks from fittings, valves or the pressure relief valve. A leak from the tank body itself generally means the tank has failed and the unit needs replacing. See what to check when your [[water heater is leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
        },
        {
          title: "Breaker Keeps Tripping",
          text: "Usually a faulty heating element or a wiring fault. Switch the heater off and have it diagnosed rather than resetting the breaker repeatedly.",
        },
        {
          title: "Noise, Rust or Discoloured Water",
          text: "Rumbling or popping noises point to scale build-up, which descaling can fix. Rusty water from an older tank is a sign of internal corrosion and usually means replacement.",
        },
        {
          title: "Choosing a Replacement",
          text: "Tanks come in vertical and horizontal formats and in different capacities. The right choice depends on the space you have, the connections in place and how much hot water your household uses — we size it during the inspection.",
        },
      ],
    },
    quickAnswer:
      "Water heater repair in Dubai starts with finding the fault: a failed heating element, a faulty thermostat or a tripped safety cut-out is the usual cause of no hot water. Top Tier Technical Services repairs, installs and replaces electric and gas water heaters, including geysers, and gives a clear quotation before any work starts.",
    extraSections: [
      {
        title: "No Hot Water? What to Do First",
        paragraphs: [
          "If your water heater has failed or is leaking, a few quick steps keep the problem from getting worse while you wait for a technician. They are safe for most homes, but if you smell gas or see water near electrical fittings, leave the heater alone and call us.",
        ],
        points: [
          { title: "Switch It Off", text: "Turn the heater off at its isolator. Do not keep resetting a breaker that trips each time the heater switches on.", icon: Zap },
          { title: "Close the Isolation Valve", text: "If water is leaking, shut the heater's isolation valve to stop more water entering the tank.", icon: Droplets },
          { title: "Note Where the Water Comes From", text: "A leak from the tank body usually means a replacement. A leak from a valve or fitting is normally a simple repair.", icon: AlertTriangle },
          { title: "Call Us With a Photo", text: "Send the heater's label and a photo on WhatsApp. We arrange an emergency call-out, from 8:00 AM to 8:00 PM, seven days a week.", icon: PhoneCall },
        ],
        images: [
          { src: workPhotos.heaterAccess, alt: "Water heater seen through a ceiling access opening with its mounting straps" },
          { src: workPhotos.heaterNew, alt: "New vertical water heater standing in a marble bathroom" },
        ],
      },
      {
        title: "Water Heaters We Repair",
        paragraphs: [
          "Dubai homes use several kinds of storage water heater, and the right repair depends on the type and where it sits. We repair all the following types, and we confirm the details when you send a photo of the heater's label.",
        ],
        points: [
          { title: "Vertical Heaters", text: "Upright tanks, usually in a bathroom or utility space.", icon: Flame },
          { title: "Horizontal Heaters", text: "Tanks that lie on their side and suit tight spaces such as ceiling voids.", icon: Home },
          { title: "Electric and Gas Units", text: "Water heater repair for both electric and gas units.", icon: Zap },
          { title: "Geysers Including Ariston", text: "A geyser is a storage water heater. We repair the common brands used in Dubai, including Ariston.", icon: Wrench },
        ],
      },
      {
        title: "Yearly Checks That Prevent Water Heater Repairs",
        paragraphs: [
          "A yearly service catches most faults before the heater stops working. Dubai's hard water leaves scale in the tank, so a heater in a busy household may need more attention than one used occasionally. Our [[descaling and maintenance|/services/water-heater/descaling-and-maintenance]] visit covers each check below.",
        ],
        table: {
          caption: "Typical yearly water heater service in Dubai",
          headers: ["Check", "Typical frequency", "Why it matters"],
          rows: [
            ["Heating element and thermostat", "Once a year", "Faults caught before the hot water stops"],
            ["Temperature and pressure relief valve", "Once a year", "Valve tested, not assumed to work"],
            ["Anode and connections", "Once a year", "Corrosion and loose connections are caught early"],
            ["Descaling the tank", "Once a year, more often with heavy scale", "Scale makes the heater less efficient and shortens its life"],
            ["Thermostat setting", "Check once a year", "A very high setting raises the risk of scalding"],
          ],
        },
      },
      {
        title: "Water Heater Replacement in Dubai: Brands, Ceilings and Summer Heat",
        paragraphs: [
          "Most heaters we replace in Dubai are Ariston, Zenith or Rheem storage tanks, and we fit and repair the other brands found in local homes too. A replacement starts with the label. It gives the capacity, power rating and connection layout, so the new heater fits the existing pipework, isolator and mounting straps without changes to the room.",
          "Many apartment heaters are horizontal tanks above the bathroom false ceiling. Replacing one means draining it, lowering it through the access opening and lifting the new unit into the same straps. We check the opening size first and, where needed, open the surrounding gypsum and make it good. In villas, vertical tanks in utility rooms and bathrooms are quicker to change.",
          "Summer is when weak heaters fail. Water from rooftop tanks arrives warm, ceiling voids get very hot, and these conditions push a heater with a scaled-up element or a tired relief valve hardest. If your heater is more than a few years old and has started dripping, a yearly service before summer costs less than an emergency replacement in August.",
        ],
      },
    ],
    seoSection: {
      title: "Why Water Heaters Need Repair in Dubai",
      paragraphs: [
        "Hard water is the main reason water heaters in Dubai fail earlier than expected. Mineral scale builds up inside the tank and around the heating element, which lowers efficiency and eventually makes units trip or run cold. Regular descaling extends the life of both electric and gas water heaters considerably, and it is a quick job compared with a full replacement. Sediment from a dirty storage tank adds to the problem, so regular [[water tank cleaning|/services/water-tank-cleaning]] helps too.",
        "A failed or leaking water heater can leave a household without hot water and risk water damage, so we handle emergency water heater repair as a priority call-out. Whether it is a geyser in a villa bathroom or a unit serving an office kitchen, we diagnose first and tell you honestly whether repair or replacement makes sense. Most repairs are a failed part, handled through [[thermostat and element replacement|/services/water-heater/thermostat-and-element-replacement]]; where the tank has failed, see [[water heater installation in Dubai|/services/water-heater/water-heater-installation]].",
        "Water heaters are part of the same system as the rest of a property's plumbing, so problems here often overlap with our [[Plumbing Works|/services/plumbing]] service, and we can check both in a single visit. For villas and buildings with several units, we can add water heater checks to a [[maintenance contract|/maintenance-contracts]] so descaling happens on a schedule rather than after a breakdown.",
        "If you need water heater repair across more than one property, our [[villa maintenance|/services/villa-maintenance]] or [[apartment maintenance|/services/apartment-maintenance]] cover often includes it. Hot water, AC and plumbing checks then happen on the same visit instead of separate call-outs.",
        "For a single geyser job, our plumbing brand [[Rapid Plumbers Dubai|https://rapidplumbersdubai.com/services/water-heater-installation]] offers same-day water heater installation and replacement for all brands, including Ariston.",
        "Choosing a new heater? See our guide to [[50 or 80 litre water heaters|/blog/50-or-80-litre-water-heater]], and read how [[hard water affects water heaters|/blog/hard-water-dubai-taps-heaters]].",
        "No hot water or a tripping heater? See our guide to the [[six most common water heater faults|/blog/water-heater-repair-dubai-common-faults]] for what to check before you call.",
        "Water dripping from the heater, or a damp patch on the bathroom ceiling below it? Our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]] shows how to find the source, what a repair costs and when the tank needs replacing.",
        "If your heater sits above the bathroom false ceiling, a correctly sized [[ceiling access panel|/services/ceiling-access-panels]] lets us repair or replace it without breaking the ceiling again.",
      ],
    },
  },
  {
    slug: "waterproofing",
    category: "trade",
    title: "Waterproofing",
    seoTitle: "Waterproofing Services",
    shortTitle: "Waterproofing",
    tagline: "Stop leaks before they cause damage",
    ctaHeading: "Ready to Stop Leaks for Good?",
    description:
      "Roof, terrace, bathroom and water leakage treatment solutions to protect your property from water damage.",
    overview:
      "Dubai's rainy season and constant AC condensation can expose weaknesses in a property's waterproofing that go unnoticed until a leak appears. We treat roofs, terraces, balconies and bathrooms with waterproofing membranes and coatings suited to the local climate, first identifying the source of any existing leak before applying treatment. Getting this right the first time protects the structure and finishes beneath it.",
    icon: Droplets,
    image: images.services.waterproofing,
    heroImage: images.services.waterproofing,
    problems: [
      "Water seepage through the roof or terrace",
      "Damp patches or peeling paint from leaks",
      "Bathroom or wet-area leaks affecting the floor below",
      "Cracks in the roof or external walls",
      "Water pooling on flat roofs or balconies",
    ],
    included: [
      "Roof and terrace waterproofing treatment",
      "Bathroom and wet-area waterproofing",
      "Leak source detection",
      "Crack repair and sealing",
      "Membrane and coating application",
      "Balcony and podium waterproofing",
    ],
    benefits: [
      { title: "Prevent Damage", description: "Treating leaks early protects walls, ceilings and structural elements.", icon: ShieldAlert },
      { title: "Long-Lasting Protection", description: "Quality waterproofing materials suited to Dubai's climate.", icon: Waves },
      { title: "Peace of Mind", description: "Fewer surprises during the rainy season or humid months.", icon: Smile },
    ],
    approach: [
      "We find the actual source of a leak before applying any treatment.",
      "Materials are chosen to suit Dubai's heat, humidity and rainfall patterns.",
      "We prepare and dry surfaces properly before applying membranes.",
      "We test treated areas before considering the job finished.",
    ],
    subServices: [
      { title: "Roof Waterproofing", description: "Membrane and coating treatments for flat and sloped roofs.", image: images.subServices["waterproofing"][0] },
      { title: "Bathroom & Wet Area Waterproofing", description: "Waterproofing beneath tiles in bathrooms and wet areas.", image: images.subServices["waterproofing"][1] },
      { title: "Balcony & Terrace Waterproofing", description: "Protecting balconies and terraces from water pooling and seepage.", image: images.subServices["waterproofing"][2] },
      { title: "Crack Repair & Sealing", description: "Sealing cracks that let water into walls and roofs.", image: images.subServices["waterproofing"][3] },
    ],
    process: serviceProcess["waterproofing"],
    faqs: [
      {
        question: "What does waterproofing in Dubai involve?",
        answer:
          "Waterproofing stops water entering a structure by sealing the surfaces it passes through, such as roofs, terraces, balconies and bathroom floors. The work usually means finding the source, preparing the surface, repairing cracks and joints and applying a suitable membrane, then checking that water drains away instead of ponding.",
      },
      {
        question: "Can you find the source of a roof leak?",
        answer:
          "Yes, our team investigates the source of the leak before recommending and applying the appropriate waterproofing treatment.",
      },
      {
        question: "Do you waterproof bathrooms and wet areas?",
        answer:
          "Yes, bathroom and wet-area waterproofing is one of our most requested services, especially before retiling.",
      },
      {
        question: "How long does waterproofing treatment last?",
        answer:
          "This depends on the material and application, which we'll explain clearly as part of your quotation.",
      },
      {
        question: "How long does waterproofing take to cure?",
        answer:
          "Curing times vary by material, and we explain them clearly in the quotation.",
      },
      {
        question: "Can waterproofing be done while a property is occupied?",
        answer:
          "Yes, in most cases, though some areas may need to stay dry and undisturbed for a period during curing.",
      },
    ],
    relatedSlugs: ["plumbing", "tiling", "renovation-fit-out", "leak-detection", "villa-maintenance"],
    metaDescription:
      "Waterproofing in Dubai for roofs, terraces, balconies and bathrooms. We find where the water gets in, repair it and seal the surface. Free quote.",
    seoSection: {
      title: "Why Waterproofing Matters Before Dubai's Rainy Season",
      paragraphs: [
        "Dubai doesn't get much rain, but when it does, poorly waterproofed roofs, balconies and bathroom floors show problems fastest. Water finds the smallest crack and works its way into ceilings and walls over time. Sun exposure all year also hits flat roofs and terraces hard, slowly breaking down membranes that worked well when first installed.",
        "Waterproofing is easiest to get right before a leak appears, and we often do it alongside [[Tiling Works|/services/tiling]] when a bathroom or balcony floor has to come up anyway. If you've noticed a damp patch or a discoloured ceiling and aren't sure where the water is coming from, [[contact us|/contact]] for an inspection before it spreads.",
        "Before the rainy months, read our guide to [[roof waterproofing in Dubai|/blog/roof-waterproofing-dubai]] for the signs to look for and what a proper repair involves.",
        "Stains below a bathroom or tiles coming loose? Our guide to [[bathroom waterproofing in Dubai|/blog/bathroom-waterproofing-dubai]] explains the signs of failure and what a repair involves.",
        "Roof, terrace and bathroom waterproofing checks can be included in a [[villa maintenance|/services/villa-maintenance]] schedule so leaks are caught before they stain ceilings.",
        "If a leak turns out to come from a pipe and not the waterproofing, our [[plumbing team|/services/plumbing]] repairs it.",
      ],
    },
  },
  {
    slug: "tiling",
    category: "trade",
    title: "Tiling Works",
    pageSeoTitle: "Tiling Contractors",
    shortTitle: "Tiling Works",
    tagline: "Flooring and tiling done right",
    ctaHeading: "Ready to Upgrade Your Floors?",
    description:
      "Tile replacement, installation, grouting, repairs and flooring works for kitchens, bathrooms and living areas.",
    overview:
      "Cracked, loose or dated tiles affect both the look and the safety of a floor or wall, and poor installation is one of the most common reasons tiles fail early. Our tilers handle installation, replacement, grouting and repairs for kitchens, bathrooms and living areas, with careful attention to levelling, spacing and surface preparation. Where possible, we match and replace individual damaged tiles rather than redoing an entire floor.",
    icon: Grid3x3,
    image: images.services.tiling,
    heroImage: images.services.tiling,
    problems: [
      "Cracked, chipped or loose tiles",
      "Discoloured or damaged grout lines",
      "Uneven or hollow-sounding floor tiles",
      "Wanting a flooring upgrade or new layout",
      "Tile damage after a leak or renovation",
    ],
    included: [
      "Floor and wall tile installation",
      "Tile replacement and repairs",
      "Grouting and re-grouting",
      "Bathroom and kitchen tiling",
      "Skirting and finishing works",
      "Surface preparation before tiling",
    ],
    benefits: [
      { title: "Precise Finish", description: "Careful levelling and spacing for a clean, professional look.", icon: Ruler },
      { title: "Durable Results", description: "Correct surface preparation and adhesive selection for lasting tiling.", icon: ShieldCheck },
      { title: "Matched Materials", description: "We help source matching tiles for repairs where possible.", icon: Grid3x3 },
    ],
    approach: [
      "We level and prepare surfaces before laying a single tile.",
      "We check spacing and alignment throughout, not just at the end.",
      "We match grout colour and tile batch as closely as possible for repairs.",
      "We protect newly tiled areas until the adhesive and grout fully cure.",
    ],
    subServices: [
      { title: "Floor Tile Installation", description: "Precise installation of new floor tiles in any material.", image: images.subServices["tiling"][0] },
      { title: "Wall Tiling", description: "Wall tiling for kitchens, bathrooms and feature areas.", image: images.subServices["tiling"][1] },
      { title: "Grouting & Re-Grouting", description: "Refreshing discoloured or damaged grout lines.", image: images.subServices["tiling"][2] },
      { title: "Tile Replacement & Repair", description: "Replacing cracked or loose tiles to match existing flooring.", image: images.subServices["tiling"][3] },
    ],
    process: serviceProcess["tiling"],
    faqs: [
      {
        question: "What do tiling contractors in Dubai do?",
        answer:
          "Tiling contractors prepare the surface, lay or replace floor and wall tiles, and finish with grout and sealing. We also repair cracked or loose tiles and re-grout worn joints in bathrooms, kitchens and living areas. Good preparation matters most, because poor installation is one of the most common reasons tiles fail.",
      },
      {
        question: "Can you replace a few cracked tiles without redoing the whole floor?",
        answer:
          "Yes, spot repairs and replacement of individual tiles are possible where matching tiles are available.",
      },
      {
        question: "Do you tile bathrooms and kitchens?",
        answer:
          "Yes, bathroom and kitchen tiling, including walls and floors, is part of our tiling service.",
      },
      {
        question: "Can you fix hollow-sounding tiles before they crack?",
        answer:
          "Yes, hollow tiles usually indicate a debonded area — we assess and re-lay them to prevent future cracking.",
      },
      {
        question: "How long until I can walk on new tiles?",
        answer:
          "Foot traffic is usually fine after 24 hours, though full curing of adhesive and grout takes longer.",
      },
      {
        question: "Can you tile over existing tiles?",
        answer:
          "In some cases yes, depending on the condition of the existing surface — we'll advise during inspection.",
      },
    ],
    relatedSlugs: ["waterproofing", "renovation-fit-out", "plumbing"],
    metaTitle: "Tiling & Grouting Contractors in Dubai",
    metaDescription:
      "Tiling and grouting contractors in Dubai for bathrooms, kitchens and living areas: tile laying, re-grouting, replacement and floor repairs. Free quote.",
    seoSection: {
      title: "Tiling and Grouting in Dubai Homes",
      paragraphs: [
        "Grout is usually the first thing to show wear in a Dubai bathroom or kitchen. Humidity and regular contact with water make it discolour, crack and eventually let water through to the surface underneath. Cracked or loose floor tiles are a similar story: movement in the subfloor often causes them, not the tile itself, so a proper repair deals with the cause as well as the visible crack.",
        "Failed grout and damaged subfloors are a common source of hidden leaks, so our tiling work ties in closely with our [[Waterproofing|/services/waterproofing]] service. If we spot signs of water damage during a tiling job, we tell you. Have a look at some of our completed [[bathroom and flooring projects|/projects]] to see the finish we aim for.",
        "Not sure whether tired tiles need new grout or a full re-lay? Our guide to [[regrouting vs retiling|/blog/regrouting-vs-retiling-dubai]] explains how to tell.",
        "When a bathroom needs new fittings after tiling, our [[plumbing team|/services/plumbing]] fits mixers, toilets, basins and showers.",
      ],
    },
  },
  {
    slug: "gypsum-false-ceiling",
    category: "trade",
    title: "Gypsum & False Ceiling",
    // Targets "false ceiling Dubai": the page title and H1 read "{seoTitle} in Dubai".
    seoTitle: "False Ceiling & Gypsum Services",
    pageSeoTitle: "False Ceiling & Gypsum Services",
    shortTitle: "Gypsum & Ceiling",
    tagline: "Clean ceiling finishes and partitions",
    ctaHeading: "Ready to Elevate Your Ceilings?",
    description:
      "False ceiling design, installation and repair in Dubai: gypsum ceilings, cove lighting, partitions and leak repairs.",
    overview:
      "A false ceiling is one of the fastest ways to modernise a room in Dubai. It hides wiring, AC ducts and pipework, and it makes room for the cove and recessed lighting a flat ceiling cannot hold. We design, build and finish gypsum false ceilings and partitions for villas, apartments and offices. We also repair ceilings damaged by leaks, cracking or age, and match the finish to the surrounding area.",
    icon: PanelsTopLeft,
    image: images.services["gypsum-false-ceiling"],
    heroImage: images.services["gypsum-false-ceiling"],
    problems: [
      "Water-damaged or sagging gypsum ceilings",
      "Cracks or visible joints in ceiling panels",
      "Wanting a false ceiling for a new lighting design",
      "Gypsum partitions needed for a fit-out",
      "Old ceiling designs in need of an update",
    ],
    included: [
      "False ceiling design and installation",
      "Gypsum ceiling repair and replacement",
      "Gypsum board partitions",
      "Cove and lighting recess detailing",
      "Ceiling patching after leaks",
      "Painting and finishing of gypsum surfaces",
    ],
    benefits: [
      { title: "Modern Look", description: "Clean ceiling lines and lighting recesses elevate any interior.", icon: Sparkles },
      { title: "Hides Services", description: "False ceilings neatly conceal wiring, ducting and pipework.", icon: PanelsTopLeft },
      { title: "Repaired, Not Replaced", description: "Where possible we repair damaged sections rather than a full redo.", icon: Recycle },
    ],
    approach: [
      "We plan ceiling designs around your existing lighting and layout.",
      "We check for moisture or structural issues before closing up a ceiling.",
      "Joints and edges are finished to sit flush with the surrounding surface.",
      "Repairs are colour- and texture-matched to the existing ceiling.",
    ],
    subServices: [
      { title: "False Ceiling Design & Installation", description: "New gypsum ceilings designed around your lighting and layout.", image: images.subServices["gypsum-false-ceiling"][0] },
      { title: "Gypsum Partitions", description: "Partition walls built from gypsum board for offices and homes.", image: images.subServices["gypsum-false-ceiling"][1] },
      { title: "Cove & Recessed Lighting", description: "Lighting details built into new or existing ceiling designs.", image: images.subServices["gypsum-false-ceiling"][2] },
      { title: "Ceiling Repair After Leaks", description: "Repairing gypsum ceilings damaged by water leaks.", image: images.subServices["gypsum-false-ceiling"][3] },
    ],
    process: serviceProcess["gypsum-false-ceiling"],
    faqs: [
      {
        question: "What is a false ceiling and why is it used in Dubai?",
        answer:
          "A false ceiling is a second ceiling fitted below the structural slab, usually from gypsum boards on a metal frame. It conceals wiring, AC ducts and pipework, creates space for recessed and cove lighting, and gives a room a cleaner, more modern finish. We install and repair gypsum ceilings and partitions for homes and offices.",
      },
      {
        question: "Can you repair a water-damaged section of ceiling?",
        answer:
          "Yes, once any leak is fixed, we repair or replace the affected gypsum board section and refinish it to match.",
      },
      {
        question: "Do you build gypsum partitions?",
        answer:
          "Yes, gypsum board partitions for offices, villas and apartments are part of our service.",
      },
      {
        question: "Can you add lighting recesses to an existing ceiling?",
        answer:
          "Yes, we can design and build cove lighting or recessed lighting details into new or existing ceilings.",
      },
      {
        question: "How long does false ceiling installation take?",
        answer:
          "A standard room usually takes a day or two; larger areas or complex designs take longer.",
      },
      {
        question: "Will gypsum work create a lot of dust?",
        answer:
          "We take care to minimise dust and protect the surrounding area, though some dust is normal with this type of work.",
      },
      {
        question: "How much does a false ceiling cost in Dubai?",
        answer:
          "Indicative rates start from AED 100 per sq ft for a plain gypsum ceiling. A designed ceiling with cove and LED lighting costs about AED 120 to 150 per sq ft, a POP decorative ceiling about AED 110 to 170 and a PVC ceiling about AED 130 to 170. We quote repairs per job, and we confirm the final price in a written quote before work starts.",
      },
      {
        question: "What is the difference between a gypsum and a POP false ceiling?",
        answer:
          "Gypsum board is fixed in sheets to a metal frame and finished smooth, which suits most modern designs, including curves, several levels and cove lighting. POP (plaster of Paris) is usually chosen for moulded, decorative profiles such as cornices. We help you choose based on the room and the look you want.",
      },
      {
        question: "Which false ceiling design is best for a bedroom?",
        answer:
          "Simple designs usually work best in a bedroom: a cove-lit edge with a few recessed lights gives soft, even light. If the ceiling is high enough, a second level adds depth. We agree the layout and lighting with you before any work starts.",
      },
      {
        question: "Which false ceiling is best for a kitchen or bathroom?",
        answer:
          "Moisture-resistant gypsum board or PVC panels are the usual choices, because they cope with steam and humidity better than standard board. We add access panels wherever you will need to reach valves, junction boxes or AC units later.",
      },
      {
        question: "Can a false ceiling be added to an existing room?",
        answer:
          "Yes, in most rooms. We check the ceiling height and what runs above it, such as AC ducts, wiring and pipes, so the new ceiling leaves enough headroom and every service stays reachable.",
      },
      {
        question: "How do I choose a false ceiling contractor in Dubai?",
        answer:
          "Ask for an itemised written quote, check that the price covers framing, boarding, finishing and painting, and ask who does the electrical work for the lights. Check the company's trade licence too; ours is shown in the footer of every page.",
      },
    ],
    relatedSlugs: ["electrical", "renovation-fit-out", "painting", "ceiling-access-panels"],
    metaDescription:
      "False ceiling in Dubai: gypsum design, installation and repair with cove lighting for homes and offices. Rates from AED 100 per sq ft. Free quote.",
    seoSection: {
      title: "False Ceilings in Dubai Villas, Apartments and Offices",
      paragraphs: [
        "False ceilings are one of the most common ways to modernise a room in Dubai. They neatly hide wiring, AC ducting and pipework, and they make room for recessed and cove lighting that a flat ceiling can't offer. They are also one of the first places water damage shows after a roof or pipe leak, as a brown stain or a sagging section, long before the source of the leak is obvious.",
        "We can usually repair a water-damaged section without redoing the whole ceiling, as long as we fix the leak above it first, often electrical conduit or plumbing. That is why we often pair this work with our [[Renovation & Fit-Out|/services/renovation-fit-out]] service. Read more [[about our team|/about]] and how we sequence ceiling, electrical and plumbing work on the same job.",
        "Cracks in a false ceiling are not always harmless. Our guide to [[gypsum false ceiling cracks|/blog/gypsum-false-ceiling-cracks-dubai]] explains which cracks are cosmetic and which point to water or sagging.",
        "Our [[carpentry team|/services/carpentry]] handles the doors, frames and shelving around a new ceiling or partition.",
        "For the detail behind each part of the work, see [[false ceiling design and installation|/services/gypsum-false-ceiling/false-ceiling-design-and-installation]], [[gypsum partitions|/services/gypsum-false-ceiling/gypsum-partitions]], [[cove and recessed lighting|/services/gypsum-false-ceiling/cove-and-recessed-lighting]] and [[ceiling repair after leaks|/services/gypsum-false-ceiling/ceiling-repair-after-leaks]]. Our [[electrical team|/services/electrical]] fits the lights and wiring for a new ceiling, and our [[painting team|/services/painting]] paints the finished surface.",
        "Equipment above the ceiling needs a way in, so we plan [[ceiling access panels|/services/ceiling-access-panels]] into new ceilings and can cut and frame them into existing gypsum, plasterboard and plaster ceilings.",
      ],
    },
  },
  {
    slug: "renovation-fit-out",
    category: "trade",
    title: "Renovation & Fit-Out",
    pageSeoTitle: "Interior Fit-Out Company",
    shortTitle: "Renovation & Fit-Out",
    tagline: "Upgrade your property, start to finish",
    ctaHeading: "Ready to Reimagine Your Space?",
    description:
      "Property upgrades, partitions, ceilings, flooring and renovation works coordinated under one team.",
    overview:
      "Larger renovation and fit-out projects usually involve several trades working together: carpentry, electrical, plumbing, painting and flooring. Managing them separately can slow a project down and blur accountability. Top Tier runs the work as one team, from partitions and ceilings to flooring and finishing, for villas, apartments, offices and retail spaces. We agree the scope and price upfront, so you know what to expect before work begins.",
    icon: Building2,
    image: images.services["renovation-fit-out"],
    heroImage: images.services["renovation-fit-out"],
    problems: [
      "A property that needs a full or partial refresh",
      "Multiple trades needed but no single point of contact",
      "Office or retail space requiring a fit-out",
      "Outdated kitchens, bathrooms or flooring",
      "Wanting to reconfigure a layout with new partitions",
    ],
    included: [
      "Renovation planning and coordination",
      "Partitions and layout changes",
      "Flooring, tiling and ceiling works",
      "Painting and finishing",
      "Kitchen and bathroom upgrades",
      "Office and retail fit-out works",
    ],
    benefits: [
      { title: "One Point of Contact", description: "We coordinate the trades so you don't have to manage multiple contractors.", icon: Users },
      { title: "Clear Scope & Pricing", description: "A detailed quotation before work begins, so there are no surprises.", icon: FileText },
      { title: "Minimal Disruption", description: "We plan and sequence the work to keep disruption to a minimum.", icon: Clock3 },
    ],
    approach: [
      "We agree the full scope and pricing with you before work begins.",
      "We sequence the trades so each stage doesn't undo the last.",
      "You get one point of contact throughout, not separate contractors to manage.",
      "A final walkthrough confirms we completed every item in the scope.",
    ],
    subServices: [
      { title: "Partitions & Layout Changes", description: "Reconfiguring a space with new partitions and layouts.", image: images.subServices["renovation-fit-out"][0] },
      { title: "Workstation & Fit-Out Installation", description: "Fitting out offices and retail units with new workstations and joinery.", image: images.subServices["renovation-fit-out"][1] },
      { title: "Flooring & Finishing", description: "Flooring, painting and finishing to complete a renovation.", image: images.subServices["renovation-fit-out"][2] },
      { title: "Reception & Lounge Areas", description: "Upgrading reception areas and common spaces to a professional standard.", image: images.subServices["renovation-fit-out"][3] },
    ],
    process: serviceProcess["renovation-fit-out"],
    faqs: [
      {
        question: "What does a fit out company in Dubai do?",
        answer:
          "An interior fit-out company turns a bare or outdated space into a finished, usable one. That usually means coordinating carpentry, electrical, plumbing, painting, ceilings and flooring under one team, so you deal with a single contact. We handle renovation and fit-out for villas, apartments, offices and retail spaces.",
      },
      {
        question: "What is the difference between fit-out and renovation?",
        answer:
          "Fit-out prepares an interior for use, for example finishing an empty shell or office for a new occupant. Renovation upgrades a space that is already finished, such as updating a kitchen, bathroom or whole villa. Both involve several trades, so the same coordinated team can handle either.",
      },
      {
        question: "Can Top Tier manage a multi-trade renovation project?",
        answer:
          "Yes, we coordinate the trades required — carpentry, electrical, plumbing, painting, tiling and more — under one team.",
      },
      {
        question: "Do you handle office and retail fit-outs?",
        answer:
          "Yes, we carry out office and retail fit-out works including partitions, ceilings, flooring and finishing.",
      },
      {
        question: "Will I get a clear quotation before work starts?",
        answer:
          "Yes, we provide a clear scope of work and pricing before any renovation work begins.",
      },
      {
        question: "How long does a typical renovation take?",
        answer:
          "This depends heavily on scope — we'll give you a realistic timeline as part of the quotation.",
      },
      {
        question: "Can I stay in the property during renovation?",
        answer:
          "For smaller or phased renovations, often yes; for larger projects we'll advise what's practical.",
      },
      {
        question: "Do you handle apartment renovations, not just villas?",
        answer:
          "Yes, apartment renovation is just as common for us as villa or office work — we coordinate the same trades at apartment scale, including liaising with building management where needed.",
      },
    ],
    relatedSlugs: ["painting", "tiling", "gypsum-false-ceiling"],
    metaDescription:
      "Interior fit out company in Dubai for villas, apartments, offices and retail spaces: renovation and fit-out with one team, start to finish.",
    seoSection: {
      title: "Planning a Renovation or Fit-Out in Dubai",
      paragraphs: [
        "A renovation almost always involves more than one trade. Painting, flooring, partitions and electrical work usually have to happen in a set order, and projects slow down fast when separate contractors don't coordinate. Office fit-outs in particular often run against a lease deadline, so the order of work matters as much as the quality of any single trade.",
        "We run painting, carpentry, tiling and electrical teams in-house, so we can manage a renovation as one project instead of juggling separate contractors. Our [[Painting Services|/services/painting]] are among the trades most often bundled into a fit-out. Browse our completed [[renovation projects|/projects]] to see the range of work, from a single-room refresh to a full office turnover.",
        "After a fit-out, our [[commercial maintenance|/services/commercial-maintenance]] team can look after the premises with scheduled visits.",
        "New bathrooms and kitchens need pipework and fittings. Our [[plumbing team|/services/plumbing]] handles installation and connections.",
        "Our [[carpentry team|/services/carpentry]] makes new partitions, shelving and built-in joinery and fits them on site.",
      ],
    },
  },
  {
    slug: "water-tank-cleaning",
    category: "trade",
    title: "Water Tank Cleaning",
    seoTitle: "Water Tank Cleaning & Disinfection",
    areaSeoTitle: "Water Tank Cleaning",
    shortTitle: "Water Tank Cleaning",
    tagline: "Clean, safe water from every tap",
    ctaHeading: "Ready for a Clean Water Tank?",
    description:
      "Water tank cleaning and disinfection for villas, apartments and buildings — draining, sludge removal, scrubbing and refilling.",
    overview:
      "Every villa and building in Dubai stores its water in a tank before it reaches the taps, and that tank slowly collects sediment, sludge and biofilm. Our team drains the tank, removes the sediment, scrubs the walls and floor, disinfects the inside and rinses it before refilling. We also check the lid, overflow and inlet so dust and insects can't get back in, and tell you about any cracks or corroded fittings we find.",
    icon: Droplets,
    image: images.services["water-tank-cleaning"],
    heroImage: images.services["water-tank-cleaning"],
    problems: [
      "Sediment, sand or particles coming out of the taps",
      "Water with an unusual smell, taste or colour",
      "Tank not cleaned for a year or more",
      "Moving into a villa or apartment and unsure when the tank was last cleaned",
      "Loose or damaged tank lid letting in dust and insects",
    ],
    included: [
      "Draining the tank and pumping out sludge",
      "Scrubbing the walls, floor and lid",
      "Disinfecting the inside of the tank",
      "Rinsing and refilling",
      "Checking the lid, overflow, inlet and float valve",
      "Reporting any cracks, leaks or corroded fittings",
    ],
    benefits: [
      { title: "Cleaner Water", description: "We remove sediment and sludge from the tank, not just stir them up.", icon: Droplets },
      { title: "Less Strain on Fittings", description: "Less sediment reaching water heaters, filters, taps and mixers.", icon: ShieldCheck },
      { title: "Minimal Downtime", description: "Planned with you so the water supply is off for as short a time as possible.", icon: Timer },
    ],
    approach: [
      "We agree the timing with you first, so the supply is off when it suits the household or building.",
      "We pump out the sludge and take it away instead of flushing it into the drains.",
      "We scrub every surface of the tank, not just rinse it.",
      "We check the lid, overflow and inlet so the tank stays clean after we leave.",
    ],
    subServices: [
      { title: "Rooftop Tank Cleaning", description: "Cleaning and disinfection of rooftop water tanks for villas and buildings.", image: images.subServices["water-tank-cleaning"][0] },
      { title: "Ground & Underground Tanks", description: "Cleaning of ground-level and underground storage tanks.", image: images.subServices["water-tank-cleaning"][1] },
      { title: "Villa Water Tank Cleaning", description: "Tank cleaning for villas, often combined with a plumbing check.", image: images.subServices["water-tank-cleaning"][2] },
      { title: "Tank Lid & Fitting Repairs", description: "Repairing lids, float valves, overflows and inlet fittings.", image: images.subServices["water-tank-cleaning"][3] },
    ],
    process: serviceProcess["water-tank-cleaning"],
    faqs: [
      {
        question: "What is water tank cleaning?",
        answer:
          "Water tank cleaning means draining a storage tank, removing sludge and sediment, scrubbing and disinfecting the surfaces, then rinsing and refilling it. Dubai Municipality advises cleaning and disinfecting water tanks and plumbing at least every six months, using approved companies. Our team drains, scrubs, disinfects and refills villa, apartment and building tanks.",
      },
      {
        question: "Do you offer underground water tank cleaning services?",
        answer:
          "Yes. We clean underground and ground-level storage tanks as well as rooftop tanks. Because underground tanks are harder to work in, we agree the access and timing first, then drain the tank, remove the sludge, scrub and disinfect every surface, rinse and refill. We also check the hatch, vents and fittings, and for buildings the work is usually arranged with the owner or management.",
      },
      {
        question: "How often should a water tank be cleaned in Dubai?",
        answer:
          "Every six months is ideal, and at least once a year for most villas and buildings, or sooner if you notice sediment, smell or discoloured water. Dust and heat in Dubai mean tanks collect sediment faster than many people expect.",
      },
      {
        question: "How long does water tank cleaning take?",
        answer:
          "It depends on the size of the tank and how much sediment has built up. We give you an estimate when we quote, so you know how long the water supply will be off.",
      },
      {
        question: "Will I have water during the cleaning?",
        answer:
          "The supply from the tank stays off while we drain, clean and refill it. We agree the timing with you in advance to keep disruption to a minimum.",
      },
      {
        question: "Do you clean water tanks in apartment buildings?",
        answer:
          "Yes, we clean tanks for buildings as well as villas. For apartment buildings the work is usually arranged with the building owner or management, since the tanks serve every unit.",
      },
      {
        question: "What are the signs my water tank needs cleaning?",
        answer:
          "Sand or particles in the water, a musty smell, cloudy or discoloured water, or simply not knowing when it was last cleaned are all good reasons to book a cleaning.",
      },
      {
        question: "Can you fix a broken tank lid or float valve at the same time?",
        answer:
          "Yes, we check the lid, float valve, overflow and inlet during every cleaning and can repair or replace them on the same visit, with your approval.",
      },
    ],
    relatedSlugs: ["plumbing", "water-heater", "villa-maintenance"],
    metaDescription:
      "Water tank cleaning company in Dubai for villas and buildings: rooftop and underground tanks drained, desludged, disinfected and refilled. Free quote.",
    infographic: {
      eyebrow: "Warning Signs",
      title: "Signs Your Water Tank Needs Cleaning",
      description:
        "A foul smell or taste, cloudy or discoloured water, visible dirt or sludge, and low water flow are all signs your tank needs attention. Inspect it regularly, have it drained, scrubbed and rinsed, and book a cleaning every six months.",
      src: "/images/water-tank/water-tank-cleaning-signs-infographic.webp",
      alt: "Infographic: signs your water tank needs cleaning (a foul smell or taste, cloudy or discoloured water, visible dirt or sludge, low water flow) and what to do next: inspect, clean, rinse and book a clean every 6 months",
      width: 1536,
      height: 1024,
    },
    seoSection: {
      title: "Why Water Tank Cleaning Matters in Dubai",
      paragraphs: [
        "Dust, sand and heat are hard on stored water. Fine sand gets in through loose lids and vents, sediment settles on the floor of the tank, and warm water encourages biofilm on the walls. Over time that sediment reaches your taps, shower heads and appliances, which is why tank cleaning is one of the simplest ways to protect both water quality and fittings.",
        "Sediment from a dirty tank also ends up in water heaters, adding to the scale that Dubai's hard water already leaves behind. That is why tank cleaning pairs naturally with our [[Water Heater Services|/services/water-heater]]. If the cleaning reveals a leaking pipe or a faulty float valve, our [[Plumbing Works|/services/plumbing]] team can fix it on the same visit.",
        "We clean water tanks for villas, apartment buildings and commercial properties across Dubai. For villas that want it done on a schedule, tank cleaning can be added to a [[villa maintenance|/services/villa-maintenance]] plan so it happens every year without you having to remember. Not sure if your tank is due? Read our guide to the [[signs your water tank needs cleaning|/blog/signs-your-water-tank-needs-cleaning]].",
      ],
    },
  },
  {
    slug: "swimming-pool-maintenance",
    category: "trade",
    title: "Swimming Pool Maintenance",
    seoTitle: "Swimming Pool Repair & Maintenance",
    areaSeoTitle: "Pool Repair & Maintenance",
    shortTitle: "Pool Maintenance",
    tagline: "Clear water, working equipment",
    ctaHeading: "Ready for a Cleaner Pool?",
    description:
      "Swimming pool cleaning and maintenance for villas and private pools — skimming, vacuuming, water balancing and pump and filter checks.",
    overview:
      "Dubai's heat, sun and dust make a private pool hard work to keep clear. Sand blows in, leaves collect, and high temperatures use up chlorine quickly, so water can turn cloudy or green within days if it isn't looked after. Our team cleans the pool, tests and balances the water, and checks the pump and filter so the system keeps circulating properly. We can visit once to sort out a problem pool or on a regular schedule.",
    icon: Waves,
    image: images.services["swimming-pool-maintenance"],
    heroImage: images.services["swimming-pool-maintenance"],
    problems: [
      "Cloudy, green or discoloured pool water",
      "Sand, leaves and debris collecting in the pool",
      "Pump that is noisy, leaking or not circulating water",
      "Algae on the walls, floor or tile line",
      "No time to look after the pool every week",
    ],
    included: [
      "Skimming the surface and emptying baskets",
      "Brushing walls, floor and steps",
      "Vacuuming the pool floor",
      "Testing and balancing the water chemistry",
      "Pump and filter checks and backwashing",
      "Tile line cleaning",
    ],
    benefits: [
      { title: "Clear Water", description: "Regular cleaning and balanced chemistry keep the water clear and inviting.", icon: Waves },
      { title: "Equipment That Lasts", description: "Pumps and filters checked before small faults become breakdowns.", icon: ShieldCheck },
      { title: "One Team for the Villa", description: "The same team that maintains your AC, plumbing and electrics.", icon: Home },
    ],
    approach: [
      "We test the water on every visit, so we add chemicals because the pool needs them, not out of habit.",
      "We brush the walls and the tile line as well as vacuuming the floor, so algae doesn't get a foothold.",
      "We check the pump and filter on every visit, not only when something goes wrong.",
      "We tell you about any leaks, cracked tiles or worn equipment we notice before they get worse.",
    ],
    subServices: [
      { title: "Pool Cleaning", description: "Skimming, brushing and vacuuming for a clean pool.", image: images.subServices["swimming-pool-maintenance"][0] },
      { title: "Water Testing & Balancing", description: "Testing and correcting chlorine and pH levels.", image: images.subServices["swimming-pool-maintenance"][1] },
      { title: "Pump & Filter Maintenance", description: "Checks, backwashing and repairs for pool pumps and filters.", image: images.subServices["swimming-pool-maintenance"][2] },
      { title: "Regular Villa Pool Care", description: "Scheduled visits for private villa pools.", image: images.subServices["swimming-pool-maintenance"][3] },
    ],
    process: serviceProcess["swimming-pool-maintenance"],
    faqs: [
      {
        question: "What does swimming pool maintenance in Dubai include?",
        answer:
          "Regular pool maintenance includes skimming and brushing, vacuuming, testing and balancing the water, and checking the pump and filter. Dubai Municipality's private pool guidelines ask owners to test pH, chlorine and temperature daily before use and to have a competent person maintain the pool and its filtration. A pool maintenance company can do this on a schedule.",
      },
      {
        question: "How do I choose a swimming pool maintenance company in Dubai?",
        answer:
          "Ask what each visit covers, how often the company tests and balances the water, and whether it checks the pump and filter. Dubai Municipality says the owner or occupier must make sure a competent person maintains the pool. Our visits cover cleaning, water testing and balancing, and pump and filter checks, one-off or on a schedule.",
      },
      {
        question: "How often should a pool be serviced in Dubai?",
        answer:
          "Most private pools in Dubai need attention every week, and more often in summer, when heat and sun use up chlorine quickly. We suggest a schedule after seeing your pool and how you use it.",
      },
      {
        question: "Why is my pool water green or cloudy?",
        answer:
          "Green water usually means algae, caused by low chlorine or poor circulation. Cloudy water often points to unbalanced chemistry or a filter that needs cleaning or backwashing. We test the water and check the pump and filter to find the cause.",
      },
      {
        question: "Do you repair pool pumps and filters?",
        answer:
          "Yes, we check, service and repair pool pumps and filters, and can replace them where repair isn't worth it.",
      },
      {
        question: "Can you clean a pool that hasn't been maintained for a while?",
        answer:
          "Yes. A neglected pool needs a deeper first clean and some time to bring the water back into balance, after which regular visits keep it clear.",
      },
      {
        question: "Do you maintain pools in apartment buildings or compounds?",
        answer:
          "Our focus is private villa pools. For shared pools in buildings or compounds, contact us with the details and we will let you know what we can take on.",
      },
      {
        question: "Can pool maintenance be added to a villa maintenance plan?",
        answer:
          "Yes, pool care can be combined with AC, plumbing and electrical maintenance so one team looks after the whole villa.",
      },
    ],
    relatedSlugs: ["villa-maintenance", "plumbing", "electrical"],
    metaDescription:
      "Swimming pool repair and maintenance in Dubai for villas: pump and filter repairs, cleaning, water balancing and regular care. Free quote.",
    seoSection: {
      title: "Keeping a Pool Clear in Dubai's Climate",
      paragraphs: [
        "A pool in Dubai works harder than one in a milder climate. Strong sun breaks chlorine down quickly, water temperatures in summer encourage algae, and sand and dust storms leave fine debris that settles on the floor and clogs filters. Regular cleaning, water testing and filter care are what keep the water clear through the hottest months.",
        "Pool pumps run for hours every day, so they wear like any other equipment. Our [[Electrical Works|/services/electrical]] team handles electrical faults on a pump or its timer, and our [[Plumbing Works|/services/plumbing]] team handles leaks in the pool's pipework, so you don't need a separate contractor for each problem.",
        "We look after private pools for villas across Dubai, including communities such as Arabian Ranches, Dubai Hills Estate, Emirates Hills, Mirdif and the Springs and Meadows. Pool care can be combined with a [[villa maintenance|/services/villa-maintenance]] plan so the pool, AC and plumbing are all looked after by one team.",
        "Dubai Municipality sets water quality targets and a testing schedule for private villa pools. Our [[villa pool maintenance checklist|/blog/pool-maintenance-checklist-dubai-villa]] sets them out and adds a daily, weekly and monthly routine.",
      ],
    },
  },
  {
    slug: "villa-maintenance",
    category: "property",
    title: "Villa Maintenance",
    seoTitle: "Villa Maintenance Company",
    // Also the anchor text area pages use to link here, so keep it "Villa Maintenance" ("Villa Maintenance in Dubai").
    pageSeoTitle: "Villa Maintenance",
    shortTitle: "Villa Maintenance",
    tagline: "Complete technical care for your villa",
    ctaHeading: "Ready to Maintain Your Villa?",
    description:
      "Ongoing and on-demand maintenance covering AC, electrical, plumbing, painting and general repairs for villas across Dubai.",
    overview:
      "Villas typically have more systems to maintain than an apartment — AC units, electrical circuits, plumbing, exterior surfaces and more — and coordinating separate contractors for each one is time-consuming. We provide complete villa maintenance covering AC, electrical, plumbing, painting, carpentry and general repairs, either as one-off visits or an ongoing arrangement. This gives landlords, owners and tenants a single point of contact for whatever comes up.",
    icon: Home,
    image: images.services["villa-maintenance"],
    heroImage: images.services["villa-maintenance"],
    problems: [
      "Multiple maintenance issues across a large property",
      "Landlords managing villas without an on-call technician",
      "Seasonal AC and exterior upkeep needs",
      "Wanting one provider instead of several contractors",
      "Preparing a villa for new tenants",
    ],
    included: [
      "AC, electrical and plumbing maintenance",
      "Painting and touch-up works",
      "Carpentry and general repairs",
      "Waterproofing and exterior upkeep",
      "Move-in / move-out property checks",
      "Scheduled maintenance visits available",
    ],
    benefits: [
      { title: "Single Provider", description: "One technical partner for every maintenance need across your villa.", icon: Home },
      { title: "Faster Response", description: "A known provider means quicker turnaround when something needs fixing.", icon: Zap },
      { title: "Landlord Friendly", description: "Clear reporting and quotations suited to landlords and property managers.", icon: Users },
    ],
    approach: [
      "One technician can assess multiple issues in a single visit.",
      "We keep a record of what's been done so nothing gets repeated unnecessarily.",
      "Scheduling works around your household, not the other way around.",
      "We flag recurring issues so you can decide on a longer-term fix.",
    ],
    subServices: [
      { title: "Villa AC & Electrical Checks", description: "Combined AC and electrical checks across the whole villa.", image: images.subServices["villa-maintenance"][0] },
      { title: "Villa Exterior Upkeep", description: "Upkeep of exterior surfaces, paintwork and fixtures.", image: images.subServices["villa-maintenance"][1] },
      { title: "Villa Painting & Touch-Ups", description: "Interior and exterior painting scheduled around your villa.", image: images.subServices["villa-maintenance"][2] },
      { title: "Move-In / Move-Out Villa Checks", description: "Condition checks and repairs between tenancies.", image: images.subServices["villa-maintenance"][3] },
    ],
    process: serviceProcess["villa-maintenance"],
    faqs: [
      {
        question: "How do I choose a villa maintenance company in Dubai?",
        answer:
          "Ask for the trade licence number and check it with the authority that issued it, such as the Department of Economy and Tourism for companies in mainland Dubai, including that the licensed activities cover the work you need. Then compare what each company puts in writing: which trades are covered, how many visits and when, how quickly they respond, what is charged extra and whether you get a record of the work. One team that covers AC, plumbing and electrical saves you coordinating several contractors.",
      },
      {
        question: "Is an annual villa maintenance contract worth it?",
        answer:
          "It tends to suit villas with several AC units, water heaters, a pool or a garden, because the checks are scheduled and small faults are caught before they become repairs. A one-off visit is the simpler choice when you only need one problem fixed. Compare the yearly price in your quotation with what you would otherwise spend on call-outs, and check which trades and visits it covers. Our guide to [[annual maintenance contracts in Dubai|/blog/annual-maintenance-contract-dubai]] explains what a contract should say.",
      },
      {
        question: "Do you offer annual maintenance contracts (AMC) for villas?",
        answer:
          "Yes. A villa maintenance contract covers the trades you choose — AC, plumbing, electrical, painting, carpentry and general repairs — with scheduled visits and a single point of contact. See our Maintenance Contracts page for how it works, or request a free quote for your villa.",
      },
      {
        question: "What does a villa maintenance contract include?",
        answer:
          "You choose the scope: AC servicing, plumbing and water heater checks, electrical checks, painting touch-ups, carpentry and general repairs. Your quotation sets out the visit schedule and what each visit covers, and contract holders get faster response times.",
      },
      {
        question: "Can you handle multiple issues in one visit?",
        answer:
          "Yes, our technicians can address AC, electrical, plumbing and general repairs together where possible to save you time.",
      },
      {
        question: "Do you work with landlords and property managers?",
        answer:
          "Yes, we regularly support landlords, property managers and real estate companies with villa maintenance.",
      },
      {
        question: "Can you visit on a regular schedule rather than one-off?",
        answer:
          "Yes, see our Maintenance Contracts page for scheduled villa maintenance options.",
      },
      {
        question: "Do you handle garden or pool maintenance?",
        answer:
          "Our focus is technical maintenance — AC, electrical, plumbing and general repairs — rather than gardening or pool servicing.",
      },
      {
        question: "Do you offer a handyman for villa repairs?",
        answer:
          "Yes. Our villa maintenance service handles small villa repairs such as fittings, doors, leaks and light fixtures, without a separate contractor for each job.",
      },
      {
        question: "Do you offer home maintenance for villas?",
        answer:
          "Yes. Home maintenance is our core villa service: one team handles AC, electrical, plumbing, painting, carpentry and general repairs, as one-off visits or on a regular schedule.",
      },
      {
        question: "Do you maintain luxury villas?",
        answer:
          "Yes, we look after villas of every size, including larger, high-specification homes where finish quality matters — with careful workmanship, protected floors and furniture, and a single point of contact.",
      },
      {
        question: "Are you a villa maintenance company in Dubai?",
        answer:
          "Yes, Top Tier Technical Services is a Dubai-based villa maintenance company covering AC, electrical, plumbing, painting and general repairs across the city.",
      },
      {
        question: "What should a villa maintenance checklist in Dubai include?",
        answer:
          "A practical schedule for a Dubai villa: service the AC every three to four months, with a full AC clean before summer. Check and descale the water heater once a year, and check the water pump, plumbing and leaks twice a year. Inspect the electrical board and safety devices once a year. Check exterior paint and sealants every few years, because sun and sand wear surfaces down faster than in milder climates.",
      },
      {
        question: "Do you offer villa maintenance packages?",
        answer:
          "Yes. Typical Dubai villa packages run from a basic contract to a premium one, with market ranges in the price table above. We also build a contract around your property: choose the systems to cover, how many scheduled visits you need each year and whether you want priority response. You get a clear written yearly price before signing.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "plumbing", "water-heater", "swimming-pool-maintenance", "move-in-move-out-maintenance"],
    metaTitle: "Villa Maintenance in Dubai: Repairs & Contracts",
    metaDescription:
      "Villa maintenance company in Dubai: one team for AC, plumbing, electrical, painting, pool care and yearly contracts. Inspection first, free written quote.",
    guide: {
      eyebrow: "Contracts",
      title: "Villa Maintenance Contracts: How They Work",
      description:
        "An annual maintenance contract keeps AC, plumbing, electrical and finishes checked on a schedule, so faults are caught early instead of becoming emergency repairs.",
      items: [
        {
          title: "1. Choose What to Cover",
          text: "Pick the trades you want included — AC, plumbing, electrical, painting, carpentry and general repairs — for one villa or several.",
        },
        {
          title: "2. We Assess the Villa",
          text: "We look at the property, the number of AC units and any existing issues, then send a free written quote for your villa.",
        },
        {
          title: "3. Scope and Visits Are Agreed",
          text: "The quotation sets out what each visit covers and how often we come, so you know what you are getting before you commit.",
        },
        {
          title: "4. One Point of Contact",
          text: "Contract holders get a single contact for the whole property, faster response times and a record of the work carried out.",
        },
        {
          title: "Why Prices Vary",
          text: "Villa size, the number of AC units, the trades included, pool and garden cover and the visit frequency all change the scope. We confirm the exact price in a written quotation after assessing your villa.",
        },
        {
          title: "One-Off or Contract?",
          text: "A one-off visit suits a specific fault. A contract suits owners and landlords who want regular checks. Both are available — see our Maintenance Contracts page.",
        },
      ],
    },
    quickAnswer:
      "Villa maintenance in Dubai is the regular upkeep and repair of a villa's AC, plumbing, electrical systems, painting and fittings. Top Tier Technical Services does it as one-off visits or an annual contract, with one team and one point of contact, and gives a written quotation before any work starts.",
    extraSections: [
      {
        title: "Villa Maintenance Checklist: What to Check and How Often",
        paragraphs: [
          "Most villa problems start small and stay cheap to fix if they are caught early. The table below is a typical schedule for a Dubai villa. Adjust it to your property: a villa with a pool, a garden or many AC units will need more attention than a compact one.",
        ],
        table: {
          caption: "Typical villa maintenance schedule in Dubai",
          headers: ["Area", "Typical frequency", "What is checked"],
          rows: [
            ["AC units", "Every 3 to 4 months, plus a full clean before summer", "Filters, coils, drains, gas pressure and the outdoor condenser"],
            ["Water heaters", "Once a year", "Thermostat, safety valve, descaling and leaks"],
            ["Plumbing and water pump", "Twice a year", "Taps, pipes, drains, pump pressure and hidden leaks"],
            ["Electrical board and sockets", "Once a year", "Breakers, wiring condition, earth leakage protection and loose fittings"],
            ["Exterior paint and sealants", "Every few years", "Cracks, fading, peeling paint and gaps where moisture can enter"],
          ],
        },
      },
      {
        title: "Villa Maintenance Prices in Dubai",
        paragraphs: [
          "Villa maintenance contract prices in Dubai depend mainly on the size of the villa and whether the contract covers the pool and garden. The ranges below are typical market figures for a yearly contract, not fixed Top Tier prices. We give you an exact written quotation after assessing your villa.",
        ],
        table: {
          caption: "Typical yearly villa maintenance contract prices in Dubai (market guide)",
          headers: ["Package", "Typical villa", "Typical yearly price"],
          rows: [
            ["Basic: AC, plumbing and electrical checks", "3 to 4 bedrooms", "AED 3,000 to 7,500"],
            ["Standard: more trades and visits", "4 to 5 bedrooms", "AED 8,000 to 10,000"],
            ["Premium: full coverage and priority response", "4 to 5 bedrooms", "AED 10,000 to 12,000+"],
            ["Full contract with pool and garden care", "Larger villas", "AED 18,000 to 25,000+"],
            ["AC-only service, four visits a year", "4 bedrooms", "AED 2,200 to 4,400"],
          ],
        },
      },
      {
        title: "Luxury Villa Maintenance in Dubai",
        paragraphs: [
          "Larger and higher-specification villas have more to look after: more AC units, longer plumbing runs and finishes that are costly to replace. For these homes, we work with a single point of contact, protect floors and furniture on every visit, and keep a record of the work, so the villa stays in the condition it was handed over in.",
          "A single team can cover AC, electrical, plumbing, painting, carpentry and general repairs in one visit, which means fewer separate contractors in the house. If you also want the AC ducts looked after, see our [[AC duct cleaning|/services/ac-duct-cleaning]] service, and for the water heaters see [[water heater repair and installation|/services/water-heater]].",
        ],
      },
      {
        title: "Villa Maintenance Across Dubai's Villa Communities",
        paragraphs: [
          "We maintain villas in communities across Dubai, including [[Arabian Ranches|/services/villa-maintenance/arabian-ranches]], [[Emirates Hills|/services/villa-maintenance/emirates-hills]], [[The Springs and The Meadows|/services/villa-maintenance/the-springs-and-the-meadows]], [[Damac Hills|/services/villa-maintenance/damac-hills]], [[Al Barari|/services/villa-maintenance/al-barari]], [[Mirdif|/services/villa-maintenance/mirdif]] and [[Dubai Hills Estate|/services/villa-maintenance/dubai-hills-estate]]. Tell us your community when you get in touch so we can confirm access rules before the visit.",
        ],
      },
      {
        title: "What to Compare in Villa Maintenance Quotations",
        paragraphs: [
          "Villa maintenance companies in Dubai range from single-trade contractors to firms that cover everything. These are the points that separate them, so you can compare quotations fairly.",
        ],
        points: [
          { title: "A Valid Trade Licence", text: "Ask for the licence number and check that its activities cover the work you need.", icon: ShieldCheck },
          { title: "One Team for Several Trades", text: "AC, plumbing and electrical under one provider means one booking and one record of the work.", icon: Users },
          { title: "Scope in Writing", text: "The trades covered, the number of visits, the response time and anything charged extra should all be written down.", icon: FileText },
          { title: "Response When Something Fails", text: "Ask how quickly they respond when something breaks, and who you call.", icon: Clock3 },
        ],
      },
      {
        title: "A Year of Villa Maintenance in Dubai",
        paragraphs: [
          "Dubai's heat and its cooler months set the rhythm of villa upkeep. This is a typical order of work through the year. Adjust it for your villa, and see our [[annual maintenance contract guide|/blog/annual-maintenance-contract-dubai]] if you want it planned as a contract.",
        ],
        table: {
          caption: "Typical villa maintenance through the year in Dubai",
          headers: ["Time of year", "Focus", "Typical jobs"],
          rows: [
            ["Before summer", "AC and cooling", "Full AC clean, outdoor condenser check, drain lines cleared and thermostat check"],
            ["Summer", "Keeping the AC running", "Filter cleaning, drain checks and AC faults fixed early before they become breakdowns"],
            ["After summer", "Hot water and exterior", "Water heater check before the cooler months, exterior paint and sealant inspection, roof and terrace drainage check"],
            ["Winter", "Inside the villa", "Electrical board and socket check, plumbing and pump pressure, painting touch-ups and carpentry repairs"],
          ],
        },
      },
    ],
    seoSection: {
      title: "Keeping a Dubai Villa Running Smoothly",
      paragraphs: [
        "A villa has more to maintain than an apartment: several AC units, a larger electrical load, exterior walls exposed to the weather and more plumbing across a bigger floor plan. Small problems left unchecked tend to grow. A slow AC leak can stain a ceiling, and exterior paint left too long can let moisture into the render underneath.",
        "Villa maintenance covers several trades at once, so our [[AC Maintenance & Repair|/services/ac-maintenance-repair]] team is often the starting point for a wider inspection that picks up electrical, plumbing and painting needs on the same visit. Villa owners who want scheduled visits rather than reacting to problems as they appear should consider a [[maintenance contract|/maintenance-contracts]].",
        "Villas often have more than one [[water heater|/services/water-heater]] across different wings, so we usually check these units on the same villa maintenance visit as the AC and electrical work rather than as a separate call-out.",
        "Villa maintenance in Dubai usually follows one of two patterns: one-off visits to fix a specific fault, or a regular schedule that covers AC, plumbing, electrical and painting and catches problems before they become repairs. Landlords and owners with several villas tend to prefer a schedule. Owners of a single home often start with a one-off visit and add scheduled checks later.",
        "Home maintenance matters even more for larger and luxury villas: bigger floor plans mean more AC units, more plumbing runs and more finishes to protect. We schedule visits around your household, protect floors and furniture throughout, and keep a record of the work, so a high-specification villa stays in the condition it was handed over in.",
        "Our [[villa maintenance checklist for Dubai|/blog/villa-maintenance-checklist-dubai]] lists what to check every month, every season and every year.",
        "Thinking about a yearly plan? Our guide to [[annual maintenance contracts in Dubai|/blog/annual-maintenance-contract-dubai]] explains what a contract should include and the red flags to avoid.",
        "Looking after an apartment instead of a villa? See our [[apartment maintenance|/services/apartment-maintenance]] page for tenants, owners and landlords.",
        "For leaks, blocked drains and fittings in a villa, see our [[plumbing services|/services/plumbing]] page.",
      ],
    },
  },
  {
    slug: "apartment-maintenance",
    category: "property",
    title: "Apartment Maintenance",
    seoTitle: "Apartment Maintenance Services",
    pageSeoTitle: "Apartment Maintenance & Repair Services",
    shortTitle: "Apartment Maintenance",
    tagline: "Reliable upkeep for apartments and tenants",
    ctaHeading: "Ready to Maintain Your Apartment?",
    description:
      "Technical maintenance and repair services designed for apartments, tailored to tenants, owners and property managers.",
    overview:
      "Apartment maintenance often needs to work around tenants, building management access rules and, in many cases, an owner who isn't in the country. We handle AC servicing, plumbing, electrical work, painting and general repairs for apartments, coordinating access and providing clear updates so owners abroad can approve work with confidence. Whether it's a single repair or preparing a unit for a new tenant, we manage the details.",
    icon: Building,
    image: images.services["apartment-maintenance"],
    heroImage: images.services["apartment-maintenance"],
    problems: [
      "AC, plumbing or electrical issues in a rented apartment",
      "Owners needing repairs handled remotely",
      "Preparing an apartment for a new tenant",
      "General wear and tear from daily use",
      "Coordinating access with building management",
    ],
    included: [
      "AC servicing and repairs",
      "Plumbing and electrical maintenance",
      "Painting and touch-ups",
      "Carpentry and fixture repairs",
      "Move-in / move-out condition checks",
      "Coordination with building management where required",
    ],
    benefits: [
      { title: "Tenant Friendly", description: "Clear scheduling that respects the tenant's time and privacy.", icon: Smile },
      { title: "Remote-Owner Support", description: "Owners abroad can request work and approve quotations remotely.", icon: Globe },
      { title: "Building Compliant", description: "We coordinate access and permits with building management when needed.", icon: Building2 },
    ],
    approach: [
      "We coordinate directly with building management where access is needed.",
      "Owners abroad receive photo updates before and after the work.",
      "Visits are scheduled to respect tenants' time and privacy.",
      "We handle small repairs without a separate call-out.",
    ],
    subServices: [
      { title: "Apartment AC Servicing", description: "Regular AC servicing suited to apartment living.", image: images.subServices["apartment-maintenance"][0] },
      { title: "Apartment Plumbing & Electrical", description: "Plumbing and electrical repairs for apartment units.", image: images.subServices["apartment-maintenance"][1] },
      { title: "Tenant Handover Checks", description: "Condition checks and repairs before a new tenant moves in.", image: images.subServices["apartment-maintenance"][2] },
      { title: "Remote Owner Coordination", description: "Inspections and updates for owners managing property from abroad.", image: images.subServices["apartment-maintenance"][3] },
    ],
    process: serviceProcess["apartment-maintenance"],
    faqs: [
      {
        question: "Do you provide apartment building maintenance and repair services in Dubai?",
        answer:
          "Yes. Our apartment maintenance and repair services across Dubai cover AC servicing and repairs, plumbing and electrical maintenance, painting and touch-ups, and carpentry and fixture repairs, plus move-in and move-out condition checks. We work with owners, landlords and tenants, and coordinate access with building management where required.",
      },
      {
        question: "Can you coordinate access with my building's management?",
        answer:
          "Yes, we can liaise with building management or facilities teams to arrange access and any required permits.",
      },
      {
        question: "I live outside the UAE — can you manage repairs on my behalf?",
        answer:
          "Yes, we regularly support owners abroad by inspecting, quoting and completing work with photo updates.",
      },
      {
        question: "Do you handle small repairs, not just large jobs?",
        answer:
          "Yes, we take on both small individual repairs and larger, multi-trade maintenance work.",
      },
      {
        question: "Can you liaise directly with my tenant?",
        answer:
          "Yes, we can coordinate scheduling directly with a tenant on your behalf.",
      },
      {
        question: "Do you charge a call-out fee?",
        answer:
          "We confirm the price in your quotation before any work begins.",
      },
      {
        question: "Do you offer a handyman for apartment repairs?",
        answer:
          "Yes. Our apartment maintenance service handles small apartment repairs such as fixtures, doors, leaks and sockets, so you don't need a separate handyman for each task.",
      },
      {
        question: "Do you maintain luxury apartments?",
        answer:
          "Yes, we look after apartments of every specification, including premium units where finish quality matters, with protected floors and furniture, careful workmanship and coordination with building management.",
      },
      {
        question: "Do you offer general home maintenance for apartments?",
        answer:
          "Yes. Our apartment maintenance service handles general home maintenance: AC, plumbing, electrical, painting and small repairs.",
      },
      {
        question: "Who pays for apartment repairs in Dubai, the tenant or the landlord?",
        answer:
          "It depends on the tenancy contract. Landlords usually cover major repairs such as AC, plumbing, electrical and structural issues, while tenants often handle minor upkeep like light bulbs and small blockages. Check your contract — we can quote the work and send the invoice to whichever party is responsible.",
      },
      {
        question: "How much do apartment repair services cost in Dubai?",
        answer:
          "It depends on the job and the parts needed. We confirm the price before any work starts, and we can group several small repairs into one visit to keep the cost down.",
      },
      {
        question: "What are the most common apartment maintenance problems in Dubai?",
        answer:
          "AC faults are the most common, followed by water leaks and burst pipes, blocked drains, electrical faults and water heater issues. Our apartment maintenance service covers all of them from one team.",
      },
      {
        question: "Do you maintain apartments on district cooling?",
        answer:
          "Yes. In district-cooled towers the AC in your apartment is a fan coil unit fed with chilled water from the building. We clean and repair the fan coil unit, its thermostat and its drain inside the apartment, and if the fault is the building's chilled water supply we tell you, so you can raise it with building management.",
      },
      {
        question: "Can you handle apartment building maintenance as well as individual units?",
        answer:
          "We focus on individual apartments for tenants, owners and landlords. For building-wide work and common areas, see our [[commercial property maintenance|/services/commercial-maintenance]] service or talk to us about a maintenance contract.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "plumbing", "water-heater", "electrical", "holiday-home-maintenance"],
    metaDescription:
      "Apartment maintenance and repair in Dubai for tenants, owners and landlords: AC, plumbing, electrical and handover repairs, incl. luxury apartments.",
    guide: {
      eyebrow: "Apartment Maintenance Guide",
      title: "Common Apartment Repairs in Dubai",
      description:
        "Surveys of Dubai tenants consistently put the same few problems at the top of the list. These are the apartment repairs we are called for most, and how we handle them.",
      items: [
        { title: "AC Not Cooling", text: "AC faults are the most common apartment complaint in Dubai. Many towers run on district cooling, so the fix is often the fan coil unit, thermostat, filters or drain line inside the apartment rather than a compressor. We service and repair both split units and fan coil units." },
        { title: "Leaks & Burst Pipes", text: "Leaking mixers, failed flexible hoses and pipe bursts behind kitchen and bathroom walls can damage the apartment below. We isolate the leak, repair it and check the surrounding area for hidden water damage." },
        { title: "Blocked Drains & Odours", text: "Slow basins, shower drains and kitchen sinks, plus sewage smells from dried-out traps, are common in older buildings. We clear the blockage properly rather than pushing it further down the line." },
        { title: "Electrical Faults", text: "We trace tripping breakers, dead sockets and failed lights back to the cause, whether a faulty appliance, a worn breaker or a loose connection at the distribution board." },
        { title: "Water Heater Problems", text: "No hot water, a leaking geyser or a heater tripping the power are usually an element, thermostat or valve fault. We repair or replace the unit, sized for the apartment." },
        { title: "Move-In & Move-Out Repairs", text: "Before handover, we repaint walls, fix fittings, service the AC and check plumbing and electrics, so tenants get their deposit back and landlords can re-let the unit without delay." },
      ],
    },
    quickAnswer:
      "Apartment maintenance in Dubai is the upkeep and repair of an apartment's AC, plumbing, electrics, painting and fittings, arranged around building rules and tenants. Top Tier Technical Services handles it for tenants, owners and landlords, including owners abroad, with one team, access coordinated with building management and a written quotation before work starts.",
    extraSections: [
      {
        title: "Apartment Maintenance for Every Situation",
        paragraphs: [
          "Who asks for the repair changes how we handle it. Here is how we work with each, so the job fits your situation and not just the fault.",
        ],
        points: [
          { title: "Tenants", text: "Repairs booked around your day, with clear timing and respect for your privacy. We can send the invoice to whoever is responsible under the tenancy contract.", icon: Users },
          { title: "Owners Abroad", text: "We inspect, quote and complete the work with photo updates, so you can approve it remotely.", icon: Globe },
          { title: "Landlords Between Tenants", text: "Condition checks, repairs and repainting so the unit can be re-let without delay.", icon: Home },
          { title: "Property Managers", text: "Several units, one team and one point of contact, with visits grouped to keep access requests down.", icon: Building2 },
        ],
        images: [
          { src: workPhotos.thermostatSwitch, alt: "Digital thermostat mounted on a wall next to a light switch in an apartment" },
          { src: workPhotos.bathroomFitOut, alt: "Bathroom with a toilet, bidet spray and shower fitted" },
        ],
      },
      {
        title: "Before the Technician Arrives: Building Rules",
        paragraphs: [
          "Most apartment towers have rules for contractors, and finding them out first avoids a wasted visit. We coordinate these with building management for you, but it helps to know what to expect.",
        ],
        points: [
          { title: "Access and Registration", text: "Many towers ask contractors to register with building management before they come in.", icon: Building2 },
          { title: "Working Hours", text: "Buildings often set the hours when contractors may carry out repairs and noisy work.", icon: Clock3 },
          { title: "Permits for Larger Jobs", text: "Bigger jobs, such as repainting or fit-out work, may need approval from the building before they start.", icon: FileText },
          { title: "Lift and Parking", text: "Tell us if you need to book a service lift or visitor parking, so we arrive with the right access.", icon: PhoneCall },
        ],
      },
      {
        title: "Apartment Maintenance Across Dubai's Communities",
        paragraphs: [
          "Apartment maintenance changes from one Dubai community to the next, because the buildings, their age and their AC systems differ. These are the patterns we see most, with a local page for each.",
          "In the district-cooled towers of [[Dubai Marina|/services/apartment-maintenance/dubai-marina]], [[JLT|/services/apartment-maintenance/jumeirah-lake-towers]] and [[Business Bay|/services/apartment-maintenance/business-bay]], the AC in each flat is a fan coil unit served by the building's chilled water, so most cooling faults sit in the unit, its thermostat or its drain. Contractors register with building management first, and visits run within the tower's working hours.",
          "Older low-rise buildings in [[Al Barsha|/services/apartment-maintenance/al-barsha]] usually have split AC units and fittings that have seen several tenancies, so dripping mixers, slow drains and worn door hardware are the common calls. In newer buildings in [[JVC|/services/apartment-maintenance/jumeirah-village-circle]] and [[DAMAC Hills|/services/apartment-maintenance/damac-hills]], handover snagging comes first: sealant gaps, doors that rub and AC units that were never commissioned properly, and some defects may still be under the developer's warranty.",
        ],
      },
      {
        title: "Apartment Maintenance Checklist",
        paragraphs: [
          "Small checks catch most apartment faults early. This is a typical routine for a Dubai apartment. Adjust it to the age of the unit and how often someone lives there.",
        ],
        table: {
          caption: "Typical apartment maintenance routine in Dubai",
          headers: ["Area", "Typical frequency", "What to check"],
          rows: [
            ["AC filters", "Monthly", "Clean or replace dirty filters so airflow stays strong"],
            ["AC servicing", "Every 3 to 4 months", "Coils, drain, gas pressure and fan or fan coil unit"],
            ["Water heater", "Once a year", "Heating element, thermostat and relief valve"],
            ["Plumbing and drains", "Twice a year", "Taps, hoses under sinks, drains and signs of damp"],
            ["Electrical", "Once a year", "Sockets, breakers and the distribution board"],
            ["Paint and sealant", "When marks or gaps appear", "Scuffs, damp patches and cracked sealant around baths and sinks"],
          ],
        },
      },
    ],
    seoSection: {
      title: "Apartment Maintenance for Tenants, Owners and Landlords",
      paragraphs: [
        "Apartments come with their own maintenance pattern — shared building systems, stricter management rules around access and contractors, and a turnover cycle between tenants that needs to happen quickly. AC servicing and plumbing repairs make up the bulk of day-to-day requests, while a full inspection between tenancies helps catch anything a departing tenant didn't report.",
        "Owners who manage apartments remotely often need a fast turnaround, so we coordinate directly with property managers. We can handle [[Plumbing Works|/services/plumbing]] alongside AC and electrical checks in a single visit, which keeps access requests to a minimum. If you manage several units, [[get in touch|/contact]] to discuss recurring cover across your portfolio.",
        "Inconsistent hot water is one of the most common tenant complaints we attend. That is why we handle [[water heater|/services/water-heater]] repairs and replacements as a standard part of apartment maintenance, not as a separate request.",
        "Moving in? Use our [[apartment handover checklist|/blog/apartment-handover-checklist-dubai]] to inspect the property room by room and record defects before you sign anything off.",
      ],
    },
  },
  {
    slug: "commercial-maintenance",
    category: "property",
    title: "Commercial Maintenance",
    seoTitle: "Commercial Property Maintenance",
    pageSeoTitle: "Commercial Property Maintenance Services",
    shortTitle: "Commercial Maintenance",
    tagline: "Keep your business running without interruption",
    ctaHeading: "Ready to Maintain Your Business?",
    description:
      "Technical maintenance for offices, retail units and commercial properties, scheduled to minimise disruption to your business.",
    overview:
      "Maintenance problems in an office or retail space need fixing without disrupting the business. We provide commercial property maintenance in Dubai, UAE: AC, electrical, plumbing and general maintenance for offices, shops and commercial properties. We schedule work outside business hours where needed and coordinate across several units or floors, so the property keeps running while we work.",
    icon: Briefcase,
    image: images.services["commercial-maintenance"],
    heroImage: images.services["commercial-maintenance"],
    problems: [
      "AC or electrical issues affecting staff or customers",
      "Maintenance needing to happen outside business hours",
      "Multiple units or floors requiring coordinated upkeep",
      "Fit-out or refresh works for a commercial space",
      "No dedicated maintenance provider on call",
    ],
    included: [
      "Commercial AC, electrical and plumbing maintenance",
      "Office and retail fit-out support",
      "Painting and general repairs",
      "Scheduled maintenance visits",
      "Out-of-hours work where required",
      "Multi-unit and multi-floor coordination",
    ],
    benefits: [
      { title: "Minimal Disruption", description: "Work scheduled around your operating hours wherever possible.", icon: Clock3 },
      { title: "Dedicated Support", description: "A consistent team that understands your property over time.", icon: Headphones },
      { title: "Scales With You", description: "From a single office to multiple units, the same team can support your growth.", icon: TrendingUp },
    ],
    approach: [
      "We can schedule work outside business hours so it doesn't disrupt staff or customers.",
      "One team coordinates the work across several units or floors.",
      "We keep a maintenance history so recurring issues are easy to track.",
      "Response priorities are agreed with you in advance, not decided on the day.",
    ],
    subServices: [
      { title: "Office AC & Electrical Maintenance", description: "Keeping office cooling and electrical systems running reliably.", image: images.subServices["commercial-maintenance"][0] },
      { title: "Workspace & IT Equipment Care", description: "Keeping desks, workstations and office IT equipment running smoothly.", image: images.subServices["commercial-maintenance"][1] },
      { title: "Out-of-Hours Scheduled Work", description: "Work scheduled outside business hours to avoid disruption.", image: images.subServices["commercial-maintenance"][2] },
      { title: "Multi-Floor Coordination", description: "Coordinated maintenance across multiple floors or units.", image: images.subServices["commercial-maintenance"][3] },
    ],
    process: serviceProcess["commercial-maintenance"],
    faqs: [
      {
        question: "What does commercial maintenance in Dubai include?",
        answer:
          "Commercial maintenance keeps the systems and finishes of an office, shop or business unit working: AC, electrical and plumbing upkeep, painting and general repairs. We carry it out on scheduled visits, work outside business hours where needed and coordinate across several units and floors, so the work disrupts the business as little as possible.",
      },
      {
        question: "Who can handle maintenance for large commercial properties in Dubai?",
        answer:
          "We provide commercial maintenance for offices, retail units and larger multi-floor properties: AC, electrical and plumbing maintenance, painting and general repairs on scheduled visits, out-of-hours work where needed, and coordination across several units and floors. Tell us the size of the property and the systems involved, and we will propose a visit schedule.",
      },
      {
        question: "What should I look for in a company that manages large-scale commercial property maintenance?",
        answer:
          "Look for a provider that can cover AC, electrical and plumbing under one team, schedule visits outside business hours, coordinate across several units or floors, agree response priorities in advance, keep a maintenance history so recurring faults show up, and issue one invoice for several properties. These are the points we build our commercial maintenance around, so ask any provider you compare, including us, to confirm each of them in writing.",
      },
      {
        question: "Can maintenance be scheduled outside business hours?",
        answer:
          "Yes, we can arrange evening or weekend visits for commercial properties to minimise disruption to your operations.",
      },
      {
        question: "Do you support multi-unit or multi-floor properties?",
        answer:
          "Yes, we coordinate maintenance across multiple units or floors for landlords, property managers and businesses.",
      },
      {
        question: "Can you provide a maintenance contract for our office?",
        answer:
          "Yes, see our Maintenance Contracts page or contact us to discuss a scheduled plan for your commercial property.",
      },
      {
        question: "Can you provide a single invoice for multiple properties?",
        answer:
          "Yes, this can be arranged for landlords or businesses managing multiple units — ask us when requesting a quote.",
      },
      {
        question: "Do you offer priority response for contract clients?",
        answer:
          "Yes, properties under a maintenance contract typically receive faster response times.",
      },
      {
        question: "Do you provide commercial unit maintenance for a single shop or office?",
        answer:
          "Yes, commercial unit maintenance is available for a single office or retail unit as well as multi-floor buildings — no minimum portfolio size required.",
      },
      {
        question: "What does your commercial property maintenance service cover?",
        answer:
          "Our commercial property maintenance in Dubai, UAE covers AC, electrical and plumbing upkeep, painting and general repairs for offices, retail units and business premises, either as one-off call-outs or on a scheduled plan.",
      },
      {
        question: "What is planned preventive maintenance (PPM) for commercial properties?",
        answer:
          "PPM means servicing AC, electrical and plumbing systems on a fixed schedule instead of waiting for them to fail. For offices and retail units it reduces breakdowns during trading hours and keeps a clear service record for landlords and property managers.",
      },
      {
        question: "Which commercial properties do you maintain in Dubai?",
        answer:
          "We maintain offices, retail units, showrooms and other business premises across Dubai, including towers and mixed-use buildings in areas such as Business Bay, Downtown Dubai and Dubai Marina.",
      },
    ],
    relatedSlugs: ["electrical", "ac-maintenance-repair", "renovation-fit-out"],
    metaDescription:
      "Commercial property maintenance services in Dubai for offices, retail units and business premises: AC, electrical, plumbing, painting and planned visits.",
    guide: {
      eyebrow: "Commercial Maintenance Guide",
      title: "Commercial Property Maintenance Services in Dubai",
      description:
        "What a maintenance arrangement covers for offices, retail units and multi-tenant buildings, and how it keeps your business running.",
      items: [
        {
          title: "Offices & Business Centres",
          text: "AC, lighting, power and washroom upkeep so workspaces stay comfortable and productive, with AC servicing scheduled before the summer peak rather than during it.",
        },
        {
          title: "Retail Units & Showrooms",
          text: "Lighting, display power, flooring and finishes kept to a customer-facing standard, with work done before opening or after closing so trading isn't interrupted.",
        },
        {
          title: "Multi-Unit & Multi-Floor Buildings",
          text: "One team and one maintenance history across every unit or floor, which suits landlords and property managers. Consolidated invoicing can be arranged.",
        },
        {
          title: "Planned Preventive Maintenance",
          text: "Scheduled AC servicing, electrical checks and plumbing inspections that catch faults early, before they turn into downtime during business hours.",
        },
        {
          title: "Reactive Repairs",
          text: "Call-outs for breakdowns such as tripping breakers, AC failures and leaks, with priority response for properties on a maintenance contract.",
        },
        {
          title: "Tenant Handover & Refresh Works",
          text: "Painting, partitions, carpentry and repairs between tenancies or during a refit, coordinated by the same team that maintains the property.",
        },
      ],
    },
    quickAnswer:
      "Commercial maintenance in Dubai is the upkeep and repair of an office, shop or business unit's AC, electrical, plumbing, painting and fittings, planned so the business keeps running. Top Tier Technical Services does it as scheduled visits or call-outs, outside business hours where needed, with one team across every unit or floor.",
    extraSections: [
      {
        title: "Commercial Building Maintenance for Every Type of Premises",
        paragraphs: [
          "An office, a shop and a multi-floor building each fail in different ways, and each has different times when work can happen. We plan the arrangement around the premises, not the other way around.",
        ],
        points: [
          { title: "Offices and Business Centres", text: "AC, lighting, power and washrooms kept running so staff stay comfortable, with servicing planned before the summer peak.", icon: Briefcase },
          { title: "Retail Units and Showrooms", text: "Lighting, display power and finishes kept to a customer-facing standard, with work done before opening or after closing.", icon: Building },
          { title: "Multi-Unit and Multi-Floor Buildings", text: "One team and one maintenance history across every unit or floor, with consolidated invoicing available.", icon: Building2 },
          { title: "A Single Shop or Office", text: "No minimum portfolio size. A single unit can have the same planned service as a larger property.", icon: Home },
        ],
        images: [
          { src: workPhotos.trackLights, alt: "Office with black track lighting along the ceiling and floor outlet boxes" },
          { src: workPhotos.dbWiring, alt: "Open electrical distribution board with colour-coded wiring and breakers" },
        ],
      },
      {
        title: "Working Around Your Business Hours",
        paragraphs: [
          "Downtime costs a business more than a home, so when we do the work matters as much as what we do. These are the arrangements we use most often, agreed with you before the first visit.",
        ],
        points: [
          { title: "Before Opening", text: "Early visits to finish routine jobs before staff or customers arrive.", icon: Clock3 },
          { title: "After Closing and Weekends", text: "Evening or weekend visits for work that cannot happen while the premises are in use.", icon: Timer },
          { title: "Building Management Coordination", text: "We coordinate access with the landlord or building management where the building has rules for contractors.", icon: FileText },
          { title: "One Point of Contact", text: "A consistent team and a maintenance history, so recurring faults are easy to spot.", icon: Headphones },
        ],
      },
      {
        title: "Planned Preventive Maintenance Schedule",
        paragraphs: [
          "Planned preventive maintenance, or PPM, means servicing systems on a fixed schedule instead of waiting for them to fail. This is a typical outline for an office or retail unit. The right frequencies depend on the premises, how many hours it trades and the age of the equipment.",
        ],
        table: {
          caption: "Typical planned preventive maintenance schedule for a Dubai office or retail unit",
          headers: ["System", "Typical frequency", "What is checked"],
          rows: [
            ["AC units", "Every 3 to 4 months, with a service before summer", "Filters, coils, drains, gas pressure and thermostats"],
            ["Electrical distribution board", "Once a year", "Breakers, wiring condition and loose connections"],
            ["Lighting and sockets", "Twice a year", "Failed lamps, loose fittings and faulty sockets"],
            ["Plumbing and washrooms", "Twice a year", "Taps, drains, flushing and signs of leaks"],
            ["Water heaters", "Once a year", "Element, thermostat and relief valve"],
            ["Paint and finishes", "As wear appears", "Scuffs, damaged walls, ceilings and flooring edges"],
          ],
        },
      },
    ],
    seoSection: {
      title: "Technical Maintenance for Dubai Offices and Retail Units",
      paragraphs: [
        "Commercial properties have less tolerance for downtime than a home — a broken AC unit or electrical fault during business hours affects staff and customers, not just comfort. Offices and retail units also tend to have more complex electrical loads and higher footfall wear on fittings, finishes and flooring than residential properties.",
        "We work around business hours where possible to minimise disruption, and our [[Electrical Works|/services/electrical]] team is often the first call for commercial clients dealing with tripping breakers or lighting faults. For businesses that can't afford unplanned downtime, a [[maintenance contract|/maintenance-contracts]] gives priority response times and scheduled checks across AC, electrical and plumbing systems.",
        "Commercial property maintenance in Dubai, UAE usually works best as a planned arrangement rather than emergency call-outs. Scheduled AC servicing and electrical checks catch faults before they affect opening hours, and one team covering every unit or floor keeps a clear maintenance history for landlords and property managers.",
        "Our [[plumbing team|/services/plumbing]] handles washroom plumbing for offices and shops, with visits outside business hours where needed.",
        "Our [[carpentry team|/services/carpentry]] handles partitions, shelving and door fixes for offices and shops, scheduled around business hours.",
        "Offices in a building cooled by a central chiller have two parts to maintain: the fan coil units in each office, which we service, and the chiller plant that supplies them. Our dedicated AC brand, run by the same Top Tier team, covers the plant through its [[chiller maintenance service in Dubai|https://acexpertsdubai.com/services/chiller-maintenance-dubai]], including maintenance contracts for building owners and property managers.",
      ],
    },
  },
  {
    slug: "handyman",
    category: "trade",
    title: "Handyman Services",
    shortTitle: "Handyman Services",
    seoTitle: "Handyman Services",
    tagline: "One reliable handyman for every small job at home",
    ctaHeading: "Need a Handyman Today?",
    description:
      "Handyman services for homes and offices: fixing doors, sockets, leaks, shelves and fittings, assembling furniture and touching up paint.",
    overview:
      "A handyman is a skilled all-round technician who takes care of the small repair and fixing jobs around a home or office, so you don't have to book a separate specialist for each one. Our handyman service in Dubai covers door and handle repairs, shelf and TV mounting, furniture assembly, dripping taps and mixers, sockets and light fittings, sealing and paint touch-ups. If a job needs a specialist trade, the same team takes it on, so you keep one point of contact. Send us a photo on WhatsApp and we will tell you what the job involves and quote before we visit.",
    icon: Hammer,
    image: images.services["carpentry"],
    heroImage: images.services["carpentry"],
    problems: [
      "A list of small jobs that never get done",
      "Doors, handles or hinges that are loose or broken",
      "Shelves, mirrors or a TV that need fixing to the wall",
      "Flat-pack furniture that needs assembling",
      "A dripping tap, a loose socket or a flickering light",
    ],
    included: [
      "Door, handle, lock and hinge repairs",
      "Shelf, mirror and TV mounting on the wall",
      "Furniture assembly (beds, wardrobes, desks, flat-pack units)",
      "Tap, mixer and toilet fitting repairs",
      "Socket, switch and light fitting replacement",
      "Sealing, wall hole filling and paint touch-ups",
    ],
    benefits: [
      { title: "One Visit, Many Jobs", description: "A list of small jobs can usually be completed in a single visit.", icon: CheckCircle2 },
      { title: "Skilled Technicians", description: "Experienced hands for carpentry, plumbing and electrical basics.", icon: Users },
      { title: "Clear Quotes", description: "We confirm the scope and price before any work starts.", icon: FileText },
    ],
    approach: [
      "We ask for photos first, so we arrive with the right tools and parts.",
      "We group small jobs into one visit instead of several call-outs.",
      "We protect floors and furniture, and we clean up when we finish.",
      "If a job needs a specialist, the same team handles it so you don't start again.",
    ],
    subServices: [
      { title: "Door & Fittings Repair", description: "Hinges, locks, handles and doors that stick or won't close.", image: images.subServices["carpentry"][0] },
      { title: "Furniture Assembly", description: "Beds, wardrobes and desks assembled and fixed to the wall where needed.", image: images.subServices["carpentry"][1] },
      { title: "Small Plumbing Fixes", description: "Dripping taps, loose mixers and toilet fittings repaired.", image: images.subServices["plumbing"][0] },
      { title: "Sockets & Lights", description: "Worn sockets, switches and light fittings replaced safely.", image: images.subServices["electrical"][0] },
    ],
    process: serviceProcess["handyman"],
    faqs: [
      {
        question: "What does a handyman do in Dubai?",
        answer:
          "A handyman handles the small repair and fixing jobs around a property: doors and handles, shelves and wall mounting, furniture assembly, minor plumbing and electrical fixes, sealing and paint touch-ups. The relevant trade takes on larger or specialist work, such as rewiring or a full repaint.",
      },
      {
        question: "Can I book a handyman for a single small job?",
        answer:
          "Yes. Single jobs are fine, and it usually saves you time to send a short list so we can complete several in one visit. Send photos on WhatsApp and we will quote before we visit.",
      },
      {
        question: "Can your handyman fix plumbing and electrical problems?",
        answer:
          "For basic jobs such as a dripping tap, a loose mixer, a worn socket or a light fitting, yes. For anything larger, such as burst pipes, rewiring or a distribution board, the job goes to our plumbing or electrical team under the same booking.",
      },
      {
        question: "Can one handyman visit cover carpentry, painting and plumbing jobs?",
        answer:
          "Yes, for small jobs. Send us the list, such as a sticking door, a wall touch-up, a dripping tap and a shelf to fix, and we plan one visit for all of it. Larger work, such as a full repaint or new plumbing, goes to our painting, carpentry or plumbing team under the same booking.",
      },
      {
        question: "Do you assemble furniture and mount TVs and shelves?",
        answer:
          "Yes. We assemble beds, wardrobes, desks and other flat-pack furniture, and fix shelves, mirrors, TVs and tall units securely to the wall.",
      },
      {
        question: "How much does a handyman cost in Dubai?",
        answer:
          "It depends on the job, the number of tasks and any parts needed. We confirm the price before any work starts, and grouping small jobs into one visit helps keep the cost down.",
      },
      {
        question: "Do you offer a handyman for apartments, villas and offices?",
        answer:
          "Yes. We work in apartments, villas and offices across Dubai, and we can coordinate access with building management where it is needed.",
      },
      {
        question: "Can you do regular handyman visits for a property I rent out?",
        answer:
          "Yes. Landlords and property managers can book regular visits or add small repairs to a maintenance contract. See our Maintenance Contracts page for details.",
      },
      {
        question: "Can a handyman hang curtains, blinds and TVs?",
        answer:
          "Yes. A handyman visit can mount TVs, shelves and mirrors and fit curtain rails, as long as the wall can take the load. For full curtain and blind installation across a home, see our [[curtains and blinds|/services/curtains-blinds]] service.",
      },
    ],
    relatedSlugs: ["carpentry", "plumbing", "electrical", "ceiling-access-panels"],
    metaDescription:
      "Handyman services in Dubai for homes and offices: door repairs, furniture assembly, wall mounting, small plumbing and electrical fixes. Free quotes.",
    guide: {
      eyebrow: "Handyman Guide",
      title: "What a Handyman Can Fix in Your Dubai Home or Office",
      description: "The jobs a handyman can take care of in one visit, and when a specialist is the better choice.",
      items: [
        {
          title: "Doors, Handles & Hinges",
          text: "Doors that stick, sag or won't latch are usually down to loose or worn hinges, a frame that has moved or a door that has swollen. A handyman can adjust, plane or rehang them and replace handles and locks.",
        },
        {
          title: "Shelves, Mirrors & TVs",
          text: "Anything heavy needs the right fixings for the wall type. We fix shelves, mirrors, TVs and tall furniture securely so they don't come loose.",
        },
        {
          title: "Furniture Assembly",
          text: "Beds, wardrobes, desks and other flat-pack furniture assembled properly, with tall units fixed to the wall where needed for safety.",
        },
        {
          title: "Taps, Mixers & Toilets",
          text: "A dripping tap or a loose mixer is often a quick repair. Bigger leaks and burst pipes are passed to our plumbing team under the same booking.",
        },
        {
          title: "Sockets, Switches & Lights",
          text: "We can safely replace worn, loose or dead sockets, switches and light fittings. Anything involving the distribution board or rewiring goes to our electricians.",
        },
        {
          title: "Sealing & Touch-Ups",
          text: "Filling small holes, resealing around sinks and baths and touching up paint after other work, so the finished job looks tidy.",
        },
      ],
    },
    seoSection: {
      title: "A Handyman for Homes and Offices in Dubai",
      paragraphs: [
        "Most homes have a list of small jobs that don't justify a specialist but add up if left. A handyman visit clears that list in one go: a door that won't close, a shelf waiting to go up, a leaking tap and a flat-pack wardrobe still in its box.",
        "As a full maintenance company, we back our handyman with specialist trades. If a small fix turns out to be bigger, our [[Plumbing Works|/services/plumbing]], [[Electrical Works|/services/electrical]] or [[Carpentry Works|/services/carpentry]] teams take it on, so you don't start again with a new contractor.",
        "Landlords and property managers can also add regular handyman visits to a [[maintenance contract|/maintenance-contracts]], or look at our [[apartment maintenance|/services/apartment-maintenance]] and [[villa maintenance|/services/villa-maintenance]] services for ongoing cover.",
        "Not sure who to hire? Our guide to [[choosing a reliable handyman in Dubai|/blog/how-to-choose-handyman-dubai]] explains how to check a licence, what to ask and which jobs need a specialist.",
        "Our handyman team handles small fittings, while heaters that need repair or replacement go to our [[water heater service|/services/water-heater]].",
        "Offices and shops that want regular small repairs handled can add them to a [[commercial maintenance|/services/commercial-maintenance]] plan.",
        "Small ceiling jobs, such as a hatch for a valve or a damaged panel, are covered by our [[ceiling access panels|/services/ceiling-access-panels]] service.",
      ],
    },
  },
  {
    slug: "property-maintenance",
    category: "property",
    title: "Property Maintenance",
    shortTitle: "Property Maintenance",
    seoTitle: "Property Maintenance Services",
    // The homepage targets "property maintenance Dubai"; this page is about planned upkeep
    // for owners and landlords, so the two don't compete for the same search.
    pageSeoTitle: "Property Maintenance Plans for Owners & Landlords",
    metaTitle: "Property Maintenance Plans in Dubai for Landlords",
    tagline: "One team for every maintenance need across your property",
    ctaHeading: "Ready to Maintain Your Property?",
    description:
      "Property maintenance in Dubai for villas, apartments and commercial units: AC, plumbing, electrical, painting and repairs from one team.",
    overview:
      "Property maintenance keeps a building's systems and finishes in working order, so you fix small faults before they become expensive. In Dubai, that mostly means AC, plumbing, electrics, water heaters, paintwork and general repairs. One licensed team looks after villas, apartments, offices and commercial properties, either on one-off visits or on a planned schedule. Owners, landlords and tenants get a single point of contact for whatever comes up.",
    icon: Building2,
    image: images.services["villa-maintenance"],
    heroImage: images.services["villa-maintenance"],
    problems: [
      "Maintenance handled by several different contractors",
      "Faults fixed only after they have caused damage",
      "AC, plumbing or electrical issues across a larger property",
      "Landlords managing several units without one provider",
      "No record of what has been serviced or repaired",
    ],
    included: [
      "AC servicing and repair",
      "Plumbing, leak and water heater checks",
      "Electrical checks and repairs",
      "Painting touch-ups and repainting",
      "Carpentry and general repairs",
      "Scheduled visits or one-off call-outs",
    ],
    benefits: [
      { title: "One Provider", description: "AC, plumbing, electrical and finishing work from a single team.", icon: Users },
      { title: "Fewer Breakdowns", description: "Preventive servicing catches small issues before they become costly repairs.", icon: ShieldCheck },
      { title: "Clear Records", description: "We keep a record of what has been done so recurring problems are easy to spot.", icon: FileText },
    ],
    approach: [
      "We agree the scope and pricing before any work starts.",
      "We plan preventive visits around your property and your schedule.",
      "We flag recurring issues so you can decide on a longer-term fix.",
      "You deal with one point of contact, not separate contractors.",
    ],
    subServices: [
      { title: "Villa Maintenance", description: "AC, plumbing, electrical and painting care for villas of every size.", image: images.subServices["villa-maintenance"][0] },
      { title: "Apartment Maintenance", description: "Reliable upkeep for apartments, tenants and landlords.", image: images.subServices["apartment-maintenance"][0] },
      { title: "Commercial Maintenance", description: "Planned maintenance for offices, shops and commercial units.", image: images.subServices["commercial-maintenance"][0] },
      { title: "Maintenance Contracts", description: "Scheduled visits with priority response for contract holders.", image: images.subServices["villa-maintenance"][1] },
    ],
    process: serviceProcess["property-maintenance"],
    faqs: [
      {
        question: "What is property maintenance?",
        answer:
          "Property maintenance is the regular upkeep and repair of a building's systems and finishes, such as AC, plumbing, electrics, water heaters and paintwork. It catches faults early and keeps the property in good condition.",
      },
      {
        question: "What does a property maintenance company in Dubai cover?",
        answer:
          "Typically, AC servicing and repair, plumbing and leak repairs, electrical checks, water heater servicing, painting, carpentry and general repairs for villas, apartments and commercial units. One team covers all of these.",
      },
      {
        question: "Do you offer property maintenance for landlords with several units?",
        answer:
          "Yes. We work with landlords, property managers and real estate companies, coordinate visits across several units and keep a record of the work carried out.",
      },
      {
        question: "Can you fix plumbing, electrical and AC problems in one visit?",
        answer:
          "Yes. Tell us every problem when you book, with photos if you can, and we send the technicians needed for all of them on the same visit, so you deal with one team and one booking instead of three contractors.",
      },
      {
        question: "Is it better to book one-off visits or a maintenance contract?",
        answer:
          "A one-off visit fixes a specific fault. A contract suits owners and landlords who want regular checks so small issues are caught early, and contract holders typically get faster response times.",
      },
      {
        question: "How often should a villa or apartment be maintained in Dubai?",
        answer:
          "AC servicing is best every three to four months for units running most of the year, with plumbing, water heater and electrical checks once or twice a year. We can suggest a schedule after seeing the property.",
      },
      {
        question: "How much does property maintenance cost in Dubai?",
        answer:
          "It depends on the size of the property, the number of AC units, the services included and how often we visit. Our [[villa maintenance|/services/villa-maintenance]] page shows typical yearly contract prices by villa size, and pages such as [[plumbing|/services/plumbing]] and [[AC cleaning|/services/ac-cleaning]] list typical job prices in AED. We confirm the scope and price for your property in writing before work starts.",
      },
    ],
    relatedSlugs: ["villa-maintenance", "apartment-maintenance", "commercial-maintenance"],
    metaDescription:
      "Property maintenance in Dubai for villas, apartments and commercial units: AC, plumbing, electrical, painting and repairs from one licensed team.",
    seoSection: {
      title: "Property Maintenance for Dubai Villas, Apartments and Offices",
      paragraphs: [
        "Dubai's heat, dust and humidity are hard on buildings: AC units work almost all year, hard water scales plumbing and water heaters, and sun and sand wear exterior paint. Regular maintenance is the cheapest way to avoid emergency repairs.",
        "Choose the service that fits your property: [[villa maintenance|/services/villa-maintenance]], [[apartment maintenance|/services/apartment-maintenance]] or [[commercial property maintenance|/services/commercial-maintenance]]. For one-off jobs, our [[handyman service|/services/handyman]] covers small repairs and fittings.",
        "If you want visits on a plan, an [[annual maintenance contract|/maintenance-contracts]] puts AC, plumbing and electrical checks on a schedule, with priority response if something fails.",
        "For everything else we do, from AC and plumbing to painting and renovation, see our [[property maintenance and technical services in Dubai|/]].",
      ],
    },
  },
  {
    slug: "ac-cleaning",
    category: "trade",
    title: "AC Cleaning Services",
    shortTitle: "AC Cleaning",
    seoTitle: "AC Cleaning Services",
    areaSeoTitle: "AC Cleaning",
    tagline: "Cleaner air and stronger cooling from every AC unit",
    ctaHeading: "Ready for Cleaner Cooling?",
    description:
      "AC cleaning for split, ducted and central units in villas, apartments and offices: filters, coils, drain tray and blower cleaned and the drain cleared.",
    overview:
      "AC cleaning is a deep clean of the parts that collect dust inside an air conditioner: the filters, the indoor and outdoor coils, the drain tray and the blower. In Dubai, units run for most of the year in constant sand and dust. A proper clean every three to four months restores airflow, reduces odours and helps stop water leaking from the indoor unit. We clean split, ducted and central units in villas, apartments and offices, and clear the condensate drain on the same visit. Send us a photo of the unit on WhatsApp and we will confirm what the job involves before we visit.",
    icon: Wind,
    image: images.services["ac-cleaning"],
    heroImage: images.services["ac-cleaning"],
    problems: [
      "Musty or stale smell when the AC switches on",
      "Weak airflow or cooling that is slower than it used to be",
      "Dust blowing out of the vents",
      "Water leaking from the indoor unit",
      "A unit that has not been cleaned for a year or more",
    ],
    included: [
      "Cleaning of indoor filters, coils, blower and drain tray",
      "Cleaning of the outdoor condenser coil",
      "Clearing the condensate drain line",
      "Checks of airflow and cooling performance",
      "Cleaning of split, ducted and central units",
      "Multi-unit cleaning in a single visit",
    ],
    benefits: [
      { title: "Better Airflow", description: "Clean filters and coils let the unit move air properly again.", icon: Wind },
      { title: "Fewer Leaks", description: "A clear drain line and tray reduce water leaking from the indoor unit.", icon: Droplets },
      { title: "Fresher Air", description: "Less dust and fewer musty smells every time the AC runs.", icon: Sparkles },
    ],
    approach: [
      "We clean the whole unit, not just the filter you can see.",
      "The drain line is cleared on the same visit, since a blocked drain causes most leaks.",
      "We cover floors and furniture before we start, and we clean up afterwards.",
      "We tell you about any worn parts or low cooling we notice, before it gets worse.",
    ],
    subServices: [
      { title: "Split AC Cleaning", description: "Filters, coil, blower and drain tray of wall-mounted units.", image: images.subServices["ac-cleaning"][0] },
      { title: "Outdoor Unit Cleaning", description: "Condenser coil cleaned of sand, dust and leaves.", image: images.subServices["ac-cleaning"][1] },
      { title: "Ducted & Central AC Cleaning", description: "Units and grilles of ducted and central systems cleaned.", image: images.subServices["ac-cleaning"][2] },
      { title: "Drain Line Clearing", description: "Condensate drain flushed to stop leaks and overflow.", image: images.subServices["ac-cleaning"][3] },
    ],
    process: serviceProcess["ac-cleaning"],
    faqs: [
      {
        question: "What is included in AC cleaning?",
        answer:
          "AC cleaning covers the filters, indoor and outdoor coils, drain tray and blower, and clearing the condensate drain. For ducted systems we can also clean the grilles and, with our [[AC duct cleaning|/areas/ac-duct-cleaning-services-al-barari]] service, the ducts themselves.",
      },
      {
        question: "How often should I clean my AC in Dubai?",
        answer:
          "For units that run most of the year, a thorough clean every three to four months is a sensible schedule, because dust and sand clog filters and coils faster than in milder climates. You can rinse washable filters more often in summer.",
      },
      {
        question: "Is AC cleaning the same as an AC service?",
        answer:
          "Cleaning is part of a service. A service also checks refrigerant levels, electrical parts and cooling performance, and fixes faults. If your AC cools poorly, see our AC maintenance and repair service.",
      },
      {
        question: "Is AC cleaning the same as duct cleaning?",
        answer:
          "No. AC cleaning covers the unit itself. Duct cleaning covers the ductwork, grilles and diffusers that carry air to each room. Ducted systems usually need both.",
      },
      {
        question: "Can you clean several AC units in one visit?",
        answer:
          "Yes. We can clean every unit in a villa or several apartments in one visit, which suits landlords and owners with more than one property.",
      },
      {
        question: "Why does my AC smell musty or leak water?",
        answer:
          "A musty smell usually comes from dust and moisture on the coil and drain tray. Leaks are most often caused by a blocked condensate drain. A proper clean and drain flush usually fixes both.",
      },
      {
        question: "How much does AC cleaning cost in Dubai?",
        answer:
          "It depends on the number and type of units and how long they have gone without cleaning. We confirm the price before any work starts, and cleaning several units in one visit helps keep the cost down.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "ac-duct-cleaning", "ac-installation", "villa-maintenance"],
    metaDescription:
      "AC cleaning in Dubai for villas, apartments and offices: filters, coils, drain tray and blower cleaned and the drain cleared. Free quotes.",
    guide: {
      eyebrow: "AC Cleaning Guide",
      title: "What AC Cleaning Involves and When You Need It",
      description: "The signs your AC needs a clean, and what we do on a visit.",
      items: [
        {
          title: "Signs Your AC Needs Cleaning",
          text: "A musty smell when the AC starts, dust from the vents, weak airflow, longer cooling times and water dripping from the indoor unit are the most common signs.",
        },
        {
          title: "Filters and Coils",
          text: "Dust collects on the filter and then on the cooling coil, which cuts airflow and cooling. Cleaning both is the quickest way to restore performance.",
        },
        {
          title: "Drain Tray and Drain Line",
          text: "Moisture and dust form a slime that can block the drain. We clean the tray and flush the line so water drains away instead of overflowing.",
        },
        {
          title: "Outdoor Unit",
          text: "Sand and leaves on the outdoor coil stop it releasing heat. Cleaning the condenser helps the unit cool without working as hard.",
        },
      ],
    },
    seoSection: {
      title: "AC Cleaning for Dubai Homes and Offices",
      paragraphs: [
        "Dubai's dust and sand get into AC units quickly, so even a unit that still cools can be running dirty. A regular clean keeps the filters, coils and drain clear, which helps the AC cool properly and keeps the air fresher.",
        "If cleaning does not fix poor cooling, our [[AC maintenance & repair|/services/ac-maintenance-repair]] team can diagnose the fault, and we can also [[clean the ducts|/services/ac-duct-cleaning]] of ducted systems. Our [[AC installation|/services/ac-installation]] service covers new and replacement units.",
        "Landlords and property managers can add AC cleaning to a [[maintenance contract|/maintenance-contracts]], so every unit is cleaned on a schedule before the summer peak.",
        "Wondering whether to clean the vents or the ducts? Our guide to [[AC vents vs AC ducts|/blog/ac-vents-vs-ac-ducts-cleaning-dubai]] explains what you can wipe yourself and what needs a technician.",
        "Living in Jumeirah Village Circle? Our guide to [[AC cleaning in JVC|/blog/ac-cleaning-in-jvc-dubai]] covers what we clean in JVC apartments and townhouses, how often, and what to send us for a quote.",
      ],
    },
  },
  {
    slug: "ac-installation",
    category: "trade",
    title: "AC Installation Services",
    shortTitle: "AC Installation",
    seoTitle: "AC Installation & Replacement",
    pageSeoTitle: "AC Installation & Replacement",
    tagline: "New and replacement AC units fitted properly",
    ctaHeading: "Ready for a New AC?",
    description:
      "Supply and installation of new split AC units, and replacement of old units, with the old unit removed and disposed of responsibly.",
    overview:
      "AC installation is the supply and fitting of a new air conditioner, or the replacement of an old one. For a split unit this means mounting the indoor and outdoor units, running the pipework and drain, connecting power and testing the cooling. We install and replace split AC units in villas, apartments and offices across Dubai and remove the old unit and dispose of it responsibly. We confirm the position, pipe route and electrical needs before we quote, so the price reflects the actual job.",
    icon: Wind,
    image: images.services["ac-installation"],
    heroImage: images.services["ac-installation"],
    problems: [
      "An old unit that keeps breaking down or is too weak for the room",
      "A new room or extension with no cooling",
      "A unit that is not worth repairing again",
      "Noisy or inefficient AC that raises electricity bills",
      "Unsure which AC size suits the room",
    ],
    included: [
      "Supply and installation of new split AC units",
      "Replacement of old units, including removal and disposal",
      "Pipework, drain and electrical connection",
      "Mounting of indoor and outdoor units",
      "Cooling test after installation",
      "Advice on unit size and position",
    ],
    benefits: [
      { title: "Correct Sizing", description: "Units matched to the room so they cool without wasting power.", icon: Ruler },
      { title: "Tidy Installation", description: "Neat pipework and a proper drain, with the area cleaned afterwards.", icon: Sparkles },
      { title: "Old Unit Removed", description: "We take the old AC away and dispose of it responsibly.", icon: Recycle },
    ],
    approach: [
      "We confirm the position, pipe route and electrical needs before quoting.",
      "We use only the correct refrigerant types and manufacturer-recommended parts.",
      "The unit is tested for cooling before we consider the job complete.",
      "If we can repair your old unit at a sensible cost, we will say so.",
    ],
    subServices: [
      { title: "New Split AC Installation", description: "Supply and fitting of new wall-mounted split units.", image: images.subServices["ac-installation"][0] },
      { title: "AC Replacement", description: "Old unit removed and a new one fitted in its place.", image: images.subServices["ac-installation"][1] },
      { title: "Outdoor Unit Mounting", description: "Condenser mounted securely with correct clearance.", image: images.subServices["ac-installation"][2] },
      { title: "Pipework & Electrical", description: "Pipes, drain and power connected and tested.", image: images.subServices["ac-installation"][3] },
    ],
    process: serviceProcess["ac-installation"],
    faqs: [
      {
        question: "Do you supply and install new AC units in Dubai?",
        answer:
          "Yes. We supply and install new split AC units and replace old units in villas, apartments and offices. We can also fit a unit you have bought yourself.",
      },
      {
        question: "How long does AC installation take?",
        answer:
          "A straightforward replacement usually takes a few hours. New installations may take longer depending on the pipework and electrical work required.",
      },
      {
        question: "Do you remove the old AC unit?",
        answer:
          "Yes. We remove the old unit and dispose of it responsibly as part of an installation or replacement.",
      },
      {
        question: "Should I repair or replace an old AC?",
        answer:
          "If the fault is a capacitor, fan motor or gas issue, repair is usually worthwhile. If the unit needs a compressor or fails repeatedly, replacement is often better value. We advise after inspecting it.",
      },
      {
        question: "How do I choose the right AC size?",
        answer:
          "The right size depends on the room size, sun exposure and how you use the room. We recommend a suitable unit during the quotation, so the AC cools well without wasting power.",
      },
      {
        question: "Can you install an AC in a rented apartment?",
        answer:
          "Yes, with the landlord's permission. We can coordinate access and any building management requirements with you.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "ac-cleaning", "electrical"],
    metaDescription:
      "AC installation and replacement in Dubai: new split units supplied and fitted, old units removed. Free quotes for villas, apartments and offices.",
    seoSection: {
      title: "AC Installation and Replacement in Dubai",
      paragraphs: [
        "A well-installed AC cools better, runs more quietly and is less likely to leak. That depends on the right unit size, a clean pipe route, a proper drain and a correct electrical connection, which is why installation is worth doing carefully.",
        "After installation, keep the unit working well with regular [[AC cleaning|/services/ac-cleaning]], and call our [[AC maintenance & repair|/services/ac-maintenance-repair]] team if it ever stops cooling. If you need new points, our [[electrical team|/services/electrical]] can add them.",
        "Renovating? AC installation can be coordinated with our [[renovation & fit-out|/services/renovation-fit-out]] work so the units go in at the right stage.",
      ],
    },
  },
  {
    slug: "leak-detection",
    category: "trade",
    title: "Leak Detection & Repair",
    shortTitle: "Leak Detection",
    seoTitle: "Water Leak Detection & Repair",
    areaSeoTitle: "Leak Detection",
    tagline: "Find the source of a leak before it damages your property",
    ctaHeading: "Need to Find a Leak?",
    description:
      "Water leak detection and repair for walls, floors, ceilings and pipework in villas and apartments, finding the source before any treatment.",
    overview:
      "Leak detection is finding exactly where water is escaping before any repair starts. A hidden leak can quietly damage walls, floors and ceilings, and it often shows first as a damp patch, peeling paint, a stain on the ceiling below or a higher water bill. We trace leaks to their source before opening up walls or floors, repair the pipe, fitting or drain responsible, and flag any other damage we find. We work in villas and apartments across Dubai and coordinate with building management when a leak affects a neighbour.",
    icon: Droplets,
    image: images.services["leak-detection"],
    heroImage: images.services["leak-detection"],
    problems: [
      "Damp patches or peeling paint on a wall or ceiling",
      "A stain on the ceiling from the apartment above",
      "A water bill that has risen with no clear reason",
      "Water pooling around a bathroom or kitchen floor",
      "A leak that appears only when the AC or a shower is used",
    ],
    included: [
      "Inspection to trace the source of the leak",
      "Repair of leaking pipes, fittings, valves and drains",
      "Bathroom and wet-area leak investigation",
      "AC drain and condensate leak checks",
      "Advice on any waterproofing or ceiling repair needed",
      "Clear report of what was found and fixed",
    ],
    benefits: [
      { title: "Source First", description: "We find the actual source of a leak before applying any treatment.", icon: ShieldCheck },
      { title: "Less Damage", description: "Treating leaks early protects walls, ceilings and structural elements.", icon: Droplets },
      { title: "One Team", description: "Plumbing, waterproofing and repairs coordinated under one provider.", icon: Users },
    ],
    approach: [
      "We trace leaks to their source before opening up walls or floors.",
      "We test the fix and confirm it holds before we call the job done.",
      "We explain what caused the leak, not just how we fixed it.",
      "We flag recurring issues so you can decide on a longer-term fix.",
    ],
    subServices: [
      { title: "Hidden Pipe Leaks", description: "Leaks inside walls and floors traced and repaired.", image: images.subServices["leak-detection"][0] },
      { title: "Bathroom Leak Investigation", description: "Showers, floors and drains checked as a source of leaks.", image: images.subServices["leak-detection"][1] },
      { title: "Roof & Balcony Leaks", description: "Seepage through roofs, terraces and balconies investigated.", image: images.subServices["leak-detection"][2] },
      { title: "Ceiling Leak Tracing", description: "Finding the source of water stains on ceilings.", image: images.subServices["leak-detection"][3] },
    ],
    process: serviceProcess["leak-detection"],
    faqs: [
      {
        question: "Who provides water leak detection and monitoring for apartments in Dubai?",
        answer:
          "We find and repair water leaks in Dubai apartments, tracing the source in pipes, bathrooms, AC drains and ceilings and giving you a clear report you can share with your landlord or building management. For ongoing checks, landlords and property managers can add scheduled inspections to a [[maintenance contract|/maintenance-contracts]], and owners of empty or rented-out units can book regular inspections through our [[holiday home maintenance|/services/holiday-home-maintenance]] service, with photos after each visit.",
      },
      {
        question: "How do you find a hidden leak in a wall or floor?",
        answer:
          "We inspect the pipework, fittings, drains and likely sources around the affected area, and trace the leak back to where the water is actually coming from before opening up any wall or floor.",
      },
      {
        question: "What are the signs of a hidden water leak?",
        answer:
          "The most common signs are damp patches, peeling or bubbling paint, a musty smell, a stain on the ceiling, water pooling near a bathroom or kitchen, and a water bill that rises for no clear reason.",
      },
      {
        question: "Where do ceiling leaks in Dubai apartments usually come from?",
        answer:
          "Common sources are the bathroom or pipes in the unit above, AC drains in the ceiling void, and roofs or terraces on top floors.",
      },
      {
        question: "Can you find a leak without breaking the wall?",
        answer:
          "We trace the source first and open up only the area we need to. We explain what we need to open and why before we start.",
      },
      {
        question: "Who pays for a leak from the apartment above?",
        answer:
          "Tenancy contracts and Dubai's tenancy law decide this, and the landlords and building management involved usually settle who is responsible. We can give you a report of the cause to support your case.",
      },
      {
        question: "What should I do if a pipe is leaking right now?",
        answer:
          "Shut off the water supply at the nearest valve if possible, switch off electricity to the affected area if water is near sockets or lights, then contact us. We prioritise active leaks.",
      },
    ],
    relatedSlugs: ["plumbing", "waterproofing", "drain-cleaning", "ceiling-access-panels"],
    metaDescription:
      "Water leak detection and repair in Dubai: we trace hidden leaks in walls, floors, ceilings and pipework to the source, then repair them.",
    guide: {
      eyebrow: "Leak Guide",
      title: "Common Water Leaks in Dubai Homes and What Causes Them",
      description: "Where leaks usually start, and what to do first.",
      items: [
        {
          title: "Bathrooms and Wet Areas",
          text: "Failed seals, cracked tiles or a leaking mixer or drain can send water into the floor or ceiling below. Leaks that appear when a neighbour showers point strongly to their bathroom.",
        },
        {
          title: "AC Drains",
          text: "A blocked condensate drain makes water overflow, often through the ceiling near an AC grille. Leaks that appear when the AC is running point to this.",
        },
        {
          title: "Pipes in Walls and Floors",
          text: "A leaking joint on a water supply pipe drips all the time. A leak on a drainage pipe drips only when someone upstairs uses water.",
        },
        {
          title: "Roofs, Terraces and Balconies",
          text: "On top floors and under terraces, failed waterproofing is the usual cause. These leaks often appear or get worse after rain.",
        },
      ],
    },
    seoSection: {
      title: "Water Leak Detection in Dubai Villas and Apartments",
      paragraphs: [
        "Water finds the smallest gap, so the damp patch you see is often some distance from the real source. Finding that source first is what stops you paying for the same repair twice.",
        "Once we find the leak, our [[plumbing team|/services/plumbing]] repairs the pipes and fittings, and our [[waterproofing service|/services/waterproofing]] treats failed roofs, terraces or bathroom floors. Read our guide on [[what to do about a ceiling leak|/blog/ceiling-water-leak-dubai-apartment]].",
        "Landlords and property managers can add regular checks to a [[maintenance contract|/maintenance-contracts]].",
        "Want to test for a leak first? Our guide to [[finding hidden water leaks|/blog/water-leak-detection-hidden-leaks-dubai]] explains the meter test and how plumbers locate a leak without breaking walls.",
        "Leaks in flats often affect the unit below, so our [[apartment maintenance|/services/apartment-maintenance]] team coordinates access with building management.",
        "After a ceiling leak is found and fixed, we can fit a [[ceiling access panel|/services/ceiling-access-panels]] so the pipework above stays reachable.",
      ],
    },
  },
  {
    slug: "drain-cleaning",
    category: "trade",
    title: "Drain Cleaning & Unblocking",
    shortTitle: "Drain Cleaning",
    seoTitle: "Drain Cleaning & Unblocking",
    tagline: "Blocked drains cleared properly, not pushed further down the line",
    ctaHeading: "Blocked Drain? We Can Clear It",
    description:
      "Drain unblocking and cleaning for kitchen sinks, bathrooms, showers and floor drains in villas, apartments and offices.",
    overview:
      "A blocked drain shows up as water that drains slowly, gurgling sounds, standing water in a shower or sink, or a bad smell coming from a floor drain. Slow basins, shower drains and kitchen sinks, plus sewage smells from dried-out traps, are common in older buildings. We clear the blockage properly rather than pushing it further down the line, find the cause and tell you how to prevent it coming back. We work in villas, apartments and offices across Dubai.",
    icon: Wrench,
    image: images.services["drain-cleaning"],
    heroImage: images.services["drain-cleaning"],
    problems: [
      "Water draining slowly from a sink, shower or basin",
      "Standing water in a shower or floor drain",
      "Bad smells coming from a drain",
      "Gurgling sounds from pipes",
      "A kitchen sink that keeps blocking with grease",
    ],
    included: [
      "Unblocking of kitchen sinks and bathroom basins",
      "Shower and floor drain clearing",
      "Cleaning of blocked drain lines",
      "Checks of traps and drain pipe falls",
      "Advice on preventing repeat blockages",
      "Repair of damaged drain fittings",
    ],
    benefits: [
      { title: "Properly Cleared", description: "We clear the blockage instead of pushing it further down the line.", icon: CheckCircle2 },
      { title: "Cause Explained", description: "We tell you what caused the blockage and how to avoid it.", icon: FileText },
      { title: "Clean Work", description: "We protect the floors and leave the area tidy.", icon: Sparkles },
    ],
    approach: [
      "We find where the blockage is before choosing how to clear it.",
      "Drain pipes are checked for falls and fittings that could cause repeat blocks.",
      "We protect floors and tidy up after the work.",
      "If a pipe is damaged, we repair it on the same visit where possible.",
    ],
    subServices: [
      { title: "Kitchen Sink Unblocking", description: "Grease and food blockages cleared from kitchen drains.", image: images.subServices["drain-cleaning"][0] },
      { title: "Bathroom & Shower Drains", description: "Hair and soap blockages cleared from basins and showers.", image: images.subServices["drain-cleaning"][1] },
      { title: "Floor Drain Cleaning", description: "Balcony, laundry and bathroom floor drains cleaned.", image: images.subServices["drain-cleaning"][2] },
      { title: "Drain Pipe Repairs", description: "Damaged or badly sloped drain pipes repaired.", image: images.subServices["drain-cleaning"][3] },
    ],
    process: serviceProcess["drain-cleaning"],
    faqs: [
      {
        question: "Do you unblock kitchen and bathroom drains in Dubai?",
        answer:
          "Yes. Drain unblocking and clearing for kitchens, bathrooms and floor drains is part of our plumbing service.",
      },
      {
        question: "Why does my drain smell bad?",
        answer:
          "Common causes are food or grease build-up, a dried-out trap that lets sewer smells rise, or a partly blocked drain pipe. We find the cause and clear or repair it.",
      },
      {
        question: "Why does my sink keep blocking?",
        answer:
          "In kitchens, grease and food waste usually build up in the pipe. In bathrooms, it is hair and soap. A blockage that keeps returning can also point to a pipe that sags or has come loose.",
      },
      {
        question: "Can I use chemical drain cleaners?",
        answer:
          "We recommend against relying on them. They often fail on solid blockages and can damage pipes and fittings. Clearing the blockage properly is more reliable.",
      },
      {
        question: "How long does drain unblocking take?",
        answer:
          "Simple blockages are often cleared in a single visit. We confirm the price before starting.",
      },
      {
        question: "Can you handle blocked drains in apartment buildings?",
        answer:
          "Yes, for drains inside your unit. If the blockage is in the building's shared drains, we will tell you so you can raise it with building management.",
      },
    ],
    relatedSlugs: ["plumbing", "leak-detection", "water-heater"],
    metaDescription:
      "Drain cleaning and unblocking in Dubai: kitchen sinks, bathrooms, showers and floor drains cleared properly. Free quotes.",
    seoSection: {
      title: "Drain Cleaning and Unblocking for Dubai Properties",
      paragraphs: [
        "Most blocked drains build up slowly: grease in kitchens, hair and soap in bathrooms, and dust and debris in floor drains. Clearing them properly and fixing any fault that caused the blockage stops it coming back.",
        "If a blocked drain has caused a leak, our [[leak detection|/services/leak-detection]] service traces the damage, and our wider [[plumbing team|/services/plumbing]] handles pipe and fitting repairs.",
        "Landlords can add drain checks to a [[maintenance contract|/maintenance-contracts]] or to our [[villa maintenance|/services/villa-maintenance]] and [[apartment maintenance|/services/apartment-maintenance]] cover.",
        "A floor drain that smells is often just dry. Our guide to [[floor drain smell in Dubai|/blog/floor-drain-smell-dubai]] explains why it happens and what to try first.",
      ],
    },
  },
  {
    slug: "furniture-assembly",
    category: "trade",
    title: "Furniture Assembly",
    shortTitle: "Furniture Assembly",
    seoTitle: "Furniture Assembly Services",
    tagline: "Flat-pack furniture assembled properly and fixed safely",
    ctaHeading: "Need Furniture Assembled?",
    description:
      "Assembly of beds, wardrobes, desks and other flat-pack furniture in homes and offices, with tall units fixed to the wall for safety.",
    overview:
      "Furniture assembly means putting together flat-pack and ready-to-assemble furniture so it is stable, square and safe. We assemble beds, wardrobes, desks, shelving, TV units and office furniture in homes and offices across Dubai, and fix tall units to the wall where needed so they cannot tip. Moving into a new home, setting up an office or refreshing a room are the most common reasons to book. Send a photo or the product name on WhatsApp and we will confirm what the job involves before we visit.",
    icon: Hammer,
    image: images.services["furniture-assembly"],
    heroImage: images.services["furniture-assembly"],
    problems: [
      "Flat-pack furniture still in its boxes after a move",
      "Wardrobes or tall units that are not fixed to the wall",
      "Office furniture to assemble for a new team",
      "Furniture that wobbles or has come apart",
      "Not having the right tools or time to assemble it",
    ],
    included: [
      "Assembly of beds, wardrobes and chests of drawers",
      "Assembly of desks, shelving and TV units",
      "Fixing tall furniture to the wall for safety",
      "Office furniture and workstation assembly",
      "Repair and re-tightening of wobbly furniture",
      "Disposal of packaging on request",
    ],
    benefits: [
      { title: "Done Right", description: "Furniture assembled square and stable, following the maker's instructions.", icon: CheckCircle2 },
      { title: "Safe Fixing", description: "Tall units fixed to the wall so they can't tip.", icon: ShieldCheck },
      { title: "Time Saved", description: "Several items assembled in one visit, with the mess cleared away.", icon: Clock3 },
    ],
    approach: [
      "We follow the manufacturer's instructions and check the parts before starting.",
      "Tall units are fixed to the wall with fixings suited to the wall type.",
      "We protect floors and clear the packaging on request.",
      "Several items can be assembled in a single visit.",
    ],
    subServices: [
      { title: "Beds & Wardrobes", description: "Beds, wardrobes and drawers assembled and levelled.", image: images.subServices["furniture-assembly"][0] },
      { title: "Desks & Office Furniture", description: "Workstations and office furniture set up quickly.", image: images.subServices["furniture-assembly"][1] },
      { title: "Shelving & TV Units", description: "Shelves and TV units assembled and fixed securely.", image: images.subServices["furniture-assembly"][2] },
      { title: "Wall Fixing", description: "Tall furniture fixed to the wall for safety.", image: images.subServices["furniture-assembly"][3] },
    ],
    process: serviceProcess["furniture-assembly"],
    faqs: [
      {
        question: "Do you offer furniture assembly and setup services in Dubai?",
        answer:
          "Yes. We assemble beds, wardrobes, chests of drawers, desks, shelving and TV units, and set up office furniture and workstations, in homes and offices across Dubai. We can also fix tall furniture to the wall for safety, re-tighten wobbly pieces and take the packaging away on request.",
      },
      {
        question: "Do you assemble flat-pack furniture in Dubai?",
        answer:
          "Yes. We assemble beds, wardrobes, desks and other flat-pack furniture, and fix tall units to the wall where needed for safety.",
      },
      {
        question: "Can you assemble furniture from any store?",
        answer:
          "Yes. We assemble furniture from any brand or store, as long as the parts and instructions are available.",
      },
      {
        question: "Do you fix furniture to the wall?",
        answer:
          "Yes. We fix wardrobes, tall shelves and TV units securely to the wall using fixings suited to the wall type.",
      },
      {
        question: "How long does furniture assembly take?",
        answer:
          "It depends on the item. A small desk may take under an hour, while a large wardrobe takes longer. We estimate the time when we quote.",
      },
      {
        question: "Can you assemble office furniture?",
        answer:
          "Yes. We assemble desks, workstations and shelving for offices, and can work outside business hours.",
      },
      {
        question: "How much does furniture assembly cost?",
        answer:
          "It depends on the items and how many there are. We confirm the price before starting, and assembling several items in one visit keeps the cost down.",
      },
    ],
    relatedSlugs: ["handyman", "carpentry", "move-in-move-out-maintenance"],
    metaDescription:
      "Furniture assembly in Dubai: beds, wardrobes, desks and flat-pack furniture assembled and fixed safely for homes and offices.",
    seoSection: {
      title: "Furniture Assembly for Homes and Offices in Dubai",
      paragraphs: [
        "Flat-pack furniture is only as good as its assembly: a wardrobe that is out of square or not fixed to the wall can wobble, jam or even tip. Careful assembly makes furniture last longer and keeps children and pets safe.",
        "If something needs adjusting, our [[handyman service|/services/handyman]] covers doors, shelves and fittings, and our [[carpentry team|/services/carpentry]] handles repairs and custom pieces.",
        "Moving in? Combine assembly with our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] so everything is ready in one visit.",
      ],
    },
  },
  {
    slug: "move-in-move-out-maintenance",
    category: "property",
    title: "Move-In & Move-Out Maintenance",
    shortTitle: "Move-In / Move-Out",
    seoTitle: "Move-In & Move-Out Maintenance",
    tagline: "Get a property ready to hand over or move into",
    ctaHeading: "Moving In or Out?",
    description:
      "Handover repairs and touch-ups for tenants and landlords: painting, AC service, plumbing, electrical and fixes done before the keys change hands.",
    overview:
      "Move-in and move-out maintenance is the set of repairs and touch-ups between tenancies that lets a property change hands in good condition. For tenants, it means fixing holes, marks and faults before the handover inspection. For landlords, it means refreshing the unit so they can let it again without delay. We repaint walls, fix fittings, service the AC and check plumbing and electrics in one coordinated visit, and we can liaise with owners or tenants and send photo updates.",
    icon: Home,
    image: images.services["move-in-move-out-maintenance"],
    heroImage: images.services["move-in-move-out-maintenance"],
    problems: [
      "Marks, holes and scuffs on walls after a tenancy",
      "A handover inspection coming up",
      "A unit that needs refreshing before it can be re-let",
      "AC, plumbing or electrical faults found at move-in",
      "Not enough time to arrange several different trades",
    ],
    included: [
      "Move-out painting and wall repairs",
      "AC servicing and cleaning",
      "Plumbing and electrical checks and repairs",
      "Door, handle and fitting repairs",
      "Tile and silicone touch-ups",
      "Photo updates for owners and landlords",
    ],
    benefits: [
      { title: "One Visit, Many Trades", description: "Painting, AC, plumbing and repairs coordinated by one team.", icon: Users },
      { title: "Handover Ready", description: "Walls and fittings brought back to a clean, tidy condition.", icon: CheckCircle2 },
      { title: "Clear Updates", description: "Photos and a summary after the work for owners and landlords.", icon: FileText },
    ],
    approach: [
      "We walk through the unit and list what needs doing before quoting.",
      "We plan the work around your handover or move-in date.",
      "We protect floors and fittings and leave the unit clean.",
      "We tell you what is wear and tear and what usually needs fixing.",
    ],
    subServices: [
      { title: "Move-Out Painting", description: "Walls repainted and repaired before the handover.", image: images.subServices["move-in-move-out-maintenance"][0] },
      { title: "Refresh & Touch-Ups", description: "Marks, holes and scuffs repaired and repainted.", image: images.subServices["move-in-move-out-maintenance"][1] },
      { title: "AC & Plumbing Checks", description: "Systems checked and serviced before handover.", image: images.subServices["move-in-move-out-maintenance"][2] },
      { title: "Fittings & Small Repairs", description: "Doors, handles, sockets and fittings fixed.", image: images.subServices["move-in-move-out-maintenance"][3] },
    ],
    process: serviceProcess["move-in-move-out-maintenance"],
    faqs: [
      {
        question: "What maintenance should I do before moving out in Dubai?",
        answer:
          "Fill and repair holes, clean or touch up marks, check that AC, plumbing and electrics work, and fix damaged fittings. Under Dubai's tenancy law, you should hand the property back in the condition you received it, apart from ordinary wear and tear.",
      },
      {
        question: "Do I have to repaint when I move out in Dubai?",
        answer:
          "Not necessarily. The legal test is whether the walls are back in the condition you received them, apart from ordinary wear and tear. Your tenancy contract may also have specific terms.",
      },
      {
        question: "Can you coordinate everything for a landlord?",
        answer:
          "Yes. We can coordinate painting, AC, plumbing, electrical and repairs, liaise with tenants and send photo updates after the work.",
      },
      {
        question: "How early should I book move-out work?",
        answer:
          "As soon as you know your move-out date, especially near the end of the month, which is the busiest time for handovers.",
      },
      {
        question: "Can you work on a vacant unit while the owner is abroad?",
        answer:
          "Yes. We regularly support owners abroad by inspecting, quoting and completing work with photo updates.",
      },
      {
        question: "Do you offer move-in checks for new tenants or owners?",
        answer:
          "Yes. We can check AC, plumbing and electrics in a new home and fix faults found at move-in.",
      },
    ],
    relatedSlugs: ["painting", "apartment-maintenance", "villa-maintenance"],
    metaDescription:
      "Move-in and move-out maintenance in Dubai: handover painting, AC, plumbing, electrical and repairs for tenants and landlords.",
    seoSection: {
      title: "Move-In and Move-Out Maintenance for Tenants and Landlords",
      paragraphs: [
        "Handovers have a deadline, and the work needed rarely falls under one trade. Planning the painting, repairs, AC and plumbing together saves time and avoids several separate visits.",
        "For wall work, see our [[painting services|/services/painting]] and our guide to [[move-out painting in Dubai|/blog/move-out-painting-dubai]]. Landlords managing several units can look at [[apartment maintenance|/services/apartment-maintenance]] or [[villa maintenance|/services/villa-maintenance]] cover.",
        "If you also need furniture put together in the new home, our [[furniture assembly|/services/furniture-assembly]] service can be added to the same visit.",
        "Handing back or taking over a rental? Our [[move-in and move-out cleaning guide|/blog/move-in-move-out-cleaning-dubai]] explains what the tenancy law says and what to clean and photograph.",
        "Check that the water heater works before you hand over or move in. Our [[water heater service|/services/water-heater]] can inspect, repair or replace it.",
        "Check taps, drains, toilets and hoses before handover. Our [[plumbing team|/services/plumbing]] can repair what you find.",
        "Our [[carpentry team|/services/carpentry]] can repair doors, cabinets and fittings before handover.",
        "Our guide to [[move-out repairs in Dubai|/blog/move-out-repairs-dubai]] lists what to fix, room by room, before you hand back the keys.",
      ],
    },
  },
  {
    slug: "holiday-home-maintenance",
    category: "property",
    title: "Holiday Home Maintenance",
    shortTitle: "Holiday Home Maintenance",
    seoTitle: "Holiday Home Maintenance",
    tagline: "Keep your Dubai holiday home guest-ready, even from abroad",
    ctaHeading: "Need Your Holiday Home Looked After?",
    description:
      "Maintenance for holiday homes and short-term rentals in Dubai: AC, plumbing, electrical and repairs between guests, with photo updates for owners abroad.",
    overview:
      "Holiday home maintenance keeps a short-term rental or second home in good working order and ready for the next guest. Units that sit empty for long stretches or change guests often tend to develop AC, plumbing and wear problems that nobody notices until a guest complains. We handle AC servicing, plumbing, electrical work, painting touch-ups and small repairs for holiday homes and rentals across Dubai, coordinate access with owners, managers and building management, and send photo updates after each visit.",
    icon: Building2,
    image: images.services["holiday-home-maintenance"],
    heroImage: images.services["holiday-home-maintenance"],
    problems: [
      "A unit that sits empty and develops problems unnoticed",
      "Guest complaints about AC, hot water or leaks",
      "Fast turnarounds between bookings",
      "Owners abroad who can't inspect the property",
      "Wear and tear from frequent guests",
    ],
    included: [
      "AC servicing and cleaning between seasons",
      "Plumbing, water heater and leak checks",
      "Electrical checks and small repairs",
      "Painting touch-ups and fittings repair",
      "Inspections with photo updates for owners",
      "Coordination with property managers and building management",
    ],
    benefits: [
      { title: "Guest Ready", description: "Faults fixed quickly so the unit is ready for the next booking.", icon: CheckCircle2 },
      { title: "Remote Owner Support", description: "Inspections, quotes and photo updates for owners abroad.", icon: Globe },
      { title: "One Contact", description: "A single team for AC, plumbing, electrical and repairs.", icon: Headphones },
    ],
    approach: [
      "We coordinate access with owners, managers or building management.",
      "We send photos before and after the work so owners can approve it with confidence.",
      "We group small jobs into one visit to limit disruption between guests.",
      "We flag recurring faults so owners can plan a longer-term fix.",
    ],
    subServices: [
      { title: "Between-Guest Repairs", description: "Quick repairs and touch-ups between bookings.", image: images.subServices["holiday-home-maintenance"][0] },
      { title: "AC Care for Rentals", description: "AC units serviced and cleaned to stay reliable.", image: images.subServices["holiday-home-maintenance"][1] },
      { title: "Owner Inspections", description: "Inspections with photo updates for owners abroad.", image: images.subServices["holiday-home-maintenance"][2] },
      { title: "Villa & Apartment Care", description: "Ongoing upkeep for villas and apartments used as rentals.", image: images.subServices["holiday-home-maintenance"][3] },
    ],
    process: serviceProcess["holiday-home-maintenance"],
    faqs: [
      {
        question: "Do you maintain holiday homes and short-term rentals in Dubai?",
        answer:
          "Yes. We service AC, plumbing and electrics, repair fittings and touch up paint for holiday homes and rentals, and coordinate access with owners, managers and building management.",
      },
      {
        question: "I live outside the UAE. Can you manage repairs on my behalf?",
        answer:
          "Yes. We regularly support owners abroad by inspecting, quoting and completing work with photo updates.",
      },
      {
        question: "Can you do repairs between guest bookings?",
        answer:
          "Yes. Tell us your gaps between bookings and we will schedule around them, grouping small jobs into one visit.",
      },
      {
        question: "Do you service AC in holiday homes in JBR and the Marina?",
        answer:
          "Yes. We service AC in apartments across Dubai, including JBR and the Marina, where sea air and humidity make regular cleaning especially useful.",
      },
      {
        question: "Can you do regular inspections of an empty unit?",
        answer:
          "Yes. Regular inspections catch leaks, AC faults and other problems before a guest does, and we send photos after each visit.",
      },
      {
        question: "Can holiday home maintenance be part of a contract?",
        answer:
          "Yes. See our Maintenance Contracts page for scheduled visits, or contact us to discuss a plan for your unit or portfolio.",
      },
    ],
    relatedSlugs: ["apartment-maintenance", "villa-maintenance", "ac-cleaning"],
    metaDescription:
      "Holiday home maintenance in Dubai: AC, plumbing, electrical and repairs between guests, with photo updates for owners abroad.",
    seoSection: {
      title: "Looking After Holiday Homes and Rentals in Dubai",
      paragraphs: [
        "A holiday home earns only when it is ready for guests. Regular servicing and quick repairs protect both your income and your reviews, and photo updates mean you can stay in control from anywhere.",
        "We also look after long-term rentals through our [[apartment maintenance|/services/apartment-maintenance]] and [[villa maintenance|/services/villa-maintenance]] services. For handovers between tenants, see [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]].",
        "For several units, a [[maintenance contract|/maintenance-contracts]] keeps visits scheduled across your portfolio, and [[AC cleaning|/services/ac-cleaning]] before peak season keeps guests comfortable.",
        "Check a water heater that stayed switched off or unused between guests. See our [[water heater repair and maintenance|/services/water-heater]] page.",
        "Our [[plumbing team|/services/plumbing]] handles leaks, blocked drains and dripping taps between guests.",
        "Our [[carpentry team|/services/carpentry]] repairs worn doors, cabinets and fittings between guests.",
      ],
    },
  },
  {
    slug: "emergency-maintenance",
    category: "property",
    title: "Emergency Maintenance",
    shortTitle: "Emergency Maintenance",
    seoTitle: "Emergency Maintenance",
    pageSeoTitle: "Emergency Maintenance Services",
    tagline: "Fast help when something urgent goes wrong at your property",
    ctaHeading: "Urgent Problem? Call Us Now",
    description:
      "Emergency maintenance for leaks, burst pipes, electrical faults, AC failures and no hot water, with call-outs by phone or WhatsApp.",
    overview:
      "Emergency maintenance is the fastest response to a problem that cannot wait: a burst pipe, a major leak, an electrical fault, a tripping breaker, an AC that has stopped cooling or a leaking water heater. For these, call us rather than using the form, and switch off the water or power at the main valve or breaker if it is safe to do so. We respond as quickly as possible by phone or WhatsApp across Dubai, Monday to Sunday, 8:00 AM to 8:00 PM.",
    icon: ShieldAlert,
    image: images.services["emergency-maintenance"],
    heroImage: images.services["emergency-maintenance"],
    problems: [
      "A burst pipe or a major water leak",
      "An electrical fault, burning smell or a breaker that keeps tripping",
      "An AC that has stopped cooling in the summer heat",
      "A leaking or failed water heater",
      "A blocked drain or overflowing water",
    ],
    included: [
      "Emergency plumbing and leak repairs",
      "Electrical fault-finding and repairs",
      "AC breakdown call-outs",
      "Water heater leaks and failures",
      "Blocked drains and overflows",
      "Priority response for contract holders",
    ],
    benefits: [
      { title: "Fast Response", description: "We respond to urgent calls as quickly as possible.", icon: Timer },
      { title: "Every Trade", description: "Plumbing, electrical, AC and water heaters from one team.", icon: Users },
      { title: "Priority for Contract Holders", description: "Properties on a maintenance contract get faster response times.", icon: PhoneCall },
    ],
    approach: [
      "Call or WhatsApp us and tell us what is happening, with a photo if you can.",
      "We tell you what to switch off or isolate while we make our way.",
      "We make the immediate danger safe first, then fix the cause.",
      "We explain what caused it and what, if anything, still needs doing.",
    ],
    subServices: [
      { title: "Burst Pipes & Leaks", description: "Active leaks stopped and repaired.", image: images.subServices["emergency-maintenance"][1] },
      { title: "Electrical Faults", description: "Tripping breakers and dead sockets traced and fixed.", image: images.subServices["emergency-maintenance"][0] },
      { title: "AC Breakdowns", description: "AC failures diagnosed and repaired.", image: images.subServices["emergency-maintenance"][2] },
      { title: "Urgent Repairs", description: "Other urgent faults assessed and made safe.", image: images.subServices["emergency-maintenance"][3] },
    ],
    process: serviceProcess["emergency-maintenance"],
    faqs: [
      {
        question: "Do you offer emergency home repair services in Dubai?",
        answer:
          "Yes. We handle emergency home repairs across Dubai: burst pipes and major leaks, electrical faults, an AC that has stopped cooling, a leaking water heater and overflowing drains. Call or WhatsApp us rather than using the form, tell us what is happening, and we advise what to switch off while we make our way, then make it safe and fix the cause. Emergency call-outs run Monday to Sunday, 8:00 AM to 8:00 PM. For other urgent faults, such as a door that will not lock, see [[urgent repairs|/services/emergency-maintenance/urgent-repairs]].",
      },
      {
        question: "What counts as a maintenance emergency?",
        answer:
          "Typical emergencies are a burst pipe or major leak, an electrical fault with a burning smell or repeated tripping, an AC that has stopped in extreme heat, a leaking water heater and an overflowing drain.",
      },
      {
        question: "How do I contact you in an emergency?",
        answer:
          "Call or WhatsApp us rather than using the form, and we will respond as quickly as possible. Tell us what is happening and send a photo if you can.",
      },
      {
        question: "What are your emergency hours, and do you work on Sundays?",
        answer:
          "Emergency call-outs run Monday to Sunday, 8:00 AM to 8:00 PM. Yes, we work on Sundays too.",
      },
      {
        question: "What should I do while I wait for a technician?",
        answer:
          "Switch off the water at the nearest valve for a leak, switch off the electricity to the affected area if water is near electrics, and move furniture and electronics away. Do not touch exposed wiring.",
      },
      {
        question: "Do contract customers get priority?",
        answer:
          "Yes. Properties on a maintenance contract typically receive faster response times.",
      },
      {
        question: "Is the emergency visit price different?",
        answer:
          "We confirm the price before work starts, so there are no surprises. Ask us when you call.",
      },
    ],
    relatedSlugs: ["plumbing", "electrical", "ac-maintenance-repair"],
    metaDescription:
      "Emergency home repair in Dubai: burst pipes, leaks, electrical faults, AC breakdowns and water heater problems. Call or WhatsApp for fast help.",
    seoSection: {
      title: "Emergency Maintenance for Dubai Homes and Businesses",
      paragraphs: [
        "In an emergency the priority is to make the situation safe, then fix the cause. Knowing where your main water valve and breaker board are before something goes wrong makes a real difference.",
        "Depending on the problem, our [[plumbing team|/services/plumbing]], [[electricians|/services/electrical]], [[AC technicians|/services/ac-maintenance-repair]] or [[water heater team|/services/water-heater]] will attend. Our [[leak detection|/services/leak-detection]] service traces hidden or recurring leaks.",
        "If you would rather avoid emergencies, a [[maintenance contract|/maintenance-contracts]] puts regular checks on a schedule and gives priority response if something fails.",
        "If the problem is a failed or leaking geyser, see our [[water heater repair and replacement|/services/water-heater]] page for what to do while you wait.",
      ],
    },
  },
  {
    slug: "pest-control",
    category: "property",
    title: "Pest Control Services",
    shortTitle: "Pest Control",
    seoTitle: "Pest Control Services",
    tagline: "Get rid of household pests and keep them from coming back",
    ctaHeading: "Pests at Home? Let's Deal With Them",
    description:
      "Pest control for villas, apartments and offices in Dubai: inspection, treatment of common household pests and advice on preventing them returning.",
    overview:
      "Pest control is the inspection and treatment of a property for unwanted insects and rodents, with advice on stopping them coming back. In Dubai's warm climate, common household pests such as cockroaches, ants, bed bugs, flies, mosquitoes and rodents can appear in villas, apartments, kitchens and offices at any time of year. We inspect the property to find the source and the entry points, treat the affected areas and explain how to prevent a repeat problem. Send us a photo of the pest or the affected area on WhatsApp and we will confirm what the job involves and quote before we visit.",
    icon: ShieldCheck,
    image: images.services["pest-control"],
    heroImage: images.services["pest-control"],
    problems: [
      "Cockroaches or ants in the kitchen or bathrooms",
      "Bed bugs or other pests found in bedrooms",
      "Flies, mosquitoes or other flying insects indoors",
      "Signs of rodents such as droppings or chewed items",
      "Pests coming back after a previous treatment",
    ],
    included: [
      "Property inspection to find the source and entry points",
      "Treatment of common household pests",
      "Treatment of kitchens, bathrooms and drains where pests collect",
      "Advice on cleaning and sealing to prevent repeat problems",
      "Treatments for villas, apartments and offices",
      "Follow-up visits where needed",
    ],
    benefits: [
      { title: "Source Found", description: "We look for where the pests are coming from, not just where you see them.", icon: ShieldCheck },
      { title: "Clear Advice", description: "Practical steps to keep your home or office pest-free afterwards.", icon: FileText },
      { title: "Homes & Offices", description: "Treatments planned around your household or business hours.", icon: Users },
    ],
    approach: [
      "We inspect first, so the treatment matches the pest and the property.",
      "We tell you how to prepare the property and what to expect afterwards.",
      "We point out the entry points, drains and damp areas that attract pests.",
      "Follow-up is agreed with you when a pest needs more than one visit.",
    ],
    subServices: [
      { title: "Cockroach & Ant Control", description: "Kitchens, bathrooms and drains treated where pests collect.", image: images.subServices["pest-control"][0] },
      { title: "Bed Bug Treatment", description: "Bedrooms and furniture inspected and treated.", image: images.subServices["pest-control"][1] },
      { title: "Rodent Control", description: "Signs of rodents traced and entry points identified.", image: images.subServices["pest-control"][2] },
      { title: "Office & Commercial Pest Control", description: "Treatment planned around your working hours.", image: images.subServices["pest-control"][3] },
    ],
    process: serviceProcess["pest-control"],
    faqs: [
      {
        question: "What pests do you treat in Dubai?",
        answer:
          "We treat common household pests such as cockroaches, ants, bed bugs, flies, mosquitoes and rodents in villas, apartments and offices. Send a photo on WhatsApp if you are not sure what you have.",
      },
      {
        question: "How do I know if I have a pest problem?",
        answer:
          "Sightings of live pests, droppings, chewed packaging, a musty smell, bites and small dark spots on mattresses or furniture are common signs. Pests often hide near kitchens, bathrooms, drains and damp areas.",
      },
      {
        question: "How long does pest control take?",
        answer:
          "It depends on the pest and the size of the property. Simple treatments can be finished in a single visit, while some pests need follow-up. We explain what to expect when we quote.",
      },
      {
        question: "Do I need to leave the property during treatment?",
        answer:
          "We tell you before the visit how to prepare the property and whether people or pets should stay out for a period afterwards, because it depends on the treatment used.",
      },
      {
        question: "How can I stop pests coming back?",
        answer:
          "Keep food stored and surfaces clean, fix leaks and damp areas, seal gaps around pipes and doors, and keep drains clear. We point out the specific weak spots we find in your property.",
      },
      {
        question: "How much does pest control cost in Dubai?",
        answer:
          "It depends on the pest, the size of the property and whether the treatment needs follow-up visits. We confirm the price before any work starts.",
      },
    ],
    relatedSlugs: ["deep-cleaning", "drain-cleaning", "villa-maintenance"],
    metaDescription:
      "Pest control in Dubai for villas, apartments and offices: cockroaches, ants, bed bugs and rodents inspected and treated. Free quotes.",
    guide: {
      eyebrow: "Pest Control Guide",
      title: "Common Household Pests in Dubai and What Attracts Them",
      description: "What to look for and how to make your property less attractive to pests.",
      items: [
        {
          title: "Cockroaches and Ants",
          text: "Crumbs, standing water and leaking pipes attract them, usually in kitchens, bathrooms and around drains. Clean surfaces, sealed food and fixed leaks make a big difference.",
        },
        {
          title: "Bed Bugs",
          text: "Bed bugs hide in mattresses, bed frames and furniture seams, and often arrive in luggage or second-hand furniture. Bites and small dark spots on bedding are typical signs.",
        },
        {
          title: "Flies and Mosquitoes",
          text: "Standing water, uncovered bins and damp areas attract them. Drains, planters and balconies are common breeding spots.",
        },
        {
          title: "Rodents",
          text: "Droppings, gnawed items and scratching sounds suggest rodents. They enter through small gaps around pipes and doors, so sealing entry points is part of the fix.",
        },
      ],
    },
    seoSection: {
      title: "Pest Control for Dubai Homes and Offices",
      paragraphs: [
        "Pest problems are rarely just about the pests: leaks, blocked drains, gaps around pipes and poor storage make a property easier to infest. Treating the pests and fixing the cause together is what stops them returning.",
        "Our team can help with the underlying causes through [[drain cleaning|/services/drain-cleaning]], [[leak detection|/services/leak-detection]] and a thorough [[deep cleaning|/services/deep-cleaning]] after treatment.",
        "Landlords and property managers can add pest control to a [[maintenance contract|/maintenance-contracts]] or to our [[property maintenance|/services/property-maintenance]] cover.",
      ],
    },
  },
  {
    slug: "deep-cleaning",
    category: "property",
    title: "Deep Cleaning Services",
    shortTitle: "Deep Cleaning",
    seoTitle: "Deep Cleaning Services",
    tagline: "A thorough, top-to-bottom clean for your home or office",
    ctaHeading: "Ready for a Fresh, Clean Space?",
    description:
      "Deep cleaning for villas, apartments and offices in Dubai: kitchens, bathrooms, floors and every room cleaned thoroughly, including move-in and move-out cleans.",
    overview:
      "Deep cleaning is a thorough, top-to-bottom clean that goes well beyond a regular tidy: kitchens, bathrooms, floors, windows, cupboards and the places routine cleaning misses. Villas, apartments and offices across Dubai book it most often before moving in, after moving out, after renovation or painting, or as a seasonal reset. We agree the scope with you first, protect your belongings, and leave the property clean and ready to use. Send us a few photos on WhatsApp and we will confirm what the job involves and quote before we visit.",
    icon: Sparkles,
    image: images.services["deep-cleaning"],
    heroImage: images.services["deep-cleaning"],
    problems: [
      "A property to clean before moving in or after moving out",
      "Dust and mess left after renovation or painting",
      "Kitchens and bathrooms with built-up grease or limescale",
      "A seasonal reset for a villa or apartment",
      "An office or shop that needs a thorough clean",
    ],
    included: [
      "Kitchen deep cleaning, including cabinets, appliances and surfaces",
      "Bathroom cleaning and limescale removal",
      "Floors, skirting boards and doors",
      "Windows, frames and balcony areas",
      "Cleaning after renovation or painting",
      "Move-in and move-out cleaning",
    ],
    benefits: [
      { title: "Thorough Clean", description: "Every room cleaned properly, including the places routine cleaning misses.", icon: Sparkles },
      { title: "Handover Ready", description: "Properties left clean for new tenants, buyers or your own return.", icon: CheckCircle2 },
      { title: "Scope Agreed First", description: "We confirm what is included and the price before we start.", icon: FileText },
    ],
    approach: [
      "We agree the scope room by room before we quote.",
      "We protect your belongings and floors while we work.",
      "We work through each room in a set order, so we miss nothing.",
      "A final walkthrough confirms we completed everything in the scope.",
    ],
    subServices: [
      { title: "Kitchen Deep Cleaning", description: "Cabinets, appliances and surfaces cleaned of grease and grime.", image: images.subServices["deep-cleaning"][0] },
      { title: "Bathroom Deep Cleaning", description: "Tiles, fittings and showers cleaned and descaled.", image: images.subServices["deep-cleaning"][1] },
      { title: "Move-In / Move-Out Cleaning", description: "A full clean before or after a tenancy.", image: images.subServices["deep-cleaning"][2] },
      { title: "Post-Renovation Cleaning", description: "Dust and debris cleared after building or painting work.", image: images.subServices["deep-cleaning"][3] },
    ],
    process: serviceProcess["deep-cleaning"],
    faqs: [
      {
        question: "What is deep cleaning?",
        answer:
          "Deep cleaning is a thorough, top-to-bottom clean of a property, covering kitchens, bathrooms, floors, doors and other areas that routine cleaning does not reach. It is different from a regular weekly clean.",
      },
      {
        question: "When should I book a deep clean?",
        answer:
          "Common times are before moving in, after moving out, after renovation or painting, and as a seasonal reset. Book early before a handover, since the end of the month is the busiest time.",
      },
      {
        question: "Do you offer move-in and move-out cleaning in Dubai?",
        answer:
          "Yes. We clean properties before you move in or after you [[move out|/services/move-out-painting-dubai]], and can combine it with painting and repairs through our move-in and move-out maintenance service.",
      },
      {
        question: "How long does a deep clean take?",
        answer:
          "It depends on the size of the property and its condition. We estimate the time when we quote.",
      },
      {
        question: "Can you clean after renovation or painting?",
        answer:
          "Yes. We clear dust and debris left after building or painting work so the property is ready to use.",
      },
      {
        question: "How much does deep cleaning cost in Dubai?",
        answer:
          "It depends on the size of the property, the number of rooms and its condition. We confirm the scope and price before any work starts.",
      },
    ],
    relatedSlugs: ["move-in-move-out-maintenance", "sofa-carpet-cleaning", "pest-control"],
    metaTitle: "Deep Cleaning Dubai: Move-In/Out & Kitchen",
    metaDescription:
      "Deep cleaning in Dubai for villas and apartments: move-in and move-out cleans, kitchens, bathrooms and post-renovation cleaning. Free quote.",
    seoSection: {
      title: "Deep Cleaning for Dubai Villas, Apartments and Offices",
      paragraphs: [
        "A deep clean resets a property: we remove grease and limescale, clean floors and fittings properly and leave the whole space feeling fresh. It is most useful at a handover or after building work.",
        "Combine it with repairs through our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]], and refresh walls with our [[painting services|/services/painting]]. Soft furnishings can be cleaned with our [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]].",
        "Landlords and property managers can add cleaning between tenancies to a [[maintenance contract|/maintenance-contracts]].",
        "Not sure what a deep clean covers? Read [[what deep cleaning includes in Dubai|/blog/deep-cleaning-dubai-what-included]], use our [[villa deep cleaning checklist|/blog/villa-deep-cleaning-checklist-dubai]], or see our guide to [[kitchen deep cleaning|/blog/kitchen-deep-cleaning-dubai]].",
      ],
    },
  },
  {
    slug: "sofa-carpet-cleaning",
    category: "property",
    title: "Sofa & Carpet Cleaning",
    shortTitle: "Sofa & Carpet Cleaning",
    seoTitle: "Sofa & Carpet Cleaning",
    tagline: "Fresh sofas, carpets and mattresses without replacing them",
    ctaHeading: "Ready for Fresher Furniture?",
    description:
      "Sofa, carpet, rug and mattress cleaning for homes and offices in Dubai, removing dirt, stains and odours from soft furnishings.",
    overview:
      "Sofa and carpet cleaning is the deep cleaning of soft furnishings such as sofas, carpets, rugs, mattresses and curtains. It removes the dust, stains and odours that normal vacuuming leaves behind. In Dubai, dust and sand settle into fabric, so a periodic deep clean makes furniture look and smell fresher and helps it last longer. We clean soft furnishings in homes and offices across Dubai and tell you beforehand what we can clean and what to expect. Send a photo of the item and the stain on WhatsApp and we will quote before we visit.",
    icon: Sofa,
    image: images.services["sofa-carpet-cleaning"],
    heroImage: images.services["sofa-carpet-cleaning"],
    problems: [
      "Stains on sofas, carpets or rugs",
      "Odours in soft furnishings",
      "Dust and sand worked into fabric",
      "Mattresses that need a refresh",
      "Furniture to clean before a move or handover",
    ],
    included: [
      "Sofa and upholstery cleaning",
      "Carpet and rug cleaning",
      "Mattress cleaning",
      "Stain and odour treatment",
      "Curtain cleaning where suitable",
      "Cleaning for homes and offices",
    ],
    benefits: [
      { title: "Fresher Fabric", description: "Dust, stains and odours lifted from soft furnishings.", icon: Sparkles },
      { title: "Longer Life", description: "Regular cleaning helps sofas and carpets last longer.", icon: Clock3 },
      { title: "Homes & Offices", description: "Work planned around your household or business hours.", icon: Users },
    ],
    approach: [
      "We check the fabric and the stain before choosing how to clean it.",
      "We tell you what can and cannot be removed before we start.",
      "We protect the furniture and floors around the work area.",
      "We explain drying time so you know when it is ready to use.",
    ],
    subServices: [
      { title: "Sofa Cleaning", description: "Upholstery cleaned of dust, stains and odours.", image: images.subServices["sofa-carpet-cleaning"][0] },
      { title: "Carpet & Rug Cleaning", description: "Carpets and rugs cleaned and refreshed.", image: images.subServices["sofa-carpet-cleaning"][1] },
      { title: "Mattress Cleaning", description: "Mattresses cleaned and freshened.", image: images.subServices["sofa-carpet-cleaning"][2] },
      { title: "Stain & Odour Treatment", description: "Targeted treatment for stubborn marks and smells.", image: images.subServices["sofa-carpet-cleaning"][3] },
    ],
    process: serviceProcess["sofa-carpet-cleaning"],
    faqs: [
      {
        question: "Do you clean sofas and carpets in Dubai?",
        answer:
          "Yes. We clean sofas, carpets, rugs and mattresses in homes and offices across Dubai.",
      },
      {
        question: "Can all stains be removed?",
        answer:
          "Many can, but it depends on the fabric, the type of stain and how long it has been there. We tell you what to expect before we start.",
      },
      {
        question: "How long does it take to dry?",
        answer:
          "Drying time depends on the fabric and the method used. We explain it before we start so you know when the item is ready to use.",
      },
      {
        question: "How often should I clean my sofa or carpet?",
        answer:
          "In Dubai's dusty conditions, a deep clean once or twice a year is a sensible guide for sofas and carpets, and more often with children, pets or heavy use.",
      },
      {
        question: "Can you clean carpets and sofas in an office?",
        answer:
          "Yes. We can clean outside business hours to avoid disrupting staff.",
      },
      {
        question: "How much does sofa and carpet cleaning cost?",
        answer:
          "It depends on the items, their size and their condition. We confirm the price before any work starts.",
      },
    ],
    relatedSlugs: ["deep-cleaning", "move-in-move-out-maintenance", "curtains-blinds"],
    metaTitle: "Sofa, Carpet & Upholstery Cleaning in Dubai",
    metaDescription:
      "Sofa, carpet, rug, mattress and upholstery cleaning in Dubai for homes and offices: stains, dust and odours removed. Free quote.",
    seoSection: {
      title: "Sofa and Carpet Cleaning for Dubai Homes and Offices",
      paragraphs: [
        "Sofas, rugs and mattresses hold dust, sand and odours long after the rest of a room looks clean. A deep clean refreshes them and is cheaper than replacing furniture.",
        "For whole-property cleaning, see our [[deep cleaning|/services/deep-cleaning]] service, and for handovers our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]].",
        "Our [[curtains and blinds|/services/curtains-blinds]] service can clean or replace curtains.",
        "Choosing a method for your fabric? Our guide to [[sofa cleaning in Dubai|/blog/sofa-cleaning-dubai-methods-fabrics]] explains the main methods, why drying matters and what to ask a cleaner.",
      ],
    },
  },
  {
    slug: "locksmith",
    category: "trade",
    title: "Locksmith Services",
    shortTitle: "Locksmith",
    seoTitle: "Locksmith Services",
    tagline: "Door locks repaired, replaced and fitted properly",
    ctaHeading: "Need a Lock Fixed or Changed?",
    description:
      "Locksmith services in Dubai: door lock repair, replacement, new lock fitting and lock changes for homes and offices.",
    overview:
      "A locksmith repairs, replaces and fits locks so your doors are secure and work smoothly. Common jobs include a lock that sticks or won't turn, a broken handle or latch, a lock change after moving in or losing keys, and new locks on doors, cupboards and gates. We work in villas, apartments and offices across Dubai and match the new lock to your door and its material. Send a photo of the door and lock on WhatsApp and we will tell you what the job involves and quote before we visit.",
    icon: ShieldCheck,
    image: images.services["locksmith"],
    heroImage: images.services["locksmith"],
    problems: [
      "A lock that sticks, jams or won't turn",
      "A broken or loose handle, latch or deadbolt",
      "Locks that should be changed after moving in or losing keys",
      "A door that won't lock or latch properly",
      "New locks needed on doors, gates or cupboards",
    ],
    included: [
      "Door lock repair and adjustment",
      "Lock replacement and lock changes",
      "Fitting of new door locks, handles and latches",
      "Cupboard and gate lock fitting",
      "Lock and door alignment",
      "Advice on suitable locks for your door",
    ],
    benefits: [
      { title: "Right Lock, Right Door", description: "Locks matched to the door and the material it is made of.", icon: CheckCircle2 },
      { title: "Secure Fitting", description: "Fitted and tested so the door locks and opens smoothly.", icon: ShieldCheck },
      { title: "Door Repairs Too", description: "The same team can repair or rehang the door if it is the cause.", icon: Hammer },
    ],
    approach: [
      "We check whether the problem is the lock, the latch or the door itself.",
      "Hardware is matched to the door so the repair lasts.",
      "We test the lock several times before we leave.",
      "We tell you honestly whether repairing or replacing makes more sense.",
    ],
    subServices: [
      { title: "Lock Repair", description: "Sticking, loose or jammed locks repaired.", image: images.subServices["locksmith"][0] },
      { title: "Lock Replacement", description: "Old or damaged locks replaced with new ones.", image: images.subServices["locksmith"][1] },
      { title: "Lock Change After Moving In", description: "Locks changed for peace of mind in a new home.", image: images.subServices["locksmith"][2] },
      { title: "Handles, Latches & Hinges", description: "Handles, latches and hinges fitted and adjusted.", image: images.subServices["locksmith"][3] },
    ],
    process: serviceProcess["locksmith"],
    faqs: [
      {
        question: "Can a door lock be repaired, or does it need replacing?",
        answer:
          "Often it can be repaired. A lock that is stiff, loose or misaligned can usually be cleaned, adjusted or re-secured. A lock that is worn out, damaged or no longer matches the door is better replaced. Send a photo or short video of the lock on WhatsApp and we tell you which, and quote before we visit.",
      },
      {
        question: "My key won't turn in the door lock. What should I do?",
        answer:
          "Don't force the key, because forcing it can bend the key or damage the lock. First check whether the door is the problem: if the door has shifted, lifting or pulling it slightly while you turn the key can help. If the key is still stiff, send us a photo or short video on WhatsApp and we will tell you whether the lock needs adjusting or replacing.",
      },
      {
        question: "How do I know what type of door lock I have?",
        answer:
          "Look at the edge of the door. A lock body set into the edge with a handle and a key cylinder is usually a mortise lock, and a separate bolt above the handle is a deadbolt. A photo of the lock and the edge of the door is all we need to identify it and quote the repair.",
      },
      {
        question: "Do you repair and replace door locks in Dubai?",
        answer:
          "Yes. We repair, adjust and replace door locks and handles in villas, apartments and offices, and fit new locks on doors, gates and cupboards.",
      },
      {
        question: "Should I change the locks when I move into a new home?",
        answer:
          "It is a sensible precaution, because you cannot know how many keys exist for the old lock. We can change or re-key locks so only your keys work.",
      },
      {
        question: "My door won't lock properly. Is it the lock or the door?",
        answer:
          "It can be either. A swollen or misaligned door, loose hinges or a worn latch are common causes. We check which and fix it, adjusting or rehanging the door if needed.",
      },
      {
        question: "Can you fit a lock on a rented property?",
        answer:
          "Yes, with the landlord's permission. Keep your tenancy contract in mind, since it may say who is responsible for lock changes.",
      },
      {
        question: "How much does a locksmith cost in Dubai?",
        answer:
          "It depends on the job and the lock. We confirm the price before work starts.",
      },
    ],
    relatedSlugs: ["handyman", "carpentry", "emergency-maintenance"],
    metaTitle: "Door Lock Repair & Locksmith in Dubai",
    metaDescription:
      "Door lock repair, lock change and replacement in Dubai for homes and offices. Send a photo of the lock for a written quote before work starts.",
    guide: {
      eyebrow: "Lock Guide",
      title: "Common Lock and Door Problems and What Causes Them",
      description: "Why locks fail, and when it is the door rather than the lock.",
      items: [
        {
          title: "Stiff or Sticking Locks",
          text: "Dust, wear or a misaligned latch make a key hard to turn. A clean and adjustment often fixes it, but a badly worn lock is better replaced.",
        },
        {
          title: "Doors That Won't Latch",
          text: "A door that has swollen, sagged or moved on its hinges stops the latch lining up with the strike plate. Adjusting the door fixes it.",
        },
        {
          title: "Broken Handles and Latches",
          text: "Loose or broken hardware is cheap to replace. Matching the new hardware to the door keeps it secure.",
        },
        {
          title: "New Home Lock Changes",
          text: "Changing the locks when you move in means only the keys you hold will work.",
        },
      ],
    },
    seoSection: {
      title: "Locksmith Services for Dubai Homes and Offices",
      paragraphs: [
        "A lock is only as good as the door it is fitted to. If the door has dropped or swollen, the lock will struggle however new it is, so we look at both together.",
        "Our [[carpentry team|/services/carpentry]] handles door repairs and rehanging, and our [[handyman service|/services/handyman]] handles small fixes and fittings. For urgent problems, see our [[emergency maintenance|/services/emergency-maintenance]] page.",
        "Landlords can include lock checks between tenancies in a [[maintenance contract|/maintenance-contracts]].",
        "Just moved in? Our guide to [[changing the locks when you move into a new home in Dubai|/blog/change-locks-moving-into-new-home-dubai]] covers when to change or re-key them, what Dubai's tenancy law says about getting permission, and what to check first.",
      ],
    },
  },
  {
    slug: "appliance-repair",
    category: "trade",
    title: "Appliance Repair Services",
    shortTitle: "Appliance Repair",
    seoTitle: "Appliance Repair Services",
    tagline: "Home appliances diagnosed and repaired by an experienced technician",
    ctaHeading: "Appliance Not Working?",
    description:
      "Appliance repair in Dubai for washing machines, dishwashers, fridges, ovens and other home appliances: faults diagnosed and repaired.",
    overview:
      "Appliance repair is the diagnosis and repair of household appliances such as washing machines, dishwashers, refrigerators, ovens and cookers. A washer that won't drain, a dishwasher with standing water, a fridge that isn't cooling or an oven that won't heat usually has a specific fault we can find and fix, often for less than a new appliance. We diagnose the fault first, tell you whether repair or replacement makes more sense, and quote before starting. Send a photo of the appliance, its model label and the problem on WhatsApp so we can bring the right parts.",
    icon: Wrench,
    image: images.services["appliance-repair"],
    heroImage: images.services["appliance-repair"],
    problems: [
      "A washing machine that won't drain or spin",
      "A dishwasher with standing water or that won't clean",
      "A fridge or freezer that isn't cooling",
      "An oven or cooker that won't heat",
      "Strange noises, leaks or error codes",
    ],
    included: [
      "Fault diagnosis for home appliances",
      "Washing machine and dishwasher repair",
      "Fridge and freezer repair",
      "Oven and cooker repair",
      "Replacement of worn parts",
      "Advice on repair versus replacement",
    ],
    benefits: [
      { title: "Diagnosed First", description: "We find the fault before quoting so the price matches the job.", icon: CheckCircle2 },
      { title: "Repair or Replace", description: "We tell you honestly which makes more sense for your appliance.", icon: Recycle },
      { title: "Plumbing & Electrical Too", description: "The same team that repairs the appliance checks its connections.", icon: Users },
    ],
    approach: [
      "We ask for the model and photos first, so we bring the right parts.",
      "We check the plumbing and electrical connections as part of every job.",
      "We test the appliance before we consider the job complete.",
      "If repair is not worthwhile, we will say so.",
    ],
    subServices: [
      { title: "Washing Machine Repair", description: "Drainage, spin and leak faults diagnosed and repaired.", image: images.subServices["appliance-repair"][0] },
      { title: "Dishwasher Repair", description: "Standing water and cleaning faults fixed.", image: images.subServices["appliance-repair"][1] },
      { title: "Fridge & Freezer Repair", description: "Cooling problems traced and repaired.", image: images.subServices["appliance-repair"][2] },
      { title: "Oven & Cooker Repair", description: "Heating and control faults repaired.", image: images.subServices["appliance-repair"][3] },
    ],
    process: serviceProcess["appliance-repair"],
    faqs: [
      {
        question: "What appliances do you repair in Dubai?",
        answer:
          "We repair common home appliances such as washing machines, dishwashers, refrigerators, freezers, ovens and cookers. Send the model and a photo on WhatsApp to confirm.",
      },
      {
        question: "Is it better to repair or replace an appliance?",
        answer:
          "If the fault is a single part and the appliance is otherwise in good condition, repair is usually worthwhile. If the appliance is old or has repeated faults, replacement may be better value. We advise after diagnosing it.",
      },
      {
        question: "Why is my washing machine not draining?",
        answer:
          "Common causes are a blocked drain hose or filter, a faulty pump, or a blocked household drain. We diagnose which it is before repairing.",
      },
      {
        question: "Why is my fridge not cooling?",
        answer:
          "Possible causes include a faulty thermostat, a fan or compressor problem, blocked airflow or a door seal that isn't closing. We test each to find the cause.",
      },
      {
        question: "How much does appliance repair cost?",
        answer:
          "It depends on the appliance, the fault and the parts needed. We diagnose first and confirm the price before starting.",
      },
    ],
    relatedSlugs: ["electrical", "plumbing", "handyman"],
    metaDescription:
      "Appliance repair in Dubai: washing machines, dishwashers, fridges and ovens diagnosed and repaired. Free quotes.",
    seoSection: {
      title: "Appliance Repair for Dubai Homes",
      paragraphs: [
        "A faulty appliance often needs a small part rather than a new machine. Because we diagnose the fault first, you pay for the repair you need, not a replacement you may not need.",
        "Appliance problems often involve water or power, so our [[plumbing|/services/plumbing]] and [[electrical|/services/electrical]] teams step in if the cause is a leak, a blocked drain or a socket. Our [[handyman service|/services/handyman]] covers small fixes.",
        "Landlords can include appliance checks in a [[maintenance contract|/maintenance-contracts]] or our [[apartment maintenance|/services/apartment-maintenance]] cover.",
      ],
    },
  },
  {
    slug: "curtains-blinds",
    category: "trade",
    title: "Curtains & Blinds Installation",
    shortTitle: "Curtains & Blinds",
    seoTitle: "Curtains & Blinds Installation",
    tagline: "Curtains and blinds measured, supplied and fitted neatly",
    ctaHeading: "Ready for New Curtains or Blinds?",
    description:
      "Installation and fitting of curtains, curtain tracks and blinds in villas, apartments and offices in Dubai.",
    overview:
      "Curtains and blinds installation covers measuring the window, fitting the track, rod or bracket, and hanging the curtains or blinds so they run smoothly and look neat. In Dubai's strong sun and heat, good window coverings help keep rooms cooler and protect furniture and floors from fading. We install curtains, curtain tracks and blinds in homes and offices, and we can remove and refit existing ones during painting or renovation. Send a photo of the windows on WhatsApp and we will confirm what the job involves and quote before we visit.",
    icon: Home,
    image: images.services["curtains-blinds"],
    heroImage: images.services["curtains-blinds"],
    problems: [
      "Curtains or blinds that need hanging in a new home",
      "Tracks, rods or brackets that are loose or broken",
      "Strong sun heating rooms and fading furniture",
      "Old curtains to remove and refit after painting",
      "Blinds that won't open, close or stay level",
    ],
    included: [
      "Measuring and fitting of curtain tracks and rods",
      "Installation of curtains and blinds",
      "Repair and adjustment of tracks and brackets",
      "Removal and refitting during painting or renovation",
      "Installation in homes and offices",
      "Advice on suitable fittings for the wall type",
    ],
    benefits: [
      { title: "Neat Fitting", description: "Tracks and rods fitted level, secure and tidy.", icon: Ruler },
      { title: "Sun Control", description: "Window coverings help keep rooms cooler and protect furniture.", icon: Sparkles },
      { title: "Works With Other Trades", description: "We refit curtains and blinds around painting and renovation.", icon: Users },
    ],
    approach: [
      "We measure the windows and check the wall type before fitting.",
      "Fixings are chosen to suit the wall so the track stays secure.",
      "We protect floors and furniture, and we clean up afterwards.",
      "Everything is tested to run smoothly before we leave.",
    ],
    subServices: [
      { title: "Curtain Track & Rod Fitting", description: "Tracks and rods fitted level and secure.", image: images.subServices["curtains-blinds"][0] },
      { title: "Blinds Installation", description: "Blinds fitted and adjusted to run smoothly.", image: images.subServices["curtains-blinds"][1] },
      { title: "Curtain Hanging", description: "Curtains hung neatly at the right height.", image: images.subServices["curtains-blinds"][2] },
      { title: "Remove & Refit", description: "Curtains and blinds removed and refitted around other works.", image: images.subServices["curtains-blinds"][3] },
    ],
    process: serviceProcess["curtains-blinds"],
    faqs: [
      {
        question: "Do you install curtains and blinds in Dubai?",
        answer:
          "Yes. We fit curtain tracks, rods, curtains and blinds in villas, apartments and offices, and repair or adjust existing ones.",
      },
      {
        question: "Can you fit curtains I bought myself?",
        answer:
          "Yes. We can hang curtains and fit tracks, rods or blinds that you have bought, or advise on suitable fittings.",
      },
      {
        question: "Can you remove and refit curtains during painting?",
        answer:
          "Yes. We can take curtains and blinds down before painting or renovation and refit them afterwards.",
      },
      {
        question: "What walls can curtain tracks be fixed to?",
        answer:
          "Most wall types can take a track or rod with the right fixings. We check the wall and choose fixings to suit it.",
      },
      {
        question: "How much does curtain and blind installation cost?",
        answer:
          "It depends on the number of windows and the type of fittings. We confirm the price before any work starts.",
      },
    ],
    relatedSlugs: ["handyman", "painting", "sofa-carpet-cleaning"],
    metaDescription:
      "Curtains and blinds installation in Dubai: tracks, rods, curtains and blinds measured and fitted for homes and offices. Free quotes.",
    seoSection: {
      title: "Curtains and Blinds Installation for Dubai Homes and Offices",
      paragraphs: [
        "Curtains and blinds only work well if the track or bracket is level and securely fixed, so careful fitting matters as much as the fabric.",
        "If you are repainting, we can take curtains down and refit them as part of our [[painting services|/services/painting]]. Our [[handyman service|/services/handyman]] handles other small fittings.",
        "Moving in? Combine fitting with [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] so everything is ready in one visit.",
      ],
    },
  },
  {
    slug: "cctv-installation",
    category: "trade",
    title: "CCTV Installation",
    shortTitle: "CCTV Installation",
    seoTitle: "CCTV Installation Services",
    tagline: "Security cameras fitted neatly and set up properly",
    ctaHeading: "Want Your Property Watched Over?",
    description:
      "CCTV camera installation for villas, apartments, shops and offices in Dubai: cameras fitted, cabled and set up, and faulty systems repaired.",
    overview:
      "CCTV installation is the supply and fitting of security cameras and recorders so you can monitor a property and review the footage. We install and set up cameras for villas, apartments, shops and offices across Dubai, run the cabling neatly, position cameras to cover entrances and key areas, and check that the system records and that you can view it. We can also repair or reconnect faulty systems. Send a photo of the areas you want covered on WhatsApp and we will confirm what the job involves and quote before we visit.",
    icon: Zap,
    image: images.services["cctv-installation"],
    heroImage: images.services["cctv-installation"],
    problems: [
      "No camera cover at the entrance or key areas",
      "An old or faulty CCTV system",
      "Cameras that are not recording or can't be viewed",
      "Messy or exposed cabling",
      "A shop or office that needs monitoring",
    ],
    included: [
      "Installation of CCTV cameras and recorders",
      "Neat cabling and power connection",
      "Camera positioning to cover entrances and key areas",
      "Set-up and testing of recording and viewing",
      "Repair of faulty cameras and connections",
      "Installation for homes, shops and offices",
    ],
    benefits: [
      { title: "Good Coverage", description: "Cameras positioned to cover entrances and the areas that matter.", icon: ShieldCheck },
      { title: "Neat Cabling", description: "Cables run tidily, with power connected safely.", icon: Zap },
      { title: "Tested Set-Up", description: "We confirm the system records and that you can view it before we finish.", icon: CheckCircle2 },
    ],
    approach: [
      "We walk the property with you to agree camera positions.",
      "Cabling and power are planned to minimise visible wiring.",
      "We isolate the power before making any electrical connection.",
      "We test recording and viewing before we consider the job complete.",
    ],
    subServices: [
      { title: "Home CCTV", description: "Cameras for entrances, gardens and garages.", image: images.subServices["cctv-installation"][0] },
      { title: "Shop & Office CCTV", description: "Cameras for entrances, tills and key areas.", image: images.subServices["cctv-installation"][1] },
      { title: "Cabling & Power", description: "Neat wiring and safe power connection.", image: images.subServices["cctv-installation"][2] },
      { title: "CCTV Repairs", description: "Faulty cameras and connections repaired.", image: images.subServices["cctv-installation"][3] },
    ],
    process: serviceProcess["cctv-installation"],
    faqs: [
      {
        question: "Do you install CCTV cameras in Dubai?",
        answer:
          "Yes. We install CCTV cameras and recorders for villas, apartments, shops and offices, and repair faulty systems.",
      },
      {
        question: "How many cameras do I need?",
        answer:
          "It depends on the property and what you want covered. We recommend the number and positions when we visit or review your photos.",
      },
      {
        question: "Can I view the cameras on my phone?",
        answer:
          "Many systems allow remote viewing. We tell you what the system you choose can do and set it up where it supports remote viewing.",
      },
      {
        question: "Do I need permission to install CCTV?",
        answer:
          "In rented properties, check with your landlord, and in buildings with shared areas follow the building management's rules. Cameras should not be pointed at neighbours' private spaces.",
      },
      {
        question: "How much does CCTV installation cost?",
        answer:
          "It depends on the number of cameras, the recorder and the cabling needed. We confirm the price before any work starts.",
      },
    ],
    relatedSlugs: ["electrical", "locksmith", "commercial-maintenance"],
    metaDescription:
      "CCTV installation in Dubai: security cameras fitted, cabled and set up for villas, apartments, shops and offices. Free quotes.",
    seoSection: {
      title: "CCTV Installation for Dubai Homes and Businesses",
      paragraphs: [
        "A CCTV system only helps if the cameras cover the right places and record reliably. Careful positioning, tidy cabling and testing are what make a system dependable.",
        "Our [[electrical team|/services/electrical]] handles cabling and power, and our [[locksmith service|/services/locksmith]] handles door security. Shops and offices can pair installation with [[commercial property maintenance|/services/commercial-maintenance]].",
        "Landlords and property managers can add system checks to a [[maintenance contract|/maintenance-contracts]].",
      ],
    },
  },
  {
    slug: "aluminium-glass",
    category: "trade",
    title: "Aluminium & Glass Works",
    shortTitle: "Aluminium & Glass",
    seoTitle: "Aluminium & Glass Works",
    tagline: "Windows, doors, partitions and glass repaired and fitted",
    ctaHeading: "Need Glass or Aluminium Work?",
    description:
      "Aluminium and glass works in Dubai: windows, sliding doors, glass partitions, shower screens and mirrors fitted, repaired and replaced.",
    overview:
      "Aluminium and glass works cover fitting, repairing and replacing aluminium windows and sliding doors, glass partitions, shower screens, mirrors and glass panels. Common jobs include a sliding door that jams or has come off its track, a cracked glass pane, worn rollers and seals, a new shower screen and a glass partition for an office. We work in villas, apartments and offices across Dubai, measure on site and fit the work neatly. Send a photo of the window, door or glass on WhatsApp and we will confirm what the job involves and quote before we visit.",
    icon: PanelsTopLeft,
    image: images.services["aluminium-glass"],
    heroImage: images.services["aluminium-glass"],
    problems: [
      "A sliding door or window that jams or comes off its track",
      "Cracked or broken glass",
      "Worn rollers, locks or seals",
      "A shower screen, mirror or glass panel to fit",
      "A glass partition for an office or room",
    ],
    included: [
      "Repair and adjustment of aluminium windows and sliding doors",
      "Replacement of rollers, locks and seals",
      "Glass replacement and glazing",
      "Shower screens and mirrors",
      "Glass partitions for homes and offices",
      "Measuring and fitting on site",
    ],
    benefits: [
      { title: "Measured On Site", description: "Glass and frames are measured at the property, not guessed.", icon: Ruler },
      { title: "Smooth Operation", description: "Sliding doors and windows adjusted to run and lock properly.", icon: CheckCircle2 },
      { title: "Homes & Offices", description: "Fitted neatly with the area protected and cleaned.", icon: Users },
    ],
    approach: [
      "We measure on site and agree the specification before ordering.",
      "We replace worn parts such as rollers and seals, not just adjust them.",
      "We fit the glazing securely and protect the area while we work.",
      "We clean up and test every door and window before we leave.",
    ],
    subServices: [
      { title: "Sliding Door & Window Repair", description: "Jammed, loose or derailed doors and windows repaired.", image: images.subServices["aluminium-glass"][0] },
      { title: "Glass Replacement", description: "Cracked or broken glass replaced.", image: images.subServices["aluminium-glass"][1] },
      { title: "Shower Screens & Mirrors", description: "Screens and mirrors measured and fitted.", image: images.subServices["aluminium-glass"][2] },
      { title: "Glass Partitions", description: "Glass partitions fitted for offices and rooms.", image: images.subServices["aluminium-glass"][3] },
    ],
    process: serviceProcess["aluminium-glass"],
    faqs: [
      {
        question: "Do you repair aluminium windows and sliding doors in Dubai?",
        answer:
          "Yes. We repair, adjust and replace parts of aluminium windows and sliding doors, including rollers, locks and seals.",
      },
      {
        question: "Can you replace cracked glass?",
        answer:
          "Yes. We measure and replace cracked or broken glass, and can advise on the right type of glass for the location.",
      },
      {
        question: "Do you fit shower screens and mirrors?",
        answer:
          "Yes. We measure on site and fit shower screens, mirrors and glass panels.",
      },
      {
        question: "Can you install glass partitions in an office?",
        answer:
          "Yes. We fit glass partitions for offices and rooms, and can coordinate with our fit-out team for wider works.",
      },
      {
        question: "How much do aluminium and glass works cost?",
        answer:
          "It depends on the size, type of glass and work involved. We measure on site and confirm the price before starting.",
      },
    ],
    relatedSlugs: ["renovation-fit-out", "handyman", "gypsum-false-ceiling"],
    metaDescription:
      "Aluminium and glass works in Dubai: windows, sliding doors, partitions, shower screens and mirrors fitted and repaired. Free quotes.",
    seoSection: {
      title: "Aluminium and Glass Works for Dubai Properties",
      paragraphs: [
        "Dubai's heat, dust and humidity wear out sliding door rollers, seals and locks faster than many people expect. A door that has started to stick usually needs servicing, not replacing.",
        "For wider building work, our [[renovation and fit-out|/services/renovation-fit-out]] team coordinates glass partitions with ceilings, flooring and painting, and our [[handyman service|/services/handyman]] covers small adjustments.",
        "Landlords can include window and door checks in a [[maintenance contract|/maintenance-contracts]].",
      ],
    },
  },
  {
    slug: "studio-painting",
    category: "trade",
    title: "Studio Painting Services",
    shortTitle: "Studio Painting",
    seoTitle: "Studio Painting Services",
    tagline: "Fresh, even walls for compact studio spaces",
    ctaHeading: "Want Your Studio Repainted?",
    description:
      "Studio painting in Dubai for studio apartments and studio spaces: walls, ceilings and doors repainted with clean, tidy workmanship.",
    overview:
      "In a studio, one room does everything, so the walls are always on show and any scuff, stain or uneven patch is hard to ignore. Studio painting covers studio apartments as well as studio spaces such as art, photo, yoga or music rooms. There is no spare room to move into, so we plan the work around where you will be, protect furniture and floors, and finish the space in sections so it stays usable. Send photos of the walls on WhatsApp and we will advise on preparation and quote before we visit.",
    icon: Home,
    image: images.services["studio-painting"],
    heroImage: images.services["studio-painting"],
    problems: [
      "Scuffed, marked or yellowing walls in a small space",
      "A studio that needs repainting between tenants",
      "Uneven patches left by earlier touch-ups",
      "Nowhere to move furniture while the walls are painted",
      "A studio space that needs a clean, neutral backdrop",
    ],
    included: [
      "Wall and ceiling painting for the whole studio",
      "Preparation, filling and sanding of marks and dents",
      "Door, frame and skirting painting",
      "Neutral or colour-matched finishes",
      "Furniture and floor protection throughout",
      "Final walkthrough and clean-up",
    ],
    benefits: [
      { title: "Works Around You", description: "The studio is painted in sections so you can keep using the space.", icon: Clock3 },
      { title: "Clean Edges", description: "Careful masking gives sharp lines at ceilings, doors and trims.", icon: Paintbrush },
      { title: "Furniture Protected", description: "We cover floors and furniture and clean up afterwards.", icon: Sofa },
    ],
    approach: [
      "We check the walls and note marks, cracks and damp before quoting.",
      "We sequence the studio so furniture can stay in the room.",
      "We fill, sand and prime surfaces before the paint goes on.",
      "We walk the finished studio with you before we leave.",
    ],
    subServices: [
      { title: "Studio Apartment Repaint", description: "A full repaint of walls and ceiling for a studio apartment.", image: images.subServices["studio-painting"][0] },
      { title: "Between-Tenancy Touch-Ups", description: "Marks and scuffs covered ahead of a new tenant.", image: images.subServices["studio-painting"][1] },
      { title: "Art, Photo & Yoga Studio Walls", description: "Clean, even backdrop walls for creative and fitness studios.", image: images.subServices["studio-painting"][2] },
      { title: "Feature Wall in a Studio", description: "One accent wall to give a single-room space a focal point.", image: images.subServices["studio-painting"][3] },
    ],
    process: serviceProcess["studio-painting"],
    faqs: [
      {
        question: "What does studio painting include?",
        answer:
          "It covers repainting the walls and ceiling of a studio apartment or studio space, with preparation, door and trim painting, furniture protection and clean-up.",
      },
      {
        question: "Can you paint a studio while I am still living in it?",
        answer:
          "Yes. We paint in sections and protect furniture and floors so you can keep using part of the studio while the work goes on.",
      },
      {
        question: "Do you paint art, photo or yoga studios?",
        answer:
          "Yes. We repaint studio spaces with a clean, even finish suited to the way the room is used. Tell us the use and any colour preference.",
      },
      {
        question: "Can you repaint a studio before a new tenant moves in?",
        answer:
          "Yes. Repainting between tenancies is a common job. See the move-out painting guidance on our main painting page for what it usually covers.",
      },
      {
        question: "How do I get a quote for studio painting?",
        answer:
          "Send photos or a short video on WhatsApp with the studio size. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "apartment-maintenance", "move-in-move-out-maintenance"],
    metaDescription:
      "Studio painting in Dubai for studio apartments and studio spaces. Clean walls, tidy workmanship and a free quote.",
    guide: {
      eyebrow: "Studio Guide",
      title: "Painting a Studio: What to Plan For",
      description: "Small spaces show every flaw. A few decisions up front keep the repaint smooth.",
      items: [
        {
          title: "Light Colours Open It Up",
          text: "Pale, neutral walls make a compact studio feel larger and brighter.",
        },
        {
          title: "One Accent Wall",
          text: "A single feature wall adds character without crowding a small room.",
        },
        {
          title: "Preparation Shows",
          text: "Filling and sanding marks before painting is what makes the finish look even.",
        },
        {
          title: "Plan Furniture First",
          text: "Deciding where furniture sits during the work avoids delays and keeps the room usable.",
        },
      ],
    },
    seoSection: {
      title: "Studio Painting in Dubai",
      paragraphs: [
        "A studio has one room doing the work of several, so the walls take more wear than in a larger home. Repainting resets the whole space at once.",
        "Our [[painting team|/services/painting]] handles studios as part of the wider painting service, and [[move-out painting|/services/move-in-move-out-maintenance]] is often combined with a studio repaint before a new tenancy.",
        "For studios in rented apartments, check your tenancy contract before changing the wall colour.",
      ],
    },
  },
  {
    slug: "office-painting",
    category: "trade",
    title: "Office Painting Services",
    shortTitle: "Office Painting",
    seoTitle: "Office Painting Services",
    pageSeoTitle: "Office Painting Company",
    tagline: "Offices repainted with minimal disruption to your team",
    ctaHeading: "Need Your Office Repainted?",
    description:
      "Office painting in Dubai: walls, ceilings, doors and trims repainted around your working hours, with desks and equipment protected.",
    overview:
      "An office repaint has to fit around people who are working. Office painting covers meeting rooms, open-plan floors, reception areas, corridors and private offices, scheduled so your team keeps working. We cover desks, equipment and flooring, work in sections and clear the area at the end of each session. Send photos and the floor size on WhatsApp, and tell us your working hours so we can plan around them.",
    icon: Briefcase,
    image: images.services["office-painting"],
    heroImage: images.services["office-painting"],
    problems: [
      "Scuffed walls and dull paint in meeting rooms and reception",
      "A repaint that cannot disrupt staff during working hours",
      "Marks left after moving desks, partitions or fittings",
      "Offices that need repainting before handover or a new lease",
      "Corridors and shared areas that show heavy wear",
    ],
    included: [
      "Wall and ceiling painting for offices and reception areas",
      "Preparation, filling and sanding",
      "Door, frame and trim painting",
      "Painting out of hours or in sections",
      "Protection for desks, equipment and flooring",
      "Clean-up at the end of each session",
    ],
    benefits: [
      { title: "Out-of-Hours Option", description: "Work can be planned for evenings, weekends or quiet periods.", icon: Clock3 },
      { title: "Equipment Protected", description: "We cover desks, screens and flooring and keep them clear of paint.", icon: ShieldCheck },
      { title: "Tidy Handover", description: "We clean each section before your team returns to it.", icon: Sparkles },
    ],
    approach: [
      "We ask about working hours and sensitive areas before quoting.",
      "Work is split into sections so teams can move rather than stop.",
      "We cover desks, equipment and floors before we open any paint.",
      "We clean and check each area before we hand it back.",
    ],
    subServices: [
      { title: "Reception & Meeting Rooms", description: "Client-facing rooms repainted to a clean, professional finish.", image: images.subServices["office-painting"][0] },
      { title: "Open-Plan Floors", description: "Large floors painted in sections to limit disruption.", image: images.subServices["office-painting"][1] },
      { title: "Private Offices & Corridors", description: "Individual rooms and shared walkways refreshed.", image: images.subServices["office-painting"][2] },
      { title: "Pre-Handover Repaint", description: "Offices repainted ahead of a handover or a new lease.", image: images.subServices["office-painting"][3] },
    ],
    process: serviceProcess["office-painting"],
    faqs: [
      {
        question: "Can you paint our office outside working hours?",
        answer:
          "Yes. We can plan painting for evenings, weekends or quiet periods, or work in sections during the day. Tell us what suits your business.",
      },
      {
        question: "Do you protect desks and equipment?",
        answer:
          "Yes. We cover desks, equipment and flooring and keep them clear of paint, and we clean each area before handing it back.",
      },
      {
        question: "Do you paint offices in towers and shared buildings?",
        answer:
          "Yes. We confirm the building's contractor rules and permits before the visit, so access is arranged in advance.",
      },
      {
        question: "Can you repaint an office before handover?",
        answer:
          "Yes. We repaint to a clean finish ahead of a handover or new lease, working to your date.",
      },
      {
        question: "How do I get a quote for office painting?",
        answer:
          "Send photos, the area and your working hours on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["commercial-maintenance", "painting", "gypsum-false-ceiling"],
    metaDescription:
      "Office painting company in Dubai: walls, ceilings and doors repainted around your working hours, out of hours or in phases. Free quote.",
    guide: {
      eyebrow: "Office Guide",
      title: "Planning an Office Repaint Around Your Team",
      description: "A little planning keeps an office repaint from slowing the working day.",
      items: [
        {
          title: "Phase the Work",
          text: "Painting one section at a time lets teams move instead of stopping.",
        },
        {
          title: "Out-of-Hours Options",
          text: "Evening and weekend sessions suit offices that cannot lose working time.",
        },
        {
          title: "Protect Equipment",
          text: "Covering desks, screens and cabling prevents damage and delays.",
        },
        {
          title: "Plan Shared Areas",
          text: "Reception and meeting rooms are best done when they are least used.",
        },
      ],
    },
    seoSection: {
      title: "Office Painting in Dubai",
      paragraphs: [
        "Office paint takes daily wear from people, furniture and equipment, and it is the first thing a visitor sees. Repainting between leases or as part of a refresh keeps the space presentable.",
        "Our [[commercial maintenance|/services/commercial-maintenance]] team can combine painting with other upkeep, and larger changes such as partitions and ceilings sit with our [[fit-out service|/services/renovation-fit-out]].",
        "For repeat work across several offices, a [[maintenance contract|/maintenance-contracts]] keeps visits scheduled.",
      ],
    },
  },
  {
    slug: "commercial-painting",
    category: "trade",
    title: "Commercial Painting Services",
    shortTitle: "Commercial Painting",
    seoTitle: "Commercial Painting Services",
    pageSeoTitle: "Commercial Wall Painting Services",
    tagline: "Painting for shops, offices and commercial units",
    ctaHeading: "Planning a Commercial Paint Job?",
    description:
      "Commercial painting in Dubai for shops, showrooms, restaurants, offices and commercial units, planned around trading hours.",
    overview:
      "Commercial wall painting covers the walls and ceilings of shops, showrooms, restaurants, clinics and other business premises. The difference from home painting is scale and timing: larger surfaces, higher ceilings and a business that cannot stay closed for long. We survey the premises, agree a schedule around your trading hours, and coordinate the work so the space reopens as soon as possible. Send photos and the size of the premises on WhatsApp for a free quote.",
    icon: Building2,
    image: images.services["commercial-painting"],
    heroImage: images.services["commercial-painting"],
    problems: [
      "Worn, stained or dated paint in a shop or showroom",
      "A fit-out that needs painting before opening",
      "Large walls and high ceilings that are hard to reach",
      "Premises that cannot close for long",
      "Exterior frontage that needs refreshing",
    ],
    included: [
      "Interior wall and ceiling painting for business premises",
      "Frontage and exterior wall painting",
      "Preparation, filling and sanding",
      "Door, frame and shutter painting",
      "Phased or out-of-hours scheduling",
      "Protection of stock, fittings and flooring",
    ],
    benefits: [
      { title: "Planned Around Trading", description: "Work is scheduled to keep the business open or reopen quickly.", icon: Clock3 },
      { title: "Suited to Large Areas", description: "We plan and quote larger walls and higher ceilings properly.", icon: Building2 },
      { title: "One Team", description: "Painting can be coordinated with other fit-out work.", icon: Users },
    ],
    approach: [
      "We survey the premises and note access, height and trading hours.",
      "We agree the schedule to keep closure time as short as possible.",
      "We protect stock, fittings and flooring before painting starts.",
      "We inspect the finish with you before the space reopens.",
    ],
    subServices: [
      { title: "Retail Shop & Showroom Painting", description: "Retail interiors repainted to a clean, consistent finish.", image: images.subServices["commercial-painting"][0] },
      { title: "Restaurant & Café Painting", description: "Dining areas painted around service hours.", image: images.subServices["commercial-painting"][1] },
      { title: "Clinic & Practice Painting", description: "Quiet, clean finishes for clinics and practices.", image: images.subServices["commercial-painting"][2] },
      { title: "Commercial Exterior Painting", description: "Exterior walls and shopfronts refreshed.", image: images.subServices["commercial-painting"][3] },
    ],
    process: serviceProcess["commercial-painting"],
    faqs: [
      {
        question: "What commercial premises do you paint?",
        answer:
          "We paint shops, showrooms, restaurants, clinics, offices and other commercial units across Dubai.",
      },
      {
        question: "Can you paint without closing our business?",
        answer:
          "Often yes, by working out of hours or in sections. Larger jobs may need a short closure, which we plan with you.",
      },
      {
        question: "Can you paint the exterior and frontage?",
        answer:
          "Yes. We include exterior walls and frontage, subject to building permissions.",
      },
      {
        question: "Do you handle painting as part of a fit-out?",
        answer:
          "Yes. We can coordinate painting with partitions, ceilings and other trades under one team.",
      },
      {
        question: "How do I get a commercial painting quote?",
        answer:
          "Send photos, the size of the premises and your trading hours on WhatsApp. We survey larger premises before quoting.",
      },
    ],
    relatedSlugs: ["office-painting", "commercial-maintenance", "renovation-fit-out"],
    metaDescription:
      "Commercial wall painting in Dubai for shops, showrooms, restaurants and business premises, repainted around your trading hours. Free quote.",
    guide: {
      eyebrow: "Commercial Guide",
      title: "What Affects a Commercial Painting Job",
      description: "Larger premises bring a few extra things to plan.",
      items: [
        {
          title: "Surface Area and Height",
          text: "Large walls and high ceilings change the access and time needed.",
        },
        {
          title: "Trading Hours",
          text: "The less time you can close, the more we have to phase the work.",
        },
        {
          title: "Building Permissions",
          text: "Exterior and shared areas may need landlord or building approval.",
        },
        {
          title: "Finish for the Use",
          text: "Heavily used walls may need a harder-wearing paint than a quiet office.",
        },
      ],
    },
    seoSection: {
      title: "Commercial Painting in Dubai",
      paragraphs: [
        "Paint is part of how a business looks, so commercial painting is as much about timing as finish. The aim is a clean result and a short closure.",
        "We pair painting with our [[office painting|/services/office-painting]] service for offices and with the [[fit-out team|/services/renovation-fit-out]] when new partitions or ceilings are going in.",
        "Exterior and shared areas usually need approval from the landlord or building management, which we can help you plan for.",
        "We can coat commercial floors as well as paint them. See our [[epoxy flooring|/services/epoxy-flooring]] page for seamless, easy-clean floors in shops, studios and showrooms.",
        "For repairs and upkeep beyond painting, see our [[commercial maintenance|/services/commercial-maintenance]] service for offices, shops and showrooms.",
      ],
    },
  },
  {
    slug: "spray-painting",
    category: "trade",
    title: "Spray Painting Services",
    shortTitle: "Spray Painting",
    seoTitle: "Spray Painting Services",
    tagline: "Smooth, even coats on large and detailed surfaces",
    ctaHeading: "Need Something Spray Painted?",
    description:
      "Spray painting in Dubai for walls, doors, cabinets, railings and metalwork, with masking and preparation for an even finish.",
    overview:
      "Spray painting applies paint as a fine mist, which can give a smooth, even coat on large flat walls and on detailed surfaces such as doors, cabinets, railings and metalwork. It needs careful masking and preparation, because overspray travels. We assess the surface and the surroundings, mask everything that should stay clean and recommend spraying only where it suits the job. Send photos on WhatsApp and we will tell you whether spraying, brushing or rolling is the better choice.",
    icon: PaintRoller,
    image: images.services["spray-painting"],
    heroImage: images.services["spray-painting"],
    problems: [
      "Brush marks on doors, cabinets or panelling",
      "Large walls that take long to roll",
      "Metal railings, gates or frames that need repainting",
      "Detailed or ridged surfaces that are hard to brush",
      "Wanting a smoother finish than a roller gives",
    ],
    included: [
      "Spray painting of walls and ceilings",
      "Door, cabinet and joinery spraying",
      "Railings, gates and metalwork",
      "Surface preparation, sanding and priming",
      "Masking and protection of surroundings",
      "Advice on spray, brush or roller",
    ],
    benefits: [
      { title: "Smooth Finish", description: "Spraying avoids brush and roller marks on suitable surfaces.", icon: Paintbrush },
      { title: "Good for Detail", description: "Reaches grooves and edges that are hard to brush evenly.", icon: CheckCircle2 },
      { title: "Honest Advice", description: "We tell you when brushing or rolling is the better option.", icon: ShieldCheck },
    ],
    approach: [
      "We check whether the surface and surroundings suit spraying.",
      "We mask everything that should stay clean before spraying.",
      "We sand and prime surfaces so the coat bonds well.",
      "We inspect the finish in good light before we call it done.",
    ],
    subServices: [
      { title: "Door & Cabinet Spraying", description: "Smooth, even coats on doors, frames and cabinet fronts.", image: images.subServices["spray-painting"][0] },
      { title: "Wall & Ceiling Spraying", description: "Large interior surfaces coated evenly.", image: images.subServices["spray-painting"][1] },
      { title: "Railing & Metalwork Spraying", description: "Gates, railings and metal frames repainted.", image: images.subServices["spray-painting"][2] },
      { title: "Furniture & Joinery Spraying", description: "Built-in and loose joinery given a refreshed finish.", image: images.subServices["spray-painting"][3] },
    ],
    process: serviceProcess["spray-painting"],
    faqs: [
      {
        question: "What can be spray-painted?",
        answer:
          "Walls, ceilings, doors, cabinets, railings, gates and many metal or wooden items. We check the surface first to confirm spraying suits it.",
      },
      {
        question: "Is spray painting better than brushing or rolling?",
        answer:
          "For large flat surfaces and detailed pieces it can give a smoother finish. For small areas or tight spaces, brushing or rolling is often better, and we will say so.",
      },
      {
        question: "Do you protect my furniture and floors?",
        answer:
          "Yes. Overspray travels, so we mask and cover everything that should stay clean before spraying.",
      },
      {
        question: "Can you spray paint kitchen cabinets or doors?",
        answer:
          "Yes. We prepare, prime and spray doors and cabinet fronts, and can advise on a colour.",
      },
      {
        question: "How do I get a quote for spray painting?",
        answer:
          "Send photos and sizes on WhatsApp. We confirm the method, scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "door-painting", "carpentry"],
    metaDescription:
      "Spray painting in Dubai for walls, doors, cabinets, railings and metalwork, with careful masking and preparation for an even finish. Free quote.",
    guide: {
      eyebrow: "Spray Guide",
      title: "Spray, Brush or Roller: Choosing the Method",
      description: "The right method depends on the surface, the room and the finish you want.",
      items: [
        {
          title: "Large Flat Walls",
          text: "Spraying and rolling both suit big walls; spraying needs more masking.",
        },
        {
          title: "Doors and Cabinets",
          text: "Spraying avoids brush marks on flat panels and mouldings.",
        },
        {
          title: "Metal and Railings",
          text: "Spray reaches bars and corners that are hard to brush.",
        },
        {
          title: "Small or Tight Areas",
          text: "Brushing and rolling are usually better where overspray is a risk.",
        },
      ],
    },
    seoSection: {
      title: "Spray Painting in Dubai",
      paragraphs: [
        "Spraying is a method, not a different kind of paint job. It suits some surfaces very well and others poorly, so the first step is deciding whether it is the right choice.",
        "For standard wall and ceiling work our [[painting service|/services/painting]] uses brushes and rollers, and our [[door painting|/services/door-painting]] page covers doors, frames and trims. Wooden items that need repair first can go to our [[carpentry team|/services/carpentry]].",
        "Because overspray can travel, spraying is best planned with the surroundings in mind.",
        "Loose furniture such as garden sets, chairs, tables and dressers is covered on our [[furniture painting|/services/furniture-painting]] page.",
      ],
    },
  },
  {
    slug: "industrial-painting",
    category: "trade",
    title: "Industrial Painting Services",
    shortTitle: "Industrial Painting",
    seoTitle: "Industrial Painting Services",
    pageSeoTitle: "Industrial Painting Services",
    tagline: "Painting for warehouses, workshops and factory units",
    ctaHeading: "Planning an Industrial Paint Job?",
    description:
      "Industrial painting in Dubai for warehouses, workshops and factory units: walls, ceilings, doors, steel frames and railings.",
    overview:
      "Our industrial painting contractors work on warehouses, workshops, storage units and factory buildings across Dubai. These spaces have large walls, high ceilings and surfaces such as steel frames, doors and railings that take heavy wear. We survey the site, agree what we can paint while operations continue, and plan access for the heights involved. Send photos and the size of the unit on WhatsApp and we will tell you what we recommend and quote before we visit.",
    icon: Building,
    image: images.services["industrial-painting"],
    heroImage: images.services["industrial-painting"],
    problems: [
      "Worn, stained or peeling paint on warehouse walls",
      "Steel frames, doors and railings showing rust or wear",
      "High walls and ceilings that need proper access",
      "A unit that must keep operating while painting goes on",
      "Premises that need repainting before a lease handover",
    ],
    included: [
      "Wall and ceiling painting for large units",
      "Steel frame, door and railing painting",
      "Surface preparation and rust treatment before painting",
      "Line and area marking on request",
      "Phased scheduling around operations",
      "Cleaning and clearing after the work",
    ],
    benefits: [
      { title: "Planned Around Operations", description: "We phase the work so the unit can keep running.", icon: Clock3 },
      { title: "Proper Preparation", description: "Rust, loose paint and dirt are dealt with before coating.", icon: Hammer },
      { title: "Large Areas Handled", description: "We plan access, height and area before we start.", icon: Building },
    ],
    approach: [
      "We survey the unit and note surfaces, heights and access.",
      "We treat rust and loose coatings before applying new paint.",
      "We build the schedule around operations and any restricted areas.",
      "We walk the finished unit with you before we leave.",
    ],
    subServices: [
      { title: "Warehouse Painting", description: "Warehouse walls and ceilings repainted.", image: images.subServices["industrial-painting"][0] },
      { title: "Steel Frame & Railing Painting", description: "Steel structures and railings prepared and repainted.", image: images.subServices["industrial-painting"][1] },
      { title: "Workshop & Unit Repaint", description: "Smaller industrial units refreshed.", image: images.subServices["industrial-painting"][2] },
      { title: "Handover Repaint", description: "Units repainted before a lease handover.", image: images.subServices["industrial-painting"][3] },
    ],
    process: serviceProcess["industrial-painting"],
    faqs: [
      {
        question: "What industrial premises do you paint?",
        answer:
          "We paint warehouses, workshops, storage units and factory buildings, inside and out, within the scope we agree after a site survey.",
      },
      {
        question: "Can you paint while the unit keeps operating?",
        answer:
          "Often yes, by phasing the work and keeping to agreed areas. We plan this after the survey.",
      },
      {
        question: "Do you paint steel frames and railings?",
        answer:
          "Yes. We prepare and repaint steel frames, doors and railings, treating rust and loose paint before coating.",
      },
      {
        question: "Do you work in free zones and industrial areas?",
        answer:
          "We confirm access rules and permits for your site before the visit.",
      },
      {
        question: "How do I get a quote for industrial painting?",
        answer:
          "Send photos and the unit size on WhatsApp. We survey the site and quote the scope in writing before work starts.",
      },
    ],
    relatedSlugs: ["commercial-painting", "waterproofing", "commercial-maintenance"],
    metaDescription:
      "Industrial painting services in Dubai by experienced contractors: warehouses, workshops, steel structures and factory units. Site survey and written quote.",
    guide: {
      eyebrow: "Industrial Guide",
      title: "What Affects Industrial Painting",
      description: "Large units bring access, preparation and scheduling questions that smaller jobs do not.",
      items: [
        {
          title: "Surface Condition",
          text: "Rust, flaking paint and dirt must be dealt with before a new coat will last.",
        },
        {
          title: "Height and Access",
          text: "High walls and ceilings need proper access, which affects time and cost.",
        },
        {
          title: "Operations",
          text: "Phasing the work lets the unit keep running.",
        },
        {
          title: "Site Rules",
          text: "Industrial areas often have access and permit rules we confirm first.",
        },
      ],
    },
    seoSection: {
      title: "Industrial Painting in Dubai",
      paragraphs: [
        "Industrial paint work is mostly preparation: dealing with rust, loose coatings and dirt so the new coat holds. The painting itself is the shorter part.",
        "Water ingress on roofs and walls should be dealt with first by our [[waterproofing team|/services/waterproofing]], and general upkeep of units can sit with our [[commercial maintenance|/services/commercial-maintenance]] service.",
        "For offices and shop units, see [[commercial painting|/services/commercial-painting]].",
        "For workshop, warehouse and store floors, our [[epoxy flooring|/services/epoxy-flooring]] service adds a hard-wearing, easy-clean floor coating once we finish the walls.",
      ],
    },
  },
  {
    slug: "exterior-painting",
    category: "trade",
    title: "Exterior Painting Services",
    shortTitle: "Exterior Painting",
    seoTitle: "Exterior Painting Services",
    tagline: "Weather-ready exterior finishes for villas and buildings",
    ctaHeading: "Ready to Repaint the Outside?",
    description:
      "Exterior painting in Dubai for villas, low-rise buildings, boundary walls and balconies, with crack repair and preparation first.",
    overview:
      "Sun, heat, humidity and sand wear exterior paint faster than interior paint. Exterior painting covers villa walls, boundary walls, low-rise buildings, balconies and gates. The work starts with cleaning and repairing the surface, because paint applied over dust, cracks or damp will not last. We inspect the walls, deal with cracks and loose paint, prime where needed and apply the coats the surface needs. Send photos of the property on WhatsApp for a free quote.",
    icon: Home,
    image: images.services["exterior-painting"],
    heroImage: images.services["exterior-painting"],
    problems: [
      "Faded, chalky or peeling exterior paint",
      "Cracks in render or plaster",
      "Stains and algae on walls and boundary walls",
      "Sand and dust ground into the surface",
      "Exterior walls that look tired next to the neighbours",
    ],
    included: [
      "Exterior wall painting for villas and low-rise buildings",
      "Boundary wall and gate painting",
      "Cleaning and washing of surfaces before painting",
      "Crack filling and plaster repair",
      "Priming and sealing where needed",
      "Balcony and parapet painting",
    ],
    benefits: [
      { title: "Prepared Properly", description: "Cleaning and repair come before paint, so the finish lasts.", icon: Hammer },
      { title: "Climate-Aware", description: "We plan the work around Dubai's heat and sun.", icon: ShieldCheck },
      { title: "Protects Surfaces", description: "Sealed, painted walls resist weathering better than bare render.", icon: Paintbrush },
    ],
    approach: [
      "We inspect the walls for cracks, damp and loose paint.",
      "We clean and repair surfaces before applying any paint.",
      "Primer and coats are chosen to suit the surface.",
      "We check the finish in daylight before we finish.",
    ],
    subServices: [
      { title: "Villa Exterior Repaint", description: "Full exterior repaint for villas.", image: images.subServices["exterior-painting"][0] },
      { title: "Boundary Wall Painting", description: "Compound and boundary walls repainted.", image: images.subServices["exterior-painting"][1] },
      { title: "Balcony & Parapet Painting", description: "Balcony walls and parapets refreshed.", image: images.subServices["exterior-painting"][2] },
      { title: "Crack & Render Repair", description: "Cracks and damaged render repaired before painting.", image: images.subServices["exterior-painting"][3] },
    ],
    process: serviceProcess["exterior-painting"],
    faqs: [
      {
        question: "How often should a villa exterior be repainted?",
        answer:
          "It depends on the paint, the exposure and the condition of the walls. Fading, chalking, peeling or cracks are signs it is time. We can advise after seeing the property.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. We fill and repair cracks and damaged render first, because paint will not hold over them.",
      },
      {
        question: "Can you paint boundary walls and gates?",
        answer:
          "Yes. Boundary walls, gates and parapets are part of our exterior painting.",
      },
      {
        question: "Do you need access from inside the villa?",
        answer:
          "Usually only to the exterior. We confirm access and any scaffolding or equipment needs when we quote.",
      },
      {
        question: "How do I get a quote for exterior painting?",
        answer:
          "Send photos of the property on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "waterproofing", "villa-maintenance"],
    metaDescription:
      "Exterior painting in Dubai for villas, boundary walls and low-rise buildings. Crack repair, preparation and a free quote.",
    guide: {
      eyebrow: "Exterior Guide",
      title: "Why Exterior Paint Fails in Dubai",
      description: "Most exterior paint problems start with the surface, not the paint.",
      items: [
        {
          title: "Heat and Sun",
          text: "Strong sun fades and chalks paint over time.",
        },
        {
          title: "Dust and Sand",
          text: "Paint does not bond well over dirt, so we clean the walls first.",
        },
        {
          title: "Cracks and Damp",
          text: "Water entering through cracks lifts paint from behind.",
        },
        {
          title: "Skipped Preparation",
          text: "Priming and repairs are what make a repaint last.",
        },
      ],
    },
    seoSection: {
      title: "Exterior Painting in Dubai",
      paragraphs: [
        "The outside of a property takes the weather, so preparation matters more than the colour. Repair and cleaning decide how long a repaint lasts.",
        "Our [[painting service|/services/painting]] covers interior work and full-property repaints, and our [[waterproofing|/services/waterproofing]] service deals with water getting into walls and roofs. Villa owners can include exterior upkeep in [[villa maintenance|/services/villa-maintenance]].",
        "If you want a regular check on exterior surfaces, a [[maintenance contract|/maintenance-contracts]] can include it.",
      ],
    },
  },
  {
    slug: "door-painting",
    category: "trade",
    title: "Door Painting Services",
    shortTitle: "Door Painting",
    seoTitle: "Door Painting Services",
    tagline: "Doors, frames and trims repainted with clean edges",
    ctaHeading: "Want Your Doors Repainted?",
    description:
      "Door painting in Dubai for interior and entrance doors, frames, skirting and cabinets, with sanding and priming for a lasting finish.",
    overview:
      "Doors and frames take knocks, fingerprints and sun, and they are often the first part of a room to look worn. Door painting covers interior doors, entrance doors, frames, skirting boards and cabinet fronts. We remove or mask hardware, sand away the old finish, fill dents and prime before painting, so the new coat sticks and looks smooth. Send photos of the doors on WhatsApp for a free quote.",
    icon: PaintRoller,
    image: images.services["door-painting"],
    heroImage: images.services["door-painting"],
    problems: [
      "Peeling, chipped or faded door paint",
      "Doors yellowed by sun or age",
      "Scratches and dents on doors and frames",
      "Skirting and frames that no longer match fresh walls",
      "Wanting a new colour on tired doors",
    ],
    included: [
      "Interior and entrance door painting",
      "Door frame and architrave painting",
      "Skirting board painting",
      "Cabinet front painting",
      "Sanding, filling and priming",
      "Hardware removal or masking",
    ],
    benefits: [
      { title: "Clean Edges", description: "Careful masking and sanding give sharp, neat finishes.", icon: Paintbrush },
      { title: "Fresh Look Fast", description: "New paint on doors and trims lifts a room without a full repaint.", icon: Sparkles },
      { title: "Repairs Included", description: "We fill dents and damage before painting.", icon: Hammer },
    ],
    approach: [
      "We check the door material and the condition of the old finish.",
      "We remove or mask the hardware before sanding starts.",
      "We fill dents and prime surfaces so the paint adheres well.",
      "Doors are checked for drips and missed edges before we finish.",
    ],
    subServices: [
      { title: "Interior Door Painting", description: "Bedroom, bathroom and room doors repainted.", image: images.subServices["door-painting"][0] },
      { title: "Entrance Door Painting", description: "Front and entrance doors refreshed.", image: images.subServices["door-painting"][1] },
      { title: "Frames & Skirting Painting", description: "Frames, architraves and skirting repainted to match.", image: images.subServices["door-painting"][2] },
      { title: "Cabinet Front Painting", description: "Cabinet doors and fronts given a new finish.", image: images.subServices["door-painting"][3] },
    ],
    process: serviceProcess["door-painting"],
    faqs: [
      {
        question: "How much does door painting cost in Dubai?",
        answer:
          "It depends on the number of doors, their size, whether both sides, frames and skirting are included and the condition of the surface. Send photos and the number of doors on WhatsApp and we confirm the scope and price before work starts.",
      },
      {
        question: "Which paint finish is best for doors?",
        answer:
          "Many people choose satin or semi-gloss for doors and frames, because they wipe clean more easily than matt, while a flatter finish hides small surface flaws better. We agree the finish with you when we quote.",
      },
      {
        question: "How long does door painting take?",
        answer:
          "It depends on the number of doors, their condition and the coats needed, because each coat has to dry before the next. Tell us how many doors you have and send photos on WhatsApp, and we give you the time the job needs along with the quote.",
      },
      {
        question: "Can you paint a laminate or veneer door?",
        answer:
          "Yes, when the surface is sound. Smooth, glossy laminate and veneer need a light sanding and a primer made to bond to them first, otherwise the paint can peel. Send a photo and we will tell you whether repainting or replacing the door makes more sense.",
      },
      {
        question: "Can you repaint doors without replacing them?",
        answer:
          "Yes. Repainting is often enough when doors are structurally sound. We sand, fill and prime before painting.",
      },
      {
        question: "Do you paint frames and skirting too?",
        answer:
          "Yes. Frames, architraves and skirting are painted to match the doors.",
      },
      {
        question: "Can you change the colour of my doors?",
        answer:
          "Yes. We prepare the surface so the new colour covers evenly.",
      },
      {
        question: "Do you paint cabinet fronts?",
        answer:
          "Yes. We can repaint cabinet doors and fronts after preparing them.",
      },
      {
        question: "How do I get a quote for door painting?",
        answer:
          "Send photos and the number of doors on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "spray-painting", "carpentry"],
    metaTitle: "Door Painting in Dubai: Doors, Frames & Trims",
    metaDescription:
      "Door painting in Dubai for interior and entrance doors, frames, skirting and cabinet fronts, with sanding and priming first. Send photos for a free quote.",
    guide: {
      eyebrow: "Door Guide",
      title: "Getting a Lasting Finish on Doors",
      description: "People handle doors constantly, so preparation decides how long the paint lasts.",
      items: [
        {
          title: "Sand and Key the Surface",
          text: "A lightly sanded surface helps the new coat grip.",
        },
        {
          title: "Fill Dents First",
          text: "Filling marks before painting avoids visible damage.",
        },
        {
          title: "Prime Bare Patches",
          text: "Primer stops uneven absorption and patchy colour.",
        },
        {
          title: "Allow Drying Time",
          text: "Doors need to dry before anyone closes them against their frames.",
        },
      ],
    },
    seoSection: {
      title: "Door Painting in Dubai",
      paragraphs: [
        "Repainting doors and frames is a quick way to refresh a room, especially when the walls are being painted at the same time.",
        "Our [[painting team|/services/painting]] often paints doors alongside wall repainting, and [[spray painting|/services/spray-painting]] suits doors and cabinets that need a very smooth finish. Our [[carpentry team|/services/carpentry]] can repair damaged doors.",
        "If the lock or hinge is the real problem, see our [[locksmith service|/services/locksmith]].",
      ],
    },
  },
  {
    slug: "apartment-painting",
    category: "trade",
    title: "Apartment Painting Services",
    shortTitle: "Apartment Painting",
    seoTitle: "Apartment Painting Services",
    tagline: "Whole-apartment repaints handled start to finish",
    ctaHeading: "Ready to Repaint Your Apartment?",
    description:
      "Apartment painting in Dubai: full-flat and single-room repaints with preparation, protection of furniture and floors, and a tidy finish.",
    overview:
      "Apartment painting covers everything from one bedroom to a full flat: walls, ceilings, doors and trims. In towers there are extra things to plan, such as building access rules, contractor permits and lift booking. We check these before the visit, protect furniture and floors, prepare the walls and finish room by room so the apartment stays usable. Send photos and the number of rooms on WhatsApp for a free quote.",
    icon: Building2,
    image: images.services["apartment-painting"],
    heroImage: images.services["apartment-painting"],
    problems: [
      "Scuffed, stained or yellowing walls after years of use",
      "A flat that needs repainting before a new tenant moves in",
      "Marks left by furniture, pictures or previous tenants",
      "Ceiling stains from an upstairs leak that has been fixed",
      "Building rules that make arranging a painter complicated",
    ],
    included: [
      "Whole-apartment and single-room repainting",
      "Wall and ceiling painting",
      "Door, frame and skirting painting",
      "Preparation, filling and sanding",
      "Furniture and floor protection",
      "Building access and permit arrangements",
    ],
    benefits: [
      { title: "Tower Rules Handled", description: "We confirm building access, permits and lift booking before the visit.", icon: Building2 },
      { title: "Room-by-Room Plan", description: "Rooms are painted in turn so you can keep using the flat.", icon: Clock3 },
      { title: "Neat Finish", description: "Masked edges, protected floors and a clean-up at the end.", icon: Sparkles },
    ],
    approach: [
      "We ask about the building's contractor rules before we quote.",
      "We sequence the rooms so beds and living areas stay usable.",
      "We fill, sand and prime walls before painting.",
      "We walk each room with you before we leave.",
    ],
    subServices: [
      { title: "Full Apartment Repaint", description: "Every room painted in one planned job.", image: images.subServices["apartment-painting"][0] },
      { title: "Single Room & Feature Walls", description: "One room or one wall refreshed without a full repaint.", image: images.subServices["apartment-painting"][1] },
      { title: "Ceiling & Stain Repainting", description: "Ceilings repainted once the leak above them is repaired.", image: images.subServices["apartment-painting"][2] },
      { title: "Pre-Tenancy Apartment Repaint", description: "A flat repainted ready for a new tenant.", image: images.subServices["apartment-painting"][3] },
    ],
    process: serviceProcess["apartment-painting"],
    faqs: [
      {
        question: "How long does it take to paint an apartment?",
        answer:
          "It depends on the size and the amount of preparation. We give an expected duration in the quotation once we know the number of rooms and the wall condition.",
      },
      {
        question: "Do you need a permit to paint in an apartment building?",
        answer:
          "Many towers ask contractors to register and work within set hours. We confirm the building's rules before we come.",
      },
      {
        question: "Can you paint while I live in the apartment?",
        answer:
          "Yes. We paint room by room and protect furniture and floors so you can keep using the rest of the flat.",
      },
      {
        question: "Can you repaint only the rooms that need it?",
        answer:
          "Yes. We can repaint a single room, a feature wall or the whole apartment.",
      },
      {
        question: "How do I get a quote for apartment painting?",
        answer:
          "Send photos and the number of rooms on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "studio-painting", "apartment-maintenance"],
    metaDescription:
      "Apartment painting in Dubai: full-flat and single-room repaints, with building access and permits checked, furniture protected and a free quote.",
    guide: {
      eyebrow: "Apartment Guide",
      title: "Planning an Apartment Repaint in a Dubai Tower",
      description: "A few checks before the painters arrive save time on the day.",
      items: [
        {
          title: "Ask Building Management",
          text: "Confirm contractor registration, permitted hours and any deposit.",
        },
        {
          title: "Book the Lift",
          text: "Paint and ladders need access to a lift, which towers often schedule.",
        },
        {
          title: "Decide the Order",
          text: "Painting the bedroom or living area first depends on how you live in the flat.",
        },
        {
          title: "Check Your Tenancy",
          text: "Rented flats may need landlord approval for colour changes.",
        },
      ],
    },
    seoSection: {
      title: "Apartment Painting in Dubai",
      paragraphs: [
        "An apartment repaint is mostly planning: building rules, access and the order of rooms. The painting follows once we have settled those.",
        "Our [[painting team|/services/painting]] covers the full range of interior and exterior work, and [[apartment maintenance|/services/apartment-maintenance]] bundles painting with other upkeep. For smaller flats, see [[studio painting|/services/studio-painting]].",
        "If you are handing back the keys, see [[move-out painting|/services/move-out-painting]].",
      ],
    },
  },
  {
    slug: "villa-painting",
    category: "trade",
    title: "Villa Painting Services",
    shortTitle: "Villa Painting",
    seoTitle: "Villa Painting Services",
    tagline: "Interior and exterior painting for the whole villa",
    ctaHeading: "Ready to Repaint Your Villa?",
    description:
      "Villa painting in Dubai: interior, exterior, double-height walls, staircases and boundary walls, planned room by room.",
    overview:
      "A villa has more to paint than an apartment: double-height walls, staircases, several bedrooms, an exterior and a boundary wall. We plan villa painting as a project and agree the order of rooms, access to high walls and protection of furniture and floors up front. We cover inside and out, and can combine interior and exterior work in one schedule. Send photos on WhatsApp for a free quote.",
    icon: Home,
    image: images.services["villa-painting"],
    heroImage: images.services["villa-painting"],
    problems: [
      "Faded interior walls across many rooms",
      "High walls and double-height ceilings that are hard to reach",
      "Staircases and landings with marks and wear",
      "Exterior walls and boundary walls weathered by sun and sand",
      "A villa that needs repainting before selling or renting",
    ],
    included: [
      "Full villa interior repainting",
      "Double-height wall and ceiling painting",
      "Staircase, hallway and landing painting",
      "Exterior and boundary wall painting",
      "Door, frame and skirting painting",
      "Furniture and floor protection throughout",
    ],
    benefits: [
      { title: "Planned as a Project", description: "We agree the rooms, access and timing before work starts.", icon: Clock3 },
      { title: "High Walls Covered", description: "Double-height walls and staircases are planned for properly.", icon: Home },
      { title: "Inside and Out", description: "Interior and exterior work can share one schedule.", icon: CheckCircle2 },
    ],
    approach: [
      "We walk the villa to note high walls, staircases and exterior areas.",
      "We agree the order of rooms so the household can keep living there.",
      "We repair, sand and prime walls before painting.",
      "We inspect the finish room by room with you.",
    ],
    subServices: [
      { title: "Villa Interior Repaint", description: "Every room painted in one planned job.", image: images.subServices["villa-painting"][0] },
      { title: "Double-Height & Staircase Painting", description: "High walls, stairwells and landings painted with proper access.", image: images.subServices["villa-painting"][1] },
      { title: "Exterior Villa Painting", description: "Exterior walls repainted after cleaning and repair.", image: images.subServices["villa-painting"][2] },
      { title: "Boundary Wall Painting", description: "Compound walls repainted.", image: images.subServices["villa-painting"][3] },
    ],
    process: serviceProcess["villa-painting"],
    faqs: [
      {
        question: "Do you paint both inside and outside the villa?",
        answer:
          "Yes. We paint villa interiors, exteriors and boundary walls, and can plan them in one schedule.",
      },
      {
        question: "Can you paint double-height walls and staircases?",
        answer:
          "Yes. We plan access for high walls and stairwells before work starts.",
      },
      {
        question: "Can you paint while we are living in the villa?",
        answer:
          "Yes. Rooms are painted in turn, with furniture and floors protected.",
      },
      {
        question: "How long does a villa repaint take?",
        answer:
          "It depends on the size, the amount of preparation and whether the job includes the exterior. We confirm the expected duration in the quotation.",
      },
      {
        question: "How do I get a quote for villa painting?",
        answer:
          "Send photos on WhatsApp, or ask for a visit. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "exterior-painting", "villa-maintenance"],
    metaDescription:
      "Villa painting in Dubai: interior, exterior, double-height walls, staircases and boundary walls, planned room by room. Send photos for a free quote.",
    guide: {
      eyebrow: "Villa Guide",
      title: "What to Plan for When Painting a Villa",
      description: "Villas bring more rooms, more height and an exterior.",
      items: [
        {
          title: "Access to High Walls",
          text: "Double-height walls and stairwells need proper access equipment.",
        },
        {
          title: "Room Order",
          text: "Plan which rooms to do first so the household can keep living there.",
        },
        {
          title: "Inside and Out Together",
          text: "Combining interior and exterior can save visits.",
        },
        {
          title: "Preparation First",
          text: "Repairing cracks and marks before painting is what makes it last.",
        },
      ],
    },
    seoSection: {
      title: "Villa Painting in Dubai",
      paragraphs: [
        "A villa repaint is a project, not a single job. The order of rooms, the access to high walls and the exterior all need planning before the first coat.",
        "Our [[painting service|/services/painting]] covers interior and exterior work, [[exterior painting|/services/exterior-painting]] has the detail on outside walls and boundary walls, and [[villa maintenance|/services/villa-maintenance]] can include painting in a regular schedule.",
        "For moving between tenants, see [[move-out painting|/services/move-out-painting]].",
      ],
    },
  },
  {
    slug: "wall-painting",
    category: "trade",
    title: "Wall Painting Services",
    shortTitle: "Wall Painting",
    seoTitle: "Wall Painting Services",
    pageSeoTitle: "Interior Wall Painting Services",
    tagline: "Single walls and whole rooms painted cleanly",
    ctaHeading: "Need a Wall Repainted?",
    description:
      "Wall painting in Dubai for single walls, feature walls and whole rooms, with crack filling, priming and clean edges.",
    overview:
      "Not every job needs a full repaint. Interior wall painting covers a single wall, a feature wall or a whole room, with the preparation that makes the new paint look even: filling cracks and dents, sanding, priming and masking clean edges. We match the existing colour where you want the wall to blend in, or help you choose a new one. Send a photo of the wall on WhatsApp for a free quote.",
    icon: PaintRoller,
    image: images.services["wall-painting"],
    heroImage: images.services["wall-painting"],
    problems: [
      "One wall that is stained, marked or damaged",
      "A feature wall you want in a new colour",
      "Cracks and dents that show through the paint",
      "A patch repair that does not match the surrounding wall",
      "Walls that look uneven after a quick touch-up",
    ],
    included: [
      "Single wall and feature wall painting",
      "Full room wall painting",
      "Crack filling and dent repair",
      "Sanding and priming",
      "Colour matching on request",
      "Masked edges and clean finishes",
    ],
    benefits: [
      { title: "Only What You Need", description: "Paint one wall or one room without repainting the whole home.", icon: Paintbrush },
      { title: "Even Finish", description: "Preparation and priming avoid patchy, uneven results.", icon: CheckCircle2 },
      { title: "Colour Matching", description: "We match existing colours so repairs blend in.", icon: Sparkles },
    ],
    approach: [
      "We look at the wall in daylight to judge marks and unevenness.",
      "We fill and sand cracks and dents before painting.",
      "We match the colour, or help you choose a new one.",
      "We mask the edges so lines at ceilings and corners stay clean.",
    ],
    subServices: [
      { title: "Feature Wall Painting", description: "An accent wall in a new colour.", image: images.subServices["wall-painting"][0] },
      { title: "Single Wall Repaint", description: "A damaged or stained wall repainted.", image: images.subServices["wall-painting"][1] },
      { title: "Room Wall Painting", description: "All walls in one room painted.", image: images.subServices["wall-painting"][2] },
      { title: "Crack & Patch Repair", description: "Cracks and patches repaired before painting.", image: images.subServices["wall-painting"][3] },
    ],
    process: serviceProcess["wall-painting"],
    faqs: [
      {
        question: "Can you paint just one wall?",
        answer:
          "Yes. We paint single walls and feature walls, and match the colour to the rest of the room when you want it to blend in.",
      },
      {
        question: "Will a patch repair match the rest of the wall?",
        answer:
          "We match the colour and finish as closely as possible, and may paint the whole wall so the result is even.",
      },
      {
        question: "Do you fix cracks before painting?",
        answer:
          "Yes. We fill and sand cracks and dents first, because they show through new paint.",
      },
      {
        question: "Can you help me choose a colour?",
        answer:
          "Yes. Tell us the room and the look you want and we can advise during the quotation.",
      },
      {
        question: "How do I get a quote for wall painting?",
        answer:
          "Send a photo of the wall on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "door-painting", "apartment-painting"],
    metaDescription:
      "Interior painting services in Dubai for single walls, feature walls and whole rooms, with cracks filled, walls primed and clean edges. Free quote.",
    guide: {
      eyebrow: "Wall Guide",
      title: "Getting an Even Finish on a Painted Wall",
      description: "The difference between a neat wall and a patchy one is mostly preparation.",
      items: [
        {
          title: "Fill Before Painting",
          text: "Cracks and dents show through paint, so repair them first.",
        },
        {
          title: "Prime Repaired Patches",
          text: "Primer stops repaired areas absorbing paint differently.",
        },
        {
          title: "Match the Sheen",
          text: "A different sheen shows even if the colour is right.",
        },
        {
          title: "Paint to a Corner",
          text: "Painting a whole wall avoids visible patch lines.",
        },
      ],
    },
    seoSection: {
      title: "Wall Painting in Dubai",
      paragraphs: [
        "Painting a single wall is often simple, but making it look right is not. Preparation and colour matching decide whether the result blends in.",
        "If several rooms need attention, our [[painting service|/services/painting]] covers full interior repaints, and [[door painting|/services/door-painting]] handles doors and trims to match.",
        "Water-stained walls should have the source fixed first by our [[leak detection team|/services/leak-detection]].",
      ],
    },
  },
  {
    slug: "move-out-painting",
    category: "trade",
    title: "Move-Out Painting Services",
    shortTitle: "Move-Out Painting",
    seoTitle: "Move-Out Painting Services",
    tagline: "Return the property in handover-ready condition",
    ctaHeading: "Moving Out Soon?",
    description:
      "Move-out and end of tenancy painting in Dubai for tenants and landlords: walls repainted and marks repaired so the property is ready for handover.",
    overview:
      "Move-out painting repaints a rented apartment or villa so you can hand it back, or re-let it, in clean condition. It matters because wall marks, scuffs and damage are a common reason for deposit disputes. We repaint the walls and ceilings that need it, repair small marks and work to your handover date. Your tenancy agreement decides whether repainting is required, so check it first. Send photos and the handover date on WhatsApp for a free quote.",
    icon: Home,
    image: images.services["move-out-painting"],
    heroImage: images.services["move-out-painting"],
    problems: [
      "Marks and scuffs on walls after a tenancy",
      "A handover date that is close",
      "Concern about a deposit deduction for wall condition",
      "Landlords re-letting a property between tenants",
      "Walls repainted in a colour the landlord does not want",
    ],
    included: [
      "Full or partial repaint for handover",
      "Wall and ceiling painting",
      "Mark, crack and dent repair",
      "Door, frame and skirting touch-ups",
      "Scheduling to your handover date",
      "Colour matching to the landlord's original paint where possible",
    ],
    benefits: [
      { title: "Built Around Your Date", description: "We plan the work backwards from the handover date.", icon: Clock3 },
      { title: "Handover Ready", description: "We leave the walls clean and even for the inspection.", icon: CheckCircle2 },
      { title: "For Tenants and Landlords", description: "Useful whether you are leaving or re-letting.", icon: Users },
    ],
    approach: [
      "We ask for the handover date and what your tenancy contract requires.",
      "We repair marks and damage before painting.",
      "The colour is matched to the original where possible.",
      "We leave the property clean for the inspection.",
    ],
    subServices: [
      { title: "Full Move-Out Repaint", description: "Every wall and ceiling repainted for handover.", image: images.subServices["move-out-painting"][0] },
      { title: "Marks & Scuff Touch-Ups", description: "Targeted repaint of marked areas.", image: images.subServices["move-out-painting"][1] },
      { title: "Between-Tenancy Repaint", description: "Properties repainted ready for a new tenant.", image: images.subServices["move-out-painting"][2] },
      { title: "Handover Inspection Prep", description: "Final checks before the landlord inspects.", image: images.subServices["move-out-painting"][3] },
    ],
    process: serviceProcess["move-out-painting"],
    faqs: [
      {
        question: "Do I have to repaint when I move out in Dubai?",
        answer:
          "It depends on your tenancy contract and the condition of the walls. Check the agreement and the landlord's requirements first. Contracts usually treat normal wear differently from damage.",
      },
      {
        question: "Can you repaint in time for my handover date?",
        answer:
          "Often yes. Give us the date and photos and we will tell you what is realistic.",
      },
      {
        question: "Do you match the landlord's colour?",
        answer:
          "We match the existing colour as closely as we can, or you can confirm the colour with the landlord first.",
      },
      {
        question: "Can landlords use you between tenants?",
        answer:
          "Yes. We repaint properties between tenancies for landlords and agents.",
      },
      {
        question: "How do I get a quote for move-out painting?",
        answer:
          "Send photos and the handover date on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "move-in-move-out-maintenance", "apartment-painting"],
    metaDescription:
      "Move-out and end of tenancy painting in Dubai: walls repaired and repainted to your handover date, ready for the landlord's inspection. Free quote.",
    guide: {
      eyebrow: "Move-Out Guide",
      title: "Before You Repaint for Handover",
      description: "A few checks avoid paying for work you do not need.",
      items: [
        {
          title: "Read the Contract",
          text: "Your tenancy agreement says who is responsible for repainting.",
        },
        {
          title: "Separate Wear From Damage",
          text: "Contracts treat normal wear differently from marks and damage.",
        },
        {
          title: "Check the Colour",
          text: "Ask what colour the landlord expects the walls to be.",
        },
        {
          title: "Allow Time",
          text: "Preparation and drying need days, not hours, before inspection.",
        },
      ],
    },
    seoSection: {
      title: "Move-Out Painting in Dubai",
      paragraphs: [
        "Move-out painting aims for a property that passes inspection, not a redecoration. We repaint what needs it and repair what is damaged.",
        "Our [[painting team|/services/painting]] handles the work, and [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] adds repairs and checks around it. For flats, see [[apartment painting|/services/apartment-painting]].",
        "Check your tenancy contract first, since it determines what you are responsible for.",
      ],
    },
  },
  {
    slug: "epoxy-flooring",
    category: "trade",
    title: "Epoxy Flooring Services",
    shortTitle: "Epoxy Flooring",
    seoTitle: "Epoxy Flooring Services",
    pageSeoTitle: "Epoxy Flooring & Floor Coating",
    tagline: "Seamless, easy-to-clean epoxy floors for studios, shops and units",
    ctaHeading: "Planning an Epoxy Floor?",
    description:
      "Epoxy flooring and epoxy floor painting in Dubai for studios, showrooms, offices, workshops and garages, with proper surface preparation and a seamless finish.",
    overview:
      "Epoxy flooring is a resin coating that bonds to a concrete or screeded floor and sets into a hard, seamless surface that is easy to wipe clean. It suits studios, showrooms, offices, workshops, storerooms and garages, where ordinary floor paint wears through quickly. The result depends far more on preparation than on the coating itself, so we start by checking the floor: its condition, any cracks, signs of damp and the traffic it has to carry. Send photos and the floor size on WhatsApp and we will tell you what we recommend before we quote.",
    icon: Layers,
    image: images.services["epoxy-flooring"],
    heroImage: images.services["epoxy-flooring"],
    problems: [
      "Concrete floors that dust, stain or crumble at the surface",
      "Floor paint that peels or wears through under foot traffic",
      "Workshop, store or garage floors that are hard to keep clean",
      "A studio, showroom or office that needs a clean, seamless floor",
      "Cracks, joints and patched areas that show through the finish",
    ],
    included: [
      "Epoxy floor coating for concrete and screed floors",
      "Epoxy floor painting for lighter-duty areas",
      "Cleaning, grinding and patching of the surface",
      "Crack and joint repair before coating",
      "Primer, base coat and top coat applied in stages",
      "Recoating and repair of existing epoxy floors",
    ],
    benefits: [
      { title: "Seamless Finish", description: "A continuous coating without tile joints or grout lines, so the floor is easier to sweep and wipe.", icon: Layers },
      { title: "Hard-Wearing", description: "A properly applied epoxy coating copes with foot traffic and cleaning better than ordinary floor paint.", icon: ShieldCheck },
      { title: "Honest Advice", description: "We tell you if a floor needs more preparation or if a different coating suits the use better.", icon: CheckCircle2 },
    ],
    approach: [
      "We check the floor's condition, cracks and signs of damp before recommending a system.",
      "We clean the surface, grind it where needed and patch it so the coating can bond.",
      "Coats go on in stages, with the curing time the product needs between them.",
      "We inspect the finished floor in good light and walk it through with you.",
    ],
    subServices: [
      { title: "Studio & Showroom Floors", description: "Smooth, glossy floors for studios, showrooms and display areas.", image: images.subServices["epoxy-flooring"][0] },
      { title: "Office & Retail Floors", description: "A clean, seamless finish for offices, shops and reception areas.", image: images.subServices["epoxy-flooring"][1] },
      { title: "Workshop, Store & Garage Floors", description: "Tougher coatings for workshops, storerooms and garages.", image: images.subServices["epoxy-flooring"][2] },
      { title: "Floor Repair & Recoating", description: "Crack repair, patching and recoating of worn epoxy floors.", image: images.subServices["epoxy-flooring"][3] },
    ],
    process: serviceProcess["epoxy-flooring"],
    faqs: [
      {
        question: "What should I look for in an epoxy garage floor service in Dubai?",
        answer:
          "Look for a company that checks the floor first for cracks, damp and old coatings, grinds and repairs the surface before coating, uses a system made for vehicles and applies it in stages with the right curing time. The quotation should say what preparation is included and which coating system is used, so you can compare offers fairly.",
      },
      {
        question: "Is epoxy suitable for a garage floor?",
        answer:
          "Yes, when the slab is sound and dry. A garage needs a coating made for vehicles, and the floor must be cleaned, repaired and prepared before the first coat, because most failures trace back to dust, oil, old coatings or damp. Send photos and the floor size on WhatsApp and we will tell you what we recommend.",
      },
      {
        question: "What is epoxy flooring?",
        answer:
          "Epoxy flooring is a two-part resin coating applied over a concrete or screeded floor. It sets into a hard, seamless surface that is easier to clean than bare concrete or ordinary floor paint. Studios, showrooms, offices, workshops, stores and garages all use it.",
      },
      {
        question: "Is epoxy floor painting the same as epoxy flooring?",
        answer:
          "People use both terms. Epoxy floor paint is usually a thinner, lighter-duty coating, while an epoxy floor system builds up thicker coats for heavier use. We recommend one or the other after checking the floor and how you use it.",
      },
      {
        question: "Why does preparation matter so much for an epoxy floor?",
        answer:
          "A coating can only bond as well as the surface beneath it. Dust, oil, old paint and damp are the usual reasons epoxy lifts, so we clean, grind and repair the floor before we apply any coat.",
      },
      {
        question: "How long does an epoxy floor take?",
        answer:
          "It depends on the area, the condition of the floor and the product, because each coat needs curing time before the next goes on and before anyone uses the floor. We confirm the schedule when we quote and follow the product's own curing instructions.",
      },
      {
        question: "Can you coat over my existing floor?",
        answer:
          "Often, if the surface is sound. Concrete and screed are the usual base. Tiles, loose or damaged areas and floors with a damp problem need checking first, and we will tell you if a floor is not a good candidate.",
      },
      {
        question: "How do I look after an epoxy floor?",
        answer:
          "Sweep or vacuum and mop with a mild cleaner, avoid dragging heavy items and wipe up spills such as oil and solvents promptly. We give care advice for the product used when we hand the floor over.",
      },
      {
        question: "Is epoxy flooring suitable for a villa or apartment?",
        answer:
          "It can work in garages, utility rooms and storerooms. Other floor finishes are often chosen for living areas, so we will say honestly whether epoxy suits the room.",
      },
      {
        question: "How do I get a quote for an epoxy floor?",
        answer:
          "Send photos, the floor size and what the space is used for on WhatsApp. We confirm the system, scope and price before work starts.",
      },
    ],
    relatedSlugs: ["commercial-painting", "industrial-painting", "office-painting", "tiling"],
    metaTitle: "Epoxy Flooring in Dubai: Garage & Shop Floors",
    metaDescription:
      "Epoxy flooring in Dubai for garages, shops, studios, workshops and offices. The floor is checked and prepared first, then coated. Free quote.",
    guide: {
      eyebrow: "Epoxy Guide",
      title: "Epoxy Floor Coating or Floor Paint?",
      description: "The right coating depends on how the floor is used.",
      items: [
        {
          title: "Light Use: Offices and Studios",
          text: "A thinner epoxy coating can give a clean, glossy, easy-wipe finish where the traffic is mostly people on foot.",
        },
        {
          title: "Heavier Use: Workshops and Stores",
          text: "Thicker, built-up systems suit trolleys, equipment and frequent cleaning.",
        },
        {
          title: "Garages and Parking",
          text: "Use a coating made for vehicles, and make sure the floor is sound and dry first.",
        },
        {
          title: "Damp or Cracked Floors",
          text: "Damp and movement cracks should be dealt with before coating, or the finish may lift.",
        },
      ],
    },
    seoSection: {
      title: "Epoxy Flooring in Dubai",
      paragraphs: [
        "An epoxy floor is only as good as the work beneath it. Most failures trace back to dust, oil, old coatings or damp in the slab, so we spend our time checking and preparing the floor before the first coat goes on.",
        "Epoxy is often chosen for studios, showrooms and offices that want a clean, uninterrupted floor, and for workshops, stores and garages that need something tougher than paint. For the walls, ceilings and doors in the same space, see our [[commercial painting|/services/commercial-painting]] and [[industrial painting|/services/industrial-painting]] pages, and for tiled floors our [[tiling team|/services/tiling]].",
        "Send photos and the floor size on WhatsApp and we will tell you whether epoxy is the right choice, what preparation it needs and what the job involves, before we start.",
        "Offices, studios and shops can include their epoxy floors in a planned [[commercial maintenance|/services/commercial-maintenance]] arrangement, so we schedule repairs and recoating.",
      ],
    },
  },
  {
    slug: "furniture-painting",
    category: "trade",
    title: "Furniture Painting Services",
    shortTitle: "Furniture Painting",
    seoTitle: "Furniture Painting Services",
    pageSeoTitle: "Furniture Painting",
    tagline: "Garden, outdoor and indoor furniture repainted and refinished",
    ctaHeading: "Got Furniture That Needs a New Finish?",
    description:
      "Furniture painting and refinishing in Dubai for outdoor sets, metal and wooden chairs, tables, dressers and shelving, with preparation and a lasting finish.",
    overview:
      "Good furniture often outlasts its finish. Garden sets fade and chip in the sun, wooden tables pick up marks, and dressers and shelving look dated long before they wear out. Repainting often costs less than replacing, and the result depends on preparation: removing flaking paint, rust and grease, sanding, priming and choosing a coating that suits the material and where the piece will stand. We repaint loose furniture in metal, wood and laminate, on site where that suits the piece. Send photos on WhatsApp and we will tell you which pieces are worth repainting.",
    icon: Armchair,
    image: images.services["furniture-painting"],
    heroImage: images.services["furniture-painting"],
    problems: [
      "Garden or balcony furniture that is faded, chipped or rusting",
      "Wooden tables and chairs with marks, scratches or worn varnish",
      "Dated dressers, shelving or cabinets that are still solid",
      "A set of furniture that needs to match in one colour",
      "Furniture to refresh before letting or selling a property",
    ],
    included: [
      "Outdoor and garden furniture repainting",
      "Rust treatment and repainting of metal furniture",
      "Refinishing of wooden tables, chairs and cabinets",
      "Dressers, shelving and storage units",
      "Sanding, filling and priming",
      "Colour matching across a set",
    ],
    benefits: [
      { title: "Cheaper Than Replacing", description: "Repainting sound furniture often costs less than buying new, and keeps the pieces you already like.", icon: Wallet },
      { title: "Suited to the Spot", description: "We choose a coating to suit where the piece will stand, whether that is a sunny terrace or a bedroom.", icon: Paintbrush },
      { title: "Honest Advice", description: "We say so when a piece is too damaged to be worth repainting.", icon: ShieldCheck },
    ],
    approach: [
      "We check the material, the damage and where the piece will be used.",
      "We remove old paint, rust and grease, and fill dents and chips.",
      "We prime and paint each piece in coats, with drying time between them.",
      "We inspect each piece in good light and check that fittings are refitted.",
    ],
    subServices: [
      { title: "Outdoor & Garden Furniture", description: "Chairs, tables and dining sets repainted for sun and weather.", image: images.subServices["furniture-painting"][0] },
      { title: "Metal Chairs & Tables", description: "Rust treated and metal furniture repainted for a smooth finish.", image: images.subServices["furniture-painting"][1] },
      { title: "Wooden Tables & Chairs", description: "Marked or worn wooden furniture sanded and refinished.", image: images.subServices["furniture-painting"][2] },
      { title: "Dressers, Shelving & Storage", description: "Indoor storage furniture given a fresh, even finish.", image: images.subServices["furniture-painting"][3] },
    ],
    process: serviceProcess["furniture-painting"],
    faqs: [
      {
        question: "What furniture can you repaint?",
        answer:
          "Outdoor and garden sets, metal and wooden chairs and tables, dressers, shelving and storage units. We check the material and condition first, and tell you if a piece is better replaced.",
      },
      {
        question: "Can you repaint metal garden furniture?",
        answer:
          "Yes. We remove loose paint and rust, treat bare metal, prime and repaint it. Cast and tubular metal pieces suit this well when the frame is sound.",
      },
      {
        question: "Will the paint last outdoors in Dubai's heat?",
        answer:
          "Outdoor furniture takes strong sun, heat and dust, so we choose a coating suited to outdoor use, though no paint lasts forever. Keeping pieces in the shade and wiping them clean helps the finish last.",
      },
      {
        question: "Is this the same as furniture and joinery spraying?",
        answer:
          "They overlap. Spraying is one method we use, and our [[furniture and joinery spraying|/services/spray-painting/furniture-joinery-spraying]] page explains it. This page covers the whole job of repainting loose furniture, whichever method suits the piece.",
      },
      {
        question: "Can you change the colour of my furniture?",
        answer:
          "Yes. Priming first helps the new colour cover evenly, and several pieces can be matched to one shade.",
      },
      {
        question: "Do you paint furniture on site?",
        answer:
          "Where it suits the piece and the space. We confirm the arrangements when we quote.",
      },
      {
        question: "Is it worth repainting old furniture?",
        answer:
          "If the frame is solid, often yes, because the finish is what usually fails first. We say plainly when a piece is too damaged to be worth the cost.",
      },
      {
        question: "How do I get a quote for furniture painting?",
        answer:
          "Send photos of the pieces, how many there are and the colour you want on WhatsApp. We confirm the scope and price before work starts.",
      },
    ],
    relatedSlugs: ["painting", "spray-painting", "carpentry", "door-painting"],
    metaDescription:
      "Furniture painting in Dubai for outdoor sets, chairs, tables, dressers and shelving. Careful preparation and a lasting finish. Free quote.",
    guide: {
      eyebrow: "Furniture Guide",
      title: "Is Your Furniture Worth Repainting?",
      description: "A quick way to decide before you replace it.",
      items: [
        {
          title: "A Solid Frame",
          text: "If the joints are tight and the structure is sound, repainting usually gives good value.",
        },
        {
          title: "Rust on Metal",
          text: "We can treat and repaint surface rust. Rust that has eaten through the metal usually means replacement.",
        },
        {
          title: "Cracked or Loose Wood",
          text: "Small damage can be filled. Loose joints may need carpentry before painting.",
        },
        {
          title: "Cushions and Fabric",
          text: "Repainting covers the frame, not the upholstery, so we remove or mask cushions and fabric.",
        },
      ],
    },
    seoSection: {
      title: "Furniture Painting in Dubai",
      paragraphs: [
        "Sun, heat and dust are hard on furniture in Dubai, particularly pieces on terraces, balconies and in gardens. The paint is usually the first thing to fail, long before the frame does, which makes repainting a practical alternative to replacing a good set.",
        "For built-in wardrobes and larger joinery, see [[furniture and joinery spraying|/services/spray-painting/furniture-joinery-spraying]]. If a piece needs a loose joint or damaged wood repaired first, our [[carpentry team|/services/carpentry]] can help, and our main [[painting service|/services/painting]] covers walls and ceilings.",
        "Send photos on WhatsApp and we will say which pieces are worth repainting and what the job involves before we start.",
      ],
    },
  },
  {
    slug: "thermostat-installation",
    category: "trade",
    title: "Thermostat Installation Services",
    shortTitle: "Thermostat Installation",
    seoTitle: "Thermostat Installation Services",
    pageSeoTitle: "AC Thermostat Installation & Replacement",
    tagline: "AC thermostats fitted, replaced and set up properly",
    ctaHeading: "Need a Thermostat Fitted or Replaced?",
    description:
      "AC thermostat installation and replacement in Dubai: digital wall thermostats fitted, wired, set up and tested for your cooling system.",
    overview:
      "A wall thermostat controls how your air conditioning behaves: when it starts, when it stops and what temperature it holds. When it fails you get rooms that never cool, units that run all day, or a display that is blank or wrong. We install and replace digital room thermostats, check the wiring and settings, and set the temperature range and schedule with you. Send a photo of your thermostat and the AC unit label on WhatsApp and we will say whether a replacement is the right fix before we visit.",
    icon: Thermometer,
    image: images.services["thermostat-installation"],
    heroImage: images.services["thermostat-installation"],
    problems: [
      "A blank, flickering or unresponsive thermostat display",
      "A room that never reaches the temperature you set",
      "An AC that runs constantly or switches on and off repeatedly",
      "An old dial thermostat you want to replace with a digital one",
      "A new apartment or fit-out that needs thermostats installed",
    ],
    included: [
      "Digital thermostat installation and replacement",
      "Wiring and connection checks",
      "Temperature, mode and fan settings",
      "Weekly schedules where the thermostat supports them",
      "Testing that the AC responds to the thermostat",
      "Advice on whether the thermostat or the AC unit is at fault",
    ],
    benefits: [
      { title: "Fault Check First", description: "We test whether the thermostat is the real problem, so you do not pay to replace a part that works.", icon: CheckCircle2 },
      { title: "Tidy Fitting", description: "We mount the new thermostat neatly and leave the wall clean.", icon: Sparkles },
      { title: "Clear Settings", description: "We show you how to set the temperature, fan and schedule so you can use it straight away.", icon: Timer },
    ],
    approach: [
      "We check whether the fault is in the thermostat, the wiring or the AC unit.",
      "We isolate the power before removing the old thermostat.",
      "We wire and mount the new thermostat and set it to the right mode for your system.",
      "We test that the AC responds and show you the controls.",
    ],
    subServices: [
      { title: "Thermostat Replacement", description: "Faulty or blank thermostats replaced with a working unit.", image: images.subServices["thermostat-installation"][0] },
      { title: "New Thermostat Installation", description: "Digital thermostats fitted in new apartments and fit-outs.", image: images.subServices["thermostat-installation"][1] },
      { title: "Digital & Programmable Thermostats", description: "Weekly schedules and temperature limits set up with you.", image: images.subServices["thermostat-installation"][2] },
      { title: "Thermostat Faults & Settings", description: "Wrong temperatures, wrong modes and unresponsive controls diagnosed.", image: images.subServices["thermostat-installation"][3] },
    ],
    process: serviceProcess["thermostat-installation"],
    faqs: [
      {
        question: "How do I know if my thermostat is faulty?",
        answer:
          "Common signs are a blank or flickering display, buttons that do not respond, a room that never reaches the set temperature, and an AC that runs constantly or keeps switching on and off. A fault in the AC unit itself can cause the same symptoms, so we check before replacing anything.",
      },
      {
        question: "Can you replace my old thermostat with a digital one?",
        answer:
          "Often, as long as the new thermostat is compatible with your AC system. We check the system type and the wiring first.",
      },
      {
        question: "Will any thermostat work with my AC?",
        answer:
          "No. Thermostats differ by system type, voltage and the number of connections, so a replacement has to match your unit. Send a photo of the old thermostat and the AC label and we will confirm.",
      },
      {
        question: "Can the thermostat be at fault if the AC still runs?",
        answer:
          "Yes. A thermostat that reads the room temperature wrongly can leave the AC running too long or not enough. Part of our check is comparing its reading with the actual room temperature.",
      },
      {
        question: "Do you install thermostats in new apartments?",
        answer:
          "Yes. We fit digital thermostats in new apartments, villas and fit-outs, and test each one with its AC unit.",
      },
      {
        question: "Can you set up a weekly schedule?",
        answer:
          "Where the thermostat supports it. We set the schedule and temperature limits with you and show you how to change them.",
      },
      {
        question: "How do I get a quote for a thermostat?",
        answer:
          "Send photos of the thermostat and the AC unit label on WhatsApp. We confirm what the job needs and the price before work starts.",
      },
    ],
    relatedSlugs: ["ac-maintenance-repair", "ac-installation", "electrical", "apartment-maintenance"],
    metaDescription:
      "AC thermostat installation and replacement in Dubai. Digital thermostats fitted, wired, set up and tested for your AC system. Free quote.",
    guide: {
      eyebrow: "Thermostat Guide",
      title: "Thermostat or AC Fault?",
      description: "Quick checks to make before you call.",
      items: [
        {
          title: "Blank or Dead Display",
          text: "Often the thermostat or its power supply. If the AC unit itself still responds elsewhere, the thermostat is the likely cause.",
        },
        {
          title: "Room Never Cools",
          text: "It could be the thermostat reading wrongly or the AC itself. Compare the display with a room thermometer.",
        },
        {
          title: "AC Runs Constantly",
          text: "A faulty thermostat can keep calling for cooling, but so can a dirty or undersized unit.",
        },
        {
          title: "Wrong Mode or Schedule",
          text: "Check the mode, fan and schedule settings first. A reset or new programme may be all the thermostat needs.",
        },
      ],
    },
    seoSection: {
      title: "AC Thermostat Installation in Dubai",
      paragraphs: [
        "The thermostat is the part of the AC you touch every day and one of the simpler parts to fix, yet people often mistake a faulty one for a failing AC. Checking it first can save a more expensive call-out.",
        "We handle thermostat work alongside our wider [[AC maintenance and repair|/services/ac-maintenance-repair]] service, and fit thermostats for units installed through our [[AC installation|/services/ac-installation]] service. Our [[electrical team|/services/electrical]] covers supply-side electrical faults.",
        "Send a photo of the thermostat and the AC label on WhatsApp and we will tell you what is likely wrong and what the job involves before we visit.",
      ],
    },
  },
  {
    slug: "ceiling-access-panels",
    category: "trade",
    title: "Ceiling Access Panel Installation",
    shortTitle: "Ceiling Access Panels",
    seoTitle: "Ceiling Access Panels",
    pageSeoTitle: "Ceiling Access Panel Installation & Repair",
    metaTitle: "Ceiling Access Panels in Dubai: Install & Repair",
    tagline: "Neat access to what is hidden above your ceiling",
    ctaHeading: "Need a Ceiling Access Panel Fitted?",
    description:
      "Ceiling access panel installation and repair in Dubai: access doors cut into gypsum, plasterboard and plaster ceilings, framed and finished flush.",
    overview:
      "A ceiling access panel is a hinged or lift-out door set into the ceiling so someone can reach what is hidden above it: a water heater, valves and pipework, an AC fan coil unit, a duct damper or a junction box. In Dubai, bathrooms, corridors and kitchens often sit under a gypsum false ceiling, and the equipment above needs servicing sooner or later. Without a panel, the only way in is to break the ceiling. We cut and frame access panels in gypsum, plasterboard, drywall and plaster ceilings, fit a panel that closes flush, fill and sand the edges and paint it to match, in apartments, villas and offices across Dubai. You may also hear it called a ceiling access panel door, a ceiling access door, a ceiling service hatch or a gypsum ceiling trap door.",
    icon: DoorOpen,
    image: images.services["ceiling-access-panels"],
    heroImage: images.services["ceiling-access-panels"],
    problems: [
      "A water heater, valve or AC unit above the ceiling with no way to reach it",
      "A ceiling that was broken open for a repair and never closed neatly",
      "A bathroom ceiling panel that is too small to work through",
      "A panel that sags, sticks or shows cracks around its edge",
      "A new false ceiling that needs hatches for valves and equipment",
    ],
    included: [
      "New ceiling access panels in gypsum, plasterboard, drywall and plaster ceilings",
      "Concealed access doors that sit flush with the ceiling",
      "Bathroom ceiling access panels for water heaters, valves and pipes",
      "Enlarging or replacing a panel that is too small or damaged",
      "Filling, sanding and painting the ceiling around the panel",
      "Floors, furniture and fittings protected while we work",
    ],
    benefits: [
      { title: "A Neat, Flush Finish", description: "The panel closes flat and the edges are filled and painted, so only a thin line shows.", icon: Sparkles },
      { title: "Sized to the Equipment", description: "We check what is above the ceiling and size the opening so a technician can actually work through it.", icon: Ruler },
      { title: "No Repeat Damage", description: "A proper panel means the ceiling is not cut open and patched again at the next service.", icon: ShieldCheck },
    ],
    approach: [
      "We find out what is above the ceiling and how someone needs to reach it.",
      "We mark and cut the opening so it clears pipes, wiring and lights above.",
      "We frame the opening so the panel is supported and closes flush.",
      "We fill, sand and paint around the panel, and protect the room while we work.",
    ],
    subServices: [
      { title: "Bathroom Ceiling Access Panels", description: "Access to water heaters, valves and pipes above a bathroom ceiling.", image: images.subServices["ceiling-access-panels"][0] },
      { title: "Concealed Ceiling Access Panels", description: "Flush gypsum ceiling access doors that blend into a painted ceiling.", image: images.subServices["ceiling-access-panels"][1] },
      { title: "Cutting and Framing Access Openings", description: "Clean openings cut in gypsum, plasterboard and plaster ceilings.", image: images.subServices["ceiling-access-panels"][2] },
      { title: "Panel Repair and Replacement", description: "Damaged, sagging or undersized panels repaired or replaced.", image: images.subServices["ceiling-access-panels"][3] },
    ],
    process: serviceProcess["ceiling-access-panels"],
    faqs: [
      {
        question: "What is a ceiling access panel?",
        answer:
          "A ceiling access panel, also called a ceiling access panel door, ceiling access door or ceiling service hatch, is a framed opening with a removable or hinged panel in the ceiling. It lets you reach a water heater, valves, pipework, an AC unit or electrical connections above the ceiling without breaking it open.",
      },
      {
        question: "Can you fit an access panel in a drywall or gypsum ceiling?",
        answer:
          "Yes. We fit access panels in gypsum, plasterboard and drywall ceilings, which are what most Dubai apartments and villas have, and in plaster ceilings. Sheetrock is a brand name for the same kind of board, so a sheetrock ceiling access panel is the same job. The method differs by ceiling type, so send a photo and we confirm what the job needs.",
      },
      {
        question: "Do I need a bathroom ceiling access panel?",
        answer:
          "If a water heater, shut-off valve or pipework sits above your bathroom false ceiling, yes. Without a panel, every repair means cutting the ceiling. We size the panel to the equipment, so a technician can reach the connections and, if it ever needs replacing, bring the equipment through the opening.",
      },
      {
        question: "Can a ceiling access panel be hidden?",
        answer:
          "Yes. A concealed ceiling access panel sits flush with the ceiling and is painted to match, so only a thin line shows. We frame the opening so the panel closes flat, then fill, sand and paint around it.",
      },
      {
        question: "How big should a ceiling access panel be?",
        answer:
          "It depends on what is above it and what has to pass through. A valve or junction box needs a small panel, while a water heater or AC unit needs a larger one. We check the equipment before we cut and agree the size with you.",
      },
      {
        question: "Can you cut a new access panel into an existing ceiling?",
        answer:
          "Yes. We mark the position, check what is above, cut the opening, frame it and fit the panel, then fill, sand and paint the edges. We protect floors, furniture and fittings while we work.",
      },
      {
        question: "Can you repair or replace a damaged access panel?",
        answer:
          "Yes. We repair panels that sag, stick or crack at the edges, replace broken ones, and enlarge a panel that is too small to work through.",
      },
      {
        question: "Can you fit a ceiling access panel near me in Dubai?",
        answer:
          "We fit ceiling access panels in apartments, villas and offices across Dubai. Send your area and a photo of the ceiling on WhatsApp and we confirm the visit and the price before work starts.",
      },
      {
        question: "Do I need permission before cutting into the ceiling?",
        answer:
          "If you rent, ask your landlord first and check your tenancy contract. Many towers also ask contractors to register with building management and work within set hours, and we send our documents ahead.",
      },
      {
        question: "How much does a ceiling access panel cost?",
        answer:
          "It depends on the size, the ceiling type, the number of panels and the finishing needed. Send photos on WhatsApp and we confirm the price in writing before work starts.",
      },
    ],
    relatedSlugs: ["gypsum-false-ceiling", "water-heater", "leak-detection", "handyman"],
    metaDescription:
      "Ceiling access panel installation and repair in Dubai: access doors cut into gypsum, plasterboard and plaster ceilings and painted flush. Free quote.",
    guide: {
      eyebrow: "Access Panel Guide",
      title: "Where a Ceiling Access Panel Is Needed",
      description: "Common equipment hidden above Dubai ceilings.",
      items: [
        {
          title: "Water Heaters",
          text: "Many apartment heaters sit above the bathroom false ceiling. A panel sized for the heater lets a technician repair or replace it without opening the ceiling again.",
        },
        {
          title: "Valves and Pipework",
          text: "Isolation valves, joints and pipe runs above the ceiling need to be reachable if they leak or need servicing.",
        },
        {
          title: "AC Units and Ducts",
          text: "Fan coil units, dampers and duct access points above false ceilings need a way in for cleaning and checks.",
        },
        {
          title: "Electrical Connections",
          text: "Junction boxes and isolators above the ceiling should stay reachable for safe inspection and repair.",
        },
      ],
    },
    seoSection: {
      title: "Ceiling Access Panel Installation in Dubai",
      paragraphs: [
        "False ceilings hide the equipment that keeps a home running, but that equipment still needs servicing. A ceiling access panel gives a technician a clean way in, so the ceiling is not cut open and patched each time. We supply and fit ceiling access doors and panels in gypsum, plasterboard, drywall and plaster ceilings, and finish them so they close flush and take paint.",
        "Access panels often go in when a ceiling is built or repaired. Our [[gypsum and false ceiling team|/services/gypsum-false-ceiling]] plans panels into new ceilings, and we add them to existing ones. If your heater sits above the ceiling, see our [[water heater repair and replacement|/services/water-heater]] service and our guide to a [[water heater leaking from the bottom|/blog/water-heater-leaking-from-bottom]].",
        "If water is coming through the ceiling, our [[leak detection|/services/leak-detection]] team finds the source, and a panel keeps the pipework reachable afterwards. Our guide to [[water leaking from the ceiling in a Dubai apartment|/blog/ceiling-water-leak-dubai-apartment]] covers the usual causes.",
        "The ceiling around a new panel is filled, sanded and painted to match; larger repaints are covered by our [[painting service|/services/painting]]. For small jobs around the home, our [[handyman team|/services/handyman]] can help.",
        "Send a photo of the ceiling and what is above it on WhatsApp and we will tell you what size of panel the job needs before we visit.",
      ],
    },
  },
];

// Direct answers, icon cards, photos and tables kept in service-extras.ts.
for (const service of services) Object.assign(service, serviceExtras[service.slug]);

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service) {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => Boolean(s));
}

// Matches a service slug to its equivalent entry in images.projects, where one exists.
const projectImageBySlug: Record<string, string> = {
  "ac-maintenance-repair": images.projects.ac,
  electrical: images.projects.electrical,
  plumbing: images.projects.plumbing,
  painting: images.projects.painting,
  "renovation-fit-out": images.projects.renovation,
  waterproofing: images.projects.waterproofing,
  "villa-maintenance": images.projects.villa,
  "apartment-maintenance": images.projects.apartment,
};

// All distinct verified photos available for a service, for the "Our Work"
// gallery — the service photo, its sub-service photos, and a matching
// project photo where one exists. Some services override this with a
// dedicated set of lifestyle photos (see images.galleryOverrides).
export function getServiceGalleryImages(service: Service): string[] {
  const override = images.galleryOverrides[service.slug];
  if (override) return override;

  const candidates = [
    service.image,
    ...service.subServices.map((sub) => sub.image),
    projectImageBySlug[service.slug],
  ].filter((src): src is string => Boolean(src));

  return Array.from(new Set(candidates));
}

// Photos for inline use beside the page copy: the service's other photos,
// never the hero image itself, so a page does not repeat its hero.
export function getServiceContentImages(service: Service): string[] {
  const pool = [...getServiceGalleryImages(service), ...service.subServices.map((sub) => sub.image)];
  const unique = Array.from(new Set(pool.filter((src) => src && src !== service.heroImage)));
  return unique.length > 0 ? unique : [service.heroImage];
}

export const featuredServiceSlugs = [
  "ac-maintenance-repair",
  "electrical",
  "plumbing",
  "painting",
  "carpentry",
  "waterproofing",
  "tiling",
  "renovation-fit-out",
  "property-maintenance",
];

export const tradeServices = services.filter((s) => s.category === "trade");
export const propertyServices = services.filter((s) => s.category === "property");

// Price guides (src/lib/price-guides.ts) go after each service's own extra sections.
for (const service of services) {
  const guides = priceGuides[service.slug];
  if (guides) service.extraSections = [...(service.extraSections ?? []), ...guides];
}
