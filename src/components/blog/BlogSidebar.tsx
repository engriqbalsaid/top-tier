import Link from "@/i18n/link";
import { BlogTocLinks, type TocItem } from "./BlogTocLinks";
import { getT } from "@/i18n/server";

export interface RelatedPostLink {
  slug: string;
  title: string;
}

// Sticky box beside an article: in-page table of contents plus related guides.
export async function BlogSidebar({ items, related }: { items: TocItem[]; related: RelatedPostLink[] }) {
  const t = await getT();
  return (
    <aside className="lg:sticky lg:top-28 lg:self-start" aria-label={t("Article navigation")}>
      <div className="flex max-h-[calc(100vh-8rem)] flex-col gap-6 overflow-y-auto rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
        <nav aria-label={t("On this page")}>
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-primary">{t("On this page")}</p>
          <BlogTocLinks items={items} />
        </nav>
        {related.length > 0 && (
          <div className="border-t border-ink-100 pt-5">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-primary">{t("Related guides")}</p>
            <ul className="flex flex-col gap-3">
              {related.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-semibold leading-snug text-ink-800 hover:text-primary hover:underline"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
