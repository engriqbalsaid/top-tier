import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getIconForText } from "@/lib/icon-matcher";
import { ContentFigure } from "@/components/services/ContentFigure";
import { getServiceContentImages } from "@/lib/services-data";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

// `intro`: approved replacement paragraphs for the overview (seo-overrides.json), else the service's own overview.
export async function ServiceOverview({ service, intro }: { service: Service; intro?: string[] }) {
  const t = await getT();
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-12">
        {service.quickAnswer && (
          <p
            data-speakable
            className="rounded-2xl border border-primary/20 bg-white p-6 text-base font-medium leading-relaxed text-ink-800 shadow-card sm:text-lg"
          >
            {service.quickAnswer}
          </p>
        )}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14">
          {intro ? (
            <div className="flex flex-col gap-4">
              {intro.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-ink-600 sm:text-lg">{paragraph}</p>
              ))}
            </div>
          ) : (
            <p className="text-base leading-relaxed text-ink-600 sm:text-lg">{service.overview}</p>
          )}
          <ContentFigure
            src={getServiceContentImages(service)[0]}
            fallbackAlt={t("{service} in Dubai", { service: service.title })}
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-5 flex items-center gap-2.5 text-2xl font-extrabold text-ink-900">
              <AlertTriangle className="h-6 w-6 text-primary" aria-hidden="true" />
              {t("Problems We Solve")}
            </h2>
            <ul className="flex flex-col gap-3">
              {service.problems.map((problem) => {
                const Icon = getIconForText(problem);
                return (
                  <li
                    key={problem}
                    className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm text-ink-700"
                  >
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
              {t("What's Included")}
            </h2>
            <ul className="flex flex-col gap-3">
              {service.included.map((item) => {
                const Icon = getIconForText(item);
                return (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-ink-100 p-4 text-sm text-ink-700"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ink-900 text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="pt-1">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
