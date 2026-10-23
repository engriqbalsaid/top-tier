import { Clock3, Users, PackageCheck, FileText, Building2, Wrench } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconBox } from "@/components/ui/IconBox";
import { getT } from "@/i18n/server";
import { tx } from "@/i18n/translate";

const reasons = [
  {
    icon: Clock3,
    title: tx("Reliable Response"),
    description: tx("We respond quickly to maintenance and repair requirements across Dubai."),
  },
  {
    icon: Users,
    title: tx("Skilled Team"),
    description: tx("Professional technicians experienced in residential and commercial work."),
  },
  {
    icon: PackageCheck,
    title: tx("Quality Materials"),
    description: tx("We use reliable brands and suitable materials for each application."),
  },
  {
    icon: FileText,
    title: tx("Transparent Quotations"),
    description: tx("A clear scope of work and pricing before any work begins."),
  },
  {
    icon: Building2,
    title: tx("Residential & Commercial"),
    description: tx("Services for apartments, villas, offices and commercial properties."),
  },
  {
    icon: Wrench,
    title: tx("Complete Maintenance"),
    description: tx("One company for multiple property maintenance requirements."),
  },
];

export async function WhyChooseUs() {
  const t = await getT();
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={t("Why Top Tier")}
          title={t("Why Choose Top Tier Technical Services?")}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-card"
            >
              <IconBox icon={reason.icon} tone="dark" size="md" />
              <div>
                <h3 className="mb-1.5 text-lg font-bold text-ink-900">{t(reason.title)}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{t(reason.description)}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
