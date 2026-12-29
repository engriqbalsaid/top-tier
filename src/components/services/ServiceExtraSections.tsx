import { Container } from "@/components/ui/Container";
import { renderRichText } from "@/lib/rich-text";
import { ContentFigure } from "@/components/services/ContentFigure";
import type { Service } from "@/types";

// Additional written sections for a service page, with an optional data table.
// On wide screens the heading sits beside the copy, so lines stay short enough to read.
export function ServiceExtraSections({ sections }: { sections: NonNullable<Service["extraSections"]> }) {
  return (
    <>
      {sections.map((section, index) => (
        <section key={section.title} className={index % 2 === 0 ? "py-14 sm:py-16" : "bg-surface py-14 sm:py-16"}>
          <Container className="grid gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="flex flex-col gap-4 lg:sticky lg:top-28">
                <span aria-hidden="true" className="h-1 w-12 rounded-full bg-primary" />
                <h2 className="text-balance text-2xl font-extrabold leading-snug tracking-tight text-ink-900 sm:text-3xl">{section.title}</h2>
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-5 lg:col-span-8">
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={`max-w-[44rem] text-pretty ${i === 0 ? "text-base leading-7 text-ink-800 sm:text-lg sm:leading-8" : "text-base leading-7 text-ink-600"}`}
                >
                  {renderRichText(paragraph)}
                </p>
              ))}
              {section.points && (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {section.points.map((point) => (
                    <li key={point.title} className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <point.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="text-base font-bold text-ink-900">{point.title}</span>
                        <span className="text-sm leading-relaxed text-ink-600">{point.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {section.images && (
                <div className={`grid gap-4 ${section.images.length > 1 ? "grid-cols-2" : "max-w-sm grid-cols-1"}`}>
                  {section.images.map((image) => (
                    <ContentFigure key={image.src} src={image.src} fallbackAlt={image.alt} className="aspect-[3/4]!" />
                  ))}
                </div>
              )}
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
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
