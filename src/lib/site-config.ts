// Centralized business/contact configuration.
// Update values here to change contact info sitewide.

const WHATSAPP_NUMBER = "971528277836"; // international format, no + or spaces (for WhatsApp click-to-chat links)

export const siteConfig = {
  name: "Top Tier Technical Services",
  shortName: "Top Tier",
  legalName: "Top Tier Technical Services LLC",
  description:
    "Professional property maintenance, repair and renovation services for villas, apartments, offices and commercial properties across Dubai.",
  url: "https://www.toptiertechservices.com",
  locale: "en_AE",

  phoneDisplay: "+971 52 827 7836",
  phoneHref: "tel:+971528277836",

  whatsappNumber: WHATSAPP_NUMBER,
  // WhatsApp's documented click-to-chat link. wa.me answers with a 302 to this same
  // address, so linking to it directly saves a hop for visitors and link checkers.
  whatsappHref: (message?: string) =>
    `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}${
      message ? `&text=${encodeURIComponent(message)}` : ""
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
    { days: "Monday – Saturday", time: "8:00 AM – 8:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  tradeLicenceNumber: "1381823",
  // Company facts given by the owner (2026-12-09). The licence type is the owner's wording;
  // the issuing authority was not stated, so do not name one.
  establishedLabel: "July 2024",
  establishedDate: "2024-07",
  licenceType: "Mainland LLC",
  owner: "Muhammad Tayyib",
  // Google Business Profile (knowledge panel), used for "read our reviews" links and schema sameAs.
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJe8HrXtewVgARXQ4LZMawVoA",
  googleBusinessProfileUrl: "https://maps.google.com/maps?cid=9247773250980351581",
  // Owner's share link for the same profile (resolves to the same knowledge panel). Used for the
  // visible "read our reviews" links; schema keeps the stable maps cid link above.
  googleProfileShareUrl: "https://share.google/iZk2ple3Sj4YWNXDT",
  // Turn-by-turn directions to the same listing (same place ID as the review link).
  googleDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Top%20Tier%20Technical%20Services%20Dubai&destination_place_id=ChIJe8HrXtewVgARXQ4LZMawVoA",

  social: {
    instagram: "https://www.instagram.com/toptiertechservices",
    facebook: "https://www.facebook.com/toptiertechservices",
  },

  googleTagManagerId: "GTM-PXWKC2WB",
} as const;

export type SiteConfig = typeof siteConfig;
