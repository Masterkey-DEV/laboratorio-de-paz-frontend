import type { Metadata, Viewport } from "next";
import { NavBar } from "@/components/NavBar";
import { Geist, Geist_Mono } from "next/font/google";
import { AosInit } from "@/components/AosInit";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Laboratorio de Paz | Fundacion Negro Soy Feliz",
    template: "%s | Laboratorio de Paz",
  },
  description:
    "Estrategia social de intervencion territorial para la construccion de paz y fortalecimiento de la convivencia en Colombia.",
  keywords: [
    "paz",
    "fundacion",
    "Colombia",
    "convivencia",
    "educacion",
    "comunidad",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1f1a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${geistSans.className} ${geistMono.className}`}>
        <NavBar />
        <AosInit />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
