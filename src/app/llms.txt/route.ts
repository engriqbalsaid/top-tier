import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";
import { getPublishedPosts } from "@/lib/blog-data";
import { localizePath, type Locale } from "@/i18n/config";
import { localize, translate } from "@/i18n/translate";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants
// and answer engines, listing what we do and where the detail lives. The site is
// bilingual, so an Arabic section follows the English one.
// Hourly, so scheduled blog articles are listed on their publish date.
export const revalidate = 3600;

function section(locale: Locale): string[] {
  const t = (text: string, params?: Record<string, string | number>) => translate(locale, text, params);
  const url = (path: string) => `${siteConfig.url}${localizePath(path, locale)}`;
  const localServices = localize(locale, services);
  const posts = localize(locale, getPublishedPosts());

  return [
    `# ${t(siteConfig.name)}`,
    "",
    `> ${t(
      "{name} is a Dubai property maintenance company covering AC, electrical, plumbing, painting, carpentry, waterproofing, tiling, renovation and maintenance contracts for villas, apartments and offices across Dubai. Phone: {phone}.",
      { name: t(siteConfig.legalName), phone: siteConfig.phoneDisplay }
    )}`,
    "",
    `## ${t("Services")}`,
    ...localServices.map((service) => `- [${service.title}](${url(`/services/${service.slug}`)}): ${service.description}`),
    "",
    `## ${t("Guides")}`,
    ...posts.map((post) => `- [${post.title}](${url(`/blog/${post.slug}`)}): ${post.description}`),
    "",
    `## ${t("Company")}`,
    `- [${t("About us")}](${url("/about")})`,
    `- [${t("Maintenance contracts")}](${url("/maintenance-contracts")})`,
    `- [${t("Contact")}](${url("/contact")})`,
  ];
}

export function GET() {
  const lines = [
    ...section("en"),
    "",
    "---",
    "",
    "# النسخة العربية (Arabic version)",
    "",
    ...section("ar"),
  ];

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
