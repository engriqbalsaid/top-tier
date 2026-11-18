import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { getT } from "@/i18n/server";

// Quote and tap-to-call buttons for service and area page heroes, as on the homepage,
// so a visitor ready to call doesn't have to find the floating button. `light` is for
// heroes on a light background.
export async function HeroContactButtons({ light = false }: { light?: boolean }) {
  const t = await getT();

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
      <Button href="#quote" size="lg">
        {t("Get a Free Quote")}
      </Button>
      <Button
        href={siteConfig.phoneHref}
        external
        target="_self"
        variant={light ? "outline" : "outlineLight"}
        size="lg"
        icon={Phone}
        iconPosition="left"
        aria-label={t("Call {name}", { name: t(siteConfig.name) })}
      >
        <span dir="ltr">{siteConfig.phoneDisplay}</span>
      </Button>
    </div>
  );
}
