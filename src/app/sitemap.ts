import { areaHubs } from "@/lib/area-hubs";
import { areaPages } from "@/lib/area-pages";
import { areaHeroImage } from "@/lib/area-page-links";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services, getServiceGalleryImages } from "@/lib/services-data";
import { getAreasForService } from "@/lib/dubai-areas";
import { subServicePages } from "@/lib/sub-service-pages";
import { images } from "@/lib/images";
import { areaPhotos } from "@/lib/area-photos";
import { projects } from "@/lib/projects-data";
import { getPublishedPosts } from "@/lib/blog-data";
import { durationSeconds, watchVideos } from "@/lib/service-videos";
import { translate } from "@/i18n/translate";
import { languageAlternates, localizePath } from "@/i18n/config";

// Image sitemap entries for our self-hosted photos (as absolute URLs). External
// stock URLs are skipped: Next.js writes image URLs into the XML unescaped, and
// their `&` query strings would make the whole sitemap invalid.
function uniqueImages(srcs: string[]) {
  return [...new Set(srcs)]
    .filter((src) => src.startsWith("/"))
    .map((src) => `${siteConfig.url}${src}`);
}

// Hourly, so scheduled blog articles are added on their publish date.
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

// Every page exists in English (root URL) and Arabic (/ar), so each path yields
// two sitemap entries that point at each other with hreflang alternates.
function bothLocales(path: string, entry: Omit<Entry, "url" | "alternates">): MetadataRoute.Sitemap {
  const neutral = path === "" ? "/" : path;
  // The page's canonical and hreflang URLs for the home page have no trailing slash,
  // so the sitemap uses the same form.
  const rootWithoutSlash = (url: string) => (url === `${siteConfig.url}/` ? siteConfig.url : url);
  const alternates = {
    languages: Object.fromEntries(
      Object.entries(languageAlternates(neutral, siteConfig.url)).map(([lang, url]) => [lang, rootWithoutSlash(url as string)])
    ),
  };
  return (["en", "ar"] as const).map((locale) => ({
    url: rootWithoutSlash(`${siteConfig.url}${localizePath(neutral, locale)}`),
    alternates,
    ...entry,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/maintenance-contracts",
    "/contact",
    "/blog",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.flatMap((route) =>
    bothLocales(route, {
      ...(route === "" && { images: uniqueImages([images.heroHome]) }),
      ...(route === "/projects" && { images: uniqueImages(projects.map((project) => project.image)) }),
    })
  );

  const serviceEntries: MetadataRoute.Sitemap = services.flatMap((service) =>
    bothLocales(`/services/${service.slug}`, {
      images: uniqueImages([service.heroImage, ...getServiceGalleryImages(service)]),
    })
  );

  const serviceAreaEntries: MetadataRoute.Sitemap = services.flatMap((service) =>
    getAreasForService(service.slug).flatMap((area) =>
      bothLocales(`/services/${service.slug}/${area.slug}`, {
        images: uniqueImages([...(areaPhotos[area.slug]?.map((photo) => photo.src) ?? []), images.areas[area.slug] ?? service.heroImage]),
      })
    )
  );

  const subServiceEntries: MetadataRoute.Sitemap = subServicePages.flatMap((page) =>
    bothLocales(`/services/${page.parent}/${page.slug}`, {
      images: uniqueImages([page.image]),
    })
  );

  const blogEntries: MetadataRoute.Sitemap = getPublishedPosts().flatMap((post) =>
    bothLocales(`/blog/${post.slug}`, {
      lastModified: new Date(post.updated),
      images: uniqueImages([post.image.src]),
    })
  );

  const areaHubEntries: MetadataRoute.Sitemap = areaHubs.flatMap((hub) => bothLocales(`/areas/${hub.slug}`, {}));
  const areaPageEntries: MetadataRoute.Sitemap = [
    ...bothLocales("/areas", {}),
    ...areaPages.flatMap((page) => bothLocales(`/areas/${page.slug}`, { images: uniqueImages([areaHeroImage(page.slug)]) })),
  ];

  // Watch pages carry a video sitemap entry each, in the page's language. Next.js writes these
  // values into the XML unescaped, so titles and captions must not contain & < or >.
  const videoEntries: MetadataRoute.Sitemap = [
    ...bothLocales("/job-videos", {}),
    ...watchVideos.flatMap((video) =>
      bothLocales(`/job-videos/${video.slug}`, {}).map((entry, i) => {
        const locale = i === 0 ? "en" : "ar";
        return {
          ...entry,
          videos: [
            {
              title: translate(locale, video.title),
              description: translate(locale, video.caption),
              thumbnail_loc: `${siteConfig.url}${video.poster}`,
              content_loc: `${siteConfig.url}${video.src}`,
              duration: durationSeconds(video.duration),
              publication_date: `${video.uploaded}T00:00:00+04:00`,
            },
          ],
        };
      })
    ),
  ];

  return [...staticEntries, ...videoEntries, ...serviceEntries, ...subServiceEntries, ...serviceAreaEntries, ...areaHubEntries, ...areaPageEntries, ...blogEntries];
}
