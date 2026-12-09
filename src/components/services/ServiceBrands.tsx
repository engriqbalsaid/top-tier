import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getBrandTrade, type BrandGroup } from "@/lib/service-brands";
import { getT } from "@/i18n/server";

// The brand names inside one group, shown as chips. Brand names are proper nouns and stay in English.
export async function BrandGroupList({ groups }: { groups: BrandGroup[] }) {
  const t = await getT();
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.label} className={`flex flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-5 shadow-card ${groups.length === 1 ? "sm:col-span-2" : ""}`}>
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink-500">{t(group.label)}</h3>
          <ul className="flex flex-wrap gap-2">
            {group.brands.map((brand) => (
              <li key={brand} dir="ltr" className="rounded-full border border-ink-200 bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink-800">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// "Brands we use" section for service pages. Renders nothing for trades without a brand list.
export async function ServiceBrands({ slug }: { slug: string }) {
  const trade = getBrandTrade(slug);
  if (!trade) return null;
  const t = await getT();
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={t("Trusted Brands")} title={t("Brands We Install and Use")} description={t(trade.intro)} compact />
        <div className="mx-auto w-full max-w-4xl">
          <BrandGroupList groups={trade.groups} />
        </div>
        <p className="text-center text-xs text-ink-500">{t("All brand names belong to their respective owners.")}</p>
      </Container>
    </section>
  );
}
