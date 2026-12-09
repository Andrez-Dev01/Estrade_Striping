import Image from "next/image";
import { GALLERY } from "@/lib/content";

export function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="eyebrow">{GALLERY.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {GALLERY.heading}
          </h2>
          <p className="mt-4 text-brand-ink/70">{GALLERY.paragraph}</p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {GALLERY.images.map((image) => (
            <div
              key={image.src}
              className="relative aspect-square overflow-hidden rounded-md bg-brand-mist"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
