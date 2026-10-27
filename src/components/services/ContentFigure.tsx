import Image from "next/image";
import { imageAlts } from "@/lib/images";
import { getT } from "@/i18n/server";

// An inline photo that sits beside body copy. Alt text comes from the shared
// image alt list, with a service-and-place fallback.
export async function ContentFigure({
  src,
  fallbackAlt,
  className = "",
}: {
  src: string;
  fallbackAlt: string;
  className?: string;
}) {
  const t = await getT();
  return (
    <figure className={`relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-card ${className}`}>
      <Image
        src={src}
        alt={imageAlts[src] ? t(imageAlts[src]) : fallbackAlt}
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        quality={70}
        className="object-cover"
      />
    </figure>
  );
}
