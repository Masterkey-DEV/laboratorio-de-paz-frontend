import { Hero } from "@/components/Hero";
import { InfoSection } from "@/components/InfoSection";
import { ProgramGrid } from "@/components/ProgamGrid";
import type { HeroImage, HeroRef } from "@/components/Hero";
import { getProgramas } from "@/app/actions";
import { HiArrowRight } from "react-icons/hi";
import Link from "next/link";

const STRAPI_BASE_URL = "http://localhost:4000";

export default async function Home() {
  const result = await getProgramas();
  const heroRef: HeroRef = {
    linkRef: "about",
    refTitle: "Conoce nuestra mision",
  };
  const heroImage: HeroImage = {
    src: "https://www.lifeder.com/wp-content/uploads/2020/11/Farotas1-1.jpg",
    alt: "Danzas tradicionales colombianas",
    className: "w-full h-full object-cover",
  };

  if (!result.success) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center p-8 rounded-2xl bg-destructive/10 border border-destructive/20 max-w-md mx-4">
          <p className="text-destructive font-semibold">{result.error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <div data-aos="fade-up">
        <Hero
          title="Construyendo paz ladrillo a ladrillo"
          description="Unete a nuestra comunidad de transformacion social. Juntos podemos crear un mejor pais a traves de la educacion, el dialogo y la convivencia."
          image={heroImage}
          anchor={heroRef}
        />
      </div>

      {/* Info Section */}
      <InfoSection />

      {/* Programs Section */}
      <section id="about" className="py-20 lg:py-28 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div data-aos="fade-up">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Nuestros Programas
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Lo que hacemos
              </h2>
              <p className="text-muted-foreground mt-3 max-w-xl">
                Descubre las iniciativas que transforman comunidades y construyen un futuro de paz.
              </p>
            </div>
            <Link
              href="/programas"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Ver todos los programas
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Programs Grid */}
          <ProgramGrid
            programas={result.data}
            loading={false}
            apiUrl={STRAPI_BASE_URL}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28" data-aos="fade-up">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-12 lg:p-16">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-foreground/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
                Se parte del cambio
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8">
                Tu apoyo hace posible que mas comunidades accedan a programas de educacion y construccion de paz.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90 transition-colors shadow-lg"
                >
                  Donar ahora
                  <HiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
                >
                  Ser voluntario
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
