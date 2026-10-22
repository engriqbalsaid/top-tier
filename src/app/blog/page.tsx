import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteSection } from "@/components/home/QuoteSection";
import { getPublishedPosts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Property Maintenance Guides & Tips for Dubai",
  description:
    "Practical guides from Top Tier Technical Services on AC, plumbing, water tanks, waterproofing, painting and villa maintenance in Dubai.",
  alternates: { canonical: "/blog" },
};

// Hourly, so scheduled articles appear on their publish date.
export const revalidate = 3600;

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default function BlogPage() {
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
            Property Maintenance Guides &amp; Tips for Dubai
          </h1>
          <p className="max-w-2xl text-base text-ink-600 sm:text-lg">
            Practical advice from our technicians on keeping villas, apartments and offices in Dubai in good
            working order: what the warning signs mean, how often things need servicing and what a proper
            job involves.
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {getPublishedPosts().map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    width={post.image.width}
                    height={post.image.height}
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                    className="aspect-[3/2] h-auto w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <p className="text-sm text-ink-500">
                    <time dateTime={post.published}>{dateFormat.format(new Date(post.published))}</time>
                    {" · "}
                    {post.readingMinutes} min read
                  </p>
                  <h2 className="text-lg font-extrabold leading-tight text-ink-900">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-600">{post.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
