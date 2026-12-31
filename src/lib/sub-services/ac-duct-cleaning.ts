import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["ac-duct-cleaning"];

export const acDuctCleaningSubServices: SubServicePage[] = [
  {
    parent: "ac-duct-cleaning",
    slug: "duct-cleaning-process",
    cardTitle: "Duct Cleaning",
    title: "Duct Cleaning",
    seoTitle: "AC Duct Cleaning Process",
    metaDescription:
      "How AC duct cleaning is done in Dubai: ducts opened, brushed and vacuumed, vents cleaned and airflow checked, with floors and furniture protected.",
    tagline: "What happens inside your ducts, step by step",
    quickAnswer:
      "Duct cleaning removes the dust and sand that settle inside the ductwork of a ducted or central AC system. The ducts are opened at accessible points, loosened with brushes, vacuumed out, and the system is checked for airflow afterwards, with floors and furniture protected throughout.",
    intro: [
      "Air in a ducted system travels through metal or flexible ducts that you never see. In Dubai, fine sand and dust get in through the return air and settle on the inside surfaces, where they build up layer by layer. A thick layer reduces airflow, and some of it is blown back into the rooms each time the system starts. Cleaning means reaching those surfaces, not only wiping the grille you can see.",
      "This page explains how we carry out a duct clean, so you know what to expect before we arrive. Our main [[AC duct cleaning|/services/ac-duct-cleaning]] page sets out the scope of the service and what it covers beyond the ducts themselves. If you are not sure whether your system is ducted, [[ducted and central AC systems|/services/ac-duct-cleaning/ducted-and-central-ac-systems]] explains how to tell.",
    ],
    signs: [
      "Dust collects quickly on furniture and surfaces even after cleaning",
      "Vents blow weaker than they used to, or unevenly between rooms",
      "Visible dust or debris sits around the grilles and inside the vents",
      "A musty or stale smell comes from the vents when the AC starts",
      "Nobody has cleaned the system since the property was built or the AC installed",
    ],
    scope: [
      { title: "Inspection Before Cleaning", text: "We look inside accessible ducts and at the unit to judge how much build-up there is and where the access points are." },
      { title: "Protecting Floors and Furniture", text: "We cover the surfaces under the vents before opening any grille, so the dust does not end up in the room." },
      { title: "Opening and Accessing the Ducts", text: "We open the ducts at grilles and access points to reach the inside surfaces along each run." },
      { title: "Brushing and Vacuuming", text: "Loose dust and debris are dislodged with brushes and removed with a vacuum, working along each duct run toward the extraction point." },
      { title: "Unit and Drain Check", text: "We check the air handling unit's filters and drain during the visit, because they affect air quality as much as the ducts do." },
      { title: "Airflow Check Afterwards", text: "Once we close up the ducts, we check the airflow at the vents and leave the area tidy." },
    ],
    steps: [
      { title: "Map the System", description: "Tell us how many rooms and vents you have and where the indoor unit is. We confirm what is accessible before the visit." },
      { title: "Cover and Open Up", description: "We protect floors and furniture, then open the grilles and access panels along the duct runs." },
      { title: "Loosen and Extract the Dust", description: "Brushes loosen the build-up from the duct walls while vacuum extraction removes it from the system." },
      { title: "Close Up and Check Airflow", description: "We refit the panels and grilles, check the airflow at the vents and clean the work area." },
    ],
    factors: [
      "The number of rooms, vents and duct runs",
      "How accessible the ducts and the indoor unit are above ceilings",
      "How much dust has built up and when the system was last cleaned",
      "Whether the ducts are rigid metal or flexible, which affects how we clean them",
      "Whether grilles, filters or the drain also need cleaning on the same visit",
    ],
    faqs: [
      {
        question: "How is AC duct cleaning actually done?",
        answer:
          "We open the ducts at accessible points, loosen the dust inside with brushes, remove it with a vacuum and check the airflow afterwards. We cover floors and furniture beforehand so the room stays clean.",
      },
      {
        question: "Will duct cleaning make a mess in my home?",
        answer:
          "It should not. We protect floors and furniture under every vent we open and vacuum the dust out of the system instead of blowing it into the room.",
      },
      {
        question: "How often should ducts be cleaned?",
        answer:
          "It depends on how much dust your property gets and how often the system runs. We can tell you what we find when we inspect and suggest an interval that suits your property.",
      },
      {
        question: "Can every duct be cleaned?",
        answer:
          "We can clean the ducts we can reach through grilles and access points. Before starting, we tell you if we cannot reach any section, so you know exactly what the job includes.",
      },
      {
        question: "Does the price depend on the size of the system?",
        answer:
          "Yes, mainly on the number of vents and duct runs and how accessible they are. We confirm the price before work starts.",
      },
    ],
    image: sp[0],
    related: ["ac-cleaning", "ac-maintenance-repair", "villa-maintenance"],
  },
  {
    parent: "ac-duct-cleaning",
    slug: "ac-diffuser-and-grille-cleaning",
    cardTitle: "Diffuser & Grille Cleaning",
    title: "AC Diffuser and Grille Cleaning",
    seoTitle: "AC Diffuser & Grille Cleaning",
    metaDescription:
      "AC diffuser and grille cleaning in Dubai: vents taken down, washed and dried, with the dust behind them removed. Free quote.",
    tagline: "Supply and return vents taken down and properly cleaned",
    quickAnswer:
      "AC diffuser and grille cleaning means taking down the supply diffusers and return grilles of a ducted AC system, washing and drying them, and cleaning the dust behind them, instead of wiping the surface in place. It is the most visible part of duct cleaning and often shows how dirty the system is.",
    intro: [
      "The vents in your ceiling or walls are the part of the system you can actually see. Supply diffusers push cool air into the room and return grilles pull air back to the unit, so both collect dust and, in humid conditions, can develop dark marks or mould-like spotting. Wiping the front only moves dust around: it settles in the fins and behind the vent.",
      "We take each diffuser and grille down, wash and dry it, and clean the area behind it before it goes back. This is also a good way to see how dirty the ducts are. If the dust behind the vents is heavy, a full [[duct clean|/services/ac-duct-cleaning/duct-cleaning-process]] is worth considering. Grille and diffuser cleaning is included in our [[AC duct cleaning|/services/ac-duct-cleaning]] service and can be booked on its own.",
    ],
    signs: [
      "Dark dust lines or streaks show around the edges of the vents",
      "Black or grey spotting appears on the diffuser fins",
      "Vents look dusty again soon after someone wipes them",
      "Airflow from some vents feels weaker than from others",
      "A stale smell comes from a particular vent when the AC starts",
    ],
    scope: [
      { title: "Removing the Vents Safely", text: "We take down diffusers and grilles carefully and protect the surface underneath from falling dust." },
      { title: "Washing and Drying", text: "We wash, rinse and dry each vent properly before refitting it, so we leave no damp dust behind." },
      { title: "Cleaning Behind the Vent", text: "We clean the opening and the first section of duct behind each vent, where much of the dust collects." },
      { title: "Supply and Return Covered", text: "We clean both the supply diffusers and the return air grilles, because return grilles often hold the most dust." },
      { title: "Filter Check on Return Grilles", text: "Where a return grille holds a filter, we check and clean it, because a clogged filter restricts airflow to every room." },
      { title: "Refit and Check Airflow", text: "We refit the vents securely and check that air moves through each one." },
    ],
    steps: [
      { title: "Count the Vents", description: "Tell us roughly how many supply diffusers and return grilles you have and where they are." },
      { title: "Cover and Remove", description: "We protect the floors and furniture below the vents, then take down each diffuser and grille." },
      { title: "Wash and Clean Behind", description: "We wash and dry the vents while cleaning the area behind each one." },
      { title: "Refit and Check", description: "Vents go back in place and we check airflow before we leave the room tidy." },
    ],
    factors: [
      "The number of diffusers and grilles",
      "How high and how easy to reach they are, for example in double-height rooms",
      "How much dust and staining has built up",
      "Whether the vents are removable or fixed to the ceiling",
      "Whether you also want the ducts behind them cleaned",
    ],
    faqs: [
      {
        question: "Why do my AC vents get so dirty?",
        answer:
          "The return grilles draw in dust and sand from the air, the system pushes them through, and the surfaces around the vents collect them over time. In humid conditions, spotting can also develop on the fins.",
      },
      {
        question: "Is wiping the vents enough?",
        answer:
          "Wiping the front helps a little but leaves dust in the fins and behind the vent. Taking them down and washing them is more thorough.",
      },
      {
        question: "Can you clean vents without cleaning the ducts?",
        answer:
          "Yes. Diffuser and grille cleaning can be booked on its own. If the dust behind the vents is heavy, we will tell you whether a full duct clean is worth adding.",
      },
      {
        question: "Do you clean return air grilles too?",
        answer:
          "Yes. Return grilles often collect the most dust, so we clean them along with the supply diffusers.",
      },
      {
        question: "How is pricing worked out?",
        answer:
          "Mainly by the number of vents and how hard they are to reach. We confirm the price before starting.",
      },
    ],
    image: sp[1],
    related: ["ac-cleaning", "deep-cleaning", "apartment-maintenance"],
  },
  {
    parent: "ac-duct-cleaning",
    slug: "ducted-and-central-ac-systems",
    cardTitle: "Ducted & Central AC Systems",
    title: "Ducted and Central AC Systems",
    seoTitle: "Ducted & Central AC Systems",
    metaDescription:
      "Ducted and central AC systems in Dubai explained: how they work, how they differ from split units, and how we clean their ducts, vents and indoor unit.",
    tagline: "Understanding how your ducted or central cooling works, and what needs cleaning",
    quickAnswer:
      "A ducted or central AC system cools the whole property from one indoor unit, carrying cool air through ducts to vents in each room. Unlike split units, there is no cleaning-friendly unit in every room, so cleaning covers the indoor unit, filters, drain, ducts and vents together.",
    intro: [
      "A ducted or central system cools many Dubai villas and larger apartments. One indoor unit, often in a ceiling void or plant cupboard, cools the air, and a blower pushes it through ducts to supply vents in each room, while return air comes back through a grille. That makes the system efficient, but it also gives dust and moisture a long path to collect in, mostly out of sight.",
      "Knowing which type you have helps you pick the right service. Split units are wall-mounted, and our [[AC cleaning|/services/ac-cleaning]] covers them. Ducted and central systems also need their ducts, vents, filters and drain looked after, which [[AC duct cleaning|/services/ac-duct-cleaning]] covers. For faults in these systems, see [[central AC system repair|/services/ac-maintenance-repair/central-ac-system-repair]].",
    ],
    signs: [
      "You can see ceiling vents or a return grille but no indoor units on the walls",
      "A large air handling or fan coil unit sits in a ceiling void or cupboard",
      "One or two thermostats control the whole property",
      "Filters are in a return grille or at the indoor unit and have not been cleaned for months",
      "Rooms are unevenly cooled, or dust settles quickly after cleaning",
    ],
    scope: [
      { title: "How the System Works", text: "We explain the path of the air from the indoor unit through the ducts and vents and back through the return, so you can see where dust collects." },
      { title: "Indoor Unit and Coil", text: "We check the indoor unit's filters, coil and blower, because a dirty coil reduces cooling and a dirty blower reduces airflow." },
      { title: "Ducts and Vents", text: "We clean the accessible ducts, supply diffusers and return grilles so cleaner air reaches every room." },
      { title: "Drain Tray and Condensate Line", text: "We check and clear the drain tray and condensate line, because a blocked drain is a common cause of leaks and shut-offs." },
      { title: "Central and Split Compared", text: "We can tell you which parts of the property have ducted or central cooling and which have split units, so each gets the right service." },
      { title: "A Schedule That Fits", text: "We suggest how often each part should be looked at, based on what we find in your system." },
    ],
    steps: [
      { title: "Identify the System Type", description: "Send photos of the vents, grilles and any indoor unit, or let us visit, so we can confirm whether it is ducted, central or split." },
      { title: "Inspect Unit, Ducts and Vents", description: "We check the accessible parts of the system and note how much dust and moisture build-up there is." },
      { title: "Agree What to Clean", description: "We recommend which parts need attention, such as filters, vents, ducts or the drain, and confirm the price before starting." },
      { title: "Clean and Check Airflow", description: "We clean the agreed parts and check the airflow at the vents afterwards." },
    ],
    factors: [
      "The size of the property and the number of vents",
      "Where the indoor unit is and how easy it is to reach",
      "The age of the system and when it was last cleaned",
      "Whether the system has one unit or several zones",
      "Whether the system needs repairs alongside the cleaning",
    ],
    faqs: [
      {
        question: "How do I tell if my AC is ducted or central?",
        answer:
          "If cool air comes out of vents in the ceiling or walls and there are no separate wall units in each room, it is probably ducted or central. A single large indoor unit in a ceiling void or cupboard is another sign.",
      },
      {
        question: "What is the difference between ducted and split AC?",
        answer:
          "A split unit cools one room from a wall-mounted indoor unit. A ducted or central system cools several rooms from one indoor unit through ducts. We clean split units one by one; ducted systems also need their ducts and vents cleaned.",
      },
      {
        question: "Do ducted systems need more maintenance than split units?",
        answer:
          "They need different care. Check the indoor unit, filters and drain regularly, and clean the ducts and vents from time to time as dust builds up.",
      },
      {
        question: "What if only one room is warm?",
        answer:
          "It can be a blocked vent, a damper problem or restricted airflow. We check the room's vent and the system's airflow to find the cause.",
      },
      {
        question: "Can I clean the filters myself?",
        answer:
          "Where the filter is easy to reach, yes, and it helps. The ducts, coil and drain need a technician, so we check those on our visit.",
      },
    ],
    image: sp[2],
    related: ["ac-maintenance-repair", "villa-maintenance", "commercial-maintenance"],
  },
  {
    parent: "ac-duct-cleaning",
    slug: "ac-filter-and-drain-check",
    cardTitle: "AC Filter & Drain Check",
    title: "AC Filter and Drain Check",
    seoTitle: "AC Filter & Drain Check",
    metaDescription:
      "AC filter and drain check in Dubai: filters cleaned, drain tray and condensate line checked and cleared to stop leaks and keep airflow strong.",
    tagline: "Filters cleaned and drain cleared before small problems become leaks",
    quickAnswer:
      "An AC filter and drain check is cleaning or replacing the air filters and making sure the drain tray and condensate line flow freely. A dirty filter reduces airflow and cooling, and a blocked drain is a common cause of water leaking from the indoor unit.",
    intro: [
      "Filters and the drain are the two parts of an air conditioner that most often cause everyday problems. The filter catches dust before it reaches the coil. When it clogs, airflow drops, the coil can freeze and the unit cools less. The drain carries away the water the coil removes from humid air. When it blocks, water backs up and drips from the unit or trips a safety switch.",
      "We check both on the same visit: we clean the filters or replace worn ones, and clear the drain tray and condensate line and check the flow. This is usually part of a wider [[duct and unit clean|/services/ac-duct-cleaning]] or an [[AC cleaning|/services/ac-cleaning]], and it is a sensible quick check between full cleans.",
    ],
    signs: [
      "Water drips from the indoor unit or ceiling AC",
      "Airflow from the vents has become weak",
      "Ice appears on the coil or pipework",
      "The AC shuts off on its own or shows a drain or water fault",
      "The filters have not been cleaned for several months",
    ],
    scope: [
      { title: "Filter Cleaning", text: "We clean and dry washable filters properly and refit them in the right position." },
      { title: "Filter Replacement Advice", text: "If a filter is torn, worn or beyond cleaning, we tell you and advise on replacing it." },
      { title: "Drain Tray Cleaning", text: "We remove the dirt and slime from the drain tray so water can flow out as designed." },
      { title: "Condensate Line Clearing", text: "We clear the pipe that carries water away where it is blocked and check it for a steady flow." },
      { title: "Airflow Check", text: "With the filters back in place, we check airflow from the unit before we finish." },
      { title: "Care Tips", text: "We show you how to check and clean easy-to-reach filters between visits." },
    ],
    steps: [
      { title: "Tell Us the Symptom", description: "Say whether it is leaking, weak airflow or both, and which units are affected." },
      { title: "Check Filters and Drain", description: "We look at each filter and test the drain tray and line for flow." },
      { title: "Clean and Clear", description: "We clean the filters and clear the drain, with floors and furniture protected." },
      { title: "Confirm Airflow and Flow", description: "We run the unit to check airflow and that water now drains away." },
    ],
    factors: [
      "The number of units and filters",
      "Whether the drain is accessible or runs inside a wall or ceiling",
      "How blocked the drain line is",
      "Whether filters are washable or need replacing",
      "Whether the check shows you need a wider clean",
    ],
    faqs: [
      {
        question: "How often should AC filters be cleaned?",
        answer:
          "In Dubai, where units run for most of the year and dust is constant, many people clean easy-to-reach filters every month or two. We can advise based on your unit and how dusty your property gets.",
      },
      {
        question: "Why is my AC dripping water inside?",
        answer:
          "A blocked drain or a full drain tray is the most common cause. We clear it and check the flow. See [[AC cleaning|/services/ac-cleaning]] for the wider service.",
      },
      {
        question: "Can a dirty filter damage my AC?",
        answer:
          "A clogged filter restricts airflow, which can make the coil freeze and the system work harder. Regular cleaning helps avoid that.",
      },
      {
        question: "Is this the same as a full AC service?",
        answer:
          "No. It is a focused check of the filters and drain. A full service or deep clean also covers coils, blower and the outdoor unit.",
      },
      {
        question: "Can you do this on a ducted system?",
        answer:
          "Yes. Ducted and central systems have filters and a drain too, and we check them as part of the visit.",
      },
    ],
    image: sp[3],
    related: ["ac-cleaning", "ac-maintenance-repair", "apartment-maintenance"],
  },
  {
    parent: "ac-duct-cleaning",
    slug: "villa-duct-cleaning",
    cardTitle: "Villa Duct Cleaning",
    title: "Villa AC Duct Cleaning",
    seoTitle: "Villa AC Duct Cleaning",
    metaDescription:
      "Villa AC duct cleaning in Dubai: duct runs, diffusers and return grilles cleaned for every system in the villa, filters and drains checked. Free quote.",
    tagline: "Ducts, diffusers and grilles cleaned system by system, with your home protected",
    quickAnswer:
      "Villa AC duct cleaning removes dust and sand from the ducts, diffusers and return grilles of a ducted or central system. Villas often have more than one indoor unit, so the price depends on how many there are: a typical deep clean of filters and ducts runs from AED 559 for one unit to AED 2,829 for five.",
    intro: [
      "Many ducted villas are cooled by more than one indoor unit, each with its own ducts above the ceiling. Dust and sand come back through the return grilles and settle inside those runs, so cleaning one system leaves the others as they were. That is why we start by counting the units and vents in the whole villa.",
      "We then work through the villa system by system. Our [[duct cleaning process|/services/ac-duct-cleaning/duct-cleaning-process]] page shows each step, and our [[AC duct cleaning|/services/ac-duct-cleaning]] page covers apartments and offices as well. If your villa has wall-mounted units instead of ceiling vents, [[split AC cleaning|/services/ac-cleaning/split-ac-cleaning]] is the service you need.",
    ],
    signs: [
      "Dust settles on furniture again soon after cleaning",
      "One floor or wing gets weaker airflow than the rest",
      "Dark dust marks have formed around ceiling diffusers",
      "A musty smell comes from the vents when the AC starts",
      "You have just moved into the villa or finished renovation work",
    ],
    scope: [
      { title: "Every System in the Villa", text: "We count the indoor units and vents first, so no floor, wing or annexe is left out." },
      { title: "Floors and Furniture Covered", text: "We cover the area under each vent before a grille comes down." },
      { title: "Diffusers and Grilles Washed", text: "We take down supply diffusers and return grilles, wash them and refit them dry." },
      { title: "Ducts Brushed and Vacuumed", text: "We loosen the dust in the duct runs we can reach with brushes and remove it with a vacuum." },
      { title: "Filters and Drains Checked", text: "We check the filters, drain tray and condensate line of each unit on the same visit." },
      { title: "Airflow Check", text: "With the vents back in place, we check the airflow and tell you about any section we could not reach." },
    ],
    steps: [
      { title: "Send the Layout", description: "Tell us the number of floors, indoor units and vents on WhatsApp, with a photo of the grilles." },
      { title: "Confirm Access and Price", description: "We check that the units and ducts can be reached and agree the price before starting." },
      { title: "Clean One System at a Time", description: "We cover the rooms, then clean the ducts, diffusers and grilles of one system before moving to the next." },
      { title: "Check and Hand Back", description: "We check the airflow, refit everything and tidy the work area." },
    ],
    factors: [
      "The number of indoor units in the villa",
      "The number of vents and the length of the duct runs",
      "How easy it is to reach the units and ducts above the ceiling",
      "Whether the coils need cleaning as well as the filters and ducts",
      "Whether we find repairs that need your separate approval",
    ],
    faqs: [
      {
        question: "How much does villa AC duct cleaning cost in Dubai?",
        answer:
          "It depends on the number of units. Typical prices for a deep clean of filters and ducts are AED 559 for one unit, AED 1,129 for two, AED 1,699 for three, AED 2,259 for four and AED 2,829 for five. We confirm the price for your villa before work starts.",
      },
      {
        question: "How do I know how many AC units my villa has?",
        answer:
          "Look for large indoor units in ceiling voids, cupboards or on the roof. Each thermostat often points to a separate unit, though not always. If you are not sure, send us photos and we will confirm before quoting.",
      },
      {
        question: "Can we stay at home while you clean?",
        answer:
          "Yes. We cover the area under each vent and work on one system at a time. The AC on that system is switched off while we work on it.",
      },
      {
        question: "Do you clean the coils too?",
        answer:
          "Coil cleaning is priced separately from a filter and duct clean. A full clean covering filter, duct and coil is also available, and we can tell you whether your coils need it.",
      },
      {
        question: "Which villa communities do you cover?",
        answer:
          "We work in villa communities across Dubai, including [[Al Barari|/areas/ac-duct-cleaning-services-al-barari]] and [[Arabian Ranches|/areas/ac-duct-cleaning-services-arabian-ranches]].",
      },
    ],
    image: sp[4],
    related: ["ac-cleaning", "villa-maintenance", "water-tank-cleaning"],
  },
];
