import { tx } from "@/i18n/translate";

export interface ServiceVideo {
  src: string;
  poster: string;
  // ISO 8601 duration, for the VideoObject schema.
  duration: string;
  uploaded: string;
  title: string;
  caption: string;
}

// Our own job videos, shown without sound on the matching service page.
export const serviceVideos: Record<string, { heading: string; intro: string; videos: ServiceVideo[] }> = {
  "water-tank-cleaning": {
    heading: tx("Water tank cleaning on site"),
    intro: tx("Two short clips from our own tank jobs, recorded on site and played without sound."),
    videos: [
      {
        src: "/videos/water-tank-flushing-cleaning-dubai.mp4",
        poster: "/images/work/water-tank-cleaning/water-tank-flushing-with-water-hose-dubai.jpg",
        duration: "PT11S",
        uploaded: "2026-10-31",
        title: tx("Flushing a small water tank during cleaning in Dubai"),
        caption: tx("Water is run through a small tank in a garden chamber while the inside is cleaned and rinsed."),
      },
      {
        src: "/videos/water-tank-pump-out-chamber-dubai.mp4",
        poster: "/images/work/water-tank-cleaning/water-tank-chamber-pump-layflat-hose-dubai.jpg",
        duration: "PT5S",
        uploaded: "2026-10-31",
        title: tx("Pump and hose in a water tank chamber in Dubai"),
        caption: tx("A pump and a layflat hose set up in a tank chamber to move the water out."),
      },
    ],
  },
};
