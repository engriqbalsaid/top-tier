import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";
import { generalFaqs } from "@/lib/faq-data";
import { getPublishedPosts } from "@/lib/blog-data";
import { localizePath, type Locale } from "@/i18n/config";
import { localize, translate, type TParams } from "@/i18n/translate";
import { areaHubLinks, areaPages } from "@/lib/area-pages";
import { getAreaBySlug, getAreasForService } from "@/lib/dubai-areas";
import { subServicePages } from "@/lib/sub-service-pages";

// [[link text|/path]] in the data becomes a Markdown link with an absolute URL.
const richTextToMarkdown = (text: string, toUrl: (path: string) => string) =>
  text.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_m, label: string, href: string) => `[${label}](${href.startsWith("/") ? toUrl(href) : href})`);

// Plain-text / Markdown versions of the site for AI agents and answer engines.
// Shared by /llms.txt, the Markdown homepage (served for Accept: text/markdown)
// and the MCP server, so they all say the same thing.

function helpers(locale: Locale) {
  const t = (text: string, params?: TParams) => translate(locale, text, params);
  const url = (path: string) => `${siteConfig.url}${localizePath(path, locale)}`;
  return { t, url };
}

export function businessSummary(locale: Locale): string {
  const { t } = helpers(locale);
  return t(
    "{name} is a Dubai property maintenance company covering AC, electrical, plumbing, painting, carpentry, waterproofing, tiling, renovation and maintenance contracts for villas, apartments and offices across Dubai. Phone: {phone}.",
    { name: t(siteConfig.legalName), phone: siteConfig.phoneDisplay }
  );
}

export function serviceList(locale: Locale) {
  const { url } = helpers(locale);
  return localize(locale, services).map((service) => ({
    slug: service.slug,
    title: service.title,
    description: service.description,
    url: url(`/services/${service.slug}`),
  }));
}

export function contactInfo(locale: Locale) {
  const { t, url } = helpers(locale);
  return {
    name: t(siteConfig.legalName),
    phone: siteConfig.phoneDisplay,
    whatsapp: siteConfig.whatsappHref(),
    email: siteConfig.email,
    address: `${t(siteConfig.address.street)}, ${t(siteConfig.address.area)}, ${t(siteConfig.address.locality)}`,
    hours: siteConfig.hours.map((h) => `${t(h.days)}: ${t(h.time)}`),
    tradeLicenceNumber: siteConfig.tradeLicenceNumber,
    established: siteConfig.establishedDate,
    owner: siteConfig.owner,
    contactPage: url("/contact"),
  };
}

function contactLines(locale: Locale): string[] {
  const { t } = helpers(locale);
  const contact = contactInfo(locale);
  return [
    `- ${t("Phone")}: ${contact.phone}`,
    `- WhatsApp: ${contact.whatsapp}`,
    `- ${t("Email")}: ${contact.email}`,
    `- ${t("Address")}: ${contact.address}`,
    ...contact.hours.map((line) => `- ${line}`),
  ];
}

