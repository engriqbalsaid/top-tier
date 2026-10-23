import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { renderRichText } from "@/lib/rich-text";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

export async function ServiceSeoContent({ service }: { service: Service }) {
  const t = await getT();
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="mx-auto flex max-w-3xl flex-col gap-6">
        <SectionHeading align="left" eyebrow={t("Local Guide")} title={service.seoSection.title} />
        {service.seoSection.paragraphs.map((paragraph, index) => (
          <p key={index} className="text-base leading-relaxed text-ink-600">
            {renderRichText(paragraph)}
          </p>
        ))}
      </Container>
    </section>
  );
}
