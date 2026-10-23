import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";

// Who wrote the page and when it was last reviewed. Update
// siteConfig.contentUpdated whenever service content is revised.
export async function ContentByline() {
  const { locale, t } = await getLocalized();
  const updated = new Date(siteConfig.contentUpdated);
  const label = updated.toLocaleDateString(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="border-b border-ink-100 bg-white">
      <Container className="py-3 text-xs text-ink-500 sm:text-sm">
        {t("Written and reviewed by the")}{" "}
        <Link href="/about" className="font-semibold text-ink-700 hover:text-primary hover:underline">
          {t(siteConfig.name)}
        </Link>{" "}
        {t("team in Dubai")} · {t("Last updated")} <time dateTime={siteConfig.contentUpdated}>{label}</time>
      </Container>
    </div>
  );
}
