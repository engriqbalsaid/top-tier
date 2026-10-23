import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { images } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";
import { CustomerServiceLine } from "@/components/trust/CustomerServiceLine";
import { getT } from "@/i18n/server";

export async function EmergencyCTA() {
  const t = await getT();
  return (
    <section className="relative overflow-hidden bg-ink-950 py-16 sm:py-20">
      <Image
        src={images.emergencyCta}
        alt={t("Dubai skyline at dusk with Burj Khalifa and the Sheikh Zayed Road interchange")}
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/60 via-ink-950/80 to-ink-950" />
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-xl text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {t("Need a Technician?")}
        </h2>
        <p className="max-w-lg text-base leading-relaxed text-ink-200 sm:text-lg">
          {t("Tell us what needs to be fixed and our team will get back to you with next steps.")}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            {t("Get a Free Quote")}
          </Button>
          <Button href={siteConfig.phoneHref} variant="outlineLight" size="lg">
            {t("Call")} <span dir="ltr">{siteConfig.phoneDisplay}</span>
          </Button>
        </div>
        <CustomerServiceLine />
      </Container>
    </section>
  );
}
