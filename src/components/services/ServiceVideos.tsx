import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { serviceVideos } from "@/lib/service-videos";
import Link from "@/i18n/link";
import { getT } from "@/i18n/server";

// Silent on-site job videos for a service page. Each clip also has its own watch page
// (/job-videos/<slug>), which carries the VideoObject structured data: Google indexes a video
// only on a page where it is the main content.
export async function ServiceVideos({ slug }: { slug: string }) {
  const entry = serviceVideos[slug];
  if (!entry) return null;
  const t = await getT();

  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container className="mx-auto flex max-w-4xl flex-col gap-8">
        <SectionHeading align="left" title={t(entry.heading)} description={t(entry.intro)} compact />
        <div className={entry.videos.length > 1 ? "grid grid-cols-1 gap-6 sm:grid-cols-2" : "grid grid-cols-1 gap-6"}>
          {entry.videos.map((video) => (
            <figure
              key={video.src}
              className={
                video.orientation === "landscape"
                  ? "flex flex-col gap-3"
                  : "mx-auto flex w-full max-w-sm flex-col gap-3"
              }
            >
              <video
                controls
                muted
                playsInline
                preload="none"
                poster={video.poster}
                aria-label={t(video.title)}
                className={`mx-auto w-full rounded-2xl bg-ink-900 shadow-card ${
                  video.orientation === "landscape"
                    ? "aspect-video object-contain"
                    : "aspect-[9/16] max-h-[540px] object-cover"
                }`}
              >
                <source src={video.src} type="video/mp4" />
              </video>
              <figcaption className="flex flex-col gap-1 text-sm leading-relaxed text-ink-600">
                <span>{t(video.caption)}</span>
                <Link href={`/job-videos/${video.slug}`} className="font-semibold text-primary hover:underline">
                  {t("Watch this video on its own page")}
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
