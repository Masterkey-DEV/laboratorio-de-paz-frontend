import React from "react";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  features: string[];
  linkHref: string;
  linkText?: string;
  animation?: "fade-up" | "fade-down" | "fade-right" | "fade-left";
  delay?: number; // Retraso en milisegundos (ej: 100, 200...)
}

export function ServiceCard({
  title,
  description,
  image,
  linkHref,
  linkText = "Learn More",
  animation = "fade-up",
  delay = 0,
}: ServiceCardProps) {
  return (
    <div
      data-aos={animation}
      data-aos-delay={delay}
      className="group bg-white dark:bg-zinc-900 rounded-xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-zinc-800"
    >
      {/* Icon Container */}
      <div className="w-full h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800 transition-colors">
        <img src={`http://localhost:3000${image}`} alt={title} />
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
        {description}
      </p>

      {/* Link CTA */}
      <Link
        href={linkHref}
        className="inline-flex items-center mt-6 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors group/link"
      >
        {linkText}
        <svg
          className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <title>{`${title} link icon`}</title>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>
    </div>
  );
}
