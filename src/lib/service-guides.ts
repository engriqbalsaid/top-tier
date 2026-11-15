import { getPublishedPosts, type BlogPost } from "./blog-data";

// Blog guides to show on a service page: the articles that list this service in
// relatedServiceSlugs. Articles where the service comes first (their main subject)
// rank above those that only mention it, then newest first.
export function getGuidesForService(serviceSlug: string, limit = 3): BlogPost[] {
  return getPublishedPosts()
    .filter((post) => post.relatedServiceSlugs.includes(serviceSlug))
    .sort((a, b) => {
      const rank = (post: BlogPost) => post.relatedServiceSlugs.indexOf(serviceSlug);
      return rank(a) - rank(b) || (b.updated ?? b.published).localeCompare(a.updated ?? a.published);
    })
    .slice(0, limit);
}
