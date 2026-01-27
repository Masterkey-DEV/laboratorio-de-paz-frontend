import { Hero } from "@/components/Hero";
import { InfoSection } from "@/components/InfoSection";
import { ProgramGrid } from "@/components/ProgamGrid";
import type { HeroImage, HeroRef } from "@/components/Hero";
import { getProgramas } from "@/app/actions";

const STRAPI_BASE_URL = "http://localhost:4000";

export default async function Home() {
  const result = await getProgramas();
  const heroRef: HeroRef = {
    linkRef: "about",
    refTitle: "se parte del cambio",
  };
  const heroImage: HeroImage = {
    src: "https://www.lifeder.com/wp-content/uploads/2020/11/Farotas1-1.jpg",
    alt: "Danzas tradicionales",
    className: "w-full h-[52vh] md:h-[64vh] object-cover",
  };

  // Manejo de error simple en el servidor
  if (!result.success) {
    return (
      <div className="py-20 text-center text-red-500 font-semibold">
        {result.error}
      </div>
    );
  }
  return (
    <main>
      <div data-aos="fade-up">
        <Hero
          title="construyendo paz ladrillo a ladrillo"
          description="se parte del cambio hacia un mejor pais"
          image={heroImage}
          anchor={heroRef}
        />
      </div>

      <InfoSection />

      <section id="about" className="mt-10 mb-20">
        <h3
          className="text-center text-3xl font-bold text-slate-900 dark:text-white mb-12"
          data-aos="fade-up"
        >
          Lo que hacemos
        </h3>

        <ProgramGrid
          programas={result.data}
          loading={false}
          apiUrl={STRAPI_BASE_URL}
        />
      </section>
    </main>
  );
}
