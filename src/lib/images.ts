// Curated, verified Unsplash photography used across the site.
// Centralized here so image sourcing is consistent and easy to swap for
// the client's own photography later.

import { tx } from "@/i18n/translate";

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
  paintingTools: "/images/painting/painting-tools-drop-cloth-dubai.jpg",
  studioApartment: "/images/painting/studio-painting-apartment-dubai.jpg",
  officeOpenPlan: "/images/painting/office-painting-open-plan-dubai.jpg",
  commercialShowroom: "/images/painting/commercial-painting-showroom-dubai.jpg",
};

// Licensed Shutterstock photos (Standard licence) of well-known Dubai areas.
// File names carry the area and the scene so they read well in image search.
const areaPhotoFiles = {
  marina: "/images/dubai/areas/dubai-marina-skyline-towers-beach-sunset.jpg",
  jbr: "/images/dubai/areas/jbr-jumeirah-beach-residence-beach-skyline-ain-dubai.jpg",
  businessBay: "/images/dubai/areas/business-bay-canal-skyline-burj-khalifa-view.jpg",
  jlt: "/images/dubai/areas/jumeirah-lake-towers-jlt-lakeside-skyscrapers.jpg",
  palm: "/images/dubai/areas/palm-jumeirah-aerial-sunset-fronds.jpg",
  downtown: "/images/dubai/areas/downtown-dubai-skyscrapers-sheikh-zayed-road-night.jpg",
};

// What each area photo shows, used in the hero image's alt text.
export const areaImageScenes: Record<string, string> = {
  [areaPhotoFiles.marina]: tx("Dubai Marina towers above the beach at sunset"),
  [areaPhotoFiles.jbr]: tx("Jumeirah Beach Residence towers and beach with Ain Dubai in the distance"),
  [areaPhotoFiles.businessBay]: tx("Business Bay canal and skyline with the Burj Khalifa at dusk"),
  [areaPhotoFiles.jlt]: tx("Jumeirah Lake Towers skyscrapers beside the lake"),
  [areaPhotoFiles.palm]: tx("Aerial view of Palm Jumeirah fronds at sunset"),
  [areaPhotoFiles.downtown]: tx("Downtown Dubai skyscrapers and Sheikh Zayed Road at night"),
};

const servicePhotos = {
  "plumbing": "/images/services/dubai/plumber-repairing-sink-pipe-dubai.jpg",
  "ac-maintenance-repair": "/images/services/dubai/ac-technician-servicing-ceiling-cassette-unit-dubai.jpg",
  "ac-cleaning": "/images/services/dubai/ac-cleaning-technician-washing-split-unit-dubai.jpg",
  "pest-control": "/images/services/dubai/pest-control-technician-spraying-apartment-dubai.jpg",
  "locksmith": "/images/services/dubai/locksmith-fitting-door-lock-dubai.jpg",
  "leak-detection": "/images/services/dubai/plumber-checking-pipe-leak-dubai.jpg",
  "drain-cleaning": "/images/services/dubai/plumber-clearing-blocked-kitchen-drain-dubai.jpg",
  "ac-installation": "/images/services/dubai/technician-installing-split-ac-dubai.jpg",
  "appliance-repair": "/images/services/dubai/technician-repairing-washing-machine-dubai.jpg",
  "cctv-installation": "/images/services/dubai/cctv-dome-camera-installation-dubai.jpg",
  "furniture-assembly": "/images/services/dubai/furniture-assembly-wardrobe-installation-dubai.jpg",
  "curtains-blinds": "/images/services/dubai/curtain-installation-technician-dubai.jpg",
  "waterproofing": "/images/services/dubai/roof-waterproofing-membrane-application-dubai.jpg",
  "tiling": "/images/services/dubai/floor-tile-laying-with-spacers-dubai.jpg",
  "sofa-carpet-cleaning": "/images/services/dubai/sofa-upholstery-cleaning-dubai.jpg",
  "deep-cleaning": "/images/services/dubai/deep-cleaning-team-apartment-dubai.jpg",
  "emergency-maintenance": "/images/services/dubai/emergency-pipe-repair-plumber-dubai.jpg",
  "aluminium-glass": "/images/services/dubai/aluminium-glass-door-window-installation-dubai.jpg",
  "swimming-pool-maintenance": "/images/services/dubai/swimming-pool-cleaning-net-dubai.jpg",
  "commercial-maintenance": "/images/services/dubai/office-building-ac-maintenance-technician-dubai.jpg",
  "gypsum-false-ceiling": "/images/services/dubai/gypsum-false-ceiling-installation-dubai.jpg",
  "ac-duct-cleaning": "/images/services/dubai/ac-duct-cleaning-technician-dubai.jpg",
  "water-tank-cleaning": "/images/services/dubai/rooftop-water-tank-cleaning-dubai.jpg",
  "electrical": "/images/services/dubai/electrician-hard-hat-checking-fuse-panel-dubai.jpg",
  "electrical-wiring": "/images/services/dubai/electrician-wiring-wall-switch-dubai.jpg",
  "carpentry": "/images/services/dubai/carpenter-fitting-kitchen-cabinet-door-dubai.jpg",
  "carpentry-fixing": "/images/services/dubai/carpenter-drilling-cabinet-door-fixing-dubai.jpg",
} as const;

