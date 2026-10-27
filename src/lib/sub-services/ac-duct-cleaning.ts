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
      "This page explains how a duct clean is carried out, so you know what to expect before we arrive. The scope of the service, and what it covers beyond the ducts themselves, is on our main [[AC duct cleaning|/services/ac-duct-cleaning]] page. If you are not sure whether your system is ducted, [[ducted and central AC systems|/services/ac-duct-cleaning/ducted-and-central-ac-systems]] explains how to tell.",
    ],
    signs: [
      "Dust collects quickly on furniture and surfaces even after cleaning",
      "Vents blow weaker than they used to, or unevenly between rooms",
      "Visible dust or debris sits around the grilles and inside the vents",
      "A musty or stale smell comes from the vents when the AC starts",
      "The system has never been cleaned since the property was built or the AC installed",
    ],
    scope: [
      { title: "Inspection Before Cleaning", text: "We look inside accessible ducts and at the unit to judge how much build-up there is and where the access points are." },
      { title: "Protecting Floors and Furniture", text: "Surfaces under the vents are covered before any grille is opened, so dust does not end up in the room." },
      { title: "Opening and Accessing the Ducts", text: "Ducts are opened at grilles and access points so the inside surfaces can be reached along each run." },
      { title: "Brushing and Vacuuming", text: "Loose dust and debris are dislodged with brushes and removed with a vacuum, working along each duct run toward the extraction point." },
      { title: "Unit and Drain Check", text: "The air handling unit's filters and drain are checked during the visit, since they affect air quality as much as the ducts do." },
      { title: "Airflow Check Afterwards", text: "Once the ducts are closed up, we check airflow at the vents and leave the area tidy." },
    ],
    steps: [
      { title: "Map the System", description: "Tell us how many rooms and vents you have and where the indoor unit is. We confirm what is accessible before the visit." },
      { title: "Cover and Open Up", description: "Floors and furniture are protected, then grilles and access panels are opened along the duct runs." },
      { title: "Loosen and Extract the Dust", description: "Brushes loosen the build-up from the duct walls while vacuum extraction removes it from the system." },
      { title: "Close Up and Check Airflow", description: "Panels and grilles are refitted, airflow is checked at the vents and the work area is cleaned." },
    ],
    factors: [
      "The number of rooms, vents and duct runs",
      "How accessible the ducts and the indoor unit are above ceilings",
      "How much dust has built up and when the system was last cleaned",
      "Whether the ducts are rigid metal or flexible, since this affects how they can be cleaned",
      "Whether grilles, filters or the drain also need cleaning on the same visit",
    ],
    faqs: [
      {
        question: "How is AC duct cleaning actually done?",
        answer:
          "Ducts are opened at accessible points, the dust inside is loosened with brushes and removed with a vacuum, and airflow is checked afterwards. Floors and furniture are covered beforehand so the room stays clean.",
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
          "Ducts we can reach through grilles and access points can be cleaned. We tell you before starting if any section cannot be reached, so you know exactly what is included.",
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
      "Vents are visibly dusty even a short time after being wiped",
      "Airflow from some vents feels weaker than from others",
      "A stale smell comes from a particular vent when the AC starts",
    ],
    scope: [
      { title: "Removing the Vents Safely", text: "Diffusers and grilles are taken down carefully, with the surface underneath protected from falling dust." },
      { title: "Washing and Drying", text: "Each vent is washed, rinsed and dried properly before it is refitted, so no damp dust is left behind." },
      { title: "Cleaning Behind the Vent", text: "The opening and the first section of duct behind each vent are cleaned, where much of the dust collects." },
      { title: "Supply and Return Covered", text: "Both the supply diffusers and the return air grilles are cleaned, since return grilles often hold the most dust." },
      { title: "Filter Check on Return Grilles", text: "Where a return grille holds a filter, we check and clean it, because a clogged filter restricts airflow to every room." },
      { title: "Refit and Check Airflow", text: "Vents are refitted securely and we check that air is moving through each one." },
    ],
    steps: [
      { title: "Count the Vents", description: "Tell us roughly how many supply diffusers and return grilles you have and where they are." },
      { title: "Cover and Remove", description: "Floors and furniture below the vents are protected, then each diffuser and grille is taken down." },
      { title: "Wash and Clean Behind", description: "Vents are washed and dried while the area behind each one is cleaned." },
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
          "Dust and sand in the air are drawn through the return grilles and pushed through the system, and the surfaces around vents collect them over time. In humid conditions, spotting can also develop on the fins.",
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
      "Ducted and central AC systems in Dubai explained: how they work, how they differ from split units, and how their ducts, vents and indoor unit are cleaned.",
    tagline: "Understanding how your ducted or central cooling works, and what needs cleaning",
    quickAnswer:
      "A ducted or central AC system cools the whole property from one indoor unit, carrying cool air through ducts to vents in each room. Unlike split units, there is no cleaning-friendly unit in every room, so cleaning covers the indoor unit, filters, drain, ducts and vents together.",
    intro: [
      "Many Dubai villas and larger apartments are cooled by a ducted or central system. One indoor unit, often in a ceiling void or plant cupboard, cools the air and a blower pushes it through ducts to supply vents in each room, while return air comes back through a grille. That makes the system efficient, but it also means dust and moisture have a long path to collect in, and most of that path is out of sight.",
      "Knowing which type you have helps you pick the right service. Split units are wall-mounted and covered by our [[AC cleaning|/services/ac-cleaning]]; ducted and central systems need the ducts, vents, filters and drain looked after too, which is what [[AC duct cleaning|/services/ac-duct-cleaning]] covers. For faults in these systems, see [[central AC system repair|/services/ac-maintenance-repair/central-ac-system-repair]].",
    ],
    signs: [
      "You can see ceiling vents or a return grille but no indoor units on the walls",
      "A large air handling or fan coil unit sits in a ceiling void or cupboard",
      "The whole property is controlled from one or two thermostats",
      "Filters are in a return grille or at the indoor unit and have not been cleaned for months",
      "Rooms are unevenly cooled, or dust settles quickly after cleaning",
    ],
    scope: [
      { title: "How the System Works", text: "We explain the path of the air from the indoor unit through the ducts and vents and back through the return, so you can see where dust collects." },
      { title: "Indoor Unit and Coil", text: "The indoor unit's filters, coil and blower are checked, since a dirty coil reduces cooling and a dirty blower reduces airflow." },
      { title: "Ducts and Vents", text: "Accessible ducts, supply diffusers and return grilles are cleaned so cleaner air reaches every room." },
      { title: "Drain Tray and Condensate Line", text: "The drain tray and condensate line are checked and cleared, because a blocked drain is a common cause of leaks and shut-offs." },
      { title: "Central and Split Compared", text: "We can tell you which parts of the property are served by ducted or central cooling and which by split units, so each gets the right service." },
      { title: "A Schedule That Fits", text: "We suggest how often each part should be looked at, based on what we find in your system." },
    ],
    steps: [
      { title: "Identify the System Type", description: "Send photos of the vents, grilles and any indoor unit, or let us visit, so we can confirm whether it is ducted, central or split." },
      { title: "Inspect Unit, Ducts and Vents", description: "We check the accessible parts of the system and note how much dust and moisture build-up there is." },
      { title: "Agree What to Clean", description: "We recommend which parts need attention, such as filters, vents, ducts or the drain, and confirm the price before starting." },
      { title: "Clean and Check Airflow", description: "Agreed parts are cleaned and airflow is checked at the vents afterwards." },
    ],
    factors: [
      "The size of the property and the number of vents",
      "Where the indoor unit is and how easy it is to reach",
      "The age of the system and when it was last cleaned",
      "Whether the system has one unit or several zones",
      "Whether repairs are needed alongside cleaning",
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
          "A split unit cools one room from a wall-mounted indoor unit. A ducted or central system cools several rooms from one indoor unit through ducts. Split units are cleaned unit by unit; ducted systems also need their ducts and vents cleaned.",
      },
      {
        question: "Do ducted systems need more maintenance than split units?",
        answer:
          "They need different care. The indoor unit, filters and drain should be checked regularly, and the ducts and vents cleaned from time to time as dust builds up.",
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
      "We check both on the same visit: filters cleaned or replaced if they are worn, and the drain tray and condensate line cleared and checked for flow. This is usually part of a wider [[duct and unit clean|/services/ac-duct-cleaning]] or an [[AC cleaning|/services/ac-cleaning]], and it is a sensible quick check between full cleans.",
    ],
    signs: [
      "Water drips from the indoor unit or ceiling AC",
      "Airflow from the vents has become weak",
      "Ice appears on the coil or pipework",
      "The AC shuts off on its own or shows a drain or water fault",
      "The filters have not been cleaned for several months",
    ],
    scope: [
      { title: "Filter Cleaning", text: "Washable filters are cleaned and dried properly and refitted in the right position." },
      { title: "Filter Replacement Advice", text: "If a filter is torn, worn or beyond cleaning, we tell you and advise on replacing it." },
      { title: "Drain Tray Cleaning", text: "Dirt and slime are removed from the drain tray so water can flow out as designed." },
      { title: "Condensate Line Clearing", text: "The pipe that carries water away is cleared where it is blocked and checked for a steady flow." },
      { title: "Airflow Check", text: "With the filters back in place, we check airflow from the unit before we finish." },
      { title: "Care Tips", text: "We show you how to check and clean easy-to-reach filters between visits." },
    ],
    steps: [
      { title: "Tell Us the Symptom", description: "Say whether it is leaking, weak airflow or both, and which units are affected." },
      { title: "Check Filters and Drain", description: "We look at each filter and test the drain tray and line for flow." },
      { title: "Clean and Clear", description: "Filters are cleaned and the drain is cleared, with floors and furniture protected." },
      { title: "Confirm Airflow and Flow", description: "We run the unit to check airflow and that water now drains away." },
    ],
    factors: [
      "The number of units and filters",
      "Whether the drain is accessible or runs inside a wall or ceiling",
      "How blocked the drain line is",
      "Whether filters are washable or need replacing",
      "Whether a wider clean is needed after the check",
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
];
