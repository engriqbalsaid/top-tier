// Curated, verified Unsplash photography used across the site.
// Centralized here so image sourcing is consistent and easy to swap for
// the client's own photography later.

function unsplash(id: string, w = 1600, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

// Self-hosted painting photography with SEO-friendly filenames. Alt text is
// looked up by src (see imageAlts) wherever the image is rendered.
const paintingPhotos = {
  beforeAfter: "/images/painting/painting-before-after-apartment-dubai.jpg",
  apartmentWall: "/images/painting/apartment-wall-painting-high-rise-dubai.jpg",
  moveOut: "/images/painting/move-out-painting-empty-apartment-dubai.jpg",
  villaExterior: "/images/painting/villa-exterior-painting-dubai.jpg",
  villaCeiling: "/images/painting/villa-ceiling-painting-double-height-dubai.jpg",
  exteriorPlastering: "/images/painting/exterior-wall-plastering-painting-dubai.jpg",
  villaHallway: "/images/painting/villa-hallway-staircase-painting-dubai.jpg",
  luxuryVilla: "/images/painting/luxury-villa-repainting-dubai.jpg",
  furnitureProtection: "/images/painting/interior-painting-furniture-protection-dubai.jpg",
  crackRepair: "/images/painting/wall-crack-repair-before-painting-dubai.jpg",
  luxuryLivingRoom: "/images/painting/luxury-living-room-painting-dubai.jpg",
  boundaryWall: "/images/painting/villa-boundary-wall-painting-dubai.jpg",
  doorFrame: "/images/painting/door-frame-painting-dubai.jpg",
  wallSanding: "/images/painting/wall-sanding-surface-preparation-dubai.jpg",
  // Original illustrative images (generated), used as page heroes only.
  apartmentRoom: "/images/painting/apartment-painting-living-room-dubai.jpg",
  villaRoom: "/images/painting/villa-painting-living-room-dubai.jpg",
  doorWhite: "/images/painting/door-painting-white-door-frame-dubai.jpg",
  moveOutRoom: "/images/painting/move-out-painting-empty-room-dubai.jpg",
  commercialSpace: "/images/painting/commercial-painting-office-space-dubai.jpg",
};

export const imageAlts: Record<string, string> = {
  [paintingPhotos.beforeAfter]: "Apartment living room before and after repainting and flooring refresh in Dubai",
  [paintingPhotos.apartmentWall]: "Painter rolling white paint on an apartment wall in a high-rise in Dubai",
  [paintingPhotos.moveOut]: "Freshly painted empty apartment room after move-out painting in Dubai",
  [paintingPhotos.villaExterior]: "Villa exterior painting in Dubai with a fresh beige and white finish",
  [paintingPhotos.villaCeiling]: "Painter repainting a double-height villa wall and ceiling in Dubai with furniture covered",
  [paintingPhotos.exteriorPlastering]: "Painter smoothing and preparing an exterior villa wall before painting in Dubai",
  [paintingPhotos.villaHallway]: "Freshly painted villa hallway and staircase in Dubai",
  [paintingPhotos.luxuryVilla]: "Luxury villa in Dubai after exterior repainting",
  [paintingPhotos.furnitureProtection]: "Dubai painter repainting a living room wall with furniture and floors protected",
  [paintingPhotos.crackRepair]: "Painter filling and repairing a cracked exterior wall before repainting in Dubai",
  [paintingPhotos.luxuryLivingRoom]: "Luxury villa living room with a freshly painted finish in Dubai",
  [paintingPhotos.boundaryWall]: "Painter painting a villa boundary wall in Dubai",
  [paintingPhotos.doorFrame]: "Painter brushing a door frame with masking tape for a clean edge in Dubai",
  [paintingPhotos.wallSanding]: "Painter sanding a filled wall for smooth surface preparation before painting",
  [paintingPhotos.apartmentRoom]: "Dubai apartment living room with furniture covered and one wall half painted during a repaint",
  [paintingPhotos.villaRoom]: "Spacious villa living room in Dubai prepared for painting, with covered furniture and a ladder",
  [paintingPhotos.doorWhite]: "Freshly painted white interior door and frame with a paint can on a drop cloth",
  [paintingPhotos.moveOutRoom]: "Empty, freshly painted apartment room ready for handover after move-out painting",
  [paintingPhotos.commercialSpace]: "Large commercial space prepared for painting, with covered floors, a scaffold tower and roller poles",
};

export const images = {
  // Self-hosted (not proxied through Unsplash) since it's the largest-impact
  // LCP image on the site's most-visited page.
  paintingHero: paintingPhotos.apartmentWall,
  heroHome: "/images/hero/home.jpg",
  aboutVilla: unsplash("photo-1735320859351-61dd67be547e", 1600),
  aboutTools: unsplash("photo-1585569695919-db237e7cc455", 1400),
  maintenanceContracts: unsplash("photo-1637747019989-fec01a8d70fa", 1600),
  emergencyCta: unsplash("photo-1652707228067-25672fa0b082", 1800),

  // One representative photo per Dubai area, used as the hero background on
  // every service+area page for that area. Areas without a specific photo
  // available share a fitting villa/apartment-style photo with similar areas.
  areas: {
    "downtown-dubai": "/images/dubai/burj-khalifa-fountain.jpg",
    "dubai-marina": "/images/dubai/marina.jpg",
    "jumeirah-beach-residence": "/images/dubai/jbr.jpg",
    "business-bay": "/images/dubai/business-bay.jpg",
    "jumeirah-village-circle": "/images/dubai/apartment-generic.jpg",
    "arabian-ranches": "/images/dubai/villa-generic.jpg",
    "dubai-hills-estate": "/images/dubai/villa-golf.jpg",
    "al-barsha": "/images/dubai/villa-golf.jpg",
    mirdif: "/images/dubai/villa-generic.jpg",
    "jumeirah-lake-towers": "/images/dubai/lake-towers.jpg",
    "the-springs-and-the-meadows": "/images/dubai/villa-generic.jpg",
    "emirates-hills": "/images/dubai/villa-golf.jpg",
    "dubai-silicon-oasis": "/images/dubai/apartment-generic.jpg",
    "palm-jumeirah": "/images/dubai/atlantis-palm.jpg",
    "al-barari": "/images/dubai/villa-generic.jpg",
    "motor-city": "/images/dubai/apartment-generic.jpg",
    "damac-hills": "/images/dubai/villa-golf.jpg",
    "international-city": "/images/dubai/apartment-generic.jpg",
    jumeirah: "/images/dubai/villa-generic.jpg",
    deira: "/images/dubai/apartment-generic.jpg",
    "bur-dubai": "/images/dubai/apartment-generic.jpg",
  } as Record<string, string>,

  dubaiLandmarks: [
    { src: "/images/dubai/burj-khalifa-fountain.jpg", alt: "Burj Khalifa and the Dubai Fountain at night" },
    { src: "/images/dubai/atlantis-palm.jpg", alt: "Atlantis The Palm and Palm Jumeirah at dusk" },
    { src: "/images/dubai/museum-of-the-future.jpg", alt: "Museum of the Future beside the Dubai skyline" },
    { src: "/images/dubai/desert-skyline.jpg", alt: "Dubai desert dunes with the city skyline in the distance" },
  ],

  // Self-hosted — these are the LCP (priority) image on every service page,
  // so avoiding the Unsplash proxy round-trip matters a lot here.
  services: {
    "ac-maintenance-repair": "/images/services/ac-maintenance-repair.jpg",
    electrical: "/images/services/electrical.jpg",
    plumbing: "/images/services/plumbing.jpg",
    painting: "/images/services/painting.jpg",
    carpentry: "/images/services/carpentry.jpg",
    "water-heater": "/images/water-heater/hero.jpg",
    waterproofing: "/images/services/waterproofing.jpg",
    tiling: "/images/services/tiling.jpg",
    "gypsum-false-ceiling": "/images/services/gypsum-false-ceiling.jpg",
    "renovation-fit-out": "/images/services/renovation-fit-out.jpg",
    "villa-maintenance": "/images/services/villa-maintenance.jpg",
    "apartment-maintenance": "/images/services/apartment-maintenance.jpg",
    "commercial-maintenance": "/images/services/commercial-maintenance.jpg",
    "ac-duct-cleaning": unsplash("photo-1574334292321-4844f63aefef"),
    "water-tank-cleaning": unsplash("photo-1778178933409-705e5a5c6a48"),
    "swimming-pool-maintenance": unsplash("photo-1774109556498-652c0458d4af"),
    "ac-cleaning": unsplash("photo-1744123146393-4b5438a5d98f"),
    "ac-installation": unsplash("photo-1759772238012-9d5ad59ae637"),
    "leak-detection": unsplash("photo-1538474705339-e87de81450e8"),
    "drain-cleaning": unsplash("photo-1693907986952-3cd372e4c9d8"),
    "furniture-assembly": unsplash("photo-1611021061285-16c871740efa"),
    "move-in-move-out-maintenance": paintingPhotos.moveOut,
    "holiday-home-maintenance": unsplash("photo-1600210491369-e753d80a41f3"),
    "emergency-maintenance": unsplash("photo-1621905251189-08b45d6a269e"),
    "pest-control": unsplash("photo-1564078516393-cf04bd966897"),
    "deep-cleaning": unsplash("photo-1616137148650-4aa14651e02b"),
    "sofa-carpet-cleaning": unsplash("photo-1630699144035-c0f6311ec482"),
    "locksmith": unsplash("photo-1561297331-a9c00b9c2c44"),
    "appliance-repair": unsplash("photo-1615774925655-a0e97fc85c14"),
    "curtains-blinds": unsplash("photo-1600210491369-e753d80a41f3"),
    "cctv-installation": unsplash("photo-1758101755915-462eddc23f57"),
    "aluminium-glass": unsplash("photo-1631193816258-28b44b21e78b"),
    "studio-painting": paintingPhotos.beforeAfter,
    "office-painting": paintingPhotos.villaHallway,
    "commercial-painting": paintingPhotos.commercialSpace,
    "spray-painting": paintingPhotos.boundaryWall,
    "industrial-painting": paintingPhotos.crackRepair,
    "exterior-painting": paintingPhotos.villaExterior,
    "door-painting": paintingPhotos.doorWhite,
    "apartment-painting": paintingPhotos.apartmentRoom,
    "villa-painting": paintingPhotos.villaRoom,
    "wall-painting": paintingPhotos.wallSanding,
    "move-out-painting": paintingPhotos.moveOutRoom,
  } as Record<string, string>,

  projects: {
    villa: unsplash("photo-1640877268187-2fa6b2ed7a5f"),
    apartment: unsplash("photo-1722502831726-6cea3afa8ced"),
    painting: unsplash("photo-1652829069834-2c05031199c5"),
    ac: unsplash("photo-1668602824628-35426cb70003"),
    plumbing: unsplash("photo-1676210134188-4c05dd172f89"),
    electrical: unsplash("photo-1635335874521-7987db781153"),
    renovation: unsplash("photo-1517581177682-a085bb7ffb15"),
    waterproofing: unsplash("photo-1674485169641-bcb2bf6f1df9"),
  },

  // Additional distinct photography for each service's "sub-services" grid.
  // Every URL below was individually opened and visually verified as
  // genuinely on-topic before use (the raw category searches this project
  // pulled from mixed in a fair number of unrelated results).
  subServices: {
    "ac-maintenance-repair": [
      unsplash("photo-1698479603408-1a66a6d9e80f"),
      unsplash("photo-1744123146393-4b5438a5d98f"),
      unsplash("photo-1759772238012-9d5ad59ae637"),
      unsplash("photo-1705579604902-eb832f58bf85"),
    ],
    electrical: [
      unsplash("photo-1615774925655-a0e97fc85c14"),
      unsplash("photo-1621905251189-08b45d6a269e"),
      unsplash("photo-1758101755915-462eddc23f57"),
      unsplash("photo-1621905252507-b35492cc74b4"),
    ],
    plumbing: [
      unsplash("photo-1676210133055-eab6ef033ce3"),
      unsplash("photo-1538474705339-e87de81450e8"),
      unsplash("photo-1693907986952-3cd372e4c9d8"),
      unsplash("photo-1545193329-4a052e14eb8f"),
    ],
    painting: [
      paintingPhotos.furnitureProtection,
      paintingPhotos.villaExterior,
      paintingPhotos.villaCeiling,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.moveOut,
      paintingPhotos.boundaryWall,
      paintingPhotos.doorFrame,
      paintingPhotos.crackRepair,
    ],
    carpentry: [
      unsplash("photo-1659930087003-2d64e33181f7"),
      unsplash("photo-1544164560-adac3045edb2"),
      unsplash("photo-1561297331-a9c00b9c2c44"),
      unsplash("photo-1611021061285-16c871740efa"),
    ],
    "water-heater": [
      "/images/water-heater/installation.jpg",
      "/images/water-heater/repair.jpg",
      "/images/water-heater/thermostat.jpg",
      "/images/water-heater/maintenance.jpg",
    ],
    waterproofing: [
      unsplash("photo-1674485169641-bcb2bf6f1df9"),
      unsplash("photo-1563174499-c1a4e1aa55ee"),
      unsplash("photo-1645931468709-1d6b65004c2f"),
      unsplash("photo-1669295359711-6c0c464ce3e8"),
    ],
    tiling: [
      unsplash("photo-1522061541612-28ef361a3045"),
      unsplash("photo-1708919268837-2b4857323447"),
      unsplash("photo-1506367797262-92b157df3c61"),
      unsplash("photo-1560005627-c96e0aeb6eaa"),
    ],
    "gypsum-false-ceiling": [
      unsplash("photo-1627383838166-6e697cd673c3"),
      unsplash("photo-1711107796112-e5b4fe9aa075"),
      unsplash("photo-1660492039236-4e660d5a1a14"),
      unsplash("photo-1705909944158-5325de9bb3a7"),
    ],
    "ac-duct-cleaning": [
      unsplash("photo-1780590105333-11af9647816d"),
      unsplash("photo-1770816306659-adcf99a11aeb"),
      unsplash("photo-1786840671711-bdabee8634cf"),
      unsplash("photo-1645533922376-d459bb0d01df"),
    ],
    "water-tank-cleaning": [
      unsplash("photo-1783971982815-35b01296818c"),
      unsplash("photo-1787672358293-7d58b1fc2d6c"),
      unsplash("photo-1787672357817-0840af8debbf"),
      unsplash("photo-1780590098621-02afa2e41504"),
    ],
    "swimming-pool-maintenance": [
      unsplash("photo-1600707605368-0eda2534e923"),
      unsplash("photo-1742353980377-b8e42932c590"),
      unsplash("photo-1693463735697-73df1f35930d"),
      unsplash("photo-1784407379809-79d04ed0bfff"),
    ],
    "renovation-fit-out": [
      unsplash("photo-1631193816258-28b44b21e78b"),
      unsplash("photo-1718220216044-006f43e3a9b1"),
      unsplash("photo-1577412647305-991150c7d163"),
      unsplash("photo-1595846265893-f433f6cca81d"),
    ],
    "villa-maintenance": [
      unsplash("photo-1691439283882-b1b27c1d321b"),
      unsplash("photo-1688282368745-3039addd2088"),
      unsplash("photo-1782720829237-ec146b0afe0a"),
      unsplash("photo-1696880443820-3bc2838a0be0"),
    ],
    "apartment-maintenance": [
      unsplash("photo-1564078516393-cf04bd966897"),
      unsplash("photo-1600210491369-e753d80a41f3"),
      unsplash("photo-1630699144035-c0f6311ec482"),
      unsplash("photo-1616137148650-4aa14651e02b"),
    ],
    "commercial-maintenance": [
      unsplash("photo-1556761175-4b46a572b786"),
      unsplash("photo-1497215842964-222b430dc094"),
      unsplash("photo-1559136555-9303baea8ebd"),
      unsplash("photo-1716703373229-b0e43de7dd5c"),
    ],
    "ac-cleaning": [
      unsplash("photo-1698479603408-1a66a6d9e80f"),
      unsplash("photo-1705579604902-eb832f58bf85"),
      unsplash("photo-1780590105333-11af9647816d"),
      unsplash("photo-1770816306659-adcf99a11aeb"),
    ],
    "ac-installation": [
      unsplash("photo-1698479603408-1a66a6d9e80f"),
      unsplash("photo-1744123146393-4b5438a5d98f"),
      unsplash("photo-1705579604902-eb832f58bf85"),
      unsplash("photo-1621905252507-b35492cc74b4"),
    ],
    "leak-detection": [
      unsplash("photo-1676210133055-eab6ef033ce3"),
      unsplash("photo-1545193329-4a052e14eb8f"),
      unsplash("photo-1674485169641-bcb2bf6f1df9"),
      unsplash("photo-1563174499-c1a4e1aa55ee"),
    ],
    "drain-cleaning": [
      unsplash("photo-1676210133055-eab6ef033ce3"),
      unsplash("photo-1538474705339-e87de81450e8"),
      unsplash("photo-1545193329-4a052e14eb8f"),
      unsplash("photo-1676210134188-4c05dd172f89"),
    ],
    "furniture-assembly": [
      unsplash("photo-1659930087003-2d64e33181f7"),
      unsplash("photo-1544164560-adac3045edb2"),
      unsplash("photo-1561297331-a9c00b9c2c44"),
      unsplash("photo-1630699144035-c0f6311ec482"),
    ],
    "move-in-move-out-maintenance": [
      paintingPhotos.moveOut,
      paintingPhotos.beforeAfter,
      unsplash("photo-1630699144035-c0f6311ec482"),
      unsplash("photo-1616137148650-4aa14651e02b"),
    ],
    "holiday-home-maintenance": [
      unsplash("photo-1564078516393-cf04bd966897"),
      unsplash("photo-1600210491369-e753d80a41f3"),
      unsplash("photo-1698479603408-1a66a6d9e80f"),
      unsplash("photo-1691439283882-b1b27c1d321b"),
    ],
    "emergency-maintenance": [
      unsplash("photo-1621905251189-08b45d6a269e"),
      unsplash("photo-1676210133055-eab6ef033ce3"),
      unsplash("photo-1698479603408-1a66a6d9e80f"),
      unsplash("photo-1758101755915-462eddc23f57"),
    ],
    "pest-control": [
      unsplash("photo-1564078516393-cf04bd966897"),
      unsplash("photo-1616137148650-4aa14651e02b"),
      unsplash("photo-1688282368745-3039addd2088"),
      unsplash("photo-1556761175-4b46a572b786"),
    ],
    "deep-cleaning": [
      unsplash("photo-1616137148650-4aa14651e02b"),
      unsplash("photo-1630699144035-c0f6311ec482"),
      unsplash("photo-1564078516393-cf04bd966897"),
      unsplash("photo-1691439283882-b1b27c1d321b"),
    ],
    "sofa-carpet-cleaning": [
      unsplash("photo-1630699144035-c0f6311ec482"),
      unsplash("photo-1600210491369-e753d80a41f3"),
      unsplash("photo-1616137148650-4aa14651e02b"),
      unsplash("photo-1564078516393-cf04bd966897"),
    ],
    "locksmith": [
      unsplash("photo-1561297331-a9c00b9c2c44"),
      unsplash("photo-1659930087003-2d64e33181f7"),
      unsplash("photo-1544164560-adac3045edb2"),
      unsplash("photo-1611021061285-16c871740efa"),
    ],
    "appliance-repair": [
      unsplash("photo-1615774925655-a0e97fc85c14"),
      unsplash("photo-1621905251189-08b45d6a269e"),
      unsplash("photo-1676210133055-eab6ef033ce3"),
      unsplash("photo-1621905252507-b35492cc74b4"),
    ],
    "curtains-blinds": [
      unsplash("photo-1600210491369-e753d80a41f3"),
      unsplash("photo-1630699144035-c0f6311ec482"),
      unsplash("photo-1564078516393-cf04bd966897"),
      unsplash("photo-1616137148650-4aa14651e02b"),
    ],
    "cctv-installation": [
      unsplash("photo-1758101755915-462eddc23f57"),
      unsplash("photo-1621905251189-08b45d6a269e"),
      unsplash("photo-1615774925655-a0e97fc85c14"),
      unsplash("photo-1621905252507-b35492cc74b4"),
    ],
    "aluminium-glass": [
      unsplash("photo-1631193816258-28b44b21e78b"),
      unsplash("photo-1718220216044-006f43e3a9b1"),
      unsplash("photo-1577412647305-991150c7d163"),
      unsplash("photo-1595846265893-f433f6cca81d"),
    ],
    "studio-painting": [
      paintingPhotos.moveOut,
      paintingPhotos.furnitureProtection,
      paintingPhotos.wallSanding,
      paintingPhotos.luxuryLivingRoom,
    ],
    "office-painting": [
      paintingPhotos.apartmentWall,
      paintingPhotos.furnitureProtection,
      paintingPhotos.wallSanding,
      paintingPhotos.doorFrame,
    ],
    "commercial-painting": [
      paintingPhotos.apartmentWall,
      paintingPhotos.exteriorPlastering,
      paintingPhotos.furnitureProtection,
      paintingPhotos.boundaryWall,
    ],
    "spray-painting": [
      paintingPhotos.exteriorPlastering,
      paintingPhotos.doorFrame,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.wallSanding,
    ],
    "industrial-painting": [
      paintingPhotos.exteriorPlastering,
      paintingPhotos.boundaryWall,
      paintingPhotos.wallSanding,
      paintingPhotos.apartmentWall,
    ],
    "exterior-painting": [
      paintingPhotos.luxuryVilla,
      paintingPhotos.exteriorPlastering,
      paintingPhotos.boundaryWall,
      paintingPhotos.crackRepair,
    ],
    "door-painting": [
      paintingPhotos.wallSanding,
      paintingPhotos.furnitureProtection,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.villaHallway,
    ],
    "apartment-painting": [
      paintingPhotos.furnitureProtection,
      paintingPhotos.wallSanding,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.moveOut,
    ],
    "villa-painting": [
      paintingPhotos.villaHallway,
      paintingPhotos.villaCeiling,
      paintingPhotos.villaExterior,
      paintingPhotos.boundaryWall,
    ],
    "wall-painting": [
      paintingPhotos.crackRepair,
      paintingPhotos.furnitureProtection,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.villaHallway,
    ],
    "move-out-painting": [
      paintingPhotos.wallSanding,
      paintingPhotos.apartmentWall,
      paintingPhotos.furnitureProtection,
      paintingPhotos.beforeAfter,
    ],
  } as Record<string, string[]>,

  // Overrides for the "Our Work" gallery on specific service pages, where a
  // set of interior/exterior lifestyle photos fits better than the
  // close-up tool shots used elsewhere on the page.
  galleryOverrides: {
    painting: [
      paintingPhotos.beforeAfter,
      paintingPhotos.villaExterior,
      paintingPhotos.apartmentWall,
      paintingPhotos.villaCeiling,
      paintingPhotos.luxuryLivingRoom,
      paintingPhotos.exteriorPlastering,
      paintingPhotos.villaHallway,
      paintingPhotos.luxuryVilla,
      paintingPhotos.furnitureProtection,
      paintingPhotos.crackRepair,
      paintingPhotos.boundaryWall,
      paintingPhotos.doorFrame,
      paintingPhotos.moveOut,
      paintingPhotos.wallSanding,
    ],
    "water-heater": [
      "/images/water-heater/hero.jpg",
      "/images/water-heater/installation.jpg",
      "/images/water-heater/repair.jpg",
      "/images/water-heater/thermostat.jpg",
      "/images/water-heater/maintenance.jpg",
      unsplash("photo-1676210132787-7ed33de174d6"), // technician adjusting a water heater's control panel
      unsplash("photo-1676210134190-3f2c0d5cf58d"), // technician connecting pipework under a water heater
    ],
  } as Record<string, string[]>,
};
