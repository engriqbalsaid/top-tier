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
};
