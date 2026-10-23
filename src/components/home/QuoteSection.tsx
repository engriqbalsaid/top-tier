import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { getT } from "@/i18n/server";
import { getQuoteFormText } from "@/components/forms/quote-form-text";

export async function QuoteSection() {
  const t = await getT();
  const formText = await getQuoteFormText();
  return (
    <section className="scroll-mt-24 bg-surface py-20 sm:py-24" id="quote">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow={t("Get Started")}
          title={t("Request a Free Quote")}
          description={t("Tell us what you need and we'll get back to you with a clear quotation — no obligation.")}
        />
        <div className="mx-auto w-full max-w-2xl">
          <QuoteForm text={formText} />
        </div>
      </Container>
    </section>
  );
}
