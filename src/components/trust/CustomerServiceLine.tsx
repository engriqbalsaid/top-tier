import { siteConfig } from "@/lib/site-config";

// Plain-text customer service details inside the main content (not only in the
// header/footer), so visitors and quality raters can see how to reach us.
export function CustomerServiceLine({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "dark" ? "text-ink-300" : "text-ink-600";
  const link = tone === "dark" ? "font-semibold text-white hover:underline" : "font-semibold text-primary hover:underline";
  return (
    <p className={`max-w-xl text-sm leading-relaxed ${text}`}>
      <span className="font-semibold">Customer service:</span> call{" "}
      <a href={siteConfig.phoneHref} className={link}>
        {siteConfig.phoneDisplay}
      </a>
      ,{" "}
      <a href={siteConfig.whatsappHref(siteConfig.whatsappDefaultMessage)} target="_blank" rel="noopener noreferrer" className={link}>
        WhatsApp us
      </a>{" "}
      or email{" "}
      <a href={`mailto:${siteConfig.email}`} className={link}>
        {siteConfig.email}
      </a>
      . {siteConfig.hours.map((h) => `${h.days}: ${h.time}`).join("; ")}.
    </p>
  );
}
