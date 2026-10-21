import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Top Tier Technical Services" },
  description: `Privacy policy for ${siteConfig.name}.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
        <div className="prose prose-ink max-w-3xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-ink-500">Last updated: {new Date().getFullYear()}</p>

          <div className="mt-8 flex flex-col gap-6 text-base leading-relaxed text-ink-700">
            <p>
              {siteConfig.legalName} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your
              privacy. This policy explains what information we collect through this website and
              how we use it.
            </p>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Information We Collect</h2>
              <p className="mt-2">
                When you submit a quote request or contact form, we collect the information you
                provide, such as your name, phone number, email address, property location and
                details of the service you require.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">How We Use Your Information</h2>
              <p className="mt-2">
                We use the information you provide to respond to your enquiry, prepare
                quotations, schedule and carry out requested work, and communicate with you about
                your service request.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Sharing of Information</h2>
              <p className="mt-2">
                We do not sell your personal information. We may share information with
                technicians or subcontractors as necessary to complete requested work.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-ink-900">Contact Us</h2>
              <p className="mt-2">
                If you have questions about this policy, contact us at{" "}
                <a href={`mailto:${siteConfig.email}`} className="text-primary hover:underline">
                  {siteConfig.email}
                </a>{" "}
                or {siteConfig.phoneDisplay}.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
