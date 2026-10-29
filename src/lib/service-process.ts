import type { ServiceProcessStep } from "@/types";

// Four-step working process for each service, written around what that trade
// actually involves so no two service pages share the same steps.
const steps = (...s: [string, string][]): ServiceProcessStep[] =>
  s.map(([title, description]) => ({ title, description }));

export const serviceProcess: Record<string, ServiceProcessStep[]> = {
  "ac-maintenance-repair": steps(
    ["Describe the Cooling Problem", "Tell us the unit type, its age and the symptom — warm air, noise, leaks or high bills — and send a photo of the unit label if you can."],
    ["Diagnose Before Quoting", "A technician checks airflow, gas pressure, electrical components and drainage so the quotation covers the real fault, not a guess."],
    ["Book a Convenient Visit", "Pick a time that works for the household or office; multi-unit jobs can be spread across visits."],
    ["Repair and Test Cooling", "We carry out the repair or servicing, then measure cooling and check for leaks before leaving."]
  ),
  "ac-duct-cleaning": steps(
    ["Share the System Layout", "Tell us whether the system is ducted or central, how many vents you have and whether anyone in the property has allergies."],
    ["Inspect Ducts and Vents", "We look inside accessible ducts and at the vents and air handling unit to judge how much dust build-up needs removing."],
    ["Plan Around Occupancy", "Duct cleaning is agreed for a time that suits the property, with surfaces protected before work starts."],
    ["Clean and Check Airflow", "Ducts, grilles and the air handling unit are cleaned, then airflow at the vents is checked."]
  ),
  electrical: steps(
    ["Report the Electrical Issue", "Describe the fault — tripping breakers, dead sockets, flickering lights — or the new points and fittings you want."],
    ["Test and Scope the Work", "An electrician tests the circuit and distribution board, then lists the work needed in a written quotation."],
    ["Agree Power-Off Timing", "Where supply must be isolated, we agree a time that limits disruption to the home or business."],
    ["Complete, Test and Label", "Work is finished to safe-wiring practice, tested on the circuit, and the board is left tidy."]
  ),
  plumbing: steps(
    ["Tell Us About the Water Issue", "Describe the leak, blockage, low pressure or fitting you need replaced, and where in the property it is."],
    ["Trace the Cause", "A plumber checks the pipework, joints and fittings to find the source rather than just treating the symptom."],
    ["Confirm Parts and Timing", "We confirm the parts needed and book a visit, keeping water shut-off to the shortest time possible."],
    ["Fix, Pressure-Test and Tidy", "Repairs are finished, the line is checked for leaks and pressure, and the area is cleaned up."]
  ),
  painting: steps(
    ["Walk Us Through the Rooms", "Share the rooms or façade to be painted, the colours you have in mind and the current condition of the walls."],
    ["Survey and Quote the Surfaces", "We check cracks, damp patches and old paint, and quote the preparation and coats each surface needs."],
    ["Protect and Schedule", "Floors and furniture are covered and the work is sequenced room by room so you can keep using the property."],
    ["Prepare, Paint, Walk-Through", "Walls are prepared and painted, then inspected with you for coverage and clean edges."]
  ),
  carpentry: steps(
    ["Describe the Woodwork", "Tell us whether it is a repair or something new — doors, wardrobes, shelving, partitions — with sizes or sketches if you have them."],
    ["Measure and Quote", "We measure on site, discuss material and finish options, and provide a quotation for the carpentry."],
    ["Agree the Build Plan", "Fabrication and fitting dates are agreed so the install fits around your move-in or fit-out schedule."],
    ["Build, Fit and Adjust", "Pieces are fitted, aligned and adjusted so doors close properly and joints are clean."]
  ),
  "water-heater": steps(
    ["Tell Us About the Heater", "Share the type (electric or gas), its capacity, age and what it is doing — no hot water, leaking, tripping or noisy."],
    ["Check Element, Thermostat and Tank", "We test the heating element, thermostat, safety valves and connections to find the fault or confirm replacement is needed."],
    ["Choose Repair or Replace", "You get a clear recommendation on repairing the unit or fitting a new one, with the work scheduled to match."],
    ["Fit, Test and Run It Hot", "The heater is repaired or installed, then tested for temperature, leaks and safe operation."]
  ),
  waterproofing: steps(
    ["Show Us Where Water Gets In", "Tell us where you see damp, staining or leaks — roof, terrace, bathroom, balcony or basement — and when it appears."],
    ["Survey the Surface and Source", "We inspect the area to understand how water is entering and what the surface needs before any membrane or coating goes on."],
    ["Plan Preparation and Curing", "The system, drying time and any ponding test are agreed so the area is not used before it is ready."],
    ["Apply, Cure and Inspect", "Waterproofing is applied in layers, left to cure, and checked for coverage at edges, joints and drains."]
  ),
  tiling: steps(
    ["Tell Us the Area and Tile", "Share the room size, the tile you have chosen (or want help choosing) and whether old tiles need removing."],
    ["Check the Substrate and Measure", "We measure up, check the floor or wall surface is flat and sound, and quote the work including preparation."],
    ["Set the Layout and Schedule", "The layout, grout colour and working days are agreed so cut tiles fall in the least visible places."],
    ["Lay, Grout and Clean", "Tiles are laid level, grouted and cleaned, and the finished surface is checked with you."]
  ),
  "gypsum-false-ceiling": steps(
    ["Describe the Ceiling You Want", "Share the room, the ceiling style — flat, cove, recessed lighting — and any ceiling services to work around."],
    ["Survey Height and Services", "We check ceiling height, AC ducts, wiring and lights so the design fits what is above it."],
    ["Agree Design and Sequence", "The frame layout and work order are confirmed so electrical and AC points line up before boarding."],
    ["Frame, Board and Finish", "The frame is built, boards are fixed and jointed, and the ceiling is left ready for paint."]
  ),
  "renovation-fit-out": steps(
    ["Brief Us on the Space", "Tell us what the space is for, what you want changed and your target dates, with plans or photos if available."],
    ["Survey and Scope", "We survey the site and break the fit-out into trades — partitions, ceilings, flooring, electrical, painting — in one quotation."],
    ["Programme the Trades", "Each trade is sequenced so they do not clash, with a schedule you can follow."],
    ["Build, Snag and Hand Over", "Work is carried out under one team, then snagged and corrected before handover."]
  ),
  "water-tank-cleaning": steps(
    ["Tell Us About the Tank", "Share whether it is a roof, underground or ground tank, its approximate size and when it was last cleaned."],
    ["Inspect Access and Condition", "We check access points, sediment and the tank interior to plan how it will be emptied and cleaned."],
    ["Plan the Water Shut-Off", "A time is agreed to isolate and drain the tank so the building has minimal time without water."],
    ["Drain, Scrub and Refill", "The tank is emptied, scrubbed, rinsed and disinfected, then refilled and the water checked."]
  ),
  "swimming-pool-maintenance": steps(
    ["Tell Us About the Pool", "Share the pool size, whether it is private or shared, and the issue — green water, cloudy water, a pump fault or routine care."],
    ["Test Water and Equipment", "We test the water chemistry and check the pump, filter and skimmers to find what is wrong."],
    ["Set a Care Routine", "You can book one visit or a regular schedule suited to how often the pool is used."],
    ["Balance, Clean and Report", "The pool is cleaned and the water balanced, and we tell you what we found and what to watch."]
  ),
  "villa-maintenance": steps(
    ["List What the Villa Needs", "Tell us about the villa — age, size, and the jobs you have noticed inside, outside and in the garden area."],
    ["Walk the Whole Property", "A technician inspects the villa room by room and outside, noting issues across trades."],
    ["Prioritise and Schedule", "Urgent items are done first and the rest planned into visits, so one team covers the villa."],
    ["Complete and Share a Summary", "Work is carried out by the relevant trades and you receive a clear summary of what was done."]
  ),
  "apartment-maintenance": steps(
    ["Tell Us About the Apartment", "Share the building, the unit and the jobs you need done, plus whether it is occupied."],
    ["Check Building Access Rules", "We confirm the tower's contractor rules and permit needs before the visit, so work is not turned away at the lobby."],
    ["Book a Slot Within Allowed Hours", "Visits are scheduled inside the building's permitted working hours."],
    ["Fix and Leave It Tidy", "The work is completed, common areas kept clean, and the apartment left in order."]
  ),
  "commercial-maintenance": steps(
    ["Share the Premises and Needs", "Tell us about the office, shop or unit, its opening hours and the maintenance you need."],
    ["Survey the Premises", "We inspect the space and record what needs doing now and what can be planned ahead."],
    ["Plan Around Business Hours", "Work is arranged out of hours or in quiet periods so trading is not disrupted."],
    ["Complete and Log the Work", "Jobs are carried out and logged, so you can see what was done in each visit."]
  ),
  handyman: steps(
    ["Send Your List of Small Jobs", "List everything you need done — hanging, fixing, replacing, adjusting — with photos if helpful."],
    ["Group the Jobs and Quote", "We group the tasks into one visit where possible and quote them together."],
    ["Pick a Visit Time", "One technician comes with the tools for the list, at a time that suits you."],
    ["Tick Off the List", "Each job is completed and checked off with you before the technician leaves."]
  ),
  "property-maintenance": steps(
    ["Tell Us About the Property", "Share the type of property, how many units and what has been giving you trouble."],
    ["Audit the Condition", "We inspect the property and record the state of AC, plumbing, electrical and finishes."],
    ["Build a Maintenance Plan", "Findings turn into a plan of repairs now and preventive visits later, agreed with you."],
    ["Carry Out and Review", "Work is delivered by one team and the plan is reviewed with you as needs change."]
  ),
  "ac-cleaning": steps(
    ["Tell Us How Many Units", "Share the number and type of AC units — split, cassette, ducted — and if there is a smell, dripping or weak airflow."],
    ["Check Each Unit", "A technician looks at filters, coils, drain tray and blower to see what level of cleaning is needed."],
    ["Pick a Cleaning Slot", "Units are cleaned room by room at a time that suits you, with floors and furniture covered."],
    ["Wash, Flush and Test", "Parts are washed, the drain is flushed, the unit is reassembled and cooling is tested."]
  ),
  "ac-installation": steps(
    ["Tell Us What to Install", "Share the room size, the unit type you want (or want advice on) and whether it replaces an old unit."],
    ["Survey the Install Point", "We check the indoor and outdoor positions, pipe route, drain line and power supply."],
    ["Confirm Unit and Date", "The unit, any extra piping or wiring and the installation date are agreed in the quotation."],
    ["Mount, Connect, Commission", "The unit is mounted, piped, wired and commissioned, then tested for cooling and drainage."]
  ),
  "leak-detection": steps(
    ["Describe the Signs of a Leak", "Tell us about damp patches, a rising water bill, hissing pipes or a stained ceiling and where."],
    ["Trace the Leak Without Breaking Walls", "We use moisture checks and pressure tests to narrow down where the water is escaping before any opening is made."],
    ["Agree How to Reach It", "Once the location is known, we explain how much needs to be opened up and the repair plan."],
    ["Repair and Confirm It Is Dry", "The leak is fixed, the line re-tested and the area checked for remaining moisture."]
  ),
  "drain-cleaning": steps(
    ["Tell Us Where It Is Blocked", "Share which drain — kitchen, bathroom, floor drain, outdoor — and whether water is slow or backing up."],
    ["Locate the Blockage", "We check the drain line to find where the blockage sits and what is causing it."],
    ["Choose the Clearing Method", "A suitable method is agreed — manual clearing or equipment — based on what we find."],
    ["Clear, Flush and Test Flow", "The line is cleared, flushed with water and checked for free flow before we finish."]
  ),
  "furniture-assembly": steps(
    ["Send the Items and Brand", "List what needs assembling — wardrobes, beds, desks — and where it was bought."],
    ["Check the Parts and Space", "We confirm all parts and fixings are present and the room is ready for the build."],
    ["Book the Assembly Visit", "A visit is arranged, with enough time for the number and size of items."],
    ["Assemble, Fix and Remove Packaging", "Furniture is built, secured to walls where needed, and packaging taken away."]
  ),
  "move-in-move-out-maintenance": steps(
    ["Tell Us Your Move Dates", "Share your move-in or handover date and the property so work can be planned to finish in time."],
    ["Inspect and List Snags", "We walk the property and list repairs, touch-ups and cleaning needed for move-in or handover."],
    ["Fit the Work to Your Deadline", "Jobs are sequenced backwards from your move date, with each trade booked in order."],
    ["Finish and Re-Inspect", "Work is completed and the property is re-checked so it is ready on your date."]
  ),
  "holiday-home-maintenance": steps(
    ["Tell Us About the Holiday Home", "Share the unit, how it is used and how often guests turn over."],
    ["Check Between Stays", "We inspect the unit after guests leave for wear, leaks, AC and appliance issues."],
    ["Set a Turnover Routine", "Repair visits are timed around bookings so the home is ready for the next arrival."],
    ["Fix Fast and Report", "Issues are repaired and reported, so the unit stays guest-ready."]
  ),
  "emergency-maintenance": steps(
    ["Call or Message Us Right Away", "Tell us what has gone wrong — burst pipe, power loss, AC failure — and where you are."],
    ["Make It Safe First", "Our priority is to stop the damage, such as isolating water or electricity, before any full repair."],
    ["Confirm the Next Step", "Once safe, we explain what is needed to fix the problem properly and how to proceed."],
    ["Repair and Prevent a Repeat", "The fault is repaired and we point out anything that could cause it again."]
  ),
  "pest-control": steps(
    ["Tell Us What You Have Seen", "Describe the pests — cockroaches, ants, bed bugs, rodents — and where you notice them."],
    ["Inspect for Source and Entry", "We find where the pests are living, feeding and getting in before choosing a treatment."],
    ["Plan a Safe Treatment", "The treatment method, preparation steps and any time to stay out are explained, especially for children and pets."],
    ["Treat and Advise on Follow-Up", "The treatment is carried out and we advise on prevention and whether a follow-up visit is needed."]
  ),
  "deep-cleaning": steps(
    ["Tell Us About the Space", "Share the property size, the rooms to be cleaned and why — move-in, after renovation or a seasonal clean."],
    ["Agree the Cleaning Scope", "We list the areas and tasks — kitchens, bathrooms, windows, floors — so there are no surprises."],
    ["Book the Clean", "A date is set and the team arrives with the equipment for the job."],
    ["Clean Room by Room, Then Check", "Each room is cleaned thoroughly and checked with you before the team leaves."]
  ),
  "sofa-carpet-cleaning": steps(
    ["Tell Us What to Clean", "Share the sofa or carpet type, size, material and the stains or smells you want treated."],
    ["Check Fabric and Stains", "We check the material and stain type to choose a safe cleaning method."],
    ["Book the Cleaning and Drying Time", "A visit is booked with the drying time in mind so the items are ready when you need them."],
    ["Treat, Extract and Dry", "Stains are treated, the item is cleaned and extracted, and we leave it to dry."]
  ),
  locksmith: steps(
    ["Tell Us About the Lock", "Describe the problem — locked out, broken key, faulty lock — and the door type."],
    ["Confirm Who Owns the Property", "We ask for confirmation that you are the occupant or authorised before opening or changing any lock."],
    ["Open, Repair or Replace", "We choose whether the lock can be opened and repaired, or whether it needs replacing."],
    ["Test Every Key", "The new or repaired lock is tested with the keys to confirm smooth operation."]
  ),
  "appliance-repair": steps(
    ["Tell Us About the Appliance", "Share the type, brand, model and what it is doing — not starting, leaking, noisy or not heating."],
    ["Diagnose the Fault", "A technician tests the appliance to find the failed part and tells you if repair is worthwhile."],
    ["Approve the Repair", "You approve the repair and any parts before work starts, and a visit time is booked."],
    ["Repair and Run a Test Cycle", "The part is replaced or fixed and the appliance is run through a test before we leave."]
  ),
  "curtains-blinds": steps(
    ["Tell Us What You Need", "Share the windows, the look you want — curtains, blinds, blackout — and any fabrics you like."],
    ["Measure the Windows", "We measure each window and discuss fabric, lining, fixings and the way you will operate them."],
    ["Confirm Fabric and Fitting Date", "Fabric, style and fitting date are agreed in the quotation."],
    ["Fit, Hang and Adjust", "Rails and blinds are fitted, curtains hung and everything adjusted for a neat drop."]
  ),
  "cctv-installation": steps(
    ["Tell Us What to Cover", "Share the property type and the entrances, car park or rooms you want to watch."],
    ["Plan Camera Positions", "We survey the site and plan camera angles, cable routes and where the recorder will sit."],
    ["Agree the System", "Camera number, recording and viewing options are confirmed in the quotation."],
    ["Install, Aim and Show You", "Cameras are fitted and aimed, the recorder is set up and we show you how to view footage."]
  ),
  "aluminium-glass": steps(
    ["Tell Us What You Need", "Share whether it is a window, sliding door, partition or glass repair, with sizes or photos."],
    ["Measure and Choose Glass and Profile", "We measure the opening and discuss the glass type, aluminium profile and finish."],
    ["Confirm Fabrication and Fitting", "A fabrication and fitting date is agreed in the quotation."],
    ["Fit, Seal and Check Operation", "Frames and glass are fitted and sealed, then doors and windows are checked for smooth, secure operation."]
  ),
  "studio-painting": steps(
    ["Send Photos of the Studio", "Share photos or a short video of the walls, the size of the studio and when you need it done."],
    ["Check the Surfaces", "We review marks, cracks and any damp, and quote the preparation and coats needed."],
    ["Plan Around the Space", "The work is sequenced so furniture can stay put and you always have somewhere to be."],
    ["Paint, Clean and Review", "Walls are painted, the space is cleaned and we check the finish with you."]
  ),
  "office-painting": steps(
    ["Share Floor Plan and Hours", "Send photos or a floor plan, the area to be painted and your working hours."],
    ["Survey the Office", "We check the walls and fittings and quote the work, noting areas that need special care."],
    ["Agree a Phased Schedule", "Sections and timings are agreed so staff can keep working."],
    ["Paint, Clear and Hand Back", "Each section is painted, cleaned and handed back before the next begins."]
  ),
  "commercial-painting": steps(
    ["Share the Premises and Timings", "Send photos, the size of the premises and the trading hours you need to work around."],
    ["Survey and Quote", "We visit larger premises, check surfaces, access and heights, and quote in writing."],
    ["Agree the Programme", "A schedule is agreed so closure is kept as short as possible."],
    ["Paint, Clean and Reopen", "The work is carried out and the premises are cleaned and checked before reopening."]
  ),
  "spray-painting": steps(
    ["Send Photos of the Surface", "Share photos of what needs spraying, its size and the current finish."],
    ["Assess Surface and Surroundings", "We check the material and what must be protected, and decide whether spraying suits the job."],
    ["Mask, Prepare and Schedule", "Surroundings are masked, surfaces prepared and a time agreed that avoids disruption."],
    ["Spray, Dry and Inspect", "Coats are applied and left to dry, then we check the finish with you."]
  ),
  "industrial-painting": steps(
    ["Share the Unit Details", "Send photos, the size of the unit and what needs painting."],
    ["Survey the Site", "We check surfaces, heights, access and any rust or damage, and quote in writing."],
    ["Agree the Programme", "Work is phased around operations and any restricted areas."],
    ["Prepare, Paint and Clear Up", "Surfaces are prepared and painted, and the area is cleared at the end."]
  ),
  "exterior-painting": steps(
    ["Send Photos of the Property", "Share photos of the exterior, its size and any cracks or stains you can see."],
    ["Inspect the Walls", "We check the render, cracks and paint condition and quote the preparation and coats needed."],
    ["Plan for the Weather", "Work is scheduled with access, heat and drying times in mind."],
    ["Clean, Repair and Paint", "Walls are cleaned, repaired, primed and painted, then inspected with you."]
  ),
  "door-painting": steps(
    ["Send Photos of the Doors", "Share photos, how many doors there are and the finish you want."],
    ["Check Material and Condition", "We check what the doors are made of and how much preparation they need, then quote."],
    ["Plan Drying Time", "Doors are scheduled so each room is usable while paint dries."],
    ["Sand, Prime, Paint and Check", "Doors are prepared, painted and checked for a clean, even finish."]
  ),
  "apartment-painting": steps(
    ["Tell Us About the Apartment", "Share the building, the number of rooms and photos of the walls."],
    ["Check Building Rules", "We confirm access hours, permits and any lift or parking arrangements."],
    ["Schedule Room by Room", "The work is sequenced so you can keep using the flat."],
    ["Prepare, Paint and Walk Through", "Walls are prepared and painted, then checked with you room by room."]
  ),
  "villa-painting": steps(
    ["Tell Us About the Villa", "Share the size, the number of rooms and whether you want interior, exterior or both."],
    ["Walk the Property", "We check high walls, staircases, exterior and access, then quote the whole job."],
    ["Agree the Room Order", "Rooms are sequenced so the household can keep using the villa."],
    ["Prepare, Paint and Inspect", "Surfaces are prepared and painted, then inspected with you room by room."]
  ),
  "wall-painting": steps(
    ["Send a Photo of the Wall", "Share a photo of the wall, its size and the colour you have in mind."],
    ["Check Condition and Colour", "We look at cracks, marks and how well the colour needs to match."],
    ["Pick a Time", "A visit is booked, with the room arranged so furniture is protected."],
    ["Fill, Prime and Paint", "The wall is repaired, primed and painted, then checked with you."]
  ),
  "move-out-painting": steps(
    ["Tell Us Your Handover Date", "Share the property, the date you hand back the keys and what the contract says about painting."],
    ["Inspect the Walls", "We check marks, damage and colour, and quote the repaint you actually need."],
    ["Plan Backwards From the Date", "Work is scheduled to finish ahead of the handover."],
    ["Repaint, Clean and Check", "Walls are repaired and painted, and the property is left ready for inspection."]
  ),
  "epoxy-flooring": steps(
    ["Send Photos and Floor Size", "Share photos, the approximate area and what the space is used for."],
    ["Check the Floor", "We check its condition, any cracks and the traffic it carries, then recommend a coating and quote."],
    ["Prepare the Surface", "The floor is cleaned, ground where needed and repaired so the coating can bond."],
    ["Coat, Cure and Inspect", "Coats go on in stages with curing time between them, and we inspect the finish with you."]
  ),
  "furniture-painting": steps(
    ["Send Photos of the Pieces", "Share photos, how many pieces there are, what they are made of and the colour you want."],
    ["Check Each Piece", "We check the material and condition of each piece and tell you which are worth repainting."],
    ["Prepare the Surface", "Old paint and rust are removed, damage is filled and pieces are sanded and primed."],
    ["Paint, Dry and Inspect", "Pieces are painted in coats with drying time between them, then checked with you."]
  ),
  "thermostat-installation": steps(
    ["Send a Photo of the Thermostat", "Share a photo of the thermostat and describe the fault. A photo of the AC unit label helps."],
    ["Diagnose the Fault", "We check whether the thermostat, its wiring or the AC unit is at fault before we quote."],
    ["Isolate and Replace", "Power is isolated, then the old thermostat is removed and the new one wired and mounted."],
    ["Set Up and Test", "We set the mode, temperature and schedule, test that the AC responds and show you the controls."]
  ),
};
