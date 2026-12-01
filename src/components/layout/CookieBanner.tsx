import { getT } from "@/i18n/server";
import { CookieBannerClient } from "./CookieBannerClient";

export async function CookieBanner() {
  const t = await getT();
  return (
    <CookieBannerClient
      title={t("Cookies on this website")}
      body={t("We use cookies to understand how visitors use this website and to measure our advertising. You can accept or decline them.")}
      policyLabel={t("Privacy Policy")}
      acceptLabel={t("Accept")}
      declineLabel={t("Decline")}
    />
  );
}
