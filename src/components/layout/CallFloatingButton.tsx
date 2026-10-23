import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getT } from "@/i18n/server";

// Sits above the WhatsApp button. Its tel: link is picked up by
// PhoneClickTracker, so every tap is recorded as a phone_click event.
export async function CallFloatingButton() {
  const t = await getT();
  return (
    <a
      href={siteConfig.phoneHref}
      className="fixed bottom-[5.5rem] end-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-card-hover transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:bottom-[6.5rem] sm:end-6"
      aria-label={t("Call {name} on {phone}", { name: t(siteConfig.name), phone: siteConfig.phoneDisplay })}
    >
      <Phone className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
