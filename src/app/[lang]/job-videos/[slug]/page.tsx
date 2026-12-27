import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/i18n/link";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteSection } from "@/components/home/QuoteSection";
import { VideoCard, clipLength } from "@/components/videos/VideoCard";
import { getWatchVideo, watchVideos } from "@/lib/service-videos";
import { getServiceBySlug } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";
import { organizationRef } from "@/lib/schema";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata, notFoundMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";

// A clip's own page, where the video is the main content, so Google can index it as a video.
// The same clip also plays on its service page.

export const dynamicParams = false;

export function generateStaticParams() {
  return watchVideos.map((video) => ({ slug: video.slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/job-videos/[slug]">): Promise<Metadata> {
  const { lang, slug } = await props.params;
  if (!isLocale(lang)) return {};
  const video = getWatchVideo(slug);
  if (!video) return notFoundMetadata;
  const base = buildMetadata({
    locale: lang,
    path: `/job-videos/${video.slug}`,
    title: translate(lang, video.title),
    description: translate(lang, video.caption),
    image: video.poster,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "video.other",
      videos: [{ url: `${siteConfig.url}${video.src}`, type: "video/mp4" }],
    },
  };
}

const dateOptions = { day: "numeric", month: "long", year: "numeric" } as const;

export default async function JobVideoPage(props: PageProps<"/[lang]/job-videos/[slug]">) {
  const { slug } = await props.params;
  const { locale, t, localize } = await getLocalized();
  const video = getWatchVideo(slug);
  if (!video) notFound();
  const service = getServiceBySlug(video.serviceSlug);
  const serviceTitle = service ? localize(service).title : null;
  const dateFormat = new Intl.DateTimeFormat(locale === "ar" ? "ar-AE-u-nu-latn" : "en-GB", dateOptions);
  const landscape = video.orientation === "landscape";
  const others = watchVideos.filter((other) => other.slug !== video.slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: t(video.title),
    description: t(video.caption),
    thumbnailUrl: `${siteConfig.url}${video.poster}`,
    contentUrl: `${siteConfig.url}${video.src}`,
    uploadDate: `${video.uploaded}T00:00:00+04:00`,
    duration: video.duration,
    url: `${siteConfig.url}${localizePath(`/job-videos/${video.slug}`, locale)}`,
    publisher: organizationRef(locale),
  };

  return (
    <>
      <article className="py-10 sm:py-14">
        <Container className="mx-auto flex max-w-4xl flex-col gap-6">
          <Breadcrumbs items={[{ label: t("Job videos"), href: "/job-videos" }, { label: t(video.title) }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{t(video.title)}</h1>
          <video
            controls
            muted
            playsInline
            preload="metadata"
            poster={video.poster}
            aria-label={t(video.title)}
            className={`mx-auto w-full rounded-2xl bg-ink-900 shadow-card ${
              landscape ? "aspect-video object-contain" : "aspect-[9/16] max-h-[640px] max-w-sm object-cover"
            }`}
          >
            <source src={video.src} type="video/mp4" />
          </video>
          <p className="text-sm text-ink-500">
            {t("Recorded on site by our team · {length} · no sound · added {date}", {
              length: clipLength(video.duration),
              date: dateFormat.format(new Date(`${video.uploaded}T12:00:00Z`)),
            })}
          </p>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-ink-700 sm:text-lg">
            {video.description.map((paragraph) => (
              <p key={paragraph}>{t(paragraph)}</p>
            ))}
          </div>
          {service && serviceTitle && (
            <p className="text-base text-ink-700">
              {t("What the full job includes and how to book it:")}{" "}
              <Link href={`/services/${service.slug}`} className="font-semibold text-primary hover:underline">
                {t("{service} in Dubai", { service: serviceTitle })}
              </Link>
            </p>
          )}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        </Container>
      </article>

      {others.length > 0 && (
        <section className="bg-surface py-14">
          <Container className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-ink-900">{t("More videos from our jobs")}</h2>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <li key={other.slug}>
                  <VideoCard video={other} title={t(other.title)} label={t("Length")} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <QuoteSection />
    </>
  );
}