const orderedFirst = (first: string, rest: string[]) => [first, ...rest.filter((src) => src !== first)];
const acGallery = (slug: keyof typeof servicePhotos) =>
  orderedFirst(servicePhotos[slug], [
    servicePhotos["ac-maintenance-repair"],
    servicePhotos["ac-cleaning"],
    servicePhotos["ac-installation"],
    servicePhotos["ac-duct-cleaning"],
    servicePhotos["commercial-maintenance"],
  ]);
const plumbingGallery = (slug: keyof typeof servicePhotos) =>
  orderedFirst(servicePhotos[slug], [
    servicePhotos.plumbing,
    servicePhotos["leak-detection"],
    servicePhotos["drain-cleaning"],
    servicePhotos["emergency-maintenance"],
  ]);

export const imageAlts: Record<string, string> = {
  [servicePhotos["plumbing"]]: tx("Plumber repairing the drain pipes under a sink in a Dubai home"),
  [servicePhotos["ac-maintenance-repair"]]: tx("AC technician servicing a ceiling cassette air conditioner in Dubai"),
  [servicePhotos["ac-cleaning"]]: tx("Technician cleaning the filters and coil of a split AC unit in a Dubai apartment"),
  [servicePhotos["pest-control"]]: tx("Pest control technician in protective suit spraying a Dubai apartment"),
  [servicePhotos["locksmith"]]: tx("Locksmith fitting a new door lock on an apartment door in Dubai"),
  [servicePhotos["leak-detection"]]: tx("Plumber tightening a leaking drain pipe joint during leak detection in Dubai"),
  [servicePhotos["drain-cleaning"]]: tx("Plumber clearing a blocked kitchen sink drain in a Dubai home"),
  [servicePhotos["ac-installation"]]: tx("Technician installing a split air conditioner on a wall in Dubai"),
  [servicePhotos["appliance-repair"]]: tx("Technician repairing a front-loading washing machine in a Dubai home"),
  [servicePhotos["cctv-installation"]]: tx("Hands fitting a dome CCTV security camera on a wall in Dubai"),
  [servicePhotos["furniture-assembly"]]: tx("Technician assembling and fixing a fitted wardrobe with a drill in Dubai"),
  [servicePhotos["curtains-blinds"]]: tx("Technician hanging curtains on a window in a Dubai apartment"),
  [servicePhotos["waterproofing"]]: tx("Worker torch-applying a bitumen waterproofing membrane on a roof in Dubai"),
  [servicePhotos["tiling"]]: tx("Tiler laying floor tiles with spacers and a level in Dubai"),
  [servicePhotos["sofa-carpet-cleaning"]]: tx("Upholstery cleaning of a sofa with a handheld extractor in Dubai"),
  [servicePhotos["deep-cleaning"]]: tx("Professional cleaning team deep cleaning a Dubai apartment living room"),
  [servicePhotos["emergency-maintenance"]]: tx("Plumber carrying out an emergency pipe repair inside a wall in Dubai"),
  [servicePhotos["aluminium-glass"]]: tx("Installer fitting an aluminium and glass door with a drill in Dubai"),
  [servicePhotos["swimming-pool-maintenance"]]: tx("Swimming pool cleaning with a skimmer net in Dubai"),
  [servicePhotos["commercial-maintenance"]]: tx("Maintenance technician servicing an air conditioning unit in a Dubai office"),
  [servicePhotos["gypsum-false-ceiling"]]: tx("Workers fitting a gypsum false ceiling in a Dubai apartment"),
  [servicePhotos["ac-duct-cleaning"]]: tx("Technician cleaning and inspecting AC ductwork in a Dubai building"),
  [servicePhotos["water-tank-cleaning"]]: tx("Rooftop water tank on a Dubai building before cleaning"),
  [servicePhotos["electrical"]]: tx("Electrician in a hard hat checking the circuit breakers in a fuse panel in Dubai"),
  [servicePhotos["electrical-wiring"]]: tx("Electrician connecting the wiring of a wall switch box in a Dubai home"),
  [servicePhotos["carpentry"]]: tx("Carpenter fitting a wooden cabinet door in a new kitchen in Dubai"),
  [servicePhotos["carpentry-fixing"]]: tx("Carpenter drilling a fixing into a cabinet door in a Dubai home"),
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
  [paintingPhotos.paintingTools]: "Roller with a red handle, paint tin, tape and brush laid out on a drop cloth ready for painting",
  [paintingPhotos.studioApartment]: "Compact studio apartment with a dark feature wall, a red armchair and a paint tray on a drop cloth",
  [paintingPhotos.officeOpenPlan]: "Open-plan office with desks covered and a red feature wall being painted with a roller",
  [paintingPhotos.commercialShowroom]: "Large commercial showroom with a red painted accent band, a scaffold tower and covered floors",
};

