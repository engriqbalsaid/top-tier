import Link from "@/i18n/link";
import { seoH1 } from "@/i18n/seo-overrides";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogBlocks } from "@/components/blog/BlogBlocks";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { RelatedServices } from "@/components/services/RelatedServices";
import { QuoteSection } from "@/components/home/QuoteSection";
import { BlogContactCTA } from "@/components/blog/BlogContactCTA";
import { absoluteImageUrl, getPostBySlug, getPublishedPosts, getRelatedPosts, headingAnchor } from "@/lib/blog-data";
import { getServiceBySlug } from "@/lib/services-data";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata, notFoundMetadata } from "@/i18n/metadata";
import { localize } from "@/i18n/translate";
import { siteConfig } from "@/lib/site-config";
import { organizationRef } from "@/lib/schema";
import { blogAuthors } from "@/lib/blog-authors";
import { renderRichText, stripRichText } from "@/lib/rich-text";
import type { Service } from "@/types";

// Articles scheduled after the build are rendered on first request once their
// publish date arrives, then cached and revalidated hourly.
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};
  const found = getPostBySlug(slug);
  if (!found) return notFoundMetadata;
  const post = localize(lang, found);

  const base = buildMetadata({
    locale: lang,
    path: `/blog/${post.slug}`,
    title: post.metaTitle ?? post.title,
    description: post.description,
    type: "article",
    publishedTime: post.published,
    modifiedTime: post.updated,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      title: post.title,
      images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
  };
}

const dateOptions = { day: "numeric", month: "long", year: "numeric" } as const;

export default async function BlogPostPage(props: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await props.params;
  const { locale, t, localize: loc } = await getLocalized();
  const found = getPostBySlug(slug);
  if (!found) notFound();
  const post = loc(found);
  const dateFormat = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", dateOptions);

  const url = `${siteConfig.url}${localizePath(`/blog/${post.slug}`, locale)}`;
  // Skip the lead image when the article already shows it in its body.
  const showLeadImage = !post.sections.some((section) =>
    section.blocks.some((block) => block.type === "image" && block.src === post.image.src)
  );
  const tocItems = [
    { id: "quick-answer", label: t("Quick answer") },
    { id: "key-takeaways", label: t("Key takeaways") },
    ...post.sections.map((section, index) => ({
      id: headingAnchor(found.sections[index].heading, index),
      label: section.heading,
    })),
    { id: "faq", label: t("Frequently asked questions") },
    // Practical guides that cite no statistics or rules have no sources list.
    ...(post.sources.length > 0 ? [{ id: "sources", label: t("Sources") }] : []),
  ];
  const relatedPosts = getRelatedPosts(found).map((other) => {
    const localized = loc(other);
    return { slug: localized.slug, title: localized.title };
  });
  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is Service => Boolean(service))
    .map((service) => loc(service));

  const author = blogAuthors[found.author];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
      headline: post.title,
      description: post.description,
      image: absoluteImageUrl(post.image.src, siteConfig.url),
      datePublished: post.published,
      dateModified: post.updated,
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
      // Written by a named member of the team, published by the company.
      author: {
        "@type": "Person",
        name: t(author.name),
        jobTitle: t(author.role),
        description: t(author.bio),
        worksFor: organizationRef(locale),
      },
      publisher: organizationRef(locale),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      keywords: post.keyword,
      citation: post.sources.map((source) => source.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: stripRichText(faq.answer) },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <article>
        <header className="border-b border-ink-100 bg-surface py-10">
          <Container>
            <div className="mx-auto flex max-w-6xl flex-col gap-4">
              <Breadcrumbs items={[{ label: t("Blog"), href: "/blog" }, { label: post.title }]} />
              <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{seoH1(locale, `/blog/${post.slug}`, post.title)}</h1>
              <p className="text-sm text-ink-500">
                {t("By {author}, {role}", { author: t(author.name), role: t(author.role) })} · {t("Published")}{" "}
                <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
                {post.updated !== post.published && (
                  <>
                    {` · ${t("Updated")} `}
                    <time dateTime={post.updated}>{dateFormat.format(new Date(post.updated))}</time>
                  </>
                )}
                {" · "}
                {t("{minutes} min read", { minutes: post.readingMinutes })}
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,48rem)_1fr] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-10">
            {showLeadImage && (
              <Image
                src={post.image.src}
                alt={post.image.alt}
                width={post.image.width}
                height={post.image.height}
                sizes="(min-width: 768px) 768px, 100vw"
                loading="eager"
                fetchPriority="high"
                className="aspect-[2/1] h-auto w-full rounded-2xl object-cover"
              />
            )}
            <section aria-labelledby="quick-answer" className="scroll-mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <h2 id="quick-answer" className="text-sm font-bold uppercase tracking-wide text-primary">
                {t("Quick answer")}
              </h2>
              <p data-speakable className="mt-3 text-base leading-relaxed text-ink-800 sm:text-lg">{post.quickAnswer}</p>
            </section>

            <BlogContactCTA callLabel={post.callLabel} />

            <section aria-labelledby="key-takeaways" className="flex scroll-mt-8 flex-col gap-3">
              <h2 id="key-takeaways" className="text-2xl font-extrabold leading-tight text-ink-900">
                {t("Key takeaways")}
              </h2>
              <ul className="flex list-disc flex-col gap-2 ps-6 text-base leading-relaxed text-ink-700 sm:text-lg">
                {post.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            {post.sections.map((section, index) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 id={tocItems[index + 2].id} className="scroll-mt-8 text-2xl font-extrabold leading-tight text-ink-900">{section.heading}</h2>
                <BlogBlocks blocks={section.blocks} />
              </section>
            ))}

            <aside aria-labelledby="about-author" className="rounded-2xl border border-ink-100 bg-surface p-5">
              <h2 id="about-author" className="text-sm font-bold uppercase tracking-wide text-ink-500">
                {t("About the author")}
              </h2>
              <p className="mt-2 text-lg font-extrabold text-ink-900">
                {t(author.name)} · {t(author.role)}
              </p>
              <p className="mt-1 text-base leading-relaxed text-ink-700">{t(author.bio)}</p>
            </aside>

            <section aria-labelledby="faq" className="flex scroll-mt-8 flex-col gap-4">
              <h2 id="faq" className="text-2xl font-extrabold leading-tight text-ink-900">
                {t("Frequently asked questions")}
              </h2>
              {post.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
                  <h3 className="text-lg font-extrabold leading-tight text-ink-900">{faq.question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-700">{renderRichText(faq.answer)}</p>
                </div>
              ))}
            </section>

            {post.sources.length > 0 && (
              <section aria-labelledby="sources" className="flex scroll-mt-8 flex-col gap-3 border-t border-ink-100 pt-8">
                <h2 id="sources" className="text-lg font-extrabold text-ink-900">
                  {t("Sources")}
                </h2>
                <ol className="flex list-decimal flex-col gap-2 ps-6 text-sm leading-relaxed text-ink-600">
                  {post.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener" className="hover:text-primary hover:underline">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <p className="text-base text-ink-700">
              <Link href="/blog" className="font-semibold text-primary hover:underline">
                {t("← More maintenance guides")}
              </Link>
            </p>
          </div>
          <BlogSidebar items={tocItems} related={relatedPosts} />
          </div>
        </Container>
      </article>

      <RelatedServices services={relatedServices} />
      <QuoteSection />
    </>
  );
}
