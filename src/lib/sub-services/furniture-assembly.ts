import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["furniture-assembly"];

export const furnitureAssemblySubServices: SubServicePage[] = [
  {
    parent: "furniture-assembly",
    slug: "beds-wardrobes-assembly",
    cardTitle: "Beds & Wardrobes",
    title: "Bed and Wardrobe Assembly",
    seoTitle: "Bed & Wardrobe Assembly",
    metaDescription:
      "Bed, wardrobe and chest of drawers assembly in Dubai: flat-pack furniture assembled, levelled and fixed to the wall where needed. Free quote.",
    tagline: "Beds, wardrobes and drawers assembled and levelled",
    quickAnswer:
      "Bed and wardrobe assembly puts together flat-pack beds, wardrobes and chests of drawers so they are square, stable and safe. We follow the manufacturer's instructions, check the parts first, level the furniture and fix tall wardrobes to the wall so they cannot tip.",
    intro: [
      "Beds and wardrobes are the biggest pieces of flat-pack furniture most people buy, and the easiest to get wrong. One misaligned panel or missed fixing can leave a wardrobe door that will not close or a bed that creaks, and an unsecured tall wardrobe can tip, which is a serious risk for children.",
      "We check the parts against the instructions before starting, assemble the furniture so it is square and level, adjust the doors and drawers and fix tall units to the wall using fixings suited to the wall type. Several items can be done in one visit. For desks and storage see [[desk and office furniture assembly|/services/furniture-assembly/desks-office-furniture-assembly]] and for wall fixing see [[furniture wall fixing|/services/furniture-assembly/furniture-wall-fixing]]. The full service is on our [[furniture assembly|/services/furniture-assembly]] page.",
    ],
    signs: [
      "New flat-pack beds, wardrobes or drawers waiting in boxes",
      "A move into a new home with several items to set up",
      "Wardrobe doors that do not align or close properly",
      "A bed frame that wobbles, creaks or has been assembled badly",
      "A tall wardrobe that is not fixed to the wall",
    ],
    scope: [
      { title: "Parts and Instructions Check", text: "We check that all the parts and fixings are there and read the instructions before starting." },
      { title: "Bed Assembly", text: "Bed frames, headboards and storage beds are assembled so they are solid, level and quiet." },
      { title: "Wardrobe Assembly", text: "Hinged and sliding wardrobes are assembled, with rails, shelves and doors fitted and aligned." },
      { title: "Chests of Drawers", text: "Drawers are assembled and adjusted so they slide smoothly and sit flush." },
      { title: "Wall Fixing", text: "Tall wardrobes and units are fixed to the wall with fixings suited to the wall type." },
      { title: "Packaging Removal", text: "Cardboard and packaging are cleared away on request." },
    ],
    steps: [
      { title: "Tell Us What You Have", description: "Send the product names or photos of the boxes and the number of items on WhatsApp." },
      { title: "Confirm Scope and Price", description: "We confirm what is involved and the price, and agree a visit time." },
      { title: "Assemble and Fix", description: "We assemble each piece, level it and fix tall units to the wall, protecting your floors." },
      { title: "Check and Clear Up", description: "We check every door and drawer and clear packaging on request." },
    ],
    factors: [
      "The number and size of items",
      "How complex the product is, such as sliding-door wardrobes or storage beds",
      "Whether pieces are to be fixed to the wall",
      "The wall type for any fixings",
      "Whether packaging has to be cleared",
    ],
    faqs: [
      {
        question: "Do you assemble flat-pack furniture in Dubai?",
        answer:
          "Yes. We assemble beds, wardrobes, drawers and other flat-pack furniture in homes and offices, and fix tall units to the wall where needed.",
      },
      {
        question: "Can you assemble furniture from any store?",
        answer:
          "Yes, from any retailer. Send the product name or a photo so we can confirm what is involved.",
      },
      {
        question: "Why should a wardrobe be fixed to the wall?",
        answer:
          "A tall wardrobe can tip, particularly if drawers or doors are opened or a child climbs it. Fixing it to the wall prevents that.",
      },
      {
        question: "Can you fix a wobbly bed or wardrobe I already own?",
        answer:
          "Often, yes. Wobbly furniture is usually loose fixings or a misaligned panel, and we re-tighten and re-align it. Tell us what you have and we confirm what is involved.",
      },
      {
        question: "How much does bed and wardrobe assembly cost?",
        answer:
          "It depends on the number and type of items. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["carpentry", "handyman", "move-in-move-out-maintenance"],
  },
  {
    parent: "furniture-assembly",
    slug: "desks-office-furniture-assembly",
    cardTitle: "Desks & Office Furniture",
    title: "Desk and Office Furniture Assembly",
    seoTitle: "Desk & Office Furniture Assembly",
    metaDescription:
      "Desk and office furniture assembly in Dubai: workstations, desks, drawers and storage assembled quickly for offices and home workspaces. Free quote.",
    tagline: "Workstations and office furniture set up quickly",
    quickAnswer:
      "Desk and office furniture assembly sets up workstations, desks, pedestals, storage and meeting furniture so they are stable, aligned and ready to use. We assemble several items in a single visit, which suits new offices, moves and home workspaces.",
    intro: [
      "Setting up an office means assembling a lot of furniture in a short time, and delivery schedules rarely leave much slack before staff arrive. Desks that wobble, drawers that do not close and workstations that are not aligned make a poor first impression and are tiring to work at.",
      "We assemble desks, workstations, pedestals, storage and similar furniture, aligned and level, and can fix units to walls or each other where needed. For several items we plan the visit so they are done together, and we clear packaging on request. See [[renovation and fit-out|/services/renovation-fit-out]] for fit-out works and [[handyman services|/services/handyman]] for small fixes. The full service is on our [[furniture assembly|/services/furniture-assembly]] page.",
    ],
    signs: [
      "A new or relocated office with furniture still in boxes",
      "A home workspace to set up",
      "Workstations that need aligning and linking together",
      "Desks or pedestals that wobble or do not close properly",
      "Many items to assemble to a deadline",
    ],
    scope: [
      { title: "Desk Assembly", text: "Desks and workstations are assembled square and level, with cable management parts fitted where supplied." },
      { title: "Pedestals and Drawers", text: "Drawer units are assembled and adjusted so they slide smoothly and lock correctly." },
      { title: "Storage and Shelving", text: "Cabinets, bookcases and filing storage are assembled and fixed where needed." },
      { title: "Meeting and Reception Furniture", text: "Tables, counters and similar pieces are assembled and positioned." },
      { title: "Alignment and Linking", text: "Rows of workstations are lined up and linked so the layout is straight." },
      { title: "Packaging Removal", text: "Cardboard and packaging are cleared away on request." },
    ],
    steps: [
      { title: "Send the Item List", description: "Send the product names or a delivery list and the layout on WhatsApp." },
      { title: "Confirm Scope and Timing", description: "We confirm the scope, price and a time that suits your working hours or deadline." },
      { title: "Assemble and Position", description: "Furniture is assembled and positioned according to your layout." },
      { title: "Check and Clear Up", description: "We check every item and clear away packaging on request." },
    ],
    factors: [
      "The number of desks and items",
      "Whether the furniture is simple or complex, such as sit-stand desks",
      "Whether units are to be fixed to the wall or linked together",
      "The deadline and whether work is out of hours",
      "Whether packaging has to be cleared",
    ],
    faqs: [
      {
        question: "Can you assemble office furniture?",
        answer:
          "Yes. We assemble desks, workstations, drawers and storage for offices, and several items can be assembled in one visit.",
      },
      {
        question: "Can you work outside office hours?",
        answer:
          "Where practical, yes. Tell us when you need it done and we confirm what we can arrange.",
      },
      {
        question: "Can you assemble a large number of desks to a deadline?",
        answer:
          "We plan the visit around the number of items and your timing. Tell us the quantity and the deadline and we confirm what is realistic.",
      },
      {
        question: "Do you assemble standing desks and ergonomic chairs?",
        answer:
          "Send the product details and we confirm. Many such products can be assembled, but complex mechanisms depend on the model.",
      },
      {
        question: "How much does office furniture assembly cost?",
        answer:
          "It depends on the number and type of items. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["renovation-fit-out", "commercial-maintenance", "handyman"],
  },
  {
    parent: "furniture-assembly",
    slug: "shelving-tv-unit-assembly",
    cardTitle: "Shelving & TV Units",
    title: "Shelving and TV Unit Assembly",
    seoTitle: "Shelving & TV Unit Assembly",
    metaDescription:
      "Shelving and TV unit assembly in Dubai: bookcases, shelves and TV units assembled and fixed securely to the wall. Free quote.",
    tagline: "Shelves and TV units assembled and fixed securely",
    quickAnswer:
      "Shelving and TV unit assembly puts together bookcases, shelving units and TV stands, levels them and fixes them to the wall where needed so they are stable. We check the wall type first so the fixings suit it.",
    intro: [
      "Shelving and TV units look simple but carry real weight, with books, decor, a television and cables. If they are not level, fixed properly and suited to the wall, they wobble or lean, and a tall bookcase or a heavy TV can be dangerous if it tips.",
      "We assemble the unit following the manufacturer's instructions, level it on the floor and fix it to the wall with fixings suited to the wall type. We can also route cables neatly where the unit allows. If you want a wall-mounted TV rather than a unit, see [[handyman services|/services/handyman]]; for fitted shelving made to measure, see [[custom shelving and partitions|/services/carpentry/custom-shelving-partitions]]. The full service is on our [[furniture assembly|/services/furniture-assembly]] page.",
    ],
    signs: [
      "A bookcase or shelving unit in a box waiting to be built",
      "A TV unit or stand that needs assembling",
      "A tall unit that leans or wobbles",
      "Shelves that sag or pull away from the wall",
      "A TV that sits on a unit which is not fixed",
    ],
    scope: [
      { title: "Assembly", text: "Bookcases, shelving units, TV units and display units are assembled following the instructions." },
      { title: "Levelling", text: "The unit is levelled on the floor so doors, drawers and shelves line up and it does not rock." },
      { title: "Wall Fixing", text: "Tall or top-heavy units are fixed to the wall with fixings suited to the wall type." },
      { title: "Shelf and Door Adjustment", text: "Shelves, doors and drawers are fitted and adjusted so they sit and work properly." },
      { title: "Cable Management", text: "Cables are routed through the unit where it is designed for this, so the TV area is neat." },
      { title: "Packaging Removal", text: "Cardboard and packaging are cleared away on request." },
    ],
    steps: [
      { title: "Tell Us What You Have", description: "Send the product names or photos and where it is going on WhatsApp." },
      { title: "Confirm Scope and Price", description: "We confirm what is involved, the wall type and the price." },
      { title: "Assemble and Fix", description: "The unit is assembled, levelled and fixed to the wall, with your floor protected." },
      { title: "Check and Clear Up", description: "We check it is stable and clear packaging on request." },
    ],
    factors: [
      "The size and complexity of the unit",
      "The number of units",
      "The wall type and the fixings it needs",
      "Whether the unit has to be fixed to the wall",
      "Whether cables have to be managed",
    ],
    faqs: [
      {
        question: "Can you assemble shelving and TV units?",
        answer:
          "Yes. We assemble bookcases, shelving, TV units and similar furniture, and fix them securely to the wall where needed.",
      },
      {
        question: "Should a TV unit be fixed to the wall?",
        answer:
          "It is a good idea for tall or top-heavy units and where children are around, because it stops them tipping. We fix units with fixings suited to the wall.",
      },
      {
        question: "Can you mount my TV on the wall as well?",
        answer:
          "TV and shelf mounting is part of our handyman service. Tell us what you need and we confirm what is involved.",
      },
      {
        question: "What if the wall is hollow or tiled?",
        answer:
          "We choose fixings to suit the wall type, including plasterboard and tiled walls, and tell you if a particular wall is a problem.",
      },
      {
        question: "How much does shelving and TV unit assembly cost?",
        answer:
          "It depends on the number and complexity of the units. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["carpentry", "handyman", "electrical"],
  },
  {
    parent: "furniture-assembly",
    slug: "furniture-wall-fixing",
    cardTitle: "Wall Fixing",
    title: "Furniture Wall Fixing",
    seoTitle: "Furniture Wall Fixing",
    metaDescription:
      "Furniture wall fixing in Dubai: tall wardrobes, bookcases and units fixed to the wall to stop them tipping, with fixings suited to the wall. Free quote.",
    tagline: "Tall furniture fixed to the wall for safety",
    quickAnswer:
      "Furniture wall fixing secures wardrobes, bookcases, drawers and other tall units to the wall so they cannot tip over. We check the wall type, choose suitable fixings and fit them so the furniture is stable, including furniture you already own.",
    intro: [
      "Tall furniture can tip, particularly when drawers are pulled out, doors are opened or a child climbs it. Fixing it to the wall is a simple precaution, but it only works if the fixings suit the wall. The right fixing for solid concrete is different from the right one for plasterboard or a tiled wall.",
      "We check what the wall is made of, choose fixings suited to it and fit brackets or straps so the unit is held securely, while keeping the furniture level. This works for new furniture and for pieces already in place. If you also need the furniture assembled, see [[bed and wardrobe assembly|/services/furniture-assembly/beds-wardrobes-assembly]]. The full service is on our [[furniture assembly|/services/furniture-assembly]] page.",
    ],
    signs: [
      "A tall wardrobe, bookcase or chest of drawers that is not fixed to the wall",
      "Children or pets in the home",
      "Furniture that leans, rocks or has been bumped before",
      "A move into a new home with tall furniture",
      "A unit with heavy items on its upper shelves",
    ],
    scope: [
      { title: "Wall Check", text: "We check whether the wall is concrete, block, plasterboard or tiled and choose fixings to suit." },
      { title: "Brackets and Straps", text: "Suitable brackets or anti-tip straps are fixed to the furniture and the wall." },
      { title: "Several Items", text: "Several pieces can be fixed in one visit, including existing furniture." },
      { title: "Levelling", text: "The unit is checked for level and stability, with adjustments where the floor is uneven." },
      { title: "Tidy Finish", text: "Fixings are placed discreetly so they are hard to see, and any dust is cleaned up." },
      { title: "Advice", text: "We advise which furniture benefits most from fixing and how to load it safely." },
    ],
    steps: [
      { title: "Tell Us What to Fix", description: "Send photos of the furniture and the wall behind it on WhatsApp." },
      { title: "Check the Wall", description: "We check the wall type and confirm the fixings and the price." },
      { title: "Fix the Furniture", description: "Brackets or straps are fixed to the unit and the wall, with floors protected." },
      { title: "Check and Clean Up", description: "We check the unit is stable and clean up." },
    ],
    factors: [
      "The number of pieces to be fixed",
      "The wall type and the fixings it needs",
      "The size and weight of the furniture",
      "Whether the furniture has to be moved out first",
      "Whether the wall is tiled or has concealed pipes or cables",
    ],
    faqs: [
      {
        question: "Do you fix furniture to the wall?",
        answer:
          "Yes. We fix wardrobes, bookcases and other tall furniture to the wall with fixings suited to the wall type, so they cannot tip.",
      },
      {
        question: "Can you fix furniture I already own?",
        answer:
          "Yes. We can add fixings to existing furniture, as long as the unit can be secured safely.",
      },
      {
        question: "Will fixing furniture to the wall damage the wall?",
        answer:
          "It leaves small holes where the fixings go in. We place them discreetly and can fill them if you later remove the furniture.",
      },
      {
        question: "What about pipes and cables in the wall?",
        answer:
          "We take care before drilling and tell you if we are not confident about a particular spot. Let us know if you know where pipes or cables run.",
      },
      {
        question: "How much does wall fixing cost?",
        answer:
          "It depends on the number of pieces and the wall type. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["carpentry", "handyman", "move-in-move-out-maintenance"],
  },
];
