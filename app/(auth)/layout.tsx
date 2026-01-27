"use client";
import Link from "next/link";
import { HiOutlineArrowLeft } from "react-icons/hi";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-zinc-950">
      {/* LADO IZQUIERDO: Visual e Inspirador (Oculto en móviles) */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden bg-zinc-900">
        {/* Capa de superposición con gradiente */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
            alt="Fundación Negro Soy Feliz"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent"></div>
        </div>

        {/* Logo / Nombre en la parte superior */}
        <div className="relative z-10">
          <Link
            href="/"
            className="text-white font-bold text-2xl tracking-tighter uppercase"
          >
            Funegsoy
          </Link>
        </div>

        {/* Frase inspiradora en la parte inferior */}
        <div className="relative z-10">
          <blockquote className="text-3xl font-medium text-white leading-tight italic">
            "Transformando realidades, construyendo sueños en cada territorio."
          </blockquote>
          <p className="mt-4 text-zinc-400 font-medium">
            — Fundación Negro Soy Feliz
          </p>
        </div>
      </div>

      {/* LADO DERECHO: Formulario (Children) */}
      <main className="flex flex-col relative bg-slate-50 dark:bg-zinc-950">
        {/* Botón flotante para volver al Home */}
        <div className="absolute top-8 right-8 z-20">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-zinc-400 hover:text-indigo-600 transition-colors"
          >
            <HiOutlineArrowLeft />
            Volver al inicio
          </Link>
        </div>

        {/* Contenedor del Formulario centrado */}
        <div className="flex-grow flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </main>
    </div>
  );
}
