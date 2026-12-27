import Image from "next/image";
import { PlayCircle } from "lucide-react";
import Link from "@/i18n/link";
import type { WatchVideo } from "@/lib/service-videos";
import { durationSeconds } from "@/lib/service-videos";

// "0:11", "1:19": the clip length shown on a video card.
export function clipLength(iso: string): string {
  const total = durationSeconds(iso);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

// A link to a clip's watch page: poster, length and title (already translated by the caller).
export function VideoCard({ video, title, label }: { video: WatchVideo; title: string; label: string }) {
  return (
    <Link
      href={`/job-videos/${video.slug}`}
      className="group flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-card transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="relative block aspect-video overflow-hidden rounded-xl bg-ink-900">
        <Image
          src={video.poster}
          alt=""
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
          className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <PlayCircle aria-hidden="true" className="h-14 w-14 text-white drop-shadow" />
        </span>
        <span className="absolute bottom-2 end-2 rounded-md bg-ink-950/80 px-2 py-0.5 text-xs font-semibold text-white" dir="ltr">
          <span className="sr-only">{label} </span>
          {clipLength(video.duration)}
        </span>
      </span>
      <span className="px-1 pb-1 text-base font-bold leading-snug text-ink-900 group-hover:text-primary">{title}</span>
    </Link>
  );
}
