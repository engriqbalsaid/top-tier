import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteSection } from "@/components/home/QuoteSection";
import { VideoCard } from "@/components/videos/VideoCard";
import { watchVideos } from "@/lib/service-videos";
import { getLocalized } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate } from "@/i18n/translate";
import { renderRichText } from "@/lib/rich-text";

export async function generateMetadata(props: PageProps<"/[lang]/job-videos">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({
    locale: lang,
    path: "/job-videos",
    title: translate(lang, "Job Videos: Our Maintenance Work in Dubai"),
    description: translate(
      lang,
      "Short videos recorded on our own jobs in Dubai: water tank cleaning, bathroom tile grouting and ceiling painting, each on its own page."
    ),
  });
}

export default async function JobVideosPage() {
  const { t } = await getLocalized();
  return (
    <>
      <div className="border-b border-ink-100 bg-surface py-10">
        <Container className="flex flex-col gap-4">
          <Breadcrumbs items={[{ label: t("Job videos") }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">{t("Videos from our jobs in Dubai")}</h1>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600 sm:text-lg">
            {t("Short clips our team recorded on site, without sound. Each one shows a step of the work as it was done, with a note on what you are looking at.")}
          </p>
          <p className="max-w-3xl text-base leading-relaxed text-ink-600">
            {renderRichText(t("For photos of finished work across all our trades, see [[our projects|/projects]]."))}
          </p>
        </Container>
      </div>

      <section className="py-16 sm:py-20">
        <Container>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {watchVideos.map((video) => (
              <li key={video.slug}>
                <VideoCard video={video} title={t(video.title)} label={t("Length")} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
