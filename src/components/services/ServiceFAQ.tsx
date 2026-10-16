import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import type { Service } from "@/types";

export function ServiceFAQ({
  service,
  areaName,
  extraFaqs = [],
}: {
  service: Service;
  areaName?: string;
  extraFaqs?: { question: string; answer: string }[];
}) {
  const faqs = [...extraFaqs, ...service.faqs];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="FAQ"
          title={`${service.shortTitle} Questions${areaName ? ` in ${areaName}` : ""}`}
          compact={Boolean(areaName)}
        />
        <div className="mx-auto w-full max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  );
}
