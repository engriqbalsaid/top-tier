import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";


export async function generateMetadata(props: PageProps<"/[lang]/privacy-policy">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  const brand = translate(lang, siteConfig.name);
  return {
    ...buildMetadata({
      locale: lang,
      path: "/privacy-policy",
      title: `${translate(lang, "Privacy Policy")} | ${brand}`,
      description: translate(lang, "Privacy policy for {name}.", { name: brand }),
    }),
    title: { absolute: `${translate(lang, "Privacy Policy")} | ${brand}` },
    robots: { index: false, follow: true },
    // Noindex page: no hreflang alternates, so indexed pages never point at it.
    alternates: { canonical: localizePath("/privacy-policy", lang) },
  };
}

export default async function PrivacyPolicyPage() {
  const { t } = await getLocalized();
  return (
    <div className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <Breadcrumbs items={[{ label: t("Privacy Policy") }]} />
        <div className="prose prose-ink max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            {t("Privacy Policy")}
          </h1>
          <p className="mt-4 text-sm text-ink-500">{t("Last updated")}: 2026</p>

          <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-ink-700">
            <p>
              {t("{name} (\"we\", \"us\", \"our\") respects your privacy. This policy explains what information we collect through this website and how we use it.", { name: t(siteConfig.legalName) })}
            </p>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Information We Collect")}</h2>
              <p className="mt-2">
                {t("When you submit a quote request or contact form, we collect the information you provide, such as your name, phone number, email address, property location and details of the service you require.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("How We Use Your Information")}</h2>
              <p className="mt-2">
                {t("We use the information you provide to respond to your enquiry, prepare quotations, schedule and carry out requested work, and communicate with you about your service request.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Cookies and Analytics")}</h2>
              <p className="mt-2">
                {t("We use Google Tag Manager, Google Analytics and Google Ads tags to count visits and measure our advertising. They set cookies and collect information such as the pages you view, your device and browser, and your approximate location. When you first visit, a banner lets you accept or decline these cookies. Your choice is stored on your device, and if you decline, the tags stop using cookies for advertising and analytics. You can also clear cookies in your browser settings at any time.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Sharing of Information")}</h2>
              <p className="mt-2">
                {t("We do not sell your personal information. We may share information with technicians or subcontractors as necessary to complete requested work.")}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">{t("Contact Us")}</h2>
              <p className="mt-2">
                {t("If you have questions about this policy, contact us at")}{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  <span dir="ltr">{siteConfig.email}</span>
                </a>{" "}
                {t("or")} <span dir="ltr">{siteConfig.phoneDisplay}</span>.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
