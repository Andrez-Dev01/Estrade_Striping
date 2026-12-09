import { SectionHeading } from "@/components/SectionHeading";
import { REVIEWS } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-brand-asphalt text-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={REVIEWS.eyebrow}
          heading={REVIEWS.heading}
          paragraph={REVIEWS.paragraph}
          tone="dark"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {REVIEWS.items.map((review) => (
            <blockquote
              key={review.name}
              className="rounded-md border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:bg-white/[0.07] sm:p-7"
            >
              <p className="text-brand-orange" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-[0.95rem]">
                “{review.quote}”
              </p>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold">{review.name}</p>
                <p className="mt-0.5 text-sm text-white/55">{review.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
