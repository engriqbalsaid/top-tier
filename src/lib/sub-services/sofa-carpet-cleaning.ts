import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["sofa-carpet-cleaning"];

export const sofaCarpetCleaningSubServices: SubServicePage[] = [
  {
    parent: "sofa-carpet-cleaning",
    slug: "sofa-cleaning",
    cardTitle: "Sofa Cleaning",
    title: "Sofa Cleaning",
    seoTitle: "Sofa Cleaning",
    metaDescription:
      "Sofa and upholstery cleaning in Dubai: dust, stains and odours cleaned from fabric sofas, with the fabric checked first. Free quote.",
    tagline: "Upholstery cleaned of dust, stains and odours",
    quickAnswer:
      "Sofa cleaning removes the dust, body oils, spills and odours that build up in upholstery. We check the fabric and the stains first, tell you what we can and cannot remove, clean with a method suited to the fabric and explain how long it takes to dry.",
    intro: [
      "A sofa holds more than it shows. Dust, skin oils, crumbs and spills work their way into the fabric and foam, and the seat and arms darken where people sit and rest. Vacuuming removes loose dust but not the dirt bonded into the fibres.",
      "Fabrics react differently to water and cleaning products, so we check the fabric type and care label before choosing a method, and test a small hidden area first. We say honestly what we expect to remove and what may stay. For marks on other soft furnishings see [[carpet and rug cleaning|/services/sofa-carpet-cleaning/carpet-rug-cleaning]] and [[stain and odour treatment|/services/sofa-carpet-cleaning/stain-odour-treatment]]. The full service is on our [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]] page.",
    ],
    signs: [
      "The seat and arms look darker or dull compared with the rest",
      "Visible stains from food, drinks or pets",
      "A stale smell when you sit down",
      "Dust rises when you pat the cushions",
      "The sofa has not been cleaned for a year or more",
    ],
    scope: [
      { title: "Fabric and Stain Check", text: "We identify the fabric, read the care label where there is one and look at the stains before choosing a method." },
      { title: "Dry Vacuuming", text: "We remove the loose dust, crumbs and debris from the seat, arms, back and between the cushions." },
      { title: "Cleaning Treatment", text: "We apply a cleaning solution suited to the fabric and work it in, after testing a small hidden area first." },
      { title: "Extraction", text: "We lift the dirt and solution out of the fabric with a hand extractor, leaving as little moisture as possible." },
      { title: "Odour Treatment", text: "We treat odours at their source, and tell you if the foam underneath is the problem." },
      { title: "Drying Advice", text: "We explain how long the sofa will take to dry and how to speed it up with airflow." },
    ],
    steps: [
      { title: "Tell Us About the Sofa", description: "Send a photo and the fabric type if you know it, plus the number of seats. We confirm the price." },
      { title: "Check and Test", description: "On arrival, we check the fabric and stains and test the method on a hidden area." },
      { title: "Clean and Extract", description: "We vacuum, treat and extract the sofa section by section." },
      { title: "Dry and Review", description: "We explain the drying time and show you the result, including any marks that remain." },
    ],
    factors: [
      "The number of seats and the size of the sofa",
      "The fabric type, such as cotton, microfibre or velvet",
      "How heavily soiled the sofa is and how old the stains are",
      "Whether there are pet marks or odours to treat",
      "Whether you can remove the cushions and covers",
    ],
    faqs: [
      {
        question: "Can every sofa be cleaned with water?",
        answer:
          "No. Some fabrics are marked for dry cleaning only and some can mark or shrink with water. We check the label and test first, then choose a suitable method.",
      },
      {
        question: "Will all stains come out?",
        answer:
          "Many do, but old, dyed or oil-based stains can leave a trace. We tell you what we expect before we start.",
      },
      {
        question: "How long does a sofa take to dry?",
        answer:
          "It depends on the fabric and the airflow in the room. We use as little moisture as possible and tell you what to expect for your sofa.",
      },
      {
        question: "Do you clean leather sofas?",
        answer:
          "Send us a photo and details. Leather needs different products from fabric, and we confirm whether we can help before booking.",
      },
      {
        question: "How much does sofa cleaning cost?",
        answer:
          "It depends on the number of seats, the fabric and how soiled it is. We confirm the price before any work starts.",
      },
    ],
    image: sp[0],
    related: ["deep-cleaning", "pest-control", "curtains-blinds"],
  },
  {
    parent: "sofa-carpet-cleaning",
    slug: "carpet-rug-cleaning",
    cardTitle: "Carpet & Rug Cleaning",
    title: "Carpet and Rug Cleaning",
    seoTitle: "Carpet & Rug Cleaning",
    metaDescription:
      "Carpet and rug cleaning in Dubai: dust, dirt, stains and odours removed from fitted carpets and rugs, with the material checked first. Free quote.",
    tagline: "Carpets and rugs cleaned and refreshed",
    quickAnswer:
      "Carpet and rug cleaning removes the dust, grit, stains and odours trapped in the pile. We check the material and colour-fastness first, clean with a method suited to it, and explain how long drying will take.",
    intro: [
      "Carpets act as filters: grit, dust and food particles sink into the pile and are ground in by foot traffic, which wears fibres and dulls colours. Rugs collect the same dirt and, in busy rooms, also hold smells that vacuuming does not lift.",
      "The right method depends on the material. A fitted synthetic carpet can usually be cleaned in place, while a delicate or hand-made rug may need gentler handling, so we check the material, the backing and whether the colours run before choosing. For furniture see [[sofa cleaning|/services/sofa-carpet-cleaning/sofa-cleaning]]. The full service is on our [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]] page.",
    ],
    signs: [
      "Traffic lanes where the pile looks flat and dark",
      "Visible stains from spills, pets or footprints",
      "A musty or stale smell in the room",
      "Colours that look dull compared with under the furniture",
      "A rug that has not been washed for a long time",
    ],
    scope: [
      { title: "Material and Colour Check", text: "We identify the carpet or rug material and check whether the dyes run before choosing a method." },
      { title: "Dry Soil Removal", text: "We vacuum out loose dust and grit, because cleaning over dry soil turns it to mud." },
      { title: "Pre-Treatment of Stains", text: "We treat stained and heavily soiled areas before the main clean." },
      { title: "Deep Cleaning", text: "The carpet or rug is cleaned with a method suited to its material, working the solution into the pile." },
      { title: "Rinse and Extraction", text: "We lift out the dirt and solution, leaving as little moisture and residue as possible." },
      { title: "Drying Advice", text: "We explain how long it will take to dry and how to keep traffic off it meanwhile." },
    ],
    steps: [
      { title: "Tell Us What You Have", description: "Send the room size or rug dimensions and the material if you know it. We confirm the price." },
      { title: "Check and Test", description: "We check the material, stains and colour-fastness before starting." },
      { title: "Clean and Extract", description: "We vacuum, treat, clean and extract the carpet or rug." },
      { title: "Dry and Review", description: "We explain the drying time and show you the result, including any marks that may remain." },
    ],
    factors: [
      "The area of the carpet or the size of the rug",
      "The material, such as wool, synthetic or hand-made",
      "How heavily soiled the pile is",
      "Whether there are stains or odours to treat",
      "Whether we clean a rug in place or take it away",
    ],
    faqs: [
      {
        question: "Where can I get my rug cleaned in Dubai?",
        answer:
          "We clean rugs for homes across Dubai. Depending on the material, the size and how soiled it is, we clean the rug in place at your home or take it away. Send a photo and the dimensions on WhatsApp and we tell you which suits it, and confirm the price before any work starts.",
      },
      {
        question: "Can you clean a fitted carpet without lifting it?",
        answer:
          "Usually, yes. Fitted carpets are normally cleaned in place, with extraction used to limit the moisture left behind.",
      },
      {
        question: "Can you wash delicate or hand-made rugs?",
        answer:
          "We can clean some, but they need gentler handling, and some are best left to specialists. Send us a photo and the material and we tell you honestly.",
      },
      {
        question: "Will the colours run?",
        answer:
          "Some dyes can. We test for colour-fastness first and adjust the method or advise you if there is a risk.",
      },
      {
        question: "How long does a carpet take to dry?",
        answer:
          "It depends on the thickness, the method and the airflow in the room. We tell you what to expect when we have seen it.",
      },
      {
        question: "How much does carpet and rug cleaning cost?",
        answer:
          "It depends on the area, the material and how soiled it is. We confirm the price before any work starts.",
      },
    ],
    image: sp[1],
    related: ["deep-cleaning", "move-in-move-out-maintenance", "pest-control"],
  },
  {
    parent: "sofa-carpet-cleaning",
    slug: "mattress-cleaning",
    cardTitle: "Mattress Cleaning",
    title: "Mattress Cleaning",
    seoTitle: "Mattress Cleaning",
    metaDescription:
      "Mattress cleaning in Dubai: dust, dust mites, sweat marks, stains and odours cleaned from mattresses. Free quote.",
    tagline: "Mattresses cleaned and freshened",
    quickAnswer:
      "Mattress cleaning removes dust, skin flakes, sweat marks, stains and odours from the surface and upper layers of a mattress. We vacuum, treat and extract, explain what we can remove and tell you how long it needs to dry before you use it.",
    intro: [
      "A mattress collects skin flakes, sweat and dust year after year, and these are the food of dust mites. Most people do not see this build-up until a stain, a smell or an allergy makes them look. Washing the sheets does not reach the mattress itself.",
      "We vacuum the surface, treat marks, then extract with as little moisture as possible so the mattress dries quickly. We are honest about limits: deep staining, damp damage and heavy infestations may not clean out fully. If you are worried about bites or insects in the bed, see our [[bed bug treatment|/services/pest-control/bed-bug-treatment]] page. The full service is on our [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]] page.",
    ],
    signs: [
      "Yellowing, sweat marks or stains on the surface",
      "A stale or musty smell from the mattress",
      "Waking with a blocked nose or itchy eyes",
      "Spills or accidents that soaked in",
      "A second-hand or long-unused mattress about to go into use",
    ],
    scope: [
      { title: "Inspection", text: "We check the mattress surface, seams and stains and look for signs of damp or damage." },
      { title: "Deep Vacuuming", text: "The surface and seams are vacuumed to lift dust, skin flakes and debris." },
      { title: "Stain Treatment", text: "Marks and sweat stains are treated with products suited to the mattress material." },
      { title: "Extraction", text: "The treated areas are extracted to remove dirt and solution with minimal moisture." },
      { title: "Odour Treatment", text: "Odours are treated at the surface, and we say if the problem runs deeper than cleaning can reach." },
      { title: "Drying Advice", text: "We explain how long it needs to dry, and how to air it, before bedding goes back on." },
    ],
    steps: [
      { title: "Tell Us the Size and Problem", description: "Send the mattress size and what you are seeing. We confirm the price." },
      { title: "Inspect", description: "We check the surface, seams and stains, and tell you what we expect to achieve." },
      { title: "Vacuum, Treat and Extract", description: "We vacuum, treat and extract the mattress, one side at a time." },
      { title: "Dry and Re-Make", description: "We explain the drying time and advise when it is ready for fresh bedding." },
    ],
    factors: [
      "The mattress size and how many mattresses there are",
      "How old and heavily soiled the mattress is",
      "Whether there are stains, spills or odours to treat",
      "Whether we can clean both sides",
      "The mattress material and what it tolerates",
    ],
    faqs: [
      {
        question: "Does mattress cleaning remove dust mites?",
        answer:
          "Vacuuming and cleaning reduces dust, skin flakes and the material mites live on. We do not promise to remove every mite, and regular washing of bedding and airing the mattress help.",
      },
      {
        question: "Can you remove old stains from a mattress?",
        answer:
          "Often, but old or deep stains can leave a mark. We tell you what to expect before we start.",
      },
      {
        question: "How long before I can sleep on it again?",
        answer:
          "It depends on how much moisture we used and the airflow. We use as little moisture as possible and tell you when it should be ready.",
      },
      {
        question: "Can you clean memory foam or latex mattresses?",
        answer:
          "Yes, with care. These materials hold moisture, so we use very little and advise on drying. Tell us the type when you book.",
      },
      {
        question: "How much does mattress cleaning cost?",
        answer:
          "It depends on the size and condition of the mattress. We confirm the price before any work starts.",
      },
    ],
    image: sp[2],
    related: ["pest-control", "deep-cleaning", "move-in-move-out-maintenance"],
  },
  {
    parent: "sofa-carpet-cleaning",
    slug: "stain-odour-treatment",
    cardTitle: "Stain & Odour Treatment",
    title: "Stain and Odour Treatment",
    seoTitle: "Stain & Odour Treatment",
    metaDescription:
      "Stain and odour treatment in Dubai: spills, pet marks and smells treated on sofas, carpets, rugs and mattresses. Free quote.",
    tagline: "Targeted treatment for stubborn marks and smells",
    quickAnswer:
      "Stain and odour treatment targets a specific mark or smell on upholstery, carpet, rugs or a mattress. We identify the cause, choose a treatment suited to the fabric and tell you honestly whether we can remove it fully.",
    intro: [
      "Some marks and smells do not respond to a general clean. A red wine spill, a pet accident or an old ink mark needs a treatment matched to what caused it, and the wrong product can set the stain or leave a ring. Smells are harder still, because they often sit in the padding or foam under the fabric.",
      "We ask what happened and how long ago, check the material, test on a hidden area and treat the affected spot. We tell you before starting what we expect to achieve. For a full clean of the whole item see [[sofa cleaning|/services/sofa-carpet-cleaning/sofa-cleaning]], [[carpet and rug cleaning|/services/sofa-carpet-cleaning/carpet-rug-cleaning]] or [[mattress cleaning|/services/sofa-carpet-cleaning/mattress-cleaning]]. The full service is on our [[sofa and carpet cleaning|/services/sofa-carpet-cleaning]] page.",
    ],
    signs: [
      "A spill or mark that stayed after normal cleaning",
      "Pet urine marks or smells on carpet or upholstery",
      "Food, drink, ink or make-up stains on fabric",
      "A smell that returns when the area gets warm or damp",
      "A stain that you have already tried to treat at home",
    ],
    scope: [
      { title: "Identifying the Stain", text: "We find out what caused the mark and how old it is, because that decides the treatment." },
      { title: "Material Check and Test", text: "We check the fabric or fibre and test the treatment on a hidden area first." },
      { title: "Spot Treatment", text: "We apply a treatment suited to the stain and material and work it in carefully." },
      { title: "Extraction and Rinse", text: "We extract the treatment and loosened dirt, so no residue stays behind to attract new dirt." },
      { title: "Odour Neutralising", text: "Odours are treated at the source, including pet and spill smells that have soaked into the padding." },
      { title: "Honest Result Check", text: "We show you the result and say what has lifted, what has faded and what has not." },
    ],
    steps: [
      { title: "Describe What Happened", description: "Send a photo with the material and what caused the mark. We confirm the price." },
      { title: "Check and Test", description: "We check the material and test the treatment on a hidden spot." },
      { title: "Treat and Extract", description: "We treat the stain or odour, then extract and rinse." },
      { title: "Review", description: "We check the result with you and explain how to care for the area." },
    ],
    factors: [
      "What caused the stain and how long ago it happened",
      "The material it is on, such as fabric, carpet or foam",
      "Whether the stain or odour has soaked into padding or foam",
      "The size and number of marks to treat",
      "Whether earlier home treatment has set the stain",
    ],
    faqs: [
      {
        question: "Can every stain be removed?",
        answer:
          "No. We can lift many stains fully, but dyes, old stains and some oils can leave a faint mark or shadow. We tell you what we expect before we start.",
      },
      {
        question: "Can you remove pet smells?",
        answer:
          "Often, by treating the source. If the smell has soaked deep into foam or padding it may be harder to remove fully, and we tell you if so.",
      },
      {
        question: "Should I scrub a fresh stain myself?",
        answer:
          "It is better to blot gently with a clean cloth than to scrub, which can spread the stain and damage the fibres. Then send us a photo.",
      },
      {
        question: "Will the treatment leave a ring or residue?",
        answer:
          "We extract and rinse after treating to avoid this, and test on a hidden spot first.",
      },
      {
        question: "How much does stain and odour treatment cost?",
        answer:
          "It depends on the size, the material and what caused the mark. We confirm the price before any work starts.",
      },
    ],
    image: sp[3],
    related: ["deep-cleaning", "pest-control", "move-in-move-out-maintenance"],
  },
];
