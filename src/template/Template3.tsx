import React from "react";
import  { type TemplateProps } from "@/types";

interface StatItem {
  value: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: "250+", label: "Clientes" },
  { value: "98%", label: "Satisfacción" },
  { value: "15", label: "Países" },
  { value: "$2B+", label: "Gestionados" },
];

const Template3: React.FC<TemplateProps> = ({ data = {} }) => {
  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-serif antialiased">
      {/* NAV */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <span className="text-xl font-bold tracking-tight text-slate-900">
          Consultora.
        </span>
        <div className="hidden md:flex gap-8 text-sm text-slate-500 font-sans">
          {footerLinks.slice(0, 4).map((link, i) => (
            <a
              key={i}
              href={link.url || "#"}
              className="hover:text-blue-600 transition-colors"
            >
              {link.label || "Enlace"}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-12 h-1 bg-blue-600 mb-8" />
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-slate-900 mb-8">
              {hero.title || "Estrategia que transforma negocios"}
            </h1>
            <p className="text-xl text-slate-500 leading-relaxed mb-10 max-w-lg font-sans">
              {hero.subtitle ||
                "Más de 20 años acompañando a líderes empresariales en sus decisiones más importantes."}
            </p>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-blue-600 text-white font-sans font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all duration-300"
              >
                {hero.buttonText || "Agendar consulta"}
              </a>
              <a
                href="#services"
                className="px-8 py-4 border-2 border-slate-200 text-slate-600 font-sans font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
              >
                Nuestros servicios
              </a>
            </div>
          </div>
          <div className="relative">
            {hero.image ? (
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-50 rounded-2xl -z-10" />
                <img
                  src={hero.image}
                  alt="Hero"
                  className="rounded-2xl w-full h-auto object-cover shadow-xl"
                />
              </div>
            ) : (
              <div className="w-full aspect-[4/3] bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300 text-lg">
                Sin imagen
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-sans">
          {STATS.map((s, i) => (
            <div key={i}>
              <div className="text-4xl font-black text-blue-400 mb-1">
                {s.value}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wider">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES / SERVICIOS */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <div className="w-12 h-1 bg-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Nuestras áreas de expertise
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="group p-10 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-500"
            >
              <div className="text-3xl mb-6">{f.icon || "◆"}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 font-sans">
                {f.title || "Servicio"}
              </h3>
              <p className="text-slate-500 leading-relaxed font-sans text-sm">
                {f.description || "Descripción del servicio."}
              </p>
              <div className="mt-6 w-0 group-hover:w-12 h-0.5 bg-blue-600 transition-all duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="bg-slate-50 py-20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((url, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-video">
                <img
                  src={url}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-28">
          <div className="text-center mb-16">
            <div className="w-12 h-1 bg-blue-600 mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
              La confianza lo es todo
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="relative p-10 bg-slate-50 rounded-2xl border-l-4 border-blue-600"
              >
                <span className="absolute top-6 right-8 text-8xl text-blue-100 font-serif leading-none select-none">
                  &ldquo;
                </span>
                <p className="text-lg text-slate-600 italic leading-relaxed mb-8 relative z-10">
                  {t.quote || "Excelente servicio."}
                </p>
                <div className="flex items-center gap-4 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg font-sans">
                    {(t.author || "A")[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 font-sans">
                      {t.author || "Anónimo"}
                    </p>
                    {t.role && (
                      <p className="text-sm text-slate-400 font-sans">
                        {t.role}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white font-sans">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <span className="text-2xl font-bold font-serif">Consultora.</span>
            <p className="text-slate-400 text-sm mt-4 leading-relaxed">
              {footer.text || "© 2026 Todos los derechos reservados."}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400 mb-2">
              Enlaces
            </h4>
            {footerLinks.map((link, i) => (
              <a
                key={i}
                href={link.url || "#"}
                className="text-slate-300 text-sm hover:text-blue-400 transition-colors"
              >
                {link.label || "Enlace"}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-bold text-sm uppercase tracking-wider text-slate-400 mb-2">
              Contacto
            </h4>
            <p className="text-slate-300 text-sm">info@consultora.com</p>
            <p className="text-slate-300 text-sm">+1 (555) 123-4567</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Template3;