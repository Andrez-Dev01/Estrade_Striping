import Image from "next/image";
import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="section-pad bg-brand-mist">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow">{SERVICES.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {SERVICES.heading}
          </h2>
          <p className="mt-4 text-brand-ink/70">{SERVICES.paragraph}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.items.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-md border border-black/10 bg-white"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-brand-ink">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
