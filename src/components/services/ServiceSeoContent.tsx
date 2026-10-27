import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { renderRichText } from "@/lib/rich-text";
import { ContentFigure } from "@/components/services/ContentFigure";
import { getServiceContentImages } from "@/lib/services-data";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

export async function ServiceSeoContent({ service }: { service: Service }) {
  const t = await getT();
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div className="flex flex-col gap-6">
          <SectionHeading align="left" eyebrow={t("Local Guide")} title={service.seoSection.title} />
          {service.seoSection.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-ink-600">
              {renderRichText(paragraph)}
            </p>
          ))}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ContentFigure
            src={getServiceContentImages(service)[1] ?? getServiceContentImages(service)[0]}
            fallbackAlt={t("{service} in Dubai", { service: service.title })}
          />
        </div>
      </Container>
    </section>
  );
}
