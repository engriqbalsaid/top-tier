import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { preload } from "react-dom";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { PhoneClickTracker } from "@/components/layout/PhoneClickTracker";
import { WebMcpTools } from "@/components/layout/WebMcpTools";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";
import { isLocale, localeMeta, locales, localizePath } from "@/i18n/config";
import { translate } from "@/i18n/translate";
import { seoOverride } from "@/i18n/seo-overrides";
import { LocaleProvider } from "@/i18n/context";
import { dubaiAreaList, formatAreaWithCity } from "@/lib/dubai-areas";
import { dubaiCity, organizationId, schemaTelephone, websiteId } from "@/lib/schema";

// Fonts are bundled from src/app/fonts (the same files Google Fonts serves) so
// the build never has to download them: a failed Google Fonts request used to
// fail the whole build on the host.
// Lato (English text) is declared in globals.css and served from public/fonts, so its
// @font-face rules ship in the main stylesheet instead of a second render-blocking CSS file.
// Both weights are preloaded on English pages only; Arabic pages use Cairo throughout.
const LATIN_FONTS = ["/fonts/lato-latin-400-v1.woff2", "/fonts/lato-latin-700-v1.woff2"];

// The Arabic typeface (Cairo, variable weight) is declared in globals.css and served from
// public/fonts, so Arabic pages can preload it (preload() in RootLayout) and English pages never
// download it. Without the preload it arrived after first paint on slow phones and the text
// reflowed (CLS 0.17-0.23 on Arabic blog posts on a throttled phone).
const ARABIC_FONTS = ["/fonts/cairo-arabic-v1.woff2", "/fonts/cairo-latin-v1.woff2"];

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Unknown locales are rejected by isLocale() below. Leaving this on lets blog posts
// scheduled after the build render on their publish date instead of returning 404.
export const dynamicParams = true;

// Every page is regenerated at most hourly. Without this, pages with no revalidate of their own
// (homepage, about, contact, area and sub-service pages) were sent with s-maxage=31536000, so the
// hosting CDN could keep serving an edge copy from before a deploy for up to a year.
export const revalidate = 3600;

