import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { GALLERY } from "@/lib/content";

export function Gallery() {
  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow={GALLERY.eyebrow}
          heading={GALLERY.heading}
          paragraph={GALLERY.paragraph}
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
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
