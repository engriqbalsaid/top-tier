import Link from "@/i18n/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { BlogPost } from "@/lib/blog-data";
import { getT } from "@/i18n/server";

// Links from a service page to the blog guides that explain its topic, so
// readers (and crawlers) can move from the service to the supporting articles.
export async function ServiceGuides({ guides, shortTitle }: { guides: BlogPost[]; shortTitle: string }) {
  if (guides.length === 0) return null;
  const t = await getT();

  return (
    <section className="py-16 sm:py-20">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          eyebrow={t("Guides")}
          title={t("Helpful {service} Guides", { service: shortTitle })}
          description={t("Plain-English answers from our technicians to common questions about this work.")}
          align="left"
        />
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {guides.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-ink-100 bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <span className="text-base font-bold leading-snug text-ink-900 group-hover:text-primary">{post.title}</span>
                <span className="text-sm leading-relaxed text-ink-600">{post.description}</span>
                <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  {t("Read the guide")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
