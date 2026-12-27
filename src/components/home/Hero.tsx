import { preload } from "react-dom";
import { seoH1 } from "@/i18n/seo-overrides";
import { ShieldCheck, Clock3, Star, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroLocationBadge } from "@/components/home/HeroLocationBadge";
import { heroImageVariants } from "@/lib/hero-image-variants";
import { getLocale, getT } from "@/i18n/server";
import { dubaiAreaShortNames } from "@/lib/dubai-areas";
import { siteConfig } from "@/lib/site-config";

export async function Hero() {
  const t = await getT();
  const locale = await getLocale();
  const hero = heroImageVariants.home;
  // The hero is the LCP image. It is served as pre-generated static files
  // (scripts/hero-images.ts) rather than through /_next/image, which encodes
  // AVIF on the first request after each deploy. Browsers without AVIF skip
  // this typed preload and take the WebP source from <picture>.
  preload(hero.fallback.replace(/\.webp$/, ".avif"), {
    as: "image",
    type: "image/avif",
    imageSrcSet: hero.avif,
    imageSizes: "100vw",
    fetchPriority: "high",
  });
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <picture>
          <source type="image/avif" srcSet={hero.avif} sizes="100vw" />
          <source type="image/webp" srcSet={hero.webp} sizes="100vw" />
          <img
            src={hero.fallback}
            alt={t("Residential tower in Dubai fitted with individual AC condenser units")}
            width={1920}
            height={1280}
            fetchPriority="high"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover opacity-85"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/75 via-ink-950/50 to-ink-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
      </div>

      <Container className="relative flex min-h-[600px] flex-col justify-center gap-8 py-20 sm:min-h-[640px] sm:py-24">
        {/* No entrance animation: the hero copy and H1 must be fully visible in the first paint. */}
        <div className="flex max-w-2xl flex-col gap-6">
          <HeroLocationBadge prefix={t("All of Dubai, including")} areas={dubaiAreaShortNames.map((name) => t(name))} />

          <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
            {seoH1(locale, "/", t("Property Maintenance & Technical Services in Dubai"))}
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-ink-200 text-pretty">
            {t("Professional maintenance, repair and renovation services for villas, apartments, offices and commercial properties — delivered by a team you can rely on.")}
          </p>

          <div className="flex flex-col items-start gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              {t("Get a Free Quote")}
            </Button>
            <Button href={siteConfig.phoneHref} external target="_self" variant="outlineLight" size="lg" icon={Phone} iconPosition="left">
              <span dir="ltr">{siteConfig.phoneDisplay}</span>
            </Button>
          </div>

          {/* One per line on phones and never wrapping on wider screens, so the web font
              swapping in (slightly wider than the fallback) can't re-flow the row: that
              re-flow was the page's only layout shift. */}
          <div className="mt-2 grid grid-cols-1 gap-y-3 text-sm leading-5 text-ink-100 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8">
            <span className="flex items-center gap-2 whitespace-nowrap">
              <ShieldCheck className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Residential & commercial")}
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Clock3 className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Fast response times")}
            </span>
            <span className="flex items-center gap-2 whitespace-nowrap">
              <Star className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Transparent quotations")}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
