import { HiOutlineLightBulb, HiOutlineShieldCheck } from "react-icons/hi";

export function InfoSection() {
  const items = [
    {
      title: "Visión",
      desc: "Consolidarnos como un referente de intervención social y comunitaria para la construcción de territorios pacíficos, seguros e inclusivos...",
      icon: <HiOutlineLightBulb />,
      color: "indigo",
      aos: "fade-right",
    },
    {
      title: "Misión",
      desc: "Implementar estrategias innovadoras y participativas que fortalezcan el tejido social y promuevan el respeto por los derechos humanos...",
      icon: <HiOutlineShieldCheck />,
      color: "emerald",
      aos: "fade-left",
      delay: 200,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {items.map((item) => (
          <div
            key={item.title}
            data-aos={item.aos}
            data-aos-delay={item.delay || 0}
            className="p-8 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-slate-100 dark:border-zinc-800"
          >
            <div
              className={`w-12 h-12 bg-${item.color}-100 dark:bg-${item.color}-900/30 rounded-xl flex items-center justify-center mb-6 text-${item.color}-600 dark:text-${item.color}-400 text-2xl`}
            >
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
              {item.title}
            </h3>
            <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
