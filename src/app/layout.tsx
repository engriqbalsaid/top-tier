import type { Metadata, Viewport } from "next";
import { Lato } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";
import { CallFloatingButton } from "@/components/layout/CallFloatingButton";
import { PhoneClickTracker } from "@/components/layout/PhoneClickTracker";
import { siteConfig } from "@/lib/site-config";
import { images } from "@/lib/images";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: `Property Maintenance & Technical Services Dubai | ${siteConfig.shortName}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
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
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Property Maintenance & Technical Services in Dubai`,
    description: siteConfig.description,
    images: [{ url: images.heroHome, width: 1920, height: 1280 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Property Maintenance & Technical Services in Dubai`,
    description: siteConfig.description,
    images: [images.heroHome],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteConfig.legalName,
  image: `${siteConfig.url}/brand/logo.png`,
  url: siteConfig.url,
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
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    addressCountry: siteConfig.address.countryCode,
  },
  areaServed: {
    "@type": "City",
    name: "Dubai",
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
  name: siteConfig.name,
  alternateName: ["Top Tier", "Top Tier Technical Services Dubai"],
  url: `${siteConfig.url}/`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Only load GTM on the live site so local dev visits don't pollute GA4.
            lazyOnload keeps GTM off the critical path (it loads once the page is idle);
            phone_click / form_submit events pushed earlier wait in dataLayer and are
            processed when it arrives. */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script id="google-tag-manager" strategy="lazyOnload">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${siteConfig.googleTagManagerId}');`}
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CallFloatingButton />
        <WhatsAppFloatingButton />
        <PhoneClickTracker />
      </body>
    </html>
  );
}
