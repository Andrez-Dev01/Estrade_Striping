import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { SERVICES } from "@/lib/content";

export function Services() {
  return (
    <section id="services" className="section-pad bg-brand-mist">
      <div className="site-container">
        <SectionHeading
          eyebrow={SERVICES.eyebrow}
          heading={SERVICES.heading}
          paragraph={SERVICES.paragraph}
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.items.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-md border border-black/10 bg-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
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
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-brand-ink">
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
