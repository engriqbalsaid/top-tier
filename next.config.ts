import type { NextConfig } from "next";
import path from "path";
import { ADDED_AREAS, excludedServiceAreas, movedAreaPage, retiredSubServices } from "./src/lib/service-area-rules";
import { toArabicPath, toPublicServicePath } from "./src/i18n/slugs";

// Removed service + area pages and retired sub-service pages, by service.
// Areas added later never had service + area pages, so they need no redirects here.
const removedServicePages: Record<string, string[]> = Object.fromEntries(
  Object.entries(excludedServiceAreas).map(([service, areas]) => [service, areas.filter((area) => !ADDED_AREAS.includes(area))])
);
for (const [service, slugs] of Object.entries(retiredSubServices)) {
  removedServicePages[service] = [...(removedServicePages[service] ?? []), ...slugs];
}

const nextConfig: NextConfig = {
  // Don't advertise the framework in an x-powered-by header.
  poweredByHeader: false,
  turbopack: {
    root: path.join(__dirname),
  },
  experimental: {
    // Off since Nov 2026: inlining put the whole stylesheet (55 KB) into every page twice,
    // once as <style> and again in the RSC payload. As a separate file the HTML shrinks
    // from about 61 KB to 41 KB compressed, the CSS is cached across pages, and the
    // mobile Lighthouse score went from 0.87-0.88 to 0.91-0.96 (FCP unchanged).
    inlineCss: false,
    agentUpgrade: "security",
  },
  // Production builds use webpack (`next build --webpack`). Swap Next's bundled
  // polyfill module for an empty file in the browser bundle: every browser Next
  // supports already has those features, and it costs about 17 KiB.
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /build[\\/]polyfills[\\/]polyfill-module$/,
          path.join(__dirname, "src/lib/empty-polyfill.ts")
        )
      );
    }
    return config;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        // Pre-generated hero images: file names carry a hash of the source.
        source: "/images/hero/opt/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "toptiertechservices.com" }],
        destination: "https://www.toptiertechservices.com/:path*",
        permanent: true,
      },
      // Service + area pages (and retired sub-service pages) that were removed — send them to the service page
      // (its -dubai URL, so there is a single hop). English services end in
      // "-dubai"; both the old and the new source URL are covered.
      ...Object.entries(removedServicePages).flatMap(([service, areas]) =>
        areas.flatMap((area) => {
          // Pages replaced by an area hub go there; the rest go to their service page.
          const moved = movedAreaPage(service, area);
          const destination = moved ?? toPublicServicePath(`/services/${service}`);
          const arabicDestination = moved ? encodeURI(`/ar${toArabicPath(moved)}`) : `/ar/services/${service}`;
          return [
            { source: `/services/${service}/${area}`, destination, permanent: true },
            { source: `/services/${service}-dubai/${area}`, destination, permanent: true },
            { source: `/ar/services/${service}/${area}`, destination: arabicDestination, permanent: true },
          ];
        })
      ),
    ];
  },
  images: {
    deviceSizes: [360, 640, 750, 828, 1080, 1280, 1440, 1920],
    qualities: [60, 70, 75],
    formats: ["image/avif", "image/webp"],
    // Cache optimised images for 31 days (default is 4 hours). Source images are
    // not content-hashed, so give a replaced image a new file name to bust the cache.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
