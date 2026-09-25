import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { generalFaqs } from "@/lib/faq-data";

export function FAQ() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          description="Answers to common questions about our services, coverage and how to get started."
        />
        <div className="mx-auto w-full max-w-3xl">
          <Accordion items={generalFaqs} />
        </div>
      </Container>
    </section>
  );
}
