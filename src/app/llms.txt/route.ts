import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services-data";
import { getPublishedPosts } from "@/lib/blog-data";

// llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants
// and answer engines, listing what we do and where the detail lives.
// Hourly, so scheduled blog articles are listed on their publish date.
export const revalidate = 3600;

export function GET() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.legalName} is a Dubai property maintenance company covering AC, electrical, plumbing, painting, carpentry, waterproofing, tiling, renovation and maintenance contracts for villas, apartments and offices across Dubai. Phone: ${siteConfig.phoneDisplay}.`,
    "",
    "## Services",
    ...services.map((service) => `- [${service.title}](${siteConfig.url}/services/${service.slug}): ${service.description}`),
    "",
    "## Guides",
    ...getPublishedPosts().map((post) => `- [${post.title}](${siteConfig.url}/blog/${post.slug}): ${post.description}`),
    "",
    "## Company",
    `- [About us](${siteConfig.url}/about)`,
    `- [Maintenance contracts](${siteConfig.url}/maintenance-contracts)`,
    `- [Contact](${siteConfig.url}/contact)`,
  ];

  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
