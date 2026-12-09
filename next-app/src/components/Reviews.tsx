import { REVIEWS } from "@/lib/content";

export function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-brand-asphalt text-white">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow text-brand-blue">{REVIEWS.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {REVIEWS.heading}
          </h2>
          <p className="mt-4 text-white/70">{REVIEWS.paragraph}</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {REVIEWS.items.map((review) => (
            <blockquote
              key={review.name}
              className="rounded-md border border-white/10 bg-white/5 p-6"
            >
              <p className="text-brand-orange" aria-label="5 out of 5 stars">
                ★★★★★
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                “{review.quote}”
              </p>
              <footer className="mt-6">
                <p className="font-semibold">{review.name}</p>
                <p className="text-sm text-white/55">{review.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
