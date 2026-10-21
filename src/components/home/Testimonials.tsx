import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/testimonials-data";
import { siteConfig } from "@/lib/site-config";

export function Testimonials() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow="Google Reviews" title="What Our Customers Say" description="Reviews our customers have left for us on Google." />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <figure
              key={index}
              className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-card"
            >
              <Quote className="h-6 w-6 text-red-200" aria-hidden="true" />
              <div className="flex gap-0.5" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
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
                  Google review · {testimonial.propertyType}
                  {testimonial.location ? ` · ${testimonial.location}` : ""}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="text-center text-sm">
          <a href={siteConfig.googleBusinessProfileUrl} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline">
            Read all our reviews on Google
          </a>
        </p>
        {testimonials.some((testimonial) => testimonial.placeholder) && (
          <p className="text-center text-xs text-ink-400">
            Sample reviews shown for illustration — to be replaced with verified customer feedback.
          </p>
        )}
      </Container>
    </section>
  );
}