// The llms.txt file for one language (https://llmstxt.org): one H1, a summary
// blockquote, then H2 sections of links.
export function llmsSection(locale: Locale): string[] {
  const { t, url } = helpers(locale);
  const posts = localize(locale, getPublishedPosts());
  return [
    `# ${t(siteConfig.name)}`,
    "",
    `> ${businessSummary(locale)}`,
    "",
    `## ${t("Services")}`,
    `- [${t("All services")}](${url("/services")})`,
    ...serviceList(locale).map((service) => `- [${service.title}](${service.url}): ${service.description}`),
    "",
    `## ${t("Specific services")}`,
    ...localize(locale, subServicePages).map(
      (page) => `- [${page.title}](${url(`/services/${page.parent}/${page.slug}`)}): ${page.metaDescription}`
    ),
    "",
    `## ${t("Services by area")}`,
    ...localize(locale, services).flatMap((service) =>
      getAreasForService(service.slug).map(
        (area) =>
          `- [${t("{service} in {area}", { service: service.shortTitle, area: t(area.name) })}](${url(`/services/${service.slug}/${area.slug}`)})`
      )
    ),
    "",
    `## ${t("Areas")}`,
    `- [${t("Areas We Cover in Dubai")}](${url("/areas")}): ${t("Every Dubai area we serve, with a search box.")}`,
    ...areaPages.map((page) => {
      const area = getAreaBySlug(page.slug)!;
      return `- [${t(area.name)}](${url(`/areas/${page.slug}`)}): ${t(page.summary)}`;
    }),
    ...areaHubLinks.map((hub) => `- [${t(hub.name)}](${url(hub.href)}): ${t(hub.summary)}`),
    "",
    `## ${t("Guides")}`,
    `- [${t("Blog")}](${url("/blog")})`,
    ...posts.map((post) => `- [${post.title}](${url(`/blog/${post.slug}`)}): ${post.description}`),
    "",
    `## ${t("Company")}`,
    `- [${t("Home")}](${url("/")})`,
    `- [${t("About us")}](${url("/about")})`,
    `- [${t("Projects")}](${url("/projects")})`,
    `- [${t("Maintenance contracts")}](${url("/maintenance-contracts")})`,
    `- [${t("Contact")}](${url("/contact")})`,
    "",
    `## ${t("Contact")}`,
    ...contactLines(locale),
    "",
    // llms.txt allows one H1 per file, so each language has its own file and links to the other.
    `## ${t("Optional")}`,
    locale === "en"
      ? `- [العربية (Arabic)](${siteConfig.url}/llms.ar.txt): ${t("The same site map in Arabic.")}`
      : `- [English](${siteConfig.url}/llms.txt): ${t("The same site map in English.")}`,
  ];
}

// Markdown version of the homepage.
export function homeMarkdown(locale: Locale): string {
  const { t, url } = helpers(locale);
  const faqs = localize(locale, generalFaqs);
  const lines = [
    `# ${t("Property Maintenance & Technical Services Dubai")}`,
    "",
    `> ${businessSummary(locale)}`,
    "",
    `## ${t("What Is Top Tier Technical Services?")}`,
    "",
    t(
      "Top Tier Technical Services is a Dubai-based company that maintains and repairs properties. One team covers AC, electrical, plumbing, painting, carpentry and general repairs for villas, apartments, offices and shops, as one-off jobs or on a regular schedule, with a written quotation before any work starts."
    ),
    "",
    `## ${t("How Do I Book a Service?")}`,
    "",
    t(
      "Send us a message on WhatsApp, call us or fill in the quote form with your area, the type of property and a photo of the problem. We confirm the scope and price before work starts, then agree a visit time that suits you."
    ),
    "",
    `## ${t("Services")}`,
    "",
    ...serviceList(locale).map((service) => `- [${service.title}](${service.url}): ${service.description}`),
    "",
    `## ${t("Contact")}`,
    "",
    ...contactLines(locale),
    "",
    `## ${t("Frequently Asked Questions")}`,
    "",
    ...faqs.flatMap((faq) => [`### ${faq.question}`, "", richTextToMarkdown(faq.answer, url), ""]),
    `## ${t("Company")}`,
    "",
    `- [${t("About us")}](${url("/about")})`,
    `- [${t("Maintenance contracts")}](${url("/maintenance-contracts")})`,
    `- [${t("Projects")}](${url("/projects")})`,
    `- [${t("Blog")}](${url("/blog")})`,
  ];
  return lines.join("\n") + "\n";
}

export const markdownHeaders = (locale: Locale): HeadersInit => ({
  "Content-Type": "text/markdown; charset=utf-8",
  "Content-Language": locale === "ar" ? "ar-AE" : "en-AE",
  Vary: "Accept",
  Link: `<${siteConfig.url}${localizePath("/", locale)}>; rel="canonical"; type="text/html"`,
});
