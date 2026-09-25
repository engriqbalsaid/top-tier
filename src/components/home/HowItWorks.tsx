import { MessageSquareText, ClipboardCheck, CalendarCheck, HardHat } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    icon: MessageSquareText,
    title: "Tell Us What You Need",
    description: "Send your maintenance request through WhatsApp, phone or our online quote form.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Inspection & Quotation",
    description: "Our team reviews the requirement and provides a clear, itemized quotation.",
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Schedule the Work",
    description: "Agree on the date and time that's convenient for you.",
  },
  {
    number: "04",
    icon: HardHat,
    title: "We Complete the Work",
    description: "Our technicians complete the agreed scope professionally, start to finish.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="How It Works"
          title="A Simple, Transparent Process"
          description="From your first message to the final walkthrough, here's what to expect when you work with Top Tier."
        />

        <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-ink-200 lg:block" aria-hidden="true" />
          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col gap-4">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-900 text-white shadow-card">
                <step.icon className="h-7 w-7" aria-hidden="true" />
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                  {step.number}
                </span>
              </div>
              <div>
                <h3 className="mb-1.5 text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
