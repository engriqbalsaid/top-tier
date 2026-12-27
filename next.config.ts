import type { NextConfig } from "next";
import path from "path";

// Content-Security-Policy. Pages are pre-rendered and cached (ISR), so there is no per-request
// nonce: Next's inline bootstrap scripts, the inline GTM loader and the JSON-LD blocks need
// 'unsafe-inline'. Script hosts are the ones the site and its GTM container (GTM-PXWKC2WB) load:
// Google Tag Manager, Google Analytics 4, the Google Ads conversion tag and Ahrefs Web Analytics
// (a Custom HTML tag in GTM). A new GTM tag that loads a script from another host needs that
// host added here. Images and beacons go to many Google country domains (google.ae, ...), so
// img-src and connect-src allow any HTTPS origin; scripts, frames, forms, plugins and <base> are
// locked down. React needs 'unsafe-eval' in development only.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://www.googletagmanager.com https://*.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://analytics.ahrefs.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self' https:",
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.google.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  // Don't advertise the framework in an x-powered-by header.
  poweredByHeader: false,
  turbopack: {
    root: path.join(__dirname),
  },
  experimental: {
    // On again since Dec 2026. Inlining puts the stylesheet into every page twice (as <style>
    // and in the RSC payload): compressed HTML grows from about 45 KB to 64 KB. As a separate
    // file, though, the CSS was requested together with ~135 KB of framework JavaScript and on a
    // slow phone took ~0.8 s to arrive, holding back first paint (live PageSpeed: CSS done at
    // 1.84 s, FCP ~1.8 s). With a 150 ms RTT / 1.6 Mbps connection, inlining moves mobile FCP from
    // 1.7 s to 0.8 s and LCP from 1.7-1.8 s to 1.4 s (home 92-94 -> 96). Local Lighthouse runs
    // without network latency cannot show this: they scored both settings the same (98).
    inlineCss: true,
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
          // Two years, every subdomain included (all must serve HTTPS). Not on the HSTS preload list.
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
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
      {
        // The hosting CDN served .avif files as text/plain (with nosniff), so browsers could
        // reject the preloaded hero. State the type explicitly for every AVIF file.
        source: "/:path*.avif",
        headers: [{ key: "Content-Type", value: "image/avif" }],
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
