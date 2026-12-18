import type { SubServicePage } from "@/types";
import { images } from "@/lib/images";

const sp = images.subServices["exterior-painting"];

export const exteriorPaintingSubServices: SubServicePage[] = [
  {
    parent: "exterior-painting",
    slug: "villa-exterior-repaint",
    cardTitle: "Villa Exterior Repaint",
    title: "Villa Exterior Repaint",
    seoTitle: "Villa Exterior Repaint",
    metaDescription:
      "Villa exterior repaint in Dubai: full exterior repaint with washing, crack repair, priming and weather-resistant coatings. Free quote.",
    tagline: "Full exterior repaint for villas",
    quickAnswer:
      "A villa exterior repaint repaints the outside walls after cleaning and repairing the surface. We inspect for cracks, damp and loose paint, wash and repair, prime where needed and apply weather-resistant coats suited to UV, heat and humidity, then check the finish in daylight.",
    intro: [
      "Sun, heat, humidity and sand wear exterior paint faster than interior paint. The signs are fading, chalking, peeling and hairline cracks, and the longer you leave them, the more damp gets into the render and the more repair it needs.",
      "The work starts with the surface, because paint applied over dust, cracks or damp will not last. We inspect the walls, wash them, fill cracks and repair damaged render, prime where needed and apply coats chosen to suit the surface. We confirm access and any scaffolding or equipment needs when we quote. See [[crack and render repair|/services/exterior-painting/crack-render-repair]] for the repair side and [[villa maintenance|/services/villa-maintenance]] for ongoing upkeep. The full service is on our [[exterior painting|/services/exterior-painting]] page.",
    ],
    signs: [
      "Faded, chalky or peeling exterior paint",
      "Stains, algae or dust marks on the walls",
      "Hairline cracks in render",
      "Damp patches after rain",
      "A villa that has not been repainted for several years",
    ],
    scope: [
      { title: "Wall Inspection", text: "We inspect the walls for cracks, damp and loose paint." },
      { title: "Washing", text: "Surfaces are washed to remove dust, dirt and loose material before painting." },
      { title: "Crack and Render Repair", text: "We fill and repair the cracks and damaged render first." },
      { title: "Priming and Sealing", text: "We apply the primer and sealer where the surface needs them." },
      { title: "Weather-Resistant Coats", text: "We apply weather-resistant exterior coatings made to handle UV, heat and humidity." },
      { title: "Daylight Check", text: "We check the finish in daylight before we finish." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the villa exterior on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, agree access and equipment needs and confirm the scope and price." },
      { title: "Prepare", description: "We wash, repair and prime the surfaces." },
      { title: "Paint and Check", description: "We apply the coats and check the finish in daylight with you." },
    ],
    factors: [
      "The size and height of the villa",
      "The condition of the render and paint",
      "Repairs needed before painting",
      "Access and scaffolding or equipment needs",
      "The paint and finish chosen",
    ],
    faqs: [
      {
        question: "How often should a villa exterior be repainted?",
        answer:
          "It depends on the paint, the exposure and the condition of the walls. Fading, chalking, peeling or cracks are signs it is time. We can advise after seeing the property.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. Cracks in the villa's walls are opened, filled and sealed before any paint goes on, so the new coat does not split along them.",
      },
      {
        question: "Do you need access from inside the villa?",
        answer:
          "Usually only to the exterior. We confirm access and any scaffolding or equipment needs when we quote.",
      },
      {
        question: "What paint do you use outside?",
        answer:
          "For exteriors, we use weather-resistant coatings made to handle UV, heat and humidity. We can advise on the best finish during the quotation.",
      },
      {
        question: "How much does a villa exterior repaint cost?",
        answer:
          "It depends on the size, condition and access. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[0],
    related: ["villa-painting", "waterproofing", "villa-maintenance"],
  },
  {
    parent: "exterior-painting",
    slug: "boundary-wall-painting",
    cardTitle: "Boundary Wall Painting",
    title: "Boundary Wall Painting",
    seoTitle: "Boundary Wall Painting",
    metaDescription:
      "Boundary wall painting in Dubai: compound and villa boundary walls and gates cleaned, repaired and repainted. Free quote.",
    tagline: "Compound and boundary walls repainted",
    quickAnswer:
      "Boundary wall painting repaints compound and villa boundary walls and gates, after cleaning and repairing the surface. These walls take the full weather, so we clean, fill cracks, prime and apply weather-resistant coats, and plan access along the wall's length.",
    intro: [
      "Boundary walls are long, exposed and often neglected. Sun and sand fade the paint, rain streaks and stains appear below copings, and cracks open where the wall has moved. A tired boundary wall makes the whole property look tired from the street.",
      "We clean the wall, repair cracks and damaged render, then prime and paint with weather-resistant coats. Boundary walls, gates and parapets are part of our exterior painting. In compounds, tell us whether the wall is shared or needs approval from management. See [[villa exterior repaint|/services/exterior-painting/villa-exterior-repaint]] for the house itself and [[villa painting|/services/villa-painting]] for interiors. The full service is on our [[exterior painting|/services/exterior-painting]] page.",
    ],
    signs: [
      "Faded or peeling paint along the boundary wall",
      "Rain streaks, stains and algae below copings",
      "Cracks in the wall or render",
      "Gates that are rusting or flaking",
      "A compound wall that looks tired from the street",
    ],
    scope: [
      { title: "Wall Inspection", text: "We inspect the wall for cracks, damp and loose paint along its length." },
      { title: "Cleaning", text: "The wall is washed to remove dust, stains and algae." },
      { title: "Crack and Render Repair", text: "We repair the cracks and damaged render first." },
      { title: "Priming and Painting", text: "We prime and paint the wall with weather-resistant coats." },
      { title: "Gates and Copings", text: "Gates, copings and capping can be painted to match." },
      { title: "Daylight Check", text: "We check the finish in daylight before we finish." },
    ],
    steps: [
      { title: "Send Photos and Length", description: "Send photos of the wall and its approximate length on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, check access and approvals and confirm the price." },
      { title: "Clean, Repair and Prime", description: "We clean, repair and prime the wall." },
      { title: "Paint and Check", description: "We apply and check the coats with you." },
    ],
    factors: [
      "The length and height of the wall",
      "The condition of the render and paint",
      "Repairs needed before painting",
      "The number of gates and the metalwork",
      "Compound or management approval",
    ],
    faqs: [
      {
        question: "Can you paint boundary walls and gates?",
        answer:
          "Yes. Boundary walls, gates and parapets are part of our exterior painting.",
      },
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. Cracks and loose render on boundary walls are repaired first, because paint over a crack soon fails.",
      },
      {
        question: "Do I need approval for a compound wall?",
        answer:
          "In compounds, the wall may be shared or covered by management rules. Check, and tell us what applies.",
      },
      {
        question: "Can you match the existing wall colour?",
        answer:
          "Yes. We can match existing colours or help you choose a new one.",
      },
      {
        question: "How much does boundary wall painting cost?",
        answer:
          "It depends on the length, height and condition. We confirm the scope and price before work starts.",
      },
    ],
    image: sp[1],
    related: ["villa-painting", "painting", "waterproofing"],
  },
  {
    parent: "exterior-painting",
    slug: "balcony-parapet-painting",
    cardTitle: "Balcony & Parapet Painting",
    title: "Balcony and Parapet Painting",
    seoTitle: "Balcony & Parapet Painting",
    metaDescription:
      "Balcony and parapet painting in Dubai: balcony walls and parapets refreshed, with cracks repaired and weather-resistant coatings applied. Free quote.",
    tagline: "Balcony walls and parapets refreshed",
    quickAnswer:
      "Balcony and parapet painting refreshes the walls, parapets and ledges of balconies and terraces with weather-resistant paint. We repair cracks and damaged render first, since balcony surfaces are exposed to sun and water, and plan access for the height and the building's rules.",
    intro: [
      "Balconies and parapets are the most exposed part of a building: no shade, constant sun, rain running down the surface and, often, pooled water. Paint blisters and peels there first, and hairline cracks let water in.",
      "We inspect the surface for cracks, damp and loose paint, repair and prime, and apply weather-resistant coatings. Balcony painting on buildings may need permission from building management and access from a balcony, a cradle or a ladder, depending on the height, and we confirm this when we quote. If you suspect water is getting in, see [[waterproofing|/services/waterproofing]]. The full service is on our [[exterior painting|/services/exterior-painting]] page.",
      "Balconies in Dubai take strong sun, humidity and wind-blown sand, and in towers near the coast the salty air makes metal railings rust and paint chalk faster. We wash off salt and dust before painting, treat rust on railings and fixings, and pay extra attention to the joint between the balcony floor and wall, where water collects after rain or washing.",
    ],
    signs: [
      "Peeling, blistered or stained paint on balcony walls and parapets",
      "Cracks around the parapet or balcony slab",
      "Damp patches or streaks below the balcony",
      "Faded paint on balcony ledges",
      "Water pooling on the balcony after rain",
    ],
    scope: [
      { title: "Inspection", text: "We inspect balcony walls and parapets for cracks, damp and loose paint." },
      { title: "Cleaning", text: "We wash and prepare the surfaces before painting." },
      { title: "Crack and Render Repair", text: "We repair the cracks and damaged render first." },
      { title: "Priming and Painting", text: "We prime and paint the surfaces with weather-resistant coatings." },
      { title: "Access Planning", text: "We plan access for the height and the building's rules and permissions." },
      { title: "Water Entry Flags", text: "If we see signs of water getting in, we tell you so someone can check it." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the balconies and parapets and the building name on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, agree access and permissions and confirm the price." },
      { title: "Prepare", description: "We wash, repair and prime the surfaces." },
      { title: "Paint and Check", description: "We apply and check the coats with you." },
    ],
    factors: [
      "The number and size of balconies and parapets",
      "The condition of the render and paint",
      "Repairs or waterproofing needed",
      "Access method and the height",
      "Building permissions",
    ],
    faqs: [
      {
        question: "Can you paint balcony walls and parapets?",
        answer:
          "Yes. Balcony walls and parapets are part of our exterior painting.",
      },
      {
        question: "Do you repair cracks first?",
        answer:
          "Yes. Cracks in balcony and parapet walls are filled and sealed first, because water getting into them lifts the new paint.",
      },
      {
        question: "Will painting stop a leak?",
        answer:
          "Paint alone does not waterproof a balcony. If water is getting in, we tell you so someone can check and repair it.",
      },
      {
        question: "Do I need building permission?",
        answer:
          "Often yes for exterior work on a building. Check with building management, and we plan around it.",
      },
      {
        question: "How much does balcony and parapet painting cost?",
        answer:
          "It depends on the length of the balcony and parapet walls, how easy they are to reach and their condition. The scope and price are confirmed before work starts.",
      },
      {
        question: "Can you paint metal balcony railings?",
        answer:
          "Yes. We remove loose rust, apply a rust-inhibiting primer and finish with a paint made for metal outdoors, so the railings match the freshly painted walls.",
      },
      {
        question: "When is the best time to paint a balcony in Dubai?",
        answer:
          "The cooler months, roughly October to April, are best, because paint applied to very hot surfaces can dry too fast and fail to bond. In summer we work early in the day and on walls in shade.",
      },
    ],
    image: sp[2],
    related: ["waterproofing", "leak-detection", "apartment-painting"],
  },
  {
    parent: "exterior-painting",
    slug: "crack-render-repair",
    cardTitle: "Crack & Render Repair",
    title: "Exterior Crack Repair and Crack-Bridging Paint",
    seoTitle: "Crack Repair & Crack-Bridging Paint",
    metaDescription:
      "Exterior crack repair and crack-bridging wall paint in Dubai: cracks filled, render repaired and walls coated to resist hairline cracks. Free quote.",
    tagline: "Cracks and damaged render repaired before painting",
    quickAnswer:
      "Exterior crack repair fills cracks and repairs damaged render before painting, because paint will not hold over them, and a crack-bridging paint can then help the finish ride over new hairline cracks. We inspect the cause as far as we can, repair, prime and repaint, and tell you if cracks look like movement or water entry that needs other work.",
    intro: [
      "Exterior render cracks as the building heats, cools and settles, and hairline cracks let in water and dust, which loosen paint and can damage the wall behind. Painting over them hides them for a few weeks, then they reappear through the new paint.",
      "We inspect the cracks and the render, fill and repair them, prime the repairs and then paint. Wide, repeating or growing cracks may point to movement or moisture, and we tell you if we see signs of this so someone can check it. See [[villa exterior repaint|/services/exterior-painting/villa-exterior-repaint]] for the full repaint and [[wall repair and crack filling|/services/painting/wall-repair-crack-filling]] for interior walls. The full service is on our [[exterior painting|/services/exterior-painting]] page.",
      "Crack-bridging paint is a flexible, elastomeric exterior coating that stretches with the wall, so it keeps covering fine hairline cracks that open and close in Dubai's heat instead of splitting. Some come as a fine-texture finish, which also hides small surface marks. It does not fix wide or growing cracks, which need repairing first, but over a properly repaired wall it helps the paint stay sound for longer. Where it suits your wall, we can recommend and apply a crack-bridging system from a recognised paint manufacturer.",
    ],
    signs: [
      "Hairline cracks across exterior render",
      "Render that is hollow, loose or flaking",
      "Cracks that reappear through new paint",
      "Stains below cracks after rain",
      "Cracks at window corners and joints",
    ],
    scope: [
      { title: "Crack Inspection", text: "We inspect cracks and the render, judging whether they are cosmetic or may point to movement or water entry." },
      { title: "Cutting Back", text: "We cut loose or hollow render back to a sound edge." },
      { title: "Filling and Repair", text: "We fill and repair the cracks and damaged areas with suitable materials." },
      { title: "Priming", text: "We prime the repairs so paint takes evenly." },
      { title: "Painting", text: "Repaired areas, or the full wall, are painted with weather-resistant coatings." },
      { title: "Flagging Other Work", text: "We tell you if cracks look like they need other work before painting." },
    ],
    steps: [
      { title: "Send Photos", description: "Send photos of the cracks and damaged render on WhatsApp." },
      { title: "Inspect and Quote", description: "We inspect, tell you what we see and confirm the price." },
      { title: "Repair and Prime", description: "We repair and prime the cracks and render." },
      { title: "Paint and Check", description: "We paint and check the wall with you." },
    ],
    factors: [
      "The number, length and width of cracks",
      "The extent of damaged render",
      "Whether cracks look cosmetic or structural",
      "Access and height",
      "Whether we repaint the whole wall",
    ],
    faqs: [
      {
        question: "Do you repair cracks before painting?",
        answer:
          "Yes. We fill and repair cracks and damaged render first, because paint will not hold over them.",
      },
      {
        question: "Will the cracks come back?",
        answer:
          "Hairline cosmetic cracks can reappear if the building moves slightly. If cracks are wide or growing, we tell you, because they may need other work.",
      },
      {
        question: "Can you repair large areas of loose render?",
        answer:
          "Loose render is tapped and cut back to sound material. Small and moderate areas are repaired before painting; for large areas we assess the wall and tell you what it needs.",
      },
      {
        question: "Should the whole wall be repainted after a repair?",
        answer:
          "Usually yes, so the repairs blend in. We advise when we see the wall.",
      },
      {
        question: "How much does crack and render repair cost?",
        answer:
          "It depends on the amount and extent of the damage. We confirm the scope and price before work starts.",
      },
      {
        question: "What is crack-bridging wall paint?",
        answer:
          "It is a flexible exterior paint that stays elastic after it dries, so it can stretch over fine hairline cracks that open and close as the wall heats and cools. It does not repair cracks; wide or growing cracks still need filling and checking first.",
      },
      {
        question: "Is a fine-texture crack-bridging finish worth it in Dubai?",
        answer:
          "On walls that keep developing hairline cracks in the sun, it often is: the flexible coat covers fine cracks and the light texture hides small surface marks. On smooth, sound walls a standard exterior paint may be enough. We recommend one or the other after seeing the wall.",
      },
      {
        question: "What is the difference between fine-texture and heavy-texture crack-bridging finishes?",
        answer:
          "Both are flexible exterior coatings with a texture. A fine texture gives a smoother look and hides small marks; a heavy texture is coarser and hides more unevenness in the render. Both bridge fine hairline cracks once the wall is repaired, and we help you choose based on the wall and the look you want.",
      },
    ],
    image: sp[3],
    related: ["waterproofing", "painting", "villa-maintenance"],
  },
];
