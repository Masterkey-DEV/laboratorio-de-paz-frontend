import { HiArrowRight, HiOutlineLocationMarker } from "react-icons/hi";
import Link from "next/link";

export type cardProps = {
  id: string;
  title: string;
  ubicacion: string;
  image: string;
};

export function Card({ title, ubicacion, image, id }: cardProps) {
  return (
    <Link
      href={`/programas/${id}`}
      className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Location Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <HiOutlineLocationMarker className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-foreground">
            {ubicacion}
          </span>
        </div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-lg font-bold text-card-foreground leading-snug line-clamp-2 mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Spacer */}
        <div className="flex-grow" />

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-primary font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
            Ver programa
            <HiArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
