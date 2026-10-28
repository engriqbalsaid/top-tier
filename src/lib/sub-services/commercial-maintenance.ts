import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["commercial-maintenance"];

export const commercialMaintenanceSubServices: SubServicePage[] = [
  {
    parent: "commercial-maintenance",
    slug: "office-ac-electrical-maintenance",
    cardTitle: "Office AC & Electrical Maintenance",
    title: "Office AC and Electrical Maintenance",
    seoTitle: "Office AC & Electrical Maintenance",
    metaDescription:
      "Office AC and electrical maintenance in Dubai: cooling and electrical systems serviced and checked on a schedule, with out-of-hours work available. Free quote.",
    tagline: "Keeping office cooling and electrical systems running reliably",
    quickAnswer:
      "Office AC and electrical maintenance services the cooling and electrical systems of an office on a schedule, so faults are found before they stop work. Visits can be planned outside business hours, and we keep a history of what was done so recurring issues are easy to spot.",
    intro: [
      "When the AC fails in an office or a breaker trips, work stops and staff and visitors notice at once. Both systems wear gradually, and the failures that cause the most disruption are usually the ones nobody had checked: dirty filters and drain lines, loose connections and overloaded circuits.",
      "We service the AC units and inspect the electrical installation and fix faults, planned around your working hours. We agree response priorities with you in advance, and keep a maintenance history. See [[AC maintenance and repair|/services/ac-maintenance-repair]] and [[electrical services|/services/electrical]] for the technical side, and our [[maintenance contracts|/maintenance-contracts]] for scheduled cover. The full service is on our [[commercial maintenance|/services/commercial-maintenance]] page.",
    ],
    signs: [
      "AC that cools unevenly, leaks or makes noise during office hours",
      "Breakers that trip when many devices are in use",
      "Sockets, lights or distribution boards that have not been checked",
      "No maintenance schedule for the office",
      "Staff complaints about temperature or power problems",
    ],
    scope: [
      { title: "AC Servicing", text: "Indoor and outdoor units are cleaned, checked and tested so they cool properly and drain freely." },
      { title: "Electrical Inspection", text: "The distribution board, circuits, sockets and lighting are checked for faults and overload." },
      { title: "Fault Repairs", text: "Faults found are repaired, with larger work quoted first." },
      { title: "Out-of-Hours Visits", text: "Work can be scheduled outside business hours to avoid disrupting staff." },
      { title: "Maintenance History", text: "We keep a record of visits and findings so recurring problems are easy to track." },
      { title: "Agreed Priorities", text: "Response priorities are agreed with you in advance, not decided on the day." },
    ],
    steps: [
      { title: "Tell Us About the Office", description: "Tell us the size, the number of AC units and any problems on WhatsApp." },
      { title: "Agree the Plan", description: "We agree what is covered, how often and when, including any out-of-hours visits." },
      { title: "Service and Inspect", description: "We service the AC and inspect the electrical systems at the agreed times." },
      { title: "Report", description: "We report what we found, repair what we can and quote for the rest." },
    ],
    factors: [
      "The size of the office and the number of AC units",
      "The age and condition of the systems",
      "Visit frequency and whether it is a contract",
      "Whether work is out of hours",
      "The amount of repair work found",
    ],
    faqs: [
      {
        question: "Can maintenance be scheduled outside business hours?",
        answer:
          "Yes. Work can be scheduled outside business hours to avoid disrupting staff or customers.",
      },
      {
        question: "Can you provide a maintenance contract for our office?",
        answer:
          "Yes. We can set up scheduled visits under a maintenance contract. Tell us what you need and we confirm what is covered.",
      },
      {
        question: "Do you offer priority response for contract clients?",
        answer:
          "Response priorities are agreed in advance with contract clients. We confirm what applies when we set up the plan.",
      },
      {
        question: "Can you service ducted and central AC as well as split units?",
        answer:
          "Yes, we service the common AC types in offices. Send details of your systems and we confirm.",
      },
      {
        question: "How much does office AC and electrical maintenance cost?",
        answer:
          "It depends on the size of the office, the systems and the visit frequency. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["ac-maintenance-repair", "electrical", "property-maintenance"],
  },
  {
    parent: "commercial-maintenance",
    slug: "workspace-it-equipment-care",
    cardTitle: "Workspace & IT Equipment Care",
    title: "Workspace and IT Equipment Care",
    seoTitle: "Workspace & IT Equipment Care",
    metaDescription:
      "Workspace and office equipment care in Dubai: desks, workstations and the physical setup of office IT equipment set up and kept running. Free quote.",
    tagline: "Keeping desks, workstations and office IT equipment running smoothly",
    quickAnswer:
      "Workspace and IT equipment care looks after the physical side of a working office: assembling and moving desks and workstations, fixing power and socket problems and keeping equipment positions and cabling tidy and safe. For specialist IT work we coordinate around your IT provider.",
    intro: [
      "A working office relies on more than its IT: desks that are stable, sockets in the right place, cabling that does not trail across the floor and equipment that is not overloaded on a single circuit. Problems here cause downtime that looks like an IT fault but is physical.",
      "We deal with the physical side: setting up and aligning workstations, assembling furniture, checking sockets and power to desks, and tidying how equipment is positioned and powered. We do not replace your IT provider; for specialist IT work we coordinate around them. Tell us what you need and we confirm what we can cover. See [[desk and office furniture assembly|/services/furniture-assembly/desks-office-furniture-assembly]] and [[renovation and fit-out|/services/renovation-fit-out]] for related work. The full service is on our [[commercial maintenance|/services/commercial-maintenance]] page.",
    ],
    signs: [
      "Desks or workstations that wobble, are misaligned or need moving",
      "Sockets that do not reach desks, or power strips overloaded",
      "Cabling trailing across floors",
      "A relocated or expanding office team",
      "Equipment that keeps losing power at one desk",
    ],
    scope: [
      { title: "Workstation Setup", text: "Desks and workstations are assembled, aligned and positioned according to your layout." },
      { title: "Socket and Power Checks", text: "Sockets and power to desks are checked, and faulty ones are repaired or replaced." },
      { title: "Overload Check", text: "We check for overloaded sockets and power strips and advise on safer arrangements." },
      { title: "Cable Tidying", text: "Cabling is routed and tidied so it does not trail across floors." },
      { title: "Moves and Reconfiguration", text: "Desks and equipment positions are changed when the team or layout changes." },
      { title: "Coordination With Your IT Provider", text: "We coordinate around your IT provider so network and software work and our physical work do not clash." },
    ],
    steps: [
      { title: "Tell Us What You Need", description: "Send the layout, the number of desks and any problems on WhatsApp." },
      { title: "Agree the Scope", description: "We confirm what we can cover, the timing and the price." },
      { title: "Set Up and Check", description: "We set up the workstations and check the power and cabling." },
      { title: "Hand Over", description: "We check every workstation with you and tidy up." },
    ],
    factors: [
      "The number of desks and workstations",
      "Whether new sockets or power are needed",
      "How much cabling is to be tidied",
      "Whether work is out of hours",
      "Whether coordination with an IT provider is needed",
    ],
    faqs: [
      {
        question: "Can you do IT support such as networks and software?",
        answer:
          "Our work covers the physical side of the workspace. For networks, servers and software we coordinate around your IT provider. Tell us what you need and we confirm what we can do.",
      },
      {
        question: "Can you move desks when we reorganise the office?",
        answer:
          "Yes. We can reposition and reassemble desks and workstations, ideally out of hours so work is not disrupted.",
      },
      {
        question: "Can you add or fix sockets near desks?",
        answer:
          "Yes. We can check, repair or add sockets where practical. Larger electrical changes are quoted first.",
      },
      {
        question: "Can this be done outside working hours?",
        answer:
          "Yes. We can schedule work outside working hours to avoid disruption.",
      },
      {
        question: "How much does workspace care cost?",
        answer:
          "It depends on the scope and size of the office. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["furniture-assembly", "electrical", "renovation-fit-out"],
  },
  {
    parent: "commercial-maintenance",
    slug: "out-of-hours-scheduled-work",
    cardTitle: "Out-of-Hours Scheduled Work",
    title: "Out-of-Hours Scheduled Work",
    seoTitle: "Out-of-Hours Maintenance",
    metaDescription:
      "Out-of-hours scheduled maintenance in Dubai: repairs and servicing for offices and shops planned outside business hours to avoid disruption. Free quote.",
    tagline: "Work scheduled outside business hours to avoid disruption",
    quickAnswer:
      "Out-of-hours scheduled work carries out maintenance and repairs at times that suit the business, such as evenings or weekends, so staff and customers are not disturbed. We agree the schedule, access and scope in advance and leave the premises ready for opening.",
    intro: [
      "Some work cannot sensibly be done while a business is open: noisy repairs, jobs that need the power or water off, painting, and AC work that blocks access. Doing them during business hours costs sales or productivity, while doing them out of hours needs planning and access.",
      "We plan the work with you, agree the time window, access and any building management requirements and leave the premises clean and ready for opening. Response priorities are agreed in advance. See [[commercial maintenance|/services/commercial-maintenance]] for the full service and [[maintenance contracts|/maintenance-contracts]] for regular cover. If an issue is an emergency, see [[emergency maintenance|/services/emergency-maintenance]].",
    ],
    signs: [
      "Work that needs power or water off, or blocks customer access",
      "Noisy or dusty work in an open office or shop",
      "A shop or restaurant that cannot close during opening hours",
      "A building with restricted access times",
      "Staff complaints about disruption from maintenance work",
    ],
    scope: [
      { title: "Planning the Window", text: "We agree the time window with you, such as evenings or weekends, and what is to be done in it." },
      { title: "Access and Permits", text: "Access and any permits or building management requirements are arranged in advance." },
      { title: "Scheduled Repairs and Servicing", text: "AC, electrical, plumbing and general repairs are carried out in the agreed window." },
      { title: "Protection of the Premises", text: "Floors, stock and furniture are protected while we work." },
      { title: "Ready for Opening", text: "The premises are left clean and the systems tested, ready for opening." },
      { title: "Follow-Up", text: "We tell you what was done and anything that needs attention next." },
    ],
    steps: [
      { title: "Tell Us the Work and Hours", description: "Tell us what is needed and when the premises are closed on WhatsApp." },
      { title: "Agree the Schedule", description: "We agree the time window, access and price in advance." },
      { title: "Carry Out the Work", description: "The work is carried out in the window, with the premises protected." },
      { title: "Hand Back", description: "We clean up, test the systems and tell you what was done." },
    ],
    factors: [
      "The type and amount of work",
      "The time window and whether it is a weekend or night",
      "Building access and permit requirements",
      "The size of the premises",
      "Whether the work is one-off or recurring",
    ],
    faqs: [
      {
        question: "Can maintenance be scheduled outside business hours?",
        answer:
          "Yes. Work can be scheduled outside business hours to avoid disrupting staff or customers.",
      },
      {
        question: "Do out-of-hours visits cost more?",
        answer:
          "We confirm the price before any work starts, including the timing. Tell us the hours you need and we quote accordingly.",
      },
      {
        question: "Can you work at weekends or at night?",
        answer:
          "Where practical, yes. Tell us what you need and we confirm what we can arrange, subject to building access rules.",
      },
      {
        question: "What if something urgent happens during opening hours?",
        answer:
          "Urgent problems are dealt with through our emergency service. We agree response priorities in advance with contract clients.",
      },
      {
        question: "How much does out-of-hours work cost?",
        answer:
          "It depends on the work and the time. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["emergency-maintenance", "property-maintenance", "painting"],
  },
  {
    parent: "commercial-maintenance",
    slug: "multi-floor-coordination",
    cardTitle: "Multi-Floor Coordination",
    title: "Multi-Floor Coordination",
    seoTitle: "Multi-Floor Maintenance Coordination",
    metaDescription:
      "Multi-floor maintenance coordination in Dubai: one team coordinated across several floors or units, with a single point of contact. Free quote.",
    tagline: "Coordinated maintenance across multiple floors or units",
    quickAnswer:
      "Multi-floor coordination runs maintenance across several floors or units with one team and one point of contact, instead of separate contractors for each. We plan access floor by floor, keep a maintenance history and can combine work into a single invoice where it suits.",
    intro: [
      "A business that spans several floors or units has several maintenance problems at once, and managing separate contractors for each is time-consuming. Access, timing and priorities have to be agreed with different tenants and the building, and work on one floor can affect another.",
      "We coordinate one team across the floors or units, plan access and sequence so work does not clash, and keep a maintenance history for the whole property. Response priorities are agreed in advance, and a single invoice for multiple properties may be possible; tell us what you need. See [[commercial maintenance|/services/commercial-maintenance]] and [[maintenance contracts|/maintenance-contracts]]. The full service is on our [[property maintenance|/services/property-maintenance]] page.",
    ],
    signs: [
      "An office or business spread over several floors or units",
      "Several contractors doing separate jobs in one building",
      "Repeated faults on different floors with no central record",
      "A need for one point of contact for the whole property",
      "Work that has to be sequenced floor by floor",
    ],
    scope: [
      { title: "Property Survey", text: "We survey the floors or units and list the maintenance needs of each." },
      { title: "Access Planning", text: "We plan access floor by floor with tenants and building management." },
      { title: "One Team", text: "One team carries out AC, electrical, plumbing and general work across the floors." },
      { title: "Sequenced Schedule", text: "Work is sequenced so one floor's work does not disrupt another." },
      { title: "Maintenance History", text: "A single record is kept of what was done on each floor or unit." },
      { title: "Single Point of Contact", text: "You deal with one coordinator for the whole property." },
    ],
    steps: [
      { title: "Tell Us About the Property", description: "Send the floors, units and the main problems on WhatsApp." },
      { title: "Survey and Plan", description: "We survey, agree priorities and plan the schedule with you." },
      { title: "Carry Out the Work", description: "One team carries out the work across the floors in sequence." },
      { title: "Report", description: "We report by floor or unit and keep the record for next time." },
    ],
    factors: [
      "The number of floors or units",
      "The mix of AC, electrical, plumbing and other work",
      "Access arrangements for each floor",
      "Whether work is out of hours",
      "Whether it is one-off or a regular contract",
    ],
    faqs: [
      {
        question: "Do you support multi-unit or multi-floor properties?",
        answer:
          "Yes. One team can be coordinated across multiple units or floors, with one point of contact.",
      },
      {
        question: "Can you provide a single invoice for multiple properties?",
        answer:
          "Often yes. Tell us how many properties and how you would like to be invoiced, and we confirm what we can do.",
      },
      {
        question: "Can this be part of a maintenance contract?",
        answer:
          "Yes. Multi-floor coordination works well under a contract with scheduled visits and agreed priorities.",
      },
      {
        question: "How do you avoid disturbing tenants on other floors?",
        answer:
          "We plan access and sequence work with tenants and building management, and can schedule noisy work out of hours.",
      },
      {
        question: "How much does multi-floor coordination cost?",
        answer:
          "It depends on the number of floors and the work involved. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["commercial-maintenance", "property-maintenance", "emergency-maintenance"],
  },
];
