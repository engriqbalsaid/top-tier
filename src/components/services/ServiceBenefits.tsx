import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/types";

const cardTones = [
  { badge: "bg-primary text-white", wash: "bg-red-50/85", ring: "ring-red-100" },
  { badge: "bg-ink-900 text-white", wash: "bg-ink-50/90", ring: "ring-ink-100" },
  { badge: "bg-red-100 text-primary", wash: "bg-white/85", ring: "ring-red-100" },
];

export function ServiceBenefits({ service, areaName }: { service: Service; areaName?: string }) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Benefits"
          title={`Why Choose Top Tier for ${service.shortTitle}${areaName ? ` in ${areaName}` : ""}`}
          compact={Boolean(areaName)}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {service.benefits.map((benefit, index) => {
            const tone = cardTones[index % cardTones.length];
            return (
              <div
                key={benefit.title}
                className={`group relative flex min-h-[220px] flex-col justify-start overflow-hidden rounded-2xl p-6 shadow-card ring-1 ${tone.ring} transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover`}
              >
                <Image
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  fill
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
