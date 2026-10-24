import { Button } from "@/components/ui/Button";
import { getT } from "@/i18n/server";

// Quote button for dark service and area heroes. Call and WhatsApp stay available
// through the floating buttons, so the hero keeps a single clear call to action.
export async function HeroContactButtons() {
  const t = await getT();

  return (
    <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
      <Button href="#quote" size="lg">
        {t("Get a Free Quote")}
      </Button>
    </div>
  );
}
