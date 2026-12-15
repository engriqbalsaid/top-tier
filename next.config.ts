import type { NextConfig } from "next";
import path from "path";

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
        // Pages (not files, /_next or /api). Hostinger's CDN caches HTML only when the response
        // says "public"; without it every visit went back to the server (x-hcdn-cache-status:
        // DYNAMIC, 0.35-0.85 s before the first byte). Kept short so a deploy shows within
        // minutes and a cached page never points at script files a new build has removed.
        // Same plain "s-maxage" form as the homepage, which the CDN already cached; URLs with a
        // query string (?_rsc= navigation data) are never cached by the CDN, so they stay separate.
        // Agents asking for Markdown get a private response from /api/markdown instead.
        source: "/:path((?!_next/|api/)[^.]*)",
        missing: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
        headers: [{ key: "Cache-Control", value: "public, s-maxage=300" }],
      },
      {
        // Self-hosted fonts (public/fonts): versioned file names, so they can be cached for a year.
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Pre-generated hero images: file names carry a hash of the source.
        source: "/images/hero/opt/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // Page URLs (bare domain, old URLs, removed pages) are redirected by src/proxy.ts, which sends
    // one 301 straight to the final URL. This rule only covers what the proxy does not run on:
    // files (sitemap.xml, robots.txt, images), /api and /_next on the bare domain.
    return [
      {
        source: "/:path((?:api|_next)(?:/.*)?|.*\\..*)",
        has: [{ type: "host", value: "toptiertechservices.com" }],
        destination: "https://www.toptiertechservices.com/:path",
        statusCode: 301,
      },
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
