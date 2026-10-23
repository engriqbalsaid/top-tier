import type { SubService } from "@/types";
import { getT } from "@/i18n/server";
import { ServiceSubServicesCarousel } from "./ServiceSubServicesCarousel";

interface ServiceSubServicesProps {
  shortTitle: string;
  subServices: SubService[];
}

// Server wrapper: supplies translated labels to the client-side carousel.
export async function ServiceSubServices({ shortTitle, subServices }: ServiceSubServicesProps) {
  const t = await getT();
  return (
    <ServiceSubServicesCarousel
      shortTitle={shortTitle}
      subServices={subServices}
      text={{
        eyebrow: t("Explore More"),
        title: t("{service} Services We Provide", { service: shortTitle }),
        previous: t("Previous {service} services", { service: shortTitle }),
        next: t("Next {service} services", { service: shortTitle }),
        getQuote: t("Get a Quote"),
        imageAlts: subServices.map((sub) =>
          t("{title} — {service} service in Dubai", { title: sub.title, service: shortTitle })
        ),
      }}
    />
  );
}
