import Image from "next/image";
import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { imageAlts } from "@/lib/images";
import { getT } from "@/i18n/server";

// eager: the card is in the first row of a listing, above the fold, so its image is often the
// page's Largest Contentful Paint and must not wait for lazy loading.
export async function ServiceCard({ service, eager = false }: { service: Service; eager?: boolean }) {
  const t = await getT();
  const scene = imageAlts[service.image];
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink-100">
        <Image
          src={service.image}
          alt={scene ? t("{service} in Dubai: {scene}", { service: service.title, scene: t(scene) }) : t("{service} in Dubai", { service: service.title })}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-base font-bold text-ink-900 transition-colors group-hover:text-primary">{service.shortTitle}</h3>
        <p className="text-sm leading-relaxed text-ink-600">{service.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
          {t("Learn more about {title}", { title: service.shortTitle })}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
