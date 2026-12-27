import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuoteSection } from "@/components/home/QuoteSection";
import { AreaSearch, type AreaCard } from "@/components/areas/AreaSearch";
import { areaHubLinks, areaPages } from "@/lib/area-pages";
import { areaHeroAlt, areaHeroImage } from "@/lib/area-page-links";
import { areaPhotos } from "@/lib/area-photos";
import { getAreaBySlug } from "@/lib/dubai-areas";
import { imageAlts, images } from "@/lib/images";
import { renderRichText } from "@/lib/rich-text";
import { siteConfig } from "@/lib/site-config";
import { getLocalized } from "@/i18n/server";
import { isLocale, localizePath } from "@/i18n/config";
import { buildMetadata } from "@/i18n/metadata";
import { translate, tx } from "@/i18n/translate";

// /areas: every Dubai area we cover, with a search box. Each card links to the
// area page (or, for Downtown Dubai and Meydan, to their area hub).

const title = tx("Areas We Cover in Dubai");
const description = tx(
  "The Dubai areas where Top Tier provides home maintenance and repairs, from Dubai Marina and Palm Jumeirah to Mirdif and Deira. Search for your area."
);

export async function generateMetadata(props: PageProps<"/[lang]/areas">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  return buildMetadata({ locale: lang, path: "/areas", title: translate(lang, title), description: translate(lang, description) });
}

const hubImage = (slug: string): string =>
  areaPhotos[slug]?.[0].src ?? images.areas[slug] ?? images.services["villa-maintenance"];

export default async function AreasPage() {
  const { locale, t, localize: loc } = await getLocalized();

  const pages: AreaCard[] = areaPages.map((page) => {
    const area = getAreaBySlug(page.slug)!;
    return {
      name: t(area.name),
      href: `/areas/${page.slug}`,
      summary: t(page.summary),
      image: areaHeroImage(page.slug),
      imageAlt: t(areaHeroAlt(page.slug) ?? area.name),
      keywords: [area.name, area.alias, t(area.name), ...page.places, ...loc(page.places)].filter(Boolean).join(" ").toLowerCase(),
    };
  });
  const hubs: AreaCard[] = areaHubLinks.map((hub) => ({
    name: t(hub.name),
    href: hub.href,
    summary: t(hub.summary),
    image: hubImage(hub.slug),
    imageAlt: t(areaPhotos[hub.slug]?.[0].alt ?? imageAlts[hubImage(hub.slug)] ?? hub.name),
    keywords: `${hub.name} ${t(hub.name)}`.toLowerCase(),
  }));
  const cards = [...pages, ...hubs].sort((a, b) => a.name.localeCompare(b.name, locale));
  // Creative Commons photos on the cards need a visible credit.
  const credits = [...areaPages.map((page) => page.slug), ...areaHubLinks.map((hub) => hub.slug)]
    .flatMap((slug) => {
      const photo = areaPhotos[slug]?.[0];
      const name = getAreaBySlug(slug)?.name ?? areaHubLinks.find((hub) => hub.slug === slug)?.name;
      return photo && name ? [{ name: t(name), photo }] : [];
    })
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  const pageUrl = `${siteConfig.url}${localizePath("/areas", locale)}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t(title),
    description: t(description),
    url: pageUrl,
    inLanguage: locale === "ar" ? "ar-AE" : "en-AE",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: cards.map((card, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: card.name,
        url: `${siteConfig.url}${localizePath(card.href, locale)}`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="border-b border-ink-100 bg-surface">
        <Container className="flex flex-col items-center gap-5 py-14 text-center sm:py-16">
          <div className="self-start">
            <Breadcrumbs items={[{ label: t("Areas We Cover") }]} />
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-5xl">{t(title)}</h1>
          <p data-speakable="" className="max-w-2xl text-lg leading-relaxed text-ink-600">
            {t("We carry out home maintenance and repairs across Dubai. Find your area to see what homes there need and the services we offer.")}
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16">
        <Container className="flex flex-col gap-10">
          <AreaSearch
            areas={cards}
            text={{
              label: t("Search for your area"),
              placeholder: t("Search an area or community, e.g. JVC"),
              empty: t("No area matches your search. Contact us and we'll confirm whether we cover your location."),
              count: t("{count} areas"),
              pages: t("Area pages"),
              previous: t("Previous page"),
              next: t("Next page"),
              page: t("Page {page}"),
            }}
          />
          <p className="mx-auto max-w-2xl text-center text-sm text-ink-500">
            {renderRichText(t("Don't see your area listed? [[Contact us|/contact]] to confirm coverage for your location."))}
          </p>
          {credits.length > 0 && (
            <details className="mx-auto w-full max-w-3xl text-xs text-ink-500">
              <summary className="cursor-pointer text-center font-semibold text-ink-600">{t("Photo credits")}</summary>
              <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                {credits.map(({ name, photo }) => (
                  <li key={photo.src}>
                    <span className="font-semibold text-ink-700">{name}</span> ·{" "}
                    <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      {photo.author}
                    </a>
                    ,{" "}
                    <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">
                      {photo.license}
                    </a>
                    , {t("via Wikimedia Commons")}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </Container>
      </section>

      <QuoteSection />
    </>
  );
}
