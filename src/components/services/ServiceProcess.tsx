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
              <li key={step.title} className="flex flex-col gap-3 rounded-2xl border border-dashed border-ink-200 p-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                  Step {index + 1}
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
