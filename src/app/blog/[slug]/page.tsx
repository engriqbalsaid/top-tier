import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { BlogBlocks } from "@/components/blog/BlogBlocks";
import { RelatedServices } from "@/components/services/RelatedServices";
import { QuoteSection } from "@/components/home/QuoteSection";
import { absoluteImageUrl, getPostBySlug, getPublishedPosts } from "@/lib/blog-data";
import { getServiceBySlug } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import type { Service } from "@/types";

// Articles scheduled after the build are rendered on first request once their
// publish date arrives, then cached and revalidated hourly.
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.published,
      modifiedTime: post.updated,
      images: [{ url: post.image.src, width: post.image.width, height: post.image.height, alt: post.image.alt }],
    },
  };
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  // Skip the lead image when the article already shows it in its body.
  const showLeadImage = !post.sections.some((section) =>
    section.blocks.some((block) => block.type === "image" && block.src === post.image.src)
  );
  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((service): service is Service => Boolean(service));

  const organization = {
    "@type": "Organization",
    name: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo.png`,
  };
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      image: absoluteImageUrl(post.image.src, siteConfig.url),
      datePublished: post.published,
      dateModified: post.updated,
      author: organization,
      publisher: organization,
      mainEntityOfPage: url,
      keywords: post.keyword,
      citation: post.sources.map((source) => source.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <article>
        <header className="border-b border-ink-100 bg-surface py-10">
          <Container>
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
              <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{post.title}</h1>
              <p className="text-sm text-ink-500">
                By the {siteConfig.name} team · Published{" "}
                <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
                {post.updated !== post.published && (
                  <>
                    {" · Updated "}
                    <time dateTime={post.updated}>{dateFormat.format(new Date(post.updated))}</time>
                  </>
                )}
                {" · "}
                {post.readingMinutes} min read
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-12 sm:py-16">
          <div className="mx-auto flex max-w-3xl flex-col gap-10">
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
            <section aria-labelledby="quick-answer" className="rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <h2 id="quick-answer" className="text-sm font-bold uppercase tracking-wide text-primary">
                Quick answer
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-800 sm:text-lg">{post.quickAnswer}</p>
            </section>

            <section aria-labelledby="key-takeaways" className="flex flex-col gap-3">
              <h2 id="key-takeaways" className="text-2xl font-extrabold leading-tight text-ink-900">
                Key takeaways
              </h2>
              <ul className="flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed text-ink-700 sm:text-lg">
                {post.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </section>

            {post.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 className="text-2xl font-extrabold leading-tight text-ink-900">{section.heading}</h2>
                <BlogBlocks blocks={section.blocks} />
              </section>
            ))}

            <section aria-labelledby="faq" className="flex flex-col gap-4">
              <h2 id="faq" className="text-2xl font-extrabold leading-tight text-ink-900">
                Frequently asked questions
              </h2>
              {post.faqs.map((faq) => (
                <div key={faq.question} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
                  <h3 className="text-lg font-extrabold leading-tight text-ink-900">{faq.question}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-700">{faq.answer}</p>
                </div>
              ))}
            </section>

            <section aria-labelledby="sources" className="flex flex-col gap-3 border-t border-ink-100 pt-8">
              <h2 id="sources" className="text-lg font-extrabold text-ink-900">
                Sources
              </h2>
              <ol className="flex list-decimal flex-col gap-2 pl-6 text-sm leading-relaxed text-ink-600">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener" className="hover:text-primary hover:underline">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            <p className="text-base text-ink-700">
              <Link href="/blog" className="font-semibold text-primary hover:underline">
                ← More maintenance guides
              </Link>
            </p>
          </div>
        </Container>
      </article>

      <RelatedServices services={relatedServices} />
      <QuoteSection />
    </>
  );
}
