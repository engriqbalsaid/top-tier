import { siteConfig } from "@/lib/site-config";
import { getT } from "@/i18n/server";

// Plain-text customer service details inside the main content (not only in the
// header/footer), so visitors and quality raters can see how to reach us.
export async function CustomerServiceLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const t = await getT();
  const text = tone === "dark" ? "text-ink-300" : "text-ink-600";
  const link = tone === "dark" ? "font-semibold text-white hover:underline" : "font-semibold text-primary hover:underline";
  return (
    <p className={`max-w-xl text-sm leading-relaxed ${text}`}>
      <span className="font-semibold">{t("Customer service:")}</span> {t("call")}{" "}
      <a href={siteConfig.phoneHref} className={link}>
        <span dir="ltr">{siteConfig.phoneDisplay}</span>
      </a>
      ,{" "}
      <a href={siteConfig.whatsappHref(t(siteConfig.whatsappDefaultMessage))} target="_blank" rel="noopener noreferrer" className={link}>
        {t("WhatsApp us")}
      </a>{" "}
      {t("or email")}{" "}
      <a href={`mailto:${siteConfig.email}`} className={link}>
        <span dir="ltr">{siteConfig.email}</span>
      </a>
      . {siteConfig.hours.map((h) => `${t(h.days)}: ${t(h.time)}`).join("; ")}.
    </p>
  );
}
