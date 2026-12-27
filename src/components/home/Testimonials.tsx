import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials as allTestimonials } from "@/lib/testimonials-data";
import { getLocalized } from "@/i18n/server";
import { siteConfig } from "@/lib/site-config";
import { TestimonialsSlider } from "./TestimonialsSlider";

// `limit` caps how many reviews are shown (the home page shows six, the About page shows all).
// `topic` (e.g. "painting") moves reviews that mention that job to the front, for service pages.
// The reviews are shown in a Google-style slider that scrolls left and right.
export async function Testimonials({ limit, topic }: { limit?: number; topic?: string } = {}) {
  const { t, localize } = await getLocalized();
  // Reviewer names stay as written; only the review text and labels are translated.
  const testimonials = localize(allTestimonials)
    .map((item, i) => ({ ...item, name: allTestimonials[i].name, matches: Boolean(topic && allTestimonials[i].topics?.includes(topic)) }))
    .sort((a, b) => Number(b.matches) - Number(a.matches))
    .slice(0, limit);
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow={t("Google Reviews")} title={t("What Our Customers Say")} description={t("Reviews our customers have left for us on Google.")} />

        <TestimonialsSlider
          reviews={testimonials.map((testimonial) => ({
            name: testimonial.name,
            rating: testimonial.rating,
            review: testimonial.review,
            meta: [t("Google review"), testimonial.propertyType, testimonial.location].filter(Boolean).join(" · "),
            ratingLabel: t("{rating} out of 5 stars", { rating: testimonial.rating }),
          }))}
          text={{
            previous: t("Previous reviews"),
            next: t("Next reviews"),
            readMore: t("Read more"),
            showLess: t("Show less"),
            google: t("Google review"),
          }}
        />
        <p className="text-center text-sm">
          <a href={siteConfig.googleProfileShareUrl} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">
            {t("Read all our reviews on Google")}
          </a>
        </p>
        {testimonials.some((testimonial) => testimonial.placeholder) && (
          <p className="text-center text-xs text-ink-500">
            {t("Sample reviews shown for illustration — to be replaced with verified customer feedback.")}
          </p>
        )}
      </Container>
    </section>
  );
}
