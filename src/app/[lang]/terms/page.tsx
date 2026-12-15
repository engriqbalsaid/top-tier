import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";


export async function generateMetadata(props: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  const brand = translate(lang, siteConfig.name);
  return {
    ...buildMetadata({
      locale: lang,
      path: "/terms",
      title: `${translate(lang, "Terms & Conditions")} | ${brand}`,
      description: translate(lang, "Terms and conditions for {name}.", { name: brand }),
    }),
    title: { absolute: `${translate(lang, "Terms & Conditions")} | ${brand}` },
    robots: { index: false, follow: true },
    // Noindex page: no hreflang alternates, so indexed pages never point at it.
    alternates: { canonical: localizePath("/terms", lang) },
  };
}

export default async function TermsPage() {
  const { t } = await getLocalized();
  return (
    <div className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <Breadcrumbs items={[{ label: t("Terms & Conditions") }]} />
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {t("Terms & Conditions")}
          </h1>
          <p className="mt-4 text-sm text-ink-500">{t("Last updated")}: {new Date().getFullYear()}</p>

          <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-ink-700">
            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Quotations")}</h2>
              <p className="mt-2">
                {t("Quotations provided by {name} are based on the information and access provided at the time of enquiry. Final pricing may be confirmed following an on-site inspection where required.", { name: t(siteConfig.legalName) })}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Scheduling")}</h2>
              <p className="mt-2">
                {t("Appointments are scheduled by mutual agreement. We ask that access to the property is arranged for the confirmed date and time.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Materials & Parts")}</h2>
              <p className="mt-2">
                {t("Unless otherwise agreed, materials and replacement parts required for a job are quoted separately and confirmed with you before purchase.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Governing Law")}</h2>
              <p className="mt-2">
                {t("These terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Contact")}</h2>
              <p className="mt-2">
                {t("Questions about these terms can be sent to")}{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  <span dir="ltr">{siteConfig.email}</span>
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
