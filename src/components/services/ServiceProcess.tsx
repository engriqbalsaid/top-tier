import { MessageSquareText, ClipboardCheck, CalendarCheck, HardHat } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

const stepIcons = [MessageSquareText, ClipboardCheck, CalendarCheck, HardHat];

interface ServiceProcessProps {
  service: Service;
  eyebrow?: string;
  title?: string;
}

export async function ServiceProcess({ service, eyebrow, title }: ServiceProcessProps) {
  const t = await getT();
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={eyebrow ?? t("Our Process")} title={title ?? t("How It Works")} />
        <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => {
            const Icon = stepIcons[index % stepIcons.length];
            return (
              <li
                key={step.title}
                className="flex flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-3 text-center shadow-card"
              >
                <span className="flex h-20 w-full items-center justify-center rounded-xl bg-red-50 text-primary">
                  <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="px-2 text-[15px] font-bold text-ink-900">{step.title}</h3>
                <p className="px-2 pb-2 text-[13px] leading-relaxed text-ink-600">{step.description}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
