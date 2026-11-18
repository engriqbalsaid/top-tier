import Image from "next/image";
import Link from "@/i18n/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SubService } from "@/types";
import { getT } from "@/i18n/server";
import { lowerKeepAcronyms, withoutServiceSuffix } from "@/lib/text";

interface ServiceSubServicesShowcaseProps {
  shortTitle: string;
  subServices: SubService[];
  hrefs: (string | undefined)[];
}

export async function ServiceSubServicesShowcase({
  shortTitle,
  subServices,
  hrefs,
}: ServiceSubServicesShowcaseProps) {
  const t = await getT();
  const shortLabel = withoutServiceSuffix(shortTitle);

  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          align="left"
          eyebrow={t("Explore More")}
          title={t("{service} Services We Provide", { service: shortLabel })}
        />
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <p className="max-w-xl text-base leading-relaxed text-ink-600">
            {t("From interiors to exteriors, we provide professional {service} services designed to make your home and office shine.", { service: lowerKeepAcronyms(shortLabel) })}
          </p>
          <Link
            href="/projects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink-900 underline underline-offset-4 hover:text-primary"
          >
            {t("View All")}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {subServices.map((sub, index) => {
            const isDark = index === 0;
            return (
              <article
                key={sub.title}
                className={`group flex items-center gap-4 overflow-hidden rounded-[1.75rem] p-5 sm:p-6 ${
                  isDark ? "bg-ink-950" : "border border-ink-100 bg-white shadow-card"
                }`}
              >
                <div className="flex flex-1 flex-col gap-3">
                  <h3
                    className={`text-lg font-extrabold leading-tight sm:text-xl ${
                      isDark ? "text-white" : "text-ink-900"
                    }`}
                  >
                    {hrefs[index] ? (
                      <Link href={hrefs[index]} className="hover:underline">
                        {sub.title}
                      </Link>
                    ) : (
                      sub.title
                    )}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isDark ? "text-ink-300" : "text-ink-600"}`}>
                    {sub.description}
                  </p>
                  <Link
                    href={hrefs[index] ?? "#quote"}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold underline underline-offset-4 ${
                      isDark ? "text-white" : "text-ink-900"
                    }`}
                  >
                    {hrefs[index] ? t("Read more about {title}", { title: sub.title }) : t("Get a quote for {title}", { title: sub.title })}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="relative h-44 w-40 shrink-0 overflow-hidden rounded-2xl sm:h-52 sm:w-48">
                  <Image
                    src={sub.image}
                    alt={t("{title} — {service} service in Dubai", { title: sub.title, service: shortTitle })}
                    fill
                    sizes="220px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
