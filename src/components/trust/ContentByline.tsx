import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

// Who wrote the page and when it was last reviewed. Update
// siteConfig.contentUpdated whenever service content is revised.
export function ContentByline() {
  const updated = new Date(siteConfig.contentUpdated);
  const label = updated.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="border-b border-ink-100 bg-white">
      <Container className="py-3 text-xs text-ink-500 sm:text-sm">
        Written and reviewed by the{" "}
        <Link href="/about" className="font-semibold text-ink-700 hover:text-primary hover:underline">
          {siteConfig.name}
        </Link>{" "}
        team in Dubai · Last updated <time dateTime={siteConfig.contentUpdated}>{label}</time>
      </Container>
    </div>
  );
}
