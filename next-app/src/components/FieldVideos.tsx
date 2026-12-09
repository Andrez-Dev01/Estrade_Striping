import { FIELD_VIDEOS } from "@/lib/content";

export function FieldVideos() {
  return (
    <section id="videos" className="section-pad bg-brand-asphalt text-white">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow text-brand-blue">{FIELD_VIDEOS.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {FIELD_VIDEOS.heading}
          </h2>
          <p className="mt-4 text-white/75">{FIELD_VIDEOS.paragraph}</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FIELD_VIDEOS.items.map((item) => (
            <article key={item.title} className="group">
              <div className="overflow-hidden rounded-md border border-white/10 bg-black/40">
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
              <h3 className="mt-4 font-display text-xl font-semibold">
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
