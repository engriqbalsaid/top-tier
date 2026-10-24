import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getIconForText } from "@/lib/icon-matcher";
import { pickForArea } from "@/lib/area-content";
import type { DubaiArea } from "@/lib/dubai-areas";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

// Area-page replacement for the full service overview: a short, area-specific
// selection of the service's issues and work so the page is not a copy of the
// main service page.
export async function AreaServiceFocus({ service, area }: { service: Service; area: DubaiArea }) {
  const t = await getT();
  const problems = pickForArea(service.problems, 3, service, area);
  const included = pickForArea(service.included, 4, service, area, 2);
  return (
    <section className="py-16 sm:py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-extrabold text-ink-900">
            <AlertTriangle className="h-6 w-6 text-primary" aria-hidden="true" />
            {t("{service} Problems We See in {area}", { service: service.shortTitle, area: area.name })}
          </h2>
          <ul className="flex flex-col gap-3">
            {problems.map((problem) => {
              const Icon = getIconForText(problem);
              return (
                <li key={problem} className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm text-ink-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{problem}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-extrabold text-ink-900">
            <CheckCircle2 className="h-6 w-6 text-primary" aria-hidden="true" />
            {t("What Our {service} Team Handles in {area}", { service: service.shortTitle, area: area.name })}
          </h2>
          <ul className="flex flex-col gap-3">
            {included.map((item) => {
              const Icon = getIconForText(item);
              return (
                <li key={item} className="flex items-start gap-3 rounded-xl border border-ink-100 p-4 text-sm text-ink-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="pt-1">{item}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
