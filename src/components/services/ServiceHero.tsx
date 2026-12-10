import Image from "next/image";
import { preload } from "react-dom";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { imageAlts } from "@/lib/images";
import type { Service } from "@/types";
import { getLocale, getT } from "@/i18n/server";
import { seoH1 } from "@/i18n/seo-overrides";
import { heroImageVariants } from "@/lib/hero-image-variants";

const staticHeroes = new Map<string, (typeof heroImageVariants)[keyof typeof heroImageVariants]>(
  Object.values(heroImageVariants).map((v) => [v.src, v])
);

export async function ServiceHero({ service }: { service: Service }) {
  const t = await getT();
  const locale = await getLocale();
  const alt = imageAlts[service.heroImage]
    ? t("{service} in Dubai: {scene}", { service: service.title, scene: t(imageAlts[service.heroImage]) })
    : t("{service} in Dubai", { service: service.title });
  // The hero is the LCP image. Heroes listed in scripts/hero-images.ts are served as pre-generated static AVIF / WebP
  // files: /_next/image encodes on the first request after every deploy and Hostinger's CDN does not cache it.
  const fixed = staticHeroes.get(service.heroImage);
  if (fixed) {
    preload(fixed.fallback.replace(/\.webp$/, ".avif"), { as: "image", type: "image/avif", imageSrcSet: fixed.avif, imageSizes: "100vw", fetchPriority: "high" });
  }
  return (
    <section className="relative overflow-hidden bg-ink-950">
      {fixed ? (
        <picture>
          <source type="image/avif" srcSet={fixed.avif} sizes="100vw" />
          <source type="image/webp" srcSet={fixed.webp} sizes="100vw" />
          <img
            src={fixed.fallback}
            alt={alt}
            width={fixed.width}
            height={fixed.height}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        </picture>
      ) : (
        <Image src={service.heroImage} alt={alt} fill priority fetchPriority="high" sizes="100vw" className="object-cover opacity-80" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 via-ink-950/55 to-ink-950/20" />

      <Container className="relative flex flex-col gap-6 py-16 sm:py-20">
        <Breadcrumbs
          tone="dark"
          items={[{ label: t("Services"), href: "/services" }, { label: service.shortTitle }]}
        />
        <div className="flex flex-col gap-4">
          <h1 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            {seoH1(locale, `/services/${service.slug}`, t("{service} in Dubai", { service: service.pageSeoTitle ?? service.seoTitle ?? service.title }))}
          </h1>
          <p className="max-w-xl text-lg text-ink-200">{service.tagline}</p>
          <p className="max-w-xl text-base leading-relaxed text-ink-300">{service.description}</p>
        </div>
        <HeroContactButtons />
      </Container>
    </section>
  );
}
