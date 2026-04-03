"use client";
import { HiOutlineLightBulb, HiOutlineShieldCheck, HiOutlineHeart } from "react-icons/hi";

export function InfoSection() {
  const items = [
    {
      title: "Nuestra Vision",
      desc: "Consolidarnos como un referente de intervencion social y comunitaria para la construccion de territorios pacificos, seguros e inclusivos en Colombia.",
      icon: <HiOutlineLightBulb className="w-6 h-6" />,
      gradient: "from-primary/10 to-primary/5",
      iconBg: "bg-primary/10 text-primary",
      aos: "fade-up",
    },
    {
      title: "Nuestra Mision",
      desc: "Implementar estrategias innovadoras y participativas que fortalezcan el tejido social y promuevan el respeto por los derechos humanos en comunidades vulnerables.",
      icon: <HiOutlineShieldCheck className="w-6 h-6" />,
      gradient: "from-accent/10 to-accent/5",
      iconBg: "bg-accent/10 text-accent",
      aos: "fade-up",
      delay: 100,
    },
    {
      title: "Nuestros Valores",
      desc: "Compromiso con la paz, respeto por la diversidad, solidaridad comunitaria y transformacion social a traves de la educacion y el dialogo.",
      icon: <HiOutlineHeart className="w-6 h-6" />,
      gradient: "from-warmth/10 to-warmth/5",
      iconBg: "bg-warmth/10 text-warmth",
      aos: "fade-up",
      delay: 200,
    },
  ];

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Quienes Somos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Construyendo paz desde la comunidad
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Somos una estrategia social de intervencion territorial liderada por personas comprometidas con el cambio.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item) => (
            <div
              key={item.title}
              data-aos={item.aos}
              data-aos-delay={item.delay || 0}
              className={`group relative p-8 rounded-2xl bg-gradient-to-br ${item.gradient} border border-border/50 hover:border-border hover:shadow-lg transition-all duration-300`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl ${item.iconBg} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}
              >
                {item.icon}
              </div>
              
              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.desc}
              </p>

              {/* Hover decoration */}
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
