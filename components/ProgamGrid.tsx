import { Card } from "@/components/Card";

interface ProgramGridProps {
  programas: any[];
  loading: boolean;
  apiUrl: string;
}

export function ProgramGrid({ programas, loading, apiUrl }: ProgramGridProps) {
  // Skeleton Loader local
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 p-3 gap-6 max-w-6xl mx-auto">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-80 bg-slate-100 dark:bg-zinc-800 animate-pulse rounded-2xl"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr items-stretch p-3 gap-6 max-w-6xl mx-auto">
      {programas.map((programa, index) => (
        <div key={programa.id} data-aos="fade-up" data-aos-delay={index * 100}>
          <Card
            title={programa.Titulo}
            ubicacion={programa.Ubicacion}
            // Concatenación de URL para Strapi Local
            image={
              programa.Imagenes?.[0]?.url
                ? `${apiUrl}${programa.Imagenes[0].url}`
                : "/placeholder.jpg"
            }
            id={programa.documentId || programa.id}
          />
        </div>
      ))}
    </div>
  );
}
