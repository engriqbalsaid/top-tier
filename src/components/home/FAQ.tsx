import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { generalFaqs } from "@/lib/faq-data";
import { stripRichText } from "@/lib/rich-text";
import { getLocalized } from "@/i18n/server";

export async function FAQ() {
  const { t, localize } = await getLocalized();
  const faqs = localize(generalFaqs);
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: stripRichText(faq.answer) },
    })),
  };
  return (
    <section className="py-20 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("FAQ")}
          title={t("Frequently Asked Questions")}
          description={t("Answers to common questions about our services, coverage and how to get started.")}
        />
        <div className="mx-auto w-full max-w-3xl">
          <Accordion items={faqs} />
        </div>
      </Container>
    </section>
  );
}
