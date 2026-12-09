import { CalendarDays, BadgeCheck, UserRound, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getT } from "@/i18n/server";
import { siteConfig } from "@/lib/site-config";

// Company facts that back up the claims on the page: when we started, how we are licensed,
// who owns the company and where customers can check our reviews.
export async function CompanyFacts() {
  const t = await getT();
  const facts = [
    { icon: CalendarDays, label: t("Established"), value: t(siteConfig.establishedLabel) },
    {
      icon: BadgeCheck,
      label: t("Licensed company"),
      value: t("{type} · Licence no. {licence}", { type: t(siteConfig.licenceType), licence: siteConfig.tradeLicenceNumber }),
    },
    { icon: UserRound, label: t("Owner"), value: siteConfig.owner },
  ];
  return (
    <section className="border-b border-ink-100 bg-surface py-8">
      <Container>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <li key={fact.label} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-card">
                <fact.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">{fact.label}</span>
                <span className="text-sm font-bold text-ink-900">{fact.value}</span>
              </span>
            </li>
          ))}
          <li className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-card">
              <Star className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">{t("Customer reviews")}</span>
              <a href={siteConfig.googleProfileShareUrl} target="_blank" rel="noopener" className="text-sm font-bold text-primary hover:underline">
                {t("Read our Google reviews")}
              </a>
            </span>
          </li>
        </ul>
      </Container>
    </section>
  );
}
