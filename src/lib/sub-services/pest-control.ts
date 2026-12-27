import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["pest-control"];

export const pestControlSubServices: SubServicePage[] = [
  {
    parent: "pest-control",
    slug: "cockroach-ant-control",
    cardTitle: "Cockroach & Ant Control",
    title: "Cockroach and Ant Control",
    seoTitle: "Cockroach & Ant Control",
    metaDescription:
      "Cockroach and ant control in Dubai: kitchens, bathrooms and drains inspected and treated where pests collect, with prevention advice. Free quote.",
    tagline: "Kitchens, bathrooms and drains treated where pests collect",
    quickAnswer:
      "Cockroach and ant control finds where the pests are living and coming from, treats those areas, and advises on the cleaning and sealing that stops them returning. We inspect first so the treatment matches the pest and the property.",
    intro: [
      "Cockroaches and ants are drawn to food, water and warmth, which is why they gather in kitchens, bathrooms, around drains and behind appliances. What you see is usually a small part of the problem, because most of the colony stays hidden in gaps, voids and wall cavities.",
      "We inspect to find the entry points and hiding places, treat the affected areas and tell you how to prepare the property before the visit and what to expect afterwards. We also point out what attracts pests, such as leaks, blocked drains and stored food. See [[drain cleaning|/services/drain-cleaning]] for drains and [[deep cleaning|/services/deep-cleaning]] to clean the kitchen afterwards. The full service is on our [[pest control|/services/pest-control]] page.",
    ],
    signs: [
      "Live cockroaches or ants seen in the kitchen or bathrooms, especially at night",
      "Ant trails to food, sinks or pet bowls",
      "Small dark droppings or egg cases behind appliances and in cabinets",
      "A musty or oily smell in cupboards and under sinks",
      "Pests appearing after drain blockages or leaks",
    ],
    scope: [
      { title: "Property Inspection", text: "We check kitchens, bathrooms, drains, appliances and gaps to find where the pests live and enter." },
      { title: "Targeted Treatment", text: "The affected areas are treated with products and methods suited to the pest and the property." },
      { title: "Drains and Damp Areas", text: "We check and treat the drains and damp areas that attract and shelter pests." },
      { title: "Entry Points and Gaps", text: "We point out gaps around pipes, doors and cabinets so you can seal them." },
      { title: "Preparation Advice", text: "We tell you how to prepare the kitchen and whether people or pets should stay out for a period." },
      { title: "Follow-Up", text: "We agree a follow-up visit where the pest needs more than one treatment." },
    ],
    steps: [
      { title: "Describe the Problem", description: "Tell us what you are seeing and where. A photo on WhatsApp helps us identify the pest." },
      { title: "Inspect", description: "We inspect the property, find the source and agree the treatment and price." },
      { title: "Treat", description: "We treat the affected areas after you have followed our preparation advice." },
      { title: "Advise and Follow Up", description: "We explain what to expect, how to keep pests away and when you need a follow-up." },
    ],
    factors: [
      "The pest involved and how established the infestation is",
      "The size of the property and the number of affected areas",
      "Whether there are leaks, drains or gaps feeding the problem",
      "Whether you need a follow-up visit",
      "Whether it is a home or a commercial kitchen",
    ],
    faqs: [
      {
        question: "Why do I keep seeing cockroaches after cleaning?",
        answer:
          "Cleaning removes food, but the colony usually lives in hidden gaps, cabinets and wall voids. Treating those areas, and fixing leaks and gaps, is what stops them returning.",
      },
      {
        question: "Do I need to leave the property during treatment?",
        answer:
          "We tell you before the visit how to prepare the property and whether people or pets should stay out for a period, because it depends on the treatment used.",
      },
      {
        question: "Will one visit be enough?",
        answer:
          "Sometimes. Established infestations often need a follow-up, and we agree that with you when we quote.",
      },
      {
        question: "Can you treat ants outdoors as well as indoors?",
        answer:
          "We treat common household ants at the property. Send a photo and tell us where they are and we confirm what we can do.",
      },
      {
        question: "How much does cockroach and ant control cost?",
        answer:
          "It depends on the pest, the size of the property and whether the treatment needs follow-up visits. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["deep-cleaning", "drain-cleaning", "leak-detection"],
  },
  {
    parent: "pest-control",
    slug: "bed-bug-treatment",
    cardTitle: "Bed Bug Treatment",
    title: "Bed Bug Treatment",
    seoTitle: "Bed Bug Treatment",
    metaDescription:
      "Bed bug treatment in Dubai: bedrooms, mattresses and furniture inspected and treated, with preparation and follow-up advice. Free quote.",
    tagline: "Bedrooms and furniture inspected and treated",
    quickAnswer:
      "Bed bug treatment inspects the bed, mattress, furniture and surrounding gaps for bed bugs and treats the affected areas. We explain how to prepare the room, what to wash and what to expect, and arrange a follow-up where needed.",
    intro: [
      "Bed bugs are small insects that hide in mattress seams, bed frames, headboards and furniture during the day and feed at night. They often arrive in luggage or second-hand furniture, and bites alone can be hard to tell from other insect bites, so a proper inspection matters before any treatment.",
      "We inspect the bed and the surrounding furniture, skirting and gaps, treat the areas where we find bed bugs and tell you what to do with bedding and clothes. Bed bugs rarely clear in a single step, so a follow-up is often part of the plan. For cleaning the mattress afterwards, see [[mattress cleaning|/services/sofa-carpet-cleaning/mattress-cleaning]]. The full service is on our [[pest control|/services/pest-control]] page.",
    ],
    signs: [
      "Itchy bites in lines or clusters after sleeping",
      "Small dark spots on the mattress, sheets or bed frame",
      "Tiny rust-coloured stains on bedding",
      "Live insects or shed skins in mattress seams or behind headboards",
      "A recent stay away, second-hand furniture or new luggage",
    ],
    scope: [
      { title: "Bed and Furniture Inspection", text: "We check the mattress seams, bed frame, headboard and nearby furniture for bed bugs and signs of them." },
      { title: "Room Inspection", text: "Skirting, sockets, curtains and gaps around the bed are checked for hiding places." },
      { title: "Targeted Treatment", text: "We treat the areas where we find bed bugs, with methods suited to the room and the furniture." },
      { title: "Bedding and Clothing Advice", text: "We explain how to wash and handle bedding and clothes so the treatment is not undone." },
      { title: "Preparation and Re-Entry", text: "We tell you how to prepare the room and how long to stay out of it afterwards." },
      { title: "Follow-Up Visit", text: "A follow-up is agreed to check the treatment has worked and re-treat if needed." },
    ],
    steps: [
      { title: "Tell Us What You Have Noticed", description: "Describe the bites or marks and send a photo if you can. We book an inspection." },
      { title: "Inspect", description: "We check the bed and room, confirm whether it is bed bugs and agree the plan and price." },
      { title: "Prepare and Treat", description: "You follow our preparation advice, then we treat the affected areas." },
      { title: "Follow Up", description: "We review the result and re-treat or advise as agreed." },
    ],
    factors: [
      "How many rooms and beds are affected",
      "How established the infestation is",
      "The amount of furniture and clutter we have to check",
      "Whether the treatment needs more than one visit",
      "How well you can prepare the room beforehand",
    ],
    faqs: [
      {
        question: "How do I know if it is bed bugs?",
        answer:
          "Look for small dark spots on the mattress or sheets, rust-coloured stains and live insects in seams and behind headboards. Bites alone are not enough to tell, so we inspect to confirm.",
      },
      {
        question: "Do I have to throw away my mattress?",
        answer:
          "Not always. We can treat many mattresses, but a heavily infested or damaged one may be better replaced. We advise after the inspection.",
      },
      {
        question: "Do I need to wash all my bedding?",
        answer:
          "We usually advise washing and drying bedding and clothes at a high temperature, and we give you the specifics when we inspect.",
      },
      {
        question: "Will one treatment get rid of them?",
        answer:
          "Often not on its own. Bed bugs hide well, so a follow-up visit is commonly part of the plan.",
      },
      {
        question: "How much does bed bug treatment cost?",
        answer:
          "It depends on the number of rooms, the size of the infestation and whether the treatment needs follow-up visits. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["sofa-carpet-cleaning", "deep-cleaning", "move-in-move-out-maintenance"],
  },
  {
    parent: "pest-control",
    slug: "rodent-control",
    cardTitle: "Rodent Control",
    title: "Rodent Control",
    seoTitle: "Rodent Control & Exterminator",
    metaDescription:
      "Rodent control in Dubai: rats and mice exterminated in homes, shops and warehouses, with signs traced and entry points found. Free quote.",
    tagline: "Signs of rodents traced and entry points identified",
    quickAnswer:
      "Rodent control traces the signs of rats or mice back to where they are living and getting in, treats the problem, and identifies the gaps that need sealing so they do not return. Finding and closing the entry points is as important as the treatment.",
    intro: [
      "Rats and mice squeeze through surprisingly small gaps around pipes, doors, vents and cable entries, and then nest in voids, ceilings and storage areas. They gnaw cables and packaging, contaminate food and leave droppings, so it is worth acting once you notice the first signs.",
      "We look for droppings, gnaw marks, runs and nesting spots to understand how many there are and where they come from, then treat and flag the entry points that need sealing. Gnawed wiring is a safety concern, and you may want to have it checked through our [[electrical services|/services/electrical]]. The full service is on our [[pest control|/services/pest-control]] page.",
    ],
    signs: [
      "Droppings in cupboards, behind appliances or in the ceiling void",
      "Chewed packaging, food or cables",
      "Scratching or scurrying noises at night, especially in ceilings and walls",
      "Greasy rub marks along skirting and pipes",
      "A musty, ammonia-like smell in storage areas",
    ],
    scope: [
      { title: "Signs and Activity Check", text: "We look for droppings, gnaw marks, runs and nests to understand how active the problem is." },
      { title: "Entry Point Survey", text: "We trace likely entry points around pipes, vents, doors, cable entries and drains." },
      { title: "Treatment", text: "The property is treated with methods suited to rats or mice, with care around pets, children and food areas." },
      { title: "Sealing Advice", text: "We identify the gaps and weak spots that need sealing so rodents cannot return." },
      { title: "Hygiene Advice", text: "We advise on food storage and waste to make the property less attractive." },
      { title: "Follow-Up", text: "A follow-up visit is agreed to check activity has stopped." },
    ],
    steps: [
      { title: "Describe the Signs", description: "Tell us what you have seen or heard and where. Photos of droppings or damage help." },
      { title: "Inspect", description: "We inspect the property, find the signs and entry points and agree the plan and price." },
      { title: "Treat", description: "We explain how to prepare and how to keep children and pets clear, then carry out the treatment." },
      { title: "Seal and Follow Up", description: "We advise on sealing the entry points and check back to confirm activity has stopped." },
    ],
    factors: [
      "Whether it is rats or mice and how many",
      "The size of the property and the areas affected",
      "How many entry points we need to find and seal",
      "Whether there is damage to cables, insulation or stored items",
      "Whether you need a follow-up visit",
    ],
    faqs: [
      {
        question: "Do you exterminate rats and mice?",
        answer:
          "Yes. We treat rats and mice in homes, shops and warehouses, and find the entry points that need sealing so they do not come back. We inspect first and agree the treatment with you before starting.",
      },
      {
        question: "How do I know if I have rats or mice?",
        answer:
          "Droppings, gnaw marks, runs along walls and noises at night suggest rodents. Droppings size and the damage help us tell which, and we confirm on inspection.",
      },
      {
        question: "Why do you look for entry points?",
        answer:
          "Treating the rodents already inside does not stop new ones arriving. Finding and closing the gaps is what prevents a repeat.",
      },
      {
        question: "Is rodent treatment safe with children and pets?",
        answer:
          "We tell you beforehand how we will treat the property and what to keep clear, because it depends on the method used. Tell us about children and pets when you book.",
      },
      {
        question: "Can you remove dead rodents and clean up?",
        answer:
          "Ask us when you book, and we confirm what the treatment includes. We can advise on cleaning the affected areas afterwards.",
      },
      {
        question: "How much does rodent control cost?",
        answer:
          "It depends on the size of the problem, the property and the work needed to find the entry points. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["electrical", "deep-cleaning", "villa-maintenance"],
  },
  {
    parent: "pest-control",
    slug: "office-commercial-pest-control",
    cardTitle: "Office & Commercial Pest Control",
    title: "Office and Commercial Pest Control",
    seoTitle: "Office & Commercial Pest Control",
    metaDescription:
      "Office and commercial pest control in Dubai: inspection and treatment planned around your working hours, for offices, shops and similar sites. Free quote.",
    tagline: "Treatment planned around your working hours",
    quickAnswer:
      "Office and commercial pest control inspects and treats offices, shops and similar premises for pests such as cockroaches, ants and rodents. We plan it around your working hours to disturb the business as little as possible.",
    intro: [
      "A pest problem in a workplace affects staff and visitors and can harm a business's reputation, especially where food is stored or prepared. Pests move through shared walls, ceilings and drains, so a sighting in one unit can point to a wider cause.",
      "We inspect the premises, treat the affected areas and agree timing with you, for example out of hours or at weekends, so that work is not interrupted. We also advise on the storage, waste and sealing that make premises less attractive. For regular upkeep of commercial premises, see [[commercial maintenance|/services/commercial-maintenance]] and our [[maintenance contracts|/maintenance-contracts]]. The full service is on our [[pest control|/services/pest-control]] page.",
    ],
    signs: [
      "Pests seen in a pantry, kitchenette, storage room or customer area",
      "Droppings or gnawed packaging in stock or storage rooms",
      "Staff or customers complaining about sightings",
      "Repeat problems in a particular unit or floor",
      "Pests that return after a previous treatment",
    ],
    scope: [
      { title: "Premises Inspection", text: "We inspect work areas, pantries, storage, drains and entry points to find where pests live and come from." },
      { title: "Treatment Plan", text: "We agree a plan that matches the pest, the premises and your opening hours." },
      { title: "Out-of-Hours Visits", text: "We can arrange visits outside working hours where the treatment calls for it." },
      { title: "Kitchens and Pantries", text: "Food and break areas receive particular attention, with advice on keeping food covered." },
      { title: "Sealing and Housekeeping Advice", text: "We flag gaps, waste handling and storage habits that attract pests." },
      { title: "Follow-Up and Reports", text: "We agree follow-up visits where needed, and tell you what we found and did." },
    ],
    steps: [
      { title: "Tell Us About the Premises", description: "Share the type of premises, the pest and your working hours. We book an inspection." },
      { title: "Inspect and Plan", description: "We inspect, find the source and agree the treatment, timing and price." },
      { title: "Treat", description: "We carry out the treatment at the agreed time and explain the treated areas to you afterwards." },
      { title: "Follow Up", description: "We review the result and arrange follow-up visits where the pest calls for them." },
    ],
    factors: [
      "The type and size of the premises",
      "The pest involved and how established it is",
      "Whether we have to treat out of hours",
      "Whether you store or prepare food on site",
      "Whether recurring visits are needed",
    ],
    faqs: [
      {
        question: "Can you treat the premises outside working hours?",
        answer:
          "Yes, we can plan visits to suit your hours, including evenings or weekends where practical. Tell us what works for you when you book.",
      },
      {
        question: "Do you treat shops and restaurants as well as offices?",
        answer:
          "We treat common household pests in offices and commercial premises. For food businesses, tell us your requirements and we confirm what we can do.",
      },
      {
        question: "Will staff need to stay out during treatment?",
        answer:
          "We tell you beforehand whether you need to leave any areas and for how long, because it depends on the treatment.",
      },
      {
        question: "Can pest control be part of a regular maintenance plan?",
        answer:
          "It can be added to a maintenance contract, so visits happen on a schedule rather than after a problem appears.",
      },
      {
        question: "How much does commercial pest control cost?",
        answer:
          "It depends on the size of the premises, the pest and whether visits are recurring. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["commercial-maintenance", "deep-cleaning", "drain-cleaning"],
  },
];
