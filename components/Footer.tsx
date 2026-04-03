"use client";
import React from "react";
import Link from "next/link";
import { HiOutlineHeart, HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { SiInstagram, SiFacebook, SiTwitter } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    navegacion: [
      { label: "Inicio", href: "/" },
      { label: "Quienes Somos", href: "/about" },
      { label: "Unetenos", href: "/contact" },
    ],
    programas: [
      { label: "Educacion para la paz", href: "#" },
      { label: "Convivencia", href: "#" },
      { label: "Liderazgo juvenil", href: "#" },
    ],
  };

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">LP</span>
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">Laboratorio de Paz</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Fundacion Negro Soy Feliz. Transformando realidades, construyendo paz en cada territorio de Colombia.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Twitter"
              >
                <SiTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Navegacion</h4>
            <ul className="space-y-3">
              {footerLinks.navegacion.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Programas</h4>
            <ul className="space-y-3">
              {footerLinks.programas.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <HiOutlineMail className="w-4 h-4 mt-0.5 text-primary" />
                <span>contacto@funegsoy.org</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <HiOutlinePhone className="w-4 h-4 mt-0.5 text-primary" />
                <span>+57 300 000 0000</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <HiOutlineLocationMarker className="w-4 h-4 mt-0.5 text-primary" />
                <span>Colombia</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {currentYear} Laboratorio de Paz. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span>Desarrollado con</span>
              <HiOutlineHeart className="w-4 h-4 text-accent" />
              <span>por</span>
              <a
                className="font-medium text-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                href="https://juanmoreno.cc"
              >
                Juan Moreno
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
