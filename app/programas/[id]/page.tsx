"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  HiOutlineLocationMarker,
  HiOutlineCalendar,
  HiOutlineArrowLeft,
  HiOutlineTag,
} from "react-icons/hi";

// Importaciones de Shadcn Carousel
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay"; // para que se mueva solo

const STRAPI_URL = "http://localhost:4000";

export default function Programas() {
  const [programa, setPrograma] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const params = useParams();
  const router = useRouter();
  const id = params.id;

  useEffect(() => {
    async function fetchPrograma() {
      try {
        const response = await fetch(
          `${STRAPI_URL}/api/programas/${id}?populate=*`
        );
        if (!response.ok)
          throw new Error("No se pudo obtener la información del programa");
        const json = await response.json();
        setPrograma(json.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchPrograma();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );

  if (error || !programa)
    return (
      <div className="py-20 text-center text-red-500 font-semibold">
        {error || "Programa no encontrado"}
      </div>
    );

  const { Titulo, Descripcion, Ubicacion, Fecha, Imagenes, linea_de_accion } =
    programa;

  // Función para obtener la mejor URL de imagen disponible
  const getImageUrl = (imgObj: any) => {
    const formats = imgObj?.formats;
    const selected = formats?.large?.url || formats?.medium?.url || imgObj?.url;
    return selected ? `${STRAPI_URL}${selected}` : "/placeholder-image.jpg"; //TODO imagen de placeholder que pereza
  };

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Botón Volver */}
      <nav className="max-w-7xl mx-auto px-4 py-6">
        <button
          onClick={() => router.back()}
          type="button"
          className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors group"
        >
          <HiOutlineArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span>Volver a programas</span>
        </button>
      </nav>

      {/* Hero Section con Carrusel */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div data-aos="fade-right">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest text-sm mb-4">
            <HiOutlineTag />
            <span>{linea_de_accion?.Titulo || "Acción Social"}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            {Titulo}
          </h1>
          <div className="flex flex-wrap gap-6 text-slate-500 dark:text-zinc-400 mb-8">
            <span className="flex items-center gap-2">
              <HiOutlineLocationMarker className="text-xl text-indigo-500" />
              {Ubicacion}
            </span>
            <span className="flex items-center gap-2">
              <HiOutlineCalendar className="text-xl text-indigo-500" />
              {new Date(Fecha).toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Carrusel de Imágenes */}
        <div className="relative w-full group" data-aos="zoom-in">
          {/* Efecto de resplandor de fondo */}
          <div className="absolute -inset-4 bg-indigo-500/15 rounded-[2.5rem] blur-3xl -z-10"></div>

          <Carousel
            className="w-full"
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {Imagenes && Imagenes.length > 0 ? (
                Imagenes.map((img: any, index: number) => (
                  <CarouselItem key={index}>
                    <div className="aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden rounded-[2rem] border-4 border-white dark:border-zinc-900 shadow-2xl">
                      <img
                        src={getImageUrl(img)}
                        alt={`${Titulo} - imagen ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </CarouselItem>
                ))
              ) : (
                <CarouselItem>
                  <div className="aspect-[4/3] lg:aspect-[5/4] w-full rounded-[2rem] bg-slate-200 animate-pulse flex items-center justify-center">
                    <span className="text-slate-400">
                      Sin imágenes disponibles
                    </span>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>

            {/* Controles del carrusel (solo visibles si hay más de una imagen) */}
            {Imagenes?.length > 1 && (
              <>
                <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-4">
                  <CarouselPrevious className="static translate-y-0 bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 hover:bg-indigo-50 hover:text-indigo-600 transition-all" />
                  <CarouselNext className="static translate-y-0 bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 hover:bg-indigo-50 hover:text-indigo-600 transition-all" />
                </div>
              </>
            )}
          </Carousel>
        </div>
      </section>

      {/* Cuerpo del Contenido */}
      <section className="max-w-4xl mx-auto px-4 pb-24 mt-12 lg:mt-0">
        <div className="bg-slate-50 dark:bg-zinc-900/50 p-8 md:p-12 rounded-3xl border border-slate-100 dark:border-zinc-800 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white border-b border-slate-200 dark:border-zinc-800 pb-4">
            Sobre esta actividad
          </h2>
          <p className="text-lg text-slate-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
            {Descripcion}
          </p>

          {linea_de_accion && (
            <div className="mt-12 pt-8 border-t border-slate-200 dark:border-zinc-800">
              <h4 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase mb-3 tracking-wider">
                Línea de Impacto
              </h4>
              <blockquote className="border-l-4 border-indigo-500 pl-4 py-1">
                <p className="text-slate-700 dark:text-zinc-300 font-medium italic text-lg leading-snug">
                  "{linea_de_accion.Descripcion}"
                </p>
              </blockquote>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
