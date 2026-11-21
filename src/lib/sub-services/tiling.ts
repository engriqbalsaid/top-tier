import type { SubServicePage } from "@/types";
import { images, workPhotos } from "@/lib/images";

const sp = images.subServices.tiling;

export const tilingSubServices: SubServicePage[] = [
  {
    parent: "tiling",
    slug: "floor-tile-installation",
    cardTitle: "Floor Tile Installation",
    title: "Floor Tile Installation",
    seoTitle: "Floor Tile Installation",
    metaDescription:
      "Floor tile installation in Dubai: surfaces levelled and prepared, tiles laid flat with even spacing and grouted, for homes, villas and offices. Free quote.",
    tagline: "Floors prepared, levelled and tiled flat with even joints",
    quickAnswer:
      "Floor tile installation is laying tiles on a prepared, level surface with the right adhesive, even spacing and a clean grouted finish. Most failures, such as lifting, hollow tiles and cracked grout, come from poor preparation, so the work starts with checking and levelling the floor, not with the first tile.",
    intro: [
      "Tiling looks like the easy part of a floor, but the result depends mostly on what is underneath. A floor that is uneven, dusty, damp or cracked will show through in the finished tiles: some lift, some sound hollow, and the lines of the grout wander. Large-format tiles, which are popular for living areas, need an especially flat surface, because they cannot hide small dips.",
      "We check the base, repair and level it where needed, and plan the layout so cuts are balanced at the edges rather than squeezed into a narrow strip at one side. We bed the tiles in adhesive with the right trowel, space them evenly and check the level as we go, then grout and clean. We keep the floor clear until the adhesive and grout have cured. Our [[tiling service|/services/tiling]] covers wall and floor work, and wet rooms need [[bathroom waterproofing|/services/waterproofing/bathroom-and-wet-area-waterproofing]] before tiling. For later repairs, see [[tile replacement and repair|/services/tiling/tile-replacement-and-repair]].",
    ],
    signs: [
      "Old floor tiles are cracked, loose, hollow-sounding or badly stained",
      "You are renovating and want new flooring in a kitchen, living area or bathroom",
      "A new villa, apartment or office floor needs tiling",
      "The floor is uneven and needs levelling before new tiles",
      "A balcony or outdoor floor needs retiling",
    ],
    scope: [
      { title: "Checking and Preparing the Base", text: "We check the floor for level, cracks, damp and dust, and repair or clean it so the tiles have a sound surface." },
      { title: "Levelling", text: "We level uneven floors where needed, because tiles, especially large ones, show every dip." },
      { title: "Layout Planning", text: "We plan the layout so cut tiles sit sensibly at the edges and joints line up with doors and fixed features." },
      { title: "Laying With the Right Adhesive", text: "We lay the tiles in a suitable adhesive with the correct trowel, so they are fully bedded and not hollow." },
      { title: "Spacing and Level Checks", text: "We use spacers and check levels throughout, not just at the end, so joints and levels stay consistent." },
      { title: "Grouting and Cleaning", text: "Once the adhesive has set, we grout the joints, clean the tiles and protect the floor while it cures." },
    ],
    steps: [
      { title: "Tell Us About the Floor", description: "Send photos of the floor and the tiles you have chosen, and say the room size and what is under the tiles now." },
      { title: "Check and Quote", description: "We check the base and levels, agree the layout and confirm the price before starting." },
      { title: "Prepare and Lay", description: "We prepare and level the base, then bed, space and check the tiles as they go down." },
      { title: "Grout, Clean and Protect", description: "We grout the joints, clean the floor and keep it clear while the adhesive and grout cure." },
    ],
    factors: [
      "The area and the tile size and type",
      "Whether we must remove the old tiles and repair or level the base",
      "The layout, such as diagonal or patterned, and the number of cuts",
      "Whether the floor is a wet area needing waterproofing first",
      "How much grout and finishing work is needed at edges, skirting and thresholds",
    ],
    faqs: [
      {
        question: "Can new tiles be laid over old tiles?",
        answer:
          "Sometimes, if the old tiles are sound, flat and firmly fixed. Often it is better to remove them. We check the floor and tell you which option suits.",
      },
      {
        question: "Why do some tiles sound hollow?",
        answer:
          "The adhesive may not have fully supported them, or the base was uneven or dusty. Hollow tiles tend to crack or lift, and we can repair them. See [[tile replacement and repair|/services/tiling/tile-replacement-and-repair]].",
      },
      {
        question: "Do large-format tiles need a flatter floor?",
        answer:
          "Yes. Large tiles cannot follow dips in the floor, so the base must be flat, and we level it where needed.",
      },
      {
        question: "How long before I can walk on the new floor?",
        answer:
          "It depends on the adhesive and grout used. We tell you how long to keep the floor clear before we start and when we finish.",
      },
      {
        question: "Do you supply the tiles?",
        answer:
          "We can fit tiles you have chosen. We confirm what is included in the quote before work starts.",
      },
    ],
    image: sp[0],
    contentImage: workPhotos.seaViewLounge,
    related: ["waterproofing", "renovation-fit-out", "villa-maintenance"],
  },
  {
    parent: "tiling",
    slug: "wall-tiling",
    cardTitle: "Wall Tiling",
    title: "Wall Tiling",
    seoTitle: "Wall Tiling",
    metaDescription:
      "Wall tiling in Dubai: bathroom, kitchen and feature walls tiled with straight lines, even joints and neat edges and corners. Free quote.",
    tagline: "Bathroom, kitchen and feature walls tiled with straight lines and tidy edges",
    quickAnswer:
      "Wall tiling is fixing tiles to a wall in bathrooms, kitchens or feature areas. A good wall tile job starts from a flat, sound wall and a plan for the first row, because every later row follows it. Careful setting out, even spacing and neat cuts at corners and fittings are what make it look right.",
    intro: [
      "Wall tiles are on show at eye level, so mistakes are easy to see: crooked lines, uneven joints, awkward slivers of tile at a corner and cuts that do not meet a fitting neatly. Most of these trace back to the start. If the first row is not level and the layout is not planned, the error carries up the whole wall.",
      "We check the wall for flatness and soundness, plan the layout so cut tiles are balanced and corners land well, fix the first row level, then build up with the right adhesive and spacers. We cut carefully around sockets, pipes and niches, and finish edges with trims where needed. In bathrooms and showers, the wall needs waterproofing behind the tiles; see [[bathroom and wet area waterproofing|/services/waterproofing/bathroom-and-wet-area-waterproofing]]. Our [[tiling service|/services/tiling]] covers the wider range, and we finish the joints as described in [[grouting and re-grouting|/services/tiling/grouting-and-re-grouting]].",
    ],
    signs: [
      "Old wall tiles are cracked, loose, stained or dated",
      "You are renovating a bathroom or kitchen and want new wall tiles",
      "A splashback or feature wall needs tiling",
      "Tiles sound hollow or are coming away from the wall",
      "Walls in a wet area show mould behind or between tiles",
    ],
    scope: [
      { title: "Wall Preparation", text: "The wall is checked for flatness, dust and damp, and repaired or primed so tiles bond properly." },
      { title: "Layout and Setting Out", text: "We plan the layout and fix the first row level, so straight lines carry up the whole wall and cuts land in sensible places." },
      { title: "Fixing the Tiles", text: "Tiles are bedded in suitable adhesive and spaced evenly, with checks for level and plumb as work goes up." },
      { title: "Cuts Around Fittings", text: "We make neat cuts around sockets, pipes, niches and windows so the tiles meet the fittings cleanly." },
      { title: "Edges and Corners", text: "External corners and edges are finished with trims or neat mitres where needed." },
      { title: "Grouting and Cleaning", text: "We grout the joints, clean the tiles and apply sealant at changes of plane and around fittings." },
    ],
    steps: [
      { title: "Share the Wall Details", description: "Send photos of the wall and the tiles chosen, and the dimensions, plus any niches, windows or fittings." },
      { title: "Check and Agree the Layout", description: "We check the wall, plan the layout and first row, and confirm the price before starting." },
      { title: "Tile Row by Row", description: "We fix the tiles row by row with spacers, checking level and plumb, with careful cuts at fittings." },
      { title: "Grout, Seal and Clean", description: "We grout the joints, apply sealant where needed and clean the tiles." },
    ],
    factors: [
      "The wall area and tile size",
      "Whether we must remove the old tiles and repair the wall",
      "The number of cuts, niches, windows and fittings",
      "Whether the wall needs waterproofing behind the tiles",
      "The pattern, such as brick-bond, herringbone or large format",
    ],
    faqs: [
      {
        question: "Can new wall tiles go over old ones?",
        answer:
          "Sometimes, if the old tiles are sound and flat, but it adds thickness and can cause problems around fittings. We check and advise.",
      },
      {
        question: "Why are my wall tiles falling off?",
        answer:
          "Common causes are poor adhesion, damp behind the tiles or movement in the wall. We find the cause before re-fixing.",
      },
      {
        question: "Do shower walls need waterproofing?",
        answer:
          "Yes. Tiles and grout alone do not stop water, so you need a membrane behind the tiles. See [[bathroom and wet area waterproofing|/services/waterproofing/bathroom-and-wet-area-waterproofing]].",
      },
      {
        question: "Can you tile around niches and windows?",
        answer:
          "Yes. We plan the layout around them and cut tiles carefully so the lines stay straight and neat.",
      },
      {
        question: "How is wall tiling priced?",
        answer:
          "Mainly by area, tile type and the amount of cutting and preparation. We confirm the price before starting.",
      },
    ],
    image: sp[1],
    contentImage: workPhotos.stoneBath,
    related: ["waterproofing", "renovation-fit-out", "painting"],
  },
  {
    parent: "tiling",
    slug: "grouting-and-re-grouting",
    cardTitle: "Grouting & Re-Grouting",
    title: "Grouting and Re-Grouting",
    seoTitle: "Grouting & Re-Grouting",
    metaDescription:
      "Grouting and re-grouting in Dubai: old, cracked or mouldy grout removed and joints refilled for a clean finish and better water resistance. Free quote.",
    tagline: "Tired, cracked or mouldy grout removed and renewed",
    quickAnswer:
      "Grouting is filling the joints between tiles, and re-grouting is removing old, cracked, stained or mouldy grout and replacing it. Fresh grout makes tiles look cleaner, helps keep water out of the joints and holds the edges of the tiles in place. It is often the quickest way to refresh a tiled bathroom or kitchen.",
    intro: [
      "Grout is the part of a tiled surface that wears first. It cracks, shrinks, crumbles, stains and, in damp rooms, collects mould. Once grout fails, water can reach the adhesive and the surface beneath, which is how small problems turn into loose tiles and leaks. Cleaning grout helps for a while; when it has gone dark, cracked or soft, replacing it works better.",
      "In re-grouting we remove the old grout from the joints to a suitable depth, clean the joints, and fill them with new grout, then clean the tile faces and let it cure. We choose a grout colour that suits the tiles, and where a joint meets a corner, a bath or a fitting, we use a flexible sealant instead, because rigid grout cracks at movement joints. Re-grouting is part of our [[tiling service|/services/tiling]], and if tiles themselves are loose or broken, see [[tile replacement and repair|/services/tiling/tile-replacement-and-repair]]. In showers, a leak may need more than new grout; see [[bathroom leak investigation|/services/leak-detection/bathroom-leak-investigation]].",
    ],
    signs: [
      "Grout is cracked, crumbling or missing in places",
      "Grout lines are dark, stained or mouldy and cleaning no longer helps",
      "Water seeps through joints in a shower or around a bath",
      "Tiles are loose at the edges next to failing grout",
      "You want to refresh the look of a tiled floor or wall without retiling",
    ],
    scope: [
      { title: "Removing Old Grout", text: "We cut the old grout out of the joints to a suitable depth, so the new grout has something solid to bond to." },
      { title: "Cleaning the Joints", text: "We clean the joints of dust and debris, since new grout will not hold on a dirty joint." },
      { title: "Applying New Grout", text: "We fill the joints completely with new grout suited to the tile and the area, wet or dry." },
      { title: "Colour Matching", text: "We choose a grout colour that suits the tiles, or discuss a change of colour if you want a fresh look." },
      { title: "Flexible Sealant at Movement Joints", text: "Corners, edges and changes of plane get a flexible sealant, not rigid grout, so they can move without cracking." },
      { title: "Cleaning and Curing", text: "We clean the tile faces after grouting and leave the area to cure before use." },
    ],
    steps: [
      { title: "Show Us the Grout", description: "Send photos of the grout and tiles, and say which areas and how large, plus any leaks or loose tiles." },
      { title: "Check the Tiles and Joints", description: "We check for loose tiles and water problems behind the grout, and confirm the price before starting." },
      { title: "Remove and Refill", description: "We remove the old grout, clean the joints, then apply new grout and sealant." },
      { title: "Clean and Cure", description: "We clean the tiles and leave the area to cure, with advice on when you can use it." },
    ],
    factors: [
      "The area and the number and width of joints",
      "How hard and deep the old grout is",
      "Whether tiles are loose or damaged and need attention too",
      "The type of grout needed for the area, such as for showers or floors",
      "Whether sealant is needed at corners and around fittings",
    ],
    faqs: [
      {
        question: "When should grout be replaced?",
        answer:
          "When it is cracked, crumbling, missing or stained beyond cleaning, or when water gets through the joints. Mould that keeps returning is another sign.",
      },
      {
        question: "Can I just clean mouldy grout?",
        answer:
          "Cleaning can help while the grout is sound. If it is porous, cracked or deeply stained, new grout lasts better.",
      },
      {
        question: "Will re-grouting stop a shower leak?",
        answer:
          "It can, if the grout is where water gets through. If the leak comes from a failed membrane or a fitting, new grout will not fix it. See [[bathroom leak investigation|/services/leak-detection/bathroom-leak-investigation]].",
      },
      {
        question: "Can you change the grout colour?",
        answer:
          "Yes. Re-grouting is a chance to refresh the look. We discuss colour options with the tiles in mind.",
      },
      {
        question: "How long before I can use the shower after re-grouting?",
        answer:
          "Grout and sealant need time to cure. We tell you how long to wait once we finish.",
      },
    ],
    image: sp[2],
    contentImage: workPhotos.tileFloorGrout,
    related: ["waterproofing", "leak-detection", "apartment-maintenance"],
  },
  {
    parent: "tiling",
    slug: "tile-replacement-and-repair",
    cardTitle: "Tile Replacement & Repair",
    title: "Tile Replacement and Repair",
    seoTitle: "Tile Replacement & Repair",
    metaDescription:
      "Tile replacement and repair in Dubai: cracked, loose or hollow tiles removed and replaced individually, with grout matched where possible. Free quote.",
    tagline: "Cracked, loose or hollow tiles replaced without redoing the floor",
    quickAnswer:
      "Tile replacement and repair removes individual cracked, chipped, loose or hollow tiles and fixes new ones in their place. Done carefully, we take out only the damaged tiles and leave the surrounding ones in place, then bed, level and grout the replacement to blend in as closely as possible.",
    intro: [
      "A single cracked tile can spoil a whole floor, but you rarely need to redo the floor. If the damage is limited to a few tiles, we can cut them out and replace them. The skill lies in doing it without cracking the neighbours: we break out the old tile piece by piece, clean off the old adhesive, check the base and bed the new tile flush with the others.",
      "The main challenge is finding a matching tile. If you have spare tiles from the original job, use them. If not, we help look for the closest available match, or suggest a neat way to blend a different one. Before replacing, we find out why the tile failed: a hollow sound, a loose group of tiles or a repeating crack can mean a bigger problem underneath, such as movement, damp or a failed waterproofing layer. See [[floor tile installation|/services/tiling/floor-tile-installation]] if a larger area needs retiling, and [[grouting and re-grouting|/services/tiling/grouting-and-re-grouting]] for the joints. Our main [[tiling service|/services/tiling]] page covers all tiling work.",
    ],
    signs: [
      "A tile is cracked, chipped or broken",
      "Tiles sound hollow when tapped or move underfoot",
      "Tiles have lifted, tented or come away from the surface",
      "Damage from a dropped item, a leak or movement affects a few tiles",
      "Plumbing or electrical work damaged a floor",
    ],
    scope: [
      { title: "Finding the Cause", text: "We check why the tile failed, whether it was an impact, movement, damp or poor adhesion, before replacing it." },
      { title: "Careful Removal", text: "We cut and break out the damaged tile piece by piece, so we don't harm the neighbouring tiles or the base." },
      { title: "Base Cleaning and Repair", text: "We clean off the old adhesive and repair and level the base so the new tile sits flush." },
      { title: "Matching the Tile", text: "We use your spare tile or help find the closest match, and discuss options if an exact match is not available." },
      { title: "Bedding and Levelling", text: "We bed the new tile fully in adhesive and level it with its neighbours." },
      { title: "Grouting and Cleaning", text: "We grout the joints, colour-matched as closely as possible, and clean the area." },
    ],
    steps: [
      { title: "Show Us the Damage", description: "Send photos of the damaged tiles and a close-up of one, and say if you have any spare tiles." },
      { title: "Check the Cause and Match", description: "We check why the tiles failed and how to match them, and confirm the price before starting." },
      { title: "Remove and Replace", description: "We remove damaged tiles carefully, then bed and level the replacements with the surrounding tiles." },
      { title: "Grout and Finish", description: "We grout and clean the joints, and explain when you can walk on the area." },
    ],
    factors: [
      "The number and location of the tiles we are replacing",
      "Whether an exact match is available",
      "Whether the base needs repair or the cause is damp or movement",
      "The tile type, such as porcelain, ceramic or stone",
      "Whether grout or sealant also needs refreshing nearby",
    ],
    faqs: [
      {
        question: "Can one cracked tile be replaced without damaging the rest?",
        answer:
          "Yes, with care. We break out the damaged tile piece by piece and leave the neighbouring tiles in place.",
      },
      {
        question: "What if I do not have a spare tile?",
        answer:
          "We help look for a close match, or suggest a neat alternative. An exact match is not always available, especially for older tiles.",
      },
      {
        question: "Why are my tiles hollow or lifting?",
        answer:
          "The adhesive may not have supported them, or damp or movement may be affecting the floor. We find the cause before replacing, so the problem does not return.",
      },
      {
        question: "Will the new tile look different from the old ones?",
        answer:
          "It can, if the tile batch or age differs. We match as closely as we can and discuss any difference with you beforehand.",
      },
      {
        question: "Do you repair tiles after a leak?",
        answer:
          "Yes, once someone has found and fixed the leak and the area is dry. See [[leak detection|/services/leak-detection]] if you don't know the cause yet.",
      },
    ],
    image: sp[3],
    related: ["leak-detection", "waterproofing", "apartment-maintenance"],
  },
];
