import type { SubService } from "@/types";
import { getT } from "@/i18n/server";
import { ServiceSubServicesCarousel } from "./ServiceSubServicesCarousel";
import { withoutServiceSuffix } from "@/lib/text";

interface ServiceSubServicesProps {
  shortTitle: string;
  hrefs: (string | undefined)[];
  subServices: SubService[];
}

// Server wrapper: supplies translated labels to the client-side carousel.
export async function ServiceSubServices({ shortTitle, subServices, hrefs }: ServiceSubServicesProps) {
  const t = await getT();
  return (
    <ServiceSubServicesCarousel
      shortTitle={shortTitle}
      subServices={subServices}
      hrefs={hrefs}
      text={{
        eyebrow: t("Explore More"),
        title: t("{service} Services We Provide", { service: withoutServiceSuffix(shortTitle) }),
        previous: t("Previous {service} services", { service: shortTitle }),
        next: t("Next {service} services", { service: shortTitle }),
        getQuote: t("Get a Quote"),
        learnMore: subServices.map((sub) => t("Learn more about {title}", { title: sub.title })),
        getQuoteFor: subServices.map((sub) => t("Get a quote for {title}", { title: sub.title })),
        imageAlts: subServices.map((sub) =>
          t("{title} — {service} service in Dubai", { title: sub.title, service: shortTitle })
        ),
      }}
    />
  );
}
