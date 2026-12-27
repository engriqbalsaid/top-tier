import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/types";
import { imageAlts } from "@/lib/images";
import { getT } from "@/i18n/server";

const cardTones = [
  { badge: "bg-primary text-white", wash: "bg-red-50/85", ring: "ring-red-100" },
  { badge: "bg-ink-900 text-white", wash: "bg-ink-50/90", ring: "ring-ink-100" },
  { badge: "bg-red-100 text-primary", wash: "bg-white/85", ring: "ring-red-100" },
];

export async function ServiceBenefits({ service, areaName }: { service: Service; areaName?: string }) {
  const t = await getT();
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={t("Benefits")}
          title={
            areaName
              ? t("Why Choose Top Tier for {service} in {area}", { service: service.shortTitle, area: areaName })
              : t("Why Choose Top Tier for {service}", { service: service.shortTitle })
          }
          compact={Boolean(areaName)}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {service.benefits.map((benefit, index) => {
            const tone = cardTones[index % cardTones.length];
            return (
              <div
                key={benefit.title}
                className={`group relative flex flex-col justify-start overflow-hidden rounded-2xl p-6 shadow-card ring-1 ${tone.ring} transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}
              >
                {/* Faint texture: a small, lazy-loaded copy (a CSS background loaded the full-size photo straight away,
                    competing with the hero image). */}
                <Image
                  src={service.image}
                  alt={imageAlts[service.image] ? t(imageAlts[service.image]) : service.shortTitle}
                  fill
                  quality={60}
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover opacity-15 grayscale transition-transform duration-500 group-hover:scale-105"
                />
                <div className={`absolute inset-0 ${tone.wash}`} aria-hidden="true" />
                <div className="relative flex flex-col gap-3">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${tone.badge}`}>
                    <benefit.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-ink-900">{benefit.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-600">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
