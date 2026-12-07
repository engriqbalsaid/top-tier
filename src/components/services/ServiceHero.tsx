import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { HeroContactButtons } from "@/components/services/HeroContactButtons";
import { imageAlts } from "@/lib/images";
import type { Service } from "@/types";
import { getLocale, getT } from "@/i18n/server";
import { seoH1 } from "@/i18n/seo-overrides";

export async function ServiceHero({ service }: { service: Service }) {
  const t = await getT();
  const locale = await getLocale();
  return (
    <section className="relative overflow-hidden bg-ink-950">
      <Image
        src={service.heroImage}
        alt={
          imageAlts[service.heroImage]
            ? t("{service} in Dubai: {scene}", { service: service.title, scene: t(imageAlts[service.heroImage]) })
            : t("{service} in Dubai", { service: service.title })
        }
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover opacity-80"
      />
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
