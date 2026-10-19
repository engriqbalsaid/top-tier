import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

// Quote, call and WhatsApp buttons for dark service and area heroes, so visitors
// landing from search can get in touch without scrolling to the form.
export function HeroContactButtons({ serviceName }: { serviceName: string }) {
  const message = `Hi Top Tier Technical Services, I'd like a quote for ${serviceName}.`;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button href="#quote" size="lg">
        Get a Free Quote
      </Button>
      <Button href={siteConfig.phoneHref} variant="light" size="lg" icon={Phone} iconPosition="left">
        Call {siteConfig.phoneDisplay}
      </Button>
      <Button href={siteConfig.whatsappHref(message)} variant="whatsapp" size="lg" icon={MessageCircle} iconPosition="left" external>
        WhatsApp Us
      </Button>
    </div>
  );
}
