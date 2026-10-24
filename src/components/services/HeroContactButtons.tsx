import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { getT } from "@/i18n/server";

// Quote, call and WhatsApp buttons for dark service and area heroes, so visitors
// landing from search can get in touch without scrolling to the form.
export async function HeroContactButtons({ serviceName }: { serviceName: string }) {
  const t = await getT();
  const message = t("Hi Top Tier Technical Services, I'd like a quote for {service}.", { service: serviceName });

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
      <Button href="#quote" size="lg">
        {t("Get a Free Quote")}
      </Button>
      <Button href={siteConfig.phoneHref} variant="light" size="lg" icon={Phone} iconPosition="left">
        {t("Call")} <span dir="ltr">{siteConfig.phoneDisplay}</span>
      </Button>
      <Button href={siteConfig.whatsappHref(message)} variant="whatsapp" size="lg" icon={MessageCircle} iconPosition="left" external>
        {t("WhatsApp Us")}
      </Button>
    </div>
  );
}
