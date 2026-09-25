import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/forms/QuoteForm";

export function QuoteSection() {
  return (
    <section className="scroll-mt-24 bg-surface py-20 sm:py-24" id="quote">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Get Started"
          title="Request a Free Quote"
          description="Tell us what you need and we'll get back to you with a clear quotation — no obligation."
        />
        <div className="mx-auto w-full max-w-2xl">
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
