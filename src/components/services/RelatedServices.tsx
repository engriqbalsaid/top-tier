import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import type { Service } from "@/types";
import { getT } from "@/i18n/server";

export async function RelatedServices({ services }: { services: Service[] }) {
  if (services.length === 0) return null;
  const t = await getT();

  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={t("Related Services")} title={t("You Might Also Need")} align="left" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
