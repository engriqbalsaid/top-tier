import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getT } from "@/i18n/server";

export async function WhatsAppFloatingButton() {
  const t = await getT();
  return (
    // Sticky call + WhatsApp buttons on every page. Taps on the tel: and WhatsApp links are
    // reported to GTM by PhoneClickTracker (phone_click / whatsapp_click).
    <div className="fixed bottom-4 end-4 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:end-6">
      <a
        href={siteConfig.phoneHref}
        className="flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 bg-primary text-white shadow-card-hover transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        aria-label={t("Call {name}", { name: t(siteConfig.name) })}
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={siteConfig.whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full sm:h-14 sm:w-14 bg-[#25D366] text-white shadow-card-hover transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        aria-label={t("Chat with {name} on WhatsApp", { name: t(siteConfig.name) })}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12.012 0C5.391 0 0 5.37 0 12c0 2.1.547 4.166 1.591 5.997L.057 23.88a.502.502 0 0 0 .615.615l5.993-1.549A11.94 11.94 0 0 0 12.012 24C18.633 24 24 18.63 24 12c0-3.21-1.247-6.223-3.517-8.487A11.927 11.927 0 0 0 12.012 0zm0 21.952a9.93 9.93 0 0 1-5.063-1.378l-.363-.215-3.683.953.98-3.588-.235-.37A9.938 9.938 0 0 1 2.047 12c0-5.496 4.467-9.952 9.965-9.952 2.66 0 5.162 1.038 7.043 2.92a9.915 9.915 0 0 1 2.92 7.032c0 5.496-4.467 9.952-9.963 9.952z" />
        </svg>
      </a>
    </div>
  );
}
