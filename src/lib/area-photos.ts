import { tx } from "@/i18n/translate";

// Real photographs of the communities we serve, from Wikimedia Commons under
// Creative Commons licences. The licence requires a visible credit, which
// AreaPhotos renders under each photo. Areas without an entry here fall back to
// the generic images in images.areas.
export interface AreaPhoto {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export const areaPhotos: Record<string, AreaPhoto[]> = {
  "emirates-hills": [
    {
      src: "/images/dubai/communities/emirates-hills-golf.jpg",
      alt: tx("Emirates Hills golf course with the Dubai Marina skyline in the distance"),
      author: "giggel",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Dubai_%E2%80%93_Marina_-_%D8%AF%D8%A8%D9%8A_%E2%80%93_%D9%85%D8%A7%D8%B1%D9%8A%D9%86%D8%A7_-_Golf_-_Emirates_Hills_2_-_%D8%AC%D9%88%D9%84%D9%81_-_%D8%AA%D9%84%D8%A7%D9%84_%D8%A7%D9%84%D8%A5%D9%85%D8%A7%D8%B1%D8%A7%D8%AA_2_-_panoramio_(3).jpg",
    },
    {
      src: "/images/dubai/communities/emirates-hills-lakeside.jpg",
      alt: tx("Lakeside greenery in Emirates Hills with city towers on the horizon"),
      author: "Sev6nWiki",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Emirates_Hills_Montgomerie_Lakeside.jpg",
    },
  ],
  "damac-hills": [
    {
      src: "/images/dubai/communities/damac-hills.jpg",
      alt: tx("Skate park and apartment buildings in the Damac Hills community"),
      author: "Jad Krimeed",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Damac_Hills.jpg",
    },
  ],
  "the-springs-and-the-meadows": [
    {
      src: "/images/dubai/communities/the-springs-and-the-meadows.jpg",
      alt: tx("Aerial view of villas around a lake in the Meadows community"),
      author: "Earthwitness",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai.jpg",
    },
  ],
  mirdif: [
    {
      src: "/images/dubai/communities/mirdif.jpg",
      alt: tx("Aerial view of villas and low-rise homes in the Mirdif neighbourhood"),
      author: "Subhashish Panigrahi",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Dubai_01.jpg",
    },
  ],
  "motor-city": [
    {
      src: "/images/dubai/communities/motor-city.jpg",
      alt: tx("Aerial view of the Dubai Motor City neighbourhood at night"),
      author: "أمين علوان",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Motor_City_neighborhood.jpg",
    },
  ],
  // Added with the area pages (/areas/<area>), picked for showing the area itself.
  "al-barari": [
    {
      src: "/images/dubai/communities/al-barari.jpg",
      alt: tx("Tree-lined road through the greenery of Al Barari"),
      author: "Khw9",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Al_barari.jpg",
    },
  ],
  "al-barsha": [
    {
      src: "/images/dubai/communities/al-barsha.jpg",
      alt: tx("Inside Mall of the Emirates in Al Barsha"),
      author: "Anwar Ahmed",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Mall_Of_the_Emirates_-_panoramio.jpg",
    },
  ],
  "al-furjan": [
    {
      src: "/images/dubai/communities/al-furjan.jpg",
      alt: tx("Townhouses in Al Furjan at sunset"),
      author: "UPENDRA BHARDWAJ",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:IMG_20171217_071221887_HDR.jpg",
    },
  ],
  "al-quoz": [
    {
      src: "/images/dubai/communities/al-quoz.jpg",
      alt: tx("Shaded walkway between the warehouse galleries of Alserkal Avenue in Al Quoz"),
      author: "Fuzheado",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Alserkal_Avenue_2024-11-17.jpg",
    },
  ],
  "al-sufouh": [
    {
      src: "/images/dubai/communities/al-sufouh.jpg",
      alt: tx("Dubai Tram at the Knowledge Village stop in Al Sufouh"),
      author: "Randwick",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Tram_Knowledge_Village.jpg",
    },
  ],
  "al-wasl": [
    {
      src: "/images/dubai/communities/al-wasl.jpg",
      alt: tx("Al Wasl Road with a mosque beside it"),
      author: "Doris Antony, Berlin",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Al_Wasl_Rd.jpg",
    },
  ],
  "bur-dubai": [
    {
      src: "/images/dubai/communities/bur-dubai.jpg",
      alt: tx("Traditional buildings beside Dubai Creek in Bur Dubai"),
      author: "Radosław Botev",
      license: "CC BY 3.0 pl",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/pl/deed.en",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Bazaar_in_Bur_Dubai_(4).jpg",
    },
  ],
  "city-walk": [
    {
      src: "/images/dubai/communities/city-walk.jpg",
      alt: tx("Lit-up covered walkway at City Walk at night"),
      author: "Lyn972",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:City_Walk_Meraas-Float4.jpg",
    },
  ],
  "deira": [
    {
      src: "/images/dubai/communities/deira.jpg",
      alt: tx("Abra boats crossing Dubai Creek towards Deira"),
      author: "Guilhem Vellut from Annecy, France",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Abra_@_From_Bur_Dubai_to_Deira_@_Dubai_Creek_(15266915463).jpg",
    },
  ],
  "dubai-festival-city": [
    {
      src: "/images/dubai/communities/dubai-festival-city.jpg",
      alt: tx("Dubai Festival City Mall seen from the marina"),
      author: "Jpbowen",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Festival_City_Mall_from_the_marina,_Dubai.jpg",
    },
  ],
  "dubai-hills-estate": [
    {
      src: "/images/dubai/communities/dubai-hills-estate.jpg",
      alt: tx("Shopping arcade inside Dubai Hills Mall"),
      author: "Alaaeldahshan",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Hills_Mall_Arcade.jpg",
    },
  ],
  "dubai-investment-park": [
    {
      src: "/images/dubai/communities/dubai-investment-park.jpg",
      alt: tx("Low-rise residential buildings among trees in Dubai Investments Park"),
      author: "Syed Ali",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Investments_Park_20181114_131201.jpg",
    },
  ],
  "dubai-media-city": [
    {
      src: "/images/dubai/communities/dubai-media-city.jpg",
      alt: tx("Dubai Media City offices with the Dubai Marina towers behind"),
      author: "trolvag",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Media_City,_Dubai_Marina_-_Dubai_-_United_Arab_Emirates_-_panoramio.jpg",
    },
  ],
  "dubai-silicon-oasis": [
    {
      src: "/images/dubai/communities/dubai-silicon-oasis.jpg",
      alt: tx("Dubai Silicon Oasis headquarters and office buildings"),
      author: "Fadi Fayad Al Taoba",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Silicon_oasis_by_fadi_fayyadh_al_toubeh_-_panoramio.jpg",
    },
  ],
  "dubai-sports-city": [
    {
      src: "/images/dubai/communities/dubai-sports-city.jpg",
      alt: tx("Inside the cricket stadium at Dubai Sports City"),
      author: "Dave Morton",
      license: "Public domain",
      licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai_Stadium_2019.jpg",
    },
  ],
  "dubai-world-central": [
    {
      src: "/images/dubai/communities/dubai-world-central.jpg",
      alt: tx("Passenger terminal at Al Maktoum International Airport in Dubai South"),
      author: "Marlin Le",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dubai-World_Central_-_Al_Maktoum_International_Airport.jpg",
    },
  ],
  "international-city": [
    {
      src: "/images/dubai/communities/international-city.jpg",
      alt: tx("Apartment building in the France Cluster of International City"),
      author: "Bin Al Stroker",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:International_City_-_France_Cluster_-_Dubai_-_United_Arab_Emirates_-_panoramio_(1).jpg",
    },
  ],
  "jumeirah": [
    {
      src: "/images/dubai/communities/jumeirah.jpg",
      alt: tx("Madinat Jumeirah waterways with the Burj Al Arab behind"),
      author: "Diego Delso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Madinat_Jumeirah-Dubai3286.JPG",
    },
  ],
  "meydan": [
    {
      src: "/images/dubai/communities/meydan.jpg",
      alt: tx("Horse race at Meydan Racecourse"),
      author: "Imadkayyali",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Horse_Race_scenery.jpg",
    },
  ],
  "the-gardens": [
    {
      src: "/images/dubai/communities/the-gardens.jpg",
      alt: tx("Persian Court at Ibn Battuta Mall, next to The Gardens"),
      author: "Shahroozporia",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Ibn_Battuta_Mall_Persian_Court.JPG",
    },
  ],
  "arabian-ranches": [
    {
      src: "/images/dubai/communities/arabian-ranches.jpg",
      alt: tx("Villas in Arabian Ranches"),
      author: "Imre Solt",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Arabian_Ranches_on_12_June_2007_Pict_2.jpg",
    },
  ],
  "arjan": [
    {
      src: "/images/dubai/communities/arjan.jpg",
      alt: tx("Entrance to Dubai Butterfly Garden near Arjan"),
      author: "Balou46",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:VAE-dubai-butterfl-01.jpg",
    },
  ],
  "jumeirah-islands": [
    {
      src: "/images/dubai/communities/jumeirah-islands.jpg",
      alt: tx("Aerial view of the Jumeirah Islands villa clusters and lakes"),
      author: "Imre Solt",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Jumeirah_Islands_on_1_May_2007.jpg",
    },
  ],
};
