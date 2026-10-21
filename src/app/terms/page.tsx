import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Terms & Conditions | Top Tier Technical Services" },
  description: `Terms and conditions for ${siteConfig.name}.`,
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-ink-500">Last updated: {new Date().getFullYear()}</p>

          <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-ink-700">
            <div>
              <h2 className="text-xl font-bold text-ink-900">Quotations</h2>
              <p className="mt-2">
                Quotations provided by {siteConfig.legalName} are based on the information and
                access provided at the time of enquiry. Final pricing may be confirmed following
                an on-site inspection where required.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Scheduling</h2>
              <p className="mt-2">
                Appointments are scheduled by mutual agreement. We ask that access to the property
                is arranged for the confirmed date and time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Materials & Parts</h2>
              <p className="mt-2">
                Unless otherwise agreed, materials and replacement parts required for a job are
                quoted separately and confirmed with you before purchase.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Governing Law</h2>
              <p className="mt-2">
                These terms are governed by the laws of the United Arab Emirates and the Emirate
                of Dubai.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Contact</h2>
              <p className="mt-2">
                Questions about these terms can be sent to{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  {siteConfig.email}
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
