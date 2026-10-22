import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { services, getServiceGalleryImages } from "@/lib/services-data";
import { getAreasForService } from "@/lib/dubai-areas";
import { images } from "@/lib/images";
import { projects } from "@/lib/projects-data";
import { getPublishedPosts } from "@/lib/blog-data";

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

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
    ...(route === "" && { images: uniqueImages([images.heroHome]) }),
    ...(route === "/projects" && { images: uniqueImages(projects.map((project) => project.image)) }),
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
    images: uniqueImages([service.heroImage, ...getServiceGalleryImages(service)]),
  }));

  const serviceAreaEntries: MetadataRoute.Sitemap = services.flatMap((service) =>
    getAreasForService(service.slug).map((area) => ({
      url: `${siteConfig.url}/services/${service.slug}/${area.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: uniqueImages([images.areas[area.slug] ?? service.heroImage]),
    }))
  );

  const blogEntries: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updated),
    changeFrequency: "monthly",
    priority: 0.6,
    images: uniqueImages([post.image.src]),
  }));

  return [...staticEntries, ...serviceEntries, ...serviceAreaEntries, ...blogEntries];
}
