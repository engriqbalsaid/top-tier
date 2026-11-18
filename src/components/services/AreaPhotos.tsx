import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { areaPhotos } from "@/lib/area-photos";
import { getT } from "@/i18n/server";

// Community photo(s) with the credit line the Creative Commons licence requires.
// skipFirst: the first photo is already the page hero (with its credit there).
export async function AreaPhotos({ areaSlug, areaName, skipFirst = false }: { areaSlug: string; areaName: string; skipFirst?: boolean }) {
  const photos = areaPhotos[areaSlug]?.slice(skipFirst ? 1 : 0);
  if (!photos?.length) return null;
  const t = await getT();
  return (
    <section className="pb-4">
      <Container className={`mx-auto grid gap-6 ${photos.length > 1 ? "max-w-5xl sm:grid-cols-2" : "max-w-2xl"}`}>
        {photos.map((photo) => (
          <figure key={photo.src} className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card">
            <div className="relative aspect-[16/9]">
              <Image
                src={photo.src}
                alt={t(photo.alt)}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                quality={75}
                className="object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs leading-relaxed text-ink-500">
              <span className="font-semibold text-ink-700">{areaName}</span> · {t("Photo")}:{" "}
              <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {photo.author}
              </a>
              , {t("licensed")}{" "}
              <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">
                {photo.license}
              </a>
              , {t("via Wikimedia Commons")}
            </figcaption>
          </figure>
        ))}
      </Container>
    </section>
  );
}
