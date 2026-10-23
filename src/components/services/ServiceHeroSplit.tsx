import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { imageAlts } from "@/lib/images";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

export async function ServiceHeroSplit({ service }: { service: Service }) {
  const t = await getT();
  const shortLabel = service.shortTitle.replace(/ (Works|Services)$/, "");

  return (
    <section className="bg-surface pb-16 pt-8 sm:pb-20 sm:pt-10">
      <Container>
        <Breadcrumbs items={[{ label: t("Services"), href: "/services" }, { label: service.shortTitle }]} />
        <div className="mt-6 grid grid-cols-1 overflow-hidden rounded-[2rem] bg-white shadow-card lg:grid-cols-2">
          <div className="flex flex-col gap-6 p-8 sm:p-12">
            <span className="inline-flex w-fit items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {service.ctaHeading}
            </span>
            <h1 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-4xl">
              {t("{service} in Dubai", { service: service.pageSeoTitle ?? service.seoTitle ?? service.title })}
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-ink-600">
              {t("Trusted home painting, house and villa painting and apartment painting across Dubai — interior and exterior walls, plus move out painting before handover, from local painters you can rely on.")}
            </p>

            <div className="flex flex-col gap-3 border-t border-ink-100 pt-6">
              <h2 className="text-sm font-bold uppercase tracking-wide text-ink-900">{t("Why Choose Us")}</h2>
              <ul className="flex flex-col gap-2.5">
                {service.benefits.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-2.5 text-sm text-ink-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      <span className="font-semibold text-ink-900">{benefit.title}:</span>{" "}
                      {benefit.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href="#quote" size="lg" className="w-fit">
                {t("Get a Free Quote")}
              </Button>
              <Button href={siteConfig.phoneHref} variant="outline" size="lg" icon={Phone} iconPosition="left" className="w-fit">
                {t("Call")} <span dir="ltr">{siteConfig.phoneDisplay}</span>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-full">
            <Image
              src={service.heroImage}
              alt={imageAlts[service.heroImage] ? t(imageAlts[service.heroImage]) : t("{service} services in Dubai", { service: shortLabel })}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