export const images = {
  // Self-hosted (not proxied through Unsplash) since it's the largest-impact
  // LCP image on the site's most-visited page.
  paintingHero: paintingPhotos.paintingTools,
  heroHome: "/images/hero/home.jpg",
  aboutVilla: unsplash("photo-1735320859351-61dd67be547e", 1600),
  aboutTools: unsplash("photo-1585569695919-db237e7cc455", 1400),
  maintenanceContracts: unsplash("photo-1637747019989-fec01a8d70fa", 1600),
  emergencyCta: unsplash("photo-1652707228067-25672fa0b082", 1800),

  // One representative photo per Dubai area, used as the hero background on
  // every service+area page for that area. Areas without a specific photo
  // available share a fitting villa/apartment-style photo with similar areas.
  areas: {
    "downtown-dubai": areaPhotoFiles.downtown,
    "dubai-marina": areaPhotoFiles.marina,
    "jumeirah-beach-residence": areaPhotoFiles.jbr,
    "business-bay": areaPhotoFiles.businessBay,
    "jumeirah-village-circle": "/images/dubai/apartment-generic.jpg",
    "arabian-ranches": "/images/dubai/villa-generic.jpg",
    "dubai-hills-estate": "/images/dubai/villa-golf.jpg",
    "al-barsha": "/images/dubai/villa-golf.jpg",
    mirdif: "/images/dubai/villa-generic.jpg",
    "jumeirah-lake-towers": areaPhotoFiles.jlt,
    "the-springs-and-the-meadows": "/images/dubai/villa-generic.jpg",
    "emirates-hills": "/images/dubai/villa-golf.jpg",
    "dubai-silicon-oasis": "/images/dubai/apartment-generic.jpg",
    "palm-jumeirah": areaPhotoFiles.palm,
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
    "ac-maintenance-repair": servicePhotos["ac-maintenance-repair"],
    electrical: servicePhotos["electrical"],
    plumbing: servicePhotos["plumbing"],
    painting: "/images/services/painting.jpg",
    carpentry: servicePhotos["carpentry"],
    "water-heater": "/images/water-heater/hero.jpg",
    waterproofing: servicePhotos["waterproofing"],
    tiling: servicePhotos["tiling"],
    "gypsum-false-ceiling": servicePhotos["gypsum-false-ceiling"],
    "renovation-fit-out": "/images/services/renovation-fit-out.jpg",
    "villa-maintenance": "/images/services/villa-maintenance.jpg",
    "apartment-maintenance": "/images/services/apartment-maintenance.jpg",
    "commercial-maintenance": servicePhotos["commercial-maintenance"],
    "ac-duct-cleaning": servicePhotos["ac-duct-cleaning"],
    "water-tank-cleaning": servicePhotos["water-tank-cleaning"],
    "swimming-pool-maintenance": servicePhotos["swimming-pool-maintenance"],
    "ac-cleaning": servicePhotos["ac-cleaning"],
    "ac-installation": servicePhotos["ac-installation"],
    "leak-detection": servicePhotos["leak-detection"],
    "drain-cleaning": servicePhotos["drain-cleaning"],
    "furniture-assembly": servicePhotos["furniture-assembly"],
    "move-in-move-out-maintenance": paintingPhotos.moveOut,
    "holiday-home-maintenance": unsplash("photo-1600210491369-e753d80a41f3"),
    "emergency-maintenance": servicePhotos["emergency-maintenance"],
    "pest-control": servicePhotos["pest-control"],
    "deep-cleaning": servicePhotos["deep-cleaning"],
    "sofa-carpet-cleaning": servicePhotos["sofa-carpet-cleaning"],
    "locksmith": servicePhotos["locksmith"],
    "appliance-repair": servicePhotos["appliance-repair"],
    "curtains-blinds": servicePhotos["curtains-blinds"],
    "cctv-installation": servicePhotos["cctv-installation"],
    "aluminium-glass": servicePhotos["aluminium-glass"],
    "studio-painting": paintingPhotos.studioApartment,
    "office-painting": paintingPhotos.officeOpenPlan,
    "commercial-painting": paintingPhotos.commercialShowroom,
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
    painting: paintingPhotos.villaExterior,
    ac: servicePhotos["ac-cleaning"],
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
    // Gallery sets built from the licensed service photos. The service's own
    // photo comes first, then closely related ones.
    "ac-maintenance-repair": acGallery("ac-maintenance-repair"),
    "ac-cleaning": acGallery("ac-cleaning"),
    "ac-installation": acGallery("ac-installation"),
    "ac-duct-cleaning": acGallery("ac-duct-cleaning"),
    "commercial-maintenance": [
      servicePhotos["commercial-maintenance"],
      servicePhotos["ac-maintenance-repair"],
      servicePhotos["ac-duct-cleaning"],
      servicePhotos["gypsum-false-ceiling"],
    ],
    plumbing: plumbingGallery("plumbing"),
    "leak-detection": plumbingGallery("leak-detection"),
    "drain-cleaning": plumbingGallery("drain-cleaning"),
    "emergency-maintenance": plumbingGallery("emergency-maintenance"),
    waterproofing: [servicePhotos.waterproofing, servicePhotos["water-tank-cleaning"], servicePhotos["leak-detection"]],
    "water-tank-cleaning": [servicePhotos["water-tank-cleaning"], servicePhotos.waterproofing, servicePhotos["leak-detection"]],
    "deep-cleaning": [servicePhotos["deep-cleaning"], servicePhotos["sofa-carpet-cleaning"]],
    "sofa-carpet-cleaning": [servicePhotos["sofa-carpet-cleaning"], servicePhotos["deep-cleaning"]],
    "gypsum-false-ceiling": [servicePhotos["gypsum-false-ceiling"], servicePhotos.tiling],
    tiling: [servicePhotos.tiling, servicePhotos["gypsum-false-ceiling"]],
    electrical: [servicePhotos.electrical, servicePhotos["electrical-wiring"]],
    carpentry: [servicePhotos.carpentry, servicePhotos["carpentry-fixing"], servicePhotos["furniture-assembly"]],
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

// Sub-service cards: lead with the licensed photo that matches each card and
// keep the existing photo where no matching one is available yet.
const sp = servicePhotos;
const kept = (slug: string, index: number) => images.subServices[slug][index];
Object.assign(images.subServices, {
  "ac-maintenance-repair": [sp["ac-maintenance-repair"], sp["ac-duct-cleaning"], sp["ac-installation"], sp["commercial-maintenance"]],
  "ac-duct-cleaning": [sp["ac-duct-cleaning"], sp["ac-cleaning"], sp["ac-maintenance-repair"], sp["commercial-maintenance"]],
  "ac-cleaning": [sp["ac-cleaning"], sp["ac-maintenance-repair"], sp["ac-duct-cleaning"], sp["drain-cleaning"]],
  "ac-installation": [sp["ac-installation"], sp["ac-maintenance-repair"], sp["commercial-maintenance"], sp["ac-duct-cleaning"]],
  plumbing: [sp["leak-detection"], sp["drain-cleaning"], sp.plumbing, sp["emergency-maintenance"]],
  "leak-detection": [sp["leak-detection"], sp.plumbing, sp["emergency-maintenance"], sp.waterproofing],
  "drain-cleaning": [sp["drain-cleaning"], sp.plumbing, sp["leak-detection"], sp["emergency-maintenance"]],
  "emergency-maintenance": [sp["emergency-maintenance"], kept("emergency-maintenance", 1), sp["ac-maintenance-repair"], sp.plumbing],
  "water-tank-cleaning": [sp["water-tank-cleaning"], sp.waterproofing, sp["leak-detection"], sp.plumbing],
  waterproofing: [sp.waterproofing, sp["water-tank-cleaning"], sp["leak-detection"], kept("waterproofing", 3)],
  "swimming-pool-maintenance": [sp["swimming-pool-maintenance"], ...images.subServices["swimming-pool-maintenance"].slice(1)],
  tiling: [sp.tiling, ...images.subServices.tiling.slice(1)],
  "gypsum-false-ceiling": [sp["gypsum-false-ceiling"], ...images.subServices["gypsum-false-ceiling"].slice(1)],
  "deep-cleaning": [sp["deep-cleaning"], ...images.subServices["deep-cleaning"].slice(1)],
  "sofa-carpet-cleaning": [sp["sofa-carpet-cleaning"], ...images.subServices["sofa-carpet-cleaning"].slice(1)],
  "pest-control": [sp["pest-control"], ...images.subServices["pest-control"].slice(1)],
  locksmith: [sp.locksmith, ...images.subServices.locksmith.slice(1)],
  "appliance-repair": [sp["appliance-repair"], ...images.subServices["appliance-repair"].slice(1)],
  "curtains-blinds": [sp["curtains-blinds"], ...images.subServices["curtains-blinds"].slice(1)],
  "cctv-installation": [sp["cctv-installation"], ...images.subServices["cctv-installation"].slice(1)],
  "aluminium-glass": [sp["aluminium-glass"], ...images.subServices["aluminium-glass"].slice(1)],
  "furniture-assembly": [sp["furniture-assembly"], ...images.subServices["furniture-assembly"].slice(1)],
  "commercial-maintenance": [sp["commercial-maintenance"], sp["ac-maintenance-repair"], sp["ac-duct-cleaning"], sp.plumbing],
  electrical: [sp.electrical, sp["electrical-wiring"], ...images.subServices.electrical.slice(2)],
  carpentry: [sp.carpentry, sp["carpentry-fixing"], ...images.subServices.carpentry.slice(2)],
});
