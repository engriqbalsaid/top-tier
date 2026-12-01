import type { NextConfig } from "next";
import path from "path";
import { ADDED_AREAS, excludedServiceAreas, removedPageTarget, retiredSubServices } from "./src/lib/service-area-rules";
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
    // Branded 404 for URLs that match no route (src/app/global-not-found.tsx). The root
    // layout sits under [lang], so a plain not-found.tsx cannot catch those.
    globalNotFound: true,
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
      // Service + area pages (and retired sub-service pages) that were removed go to the page that
      // best matches the location they targeted (removedPageTarget in src/lib/service-area-rules.ts):
      // a sibling service page in that area, else the area page, never a generic service page.
      // English services end in "-dubai"; both the old and the new source URL are covered.
      // Each redirect lands on the final URL in one hop.
      ...Object.entries(removedServicePages).flatMap(([service, areas]) =>
        areas.flatMap((area) => {
          const target = removedPageTarget(service, area);
          const destination = target.startsWith("/areas/") ? target : toPublicServicePath(target);
          const arabicDestination = encodeURI(`/ar${toArabicPath(target)}`);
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
