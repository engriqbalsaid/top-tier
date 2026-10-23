import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { IconBox } from "./IconBox";
import { getT } from "@/i18n/server";

export async function ServiceCard({ service }: { service: Service }) {
  const t = await getT();
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col gap-4 rounded-2xl border border-ink-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover hover:border-red-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <IconBox icon={service.icon} size="lg" tone="primary" className="transition-colors duration-300 group-hover:bg-primary group-hover:text-white" />
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-bold text-ink-900">{service.shortTitle}</h3>
        <p className="text-sm leading-relaxed text-ink-600">{service.description}</p>
      </div>
      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        {t("Learn more")}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}
