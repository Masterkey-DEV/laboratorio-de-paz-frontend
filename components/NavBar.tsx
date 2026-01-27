"use client";
import React, { useState, useEffect } from "react";
import { MdNightlight } from "react-icons/md";
import { CiLight } from "react-icons/ci";
import { GiColombia } from "react-icons/gi";
import { Ref } from "./Ref";
import Link from "next/link";

export function NavBar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Verificar preferencia inicial
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const savedTheme = localStorage.getItem("theme");

    // Si hay algo guardado o el sistema es dark
    if (savedTheme === "dark" || (!savedTheme && mq.matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md transition-colors duration-300 dark:bg-slate-950/80 dark:border-slate-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* LOGO SECTION */}
        <div className="flex gap-2 items-center">
          <Link
            href="/"
            className="flex items-center gap-2 text-slate-800 hover:text-black transition-colors dark:text-slate-100 dark:hover:text-white"
          >
            <GiColombia className="text-2xl" />
            <span className="headline text-xl font-extrabold tracking-tight">
              FunegSoy
            </span>
          </Link>

          {/* THEME TOGGLE BUTTON */}
          <button
            type="button"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all hover:bg-slate-200 dark:bg-slate-800 dark:text-yellow-400 dark:hover:bg-slate-700 hover:scale-105 active:scale-95"
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
          >
            {isDark ? (
              <MdNightlight className="text-lg" />
            ) : (
              <CiLight className="text-xl font-bold" />
            )}
          </button>
        </div>

        {/* NAVIGATION LINKS (CENTER) */}
        {/* Nota: Asegúrate de que tu componente <Ref> acepte clases o herede el color de texto */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
          <Link href={"/"}>Inicio</Link>
          <Link href={"/about"}>Somos porque somos</Link>
          <Link href={"/contact"}>Únetenos</Link>
        </ul>

        {/* AUTH BUTTONS (RIGHT) */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Iniciar sesión
          </Link>
          <Link
            href="/register"
            className="text-sm font-medium px-4 py-2 rounded-lg bg-slate-900 text-white shadow-sm hover:bg-slate-800 transition-all hover:shadow dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            Registrarse
          </Link>
        </div>
      </nav>
    </header>
  );
}
