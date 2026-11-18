import { imageAlts } from "@/lib/images";
import { getT } from "@/i18n/server";
import { ServiceGalleryClient } from "./ServiceGalleryClient";
import { lowerKeepAcronyms } from "@/lib/text";

// Server wrapper: supplies translated labels and image alt text to the client-side gallery.
export async function ServiceGallery({ images, shortTitle }: { images: string[]; shortTitle: string }) {
  const t = await getT();
  return (
    <ServiceGalleryClient
      images={images}
      text={{
        eyebrow: t("Our Work"),
        title: t("Our Work Speaks for Itself"),
        description: t("A glimpse of completed {service} projects that reflect quality, precision and craftsmanship.", {
          service: lowerKeepAcronyms(shortTitle),
        }),
        loadMore: t("Load More"),
        close: t("Close"),
        previous: t("Previous image"),
        next: t("Next image"),
        fallbackAlt: t("{service} project in Dubai", { service: shortTitle }),
        alts: Object.fromEntries(images.filter((src) => imageAlts[src]).map((src) => [src, t(imageAlts[src])])),
      }}
    />
  );
}
