export type cardProps = {
  id: string;
  title: string;
  ubicacion: string;
  image: string;
};

export function Card({ title, ubicacion, image, id }: cardProps) {
  return (
    <a
      href={`/programas/${id}`}
      className="group flex flex-col h-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:border-indigo-500/30 hover:-translate-y-2 transition-all duration-300"
    >
      {/* Contenedor de Imagen con ratio fijo */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 left-2 bg-white/90 dark:bg-zinc-900/90 backdrop-blur px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-zinc-300 shadow-sm">
          {ubicacion}
        </div>
      </div>

      {/* Contenido */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Título con Elipsis (Máximo 2 líneas) */}
        <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100 leading-snug line-clamp-2 min-h-[3.5rem]">
          {title}
        </h3>

        {/* Espaciador flexible que empuja el link hacia abajo */}
        <div className="flex-grow" />

        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800 flex items-center justify-between">
          <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm group-hover:underline">
            Ver más
          </span>
        </div>
      </div>
    </a>
  );
}
