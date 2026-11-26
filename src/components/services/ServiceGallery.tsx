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
        eyebrow: t("Gallery"),
        title: t("{service} Photo Gallery", { service: shortTitle }),
        description: t("Photos showing the kind of {service} work we do in Dubai homes and properties.", {
          service: lowerKeepAcronyms(shortTitle),
        }),
        loadMore: t("Load More"),
        close: t("Close"),
        previous: t("Previous image"),
        next: t("Next image"),
        fallbackAlt: t("{service} in Dubai", { service: shortTitle }),
        alts: Object.fromEntries(images.filter((src) => imageAlts[src]).map((src) => [src, t(imageAlts[src])])),
      }}
    />
  );
}
