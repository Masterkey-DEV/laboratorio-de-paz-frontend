"use client";
import React from "react";
import { HiOutlineHeart, HiOutlineCode } from "react-icons/hi";
import { SiLinkedin, SiGithub, SiInstagram } from "react-icons/si"; // Opcionales por si quieres redes // TODO: nha los agregar luego

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-slate-100 dark:border-zinc-800 py-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Nombre de la Fundación */}
        <div className="text-center md:text-left">
          <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-100 uppercase tracking-widest">
            Funegsoy
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 font-medium">
            Fundación Negro Soy Feliz
          </p>
        </div>

        {/* Copyright y Creador */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-500">
            <span>&copy; {currentYear}</span>
            <span className="hidden md:inline">•</span>
            <span>Todos los derechos reservados</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-zinc-600">
            <HiOutlineCode className="text-base" />
            <span>Desarrollado con</span>
            <HiOutlineHeart className="text-rose-500 animate-pulse" />
            <span>por</span>
            <a
              className="font-semibold text-slate-600 dark:text-zinc-400"
              target="_blank"
              rel="noopener noreferrer"
              href="https://juanmoreno.cc"
            >
              Juan Moreno
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
