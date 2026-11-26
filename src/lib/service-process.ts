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
    ["Clean and Check Airflow", "We clean the ducts, grilles and air handling unit, then check the airflow at the vents."]
  ),
  electrical: steps(
    ["Report the Electrical Issue", "Describe the fault — tripping breakers, dead sockets, flickering lights — or the new points and fittings you want."],
    ["Test and Scope the Work", "An electrician tests the circuit and distribution board, then lists the work needed in a written quotation."],
    ["Agree Power-Off Timing", "Where we must isolate the supply, we agree a time that limits disruption to the home or business."],
    ["Complete, Test and Label", "We finish the work to safe-wiring practice, test the circuit and leave the board tidy."]
  ),
  plumbing: steps(
    ["Tell Us About the Water Issue", "Describe the leak, blockage, low pressure or fitting you need replaced, and where in the property it is."],
    ["Trace the Cause", "A plumber checks the pipework, joints and fittings to find the source rather than just treating the symptom."],
    ["Confirm Parts and Timing", "We confirm the parts needed and book a visit, keeping water shut-off to the shortest time possible."],
    ["Fix, Pressure-Test and Tidy", "We finish the repairs, check the line for leaks and pressure, and clean up the area."]
  ),
  painting: steps(
    ["Walk Us Through the Rooms", "Share the rooms or façade you want painted, the colours you have in mind and the current condition of the walls."],
    ["Survey and Quote the Surfaces", "We check cracks, damp patches and old paint, and quote the preparation and coats each surface needs."],
    ["Protect and Schedule", "We cover floors and furniture and work room by room, so you can keep using the property."],
    ["Prepare, Paint, Walk-Through", "We prepare and paint the walls, then inspect them with you for coverage and clean edges."]
  ),
  carpentry: steps(
    ["Describe the Woodwork", "Tell us whether it is a repair or something new — doors, wardrobes, shelving, partitions — with sizes or sketches if you have them."],
    ["Measure and Quote", "We measure on site, discuss material and finish options, and provide a quotation for the carpentry."],
    ["Agree the Build Plan", "We agree fabrication and fitting dates so the installation fits around your move-in or fit-out schedule."],
    ["Build, Fit and Adjust", "We fit, align and adjust each piece so doors close properly and joints are clean."]
  ),
  "water-heater": steps(
    ["Tell Us About the Heater", "Share the type (electric or gas), its capacity, age and what it is doing — no hot water, leaking, tripping or noisy."],
    ["Check Element, Thermostat and Tank", "We test the heating element, thermostat, safety valves and connections to find the fault or confirm the heater needs replacing."],
    ["Choose Repair or Replace", "You get a clear recommendation on repairing the unit or fitting a new one, with the work scheduled to match."],
    ["Fit, Test and Run It Hot", "We repair or install the heater, then test it for temperature, leaks and safe operation."]
  ),
  waterproofing: steps(
    ["Show Us Where Water Gets In", "Tell us where you see damp, staining or leaks — roof, terrace, bathroom, balcony or basement — and when it appears."],
    ["Survey the Surface and Source", "We inspect the area to understand how water is entering and what the surface needs before any membrane or coating goes on."],
    ["Plan Preparation and Curing", "We agree the system, the drying time and any ponding test, so nobody uses the area before it is ready."],
    ["Apply, Cure and Inspect", "Waterproofing is applied in layers, left to cure, and checked for coverage at edges, joints and drains."]
  ),
  tiling: steps(
    ["Tell Us the Area and Tile", "Share the room size, the tile you have chosen (or want help choosing) and whether old tiles need removing."],
    ["Check the Substrate and Measure", "We measure up, check the floor or wall surface is flat and sound, and quote the work including preparation."],
    ["Set the Layout and Schedule", "We agree the layout, grout colour and working days so cut tiles fall in the least visible places."],
    ["Lay, Grout and Clean", "We lay the tiles level, grout and clean them, and check the finished surface with you."]
  ),
  "gypsum-false-ceiling": steps(
    ["Describe the Ceiling You Want", "Share the room, the ceiling style — flat, cove, recessed lighting — and any ceiling services to work around."],
    ["Survey Height and Services", "We check ceiling height, AC ducts, wiring and lights so the design fits what is above it."],
    ["Agree Design and Sequence", "We confirm the frame layout and work order so electrical and AC points line up before boarding."],
    ["Frame, Board and Finish", "We build the frame, fix and joint the boards, and leave the ceiling ready for paint."]
  ),
  "renovation-fit-out": steps(
    ["Brief Us on the Space", "Tell us what the space is for, what you want changed and your target dates, with plans or photos if available."],
    ["Survey and Scope", "We survey the site and break the fit-out into trades — partitions, ceilings, flooring, electrical, painting — in one quotation."],
    ["Programme the Trades", "We sequence the trades so they do not clash, with a schedule you can follow."],
    ["Build, Snag and Hand Over", "One team carries out the work, then snags and corrects it before handover."]
  ),
  "water-tank-cleaning": steps(
    ["Tell Us About the Tank", "Share whether it is a roof, underground or ground tank, its approximate size and when it was last cleaned."],
    ["Inspect Access and Condition", "We check the access points, sediment and tank interior to plan how to empty and clean it."],
    ["Plan the Water Shut-Off", "A time is agreed to isolate and drain the tank so the building has minimal time without water."],
    ["Drain, Scrub and Refill", "We empty, scrub, rinse and disinfect the tank, then refill it and check the water."]
  ),
  "swimming-pool-maintenance": steps(
    ["Tell Us About the Pool", "Share the pool size, whether it is private or shared, and the issue — green water, cloudy water, a pump fault or routine care."],
    ["Test Water and Equipment", "We test the water chemistry and check the pump, filter and skimmers to find what is wrong."],
    ["Set a Care Routine", "You can book one visit or a regular schedule that suits how often you use the pool."],
    ["Balance, Clean and Report", "We clean the pool, balance the water and tell you what we found and what to watch."]
  ),
  "villa-maintenance": steps(
    ["List What the Villa Needs", "Tell us about the villa — age, size, and the jobs you have noticed inside, outside and in the garden area."],
    ["Walk the Whole Property", "A technician inspects the villa room by room and outside, noting issues across trades."],
    ["Prioritise and Schedule", "We do urgent items first and plan the rest into visits, so one team covers the villa."],
    ["Complete and Share a Summary", "The relevant trades carry out the work, and you receive a clear summary of what they did."]
  ),
  "apartment-maintenance": steps(
    ["Tell Us About the Apartment", "Share the building, the unit and the jobs you need done, plus whether it is occupied."],
    ["Check Building Access Rules", "We confirm the tower's contractor rules and permit needs before the visit, so work is not turned away at the lobby."],
    ["Book a Slot Within Allowed Hours", "We schedule visits inside the building's permitted working hours."],
    ["Fix and Leave It Tidy", "We complete the work, keep common areas clean and leave the apartment in order."]
  ),
  "commercial-maintenance": steps(
    ["Share the Premises and Needs", "Tell us about the office, shop or unit, its opening hours and the maintenance you need."],
    ["Survey the Premises", "We inspect the space and record what needs doing now and what you can plan ahead."],
    ["Plan Around Business Hours", "We work out of hours or in quiet periods so trading continues without disruption."],
    ["Complete and Log the Work", "We carry out and log each job, so you can see what we did on every visit."]
  ),
  handyman: steps(
    ["Send Your List of Small Jobs", "List everything you need done — hanging, fixing, replacing, adjusting — with photos if helpful."],
    ["Group the Jobs and Quote", "We group the tasks into one visit where possible and quote them together."],
    ["Pick a Visit Time", "One technician comes with the tools for the list, at a time that suits you."],
    ["Tick Off the List", "We complete each job and check it off with you before the technician leaves."]
  ),
  "property-maintenance": steps(
    ["Tell Us About the Property", "Share the type of property, how many units and what has been giving you trouble."],
    ["Audit the Condition", "We inspect the property and record the state of AC, plumbing, electrical and finishes."],
    ["Build a Maintenance Plan", "Findings turn into a plan of repairs now and preventive visits later, agreed with you."],
    ["Carry Out and Review", "One team delivers the work, and we review the plan with you as your needs change."]
  ),
  "ac-cleaning": steps(
    ["Tell Us How Many Units", "Share the number and type of AC units — split, cassette, ducted — and if there is a smell, dripping or weak airflow."],
    ["Check Each Unit", "A technician checks the filters, coils, drain tray and blower to see what level of cleaning the unit needs."],
    ["Pick a Cleaning Slot", "We clean the units room by room at a time that suits you, with floors and furniture covered."],
    ["Wash, Flush and Test", "We wash the parts, flush the drain, reassemble the unit and test the cooling."]
  ),
  "ac-installation": steps(
    ["Tell Us What to Install", "Share the room size, the unit type you want (or want advice on) and whether it replaces an old unit."],
    ["Survey the Installation Point", "We check the indoor and outdoor positions, pipe route, drain line and power supply."],
    ["Confirm Unit and Date", "The unit, any extra piping or wiring and the installation date are agreed in the quotation."],
    ["Mount, Connect, Commission", "We mount, pipe, wire and commission the unit, then test it for cooling and drainage."]
  ),
  "leak-detection": steps(
    ["Describe the Signs of a Leak", "Tell us about damp patches, a rising water bill, hissing pipes or a stained ceiling and where."],
    ["Trace the Leak Without Breaking Walls", "We use moisture checks and pressure tests to narrow down where the water escapes before we open anything."],
    ["Agree How to Reach It", "Once we know the location, we explain how much we need to open up and the repair plan."],
    ["Repair and Confirm It Is Dry", "We fix the leak, re-test the line and check the area for remaining moisture."]
  ),
  "drain-cleaning": steps(
    ["Tell Us Where It Is Blocked", "Share which drain — kitchen, bathroom, floor drain, outdoor — and whether water is slow or backing up."],
    ["Locate the Blockage", "We check the drain line to find where the blockage sits and what is causing it."],
    ["Choose the Clearing Method", "We agree a suitable method, manual clearing or equipment, based on what we find."],
    ["Clear, Flush and Test Flow", "We clear the line, flush it with water and check it flows freely before we finish."]
  ),
  "furniture-assembly": steps(
    ["Send the Items and Brand", "List what needs assembling — wardrobes, beds, desks — and where it was bought."],
    ["Check the Parts and Space", "We confirm all parts and fixings are present and the room is ready for the build."],
    ["Book the Assembly Visit", "We arrange a visit with enough time for the number and size of items."],
    ["Assemble, Fix and Remove Packaging", "We build the furniture, secure it to walls where needed and take the packaging away."]
  ),
  "move-in-move-out-maintenance": steps(
    ["Tell Us Your Move Dates", "Share your move-in or handover date and the property so work can be planned to finish in time."],
    ["Inspect and List Snags", "We walk the property and list repairs, touch-ups and cleaning needed for move-in or handover."],
    ["Fit the Work to Your Deadline", "We plan the jobs backwards from your move date and book each trade in order."],
    ["Finish and Re-Inspect", "We complete the work and re-check the property so it is ready on your date."]
  ),
  "holiday-home-maintenance": steps(
    ["Tell Us About the Holiday Home", "Share the unit, how it is used and how often guests turn over."],
    ["Check Between Stays", "We inspect the unit after guests leave for wear, leaks, AC and appliance issues."],
    ["Set a Turnover Routine", "We time repair visits around bookings so the home is ready for the next arrival."],
    ["Fix Fast and Report", "We repair and report any issues, so the unit stays guest-ready."]
  ),
  "emergency-maintenance": steps(
    ["Call or Message Us Right Away", "Tell us what has gone wrong — burst pipe, power loss, AC failure — and where you are."],
    ["Make It Safe First", "Our priority is to stop the damage, such as isolating water or electricity, before any full repair."],
    ["Confirm the Next Step", "Once safe, we explain what is needed to fix the problem properly and how to proceed."],
    ["Repair and Prevent a Repeat", "We repair the fault and point out anything that could cause it again."]
  ),
  "pest-control": steps(
    ["Tell Us What You Have Seen", "Describe the pests — cockroaches, ants, bed bugs, rodents — and where you notice them."],
    ["Inspect for Source and Entry", "We find where the pests are living, feeding and getting in before choosing a treatment."],
    ["Plan a Safe Treatment", "We explain the treatment method, the preparation steps and any time you need to stay out, especially with children and pets."],
    ["Treat and Advise on Follow-Up", "We carry out the treatment and advise on prevention and whether you need a follow-up visit."]
  ),
  "deep-cleaning": steps(
    ["Tell Us About the Space", "Share the property size, the rooms you want cleaned and why: move-in, after renovation or a seasonal clean."],
    ["Agree the Cleaning Scope", "We list the areas and tasks — kitchens, bathrooms, windows, floors — so there are no surprises."],
    ["Book the Clean", "We agree a date, and the team arrives with the equipment for the job."],
    ["Clean Room by Room, Then Check", "We clean each room thoroughly and check it with you before the team leaves."]
  ),
  "sofa-carpet-cleaning": steps(
    ["Tell Us What to Clean", "Share the sofa or carpet type, size, material and the stains or smells you want treated."],
    ["Check Fabric and Stains", "We check the material and stain type to choose a safe cleaning method."],
    ["Book the Cleaning and Drying Time", "A visit is booked with the drying time in mind so the items are ready when you need them."],
    ["Treat, Extract and Dry", "We treat the stains, clean and extract the item, and leave it to dry."]
  ),
  locksmith: steps(
    ["Tell Us About the Lock", "Describe the problem — locked out, broken key, faulty lock — and the door type."],
    ["Confirm Who Owns the Property", "We ask for confirmation that you are the occupant or authorised before opening or changing any lock."],
    ["Open, Repair or Replace", "We decide whether we can open and repair the lock, or whether it needs replacing."],
    ["Test Every Key", "The new or repaired lock is tested with the keys to confirm smooth operation."]
  ),
  "appliance-repair": steps(
    ["Tell Us About the Appliance", "Share the type, brand, model and what it is doing — not starting, leaking, noisy or not heating."],
    ["Diagnose the Fault", "A technician tests the appliance to find the failed part and tells you if repair is worthwhile."],
    ["Approve the Repair", "You approve the repair and any parts before work starts, and we book a visit time."],
    ["Repair and Run a Test Cycle", "We replace or fix the part and run the appliance through a test before we leave."]
  ),
  "curtains-blinds": steps(
    ["Tell Us What You Need", "Share the windows, the look you want — curtains, blinds, blackout — and any fabrics you like."],
    ["Measure the Windows", "We measure each window and discuss fabric, lining, fixings and the way you will operate them."],
    ["Confirm Fabric and Fitting Date", "Fabric, style and fitting date are agreed in the quotation."],
    ["Fit, Hang and Adjust", "We fit the rails and blinds, hang the curtains and adjust everything for a neat drop."]
  ),
  "cctv-installation": steps(
    ["Tell Us What to Cover", "Share the property type and the entrances, car park or rooms you want to watch."],
    ["Plan Camera Positions", "We survey the site and plan camera angles, cable routes and where the recorder will sit."],
    ["Agree the System", "Camera number, recording and viewing options are confirmed in the quotation."],
    ["Install, Aim and Show You", "We fit and aim the cameras, set up the recorder and show you how to view the footage."]
  ),
  "aluminium-glass": steps(
    ["Tell Us What You Need", "Share whether it is a window, sliding door, partition or glass repair, with sizes or photos."],
    ["Measure and Choose Glass and Profile", "We measure the opening and discuss the glass type, aluminium profile and finish."],
    ["Confirm Fabrication and Fitting", "A fabrication and fitting date is agreed in the quotation."],
    ["Fit, Seal and Check Operation", "We fit and seal the frames and glass, then check the doors and windows for smooth, secure operation."]
  ),
  "studio-painting": steps(
    ["Send Photos of the Studio", "Share photos or a short video of the walls, the size of the studio and when you need it done."],
    ["Check the Surfaces", "We review marks, cracks and any damp, and quote the preparation and coats needed."],
    ["Plan Around the Space", "We sequence the work so furniture can stay put and you always have somewhere to be."],
    ["Paint, Clean and Review", "We paint the walls, clean the space and check the finish with you."]
  ),
  "office-painting": steps(
    ["Share Floor Plan and Hours", "Send photos or a floor plan, the area to be painted and your working hours."],
    ["Survey the Office", "We check the walls and fittings and quote the work, noting areas that need special care."],
    ["Agree a Phased Schedule", "We agree sections and timings so staff can keep working."],
    ["Paint, Clear and Hand Back", "We paint, clean and hand back each section before starting the next."]
  ),
  "commercial-painting": steps(
    ["Share the Premises and Timings", "Send photos, the size of the premises and the trading hours you need to work around."],
    ["Survey and Quote", "We visit larger premises, check surfaces, access and heights, and quote in writing."],
    ["Agree the Programme", "We agree a schedule that keeps closure as short as possible."],
    ["Paint, Clean and Reopen", "We carry out the work, then clean and check the premises before you reopen."]
  ),
  "spray-painting": steps(
    ["Send Photos of the Surface", "Share photos of what needs spraying, its size and the current finish."],
    ["Assess Surface and Surroundings", "We check the material and what needs protecting, and decide whether spraying suits the job."],
    ["Mask, Prepare and Schedule", "We mask the surroundings, prepare the surfaces and agree a time that avoids disruption."],
    ["Spray, Dry and Inspect", "We apply the coats, leave them to dry, then check the finish with you."]
  ),
  "industrial-painting": steps(
    ["Share the Unit Details", "Send photos, the size of the unit and what needs painting."],
    ["Survey the Site", "We check surfaces, heights, access and any rust or damage, and quote in writing."],
    ["Agree the Programme", "We phase the work around operations and any restricted areas."],
    ["Prepare, Paint and Clear Up", "We prepare and paint the surfaces, and clear the area at the end."]
  ),
  "exterior-painting": steps(
    ["Send Photos of the Property", "Share photos of the exterior, its size and any cracks or stains you can see."],
    ["Inspect the Walls", "We check the render, cracks and paint condition and quote the preparation and coats needed."],
    ["Plan for the Weather", "Work is scheduled with access, heat and drying times in mind."],
    ["Clean, Repair and Paint", "We clean, repair, prime and paint the walls, then inspect them with you."]
  ),
  "door-painting": steps(
    ["Send Photos of the Doors", "Share photos, how many doors there are and the finish you want."],
    ["Check Material and Condition", "We check what the doors are made of and how much preparation they need, then quote."],
    ["Plan Drying Time", "We schedule the doors so each room stays usable while the paint dries."],
    ["Sand, Prime, Paint and Check", "We prepare and paint the doors, then check them for a clean, even finish."]
  ),
  "apartment-painting": steps(
    ["Tell Us About the Apartment", "Share the building, the number of rooms and photos of the walls."],
    ["Check Building Rules", "We confirm access hours, permits and any lift or parking arrangements."],
    ["Schedule Room by Room", "We sequence the work so you can keep using the flat."],
    ["Prepare, Paint and Walk Through", "We prepare and paint the walls, then check them with you room by room."]
  ),
  "villa-painting": steps(
    ["Tell Us About the Villa", "Share the size, the number of rooms and whether you want interior, exterior or both."],
    ["Walk the Property", "We check high walls, staircases, exterior and access, then quote the whole job."],
    ["Agree the Room Order", "We sequence the rooms so the household can keep using the villa."],
    ["Prepare, Paint and Inspect", "We prepare and paint the surfaces, then inspect them with you room by room."]
  ),
  "wall-painting": steps(
    ["Send a Photo of the Wall", "Share a photo of the wall, its size and the colour you have in mind."],
    ["Check Condition and Colour", "We look at cracks, marks and how well the colour needs to match."],
    ["Pick a Time", "We book a visit and arrange the room so the furniture stays protected."],
    ["Fill, Prime and Paint", "We repair, prime and paint the wall, then check it with you."]
  ),
  "move-out-painting": steps(
    ["Tell Us Your Handover Date", "Share the property, the date you hand back the keys and what the contract says about painting."],
    ["Inspect the Walls", "We check marks, damage and colour, and quote the repaint you actually need."],
    ["Plan Backwards From the Date", "Work is scheduled to finish ahead of the handover."],
    ["Repaint, Clean and Check", "We repair and paint the walls and leave the property ready for inspection."]
  ),
  "epoxy-flooring": steps(
    ["Send Photos and Floor Size", "Share photos, the approximate area and what the space is used for."],
    ["Check the Floor", "We check its condition, any cracks and the traffic it carries, then recommend a coating and quote."],
    ["Prepare the Surface", "We clean the floor, grind it where needed and repair it so the coating can bond."],
    ["Coat, Cure and Inspect", "Coats go on in stages with curing time between them, and we inspect the finish with you."]
  ),
  "furniture-painting": steps(
    ["Send Photos of the Pieces", "Share photos, how many pieces there are, what they are made of and the colour you want."],
    ["Check Each Piece", "We check the material and condition of each piece and tell you which are worth repainting."],
    ["Prepare the Surface", "We remove old paint and rust, fill any damage, and sand and prime each piece."],
    ["Paint, Dry and Inspect", "Pieces are painted in coats with drying time between them, then checked with you."]
  ),
  "thermostat-installation": steps(
    ["Send a Photo of the Thermostat", "Share a photo of the thermostat and describe the fault. A photo of the AC unit label helps."],
    ["Diagnose the Fault", "We check whether the thermostat, its wiring or the AC unit is at fault before we quote."],
    ["Isolate and Replace", "We isolate the power, remove the old thermostat, then wire and mount the new one."],
    ["Set Up and Test", "We set the mode, temperature and schedule, test that the AC responds and show you the controls."]
  ),
  "ceiling-access-panels": steps(
    ["Send Photos and Sizes", "Share a photo of the ceiling, what is above it and roughly what has to pass through the opening."],
    ["Check Above the Ceiling", "We check the pipes, wiring and equipment above, then confirm the position, size and price."],
    ["Cut and Frame the Opening", "We protect the room, cut the opening and frame it so the panel is supported."],
    ["Fit, Finish and Paint", "We fit the panel, fill and sand the edges and paint the ceiling to match."]
  ),
};
