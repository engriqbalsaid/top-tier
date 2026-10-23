import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { imageAlts } from "@/lib/images";
import type { Service } from "@/types";
import { CustomerServiceLine } from "@/components/trust/CustomerServiceLine";
import { getT } from "@/i18n/server";

export async function ServiceCTA({ service }: { service: Service }) {
  const t = await getT();
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 sm:py-20">
      <Image
        src={service.heroImage}
        alt={imageAlts[service.heroImage] ? t(imageAlts[service.heroImage]) : t("{service} in Dubai", { service: service.title })}
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/90 via-ink-950/85 to-ink-950/95" />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {service.ctaHeading}
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-ink-200 sm:text-lg">
          {t("Get a free quote today and let our expert technicians bring reliable {service} to your Dubai property.", { service: service.shortTitle.toLowerCase() })}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="#quote" variant="light" size="lg">
            {t("Get a Free Quote")}
          </Button>
          <Button href={siteConfig.phoneHref} variant="outlineLight" size="lg" icon={Phone} iconPosition="left">
            {t("Call Now")}
          </Button>
          <Button href="/contact" variant="outlineLight" size="lg">
            {t("Book a Consultation")}
          </Button>
        </div>
        <CustomerServiceLine />
      </Container>
    </section>
  );
}
