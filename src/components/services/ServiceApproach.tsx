import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIconForText } from "@/lib/icon-matcher";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

const tones = [
  "bg-primary text-white",
  "bg-ink-900 text-white",
  "bg-red-100 text-primary",
  "bg-ink-100 text-ink-700",
];

export async function ServiceApproach({ service }: { service: Service }) {
  const t = await getT();
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={t("Our Approach")}
          title={t("How We Handle {service}", { service: service.shortTitle })}
          description={t("A few of the working habits that shape every job we take on, big or small.")}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {service.approach.map((point, index) => {
            const Icon = getIconForText(point);
            const tone = tones[index % tones.length];
            return (
              <div
                key={point}
                className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-6 shadow-card"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="pt-1.5 text-base leading-relaxed text-ink-700">{point}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
