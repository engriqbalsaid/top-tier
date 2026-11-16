import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices["drain-cleaning"];

export const drainCleaningSubServices: SubServicePage[] = [
  {
    parent: "drain-cleaning",
    slug: "kitchen-sink-unblocking",
    cardTitle: "Kitchen Sink Unblocking",
    title: "Kitchen Sink Unblocking",
    seoTitle: "Kitchen Sink Unblocking",
    metaDescription:
      "Kitchen sink unblocking in Dubai: grease and food blockages cleared from sinks and waste pipes, with the trap checked. Free quote.",
    tagline: "Slow or blocked kitchen sinks cleared at the cause, not just at the plug hole",
    quickAnswer:
      "Kitchen sink unblocking clears the grease, food waste and debris that block the waste pipe under the sink. We find where the blockage is, clear it properly, check the trap and pipe for faults, and explain how to stop it coming back.",
    intro: [
      "Kitchen drains block differently from bathroom drains. Cooking fat cools inside the pipe and sets into a coating that narrows it, and food scraps, tea leaves and coffee grounds stick to that coating. The sink drains slower and slower until it stops. Plunging may push the water through for a day, but the coating is still there.",
      "We check whether the blockage is in the trap under the sink, in the waste pipe or further along the drain line, then clear it with the right method for where it is. We also check the pipe slope and fittings that could cause repeat blockages. If a waste pipe is damaged, see [[drain pipe repairs|/services/drain-cleaning/drain-pipe-repairs]]; the full service is on our [[drain cleaning|/services/drain-cleaning]] page, and wider pipework is covered by [[plumbing|/services/plumbing]].",
    ],
    signs: [
      "The sink drains slowly or leaves standing water",
      "Gurgling sounds come from the plug hole when water drains",
      "A bad smell rises from the sink even after cleaning",
      "The dishwasher or washing machine drains slowly or backs up into the sink",
      "Water appears under the sink around the trap or waste pipe",
    ],
    scope: [
      { title: "Finding Where It Is Blocked", text: "We check the plug hole, trap and waste pipe in turn to find where the blockage is before choosing how to clear it." },
      { title: "Trap Cleaning", text: "The trap under the sink is removed, emptied and cleaned, since it is where much of the debris collects." },
      { title: "Waste Pipe Clearing", text: "The pipe beyond the trap is cleared of grease and debris so water runs freely along its whole length." },
      { title: "Checking Falls and Fittings", text: "We look for sagging sections or loose fittings that could trap water and cause repeat blockages." },
      { title: "Dishwasher and Washing Machine Waste", text: "Appliance waste connections are checked when they discharge into the same line." },
      { title: "Prevention Advice", text: "We explain what to keep out of the sink and how to reduce grease build-up." },
    ],
    steps: [
      { title: "Describe the Blockage", description: "Tell us how the sink behaves: slow, fully blocked, smelly or backing up from an appliance." },
      { title: "Locate the Blockage", description: "We check the trap and waste pipe to find where the blockage lies." },
      { title: "Clear and Flush", description: "The blockage is removed and the line flushed until water runs freely, with the area protected and cleaned." },
      { title: "Check and Advise", description: "We test the sink, check for leaks and explain how to prevent repeat blockages." },
    ],
    factors: [
      "Whether the blockage is in the trap, waste pipe or main line",
      "How much grease has built up",
      "Whether the waste pipe or fittings are damaged",
      "Whether an appliance shares the same waste",
      "How easy the pipework under the sink is to reach",
    ],
    faqs: [
      {
        question: "Why does my kitchen sink keep blocking?",
        answer:
          "Cooking fat and food scraps build up on the inside of the waste pipe, narrowing it over time. If the pipe is also sagging or has a rough joint, debris catches there. Clearing the line and checking the fittings addresses the cause.",
      },
      {
        question: "Should I pour chemical drain cleaner down the sink?",
        answer:
          "We would not rely on it. It may not clear a grease blockage fully and can damage some pipes and fittings. Mechanical clearing finds and removes the blockage.",
      },
      {
        question: "Can you fix the smell as well as the blockage?",
        answer:
          "Yes. A smell usually comes from grease and debris in the trap and pipe, so cleaning them removes it.",
      },
      {
        question: "What should I keep out of the kitchen sink?",
        answer:
          "Cooking fat and oil, coffee grounds, rice and food scraps. Wipe greasy pans with paper first and bin the waste.",
      },
      {
        question: "How much does it cost to unblock a kitchen sink?",
        answer:
          "It depends on where the blockage is and how severe it is. We confirm the price before starting.",
      },
    ],
    image: sp[0],
    related: ["plumbing", "leak-detection", "apartment-maintenance"],
  },
  {
    parent: "drain-cleaning",
    slug: "bathroom-and-shower-drains",
    cardTitle: "Bathroom & Shower Drains",
    title: "Bathroom and Shower Drain Cleaning",
    seoTitle: "Bathroom & Shower Drain Cleaning",
    metaDescription:
      "Bathroom and shower drain cleaning in Dubai: hair and soap blockages cleared from shower, basin and bath drains, with traps checked. Free quote.",
    tagline: "Shower, basin and bath drains cleared of hair, soap and scum",
    quickAnswer:
      "Bathroom and shower drain cleaning clears the hair, soap scum and debris that slow or block shower, basin and bath drains. We remove the blockage, clean the trap and strainer, and check that water drains freely and without odour.",
    intro: [
      "Bathroom drains block from a different mix to kitchen drains: hair tangles with soap scum into a plug that sits just below the strainer, and mineral deposits can narrow the pipe over time. A shower that leaves you standing in water, a basin that takes a long time to empty or a drain that gurgles are all early warnings.",
      "We lift the cover and strainer, remove the hair and debris, clear the trap and the pipe beyond it, and check the water runs freely. We also check the seal around the drain, because a leaking drain connection can wet the floor below even when the drain itself is clear. If water appears below the bathroom, see [[bathroom leak investigation|/services/leak-detection/bathroom-leak-investigation]]. This page is part of our [[drain cleaning|/services/drain-cleaning]] service.",
    ],
    signs: [
      "The shower leaves standing water around your feet",
      "A basin or bath empties slowly",
      "The drain gurgles or smells even after cleaning the surface",
      "Hair and soap scum collect at the drain cover",
      "Water bubbles up from another drain when you use the shower",
    ],
    scope: [
      { title: "Cover and Strainer Cleaning", text: "Drain covers and strainers are lifted and cleaned of hair, soap scum and debris." },
      { title: "Clearing Hair and Soap Blockages", text: "Blockages below the strainer are removed from the trap and the pipe beyond it." },
      { title: "Trap Cleaning", text: "Traps are cleaned so they hold clean water and keep drain smells from rising into the bathroom." },
      { title: "Linear and Channel Drains", text: "Long shower channels and linear drains are cleaned along their length, including the outlet." },
      { title: "Seal and Connection Check", text: "We check the seal around the drain for gaps that could let water into the floor below." },
      { title: "Flow Test", text: "Water is run through the drain to confirm it empties quickly and quietly." },
    ],
    steps: [
      { title: "Tell Us Which Drains Are Slow", description: "Say which shower, basin or bath is affected and whether there is gurgling or a smell." },
      { title: "Open Up the Drain", description: "We lift the cover and inspect the strainer and trap to find the blockage." },
      { title: "Clear and Clean", description: "Hair, soap scum and debris are removed from the trap and pipe, and the cover is cleaned." },
      { title: "Flow and Seal Check", description: "We run water to check flow and inspect the seal around the drain." },
    ],
    factors: [
      "The number of drains affected",
      "How far down the line the blockage is",
      "Whether the drain is a standard round drain or a long channel drain",
      "Whether the trap or pipe is damaged",
      "Whether water has leaked into the floor below",
    ],
    faqs: [
      {
        question: "Why does my shower drain slowly?",
        answer:
          "Hair and soap scum usually form a plug just below the strainer, narrowing the drain. Removing it and cleaning the trap restores normal flow.",
      },
      {
        question: "Why does my bathroom drain smell?",
        answer:
          "A build-up of hair, soap and debris in the trap and pipe is a common cause. A dried-out trap in a rarely used bathroom can also let drain smells in. Cleaning and running water usually fixes it.",
      },
      {
        question: "How can I stop hair blocking the shower drain?",
        answer:
          "A hair catcher over the drain and regular cleaning of the strainer help a lot.",
      },
      {
        question: "Can you clear long channel drains?",
        answer:
          "Yes. We clean along the full length of a linear shower drain and check the outlet.",
      },
      {
        question: "What if the water is leaking through to the floor below?",
        answer:
          "A leaking drain connection or seal can cause that. We check it, and see [[bathroom leak investigation|/services/leak-detection/bathroom-leak-investigation]] for the wider checks.",
      },
    ],
    image: sp[1],
    contentImage: workPhotos.linearShowerDrain,
    related: ["leak-detection", "plumbing", "apartment-maintenance"],
  },
  {
    parent: "drain-cleaning",
    slug: "floor-drain-cleaning",
    cardTitle: "Floor Drain Cleaning",
    title: "Floor Drain Cleaning",
    seoTitle: "Floor Drain Cleaning",
    metaDescription:
      "Floor drain cleaning in Dubai: kitchens, bathrooms, laundry rooms and balconies, with blocked grates and smelly traps cleared. Free quote.",
    tagline: "Floor drains in kitchens, bathrooms and balconies cleared and freshened",
    quickAnswer:
      "Floor drain cleaning clears blocked or smelly drains set into the floor of kitchens, bathrooms, laundry rooms, balconies and utility areas. We lift the grate, remove the debris, clean the trap and check that water runs away freely and that drain smells are kept out.",
    intro: [
      "Floor drains do a quiet job: they take away wash-down and spill water so floors stay dry. Because they are in the floor, they collect hair, lint, dirt, sand and debris, and in rarely used rooms the water in the trap can dry out. When that happens, a smell can rise through the drain, and a blocked drain can leave water pooling on the floor.",
      "We lift the grate, clear the debris, clean the trap and the pipe beyond it, and run water through to check it drains quickly. If the trap has dried out, we explain how to keep it full. Drain cleaning at the floor level is covered by our main [[drain cleaning|/services/drain-cleaning]] service. If the drain pipe itself is damaged, see [[drain pipe repairs|/services/drain-cleaning/drain-pipe-repairs]], and for bathroom shower drains see [[bathroom and shower drains|/services/drain-cleaning/bathroom-and-shower-drains]].",
    ],
    signs: [
      "A sewage or musty smell comes from a floor drain",
      "Water pools on the floor and takes a long time to drain",
      "Hair, lint or grit has collected under the grate",
      "A drain in a rarely used bathroom, laundry or balcony smells after being left",
      "Water backs up from the floor drain when other fixtures are used",
    ],
    scope: [
      { title: "Grate Removal and Cleaning", text: "The grate and the area under it are cleaned, removing hair, lint and grit that collect at the drain." },
      { title: "Trap Cleaning", text: "The trap is cleaned and refilled with water so it seals against drain smells." },
      { title: "Pipe Clearing", text: "Debris beyond the trap is cleared so water flows freely along the pipe." },
      { title: "Balcony and Utility Drains", text: "Balcony and utility area drains are cleared of sand and debris so water does not pool on the surface." },
      { title: "Fall and Surround Check", text: "We check that the floor falls toward the drain and that the surround is sealed." },
      { title: "Smell Prevention Advice", text: "We explain how to keep traps full in rarely used rooms and what to keep out of the drain." },
    ],
    steps: [
      { title: "Tell Us Where and What", description: "Say which drains are affected and whether it is a smell, slow draining or pooling." },
      { title: "Open and Inspect", description: "We lift the grate and inspect the trap and drain for debris and damage." },
      { title: "Clear and Clean", description: "The trap and pipe are cleared and cleaned, and the area around the drain is tidied." },
      { title: "Run Water and Check", description: "We run water to confirm free flow and that the trap is holding water." },
    ],
    factors: [
      "The number and location of floor drains",
      "How blocked the trap and pipe are",
      "Whether the drain is indoors or on an exposed balcony or terrace",
      "Whether the drain or surround is damaged",
      "Whether odours are caused by a dried-out trap or a blockage",
    ],
    faqs: [
      {
        question: "Why does my floor drain smell?",
        answer:
          "A dried-out trap, a build-up of debris or a blockage are the usual causes. Cleaning the drain and refilling the trap with water usually removes the smell.",
      },
      {
        question: "How do I keep a floor drain trap from drying out?",
        answer:
          "Pour water into rarely used drains from time to time so the trap stays full and keeps smells out.",
      },
      {
        question: "Can you clear a balcony drain?",
        answer:
          "Yes. Balcony drains collect sand and debris and can leave water pooling. We clear them and check the surface falls toward the drain.",
      },
      {
        question: "My floor drain backs up when I run the shower. Why?",
        answer:
          "It can be a blockage further along the drain line. We trace it and clear it.",
      },
      {
        question: "Is the grate included in the cleaning?",
        answer:
          "Yes. We clean the grate and the area under it as part of the job.",
      },
    ],
    image: sp[2],
    related: ["plumbing", "waterproofing", "villa-maintenance"],
  },
  {
    parent: "drain-cleaning",
    slug: "drain-pipe-repairs",
    cardTitle: "Drain Pipe Repairs",
    title: "Drain Pipe Repairs",
    seoTitle: "Drain Pipe Repairs",
    metaDescription:
      "Drain pipe repairs in Dubai: cracked, leaking or misaligned drain pipes and joints repaired or replaced after the fault is traced. Free quote.",
    tagline: "Damaged drain pipes and joints repaired or replaced",
    quickAnswer:
      "Drain pipe repair is fixing a drain pipe that is cracked, leaking, misaligned or has a failed joint. We trace where it is damaged, open only the section that needs it, repair or replace that part of the pipe, and test that water now flows away properly.",
    intro: [
      "Not every drain problem is a blockage. A pipe can crack, a joint can come apart, a section can sag so water pools and debris collects, or a connection can leak under a sink or in a wall. These faults cause repeated blockages, damp patches, smells and sometimes water running down the inside of a wall.",
      "We find the fault by checking the fittings and pipe along the route and, where needed, flushing water through to see where it escapes. We then repair or replace the damaged section, usually with new pipe and fittings of the same size, re-make the joints and check the fall. In some cases a repair is a short section; in others it means opening a wall or floor, and we explain beforehand. Pair this with [[drain cleaning|/services/drain-cleaning]] if the line is also blocked, and see [[leak detection|/services/leak-detection]] if water is escaping somewhere unseen.",
    ],
    signs: [
      "A drain keeps blocking even after being cleared",
      "A damp patch, stain or smell appears near a drain pipe",
      "Water leaks from a joint under a sink or along a pipe",
      "A pipe visibly cracks, sags or has come apart at a joint",
      "Water drains away slowly because the pipe does not fall properly",
    ],
    scope: [
      { title: "Tracing the Fault", text: "We check fittings and the pipe route, and use a flow test where needed, to find where the drain is damaged or leaking." },
      { title: "Joint and Fitting Repair", text: "Loose, cracked or leaking joints and fittings are re-made or replaced." },
      { title: "Replacing a Damaged Section", text: "A cracked or broken length of pipe is cut out and replaced with new pipe of the same size." },
      { title: "Correcting the Fall", text: "Sagging or flat sections are re-supported or re-laid so water drains away rather than pooling." },
      { title: "Making Good After Opening Up", text: "Where a wall or floor has to be opened, we explain beforehand and leave it ready for finishing." },
      { title: "Flow Test After Repair", text: "Water is run through the repaired section to confirm there are no leaks and that flow is steady." },
    ],
    steps: [
      { title: "Describe the Fault", description: "Tell us where you see the damp, smell or leak, and send photos of the pipe or the area." },
      { title: "Trace and Confirm", description: "We follow the pipe and test flow to find where it is damaged and how much needs repair." },
      { title: "Agree the Repair", description: "We explain whether it is a joint, a section or a larger repair, and confirm the price before starting." },
      { title: "Repair and Test", description: "The pipe is repaired or replaced, flow is tested and the area is left tidy for finishing." },
    ],
    factors: [
      "The location and accessibility of the damaged section",
      "Whether the pipe is visible, in a wall or under a floor",
      "The size and material of the pipe",
      "How long the section to be replaced is",
      "Whether finishes such as tiles or plaster must be reinstated afterwards",
    ],
    faqs: [
      {
        question: "How do I know if my drain pipe is damaged and not just blocked?",
        answer:
          "A drain that keeps blocking after being cleared, damp or a smell near the pipe, or visible leaks at joints suggest damage. We check the pipe to confirm.",
      },
      {
        question: "Can a leaking drain pipe damage my walls?",
        answer:
          "Yes. Waste water can soak walls and floors and cause smells and stains. It is worth tracing and repairing early.",
      },
      {
        question: "Will you have to open my wall or floor?",
        answer:
          "Only if the damage is hidden. We trace first and open the smallest area needed, and explain before we do.",
      },
      {
        question: "Can a sagging pipe be fixed?",
        answer:
          "Often, yes, by re-supporting or re-laying the section so it falls correctly. We check the fall as part of the repair.",
      },
      {
        question: "Do you repair kitchen and bathroom waste pipes?",
        answer:
          "Yes, waste pipes under sinks, basins, showers and in walls and floors. See also [[kitchen sink unblocking|/services/drain-cleaning/kitchen-sink-unblocking]] if the pipe is just blocked.",
      },
    ],
    image: sp[3],
    related: ["plumbing", "leak-detection", "tiling"],
  },
];
