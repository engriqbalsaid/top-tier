import { tx } from "@/i18n/translate";

export interface ServiceVideo {
  // URL segment of the video's own watch page (/job-videos/<slug>); Arabic in src/i18n/slugs.ts.
  slug: string;
  src: string;
  poster: string;
  // ISO 8601 duration, for the VideoObject schema.
  duration: string;
  uploaded: string;
  // Frame shape, so portrait and landscape clips both display without cropping.
  orientation?: "portrait" | "landscape";
  title: string;
  caption: string;
  // Text of the watch page under the player: what the clip shows and why the step matters.
  description: string[];
}

// Our own job videos, shown without sound on the matching service page.
export const serviceVideos: Record<string, { heading: string; intro: string; videos: ServiceVideo[] }> = {
  "water-tank-cleaning": {
    heading: tx("Water tank cleaning on site"),
    intro: tx("Two short clips from our own tank jobs, recorded on site and played without sound."),
    videos: [
      {
        slug: "water-tank-flushing-dubai",
        src: "/videos/water-tank-flushing-cleaning-dubai.mp4",
        poster: "/images/work/water-tank-cleaning/water-tank-flushing-with-water-hose-dubai.jpg",
        duration: "PT11S",
        uploaded: "2026-10-31",
        title: tx("Flushing a small water tank during cleaning in Dubai"),
        caption: tx("Water is run through a small tank in a garden chamber while the inside is cleaned and rinsed."),
        description: [
          tx(
            "This 11-second clip was recorded on one of our own water tank cleaning jobs in Dubai. It looks down into a small tank set in a garden chamber, with water being run through it while the inside is rinsed."
          ),
          tx(
            "Flushing is the rinse step of a tank clean. Once the sediment has been removed and the walls and floor have been scrubbed and disinfected, clean water carries away what is left, so it does not settle at the bottom when the tank is refilled."
          ),
        ],
      },
      {
        slug: "water-tank-pump-out-dubai",
        src: "/videos/water-tank-pump-out-chamber-dubai.mp4",
        poster: "/images/work/water-tank-cleaning/water-tank-chamber-pump-layflat-hose-dubai.jpg",
        duration: "PT5S",
        uploaded: "2026-10-31",
        title: tx("Pump and hose in a water tank chamber in Dubai"),
        caption: tx("A pump and a layflat hose set up in a tank chamber to move the water out."),
        description: [
          tx(
            "A five-second clip from one of our own water tank cleaning jobs in Dubai: a pump on its line and a blue layflat hose set up through the round access hatch of an underground tank chamber, ready to move the water out."
          ),
          tx(
            "Draining comes first on every tank clean. With the water pumped out, the sludge on the floor can be removed and the walls scrubbed, before the tank is disinfected, rinsed and refilled."
          ),
        ],
      },
    ],
  },
  tiling: {
    heading: tx("Tile grouting on site"),
    intro: tx("A short walk-through of a bathroom with fresh, even grout lines, recorded on site and played without sound."),
    videos: [
      {
        slug: "bathroom-tile-grouting-dubai",
        src: "/videos/bathroom-floor-wall-tile-grouting-dubai.mp4",
        poster: "/images/work/tiling/bathroom-tile-grouting-video-poster-dubai.jpg",
        duration: "PT1M19S",
        uploaded: "2026-11-12",
        orientation: "portrait",
        title: tx("Bathroom floor and wall tile grouting in Dubai"),
        caption: tx("Floor and wall tiles in a bathroom after grouting, with clean, even joints around the bath, toilet and basin."),
        description: [
          tx(
            "A walk-through of a bathroom in Dubai after our team finished grouting it, recorded on site in portrait format. The camera moves over the brown floor tiles and the tiled walls around the bath, toilet and basin, showing the light grout lines between them."
          ),
          tx(
            "Grout fills the joints between tiles. When the joints are fully filled and even, water cannot get under the tiles, and the floor is easier to keep clean. Gaps and cracked grout in a wet area are a common reason tiles loosen over time."
          ),
        ],
      },
    ],
  },
  painting: {
    heading: tx("Ceiling painting on site"),
    intro: tx("A short walk-through of a painted ceiling in a Dubai apartment, recorded on site and played without sound."),
    videos: [
      {
        slug: "ceiling-cornice-painting-dubai",
        src: "/videos/ceiling-cornice-painting-apartment-dubai.mp4",
        poster: "/images/work/painting/ceiling-cornice-painting-video-poster-dubai.jpg",
        duration: "PT27S",
        uploaded: "2026-11-12",
        orientation: "landscape",
        title: tx("Ceiling and cornice painting in a Dubai apartment"),
        caption: tx("A freshly painted ceiling with cornice mouldings, an AC grille and a chandelier in a double-height apartment room."),
        description: [
          tx(
            "A walk-through of a freshly painted ceiling in a double-height apartment room in Dubai, recorded on site by our painting team. It shows the white ceiling with its stepped cornice mouldings, a linear AC grille, spotlights and a chandelier."
          ),
          tx(
            "Ceilings like this take careful cutting in: the paint line has to stay clean along each step of the cornice and around the AC grille and every light fitting, with an even finish across the flat areas in between."
          ),
        ],
      },
    ],
  },
};

export interface WatchVideo extends ServiceVideo {
  // Internal service slug the clip belongs to (its page is /services/<serviceSlug>).
  serviceSlug: string;
}

// Every clip, each with its own watch page under /job-videos.
export const watchVideos: WatchVideo[] = Object.entries(serviceVideos).flatMap(([serviceSlug, entry]) =>
  entry.videos.map((video) => ({ ...video, serviceSlug }))
);

export function getWatchVideo(slug: string): WatchVideo | undefined {
  return watchVideos.find((video) => video.slug === slug);
}

// ISO 8601 duration (PT1M19S) in seconds, for the video sitemap.
export function durationSeconds(iso: string): number {
  const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
  if (!m) return 0;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}
