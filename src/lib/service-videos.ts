import { tx } from "@/i18n/translate";

export interface ServiceVideo {
  src: string;
  poster: string;
  // ISO 8601 duration, for the VideoObject schema.
  duration: string;
  uploaded: string;
  // Frame shape, so portrait and landscape clips both display without cropping.
  orientation?: "portrait" | "landscape";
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
  tiling: {
    heading: tx("Tile grouting on site"),
    intro: tx("A short walk-through of a bathroom with fresh, even grout lines, recorded on site and played without sound."),
    videos: [
      {
        src: "/videos/bathroom-floor-wall-tile-grouting-dubai.mp4",
        poster: "/images/work/tiling/bathroom-tile-grouting-video-poster-dubai.jpg",
        duration: "PT1M19S",
        uploaded: "2026-11-12",
        orientation: "portrait",
        title: tx("Bathroom floor and wall tile grouting in Dubai"),
        caption: tx("Floor and wall tiles in a bathroom after grouting, with clean, even joints around the bath, toilet and basin."),
      },
    ],
  },
  painting: {
    heading: tx("Ceiling painting on site"),
    intro: tx("A short walk-through of a painted ceiling in a Dubai apartment, recorded on site and played without sound."),
    videos: [
      {
        src: "/videos/ceiling-cornice-painting-apartment-dubai.mp4",
        poster: "/images/work/painting/ceiling-cornice-painting-video-poster-dubai.jpg",
        duration: "PT27S",
        uploaded: "2026-11-12",
        orientation: "landscape",
        title: tx("Ceiling and cornice painting in a Dubai apartment"),
        caption: tx("A freshly painted ceiling with cornice mouldings, an AC grille and a chandelier in a double-height apartment room."),
      },
    ],
  },
};
