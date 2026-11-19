import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { renderRichText } from "@/lib/rich-text";
import type { Service } from "@/types";

export function ServiceGuide({ guide }: { guide: NonNullable<Service["guide"]> }) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-10">
        <SectionHeading eyebrow={guide.eyebrow} title={guide.title} description={guide.description} />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {guide.items.map((item) => (
            <article key={item.title} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
              <h3 className="text-lg font-extrabold leading-tight text-ink-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">{renderRichText(item.text)}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