export async function generateMetadata(props: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  const t = (text: string) => translate(lang, text);
  const brand = t(siteConfig.name);
  const shortBrand = t(siteConfig.shortName);
  // An approved homepage override from the SEO dashboard (seo-overrides.json, key "/" or "/ar").
  const homeOverride = seoOverride(localizePath("/", lang));
  const description = homeOverride?.description ?? t(siteConfig.description);
  const ogTitle = `${brand} | ${t("Property Maintenance & Technical Services in Dubai")}`;

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: brand,
    title: {
      // The full brand name first: people search for it ("top technical services") and the home page must win that.
      default: homeOverride?.title ?? `${brand} | ${t("Property Maintenance in Dubai")}`,
      template: `%s | ${shortBrand}`,
    },
    description,
    keywords: [
      "technical services Dubai",
      "maintenance company Dubai",
      "villa maintenance Dubai",
      "apartment maintenance Dubai",
      "AC maintenance Dubai",
      "plumbing services Dubai",
      "electrical services Dubai",
      "painting services Dubai",
      "property maintenance Dubai",
      "handyman services Dubai",
    ].map((keyword) => t(keyword)),
    // No canonical, hreflang or robots here: each page sets its own (the homepage in
    // [lang]/page.tsx), so a 404 inside a language does not inherit "index, follow"
    // and a canonical to the homepage.
    openGraph: {
      type: "website",
      locale: localeMeta[lang].ogLocale,
      alternateLocale: lang === "en" ? [localeMeta.ar.ogLocale] : [localeMeta.en.ogLocale],
      url: `${siteConfig.url}${localizePath("/", lang)}`,
      siteName: brand,
      title: ogTitle,
      description,
      images: [{ url: images.heroHome, width: 1920, height: 1280 }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [images.heroHome],
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = (text: string) => translate(lang, text);
  const { dir, htmlLang } = localeMeta[lang];

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": organizationId(lang),
    name: t(siteConfig.legalName),
    legalName: siteConfig.legalName,
    foundingDate: siteConfig.establishedDate,
    description: t(siteConfig.description),
    // A real variant of the name (the legal name is in name/legalName).
    alternateName: lang === "ar" ? [siteConfig.legalName, t(siteConfig.name)] : [siteConfig.name],
    image: `${siteConfig.url}/brand/logo.png`,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/logo.png`,
    },
    url: `${siteConfig.url}${localizePath("/", lang)}`,
    hasMap: siteConfig.googleBusinessProfileUrl,
    // sameAs lists outside profiles only. The Arabic and English pages are tied together by hreflang.
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.googleBusinessProfileUrl],
    identifier: {
      "@type": "PropertyValue",
      name: "Trade licence number",
      value: siteConfig.tradeLicenceNumber,
    },
    telephone: schemaTelephone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${t(siteConfig.address.street)}, ${t(siteConfig.address.area)}`,
      addressLocality: t(siteConfig.address.locality),
      addressRegion: t(siteConfig.address.region),
      addressCountry: siteConfig.address.countryCode,
    },
    // Dubai plus every community we have service pages for.
    areaServed: [
      dubaiCity(t),
      ...dubaiAreaList.map((area) => ({
        "@type": "Place",
        name: formatAreaWithCity({ ...area, name: t(area.name) }, t(", Dubai")),
        containedInPlace: { "@type": "City", name: t("Dubai") },
      })),
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: schemaTelephone,
      email: siteConfig.email,
      areaServed: dubaiCity(t),
      availableLanguage: ["English", "Arabic"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId(lang),
    publisher: { "@id": organizationId(lang) },
    name: t(siteConfig.name),
    alternateName: [t("Top Tier"), t("Top Tier Technical Services Dubai")],
    url: `${siteConfig.url}${localizePath("/", lang)}`,
    inLanguage: lang === "ar" ? "ar-AE" : "en-AE",
  };

  if (lang === "en") {
    for (const href of LATIN_FONTS) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  if (lang === "ar") {
    for (const href of ARABIC_FONTS) preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className="h-full antialiased"
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LocaleProvider locale={lang}>
          {/* Only load GTM on the live site so local dev visits don't pollute GA4.
            The dataLayer exists from the start, so phone_click, form and WhatsApp events
            pushed before GTM arrives wait in the queue and are sent when it loads. Consent Mode
            starts as granted (notice-style banner) and switches to denied for visitors who
            declined in the cookie banner (stored in localStorage as tt_cookie_consent). gtm.js
            itself (about 360 KB with the tags it pulls in) loads on the first tap, scroll or
            key press, or 8 s after the page has loaded, whichever comes first. At 3.5 s it
            still landed inside Lighthouse's measuring window and added ~370 ms of blocking
            time on mobile; 8 s keeps it out while visitors who interact load it at once. */}
          {process.env.NODE_ENV === "production" && (
            <>
              <Script id="google-tag-manager" strategy="afterInteractive">
                {`(function(w,d,l,i){w[l]=w[l]||[];function gtag(){w[l].push(arguments);}w.gtag=gtag;
var c='granted';try{if(localStorage.getItem('tt_cookie_consent')==='declined')c='denied';}catch(e){}
gtag('consent','default',{ad_storage:c,analytics_storage:c,ad_user_data:c,ad_personalization:c});
var done=false,ev=['pointerdown','keydown','scroll','touchstart'];
function load(){if(done)return;done=true;ev.forEach(function(e){w.removeEventListener(e,load,{passive:true});});
w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+(l!='dataLayer'?'&l='+l:'');d.head.appendChild(j);}
ev.forEach(function(e){w.addEventListener(e,load,{passive:true});});
function later(){setTimeout(load,8000);}if(d.readyState==='complete')later();else w.addEventListener('load',later);
})(window,document,'dataLayer','${siteConfig.googleTagManagerId}');`}
              </Script>
              <noscript>
                <iframe
                  src={`https://www.googletagmanager.com/ns.html?id=${siteConfig.googleTagManagerId}`}
                  height="0"
                  width="0"
                  style={{ display: "none", visibility: "hidden" }}
                />
              </noscript>
            </>
          )}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
          />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
          >
            {t("Skip to content")}
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppFloatingButton />
          <CookieBanner />
          <PhoneClickTracker />
          <WebMcpTools />
        </LocaleProvider>
      </body>
    </html>
  );
}
