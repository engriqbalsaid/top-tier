import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { renderRichText } from "@/lib/rich-text";
import type { Service } from "@/types";

// Additional written sections for a service page, with an optional data table.
export function ServiceExtraSections({ sections }: { sections: NonNullable<Service["extraSections"]> }) {
  return (
    <>
      {sections.map((section, index) => (
        <section key={section.title} className={index % 2 === 0 ? "py-16 sm:py-20" : "bg-surface py-16 sm:py-20"}>
          <Container className="mx-auto flex max-w-4xl flex-col gap-6">
            <SectionHeading align="left" title={section.title} compact />
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-ink-600">
                {renderRichText(paragraph)}
              </p>
            ))}
            {section.table && (
              <div className="overflow-x-auto rounded-2xl border border-ink-100 bg-white shadow-card">
                <table className="w-full min-w-[520px] text-start text-sm">
                  <caption className="sr-only">{section.table.caption}</caption>
                  <thead className="bg-ink-900 text-white">
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header} scope="col" className="px-4 py-3 text-start font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row[0]} className="border-t border-ink-100">
                        {row.map((cell, c) => (
                          <td key={c} className={c === 0 ? "px-4 py-3 font-semibold text-ink-900" : "px-4 py-3 text-ink-600"}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Container>
        </section>
      ))}
    </>
  );
}
