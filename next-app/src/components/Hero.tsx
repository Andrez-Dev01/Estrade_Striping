import { BUSINESS, HERO } from "@/lib/content";

export function Hero() {
  return (
    <section className="relative isolate min-h-[90vh] overflow-hidden bg-brand-asphalt text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover animate-fade-in"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/image1.jpeg"
      >
        <source src={HERO.video} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-asphalt via-brand-asphalt/88 to-brand-asphalt/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-asphalt/85 via-transparent to-brand-asphalt/25" />

      <div className="site-container relative flex min-h-[90vh] items-end pb-20 pt-28 sm:items-center sm:pb-28">
        <div className="max-w-2xl animate-fade-up">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-white sm:text-base">
            {BUSINESS.name}
          </p>
          <p className="mt-3 eyebrow text-brand-orange">{HERO.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {HERO.heading}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {HERO.paragraph}
          </p>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
            {HERO.bullets.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-orange" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn-primary">
              Call {BUSINESS.phoneDisplay}
            </a>
            <a href="#gallery" className="btn-secondary">
              See Our Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
