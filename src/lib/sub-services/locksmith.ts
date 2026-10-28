import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["locksmith"];

export const locksmithSubServices: SubServicePage[] = [
  {
    parent: "locksmith",
    slug: "lock-repair",
    cardTitle: "Lock Repair",
    title: "Lock Repair",
    seoTitle: "Lock Repair",
    metaDescription:
      "Door lock repair in Dubai: sticking, loose, jammed and hard-to-turn locks repaired, with the lock, latch and door checked. Free quote.",
    tagline: "Sticking, loose or jammed locks repaired",
    quickAnswer:
      "Lock repair fixes a lock that sticks, will not turn, feels loose or jams. We check whether the fault is in the lock, the latch or the door itself, repair or adjust what is needed, test the lock several times and tell you honestly if replacing it makes more sense.",
    intro: [
      "A lock that is hard to turn is not always a faulty lock. Dust and wear inside the mechanism are common causes, but so is a latch that no longer lines up with the strike plate because the door has moved, swollen or dropped on its hinges. Forcing the key can damage a lock that could otherwise be saved.",
      "We check which part is at fault before touching anything, then clean, adjust or repair it and test the lock repeatedly so we know it works smoothly. If the lock is worn out, we say so and quote for replacement instead; see [[lock replacement|/services/locksmith/lock-replacement]]. If the door itself is out of line, our [[carpentry|/services/carpentry]] team can help. The full service is on our [[locksmith|/services/locksmith]] page.",
    ],
    signs: [
      "The key is stiff, sticks or needs jiggling to turn",
      "The lock turns but the door does not lock or release",
      "The lock feels loose in the door or the cylinder spins",
      "The key sticks or will not go in fully",
      "The door has to be lifted or pushed to lock",
    ],
    scope: [
      { title: "Finding the Fault", text: "We check whether the problem is the lock, the latch, the strike plate or the door alignment." },
      { title: "Cleaning and Lubricating", text: "Dust and dirt are cleared from the lock mechanism and it is treated with a suitable lubricant." },
      { title: "Loose Locks", text: "Loose lock bodies, cylinders and fixings are tightened and secured." },
      { title: "Latch and Strike Plate", text: "The latch and strike plate are adjusted so the door catches and locks without force." },
      { title: "Door Alignment", text: "Hinges and door position are checked and adjusted where the door is the cause." },
      { title: "Testing", text: "The lock is tested several times with the key and from both sides before we leave." },
    ],
    steps: [
      { title: "Describe the Problem", description: "Tell us how the lock behaves and send a photo of the door and lock on WhatsApp." },
      { title: "Check the Lock and Door", description: "We check whether the fault is the lock, the latch or the door and tell you the repair or replacement." },
      { title: "Repair or Adjust", description: "With your agreement, we repair or adjust the lock and door." },
      { title: "Test", description: "We test the lock several times and check the door closes and opens properly." },
    ],
    factors: [
      "Whether the fault is in the lock, latch or door",
      "The type of lock and its age and condition",
      "Whether parts are available for the lock",
      "Whether the door also needs adjustment",
      "Whether repair or replacement is better value",
    ],
    faqs: [
      {
        question: "Why is my key hard to turn?",
        answer:
          "Dust and wear in the lock are common causes, but so is a door that has moved so the latch no longer lines up. We check which it is, and it is worth not forcing the key meanwhile.",
      },
      {
        question: "My door will not lock properly. Is it the lock or the door?",
        answer:
          "It can be either. A swollen or misaligned door, loose hinges or a worn latch are common causes. We check which and fix it.",
      },
      {
        question: "Is it better to repair or replace a lock?",
        answer:
          "It depends on the lock. A clean and adjustment often fixes a stiff lock, but a badly worn or damaged one is better replaced, and we tell you honestly which makes sense.",
      },
      {
        question: "Can you repair locks on gates and cupboards?",
        answer:
          "Yes, we can repair or fit locks on gates and cupboards as well as doors. Send a photo and we confirm.",
      },
      {
        question: "How much does lock repair cost?",
        answer:
          "It depends on the fault and the lock. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["carpentry", "handyman", "emergency-maintenance"],
  },
  {
    parent: "locksmith",
    slug: "lock-replacement",
    cardTitle: "Lock Replacement",
    title: "Lock Replacement",
    seoTitle: "Lock Replacement",
    metaDescription:
      "Door lock replacement in Dubai: old or damaged locks replaced and matched to your door, then tested. Free quote.",
    tagline: "Old or damaged locks replaced with new ones",
    quickAnswer:
      "Lock replacement removes an old, worn or damaged lock and fits a new one that suits your door. We match the lock to the door and its material, fit it so it works smoothly, test it several times and give you the new keys.",
    intro: [
      "Locks wear out, get damaged in a break-in attempt or become unreliable with age, and sometimes a repair is not worth doing. Fitting the right replacement matters: a lock has to suit the thickness and material of the door, the type of latch and the way the door opens, or it will fit badly and fail early.",
      "We check the existing lock and the door, advise on a suitable replacement and fit it so the door locks and opens smoothly. If the door or frame is also damaged, we can repair that at the same time through our [[carpentry|/services/carpentry]] service. For a simpler fix see [[lock repair|/services/locksmith/lock-repair]]. The full service is on our [[locksmith|/services/locksmith]] page.",
    ],
    signs: [
      "A lock that is worn, loose or unreliable even after repair",
      "A lock damaged by forced entry or a broken key",
      "A lock that no longer matches the door or is the wrong type",
      "An old lock you want to upgrade",
      "Keys lost and you want the lock replaced for peace of mind",
    ],
    scope: [
      { title: "Checking the Door and Lock", text: "We check the door thickness, material and the existing lock before advising on a replacement." },
      { title: "Choosing a Suitable Lock", text: "We advise on a lock that suits the door and the way it is used." },
      { title: "Removal of the Old Lock", text: "The old lock is removed carefully so the door and frame are not damaged more than necessary." },
      { title: "Fitting the New Lock", text: "The new lock is fitted and aligned so the latch, strike plate and handle work together." },
      { title: "Keys and Testing", text: "Keys are handed over, and the lock is tested several times from both sides." },
      { title: "Door and Frame Check", text: "We check the door and frame and tell you if they also need attention." },
    ],
    steps: [
      { title: "Tell Us About the Lock", description: "Send a photo of the door, the lock and what is wrong with it on WhatsApp." },
      { title: "Check and Advise", description: "We check the lock and door, advise on a replacement and give you the price." },
      { title: "Remove and Fit", description: "The old lock is removed and the new one fitted and aligned." },
      { title: "Test and Hand Over", description: "We test the lock several times and hand over the keys." },
    ],
    factors: [
      "The type of lock you choose and its quality",
      "The door thickness and material",
      "Whether the door or frame needs repair first",
      "The number of locks being replaced",
      "Whether the lock is on a door, gate or cupboard",
    ],
    faqs: [
      {
        question: "How do I know if I need a new lock rather than a repair?",
        answer:
          "A lock that is worn, damaged, unreliable after repair or no longer matches the door is usually better replaced. We tell you honestly which makes more sense.",
      },
      {
        question: "Can you fit a lock that suits my door?",
        answer:
          "Yes. We match the lock to the thickness and material of the door. Send a photo of the door and the existing lock and we advise.",
      },
      {
        question: "Can you replace several locks to use one key?",
        answer:
          "Often yes, using locks that can be keyed alike. Tell us how many doors and what you need.",
      },
      {
        question: "Can I replace the lock on a rented property?",
        answer:
          "Yes, with the landlord's permission. Check your tenancy contract, since it may say who is responsible for lock changes.",
      },
      {
        question: "How much does lock replacement cost?",
        answer:
          "It depends on the lock you choose and the door. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["carpentry", "handyman", "aluminium-glass"],
  },
  {
    parent: "locksmith",
    slug: "lock-change-after-moving-in",
    cardTitle: "Lock Change After Moving In",
    title: "Lock Change After Moving In",
    seoTitle: "Lock Change After Moving In",
    metaDescription:
      "Lock change after moving in, in Dubai: locks changed or re-keyed on a new home so only your keys work. Free quote.",
    tagline: "Locks changed for peace of mind in a new home",
    quickAnswer:
      "Changing the locks after moving in means only the keys you hold will open your door. We change or re-key the locks on a new home, apartment or villa, test them and hand you the new keys. Check your tenancy contract and ask permission first if you rent.",
    intro: [
      "When you take over a property you cannot know how many keys exist for its locks. Previous tenants, owners, agents and workers may all have had copies. Changing the lock when you move in is a simple precaution that puts you in control of who has access.",
      "We can replace the lock or re-key it where the lock allows, so only your new keys work, and we test it before leaving. We also check the latch and door while we are there. If you rent, get the landlord's permission and check who is responsible for lock changes under your contract. See [[lock replacement|/services/locksmith/lock-replacement]] for the replacement itself. For other move-in jobs see [[move-in and move-out maintenance|/services/move-in-move-out-maintenance]]. The full service is on our [[locksmith|/services/locksmith]] page.",
    ],
    signs: [
      "You have just moved into a rented or bought property",
      "You do not know how many keys exist for the lock",
      "Keys were lost or kept by previous occupants",
      "The lock is old, worn or hard to use",
      "You want to be sure only you and your household can enter",
    ],
    scope: [
      { title: "Lock Check", text: "We check the existing locks on the main door, balcony and other doors you want secured." },
      { title: "Replace or Re-Key", text: "We replace the lock or re-key it where the lock allows, so old keys no longer work." },
      { title: "New Keys", text: "New keys are supplied, including spares, and the number of keys is agreed with you." },
      { title: "Latch and Door Check", text: "The latch, strike plate and door are checked so the door closes and locks properly." },
      { title: "Several Doors", text: "Several doors can be changed together, and we can key them alike if you want one key." },
      { title: "Testing", text: "Each lock is tested several times from both sides before we leave." },
    ],
    steps: [
      { title: "Tell Us What to Change", description: "Tell us which doors and send a photo of the existing locks on WhatsApp." },
      { title: "Check and Quote", description: "We check the locks, advise on replacing or re-keying and confirm the price." },
      { title: "Change the Locks", description: "The locks are changed or re-keyed and aligned with the door." },
      { title: "Test and Hand Over Keys", description: "We test each lock several times and hand over the new keys." },
    ],
    factors: [
      "The number of doors and locks to be changed",
      "Whether the locks can be re-keyed or must be replaced",
      "The type and quality of the new locks",
      "The number of spare keys you need",
      "Whether the door or latch also needs adjustment",
    ],
    faqs: [
      {
        question: "Should I change the locks when I move into a new home?",
        answer:
          "It is a sensible precaution, because you cannot know how many keys exist for the old lock. We can change or re-key locks so only your keys work.",
      },
      {
        question: "Do I need the landlord's permission?",
        answer:
          "If you rent, yes. Ask your landlord, and check your tenancy contract since it may say who is responsible for lock changes.",
      },
      {
        question: "What is the difference between changing and re-keying a lock?",
        answer:
          "Changing replaces the lock with a new one. Re-keying changes the internal pins or mechanism so old keys no longer work, which suits some locks but not all. We advise which fits yours.",
      },
      {
        question: "Can you change all my door locks to one key?",
        answer:
          "Often yes, with locks that can be keyed alike. Tell us the number of doors when you contact us.",
      },
      {
        question: "How much does a lock change cost?",
        answer:
          "It depends on the number of doors, the locks and whether re-keying is possible. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["move-in-move-out-maintenance", "handyman", "carpentry"],
  },
  {
    parent: "locksmith",
    slug: "handles-latches-hinges",
    cardTitle: "Handles, Latches & Hinges",
    title: "Handles, Latches and Hinges",
    seoTitle: "Handles, Latches & Hinges",
    metaDescription:
      "Door handle, latch and hinge fitting and adjustment in Dubai: loose, broken or misaligned door hardware fixed. Free quote.",
    tagline: "Handles, latches and hinges fitted and adjusted",
    quickAnswer:
      "Handle, latch and hinge work fits new door hardware or adjusts what is already there so the door opens, closes and latches smoothly. We check whether the problem is the hardware or the door, and match new fittings to the door.",
    intro: [
      "Door hardware takes constant use. Handles loosen and drop, latches wear and stop catching, and hinges sag as screws work loose, so the door drags on the floor or no longer lines up with the frame. These are quick to fix when caught early, and worth fixing because a badly latched door is also a weak one.",
      "We check how the door sits in the frame, tighten or replace the hardware and adjust the hinges and strike plate so everything lines up. Where the door itself has swollen or warped, we can deal with that too; see our [[carpentry|/services/carpentry]] service. For the lock itself see [[lock repair|/services/locksmith/lock-repair]]. The full service is on our [[locksmith|/services/locksmith]] page.",
    ],
    signs: [
      "A handle that is loose, drops or no longer returns",
      "A latch that does not catch or rattles in the frame",
      "A door that drags on the floor or sticks at the top",
      "Hinges that squeak, sag or have loose screws",
      "A door that will not stay closed",
    ],
    scope: [
      { title: "Handle Fitting and Repair", text: "Loose handles are tightened and broken or worn handles are replaced with ones that suit the door." },
      { title: "Latch Replacement and Adjustment", text: "Latches are adjusted or replaced so the door catches and releases cleanly." },
      { title: "Strike Plate Alignment", text: "The strike plate is adjusted or repositioned so the latch lines up with it." },
      { title: "Hinge Tightening and Replacement", text: "Loose hinge screws are secured, and worn or bent hinges are replaced where needed." },
      { title: "Door Alignment", text: "The door is checked and adjusted so it hangs evenly and clears the floor and frame." },
      { title: "Cupboard and Gate Hardware", text: "Handles, latches and hinges on cupboards and gates are fitted and adjusted as well." },
    ],
    steps: [
      { title: "Describe the Problem", description: "Tell us what the handle, latch or hinge is doing and send a photo on WhatsApp." },
      { title: "Check the Door and Hardware", description: "We check how the door hangs and what needs fixing, and give you the price." },
      { title: "Fit and Adjust", description: "We fit or adjust the hardware so the door opens, closes and latches smoothly." },
      { title: "Test", description: "We open and close the door several times and check the latch catches." },
    ],
    factors: [
      "The number of doors or cupboards to be done",
      "Whether the hardware is repairable or needs replacing",
      "The type and material of the door",
      "Whether the door or frame has warped or is damaged",
      "Whether matching hardware is available",
    ],
    faqs: [
      {
        question: "Why does my door drag on the floor?",
        answer:
          "Usually the hinges have loosened or sagged. Tightening or replacing them and adjusting the door fixes it, unless the door itself has swollen or warped.",
      },
      {
        question: "Why does my door latch not catch?",
        answer:
          "The latch and strike plate may no longer line up because the door has moved, or the latch may be worn. We adjust or replace whichever is at fault.",
      },
      {
        question: "Can you match existing handles?",
        answer:
          "We try to, and can advise on a close match or a full set if exact matches are not available. Send a photo of the handle.",
      },
      {
        question: "Can you fit handles and hinges on cupboards and wardrobes?",
        answer:
          "Yes, we fit and adjust hardware on cupboards, wardrobes and gates as well as doors.",
      },
      {
        question: "How much does door hardware work cost?",
        answer:
          "It depends on the number of items and the hardware chosen. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["carpentry", "handyman", "furniture-assembly"],
  },
];
