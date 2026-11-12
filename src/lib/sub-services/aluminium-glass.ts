import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices["aluminium-glass"];

export const aluminiumGlassSubServices: SubServicePage[] = [
  {
    parent: "aluminium-glass",
    slug: "sliding-door-window-repair",
    cardTitle: "Sliding Door & Window Repair",
    title: "Sliding Door and Window Repair",
    seoTitle: "Sliding Door & Window Repair",
    metaDescription:
      "Sliding door and aluminium window repair in Dubai: jammed, loose or derailed doors and windows fixed, with rollers, locks and seals replaced. Free quote.",
    tagline: "Jammed, loose or derailed doors and windows repaired",
    quickAnswer:
      "Sliding door and window repair fixes aluminium doors and windows that jam, drag, rattle, leak air or have come off their track. We find which part has failed, usually the rollers, track, lock or seal, replace it and adjust the frame so the door runs smoothly and closes tightly.",
    intro: [
      "A sliding door that has to be shoved, lifted or slammed to close is usually telling you something specific. Worn or broken rollers make it drag, a bent or dirty track stops it running straight, a worn lock stops it latching, and a perished seal lets in dust, noise and warm air. Left alone, the door tends to wear the track further and may eventually come off.",
      "We check the door on its track, identify the faulty parts and replace them rather than only adjusting a part that is worn out. We adjust the frame so the door sits square and closes fully, and test it before leaving. If the glass itself is cracked, see [[glass replacement|/services/aluminium-glass/glass-replacement]]. The full service is on our [[aluminium and glass|/services/aluminium-glass]] page.",
    ],
    signs: [
      "The door is stiff, drags or needs lifting to slide",
      "The door or window has come off its track or hangs crooked",
      "The lock does not catch or the handle is loose",
      "Dust, noise or warm air comes in around the closed door",
      "A window rattles, will not stay open or will not close fully",
    ],
    scope: [
      { title: "Fault Finding", text: "We check the rollers, track, frame, lock and seals to find what is stopping the door or window working." },
      { title: "Roller Replacement", text: "Worn or broken rollers are replaced, with the height adjusted so the door sits level on the track." },
      { title: "Track Cleaning and Repair", text: "The track is cleared of sand and debris, and bent or worn sections are corrected where possible." },
      { title: "Locks and Handles", text: "Sliding door locks, latches and handles are repaired or replaced so the door secures properly." },
      { title: "Seals and Brushes", text: "Worn weather seals and brush strips are replaced to cut dust, noise and draughts." },
      { title: "Rehanging and Testing", text: "A derailed door is refitted on its track, and every door and window is tested before we leave." },
    ],
    steps: [
      { title: "Send Photos and Details", description: "Send a photo of the door or window and describe the problem on WhatsApp. Photos of the track and rollers help." },
      { title: "Check On Site", description: "We check the door or window, tell you which parts need replacing and confirm the price." },
      { title: "Repair and Adjust", description: "With your agreement, we replace the faulty parts and adjust the door to run smoothly." },
      { title: "Test and Clean Up", description: "We test the door or window several times and clean up before we leave." },
    ],
    factors: [
      "Which parts have failed, such as rollers, track, lock or seals",
      "Whether the door is lightweight or a large, heavy panel",
      "The condition and make of the existing frame",
      "Whether replacement parts are available for the system",
      "The number of doors and windows being repaired",
    ],
    faqs: [
      {
        question: "Why is my sliding door so hard to open?",
        answer:
          "Worn rollers, a track clogged with sand or a slightly bent track are the usual causes. We check which it is, because replacing the rollers or cleaning the track often restores smooth movement.",
      },
      {
        question: "Can you put a sliding door back on its track?",
        answer:
          "Usually, yes. We refit it, check the rollers and track for what caused it to come off and repair those so it does not happen again.",
      },
      {
        question: "Can you fix a door that lets in dust and noise?",
        answer:
          "Often. Worn seals and brush strips are a common cause and can be replaced. If the frame has moved, we adjust it as well.",
      },
      {
        question: "Do you repair aluminium windows too?",
        answer:
          "Yes, we repair aluminium windows, including loose handles, worn rollers, hinges and seals. Send a photo and we confirm what is involved.",
      },
      {
        question: "How much does sliding door repair cost?",
        answer:
          "It depends on the fault and the parts needed. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["carpentry", "locksmith", "handyman"],
  },
  {
    parent: "aluminium-glass",
    slug: "glass-replacement",
    cardTitle: "Glass Replacement",
    title: "Glass Replacement",
    seoTitle: "Glass Replacement",
    metaDescription:
      "Glass replacement in Dubai: cracked or broken window, door and panel glass measured and replaced, with the frame checked. Free quote.",
    tagline: "Cracked or broken glass replaced",
    quickAnswer:
      "Glass replacement removes cracked, chipped or broken glass from a window, door or panel, measures the opening on site and fits new glass securely. We advise on a suitable glass type for the location and check the frame and seals at the same time.",
    intro: [
      "Cracked glass is a safety risk and weakens as the crack spreads, particularly in hot weather when glass expands. Whatever the cause, such as an impact, a stone, a stressed frame or a failed seal, the pane needs to be replaced rather than patched, and the frame checked so the new glass does not suffer the same fate.",
      "We measure the opening on site, agree the glass type with you and fit the new pane with suitable glazing and seals. The right glass depends on where it goes, for example a door, a low-level window or a bathroom, and we advise on this when we see the location. Until we arrive, keep people and pets away from broken glass. If a door or window is also jammed, see [[sliding door and window repair|/services/aluminium-glass/sliding-door-window-repair]]. The full service is on our [[aluminium and glass|/services/aluminium-glass]] page.",
    ],
    signs: [
      "A crack or chip in a window, door or glass panel",
      "A pane that has shattered or has pieces missing",
      "Condensation or misting between the layers of double glazing",
      "A pane that is loose in its frame or rattles",
      "A frame that has distorted and put stress on the glass",
    ],
    scope: [
      { title: "Site Measurement", text: "We measure the opening and check the frame so the new glass is cut to fit." },
      { title: "Glass Type Advice", text: "We advise on a glass type suited to the location, such as a door, a low window or a bathroom." },
      { title: "Removal of Broken Glass", text: "The broken pane is removed safely and the frame and rebate are cleaned out." },
      { title: "Fitting and Glazing", text: "The new glass is set in the frame with suitable glazing and seals so it is secure and weather-tight." },
      { title: "Frame and Seal Check", text: "We check the frame and seals for faults that may have caused the breakage." },
      { title: "Clean-Up", text: "Glass fragments are cleared and the area is cleaned before we leave." },
    ],
    steps: [
      { title: "Send a Photo", description: "Send a photo of the damaged glass and the frame, and tell us where it is. Keep the area clear of people meanwhile." },
      { title: "Measure On Site", description: "We measure, advise on the glass type and confirm the price and lead time." },
      { title: "Replace the Glass", description: "The old glass is removed safely and the new pane is fitted and sealed." },
      { title: "Check and Clean Up", description: "We check the fit and the frame and clear all fragments." },
    ],
    factors: [
      "The size and thickness of the pane",
      "The glass type, such as clear, tinted, toughened or laminated",
      "Single or double glazing",
      "How easily the pane can be reached",
      "Whether the frame also needs repair",
    ],
    faqs: [
      {
        question: "Can a cracked pane be repaired instead of replaced?",
        answer:
          "Generally not. A crack weakens the pane and can spread, so replacing it is the safe fix. We check the frame so the same problem does not recur.",
      },
      {
        question: "What should I do until the glass is replaced?",
        answer:
          "Keep people and pets away, and do not lean on or slam the door or window. If safe to do so, tape the pane to hold it together and send us a photo.",
      },
      {
        question: "Which type of glass should I choose?",
        answer:
          "It depends on where the pane is. Doors, low-level windows and bathrooms often call for safety glass. We advise when we see the location.",
      },
      {
        question: "Can you replace one pane in a double-glazed unit?",
        answer:
          "Usually the sealed unit is replaced as a whole. We check the unit and tell you what is possible.",
      },
      {
        question: "How much does glass replacement cost?",
        answer:
          "It depends on the size, thickness and type of glass and how accessible the pane is. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["handyman", "carpentry", "leak-detection"],
  },
  {
    parent: "aluminium-glass",
    slug: "shower-screens-mirrors",
    cardTitle: "Shower Screens & Mirrors",
    title: "Shower Screens and Mirrors",
    seoTitle: "Shower Screens & Mirrors",
    metaDescription:
      "Shower screen and mirror fitting in Dubai: screens and mirrors measured on site and fitted securely in bathrooms and bedrooms. Free quote.",
    tagline: "Screens and mirrors measured and fitted",
    quickAnswer:
      "Shower screen and mirror installation measures the space on site and fits the screen or mirror securely, with fixings suited to the wall and tiles. We fit new ones, replace damaged ones and check the seals so a shower screen keeps water in.",
    intro: [
      "Shower screens and large mirrors need accurate measuring and firm fixing. Bathroom walls are rarely perfectly straight, tiles can crack if drilled carelessly, and a screen that is out of line leaks onto the floor. A heavy mirror that is not fixed to suit the wall is also a hazard.",
      "We measure on site, agree the style and size with you and fit the screen or mirror with fixings suited to your wall. For shower screens we seal the joints and check the door opens and closes properly, and for mirrors we check they are level and secure. If a bathroom is being refitted, tiling and waterproofing may need to be done first; see [[tiling|/services/tiling]] and [[waterproofing|/services/waterproofing]]. The full service is on our [[aluminium and glass|/services/aluminium-glass]] page.",
    ],
    signs: [
      "A new bathroom or renovation that needs a shower screen",
      "A screen that leaks onto the floor or has a failed seal",
      "A hinge, handle or roller that has worn out on a screen door",
      "A mirror that is loose, cracked or needs replacing",
      "A large wall or wardrobe mirror to be fitted",
    ],
    scope: [
      { title: "Measuring and Planning", text: "We measure the shower area or wall space and agree the style, size and opening direction with you." },
      { title: "Shower Screen Fitting", text: "Screens are fitted level and plumb, with channels, hinges and handles adjusted so the door works smoothly." },
      { title: "Sealing", text: "Joints between the screen, wall, tray and floor are sealed to keep water in." },
      { title: "Mirror Fitting", text: "Mirrors are fixed securely with fixings suited to the wall and the size and weight of the mirror." },
      { title: "Replacing Damaged Screens and Mirrors", text: "Cracked panels and worn fittings are removed and replaced." },
      { title: "Final Checks", text: "We check that doors close properly, nothing is loose and the area is clean." },
    ],
    steps: [
      { title: "Send Details", description: "Send a photo of the space and tell us what you want fitted on WhatsApp, with measurements if you have them." },
      { title: "Measure On Site", description: "We measure, agree the specification and confirm the price." },
      { title: "Fit and Seal", description: "The screen or mirror is fitted, aligned and sealed where needed." },
      { title: "Test and Clean Up", description: "We test the door or fixing and clean up the area." },
    ],
    factors: [
      "The size and style of the screen or mirror",
      "The type of glass and any special finish",
      "Whether the walls are tiled and how level they are",
      "Whether an old screen or mirror has to be removed",
      "The number of screens or mirrors being fitted",
    ],
    faqs: [
      {
        question: "Can you measure for a made-to-measure shower screen?",
        answer:
          "Yes, we measure on site and agree the specification with you before ordering, and confirm the price and lead time first.",
      },
      {
        question: "Will drilling into my tiles damage them?",
        answer:
          "Drilling tile needs the right bit and care. We use suitable tools, but any drilling carries a small risk, and we tell you what to expect before we start.",
      },
      {
        question: "Can you fix a shower screen that leaks?",
        answer:
          "Often. A failed seal, a misaligned door or worn gaskets are common causes and can be corrected. We check which it is.",
      },
      {
        question: "Can you fit a large mirror on the wall?",
        answer:
          "Yes. We choose fixings to suit the wall type and the weight of the mirror, and check it is level and secure.",
      },
      {
        question: "How much does a shower screen or mirror cost to fit?",
        answer:
          "It depends on the size, style and type of glass. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    contentImage: workPhotos.mirrorLed,
    related: ["tiling", "waterproofing", "plumbing"],
  },
  {
    parent: "aluminium-glass",
    slug: "glass-partitions",
    cardTitle: "Glass Partitions",
    title: "Glass Partitions",
    seoTitle: "Glass Partitions",
    metaDescription:
      "Glass partitions in Dubai: glass partitions for offices and rooms measured on site and fitted, including doors and fixings. Free quote.",
    tagline: "Glass partitions fitted for offices and rooms",
    quickAnswer:
      "Glass partitions divide an office or room while keeping it light and open. We measure on site, agree the layout and glass type with you, and fit the frame, glass and any doors so the partition is level, secure and neat.",
    intro: [
      "Glass partitions are popular in offices for meeting rooms, manager offices and reception areas, and at home for separating a study, kitchen or entrance without losing light. They need careful setting-out, because floors and ceilings are rarely perfectly level, and a partition has to be fixed securely to both.",
      "We measure the space, agree the layout, frame style and glass type with you and fit the partition with its door and fittings. In rented or managed buildings, you may need your landlord's or building management's approval before fixing to the floor or ceiling, so check first. For wider fit-out work see [[renovation and fit-out|/services/renovation-fit-out]] and [[gypsum false ceilings|/services/gypsum-false-ceiling]]. The full service is on our [[aluminium and glass|/services/aluminium-glass]] page.",
    ],
    signs: [
      "An open-plan office that needs meeting rooms or private offices",
      "A reception or entrance area to be separated",
      "A home study, kitchen or play area to divide off",
      "A tenant fit-out where the layout is changing",
      "An old partition that is damaged or no longer suits the space",
    ],
    scope: [
      { title: "Layout and Measuring", text: "We measure the space, check the floor and ceiling and agree the layout and positions of doors." },
      { title: "Frame and Glass Choice", text: "We advise on frame style and glass type, such as clear, frosted or tinted, to suit privacy and light." },
      { title: "Fixing and Levelling", text: "The frame is fixed to the floor and ceiling and set level and plumb even where they are not." },
      { title: "Glazing", text: "Glass panels are fitted securely with suitable glazing and seals." },
      { title: "Doors and Fittings", text: "Glass or framed doors, handles, locks and hinges are fitted and adjusted." },
      { title: "Handover and Clean-Up", text: "We check every door and panel, remove marks from the glass and clean up." },
    ],
    steps: [
      { title: "Tell Us the Layout", description: "Send a plan or photos of the space and tell us what you need on WhatsApp." },
      { title: "Measure and Agree", description: "We measure on site, agree the layout and glass type and confirm the price and lead time." },
      { title: "Fit the Partition", description: "The frame, glass and doors are fitted and adjusted." },
      { title: "Check and Hand Over", description: "We check the finish and clean the glass before handing over." },
    ],
    factors: [
      "The length and height of the partition",
      "The glass type and framing style",
      "The number and type of doors",
      "The condition and levels of the floor and ceiling",
      "Whether approval is needed from the landlord or building management",
    ],
    faqs: [
      {
        question: "Can glass partitions be fitted in a rented office?",
        answer:
          "Often yes, but you will normally need your landlord's or building management's approval before fixing to the floor or ceiling. Check your tenancy contract first.",
      },
      {
        question: "Can the glass be frosted or tinted for privacy?",
        answer:
          "Yes. We can discuss clear, frosted and tinted options with you when we measure.",
      },
      {
        question: "Can a partition have a door?",
        answer:
          "Yes. We can fit framed or glass doors with handles and locks, and adjust them so they close properly.",
      },
      {
        question: "Can you remove or replace an existing partition?",
        answer:
          "Yes. Tell us what is there and we confirm what is involved when we visit.",
      },
      {
        question: "How much do glass partitions cost?",
        answer:
          "It depends on the size, glass, framing and doors. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["renovation-fit-out", "gypsum-false-ceiling", "commercial-maintenance"],
  },
];
