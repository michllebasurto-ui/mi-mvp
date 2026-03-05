import React from "react";
import  { type TemplateProps } from "@/types";

const Template1: React.FC<TemplateProps> = ({ data = {} }) => {
  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans antialiased">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            Nuevo lanzamiento
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6 bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
            {hero.title || "La plataforma que tu equipo necesita"}
          </h1>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
            {hero.subtitle ||
              "Automatiza, colabora y escala tu negocio con herramientas inteligentes diseñadas para el futuro."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#features"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 transition-all duration-300"
            >
              {hero.buttonText || "Comenzar gratis →"}
            </a>
            <a
              href="#demo"
              className="px-8 py-4 rounded-xl border border-gray-700 text-gray-300 font-semibold text-lg hover:bg-gray-800/50 transition-all duration-300"
            >
              Ver demo
            </a>
          </div>
          {hero.image && (
            <div className="mt-16 w-full max-w-4xl rounded-2xl border border-gray-800 overflow-hidden shadow-2xl shadow-violet-500/10">
              <img
                src={hero.image}
                alt="Hero"
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* FEATURES — BENTO GRID */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">
            Todo lo que necesitas,{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              nada que no.
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
          {features.map((f, i) => {
            const spanClass: string =
              i === 0
                ? "md:col-span-2 md:row-span-2"
                : i === 3
                  ? "md:col-span-2"
                  : "";
            return (
              <div
                key={i}
                className={`group relative rounded-2xl border border-gray-800 bg-gray-900/60 backdrop-blur-sm p-8 flex flex-col justify-end overflow-hidden hover:border-violet-500/50 transition-all duration-500 ${spanClass}`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-violet-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {f.icon && (
                  <div className="text-4xl mb-4 w-14 h-14 rounded-xl bg-violet-500/10 flex items-center justify-center border border-violet-500/20">
                    {f.icon}
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2 text-white">
                  {f.title || "Feature"}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  {f.description || "Descripción de la feature."}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {gallery.map((url, i) => (
              <div
                key={i}
                className={`rounded-xl overflow-hidden border border-gray-800 ${
                  i === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={url}
                  alt={`Gallery ${i}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-black text-center mb-16">
            Lo que dicen nuestros{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              usuarios
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-gray-800 bg-gray-900/40 p-8 flex flex-col"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span key={s} className="text-violet-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 italic leading-relaxed flex-1">
                  &ldquo;{t.quote || "Gran producto."}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center font-bold text-sm">
                    {(t.author || "A")[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">
                      {t.author || "Anónimo"}
                    </p>
                    <p className="text-xs text-gray-500">{t.role || ""}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-gray-800 mt-10">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            {footer.text || "© 2026 Todos los derechos reservados."}
          </p>
          <div className="flex gap-6">
            {footerLinks.map((link, i) => (
              <a
                key={i}
                href={link.url || "#"}
                className="text-gray-400 text-sm hover:text-violet-400 transition-colors"
              >
                {link.label || "Enlace"}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Template1;