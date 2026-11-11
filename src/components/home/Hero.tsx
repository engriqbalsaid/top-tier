import Image from "next/image";
import { ShieldCheck, Clock3, Star, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroLocationBadge } from "@/components/home/HeroLocationBadge";
import { images } from "@/lib/images";
import { getT } from "@/i18n/server";
import { dubaiAreaShortNames } from "@/lib/dubai-areas";
import { siteConfig } from "@/lib/site-config";

export async function Hero() {
  const t = await getT();
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <Image
          src={images.heroHome}
          alt={t("Residential tower in Dubai fitted with individual AC condenser units")}
          fill
          priority
          fetchPriority="high"
          quality={60}
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/75 via-ink-950/50 to-ink-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
      </div>

      <Container className="relative flex min-h-[600px] flex-col justify-center gap-8 py-20 sm:min-h-[640px] sm:py-24">
        <div className="flex max-w-2xl flex-col gap-6 animate-fade-up">
          <HeroLocationBadge prefix={t("Now Serving")} areas={dubaiAreaShortNames.map((name) => t(name))} />

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl">
            {t("Property Maintenance & Technical Services in Dubai")}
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

          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-100">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Residential & commercial")}
            </span>
            <span className="flex items-center gap-2">
              <Clock3 className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Fast response times")}
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-5 w-5 text-red-500" aria-hidden="true" />
              {t("Transparent quotations")}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
