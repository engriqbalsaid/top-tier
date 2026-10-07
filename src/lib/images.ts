// Curated, verified Unsplash photography used across the site.
// Centralized here so image sourcing is consistent and easy to swap for
// the client's own photography later.

function unsplash(id: string, w = 1600, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const images = {
  // Self-hosted (not proxied through Unsplash) since it's the largest-impact
  // LCP image on the site's most-visited page.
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
      unsplash("photo-1693985120993-e9b203ce7631"),
      unsplash("photo-1704986304051-868895e3b7f3"), // modern white villa exterior, Dubai
      unsplash("photo-1562259949-e8e7689d7828"),
      unsplash("photo-1516962080544-eac695c93791"),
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
  } as Record<string, string[]>,

  // Overrides for the "Our Work" gallery on specific service pages, where a
  // set of interior/exterior lifestyle photos fits better than the
  // close-up tool shots used elsewhere on the page.
  galleryOverrides: {
    painting: [
      unsplash("photo-1641050075956-82a3f0df6100"), // aerial view of a luxury Dubai villa with palm trees
      unsplash("photo-1628592102751-ba83b0314276"), // modern apartment living room interior
      unsplash("photo-1704986304051-868895e3b7f3"), // modern white villa exterior, Dubai
      unsplash("photo-1680416124510-5eae1beca412"), // luxury apartment interior with skyline view
      unsplash("photo-1757924461488-ef9ad0670978"), // elegant apartment living room interior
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
