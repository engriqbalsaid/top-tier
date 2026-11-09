import type { Metadata, Viewport } from "next";
import { Lato, Cairo } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { PhoneClickTracker } from "@/components/layout/PhoneClickTracker";
import { WebMcpTools } from "@/components/layout/WebMcpTools";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";
import { isLocale, languageAlternates, localeMeta, locales, localizePath } from "@/i18n/config";
import { translate } from "@/i18n/translate";
import { LocaleProvider } from "@/i18n/context";
import { services } from "@/lib/services-data";

const bodyFont = Lato({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const headingFont = Lato({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

// Arabic typeface. Not preloaded, so English pages pay nothing for it.
const arabicFont = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "700", "800"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Unknown locales are rejected by isLocale() below. Leaving this on lets blog posts
// scheduled after the build render on their publish date instead of returning 404.
export const dynamicParams = true;

export async function generateMetadata(props: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLocale(lang)) return {};
  const t = (text: string) => translate(lang, text);
  const brand = t(siteConfig.name);
  const shortBrand = t(siteConfig.shortName);
  const description = t(siteConfig.description);
  const ogTitle = `${brand} | ${t("Property Maintenance & Technical Services in Dubai")}`;

  return {
    metadataBase: new URL(siteConfig.url),
    applicationName: brand,
    title: {
      default: `${brand} | ${t("Maintenance & Repairs in Dubai")}`,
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
    alternates: {
      canonical: localizePath("/", lang),
      languages: languageAlternates("/", siteConfig.url),
      // Markdown version of the homepage for AI agents.
      types: { "text/markdown": lang === "ar" ? "/index.ar.md" : "/index.md" },
    },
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
    robots: {
      index: true,
      follow: true,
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
    "@id": `${siteConfig.url}/#organization`,
    name: t(siteConfig.legalName),
    legalName: siteConfig.legalName,
    description: t(siteConfig.description),
    alternateName: lang === "ar" ? [siteConfig.legalName] : [t(siteConfig.legalName)],
    image: `${siteConfig.url}/brand/logo.png`,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/brand/logo.png`,
    },
    url: `${siteConfig.url}${localizePath("/", lang)}`,
    hasMap: siteConfig.googleBusinessProfileUrl,
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.googleBusinessProfileUrl],
    identifier: {
      "@type": "PropertyValue",
      name: "Trade licence number",
      value: siteConfig.tradeLicenceNumber,
    },
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${t(siteConfig.address.street)}, ${t(siteConfig.address.area)}`,
      addressLocality: t(siteConfig.address.locality),
      addressRegion: t(siteConfig.address.region),
      addressCountry: siteConfig.address.countryCode,
    },
    areaServed: {
      "@type": "City",
      name: t("Dubai"),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.phoneDisplay,
      email: siteConfig.email,
      areaServed: "AE",
      availableLanguage: ["English", "Arabic"],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "20:00",
      },
    ],
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    name: t(siteConfig.name),
    alternateName: [t("Top Tier"), t("Top Tier Technical Services Dubai")],
    url: `${siteConfig.url}/`,
    inLanguage: ["en-AE", "ar-AE"],
  };

  // Names and URLs of the main pages. Google picks sitelinks itself, but a clear
  // navigation list like this helps it understand which pages matter most.
  const navPaths: { name: string; path: string }[] = [
    { name: t("About Us"), path: "/about" },
    { name: t("Our Services"), path: "/services" },
    ...services.slice(0, 8).map((service) => ({ name: t(service.shortTitle), path: `/services/${service.slug}` })),
    { name: t("Projects"), path: "/projects" },
    { name: t("Maintenance Contracts"), path: "/maintenance-contracts" },
    { name: t("Blog"), path: "/blog" },
    { name: t("Contact Us"), path: "/contact" },
  ];
  const siteNavigationSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: navPaths.map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.name,
      url: `${siteConfig.url}${localizePath(item.path, lang)}`,
    })),
  };

  return (
    <html
      lang={htmlLang}
      dir={dir}
      className={`${bodyFont.variable} ${headingFont.variable} ${arabicFont.variable} h-full antialiased`}
    >
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LocaleProvider locale={lang}>
          {/* Only load GTM on the live site so local dev visits don't pollute GA4.
            GTM (and the GA4 / Ads tags inside it) costs ~350 KiB and ~400 ms of main-thread
            time, so it loads on the visitor's first interaction, or 5 s after the page has
            loaded if there is none. phone_click / form_submit events pushed earlier wait in
            dataLayer and are processed when it arrives. */}
          {process.env.NODE_ENV === "production" && (
            <>
              <Script id="google-tag-manager" strategy="afterInteractive">
                {`(function(w,d,l,i){w[l]=w[l]||[];var loaded=false,events=['pointerdown','keydown','touchstart','scroll'];
function load(){if(loaded)return;loaded=true;events.forEach(function(e){w.removeEventListener(e,load)});
w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');
j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+(l!='dataLayer'?'&l='+l:'');d.head.appendChild(j);}
events.forEach(function(e){w.addEventListener(e,load,{passive:true})});
function later(){setTimeout(load,5000)}if(d.readyState==='complete')later();else w.addEventListener('load',later);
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
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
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
          <PhoneClickTracker />
          <WebMcpTools />
        </LocaleProvider>
      </body>
    </html>
  );
}
