import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { FieldVideos } from "@/components/FieldVideos";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FieldVideos />
      <Gallery />
      <Services />
      <Reviews />
      <Faq />
      <ContactForm />
    </>
  );
}
