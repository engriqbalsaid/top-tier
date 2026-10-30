// Centralized business/contact configuration.
// Update values here to change contact info sitewide.

const WHATSAPP_NUMBER = "971528277836"; // international format, no + or spaces (for wa.me links)

export const siteConfig = {
  name: "Top Tier Technical Services",
  shortName: "Top Tier",
  legalName: "Top Tier Technical Services LLC",
  description:
    "Professional technical maintenance, repair and renovation services for villas, apartments, offices and commercial properties across Dubai.",
  url: "https://www.toptiertechservices.com",
  locale: "en_AE",

  phoneDisplay: "+971 52 827 7836",
  phoneHref: "tel:+971528277836",

  whatsappNumber: WHATSAPP_NUMBER,
  whatsappHref: (message?: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}${
      message ? `?text=${encodeURIComponent(message)}` : ""
    }`,
  whatsappDefaultMessage:
    "Hi Top Tier Technical Services, I'd like to request a quote for a maintenance service in Dubai.",

  email: "info@toptiertechservices.com",

  address: {
    street: "Al Shaikh Building 05",
    area: "Al Khabeesi",
    full: "Al Shaikh Building 05, Al Khabeesi, Dubai",
    locality: "Dubai",
    region: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
  },

  // Date service content was last reviewed (shown in page bylines).
  contentUpdated: "2026-10-21",

  hours: [
    { days: "Monday – Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Emergency call-outs only" },
  ],

  tradeLicenceNumber: "1381823",
  // Google Business Profile (knowledge panel), used for "read our reviews" links and schema sameAs.
  googleBusinessProfileUrl: "https://www.google.com/search?kgmid=/g/11ln7mnpcd",

  social: {
    instagram: "https://www.instagram.com/toptiertechservices",
    facebook: "https://www.facebook.com/toptiertechservices",
  },

  googleTagManagerId: "GTM-PXWKC2WB",
} as const;

export type SiteConfig = typeof siteConfig;
