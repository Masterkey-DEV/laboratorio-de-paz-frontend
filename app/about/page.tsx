"use client";
import React from "react";
import { HiCheckCircle } from "react-icons/hi";

export default function About() {
  return (
    <div className="overflow-hidden">
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm">
              Nuestra Identidad
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mt-4 mb-6 leading-tight">
              ¿Quiénes somos?
            </h1>
            <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-lg mb-8">
              Somos una estrategia social de intervención territorial liderada
              por la
              <span className="font-semibold text-slate-800 dark:text-zinc-200">
                {" "}
                Policía Nacional de Colombia
              </span>
              , orientada a la construcción de paz y el fortalecimiento de la
              convivencia en comunidades afectadas por la exclusión.
            </p>

            <h4 className="text-slate-900 dark:text-white font-bold mb-4">
              Nuestras Líneas Estratégicas:
            </h4>
            <ul className="space-y-3">
              {[
                "Prevención del reclutamiento forzado",
                "Prevención del consumo de SPA en menores",
                "Fomento de la sana convivencia pacífica",
                "Cuidado del medio ambiente",
                "Promoción de estilos de vida saludables",
                "Fortalecimiento del tejido social",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-slate-600 dark:text-zinc-400"
                >
                  <HiCheckCircle className="text-emerald-500 text-xl flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative" data-aos="fade-left">
            <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl -z-10 blur-xl"></div>
            <img
              src="https://www.ipc.org.co/agenciadeprensa/wp-content/uploads/2020/02/Grafiti-en-Parque-Educativo-Taraza_Foto-Yhoban-Hdez_Agosto-2018_01-1-scaled.jpg"
              alt="Educación motor del progreso"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover border-4 border-white dark:border-zinc-800"
            />
          </div>
        </div>
      </section>

      {/* Sección 2: Porque lo somos (Imagen Izquierda, Texto Derecha) */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Imagen primero en el HTML, pero visualmente a la izquierda */}
            <div className="order-2 md:order-1 relative" data-aos="fade-right">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-3xl -z-10 blur-xl"></div>
              <img
                src="https://www.reporterosasociados.com.co/wp/wp-content/uploads/2014/10/La-Fundaci%C3%B3n-Terpel-premia-a-los-ni%C3%B1os-que-pintaron-la-paz.jpg"
                alt="Paz integral"
                className="rounded-3xl shadow-2xl w-full h-[500px] object-cover border-4 border-white dark:border-zinc-800"
              />
            </div>

            <div className="order-1 md:order-2" data-aos="fade-left">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-sm">
                Nuestro Propósito
              </span>
              <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mt-4 mb-6 leading-tight">
                ¿Por qué lo somos?
              </h3>
              <p className="text-slate-600 dark:text-zinc-400 leading-relaxed text-lg">
                Somos el Laboratorio de Paz, Convivencia y Seguridad Humana
                porque actuamos directamente sobre las
                <span className="text-slate-900 dark:text-zinc-100 font-medium">
                  {" "}
                  causas estructurales de la violencia
                </span>
                . Intervenimos territorios con brechas históricas, transformando
                realidades a través de la educación y el liderazgo.
              </p>
              <div className="mt-8 p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-100 dark:border-zinc-800 shadow-sm">
                <p className="italic text-slate-500 dark:text-zinc-400">
                  "No intervenimos de manera aislada, sino mediante un modelo
                  integral que combina formación, acompañamiento e inclusión
                  educativa."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
