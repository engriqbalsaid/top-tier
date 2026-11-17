import { MessageCircle, Phone } from "lucide-react";
import { getT } from "@/i18n/server";
import { siteConfig } from "@/lib/site-config";

// Call and WhatsApp buttons shown right after a post's quick answer, so a reader
// with the problem in front of them can reach us without scrolling to the form.
// Clicks are tracked by PhoneClickTracker (phone_click / whatsapp_click).
const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-base font-semibold whitespace-nowrap shadow-card transition-all duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:scale-[0.98]";

export async function BlogContactCTA({ callLabel }: { callLabel?: string }) {
  const t = await getT();
  return (
    <aside
      aria-label={t("Contact us")}
      className="flex flex-col gap-4 rounded-2xl border border-ink-100 bg-surface p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-base font-semibold text-ink-900">{t("Need a technician in Dubai? Call or WhatsApp us.")}</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a href={siteConfig.phoneHref} className={`${buttonBase} bg-primary text-primary-foreground hover:bg-red-700 focus-visible:outline-primary`}>
          <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          {callLabel ? t(callLabel) : t("Call Now")}
        </a>
        <a
          href={siteConfig.whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonBase} bg-[#25D366] text-white hover:bg-[#1fbd5a] focus-visible:outline-[#25D366]`}
        >
          <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          {t("WhatsApp Us")}
        </a>
      </div>
    </aside>
  );
}
