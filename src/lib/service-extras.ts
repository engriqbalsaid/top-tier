import {
  AlertTriangle,
  Armchair,
  Briefcase,
  Building,
  Building2,
  CheckCircle2,
  Clock3,
  Droplets,
  FileText,
  Filter,
  Globe,
  Hammer,
  Home,
  Lightbulb,
  PaintRoller,
  PhoneCall,
  Ruler,
  Search,
  ShieldAlert,
  Sparkles,
  Thermometer,
  Users,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import type { Service } from "@/types";
import { workPhotos } from "./images";

// Direct answers, icon cards, photos and tables added to service pages. They are
// merged into the matching service in services-data.ts. Page text is written for
// each service and kept to what the service page already says.
type Extras = Pick<Service, "quickAnswer" | "extraSections">;

export const serviceExtras: Record<string, Extras> = {
  "pest-control": {
    quickAnswer:
      "Pest control in Dubai treats villas, apartments and offices for cockroaches, ants, bed bugs, flies, mosquitoes and rodents. Top Tier Technical Services inspects first to find where the pests come from and how they get in, treats the affected areas, plans any follow-up visit and explains how to stop them coming back, with a clear quotation before work starts.",
  },
  "ac-maintenance-repair": {
    quickAnswer:
      "AC maintenance and repair in Dubai covers servicing, cleaning, gas checks and fault repairs for split, central and ducted units. Top Tier Technical Services diagnoses the fault first, repairs or replaces parts and gives a clear quotation before work starts. Regular servicing keeps cooling strong and helps avoid breakdowns in summer.",
    extraSections: [
      {
        title: "AC Not Cooling? Check These First",
        paragraphs: [
          "A few quick checks can save a call-out, or tell us more when you contact us. If the unit still does not cool, switch it off and send us a photo of the unit label and the problem.",
        ],
        points: [
          { title: "Check the Settings", text: "Make sure the AC is set to cool and the set temperature is lower than the room temperature.", icon: Thermometer },
          { title: "Look at the Filter", text: "A clogged filter restricts airflow and weakens cooling. Cleaning it is a simple job for most units.", icon: Filter },
          { title: "Check the Outdoor Unit", text: "Check that the breaker or isolator is on and that the outdoor unit is clear of sand and leaves.", icon: Wind },
          { title: "Look for Water or Ice", text: "Water leaking from the indoor unit often means a blocked drain. Ice on the unit can point to an airflow or gas problem.", icon: Droplets },
        ],
        images: [
          { src: workPhotos.acCondenserTech, alt: "AC Not Cooling? Check These First" },
          { src: workPhotos.acPipeInsulation, alt: "AC Not Cooling? Check These First" },
        ],
      },
      {
        title: "AC Care Routine for Dubai Properties",
        paragraphs: [
          "AC units in Dubai run hard for much of the year. This is a typical routine. Adjust it to how often the unit runs and how dusty the area is.",
        ],
        table: {
          caption: "Typical AC care routine in Dubai",
          headers: ["Check", "Typical frequency", "What it prevents"],
          rows: [
            ["Filters", "Monthly", "Weak airflow and a musty smell"],
            ["Indoor coil and drain", "Every 3 to 4 months", "Leaks, odours and slow cooling"],
            ["Outdoor condenser", "Every 3 to 4 months", "Sand build-up that cuts efficiency"],
            ["Gas pressure and electrical parts", "At each service", "Weak cooling and sudden breakdowns"],
            ["Full service before summer", "Once a year", "Faults appearing at the hottest time"],
          ],
        },
      },
    ],
  },
  "ac-duct-cleaning": {
    quickAnswer:
      "AC duct cleaning removes dust and debris from the supply and return ducts, vents, grilles and diffusers of a ducted or central AC system. Top Tier Technical Services cleans the ductwork and grilles, checks the filter and drain, and tests airflow room by room. We inspect first and recommend cleaning only when it will help.",
    extraSections: [
      {
        title: "Signs Your AC Ducts Need Attention",
        paragraphs: [
          "Dirty ducts are hard to see, but the signs show up in the rooms. None of them proves the ducts are dirty on its own, because a blocked filter or a faulty unit can cause the same things, so we look inside first.",
        ],
        points: [
          { title: "Dust at the Vents", text: "Dust or dark streaks around supply grilles and ceiling diffusers.", icon: Wind },
          { title: "Musty Smell on Start-Up", text: "A stale smell when the AC switches on, especially after the unit has been off.", icon: AlertTriangle },
          { title: "Weak Airflow in Some Rooms", text: "One or two rooms cool more slowly than the rest of the property.", icon: Thermometer },
          { title: "New to the Property", text: "You have moved in and do not know when the ducts were last cleaned.", icon: Home },
        ],
        images: [
          { src: workPhotos.acDuctShaft, alt: "Signs Your AC Ducts Need Attention" },
          { src: workPhotos.acGrilleLinear, alt: "Signs Your AC Ducts Need Attention" },
        ],
      },
      {
        title: "What Happens During a Duct Cleaning Visit",
        paragraphs: [
          "A duct cleaning visit follows the same steps each time, so you know what to expect before we arrive.",
        ],
        table: {
          caption: "Stages of an AC duct cleaning visit",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Inspect", "Look inside accessible ducts and at the vents and unit", "Decides whether cleaning will help"],
            ["Protect", "Cover floors and furniture near the work area", "Keeps the property clean"],
            ["Clean the ducts", "Loosen and remove dust from the duct walls", "Removes what the airflow would blow back"],
            ["Wash grilles and diffusers", "Take them down, wash and dry them", "Clears the dust behind and around them"],
            ["Check filter and drain", "Inspect and clean the filter and condensate drain", "A blocked drain causes stains and leaks"],
            ["Test airflow", "Check the airflow at each vent", "Confirms the work made a difference"],
          ],
        },
      },
    ],
  },
  "ac-cleaning": {
    quickAnswer:
      "AC cleaning in Dubai washes the filters, coils, blower and drain tray of an AC unit and clears the condensate drain, so the unit cools properly and smells fresh. Top Tier Technical Services cleans split, ducted and central units, indoors and outdoors, and can clean several units in one visit.",
    extraSections: [
      {
        title: "Split, Ducted or Central: What We Clean",
        paragraphs: [
          "What we clean depends on the type of system. We confirm it when you tell us what you have, and we can combine several units in one visit.",
        ],
        points: [
          { title: "Split Units", text: "Indoor filter, coil, blower and drain tray, plus the outdoor condenser coil.", icon: Wind },
          { title: "Ducted Units", text: "The indoor unit and its filter and drain. Duct and vent cleaning is a separate service.", icon: Filter },
          { title: "Central Systems", text: "Units, filters and drains cleaned across the property, with grilles checked.", icon: Building2 },
          { title: "Several Units, One Visit", text: "Villas and offices with many units can have them all cleaned in one visit.", icon: Home },
        ],
        images: [
          { src: workPhotos.acFilterDusty, alt: "Split, Ducted or Central: What We Clean" },
          { src: workPhotos.acGrilleCeiling, alt: "Split, Ducted or Central: What We Clean" },
        ],
      },
      {
        title: "AC Cleaning, AC Servicing and Duct Cleaning: What's the Difference?",
        paragraphs: [
          "The three are often confused. Here is how they differ, so you can book the right one.",
        ],
        table: {
          caption: "Comparison of AC cleaning, AC servicing and duct cleaning",
          headers: ["Job", "What it covers", "When to book it"],
          rows: [
            ["AC cleaning", "Filters, coils, blower, drain tray and drain line", "Weak cooling, musty smell or leaks"],
            ["AC servicing", "Cleaning plus gas pressure, parts and electrical checks", "A yearly check-up or a suspected fault"],
            ["Duct cleaning", "Ducts, vents, grilles and diffusers of ducted or central AC", "Dust at the vents or a stale smell"],
            ["Outdoor unit wash", "The outdoor condenser coil and surroundings", "Sand and leaves have built up"],
          ],
        },
      },
      {
        title: "Full-System AC Cleaning for Villas, Landlords and Property Managers",
        paragraphs: [
          "A full-system clean covers every indoor unit, the outdoor units and the drain lines in one visit. In a villa with ducted or central AC, we tell you when the ducts are dirty enough to need [[AC duct cleaning|/services/ac-duct-cleaning]] as well, and the supply and return vents can be taken down and washed with [[AC vent and grille cleaning|/services/ac-duct-cleaning/ac-diffuser-and-grille-cleaning]].",
          "Landlords and property managers can have several units or apartments cleaned in one visit, booked before the summer peak or between tenants, or added to a [[maintenance contract|/maintenance-contracts]] so every unit is cleaned on a schedule.",
        ],
      },
    ],
  },
  "ac-installation": {
    quickAnswer:
      "AC installation in Dubai means supplying and fitting a new split AC, or replacing an old unit, including the indoor and outdoor units, pipework, drain and electrical connection. Top Tier Technical Services removes the old unit, tests the cooling after installation and advises on unit size and position before you buy.",
    extraSections: [
      {
        title: "How an AC Installation Works",
        paragraphs: [
          "A good installation depends on the planning as much as the fitting. This is how a typical job runs.",
        ],
        points: [
          { title: "Choose Size and Position", text: "We advise on the unit size for the room and where the indoor and outdoor units should go.", icon: Ruler },
          { title: "Mount the Units", text: "We fix the indoor unit to the wall and mount the outdoor unit securely.", icon: Wrench },
          { title: "Connect Pipes, Drain and Power", text: "We connect the refrigerant pipework, the condensate drain and the electrical supply.", icon: Zap },
          { title: "Test and Hand Over", text: "We test the cooling, show you the controls and remove the old unit if there is one.", icon: CheckCircle2 },
        ],
        images: [
          { src: workPhotos.acCondenser, alt: "How an AC Installation Works" },
          { src: workPhotos.acPipeInsulation, alt: "How an AC Installation Works" },
        ],
      },
      {
        title: "Repair or Replace Your AC?",
        paragraphs: [
          "Replacement is not always the answer. We tell you honestly which makes sense after inspecting the unit.",
        ],
        table: {
          caption: "Repair or replace guide for an AC unit",
          headers: ["Situation", "Usually better", "Why"],
          rows: [
            ["A single fault such as a capacitor, fan motor or gas", "Repair", "The rest of the unit is still sound"],
            ["Frequent breakdowns on an old unit", "Replace", "Repair costs keep returning"],
            ["A failed compressor on an older unit", "Often replace", "The repair can cost close to a new unit"],
            ["A room that is never cool enough", "Check size, then decide", "The unit may be too small for the room"],
            ["Rising electricity bills from an old unit", "Consider replacing", "A newer unit may use less power"],
          ],
        },
      },
    ],
  },
  "electrical": {
    quickAnswer:
      "Electrical works in Dubai cover repairs and installation of sockets, switches, lighting and distribution boards, fault-finding for tripping breakers, and wiring for new points. Top Tier Technical Services tests the circuit, checks safety and gives a clear quotation before work starts. If a breaker keeps tripping, don't keep resetting it. Call us.",
    extraSections: [
      {
        title: "Electrical Problem? Stay Safe First",
        paragraphs: [
          "Electrical faults can be dangerous. These steps are safe for most homes, but if you smell burning, see sparks or find water near electrical fittings, keep away and call us straight away.",
        ],
        points: [
          { title: "Switch Off at the Breaker", text: "If it is safe to reach, switch off the affected circuit at the distribution board.", icon: Zap },
          { title: "Don't Keep Resetting", text: "A breaker that trips again and again is warning you of a fault. Leave it and call us.", icon: AlertTriangle },
          { title: "Keep Water Away", text: "Do not touch sockets, switches or appliances that are wet or near water.", icon: Droplets },
          { title: "Send a Photo", text: "A photo of the board, socket or fitting helps us bring the right parts.", icon: PhoneCall },
        ],
        images: [
          { src: workPhotos.dbBreakers, alt: "Electrical Problem? Stay Safe First" },
          { src: workPhotos.trackSpot, alt: "Electrical Problem? Stay Safe First" },
        ],
      },
      {
        title: "Electrical Check Routine for Dubai Properties",
        paragraphs: [
          "A yearly check catches loose connections and worn fittings before they cause a fault. This is a typical routine. Older properties may need more attention.",
        ],
        table: {
          caption: "Typical electrical check routine in Dubai",
          headers: ["Check", "Typical frequency", "What is checked"],
          rows: [
            ["Distribution board", "Once a year", "Breakers, wiring condition and loose connections"],
            ["Sockets and switches", "Once a year", "Loose, warm, cracked or marked fittings"],
            ["Earth leakage devices", "As the manufacturer advises", "The test button trips the device"],
            ["AC and water heater isolators", "Once a year", "Secure connections and no signs of heat"],
            ["Lighting", "As lamps fail", "Faulty fittings and LED upgrade options"],
          ],
        },
      },
      {
        title: "Electrical Panel Maintenance in Dubai",
        paragraphs: [
          "The distribution board, or electrical panel, protects every circuit in the property, so it is worth checking before a fault shows up. On an electrical panel maintenance visit we look for loose or discoloured connections, breakers that run warm, missing or wrong circuit labels and signs of water or dust inside the board, and we press the test button on each RCD to confirm it trips.",
          "Book a check if a breaker trips often, the board buzzes or smells of burning, you have added AC units or appliances since the board was installed, or you are taking over a villa or apartment and do not know when the board was last looked at. If we find a fault, we explain it and quote for the repair before doing it. Repairs inside the board are covered on our [[distribution board repair|/services/electrical/distribution-board-repair]] page.",
        ],
      },
    ],
  },
  "leak-detection": {
    quickAnswer:
      "Leak detection in Dubai finds the source of a water leak in walls, floors, ceilings and pipework before anyone opens up or repairs anything. Top Tier Technical Services traces the cause, repairs leaking pipes, fittings and drains, and reports what we found and fixed. Don't paint over a damp patch until you know its source.",
    extraSections: [
      {
        title: "Suspect a Leak? What to Do While You Wait",
        paragraphs: [
          "A few quick steps reduce the damage. If water is near electrical sockets or a ceiling is sagging, keep clear and call us straight away.",
        ],
        points: [
          { title: "Shut Off the Water", text: "Close the nearest isolation valve, or the main valve, if a pipe is actively leaking.", icon: Droplets },
          { title: "Protect the Area", text: "Move furniture and rugs and catch dripping water so floors and the unit below stay dry.", icon: ShieldAlert },
          { title: "Photograph and Note Times", text: "Take photos and note when the stain or dripping appears. It helps trace the cause.", icon: FileText },
          { title: "Tell Building Management", text: "If the unit below is affected, tell building management so they can arrange access.", icon: Building2 },
        ],
        images: [
          { src: workPhotos.floorDrain, alt: "Suspect a Leak? What to Do While You Wait" },
          { src: workPhotos.showerColumn, alt: "Suspect a Leak? What to Do While You Wait" },
        ],
      },
      {
        title: "Quick Checks That Point to the Source",
        paragraphs: [
          "These checks do not replace an inspection, but they help narrow down where to look.",
        ],
        table: {
          caption: "Quick checks for a suspected water leak",
          headers: ["Check", "How", "What it suggests"],
          rows: [
            ["Water meter test", "Turn everything off, read the meter, wait about two hours, read it again", "Movement can mean a leak in the pipes"],
            ["Damp patch pattern", "Note where and when the patch grows", "Helps separate pipe, drain and roof leaks"],
            ["AC running", "See if the ceiling drips only when the AC is on", "A blocked AC drain is a common cause"],
            ["Rising water bill", "Compare the bill with earlier months", "A hidden leak may be running"],
          ],
        },
      },
    ],
  },
  "drain-cleaning": {
    quickAnswer:
      "Drain cleaning clears blocked kitchen sinks, basins, showers and floor drains, and checks the trap and pipe falls so the blockage does not return. Top Tier Technical Services unblocks properly instead of pushing the blockage further down the line, and repairs damaged drain fittings.",
    extraSections: [
      {
        title: "Why Drains Block, and How to Stop It",
        paragraphs: [
          "Most blockages have a simple cause. Knowing it helps you avoid a repeat.",
        ],
        points: [
          { title: "Grease in Kitchen Sinks", text: "Cooking fat cools and builds up inside pipes. Wipe pans before washing them.", icon: Droplets },
          { title: "Hair in Showers and Floor Drains", text: "Hair collects at the drain and the trap. A simple strainer helps.", icon: Wrench },
          { title: "Dried-Out Traps", text: "A trap that has dried out lets drain smells into the room. Run water through unused drains.", icon: AlertTriangle },
          { title: "Things That Should Not Go Down", text: "Wipes, cotton buds and food scraps are common causes of blocked lines.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.floorDrain, alt: "Why Drains Block, and How to Stop It" },
        ],
      },
      {
        title: "Blocked Drain Quick Guide",
        paragraphs: [
          "Use this as a guide to what the symptom may mean. We confirm the cause on site.",
        ],
        table: {
          caption: "Blocked drain symptoms and likely causes",
          headers: ["Symptom", "Likely cause", "What helps"],
          rows: [
            ["A slow-draining sink", "Grease or food building up in the pipe", "Cleaning the drain line"],
            ["Standing water in a shower", "Hair and soap in the trap or pipe", "Clearing the drain and trap"],
            ["A smell from a drain", "A dried-out trap or dirty pipe", "Running water, cleaning, or checking the trap"],
            ["Gurgling pipes", "Air trapped by a partial blockage", "Finding and clearing the blockage"],
          ],
        },
      },
    ],
  },
  "water-tank-cleaning": {
    quickAnswer:
      "Water tank cleaning drains the tank, removes sludge, scrubs and disinfects the inside, rinses it and refills it, then checks the lid, overflow and float valve. Top Tier Technical Services cleans villa, building and underground tanks and reports any cracks or corroded fittings.",
    extraSections: [
      {
        title: "Keeping Your Tank Clean Between Visits",
        paragraphs: [
          "A tank stays cleaner for longer if the lid, overflow and fittings are in good condition. These are the simple checks to make.",
        ],
        points: [
          { title: "Keep the Lid Secure", text: "A damaged or loose lid lets in dust and insects. Report it so someone can fix it.", icon: ShieldAlert },
          { title: "Check the Overflow and Inlet", text: "Screens and openings should be intact so nothing can get in.", icon: Search },
          { title: "Watch the Float Valve", text: "A faulty float valve can overfill or underfill the tank.", icon: Wrench },
          { title: "Look for Cracks and Corrosion", text: "Report cracks, leaks and corroded fittings so they get repaired.", icon: AlertTriangle },
        ],
        images: [
          { src: workPhotos.waterPump, alt: "Keeping Your Tank Clean Between Visits" },
        ],
      },
      {
        title: "Stages of a Water Tank Cleaning Visit",
        paragraphs: [
          "The work follows the same stages each time. Cleaning is done with a disinfectant suitable for drinking-water tanks.",
        ],
        table: {
          caption: "Stages of a water tank cleaning visit",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Drain and pump out", "Empty the tank and remove sludge", "Takes out what has settled"],
            ["Scrub", "Clean the walls, floor and lid", "Removes the film on the surfaces"],
            ["Disinfect", "Treat the inside with a suitable disinfectant", "Reduces bacteria in the tank"],
            ["Rinse and refill", "Flush out the disinfectant and refill", "Leaves the tank ready for use"],
            ["Check fittings", "Inspect the lid, overflow, inlet and float valve", "Stops dust and insects returning"],
          ],
        },
      },
    ],
  },
  "swimming-pool-maintenance": {
    quickAnswer:
      "Swimming pool maintenance in Dubai includes skimming, brushing, vacuuming, testing and balancing the water, and checking the pump and filter. Top Tier Technical Services looks after private villa pools, helps restore neglected pools and can add pool care to a villa maintenance plan.",
    extraSections: [
      {
        title: "Swimming Pool Repair: What We Fix",
        paragraphs: [
          "Most pool faults sit in the equipment that moves and filters the water. We repair what we can and tell you honestly when replacing a part is better value. Structural work such as building or resurfacing a pool is outside what we do.",
        ],
        points: [
          { title: "Pumps", text: "We check, service and repair noisy, leaking or non-circulating pumps, or replace them where repair is not worth it.", icon: Wrench },
          { title: "Filters", text: "We check, backwash and repair filters so they clean the water as it circulates.", icon: Filter },
          { title: "Circulation and Timers", text: "Weak flow is traced to the pump, filter or pipework. Timer and wiring faults go to our electrical team.", icon: Wind },
          { title: "Leaks and Pipework", text: "Our plumbing team handles leaks in the pool's pipework, so you do not need another contractor.", icon: Droplets },
        ],
      },
      {
        title: "Why Pool Water Turns Cloudy or Green",
        paragraphs: [
          "Pool water changes quickly in Dubai's heat. These are the usual reasons, and how regular care deals with them.",
        ],
        points: [
          { title: "Unbalanced Water", text: "Chlorine and pH that drift out of range let algae grow. Regular testing keeps them in balance.", icon: Droplets },
          { title: "Weak Circulation", text: "A pump or filter that is not working well leaves water still and dirty.", icon: Wrench },
          { title: "Sand and Debris", text: "Sand, leaves and dust settle in the pool and use up the chlorine.", icon: Wind },
          { title: "Heat and Sun", text: "Warm water and strong sunshine speed up algae growth if the water is not kept balanced.", icon: Thermometer },
        ],
      },
      {
        title: "Pool Care Routine for Dubai Villas",
        paragraphs: [
          "Dubai Municipality's guideline for private pools gives free chlorine of 1 to 2 mg/L and pH of 7.4 to 7.6 and asks for water tests every day. The table shows a typical routine built around those figures.",
        ],
        table: {
          caption: "Typical pool care routine for a Dubai villa",
          headers: ["Task", "Typical frequency", "Why it matters"],
          rows: [
            ["Test chlorine and pH", "Daily, as Dubai Municipality guidance advises", "Keeps the water safe and clear"],
            ["Skim and empty baskets", "Every visit", "Stops debris breaking down in the water"],
            ["Brush and vacuum", "Every visit", "Removes algae and settled dirt"],
            ["Check pump and filter", "Every visit", "Keeps water circulating"],
            ["Clean the tile line", "Regularly", "Stops scum and scale marks building up"],
          ],
        },
      },
    ],
  },
  "waterproofing": {
    quickAnswer:
      "Waterproofing in Dubai stops water entering roofs, terraces, balconies and bathrooms with membranes and coatings, applied once the source of the leak is known. Top Tier Technical Services finds the source, repairs cracks, applies the treatment and advises on any ceiling repair needed.",
    extraSections: [
      {
        title: "Where Waterproofing Is Needed",
        paragraphs: [
          "Water finds the weakest point. These are the areas where treatment makes the biggest difference.",
        ],
        points: [
          { title: "Roofs and Terraces", text: "Flat roofs and terraces take heat, sun and rain and are a common source of leaks.", icon: Home },
          { title: "Balconies and Podiums", text: "Water pooling or seeping at balcony floors and podium decks needs a sealed layer.", icon: Building2 },
          { title: "Bathrooms and Wet Areas", text: "Tiles and grout are not waterproof. The membrane under them does the work.", icon: Droplets },
          { title: "External Wall Cracks", text: "Cracks in external walls let rain in, so we seal them before coating.", icon: AlertTriangle },
        ],
        images: [
          { src: workPhotos.showerColumn, alt: "Where Waterproofing Is Needed" },
        ],
      },
      {
        title: "Signs Waterproofing Has Failed",
        paragraphs: [
          "These signs point to a waterproofing problem, though a pipe leak can look similar, so we find the source first.",
        ],
        table: {
          caption: "Signs of failed waterproofing by area",
          headers: ["Area", "Typical sign", "Usual treatment"],
          rows: [
            ["Roof or terrace", "Seepage after rain and damp patches below", "Repair cracks and apply a membrane or coating"],
            ["Bathroom", "Stains below, loose tiles or damp walls", "Lift tiles, repair the base and apply a membrane"],
            ["Balcony or podium", "Water pooling and seepage into the floor below", "Seal joints and apply a waterproof layer"],
            ["External wall", "Damp patches after rain and hairline cracks", "Seal the cracks and coat the wall"],
          ],
        },
      },
    ],
  },
  "tiling": {
    quickAnswer:
      "Tiling in Dubai covers laying new floor and wall tiles, replacing cracked or loose tiles, re-grouting and preparing the surface first. Top Tier Technical Services tiles kitchens, bathrooms and living areas, matches existing tiles where it can and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Tile Problems and What They Usually Mean",
        paragraphs: [
          "Most tile faults have a clear cause. Knowing it helps you decide between a small repair and re-tiling.",
        ],
        points: [
          { title: "Cracked or Chipped Tiles", text: "We can often match and replace individual damaged tiles without redoing the floor.", icon: AlertTriangle },
          { title: "Hollow-Sounding Tiles", text: "A hollow sound means the tile has lost its bond. Fixing it early can stop it cracking.", icon: Search },
          { title: "Discoloured or Cracked Grout", text: "We remove old grout and replace it so the joints are clean and sealed.", icon: Sparkles },
          { title: "Damage After a Leak", text: "We check the source of the water first, so new tiles are not laid over a problem.", icon: Droplets },
        ],
        images: [
          { src: workPhotos.showerColumn, alt: "Tile Problems and What They Usually Mean" },
          { src: workPhotos.bathroomFitOut, alt: "Tile Problems and What They Usually Mean" },
        ],
      },
      {
        title: "Tiling Jobs at a Glance",
        paragraphs: [
          "The scope decides the time and the price. This table shows what each common job involves.",
        ],
        table: {
          caption: "Common tiling jobs and what they involve",
          headers: ["Job", "What is involved", "Good to know"],
          rows: [
            ["Replacing a few tiles", "Remove the damaged tiles, prepare the base and fit matching ones", "Exact matches depend on what is available"],
            ["Re-grouting", "Remove old grout and fill the joints again", "Refreshes the look and seals the joints"],
            ["New floor tiling", "Prepare and level the surface, set tiles with even spacing", "Preparation decides how long the floor lasts"],
            ["Bathroom tiling", "Tile walls and floors around fittings and drains", "The waterproofing under the tiles needs checking first"],
            ["Kitchen tiling", "Floor and splashback tiling with neat edges", "Skirting and finishing are included"],
          ],
        },
      },
    ],
  },
  "gypsum-false-ceiling": {
    quickAnswer:
      "A false ceiling in Dubai is a lowered ceiling, usually gypsum board on a metal frame, that hides wiring and AC ducts and holds cove and recessed lighting. Indicative prices start from AED 100 per sq ft for plain gypsum and AED 120 to 150 for designs with cove lighting. Top Tier Technical Services confirms the price in a written quote before work starts.",
    extraSections: [
      {
        title: "False Ceiling Designs for Every Room",
        paragraphs: [
          "The right false ceiling depends on the room, the ceiling height and how you use the space. These are the designs Dubai homes and offices ask us for most often. We agree the design, the lighting layout and the finish with you before ordering any material, so the ceiling suits the room and your budget.",
        ],
        points: [
          { title: "Bedroom", text: "A cove-lit edge and a few recessed lights give calm, even light.", icon: Home },
          { title: "Living Room and Hall", text: "Multi-level designs with cove lighting and a central feature suit larger rooms.", icon: Armchair },
          { title: "Kitchen and Bathroom", text: "Moisture-resistant board or PVC panels cope better with steam and humidity.", icon: Droplets },
          { title: "Office and Shop", text: "Plain gypsum or grid ceilings with spotlights stay clean and easy to look after.", icon: Briefcase },
        ],
        images: [{ src: workPhotos.ceilingTrayLiving, alt: "False Ceiling Designs for Every Room" }],
      },
      {
        title: "What a Gypsum False Ceiling Can Do",
        paragraphs: [
          "A gypsum ceiling is more than a decorative finish. These are the jobs it usually does in a Dubai home or office.",
        ],
        points: [
          { title: "Hide Wiring and Ductwork", text: "Cables, pipes and ducts sit above the ceiling, leaving a clean, flat surface.", icon: Zap },
          { title: "Hold Lighting", text: "We can build cove lighting and recessed lights into the ceiling design.", icon: Lightbulb },
          { title: "Divide Space", text: "Gypsum partitions create rooms or workstations in a fit-out.", icon: Building2 },
          { title: "Repair After Damage", text: "We patch or replace water-damaged or cracked sections and repaint them.", icon: Hammer },
        ],
        images: [
          { src: workPhotos.wallGreyPendant, alt: "What a Gypsum False Ceiling Can Do" },
          { src: workPhotos.wallCornice, alt: "What a Gypsum False Ceiling Can Do" },
        ],
      },
      {
        title: "Gypsum, POP and PVC False Ceilings Compared",
        paragraphs: [
          "Gypsum board is the most common choice, but it is not the only one. This table shows how the main materials compare, so you can ask for the right one.",
        ],
        table: {
          caption: "False ceiling materials compared",
          headers: ["Material", "Best for", "Worth knowing"],
          rows: [
            ["Gypsum board", "Bedrooms, living rooms and offices, and any design with curves, levels or cove lighting", "Smooth, paintable finish; moisture-resistant board is available for wetter areas"],
            ["POP (plaster of Paris)", "Classic and decorative detail such as cornices and mouldings", "Suits moulded and ornate profiles"],
            ["PVC panels", "Kitchens, bathrooms and utility areas", "Resistant to moisture and easy to wipe clean"],
          ],
        },
      },
      {
        title: "Ceiling Problems and How We Fix Them",
        paragraphs: [
          "A ceiling problem often starts above it. We find the cause before repairing the surface.",
        ],
        table: {
          caption: "Common gypsum ceiling problems and fixes",
          headers: ["Problem", "Usual cause", "Usual fix"],
          rows: [
            ["A stain or sagging section", "Water from a leak above", "Fix the leak, then repair or replace the section"],
            ["Cracks at the joints", "Movement or poor jointing", "Fill, sand and repaint the joints"],
            ["Old ceiling design", "Outdated look or poor lighting", "Update the design with new detailing"],
            ["No lighting in a new design", "Ceiling was not planned for it", "Add recesses or cove lighting"],
          ],
        },
      },
    ],
  },
  "renovation-fit-out": {
    quickAnswer:
      "Renovation and fit-out in Dubai means upgrading a property or business space with partitions, ceilings, flooring, painting and kitchen or bathroom work, coordinated by one team. Top Tier Technical Services plans the work, manages the trades and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "From Plan to Handover",
        paragraphs: [
          "A renovation runs more smoothly when one team looks after the whole job. This is how we usually work.",
        ],
        points: [
          { title: "Plan and Quote", text: "We agree the scope with you and put the price in writing before work starts.", icon: FileText },
          { title: "Coordinate the Trades", text: "One team sequences the partitions, ceilings, flooring, painting and fittings.", icon: Users },
          { title: "Build and Finish", text: "We carry out and finish the work room by room, with floors and furniture protected.", icon: Hammer },
          { title: "Check and Hand Over", text: "We walk through the finished work with you and fix anything that needs attention.", icon: CheckCircle2 },
        ],
        images: [
          { src: workPhotos.trackLights, alt: "From Plan to Handover" },
          { src: workPhotos.epoxyStudio, alt: "From Plan to Handover" },
        ],
      },
      {
        title: "Renovation or Fit-Out: Which Do You Need?",
        paragraphs: [
          "The two terms overlap, and we help you work out the scope either way. This is a simple way to tell them apart.",
        ],
        table: {
          caption: "Renovation compared with fit-out",
          headers: ["", "Renovation", "Fit-out"],
          rows: [
            ["Usually for", "A home or space that needs upgrading", "An office or shop being prepared for use"],
            ["Typical work", "Kitchens, bathrooms, flooring, ceilings, painting", "Partitions, ceilings, flooring, lighting, finishing"],
            ["Starting point", "An existing finished space", "A bare or previously used space"],
            ["We coordinate", "All trades under one team", "All trades under one team"],
          ],
        },
      },
    ],
  },
  "aluminium-glass": {
    quickAnswer:
      "Aluminium and glass works in Dubai cover repairing and fitting windows, sliding doors, glass partitions, shower screens and mirrors. Top Tier Technical Services measures on site, replaces rollers, locks, seals and glass, and fits new panels. We confirm the scope and price before work starts.",
    extraSections: [
      {
        title: "Window and Sliding Door Problems",
        paragraphs: [
          "Most aluminium window and door faults come from worn parts, not the frame. These are the common ones.",
        ],
        points: [
          { title: "A Door That Jams", text: "Worn rollers or a dirty track make sliding doors stiff or noisy.", icon: AlertTriangle },
          { title: "A Door Off Its Track", text: "We refit the door and adjust or replace the rollers.", icon: Wrench },
          { title: "Worn Locks and Seals", text: "We replace locks and seals so the window closes and seals properly.", icon: ShieldAlert },
          { title: "Cracked or Broken Glass", text: "We remove damaged panes and replace them with new glass.", icon: Search },
        ],
      },
      {
        title: "Glass Jobs We Fit",
        paragraphs: [
          "Glass is measured on site so each piece fits. Tell us what you need and send a photo of the space.",
        ],
        table: {
          caption: "Glass and aluminium jobs we handle",
          headers: ["Job", "What we do", "What we need from you"],
          rows: [
            ["Shower screen", "Measure, supply and fit a glass shower screen", "A photo and the size of the opening"],
            ["Mirror", "Fit mirrors on walls or in bathrooms", "The size and position you want"],
            ["Glass partition", "Fit glass partitions in an office or room", "The layout and ceiling height"],
            ["Replacement glass", "Remove the damaged pane and fit a new one", "A photo of the window and frame"],
          ],
        },
      },
    ],
  },
  "curtains-blinds": {
    quickAnswer:
      "Curtain and blind installation in Dubai covers measuring and fitting tracks, rods, curtains and blinds, and repairing loose brackets. Top Tier Technical Services fits curtains you have bought yourself, removes and refits them during painting, and advises on fittings suited to the wall type.",
    extraSections: [
      {
        title: "Before We Fit Your Curtains or Blinds",
        paragraphs: [
          "A little preparation makes the fitting quicker and the result neater.",
        ],
        points: [
          { title: "Measure the Window", text: "We measure the width and drop so the track or rod is the right length.", icon: Ruler },
          { title: "Check the Wall", text: "The wall type decides which fixings we use, so we check it on site.", icon: Search },
          { title: "Choose Track, Rod or Blind", text: "Each suits a different look and use. We advise on what suits the room.", icon: Wrench },
          { title: "Plan Around Painting", text: "We can take curtains down before painting and refit them afterwards.", icon: PaintRoller },
        ],
      },
      {
        title: "Track, Rod or Blind?",
        paragraphs: [
          "The right choice depends on the room and the look you want. This is a general guide.",
        ],
        table: {
          caption: "Comparison of curtain track, rod and blind",
          headers: ["Option", "Suits", "Good to know"],
          rows: [
            ["Curtain track", "Heavier curtains and a neat, fitted look", "Fixed to the wall or ceiling"],
            ["Curtain rod", "A more decorative look", "Brackets must suit the wall type"],
            ["Roller blind", "Simple control of light in a compact space", "Fitted inside or outside the window recess"],
            ["Other blinds", "Rooms that need straight, flat coverings", "Check that they open and sit level"],
          ],
        },
      },
    ],
  },
  "furniture-assembly": {
    quickAnswer:
      "Furniture assembly in Dubai covers beds, wardrobes, desks, shelving and TV units, with tall furniture fixed to the wall for safety. Top Tier Technical Services assembles furniture from any store, re-tightens wobbly pieces and takes away packaging on request.",
    extraSections: [
      {
        title: "What We Assemble",
        paragraphs: [
          "Most flat-pack furniture can be assembled in one visit. Here is what we handle most often.",
        ],
        points: [
          { title: "Beds and Wardrobes", text: "Frames, headboards and wardrobes assembled and checked before we leave.", icon: Home },
          { title: "Chests of Drawers", text: "Drawers fitted so they run smoothly and the unit stands level.", icon: Wrench },
          { title: "Desks and TV Units", text: "Home and office desks, shelving and TV units put together.", icon: Briefcase },
          { title: "Tall Units Fixed to the Wall", text: "Tall furniture is fixed to the wall so it cannot tip.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.shelving, alt: "What We Assemble" },
          { src: workPhotos.dresser, alt: "What We Assemble" },
        ],
      },
      {
        title: "Before We Arrive",
        paragraphs: [
          "A few simple steps help the visit go quickly.",
        ],
        table: {
          caption: "How to prepare for a furniture assembly visit",
          headers: ["Step", "What to do", "Why it helps"],
          rows: [
            ["Check the boxes", "Keep every box and the instruction sheets together", "Parts and instructions are all in one place"],
            ["Clear the room", "Leave space where each piece will stand", "Saves time moving things around"],
            ["Tell us about the wall", "Say if tall units must be fixed to the wall", "We bring the right fixings"],
            ["Ask about packaging", "Tell us if you want the packaging taken away", "Leaves the room tidy"],
          ],
        },
      },
    ],
  },
  "handyman": {
    quickAnswer:
      "A handyman in Dubai takes care of small repair and fixing jobs: doors, handles, shelves, mirrors, TVs, taps, sockets, light fittings and flat-pack furniture. Top Tier Technical Services groups a list of small jobs into one visit and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Get More From One Handyman Visit",
        paragraphs: [
          "The more you list, the more we can do in one visit. These tips help us plan it.",
        ],
        points: [
          { title: "Make a List", text: "Write down every small job so we can group them into one visit.", icon: FileText },
          { title: "Send Photos", text: "Photos on WhatsApp help us bring the right parts and tools.", icon: PhoneCall },
          { title: "Group by Room", text: "We can work through the property room by room.", icon: Home },
          { title: "Add Regular Visits", text: "Landlords can book regular visits for rental properties.", icon: Clock3 },
        ],
        images: [
          { src: workPhotos.lockCylinder, alt: "Get More From One Handyman Visit" },
          { src: workPhotos.toiletSeat, alt: "Get More From One Handyman Visit" },
        ],
      },
      {
        title: "When a Handyman Is Enough",
        paragraphs: [
          "A handyman covers small fixes. If a job needs a specialist, the same team handles it, so you do not have to start again.",
        ],
        table: {
          caption: "Which jobs a handyman can do and which need a specialist",
          headers: ["Job", "Handyman?", "If not"],
          rows: [
            ["Loose door handle or hinge", "Yes", ""],
            ["Mounting a TV, shelf or mirror", "Yes", ""],
            ["A dripping tap or loose mixer", "Yes", "A bigger plumbing fault goes to our plumbing team"],
            ["A loose socket or flickering light", "Yes", "A tripping breaker goes to our electrical team"],
            ["Flat-pack furniture assembly", "Yes", ""],
          ],
        },
      },
    ],
  },
  "property-maintenance": {
    quickAnswer:
      "Property maintenance in Dubai is the regular upkeep and repair of a property's AC, plumbing, electrical systems, painting and fittings. Top Tier Technical Services provides it for villas, apartments and commercial units from one team, as scheduled visits or one-off call-outs, with a record of the work.",
    extraSections: [
      {
        title: "Choose the Right Service for Your Property",
        paragraphs: [
          "Each type of property has its own needs, so we offer a service for each. Start with the one that fits yours.",
        ],
        points: [
          { title: "Villas", text: "More AC units, plumbing runs and exteriors to look after, handled by one team.", icon: Home },
          { title: "Apartments", text: "Repairs arranged around building rules and tenants, including for owners abroad.", icon: Building2 },
          { title: "Offices and Shops", text: "Work planned around business hours so trading is not interrupted.", icon: Briefcase },
          { title: "Several Units", text: "Landlords and managers get one team and a record of every visit.", icon: Users },
        ],
      },
      {
        title: "One-Off Visits or a Maintenance Plan?",
        paragraphs: [
          "Both are available from the same team. This table helps you choose.",
        ],
        table: {
          caption: "One-off visits compared with a maintenance plan",
          headers: ["Situation", "Better fit", "Why"],
          rows: [
            ["A single fault such as a leak or a dead socket", "One-off visit", "You pay for the job you need"],
            ["A property you want to keep in good order", "Maintenance plan", "Regular checks catch faults early"],
            ["Several units or a rental portfolio", "Maintenance plan", "One team, one record, grouped visits"],
            ["A property being handed over or let", "One-off checks", "A condition check and repairs before handover"],
          ],
        },
      },
      {
        title: "Who Pays for Maintenance in a Dubai Rental?",
        paragraphs: [
          "Dubai's tenancy law, Law No. 26 of 2007, gives the starting point. Under Article 16, the landlord carries out maintenance and repairs any breakdown or defect that affects the tenant's use of the property during the tenancy, unless the two sides have agreed something different. Many tenancy contracts do agree something different for small jobs, so read the maintenance clause in yours first.",
          "Article 19 says a tenant may not make changes or carry out maintenance works without the landlord's approval, and Article 21 says the tenant hands the property back in the condition they received it, apart from ordinary wear and tear. If landlord and tenant cannot agree, the Rental Disputes Center at the Dubai Land Department decides. This is a general guide, not legal advice.",
        ],
        table: {
          caption: "Who usually pays for maintenance in a Dubai rental",
          headers: ["Situation", "Who usually pays", "Where it comes from"],
          rows: [
            ["AC, plumbing or electrical fault from normal use", "Landlord", "Article 16, unless the contract says otherwise"],
            ["Small repairs and consumables, such as bulbs and filters", "Tenant, if the contract says so", "The maintenance clause in the tenancy contract"],
            ["Damage caused by the tenant or their guests", "Tenant", "Damage beyond ordinary wear and tear"],
            ["Changes or upgrades by the tenant", "Tenant, with the landlord's approval first", "Article 19"],
            ["Condition at move-out", "Tenant, apart from ordinary wear and tear", "Article 21"],
            ["Lifts, corridors, roofs and other common areas", "Building management or the owners association", "Service charges paid by the owners"],
          ],
        },
      },
      {
        title: "Property Maintenance Checklist for Dubai Owners",
        paragraphs: [
          "This is a typical yearly routine for a villa or apartment in Dubai. Properties with more AC units, a pool or tenants changing often may need visits more often. For a room-by-room version, see our [[villa maintenance checklist|/blog/villa-maintenance-checklist-dubai]].",
        ],
        table: {
          caption: "Typical yearly maintenance routine for a Dubai property",
          headers: ["Check", "Typical frequency", "Why it matters"],
          rows: [
            ["AC service and filter clean", "Every three to four months", "Units run most of the year, and dust clogs filters and coils"],
            ["AC check before summer", "Once a year, before the hottest months", "Faults show up when the AC works hardest"],
            ["Plumbing and leak check", "Once or twice a year", "Hard water scales fittings, and small leaks damage ceilings below"],
            ["Water heater service", "Once a year", "Scale reduces heating and wears out elements"],
            ["Electrical check", "Once a year", "Loose connections and worn sockets are a fire risk"],
            ["Water tank cleaning (villas)", "Once or twice a year", "Sediment builds up in rooftop and underground tanks"],
            ["Smoke detector test", "Once a month", "A quick test press confirms the alarm works"],
            ["Exterior paint and sealants", "Every few years", "Sun and sand crack paint and open gaps where water gets in"],
          ],
        },
      },
      {
        title: "Choosing a Property Maintenance Company in Dubai",
        paragraphs: [
          "Most property maintenance companies in Dubai offer the same list of trades, so the useful questions are about how the work is run. Ask for the company's trade licence, and check that one team covers AC, plumbing and electrical work rather than passing jobs to different subcontractors. Ask for a written quote before work starts, with labour and parts shown separately.",
          "Ask what records you get after each visit, so you can see what was serviced and spot faults that keep coming back. If you are considering a contract, ask what the visits include, how often they happen and how urgent faults between visits are handled. We answer all of these in writing before you book.",
        ],
      },
      {
        title: "Property Maintenance for Landlords",
        paragraphs: [
          "Landlords usually need three things: tenant requests fixed without having to be there, the property checked between tenancies, and a record of what was done. We arrange access with the tenant or the building, send photos of the fault and the finished repair, and keep the history of every unit together, so you can see what each property has cost to maintain.",
          "Between tenancies we can service the AC, check plumbing and electrics, and touch up or repaint walls in one visit, so the unit is ready for the next tenant. Landlords with several units can put them on one [[maintenance contract|/maintenance-contracts]].",
        ],
      },
    ],
  },
  "painting": {
    quickAnswer:
      "Painting services in Dubai cover preparing, repairing and painting interior and exterior walls, ceilings, doors and frames for villas, apartments and offices. Top Tier Technical Services protects floors and furniture, fills and primes before painting, walks through the finished work with you and gives a clear quotation first.",
    extraSections: [
      {
        title: "Find the Right Painting Service",
        paragraphs: [
          "Painting jobs differ by property and surface, so we offer a page for each. Start with the one closest to your job.",
        ],
        points: [
          { title: "Walls and Rooms", text: "Single walls, feature walls and whole rooms, with cracks filled and edges masked.", icon: PaintRoller },
          { title: "Apartments and Villas", text: "Whole-property repaints planned room by room, around building rules where they apply.", icon: Home },
          { title: "Doors, Frames and Skirting", text: "Doors sanded, primed and repainted with clean, sharp edges.", icon: Hammer },
          { title: "Move-Out and Handover", text: "Walls repaired and repainted so the property is ready for the next tenant.", icon: FileText },
        ],
        images: [
          { src: workPhotos.wallSageFeature, alt: "Find the Right Painting Service" },
          { src: workPhotos.wallDarkGrey, alt: "Find the Right Painting Service" },
        ],
      },
      {
        title: "How We Carry Out a Painting Job",
        paragraphs: [
          "Preparation decides how long a paint job lasts, so most of the work happens before the first coat.",
        ],
        table: {
          caption: "Stages of a painting job",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Protect", "Cover floors and furniture", "Keeps the property clean"],
            ["Repair", "Fill cracks and dents and sand smooth", "Marks do not show through the paint"],
            ["Prime", "Seal repaired and bare patches", "Paint bonds and dries evenly"],
            ["Paint", "Apply as many coats as the finish needs", "Gives even colour and coverage"],
            ["Walk through", "Check the finish with you", "We fix missed spots before we leave"],
          ],
        },
      },
      {
        title: "Every Painting Service We Offer in Dubai",
        paragraphs: [
          "Painting is one of our core trades, with a dedicated painting team, so each type of job has its own page with the detail that matters for it.",
          "By property: [[apartment painting|/services/apartment-painting]] for studios up to four-bedroom flats, [[villa painting|/services/villa-painting]] for villas and townhouses inside and out, [[studio painting|/services/studio-painting]], [[office painting|/services/office-painting]], [[commercial painting|/services/commercial-painting]] for shops, restaurants and clinics, and [[industrial painting|/services/industrial-painting]] for warehouses and workshops.",
          "By surface and finish: [[interior wall painting|/services/wall-painting]] for walls and ceilings, [[exterior painting|/services/exterior-painting]], [[door painting|/services/door-painting]] for doors, frames and skirting, [[furniture painting|/services/furniture-painting]], [[spray painting|/services/spray-painting]] for doors, cabinets and metalwork, [[decorative and texture finishes|/services/painting/decorative-feature-walls]] and [[epoxy floor coating|/services/epoxy-flooring]].",
          "For tenancies and repairs: [[move-out painting|/services/move-out-painting]] before a handover, and [[wall repair and crack filling|/services/painting/wall-repair-crack-filling]] before any repaint.",
        ],
      },
      {
        title: "Apartment, Villa or Commercial Painting: What Changes",
        paragraphs: [
          "The painting itself is the same craft everywhere. What changes from one property to the next is access, timing and the surfaces involved, and that is what we plan around.",
        ],
        table: {
          caption: "How painting differs by property and by surface",
          headers: ["Job", "Typical surfaces", "What shapes the work"],
          rows: [
            ["Apartment", "Walls, ceilings, doors, frames and skirting", "Building rules on working hours and lifts, furniture moved within smaller rooms, often timed to a tenancy"],
            ["Villa or townhouse", "Several floors, double-height walls, stairwells, exterior and boundary walls", "Access equipment for height, more preparation on sun-faded outside walls, community rules on exterior colours"],
            ["Office, shop or clinic", "Walls, ceilings, partitions and frontages", "Work planned around trading or office hours, low-odour paint and a fast handover"],
            ["Interior", "Walls, ceilings and woodwork", "Washable finishes, ventilation and drying time between coats"],
            ["Exterior", "Render, boundary walls, parapets and railings", "Exterior-grade paint for sun and heat, crack repair and primer first, work kept out of the hottest hours"],
          ],
        },
      },
      {
        title: "Matt, Silk or Gloss: Choosing a Paint Finish",
        paragraphs: [
          "The finish matters as much as the colour. A shinier finish is easier to wipe but shows every dent and roller mark, so we match the finish to the surface and to how you use the room.",
        ],
        table: {
          caption: "Paint finishes and where they suit",
          headers: ["Finish", "Where it suits", "Keep in mind"],
          rows: [
            ["Matt", "Ceilings, living rooms and bedrooms", "Hides small flaws best, but marks are harder to wipe off"],
            ["Silk or satin", "Hallways, children's rooms, kitchens and bathrooms", "Wipeable, with a soft sheen that shows uneven walls more"],
            ["Gloss or semi-gloss", "Doors, frames, skirting and metal railings", "Hard-wearing and easy to clean, needs careful preparation"],
            ["Exterior finish", "Render, boundary walls and parapets", "Made for UV, heat and humidity; interior paint fails outside"],
          ],
        },
      },
      {
        title: "What Affects the Price of a Painting Job",
        paragraphs: [
          "The price tables above are for standard jobs. We work out every quote from the points below, which is why two flats of the same size can cost different amounts.",
          "For an exact price, send photos of the rooms and the colours you have in mind on WhatsApp or [[request a painting quote|/contact]]. We confirm the scope and the price in writing before any work starts.",
        ],
        points: [
          { title: "Size of the Property", text: "The number and size of rooms, and whether the job includes ceilings, doors and skirting.", icon: Ruler },
          { title: "Condition of the Walls", text: "Cracks, holes, stains and damp patches add filling, sanding and primer before painting.", icon: Search },
          { title: "Height and Access", text: "Double-height walls, stairwells and exteriors need towers or ladders, and towers may need a lift booking.", icon: Building2 },
          { title: "Colour and Coats", text: "A big colour change, or dark to light, needs more coats than a repaint in the same colour.", icon: PaintRoller },
          { title: "Paint and Finish", text: "White or colour paint, the finish chosen and any decorative or specialist coating.", icon: Sparkles },
          { title: "Furniture and Repairs", text: "Moving and covering furniture, and repairs beyond paint such as gypsum or render.", icon: Armchair },
        ],
      },
    ],
  },
  "wall-painting": {
    quickAnswer:
      "Interior wall painting in Dubai covers single walls, feature walls and whole rooms, with cracks filled, repairs primed and edges masked for a clean finish. Top Tier Technical Services can match an existing colour on request and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "One Wall, a Feature Wall or the Whole Room?",
        paragraphs: [
          "The size of the job changes the preparation, not the care we take. These are the three common jobs.",
        ],
        points: [
          { title: "A Single Wall", text: "A marked or damaged wall repaired and repainted, with the colour matched where possible.", icon: PaintRoller },
          { title: "A Feature Wall", text: "One wall in a new colour to change the look of a room.", icon: Sparkles },
          { title: "A Whole Room", text: "All walls repainted together for an even finish from corner to corner.", icon: Home },
          { title: "A Patch Repair", text: "Cracks and dents filled and primed so the repair does not show.", icon: Hammer },
        ],
        images: [
          { src: workPhotos.wallPaleBlue, alt: "One Wall, a Feature Wall or the Whole Room?" },
          { src: workPhotos.wallGreyPanelled, alt: "One Wall, a Feature Wall or the Whole Room?" },
        ],
      },
      {
        title: "Wall Painting Jobs Compared",
        paragraphs: [
          "Use this table to see what each job involves.",
        ],
        table: {
          caption: "Wall painting jobs compared",
          headers: ["Job", "What is involved", "Good to know"],
          rows: [
            ["Single wall", "Fill, sand, prime and paint the wall", "A new colour may need more than one coat"],
            ["Feature wall", "Mask edges, prime and paint the accent colour", "Clean corners and ceiling lines matter most"],
            ["Full room", "Prepare and paint all walls", "The most even result across the room"],
            ["Patch repair", "Fill, sand, prime and blend the area", "Matching the sheen helps the repair disappear"],
          ],
        },
      },
      {
        title: "Interior Painting: How We Paint Walls and Ceilings",
        paragraphs: [
          "Interior painting follows a set order, top to bottom: ceilings first, then walls, then doors, frames and skirting, so drips never land on a finished surface.",
          "Before painting, we check each wall in raking light for cracks, dents and old patch repairs, fill and sand them, and seal the repairs and any bare plaster with primer, so the new paint dries to an even sheen. We cut in the edges by brush, then roll the walls.",
          "A repaint in a similar colour usually needs two coats; a big colour change, or a strong colour, can need a third. We leave each coat to dry for the time the paint maker sets before applying the next, which is why a good room repaint takes more than a few hours.",
          "For whole-property jobs, see [[apartment painting|/services/apartment-painting]] and [[villa painting|/services/villa-painting]]; for a finish with depth, see [[decorative and texture finishes|/services/painting/decorative-feature-walls]].",
        ],
      },
    ],
  },
  "apartment-painting": {
    quickAnswer:
      "Apartment painting in Dubai covers repainting a whole flat or single rooms, including walls, ceilings, doors, frames and skirting, with floors and furniture protected. Top Tier Technical Services arranges building access and permits where needed and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "What We Paint in an Apartment",
        paragraphs: [
          "A flat repaint covers more than the walls. This is what it usually includes.",
        ],
        points: [
          { title: "Walls and Ceilings", text: "All walls and ceilings repainted for an even, fresh finish.", icon: PaintRoller },
          { title: "Doors, Frames and Skirting", text: "Edges and trims repainted so they match the new walls.", icon: Hammer },
          { title: "Marks, Cracks and Dents", text: "Damage filled and sanded before any paint goes on.", icon: Search },
          { title: "One Room or the Whole Flat", text: "You can repaint only the rooms that need it.", icon: Home },
        ],
        images: [
          { src: workPhotos.wallPaleGreen, alt: "What We Paint in an Apartment" },
          { src: workPhotos.wallLightGreen, alt: "What We Paint in an Apartment" },
        ],
      },
      {
        title: "Apartment Repaint: Before, During and After",
        paragraphs: [
          "A little preparation makes the work quicker and easier on everyone.",
        ],
        table: {
          caption: "Apartment repaint checklist",
          headers: ["When", "What to do", "Why it helps"],
          rows: [
            ["Before", "Clear small items and take pictures off the walls", "We can start painting sooner"],
            ["Before", "Tell us about building rules and permits", "We arrange access in advance"],
            ["During", "Keep rooms we are painting clear of people and pets", "The finish dries clean"],
            ["After", "Walk through each room with us", "We fix anything missed before we leave"],
          ],
        },
      },
      {
        title: "Painting a Studio, 1BHK, 2BHK or 3BHK Apartment",
        paragraphs: [
          "The size of the flat sets the scope. These are the areas a full repaint normally includes, and the things that add time; the prices for each size are in the table on this page.",
        ],
        table: {
          caption: "What a full apartment repaint covers by size",
          headers: ["Apartment", "Usually included", "What can add time"],
          rows: [
            ["Studio", "Main room, kitchenette, bathroom and ceiling", "Built-in wardrobes and a kitchen to protect in one space"],
            ["1BHK", "Bedroom, living room, kitchen, bathroom and corridor", "Furniture moved and covered while you live there"],
            ["2BHK", "Two bedrooms, living and dining area, kitchen and bathrooms", "A maid's room, storage room or balcony walls"],
            ["3BHK and 4BHK", "All bedrooms, living areas, kitchen, bathrooms and corridors", "Higher ceilings, more bathrooms and more doors and frames"],
          ],
        },
      },
      {
        title: "Related Apartment Painting Pages",
        paragraphs: [
          "Most apartment jobs combine [[interior wall painting|/services/wall-painting]] with [[ceiling painting and touch-ups|/services/painting/ceiling-touch-up-painting]]. At the end of a tenancy, see [[move-out painting|/services/move-out-painting]].",
          "We also have local guides for apartment painting in [[Dubai Marina|/services/painting/dubai-marina]], with its tower rules, and in [[Motor City|/services/painting/motor-city]], for the Uptown apartments.",
        ],
      },
    ],
  },
  "villa-painting": {
    quickAnswer:
      "Villa painting in Dubai covers repainting the interior, exterior, double-height walls, staircases and boundary walls of a villa, planned room by room. Top Tier Technical Services protects floors and furniture, prepares every surface first and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "What a Villa Repaint Covers",
        paragraphs: [
          "A villa has more surfaces and more variety than a flat. This is how we split the work.",
        ],
        points: [
          { title: "Interior Rooms", text: "Bedrooms, living areas and corridors repainted room by room.", icon: Home },
          { title: "Double-Height Walls and Stairs", text: "High walls and staircases painted with the right access equipment.", icon: Ruler },
          { title: "Exterior Walls", text: "Weathered walls cleaned, repaired and repainted.", icon: Building2 },
          { title: "Boundary Walls and Gates", text: "Compound walls and gates painted to match the villa.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.villaScaffold, alt: "What a Villa Repaint Covers" },
          { src: workPhotos.villaFacade, alt: "What a Villa Repaint Covers" },
        ],
      },
      {
        title: "Villa Painting Areas at a Glance",
        paragraphs: [
          "Each area needs its own preparation. This table shows what each involves.",
        ],
        table: {
          caption: "Villa painting areas and what each involves",
          headers: ["Area", "What is involved", "Good to know"],
          rows: [
            ["Interior rooms", "Fill, sand, prime and paint walls and ceilings", "Planned room by room so you can keep using the villa"],
            ["Double-height walls", "Paint using scaffold or a lift", "Access equipment is planned in advance"],
            ["Staircases and landings", "Repair marks and repaint", "Handrails and edges are masked"],
            ["Exterior walls", "Wash, repair cracks, prime and paint", "Sun and sand wear paint faster outside"],
            ["Boundary walls", "Clean and repaint walls and gates", "Done alongside the exterior where possible"],
          ],
        },
      },
      {
        title: "Villa and Townhouse Painting, Inside and Out",
        paragraphs: [
          "We paint townhouses the same way as villas, with stairwells, double-height spaces and exterior walls, just on a smaller footprint. We plan a villa or townhouse repaint floor by floor, so the rooms you use most are finished first.",
          "Outside, see [[exterior painting|/services/exterior-painting]] for facades and [[boundary wall painting|/services/exterior-painting/boundary-wall-painting]]. Inside, [[door painting|/services/door-painting]] covers doors, frames and skirting, and [[furniture painting|/services/furniture-painting]] covers garden furniture and joinery.",
          "Local villa painting guides: [[Dubai Hills Estate|/services/painting/dubai-hills-estate]], [[Jumeirah|/services/painting/jumeirah]], [[Palm Jumeirah|/areas/painting-services-palm-jumeirah]], [[Al Barsha|/services/painting/al-barsha]] and the townhouses of [[Motor City|/services/painting/motor-city]].",
        ],
      },
    ],
  },
  "studio-painting": {
    quickAnswer:
      "Studio painting in Dubai covers repainting studio apartments and studio spaces, including walls, ceilings, doors and skirting, with furniture and floors protected. Top Tier Technical Services fills marks and dents first, offers neutral or colour-matched finishes and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Studios We Paint",
        paragraphs: [
          "Compact spaces show every mark, so preparation matters. These are the studios we repaint.",
        ],
        points: [
          { title: "Studio Apartments", text: "One-room homes repainted between tenants or to refresh the space.", icon: Home },
          { title: "Art and Photo Studios", text: "Clean, neutral walls that work as a backdrop.", icon: Sparkles },
          { title: "Yoga and Dance Studios", text: "Fresh, even walls and ceilings for open practice spaces.", icon: Users },
          { title: "Small Rental Units", text: "A fast repaint so a unit can be let again.", icon: FileText },
        ],
        images: [
          { src: workPhotos.wallPanels, alt: "Studios We Paint" },
          { src: workPhotos.wallGreyPendant, alt: "Studios We Paint" },
        ],
      },
      {
        title: "Choosing a Colour Plan for a Studio",
        paragraphs: [
          "A small space gives you few choices to hide behind, so a simple plan works best.",
        ],
        table: {
          caption: "Colour plans for a studio",
          headers: ["Option", "Best for", "Good to know"],
          rows: [
            ["Neutral white or light colour", "Making a small space feel open", "Easy to touch up later"],
            ["One accent wall", "Adding character without a heavy look", "Neat edges and corners matter"],
            ["Colour matched to the existing paint", "Rentals and handovers", "Keeps the finish consistent"],
            ["Full colour change", "A new style for the space", "Needs good preparation and coverage"],
          ],
        },
      },
    ],
  },
  "move-out-painting": {
    quickAnswer:
      "Move-out painting in Dubai repaints and repairs walls so a rented property is ready for handover. Top Tier Technical Services repairs marks, cracks and dents, matches the landlord's original colour where possible and schedules the work to your handover date, with a clear quotation first.",
    extraSections: [
      {
        title: "Handover Painting: What Usually Needs Doing",
        paragraphs: [
          "The contract decides what you are responsible for. These are the jobs we most often do before a handover.",
        ],
        points: [
          { title: "Repair Marks and Scuffs", text: "We repair and paint over marks left by furniture, pictures and daily use.", icon: PaintRoller },
          { title: "Fill Holes, Cracks and Dents", text: "We fill and sand the damage so the wall looks clean.", icon: Hammer },
          { title: "Touch Up Doors and Skirting", text: "Frames and skirting that show wear are refreshed to match.", icon: Home },
          { title: "Match the Original Colour", text: "We match the landlord's original paint where possible.", icon: Search },
        ],
        images: [
          { src: workPhotos.doorWhitePanel, alt: "Handover Painting: What Usually Needs Doing" },
          { src: workPhotos.doorWhiteFlush, alt: "Handover Painting: What Usually Needs Doing" },
        ],
      },
      {
        title: "Wear or Damage? What You May Need to Fix",
        paragraphs: [
          "What counts as fair wear depends on your tenancy contract, so check it first. This table is a general guide.",
        ],
        table: {
          caption: "Wear compared with damage in a rented property",
          headers: ["Condition", "Usual approach", "Good to know"],
          rows: [
            ["Light scuffs and marks", "Touch up or repaint the wall", "Often the cheapest fix"],
            ["Nail and picture holes", "Fill, sand and paint", "Blend the patch into the wall"],
            ["Dents, cracks and gouges", "Repair, prime and repaint", "Repairs show if not primed"],
            ["Walls painted a new colour", "Repaint to the original colour", "Contracts often require this"],
          ],
        },
      },
      {
        title: "End-of-Tenancy and Handover Painting",
        paragraphs: [
          "Move-out painting, end-of-tenancy painting and handover painting are the same job: walls returned to the condition the tenancy contract asks for, usually the original colour, before the keys go back.",
          "Tenants book it before leaving, and landlords and property managers book it between tenants so the next move-in inspection goes smoothly. Your contract and the check-in report decide what you must repaint, so send us both with photos of the walls and we quote only what you need.",
          "If the flat also needs repairs before handover, our [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]] covers them in the same visit. For a full repaint, see [[apartment painting|/services/apartment-painting]].",
        ],
      },
    ],
  },
  "office-painting": {
    quickAnswer:
      "Office painting in Dubai covers repainting walls, ceilings, doors and trims in offices and reception areas around your working hours. As an office painting company, Top Tier Technical Services protects desks, equipment and flooring, can work out of hours or in phases and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Office Areas We Repaint",
        paragraphs: [
          "Every part of an office wears differently. These are the areas we repaint most often.",
        ],
        points: [
          { title: "Reception and Meeting Rooms", text: "The first areas clients see, repainted for a clean, professional look.", icon: Briefcase },
          { title: "Open-Plan Floors", text: "Large walls and ceilings repainted in phases around your team.", icon: Building2 },
          { title: "Corridors and Shared Areas", text: "High-traffic areas that show heavy wear.", icon: Users },
          { title: "Doors, Frames and Trims", text: "Edges and fittings refreshed to match the new walls.", icon: Hammer },
        ],
        images: [
          { src: workPhotos.trackLights, alt: "Office Areas We Repaint" },
          { src: workPhotos.wallGreyPendant, alt: "Office Areas We Repaint" },
        ],
      },
      {
        title: "Scheduling an Office Repaint",
        paragraphs: [
          "The right schedule keeps your team working. These are the options we use.",
        ],
        table: {
          caption: "Scheduling options for an office repaint",
          headers: ["Option", "Best for", "Good to know"],
          rows: [
            ["Out of hours", "Offices that cannot be disturbed in the day", "Evening or weekend work"],
            ["Phased by section", "Teams that can move between areas", "We finish one area before starting the next"],
            ["Before a lease handover", "Offices being returned", "Walls repaired and repainted to the lease terms"],
            ["During a quiet period", "Seasonal or part-time offices", "Fewer people to work around"],
          ],
        },
      },
    ],
  },
  "commercial-painting": {
    quickAnswer:
      "Commercial wall painting in Dubai covers repainting the walls and ceilings of shops, showrooms, restaurants and other business premises, planned around trading hours. Top Tier Technical Services protects stock, fittings and flooring, prepares surfaces first and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Premises We Paint",
        paragraphs: [
          "Each type of business has different hours and finishes. We plan the job around yours.",
          "Each has its own page: [[retail shop painting services|/services/commercial-painting/shop-showroom-painting]] for shops, showrooms and mall units, [[commercial exterior painting|/services/commercial-painting/frontage-exterior-walls-painting]] for shopfronts and outside walls, and [[warehouse painting|/services/industrial-painting/warehouse-wall-ceiling-painting]] for warehouses and storage units.",
        ],
        points: [
          { title: "Shops and Showrooms", text: "Walls and ceilings repainted without leaving the space looking worn.", icon: Building },
          { title: "Restaurants and Cafés", text: "Dining rooms and back-of-house areas repainted outside service hours.", icon: Briefcase },
          { title: "Offices", text: "Reception, meeting rooms and floors repainted in phases.", icon: Building2 },
          { title: "Frontage and Exterior", text: "Exterior walls and shutters refreshed.", icon: Home },
        ],
        images: [
          { src: workPhotos.painterUniform, alt: "Top Tier painter in uniform rolling paint onto a wall in Dubai" },
          { src: workPhotos.epoxyLed, alt: "White epoxy floor with LED strip lighting in a Dubai studio" },
        ],
      },
      {
        title: "Planning a Commercial Paint Job",
        paragraphs: [
          "Premises that trade cannot close for long, so the plan matters. This table shows what we agree with you first.",
        ],
        table: {
          caption: "What we agree before a commercial paint job",
          headers: ["Question", "Why it matters", "How we handle it"],
          rows: [
            ["When can we work?", "Trading hours affect the schedule", "Phased or out-of-hours work"],
            ["How big and how high?", "Large walls need access equipment", "We survey and plan the access"],
            ["Do we need permission?", "Buildings may need approval", "We arrange it with building management"],
            ["What must stay protected?", "Stock and fittings are costly to replace", "Everything is covered or moved"],
          ],
        },
      },
    ],
  },
  "spray-painting": {
    quickAnswer:
      "Spray painting in Dubai gives a smooth, even coat on large flat walls and on detailed surfaces such as doors, cabinets, railings and metalwork. Top Tier Technical Services masks and prepares carefully, recommends spraying only where it suits the job and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "What Can Be Spray Painted",
        paragraphs: [
          "Spraying suits some surfaces very well. These are the ones we spray most often.",
        ],
        points: [
          { title: "Doors and Cabinets", text: "A smooth finish with no brush marks on flat panels and mouldings.", icon: Hammer },
          { title: "Walls and Ceilings", text: "Large flat areas coated evenly, with careful masking.", icon: PaintRoller },
          { title: "Railings and Metalwork", text: "Bars, gates and frames coated in places a brush cannot reach easily.", icon: ShieldAlert },
          { title: "Furniture and Joinery", text: "Chairs, shelving and built-in pieces refreshed with a spray finish.", icon: Armchair },
        ],
        images: [
          { src: workPhotos.doorBlackHardwood, alt: "What Can Be Spray Painted" },
          { src: workPhotos.chairBlack, alt: "What Can Be Spray Painted" },
        ],
      },
      {
        title: "Stages of a Spray Painting Job",
        paragraphs: [
          "Spraying is quick, but the preparation is what makes it work.",
        ],
        table: {
          caption: "Stages of a spray painting job",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Assess", "Check the surface and its surroundings", "Confirms spraying is the right method"],
            ["Prepare", "Sand, fill and prime", "Helps the coat bond well"],
            ["Mask", "Cover everything that should stay clean", "Overspray travels, so masking is essential"],
            ["Spray", "Apply even coats", "Gives a smooth finish"],
            ["Inspect", "Check the finish in good light", "We put spots and runs right"],
          ],
        },
      },
    ],
  },
  "industrial-painting": {
    quickAnswer:
      "Industrial painting services in Dubai cover repainting warehouses, workshops and factory units, including walls, ceilings, doors, steel frames and railings. Top Tier Technical Services surveys the site, plans access for height, treats rust before painting and agrees a schedule around your operations, with a clear quotation first.",
    extraSections: [
      {
        title: "Industrial Spaces We Paint",
        paragraphs: [
          "Large units need planning more than anything. These are the spaces and surfaces we cover.",
        ],
        points: [
          { title: "Warehouses and Storage Units", text: "Large walls and high ceilings repainted with the right access equipment.", icon: Building },
          { title: "Workshops", text: "Walls, doors and steelwork repainted around working areas.", icon: Wrench },
          { title: "Steel Frames and Railings", text: "Rust treated before painting so the coat lasts.", icon: ShieldAlert },
          { title: "Handover Repaints", text: "We repaint units before a lease ends.", icon: FileText },
        ],
      },
      {
        title: "Planning an Industrial Paint Job",
        paragraphs: [
          "These are the points we settle during the survey.",
        ],
        table: {
          caption: "Planning points for an industrial paint job",
          headers: ["Point", "Why it matters", "How we handle it"],
          rows: [
            ["Surface condition", "Rust and peeling paint need treatment first", "Prepare before painting"],
            ["Height and access", "Nobody can paint high walls safely from the floor", "Plan access equipment in advance"],
            ["Operations", "The unit may need to keep working", "Phase the work around operations"],
            ["Site rules", "Industrial areas and free zones have entry rules", "We arrange the access needed"],
            ["Markings", "Floors and areas may need marking", "Line and area marking on request"],
          ],
        },
      },
    ],
  },
  "exterior-painting": {
    quickAnswer:
      "Exterior painting in Dubai covers repainting villas, low-rise buildings, boundary walls, gates and balconies, with cleaning, crack repair and priming first. Top Tier Technical Services prepares the surface so the paint lasts in Dubai's sun and sand, and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Preparing a Villa Exterior",
        paragraphs: [
          "Exterior paint fails first where someone skipped the preparation. This is how we prepare.",
        ],
        points: [
          { title: "Wash the Surface", text: "We wash off dust, sand and algae so the paint can bond.", icon: Droplets },
          { title: "Repair Cracks and Plaster", text: "We fill and repair cracks and damaged render.", icon: Hammer },
          { title: "Prime and Seal", text: "We prime and seal bare patches and repairs where needed.", icon: ShieldAlert },
          { title: "Paint the Walls", text: "We apply the coats evenly, including on balconies and parapets.", icon: PaintRoller },
        ],
        images: [
          { src: workPhotos.villaFacade, alt: "Preparing a Villa Exterior" },
          { src: workPhotos.villaScaffold, alt: "Preparing a Villa Exterior" },
        ],
      },
      {
        title: "Exterior Surfaces We Paint",
        paragraphs: [
          "Each surface weathers differently. This table shows what each involves.",
        ],
        table: {
          caption: "Exterior surfaces and what each involves",
          headers: ["Surface", "What is involved", "Good to know"],
          rows: [
            ["Rendered walls", "Wash, repair, prime and paint", "Cracks are repaired first"],
            ["Boundary walls", "Clean and repaint", "Often painted together with the villa"],
            ["Gates", "Clean, prepare and paint", "Metal gates may need rust treatment"],
            ["Balconies and parapets", "Prepare and paint edges and tops", "Damp edges are checked first"],
          ],
        },
      },
    ],
  },
  "door-painting": {
    quickAnswer:
      "Door painting in Dubai covers repainting interior and entrance doors, frames, skirting and cabinet fronts, with sanding, filling and priming for a lasting finish. Top Tier Technical Services removes or masks hardware, checks each door for drips and missed edges and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Doors and Trims We Paint",
        paragraphs: [
          "Each type of door has its own wear pattern. These are the ones we repaint most.",
        ],
        points: [
          { title: "Interior Doors", text: "Bedroom, bathroom and room doors repainted for a smooth, even finish.", icon: Home },
          { title: "Entrance Doors", text: "Front doors repainted, with care taken around weather exposure.", icon: ShieldAlert },
          { title: "Frames and Skirting", text: "Frames and skirting repainted to match fresh walls.", icon: Hammer },
          { title: "Cabinet Fronts", text: "Kitchen and wardrobe fronts repainted for a new look.", icon: Sparkles },
        ],
        images: [
          { src: workPhotos.doorTeal, alt: "Doors and Trims We Paint" },
          { src: workPhotos.doorNavy, alt: "Doors and Trims We Paint" },
        ],
      },
      {
        title: "Door Painting Jobs Compared",
        paragraphs: [
          "The surface and position decide how we prepare. This table shows the differences.",
        ],
        table: {
          caption: "Door painting jobs compared",
          headers: ["Job", "What to expect", "Good to know"],
          rows: [
            ["Interior doors", "Sand, fill, prime and paint both sides", "Handles are removed or masked"],
            ["Entrance door", "Prepare and paint with a durable finish", "Sun and weather wear it faster"],
            ["Frames and skirting", "Mask edges and paint", "Clean lines against walls matter most"],
            ["Cabinet fronts", "Remove hardware, sand and paint", "Let the paint dry fully before closing the doors"],
          ],
        },
      },
      {
        title: "How We Prepare Each Type of Door",
        paragraphs: [
          "The material decides the preparation, and the preparation decides how long the paint lasts. Send a photo and we tell you what your door needs.",
        ],
        table: {
          caption: "Door painting preparation by door type",
          headers: ["Door type", "Preparation", "Good to know"],
          rows: [
            ["Wooden door", "Sand, fill dents and prime", "Paint all faces and the edges for an even finish"],
            ["Veneer or laminate door", "Light sanding and a bonding primer", "Smooth, glossy surfaces need a primer made to grip them"],
            ["Metal entrance door", "Remove rust and use a metal primer", "Sun exposure means a durable finish matters"],
            ["Previously painted door", "Clean, sand glossy areas and spot-prime", "New coats over sound old paint look best"],
          ],
        },
      },
    ],
  },
  "furniture-painting": {
    quickAnswer:
      "Furniture painting in Dubai repaints and refinishes outdoor sets, metal and wooden chairs, tables, dressers and shelving, with rust treated, surfaces sanded and primed. Top Tier Technical Services tells you which pieces are worth repainting and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Pieces We Repaint",
        paragraphs: [
          "If the frame is sound, we can usually renew the finish. These are the pieces we repaint most often.",
        ],
        points: [
          { title: "Garden and Balcony Furniture", text: "Outdoor sets repainted for sun and weather.", icon: Home },
          { title: "Metal Chairs and Tables", text: "Rust treated and metal frames repainted.", icon: Wrench },
          { title: "Wooden Tables and Chairs", text: "Marked or worn wood sanded and refinished.", icon: Hammer },
          { title: "Dressers and Shelving", text: "Indoor storage furniture given an even new finish.", icon: Armchair },
        ],
        images: [
          { src: workPhotos.chairSeat, alt: "Pieces We Repaint" },
          { src: workPhotos.diningTable, alt: "Pieces We Repaint" },
        ],
      },
      {
        title: "Stages of Repainting Furniture",
        paragraphs: [
          "Good furniture painting is mostly preparation. This is the sequence we follow.",
        ],
        table: {
          caption: "Stages of repainting a piece of furniture",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Check", "Look at the material and damage", "Decides whether it is worth repainting"],
            ["Strip and treat", "Remove loose paint and treat rust", "Gives the new coat a sound base"],
            ["Sand and fill", "Smooth the surface and fill dents", "The finish shows any flaws"],
            ["Prime", "Seal the surface", "Helps the colour cover evenly"],
            ["Paint and dry", "Apply coats with drying time between", "Gives a lasting finish"],
          ],
        },
      },
    ],
  },
  "epoxy-flooring": {
    quickAnswer:
      "Epoxy flooring in Dubai is a resin coating applied over a concrete or screeded floor that sets into a hard, seamless, easy-to-clean surface. Top Tier Technical Services checks the floor, prepares and repairs it, applies the coating in stages and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Where Epoxy Floors Work Best",
        paragraphs: [
          "Epoxy suits floors that need to stay clean and stand up to use. These are the places we coat most often.",
        ],
        points: [
          { title: "Studios and Showrooms", text: "A smooth, glossy floor that looks clean and wipes easily.", icon: Sparkles },
          { title: "Offices and Retail Units", text: "A seamless finish for reception areas, shops and corridors.", icon: Briefcase },
          { title: "Workshops and Stores", text: "A tougher coating for equipment and frequent cleaning.", icon: Wrench },
          { title: "Garages", text: "A coating made for vehicles, applied to a sound, dry floor.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.epoxyRoller, alt: "Where Epoxy Floors Work Best" },
          { src: workPhotos.epoxyDoorway, alt: "Where Epoxy Floors Work Best" },
        ],
      },
      {
        title: "Stages of an Epoxy Floor Job",
        paragraphs: [
          "The coating is applied in layers, and each layer needs the right curing time before the next.",
        ],
        table: {
          caption: "Stages of an epoxy floor job",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Check the floor", "Look at the condition, cracks and damp", "Decides the system and the price"],
            ["Prepare", "Clean, grind and repair the surface", "The coating can only bond as well as the base"],
            ["Prime", "Apply the primer coat", "Helps the next coats grip"],
            ["Base and top coats", "Apply the coats in stages", "Builds a hard, seamless surface"],
            ["Cure and inspect", "Allow curing time, then check the finish", "The floor is ready for use when it has cured"],
          ],
        },
      },
    ],
  },
  "thermostat-installation": {
    quickAnswer:
      "Thermostat installation in Dubai covers fitting and replacing digital wall thermostats for AC systems, checking the wiring, and setting the temperature, mode and schedule. Top Tier Technical Services tests whether the thermostat or the AC unit is at fault first, then tests that the AC responds after fitting.",
    extraSections: [
      {
        title: "Send Us the Right Details",
        paragraphs: [
          "A thermostat has to match the AC system, so a few details help us bring the right one.",
        ],
        points: [
          { title: "A Photo of the Thermostat", text: "Show us the front of the thermostat and what the display shows.", icon: Thermometer },
          { title: "The AC Unit Label", text: "The label shows the system type so we can match the replacement.", icon: FileText },
          { title: "The Symptom", text: "Tell us what happens: blank display, wrong temperature or unresponsive buttons.", icon: AlertTriangle },
          { title: "Your Area and Property", text: "Tell us where the property is and whether it is a villa, apartment or office.", icon: Home },
        ],
        images: [
          { src: workPhotos.thermostat20, alt: "Send Us the Right Details" },
          { src: workPhotos.thermostatBoxed, alt: "Send Us the Right Details" },
        ],
      },
      {
        title: "What We Set Up After Fitting",
        paragraphs: [
          "A new thermostat only helps if someone sets it up properly. This is what we configure.",
        ],
        table: {
          caption: "Settings configured after fitting a thermostat",
          headers: ["Setting", "What we do", "Why it helps"],
          rows: [
            ["Mode", "Set cool, heat or fan to suit your system", "The AC responds correctly"],
            ["Temperature", "Set the target and any limits", "Stops the unit over-cooling"],
            ["Fan", "Set the fan speed", "Balances comfort and noise"],
            ["Schedule", "Set a weekly schedule where supported", "Cools the room only when needed"],
          ],
        },
      },
    ],
  },
  "move-in-move-out-maintenance": {
    quickAnswer:
      "Move-in and move-out maintenance in Dubai gets a property ready to hand over or move into: wall repairs and painting, AC servicing, plumbing and electrical checks, and fixes to doors and fittings. Top Tier Technical Services works to your handover date, sends photo updates to owners and landlords, and quotes before work starts.",
    extraSections: [
      {
        title: "A Handover Plan for Tenants and Landlords",
        paragraphs: [
          "Handover goes smoothly when the jobs are done in a sensible order. This is how we usually plan it.",
        ],
        points: [
          { title: "Inspect First", text: "We check walls, fittings, AC, plumbing and electrics and list what needs doing.", icon: Search },
          { title: "Repair and Repaint", text: "We repair and paint over marks, holes and scuffs.", icon: PaintRoller },
          { title: "Service the Systems", text: "We check and put right the AC, plumbing and electrics before the keys change hands.", icon: Wrench },
          { title: "Send Photo Updates", text: "Owners and landlords get photos, so they can approve work without visiting.", icon: FileText },
        ],
        images: [
          { src: workPhotos.wallPanels, alt: "A Handover Plan for Tenants and Landlords" },
          { src: workPhotos.doorWhiteFlush, alt: "A Handover Plan for Tenants and Landlords" },
        ],
      },
      {
        title: "Move-Out Checklist: What to Check Before Handover",
        paragraphs: [
          "Go through this list before the inspection. Your tenancy contract decides what you are responsible for, so read it first.",
        ],
        table: {
          caption: "Checklist for a move-out handover",
          headers: ["Area", "What to check", "Usual fix"],
          rows: [
            ["Walls", "Marks, nail holes and scuffs", "Fill, sand and repaint"],
            ["Doors and fittings", "Loose handles, hinges and locks", "Repair or replace"],
            ["AC units", "Filters, cooling and drain leaks", "Service and clean"],
            ["Bathrooms and kitchen", "Taps, drains and sealant", "Plumbing fixes and silicone touch-ups"],
            ["Electrics", "Sockets, switches and lights", "Repair or replace"],
          ],
        },
      },
    ],
  },
  "holiday-home-maintenance": {
    quickAnswer:
      "Holiday home maintenance in Dubai keeps a short-term rental guest-ready, with AC servicing between seasons, plumbing and water heater checks, electrical checks and repairs between bookings. Top Tier Technical Services sends photo updates to owners abroad and coordinates with property managers and building management, with a clear quotation first.",
    extraSections: [
      {
        title: "Keeping a Holiday Home Guest-Ready",
        paragraphs: [
          "A holiday home has little downtime and no one on site. These are the jobs that keep complaints away.",
        ],
        points: [
          { title: "AC Between Seasons", text: "We service and clean the units so guests arrive to cool rooms.", icon: Thermometer },
          { title: "Hot Water and Leak Checks", text: "We check water heaters, taps and pipes, because empty units can develop faults that nobody notices.", icon: Droplets },
          { title: "Quick Repairs Between Bookings", text: "We do small electrical, fitting and paint fixes during turnarounds.", icon: Clock3 },
          { title: "Photo Updates for Owners", text: "Owners abroad see what we found and fixed.", icon: Globe },
        ],
      },
      {
        title: "Holiday Home Maintenance Routine",
        paragraphs: [
          "This is a typical routine. Adjust it to how often guests book the unit and how long it sits empty.",
        ],
        table: {
          caption: "Typical holiday home maintenance routine",
          headers: ["Check", "Typical frequency", "What it prevents"],
          rows: [
            ["AC servicing and cleaning", "Between seasons", "Weak cooling and guest complaints"],
            ["Water heater check", "Once a year", "No hot water on arrival"],
            ["Plumbing and leak check", "Twice a year, and after long vacancies", "Hidden leaks in an empty unit"],
            ["Electrical check", "Once a year", "Faults found by guests"],
            ["Walk-through inspection", "Between bookings", "Wear and damage spotted early"],
          ],
        },
      },
    ],
  },
  "emergency-maintenance": {
    quickAnswer:
      "Emergency maintenance in Dubai covers urgent problems such as burst pipes, major leaks, electrical faults, AC failures, leaking water heaters and overflowing drains. Top Tier Technical Services takes call-outs by phone or WhatsApp, gives properties on a maintenance contract priority, and is open from 8:00 AM to 8:00 PM, seven days a week.",
    extraSections: [
      {
        title: "What to Do While You Wait for a Technician",
        paragraphs: [
          "A few quick steps keep a problem from getting worse. If you smell burning, see sparks or find water near electrics, keep away and call us straight away.",
        ],
        points: [
          { title: "Water Leak: Shut the Valve", text: "Close the nearest isolation valve, or the main valve, to stop the flow.", icon: Droplets },
          { title: "Electrical Fault: Switch Off", text: "Switch off the affected circuit at the board if it is safe, and do not keep resetting a tripping breaker.", icon: Zap },
          { title: "Water Heater: Isolate It", text: "Turn the heater off at its isolator and close its isolation valve if it is leaking.", icon: AlertTriangle },
          { title: "Send Us a Photo", text: "A photo on WhatsApp helps us arrive with the right parts.", icon: PhoneCall },
        ],
        images: [
          { src: workPhotos.heaterAccess, alt: "What to Do While You Wait for a Technician" },
          { src: workPhotos.dbBreakers, alt: "What to Do While You Wait for a Technician" },
        ],
      },
      {
        title: "Which Problems Are Emergencies?",
        paragraphs: [
          "Some problems can wait for a normal visit and some cannot. This table is a guide, and if in doubt, call us.",
        ],
        table: {
          caption: "Emergency and non-emergency maintenance problems",
          headers: ["Problem", "Treat as", "Why"],
          rows: [
            ["Burst pipe or major leak", "Emergency", "Water damages floors and the unit below"],
            ["Electrical fault or burning smell", "Emergency", "A safety risk"],
            ["No cooling in summer heat", "Urgent", "A health and comfort risk"],
            ["Leaking or failed water heater", "Urgent", "Leaks and no hot water"],
            ["A dripping tap or loose handle", "Normal visit", "Can be grouped with other jobs"],
          ],
        },
      },
    ],
  },
  "deep-cleaning": {
    quickAnswer:
      "Deep cleaning in Dubai is a thorough, top-to-bottom clean of kitchens, bathrooms, floors, doors, windows and every room in a villa, apartment or office. Top Tier Technical Services also cleans after renovation or painting and for move-in and move-out, and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "What a Deep Clean Covers",
        paragraphs: [
          "A deep clean goes beyond the weekly tidy. These are the areas it covers.",
        ],
        points: [
          { title: "Kitchens", text: "Cabinets, appliances and surfaces cleaned, with built-up grease removed.", icon: Sparkles },
          { title: "Bathrooms", text: "Tiles, fittings and limescale cleaned.", icon: Droplets },
          { title: "Floors, Doors and Skirting", text: "Floors, skirting boards and doors cleaned throughout.", icon: Home },
          { title: "Windows and Balconies", text: "Windows, frames and balcony areas cleaned.", icon: Building2 },
        ],
      },
      {
        title: "When to Book a Deep Clean",
        paragraphs: [
          "Some moments call for a deep clean more than others. This table shows the common ones.",
        ],
        table: {
          caption: "Common reasons to book a deep clean",
          headers: ["Situation", "Why a deep clean helps", "Related service"],
          rows: [
            ["Moving in or out", "Starts or ends a tenancy with a clean property", "Move-in and move-out cleaning"],
            ["After renovation or painting", "Removes dust and mess left by the work", "Post-renovation cleaning"],
            ["A seasonal reset", "Resets a villa or apartment", "Full deep clean"],
            ["An office or shop", "A thorough clean of a working space", "Commercial deep clean"],
          ],
        },
      },
    ],
  },
  "sofa-carpet-cleaning": {
    quickAnswer:
      "Sofa and carpet cleaning in Dubai removes dirt, stains, dust and odours from sofas, carpets, rugs and mattresses in homes and offices. Top Tier Technical Services treats stains and odours, cleans curtains where suitable and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Soft Furnishings We Clean",
        paragraphs: [
          "Different fabrics need different cleaning. This is what we clean most often.",
        ],
        points: [
          { title: "Sofas and Upholstery", text: "Fabric sofas and chairs cleaned to lift dirt and odours.", icon: Armchair },
          { title: "Carpets and Rugs", text: "Sand and dust worked into fibres washed out.", icon: Wind },
          { title: "Mattresses", text: "Mattresses refreshed and cleaned.", icon: Home },
          { title: "Curtains Where Suitable", text: "Curtains cleaned where the fabric allows.", icon: Sparkles },
        ],
      },
      {
        title: "How Often Should You Clean Soft Furnishings?",
        paragraphs: [
          "How often depends on use, pets and children. This is a typical guide.",
        ],
        table: {
          caption: "Typical cleaning frequency for soft furnishings",
          headers: ["Item", "Typical frequency", "Good to know"],
          rows: [
            ["Sofas", "Once or twice a year", "More often with children or pets"],
            ["Carpets and rugs", "Once or twice a year", "Sand and dust build up quickly in Dubai"],
            ["Mattresses", "Once or twice a year", "Refreshing them helps keep them clean"],
            ["Before a move or handover", "Once", "Leaves the property in good condition"],
          ],
        },
      },
    ],
  },
  "locksmith": {
    quickAnswer:
      "Locksmith services in Dubai cover repairing, adjusting and replacing door locks, fitting new locks, handles and latches, and changing locks after moving in. Top Tier Technical Services checks whether the lock or the door is the problem first, and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Lock Problems and What They Mean",
        paragraphs: [
          "A lock that does not work is not always the lock's fault. These are the usual causes.",
        ],
        points: [
          { title: "A Lock That Sticks", text: "Dirt or wear in the lock, or a misaligned door, can make it stiff.", icon: AlertTriangle },
          { title: "A Door That Won't Latch", text: "Often the door or frame has shifted, not the lock.", icon: Search },
          { title: "A Loose or Broken Handle", text: "We replace or refit handles and latches.", icon: Wrench },
          { title: "Keys Lost or New Home", text: "We change the locks so old keys no longer work.", icon: ShieldAlert },
        ],
        images: [
          { src: workPhotos.lockCylinder, alt: "Lock Problems and What They Mean" },
          { src: workPhotos.lockCylinderOut, alt: "Lock Problems and What They Mean" },
        ],
      },
      {
        title: "Repair, Replace or Change the Lock?",
        paragraphs: [
          "The right fix depends on what is wrong. We check first and tell you honestly.",
        ],
        table: {
          caption: "Repair, replace or change a lock",
          headers: ["Situation", "Usual fix", "Why"],
          rows: [
            ["A lock that is stiff but works", "Repair or adjust", "The lock is still sound"],
            ["A lock that is worn or broken", "Replace", "Repair will not last"],
            ["Moving into a new home", "Change the locks", "You control who has keys"],
            ["A door that will not latch", "Align the door", "The fault is in the door or frame"],
          ],
        },
      },
      {
        title: "Common Door Lock Types and Their Usual Problems",
        paragraphs: [
          "Knowing what you have helps us quote faster. Send a photo of the lock and the edge of the door on WhatsApp and we will identify it.",
        ],
        table: {
          caption: "Common door lock types and their usual problems",
          headers: ["Lock type", "Where you find it", "Usual problem and fix"],
          rows: [
            ["Mortise lock", "Set into the edge of the door, with a handle and a key cylinder", "A worn latch or loose handle: adjust or replace the lock body"],
            ["Key cylinder", "The part your key goes into", "A stiff or worn key action: clean it or replace the cylinder"],
            ["Deadbolt", "A separate bolt above the handle", "A bolt that does not line up with the strike plate: align the door or the plate"],
            ["Cupboard or gate lock", "Cupboards, gates and garden doors", "Rust, wear or misalignment: repair or replace"],
          ],
        },
      },
    ],
  },
  "appliance-repair": {
    quickAnswer:
      "Appliance repair in Dubai covers diagnosing and repairing washing machines, dishwashers, fridges, freezers, ovens and cookers, and replacing worn parts. Top Tier Technical Services tells you honestly whether repair or replacement makes sense and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Appliances We Repair",
        paragraphs: [
          "Most appliance faults have a few common causes. These are the appliances we repair most often.",
        ],
        points: [
          { title: "Washing Machines", text: "We diagnose and repair machines that will not drain, spin or empty.", icon: Wrench },
          { title: "Dishwashers", text: "Standing water and poor cleaning are traced to the cause.", icon: Droplets },
          { title: "Fridges and Freezers", text: "We check and repair units that are not cooling.", icon: Thermometer },
          { title: "Ovens and Cookers", text: "We test the elements and controls and replace them where needed.", icon: Zap },
        ],
      },
      {
        title: "Repair or Replace an Appliance?",
        paragraphs: [
          "Repair is not always the better value. This table is a guide, and we give our advice after inspecting.",
        ],
        table: {
          caption: "Repair or replace guide for home appliances",
          headers: ["Situation", "Usually better", "Why"],
          rows: [
            ["A single worn part", "Repair", "The rest of the appliance is sound"],
            ["Repeated faults on an old appliance", "Replace", "Repair costs keep returning"],
            ["A major part failing", "Compare the cost", "The repair may cost close to a new one"],
            ["A newer appliance with a fault", "Repair", "It is usually worth fixing"],
          ],
        },
      },
    ],
  },
  "cctv-installation": {
    quickAnswer:
      "CCTV installation in Dubai covers fitting cameras and recorders, neat cabling and power connection, camera positioning for entrances and key areas, and setting up recording and viewing. Top Tier Technical Services installs for homes, shops and offices, repairs faulty systems and gives a clear quotation before work starts.",
    extraSections: [
      {
        title: "Where to Put Your Cameras",
        paragraphs: [
          "A camera only helps if it covers the right place. These are the areas we usually cover.",
        ],
        points: [
          { title: "Entrances", text: "Front doors and gates, so you see who comes and goes.", icon: ShieldAlert },
          { title: "Garages and Driveways", text: "Vehicles and the approach to the property.", icon: Home },
          { title: "Shop Floors and Counters", text: "Key areas of a shop or office.", icon: Briefcase },
          { title: "Blind Spots", text: "Corners and side access that are easy to miss.", icon: Search },
        ],
      },
      {
        title: "CCTV Installation Stages",
        paragraphs: [
          "A good system depends on planning and testing as much as on the cameras.",
        ],
        table: {
          caption: "Stages of a CCTV installation",
          headers: ["Stage", "What we do", "Why it matters"],
          rows: [
            ["Plan coverage", "Decide where cameras should go", "Covers entrances and key areas"],
            ["Run cabling", "Fit neat cabling and power connections", "Avoids messy, exposed cables"],
            ["Mount cameras", "Fit and aim the cameras", "Gives a clear view"],
            ["Set up recording", "Configure the recorder and viewing", "You can review footage"],
            ["Test", "Check each camera and the recording", "Confirms everything works"],
          ],
        },
      },
    ],
  },
  "ceiling-access-panels": {
    quickAnswer:
      "Ceiling access panel installation in Dubai means cutting a neat opening in a gypsum, plasterboard or plaster ceiling, framing it and fitting a panel that closes flush, so a water heater, pipes or AC unit above can be reached without breaking the ceiling again. Top Tier Technical Services fills, sands and paints the edges to match. Send a photo on WhatsApp for a quote.",
    extraSections: [
      {
        title: "How We Fit a Ceiling Access Panel",
        paragraphs: [
          "A tidy access panel is mostly preparation: knowing what is above, cutting cleanly and framing the opening so the panel sits flat. This is how the job goes.",
        ],
        points: [
          { title: "Check Above the Ceiling", text: "We find out what is above, so the opening clears pipes, wiring and lights.", icon: Search },
          { title: "Cut a Clean Opening", text: "We protect the room, then cut the opening to the size the equipment needs.", icon: Hammer },
          { title: "Frame and Fit the Panel", text: "The opening is framed so the panel is supported and closes flush with the ceiling.", icon: Wrench },
          { title: "Fill, Sand and Paint", text: "We finish the edges and paint the ceiling so the panel blends in.", icon: PaintRoller },
        ],
        images: [
          { src: workPhotos.capLadderCut, alt: "How We Fit a Ceiling Access Panel" },
          { src: workPhotos.capFramedFit, alt: "How We Fit a Ceiling Access Panel" },
        ],
      },
      {
        title: "Access Panels for Bathroom Water Heaters",
        paragraphs: [
          "In many Dubai apartments the water heater sits above the bathroom ceiling, with the pipework and valves beside it. A properly sized bathroom ceiling access panel lets a technician reach those connections, and bring a new heater through the opening if the old one has to be replaced. See our [[water heater service|/services/water-heater]] for repairs and replacements.",
        ],
        images: [
          { src: workPhotos.capWaterHeater, alt: "Access Panels for Bathroom Water Heaters" },
          { src: workPhotos.capBesideHeater, alt: "Access Panels for Bathroom Water Heaters" },
        ],
        table: {
          caption: "What a ceiling access panel gives you access to",
          headers: ["Equipment above the ceiling", "What the panel is for", "Usual location"],
          rows: [
            ["Water heater", "Repairs, valve checks and replacement", "Bathroom ceiling"],
            ["Isolation valve or pipe joint", "Shutting off water and fixing leaks", "Bathroom or kitchen ceiling"],
            ["AC fan coil unit or damper", "Filter cleaning and checks", "Room or corridor ceiling"],
            ["Junction box or isolator", "Safe inspection and repair", "Any false ceiling"],
          ],
        },
      },
      {
        title: "Which Ceilings We Cut Access Panels Into",
        paragraphs: [
          "The ceiling type decides how the opening is cut and framed. Whether you call it drywall, sheetrock, plasterboard or gypsum board, it is the same kind of board, and we fit an access panel in a drywall ceiling just as we do in gypsum, plasterboard and plaster ceilings. A plasterboard ceiling access panel is cut and framed differently from a plaster ceiling access panel, so we check the ceiling first.",
        ],
        images: [
          { src: workPhotos.capGreenBoard, alt: "Which Ceilings We Cut Access Panels Into" },
          { src: workPhotos.capFinishing, alt: "Which Ceilings We Cut Access Panels Into" },
        ],
        table: {
          caption: "Ceiling types we fit access panels into",
          headers: ["Ceiling type", "How we handle it", "Where you usually see it"],
          rows: [
            ["Gypsum, plasterboard or drywall", "Cut, framed and finished flush", "Apartments, villas and offices"],
            ["Moisture-resistant (green-faced) board", "Opening framed so the panel suits the board", "Bathrooms and kitchens"],
            ["Plaster", "Cut carefully and made good to limit cracking", "Older homes"],
          ],
        },
      },
    ],
  },
};
