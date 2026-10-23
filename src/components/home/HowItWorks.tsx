import { MessageSquareText, ClipboardCheck, CalendarCheck, HardHat } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getT } from "@/i18n/server";
import { tx } from "@/i18n/translate";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: tx("Tell Us What You Need"),
    description: tx("Send your maintenance request through WhatsApp, phone or our online quote form."),
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: tx("Inspection & Quotation"),
    description: tx("Our team reviews the requirement and provides a clear, itemized quotation."),
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: tx("Schedule the Work"),
    description: tx("Agree on the date and time that's convenient for you."),
  },
  {
    number: "04",
    icon: HardHat,
    title: tx("We Complete the Work"),
    description: tx("Our technicians complete the agreed scope professionally, start to finish."),
  },
];

export async function HowItWorks() {
  const t = await getT();
  return (
    <section className="py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("How It Works")}
          title={t("A Simple, Transparent Process")}
          description={t("From your first message to the final walkthrough, here's what to expect when you work with Top Tier.")}
        />

        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3 text-center shadow-card"
            >
              <span className="flex h-20 w-full items-center justify-center rounded-xl bg-red-50 text-primary">
                <step.icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="px-2 text-[15px] font-bold text-ink-900">{t(step.title)}</h3>
              <p className="px-2 pb-2 text-[13px] leading-relaxed text-ink-600">{t(step.description)}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
