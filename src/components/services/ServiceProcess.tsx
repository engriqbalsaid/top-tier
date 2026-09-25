import { MessageSquareText, ClipboardCheck, CalendarCheck, HardHat } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/types";

const stepIcons = [MessageSquareText, ClipboardCheck, CalendarCheck, HardHat];

export function ServiceProcess({ service }: { service: Service }) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow="Our Process" title="How It Works" />
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
              <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-ink-100 p-6">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-ink-900 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                    {index + 1}
                  </span>
                </span>
                <h3 className="text-base font-bold text-ink-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
