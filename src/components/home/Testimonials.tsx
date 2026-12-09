import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials as allTestimonials } from "@/lib/testimonials-data";
import { getLocalized } from "@/i18n/server";
import { siteConfig } from "@/lib/site-config";

// `limit` caps how many reviews are shown (the home page shows six, the About page shows all).
export async function Testimonials({ limit }: { limit?: number } = {}) {
  const { t, localize } = await getLocalized();
  // Reviewer names stay as written; only the review text and labels are translated.
  const testimonials = localize(allTestimonials)
    .map((item, i) => ({ ...item, name: allTestimonials[i].name }))
    .slice(0, limit);
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow={t("Google Reviews")} title={t("What Our Customers Say")} description={t("Reviews our customers have left for us on Google.")} />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={index}
              className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-card"
            >
              <Quote className="h-6 w-6 text-red-200" aria-hidden="true" />
              <div className="flex gap-0.5" role="img" aria-label={t("{rating} out of 5 stars", { rating: testimonial.rating })}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < testimonial.rating ? "fill-primary text-primary" : "text-ink-200"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="whitespace-pre-line text-sm leading-relaxed text-ink-700">
                &ldquo;{testimonial.review}&rdquo;
              </blockquote>
              <figcaption className="mt-auto text-sm">
                <span className="block font-bold text-ink-900">{testimonial.name}</span>
                <span className="text-ink-500">
                  {t("Google review")}
                  {testimonial.propertyType ? ` · ${testimonial.propertyType}` : ""}
                  {testimonial.location ? ` · ${testimonial.location}` : ""}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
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
