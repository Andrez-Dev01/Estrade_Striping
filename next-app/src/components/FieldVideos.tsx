import { SectionHeading } from "@/components/SectionHeading";
import { FIELD_VIDEOS } from "@/lib/content";

export function FieldVideos() {
  return (
    <section id="videos" className="section-pad bg-brand-asphalt text-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={FIELD_VIDEOS.eyebrow}
          heading={FIELD_VIDEOS.heading}
          paragraph={FIELD_VIDEOS.paragraph}
          tone="dark"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {FIELD_VIDEOS.items.map((item, index) => (
            <article
              key={item.title}
              className="group"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="overflow-hidden rounded-md border border-white/10 bg-black/40 shadow-soft">
                <video
                  className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  autoPlay
                  muted
                  loop
                  playsInline
                >
                  <source src={item.src} type="video/mp4" />
                </video>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
