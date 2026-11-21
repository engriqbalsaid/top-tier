import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["cctv-installation"];

export const cctvSubServices: SubServicePage[] = [
  {
    parent: "cctv-installation",
    slug: "home-cctv-installation",
    cardTitle: "Home CCTV",
    title: "Home CCTV Installation",
    seoTitle: "Home CCTV Installation",
    metaDescription:
      "Home CCTV installation in Dubai for villas and apartments: cameras at entrances, gardens and garages, neat cabling, set-up and phone viewing. Free quote.",
    tagline: "Cameras for the entrances, gardens and garages that matter",
    quickAnswer:
      "Home CCTV installation means fitting security cameras and a recorder at your villa or apartment so you can watch the entrances and outdoor areas and review footage later. We agree camera positions with you, run the cabling, set up recording and viewing, and test it before we leave.",
    intro: [
      "A home CCTV system is only as useful as the places its cameras can see. In a villa that usually means the front door and gate, the garage or driveway, the back garden and any side passage. In an apartment it is more often the entrance door, a balcony and the hallway just inside the door. We start from what you want to see, not from a fixed number of cameras.",
      "We install the cameras, run the cabling, connect the power and set up the recorder so it saves footage you can play back. Where the system supports it, we also set up viewing on your phone. If you are renting, check with your landlord first, and in a building with shared corridors, follow the building management's rules. Our [[CCTV installation service|/services/cctv-installation]] page covers the wider service, and [[CCTV cabling and power|/services/cctv-installation/cctv-cabling-and-power]] explains how we handle the wiring.",
    ],
    signs: [
      "There is no camera at the front door, gate or garage",
      "You want to see who is at the door when you are out of the house",
      "You are away often and want to check the property from your phone",
      "An existing camera does not cover the area you actually need",
      "You have deliveries, staff or visitors and want a record of who came and when",
    ],
    scope: [
      { title: "Entrance and Gate Cameras", text: "Cameras aimed at the front door, gate and driveway so faces and vehicles are in frame, not just the sky and the wall." },
      { title: "Garden and Perimeter Cover", text: "Cameras for the garden, side passages and the back of the villa, positioned so they are not pointed at a neighbour's private space." },
      { title: "Garage and Parking Areas", text: "Cover for garage doors and parking spots, with the camera placed where the door and the car both stay in view." },
      { title: "Recorder and Storage Set-Up", text: "We connect and configure a recorder so it saves footage you can play back by date and time." },
      { title: "Phone and Remote Viewing", text: "Where the system supports it, we set up viewing on your phone and show you how to find and replay footage." },
      { title: "Neat Cabling and Safe Power", text: "We run the cables tidily and connect the power safely, isolating the supply before any electrical connection." },
    ],
    steps: [
      { title: "Tell Us What You Want to See", description: "Send photos of the entrances and outdoor areas on WhatsApp, or let us walk the property with you, and say which spots worry you most." },
      { title: "Agree Camera Positions", description: "We recommend how many cameras you need and where they should go, then confirm the price before any work starts." },
      { title: "Install, Cable and Connect", description: "We fit the cameras, run the cabling and hide it where practical, and connect the power and recorder." },
      { title: "Test Recording and Viewing", description: "We check every camera's picture, confirm recording works and that you can view footage, then show you how to use it." },
    ],
    factors: [
      "The number of cameras and how much of the property you want covered",
      "Whether the walls and ceilings allow neat cable runs or need extra work",
      "The recorder and how many days of footage you want to keep",
      "Whether you want live viewing on your phone",
      "Whether it is a villa with outdoor areas or an apartment with a single entrance",
    ],
    faqs: [
      {
        question: "How many cameras does a villa need?",
        answer:
          "It depends on the plot and what you want covered. Many villa owners start with the front door, gate or driveway, garage and back garden. We recommend a number and positions after seeing the property or your photos, and confirm the price before work starts.",
      },
      {
        question: "Can I install CCTV in a rented apartment?",
        answer:
          "Check with your landlord first, and follow the building management's rules for shared corridors and common areas. Cameras should cover your own door and space, not neighbours' private areas.",
      },
      {
        question: "Can I watch my home cameras on my phone?",
        answer:
          "Many systems allow remote viewing. We tell you what the system you choose supports and set it up where it is available.",
      },
      {
        question: "How long is footage stored?",
        answer:
          "Storage time depends on the recorder's disk size, the number of cameras and the picture quality set. We explain what you can expect from the system you choose.",
      },
      {
        question: "Do you also repair or add to an existing home CCTV system?",
        answer:
          "Yes. We can add cameras, fix cabling and repair faulty cameras. See our [[CCTV repair page|/services/cctv-installation/cctv-repair]] for what that involves.",
      },
    ],
    image: sp[0],
    related: ["locksmith", "electrical", "villa-maintenance"],
  },
  {
    parent: "cctv-installation",
    slug: "shop-and-office-cctv",
    cardTitle: "Shop & Office CCTV",
    title: "Shop and Office CCTV Installation",
    seoTitle: "Shop & Office CCTV Installation",
    metaDescription:
      "Shop and office CCTV installation in Dubai: cameras for entrances, tills, storerooms and key areas, neat cabling, recorder set-up and testing. Free quote.",
    tagline: "Cameras for entrances, tills and key areas of your business",
    quickAnswer:
      "Shop and office CCTV installation means fitting cameras and a recorder so a business can monitor its entrance, till or reception, stock areas and back-of-house spaces, and review footage if something happens. We plan coverage with you, install and cable the system, and test recording and viewing.",
    intro: [
      "A business needs cameras in different places from a home. In a shop the important views are usually the entrance, the till or counter, the shop floor and the stockroom. In an office they are the reception, the main door, shared areas and any room where equipment or documents are kept. We plan coverage around those areas and how staff and customers actually move through the space.",
      "We fit the cameras, run the cabling, connect the power and set up the recorder so it saves footage you can play back. We can work outside trading hours where possible, so the business stays open. The authorities require some commercial premises in Dubai to meet security-system requirements, so check what applies to your activity and tell us the specification you receive. Our [[commercial property maintenance|/services/commercial-maintenance]] team can also look after the building around the system.",
    ],
    signs: [
      "There is no camera on the entrance or at the till or counter",
      "Stock goes missing and you cannot tell when or how",
      "You want to see the shop or office from your phone when you are away",
      "An existing system records poorly or covers the wrong areas",
      "You are opening a new unit and need cameras fitted as part of the fit-out",
    ],
    scope: [
      { title: "Entrance and Till Cover", text: "Cameras positioned on the door and the payment counter so customers and transactions are in clear view." },
      { title: "Shop Floor and Stockroom", text: "Cover for aisles, display areas and storerooms, placed so blind spots behind shelving are kept to a minimum." },
      { title: "Reception and Open-Plan Offices", text: "Cameras for reception, shared areas and corridors, chosen to cover staff areas without pointing at desks unnecessarily." },
      { title: "Recorder, Storage and Playback", text: "A recorder sized for the number of cameras, set up so you can search and play back footage by date and time." },
      { title: "Remote Viewing for Owners", text: "Where the system supports it, owners and managers can view cameras from a phone or computer." },
      { title: "Installation Around Trading Hours", text: "Work is planned to disrupt the business as little as possible, including out-of-hours visits where practical." },
    ],
    steps: [
      { title: "Share the Layout and Priorities", description: "Send photos or a floor plan, or let us visit, and tell us which areas matter most: entrance, till, stock or back-of-house." },
      { title: "Plan Cameras and Recorder", description: "We recommend camera positions and a recorder, and confirm the price in writing before any work starts." },
      { title: "Install Without Stopping Trade", description: "We install the cameras and cabling around your opening hours, with cables hidden where the ceiling and walls allow." },
      { title: "Test and Hand Over", description: "We check every picture, confirm recording and viewing work, and show the owner or manager how to review footage." },
    ],
    factors: [
      "The size of the premises and the number of camera positions needed",
      "Ceiling type and the route available for cabling",
      "How long you need to keep footage, which affects the recorder's storage",
      "Whether the work has to happen outside trading hours",
      "Any security-system requirements that apply to your type of business",
    ],
    faqs: [
      {
        question: "How many cameras does a small shop need?",
        answer:
          "It depends on the layout. A small shop often starts with the entrance, the till and the shop floor, with more for a stockroom or back door. We recommend positions after seeing the unit or your photos and confirm the price first.",
      },
      {
        question: "Can installation be done outside opening hours?",
        answer:
          "Where practical, yes. Tell us your opening hours and we plan around them. See [[commercial property maintenance|/services/commercial-maintenance]] for how we work in occupied business premises.",
      },
      {
        question: "Do I need approval for CCTV in a commercial unit?",
        answer:
          "Check your lease and the building or mall management's rules, and find out whether the authorities set security-system requirements for your type of business. We can fit to the specification you receive.",
      },
      {
        question: "Can I view my shop cameras remotely?",
        answer:
          "Many systems allow remote viewing from a phone or computer. We explain what the system you choose supports and set it up where available.",
      },
      {
        question: "Can you replace an old system?",
        answer:
          "Yes. We can replace cameras or the recorder, reuse suitable cabling where it is in good condition, and test the new system before we finish.",
      },
    ],
    image: sp[1],
    related: ["commercial-maintenance", "electrical", "locksmith"],
  },
  {
    parent: "cctv-installation",
    slug: "cctv-cabling-and-power",
    cardTitle: "Cabling & Power",
    title: "CCTV Cabling and Power",
    seoTitle: "CCTV Cabling & Power Installation",
    metaDescription:
      "CCTV cabling and power in Dubai: neat cable runs, safe power connections and tidy terminations for new or existing camera systems. Free quote.",
    tagline: "Neat wiring and a safe power connection for every camera",
    quickAnswer:
      "CCTV cabling and power is the wiring that connects each camera to the recorder and to a power supply. Good cabling is tidy, protected and correctly terminated, and the power connection is safe, because most CCTV faults trace back to poor cables, loose connectors or bad power.",
    intro: [
      "Cameras get the attention, but the cables behind them decide whether a system works reliably. Each camera needs a route for its video signal and a source of power. Depending on the system, that is a network cable that also carries power, a coaxial cable with a separate power lead, or a wireless camera that still needs a power source. Whatever the type, the cable needs protection, proper terminations and a route away from damage.",
      "We plan the cable routes before drilling, run and fix the cables neatly, connect the connectors and power supplies, and isolate power before any electrical connection. This is useful for a new installation, for tidying up an exposed or messy older one, or when a camera has stopped working because of a cable fault. Cabling and power sit alongside our [[electrical works|/services/electrical]] and our [[CCTV installation service|/services/cctv-installation]].",
    ],
    signs: [
      "Cables hang loose or are visible along walls, ceilings or outside the building",
      "A camera loses its picture or flickers, especially after rain or heat",
      "Connectors look corroded, loose or taped together",
      "You are adding cameras and the existing cabling does not reach",
      "Power supplies or adaptors are overloaded, hot or in awkward places",
    ],
    scope: [
      { title: "Route Planning", text: "We agree the cable route first, so cables follow walls, trunking or ceiling voids instead of crossing open spaces." },
      { title: "Cable Running and Fixing", text: "We run and fix the cables neatly, protect them where they pass outside or through walls, and hide them where the structure allows." },
      { title: "Connector Termination", text: "We fit and check the connectors so the signal reaches the recorder cleanly and no joint is loose." },
      { title: "Power Supplies and Connections", text: "We connect the power safely, with the supply isolated before any electrical connection and adaptors placed sensibly." },
      { title: "Weather and Heat Protection", text: "We protect outdoor runs and joints from sun, dust and moisture, which commonly cause faults on exposed cameras." },
      { title: "Tidy-Up of Existing Cabling", text: "We can neaten exposed or messy cabling and replace damaged cables on an existing system." },
    ],
    steps: [
      { title: "Survey the Routes", description: "We look at where the cameras and recorder are or will be, and where cables can run with the least visible wiring." },
      { title: "Isolate and Prepare", description: "We isolate the power before any electrical connection and prepare the routes before fixing the cables." },
      { title: "Run, Terminate and Connect", description: "We run and fix the cables, fit the connectors, and connect each camera to the recorder and power." },
      { title: "Test Every Camera", description: "We check each camera's picture and power and confirm the recorder is saving footage." },
    ],
    factors: [
      "The distance between cameras and the recorder",
      "Whether cables can go through trunking, ceiling voids or have to run on the surface",
      "Whether we are running new cabling or repairing or extending an existing run",
      "How many cameras and power points the job involves",
      "Indoor or outdoor routes, since outdoor runs need extra protection",
    ],
    faqs: [
      {
        question: "Can CCTV cabling be hidden?",
        answer:
          "Often, yes, using trunking, ceiling voids or routes inside walls where the structure allows. Where full concealment is not practical, we run cables neatly and protect them.",
      },
      {
        question: "Why does one camera keep losing its picture?",
        answer:
          "Common causes are a damaged cable, a loose or corroded connector, or an overloaded power supply. We trace the fault and repair it. See [[CCTV repair|/services/cctv-installation/cctv-repair]] for what that involves.",
      },
      {
        question: "Is it safe to connect camera power myself?",
        answer:
          "Low-voltage camera power is simpler than mains wiring, but only a qualified electrician should make a connection to the mains supply. Our [[electrical works|/services/electrical]] team handles that.",
      },
      {
        question: "Can you extend an existing system with more cameras?",
        answer:
          "Often, yes. We check whether the recorder has spare capacity and whether the cabling can reach the new positions, then confirm the price before starting.",
      },
      {
        question: "Do you only cable systems you install?",
        answer:
          "No. We can repair, tidy or extend the cabling of an existing system as well as cable a new one.",
      },
    ],
    image: sp[2],
    contentImage: images.subServices.electrical[1],
    related: ["electrical", "cctv-installation", "commercial-maintenance"],
  },
  {
    parent: "cctv-installation",
    slug: "cctv-repair",
    cardTitle: "CCTV Repairs",
    title: "CCTV Repair",
    seoTitle: "CCTV Camera Repair",
    metaDescription:
      "CCTV repair in Dubai: cameras with no picture, systems that are not recording, faulty cables and connections diagnosed and fixed. Free quote.",
    tagline: "Faulty cameras and connections diagnosed and put right",
    quickAnswer:
      "CCTV repair finds and fixes why a camera has no picture, a recorder is not saving footage, or you cannot view a system. Common causes are cable or connector faults, power problems, a failed camera, or a recorder or network setting. We diagnose the cause first and confirm the price before repairing.",
    intro: [
      "When a CCTV system fails, it often fails quietly: a camera goes dark, the recorder stops saving, or the phone app cannot connect, and nobody notices until they need the footage. Most faults come from a few causes: a damaged cable, a loose or corroded connector, a failed power supply, a camera damaged by heat or water, or a recorder or network setting that has changed.",
      "We check the whole chain from camera to cable to power to recorder, find where the fault is, and tell you what the repair needs before we start. Repairs can include re-terminating connectors, replacing a cable or power supply, replacing a camera, and getting the recorder and viewing working again. If the system is old or poorly positioned, we tell you whether repair or [[a new installation|/services/cctv-installation]] makes more sense. Our page on [[CCTV cabling and power|/services/cctv-installation/cctv-cabling-and-power]] covers cabling faults in more detail.",
    ],
    signs: [
      "One or more cameras show no picture or a black or flickering image",
      "The recorder is not saving footage, or footage is missing for certain days",
      "You can no longer view the cameras on your phone or computer",
      "Images are blurry, washed out or have lines through them",
      "The system stops working after power cuts, heat or heavy rain",
    ],
    scope: [
      { title: "Fault Diagnosis", text: "We check the camera, cable, power supply and recorder in turn to find where the fault is, instead of swapping parts at random." },
      { title: "Cable and Connector Repair", text: "We repair or replace damaged cables and re-terminate loose or corroded connectors." },
      { title: "Power Supply Replacement", text: "We replace a failed or overloaded power supply and check the connection." },
      { title: "Camera Replacement", text: "If a camera has failed because of age, heat or water, we replace it and set it up to match the rest of the system." },
      { title: "Recorder and Settings Check", text: "We check that the recorder is saving, that the disk is working, and that time, date and recording settings are correct." },
      { title: "Remote Viewing Restored", text: "Where the system supports it, we get viewing from a phone or computer working again." },
    ],
    steps: [
      { title: "Describe What Has Stopped", description: "Tell us which cameras are affected, when it started and what changed, such as a power cut or rain, and send photos if you can." },
      { title: "Diagnose Before Quoting", description: "We check the cameras, cables, power and recorder, then explain the fault and confirm the price before repairing." },
      { title: "Repair or Replace", description: "We fix the cable, connector or power fault, or replace the failed part, and restore recording and viewing." },
      { title: "Test and Advise", description: "We check every camera and the recorder, and tell you if anything else needs attention to stop the fault coming back." },
    ],
    factors: [
      "What the fault is: a connector is quicker to fix than a failed recorder",
      "The age of the cameras and recorder and whether matching parts are available",
      "How many cameras are affected",
      "Whether cabling is easy to reach or hidden inside walls and ceilings",
      "Whether repair or replacement is better value for an older system",
    ],
    faqs: [
      {
        question: "Why has my CCTV camera stopped showing a picture?",
        answer:
          "Common causes are a damaged cable, a loose or corroded connector, a failed power supply or a faulty camera. We check each in turn and tell you what the repair needs before we start.",
      },
      {
        question: "My recorder is not saving footage. What could be wrong?",
        answer:
          "It may be a disk fault, a full disk, a changed recording setting or a power problem. We check the recorder and its disk and tell you what it needs.",
      },
      {
        question: "Is it better to repair or replace an old CCTV system?",
        answer:
          "It depends on the age of the equipment and how many faults it has. We tell you honestly whether repair is worth it or whether [[a new installation|/services/cctv-installation]] would serve you better.",
      },
      {
        question: "Can you repair a CCTV system that someone else installed?",
        answer:
          "Yes. We can diagnose and repair systems we did not install, as long as parts are available for the equipment.",
      },
      {
        question: "How much does CCTV repair cost?",
        answer:
          "It depends on the fault and the parts needed. We diagnose first and confirm the price before any repair work starts.",
      },
    ],
    image: sp[3],
    related: ["electrical", "cctv-installation", "locksmith"],
  },
];
