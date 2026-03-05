import React, { useState } from "react";
import  { type TemplateProps } from "@/types";

const Template2: React.FC<TemplateProps> = ({ data = {} }) => {
  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  const [activeImg, setActiveImg] = useState<number>(0);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased">
      {/* HERO — SPLIT SCREEN */}
      <section className="min-h-screen flex flex-col lg:flex-row">
        {/* Imagen — 50% */}
        <div className="lg:w-1/2 relative bg-stone-100 flex items-center justify-center overflow-hidden min-h-[50vh] lg:min-h-screen">
          {hero.image ? (
            <img
              src={hero.image}
              alt="Producto"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          ) : (
            <div className="text-stone-300 text-xl">Sin imagen</div>
          )}
          <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-widest text-stone-600">
            Nuevo
          </div>
        </div>

        {/* Contenido — 50% */}
        <div className="lg:w-1/2 flex flex-col justify-center px-8 lg:px-20 py-16 lg:py-0">
          <p className="text-sm uppercase tracking-[0.3em] text-stone-400 font-medium mb-6">
            Edición limitada
          </p>
          <h1 className="text-4xl md:text-6xl font-black leading-[1.05] mb-6 text-stone-900">
            {hero.title || "Producto Extraordinario"}
          </h1>
          <p className="text-lg text-stone-500 leading-relaxed mb-10 max-w-md">
            {hero.subtitle ||
              "Diseñado para quienes exigen lo mejor. Materiales premium, acabado impecable."}
          </p>
          <div className="flex items-center gap-6 mb-10">
            <button className="px-10 py-4 bg-stone-900 text-white font-bold rounded-full hover:bg-stone-800 hover:shadow-xl transition-all duration-300 text-lg">
              {hero.buttonText || "Comprar ahora"}
            </button>
            <span className="text-2xl font-black text-stone-900">$199</span>
          </div>
          {/* Mini features */}
          <div className="flex gap-8 border-t border-stone-200 pt-8">
            {features.slice(0, 3).map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <span className="text-2xl mb-2">{f.icon || "◆"}</span>
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {f.title || "Feature"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES DETALLADOS */}
      {features.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-black text-center mb-4">
            ¿Por qué elegirlo?
          </h2>
          <p className="text-stone-400 text-center mb-16 max-w-lg mx-auto">
            Cada detalle pensado para una experiencia excepcional.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="group text-center">
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-stone-100 flex items-center justify-center text-3xl group-hover:bg-stone-900 group-hover:text-white transition-all duration-300">
                  {f.icon || "✦"}
                </div>
                <h3 className="font-bold text-lg mb-2">
                  {f.title || "Feature"}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {f.description || ""}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="bg-white py-24">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-black text-center mb-16">Galería</h2>
            {/* Imagen principal */}
            <div className="rounded-3xl overflow-hidden mb-6 bg-stone-100 aspect-video flex items-center justify-center">
              <img
                src={gallery[activeImg] ?? gallery[0]}
                alt="Gallery main"
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {gallery.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeImg === i
                      ? "border-stone-900 shadow-lg scale-105"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={url}
                    alt={`Thumb ${i}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 py-24">
          <h2 className="text-3xl font-black text-center mb-16">
            Opiniones reales
          </h2>
          <div className="space-y-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex gap-6 items-start p-8 rounded-2xl bg-white border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-stone-900 text-white flex items-center justify-center font-bold text-lg">
                  {(t.author || "A")[0]}
                </div>
                <div>
                  <p className="text-stone-600 italic leading-relaxed mb-3">
                    &ldquo;{t.quote || "Excelente producto."}&rdquo;
                  </p>
                  <p className="font-bold text-sm text-stone-900">
                    {t.author || "Anónimo"}
                  </p>
                  {t.role && (
                    <p className="text-xs text-stone-400">{t.role}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="border-t border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-400 text-sm">
            {footer.text || "© 2026 Todos los derechos reservados."}
          </p>
          <div className="flex gap-6">
            {footerLinks.map((link, i) => (
              <a
                key={i}
                href={link.url || "#"}
                className="text-stone-400 text-sm hover:text-stone-900 transition-colors font-medium"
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

export default Template2;