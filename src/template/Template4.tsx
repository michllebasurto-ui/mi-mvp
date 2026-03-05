import React from "react";
import  { type TemplateProps } from "@/types";

const DATE_PARTS: string[] = ["15", "MAR", "2026"];

const Template4: React.FC<TemplateProps> = ({ data = {} }) => {
  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">
        {/* Background gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-900/40 via-black to-black pointer-events-none" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-[120px] pointer-events-none" />

        {hero.image && (
          <div className="absolute inset-0 opacity-20">
            <img
              src={hero.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="relative z-10 max-w-5xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-fuchsia-500 text-black font-black uppercase text-xs tracking-widest mb-8 animate-pulse">
            🔥 Cupos limitados
          </div>

          {/* Date */}
          <div className="flex justify-center gap-4 mb-10">
            {DATE_PARTS.map((d, i) => (
              <div
                key={i}
                className="w-20 h-20 md:w-24 md:h-24 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center"
              >
                <span className="text-2xl md:text-3xl font-black">{d}</span>
              </div>
            ))}
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] mb-8 tracking-tighter">
            <span className="bg-gradient-to-r from-yellow-300 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              {hero.title || "EL EVENTO DEL AÑO"}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            {hero.subtitle ||
              "Un día que cambiará tu perspectiva. Keynotes, talleres y networking al más alto nivel."}
          </p>
          <button className="group relative px-12 py-5 bg-gradient-to-r from-yellow-400 to-fuchsia-500 text-black font-black text-xl rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-fuchsia-500/30">
            {hero.buttonText || "REGISTRARME AHORA"}
            <span className="absolute -inset-1 bg-gradient-to-r from-yellow-400 to-fuchsia-500 rounded-full blur-lg opacity-40 group-hover:opacity-70 transition-opacity -z-10" />
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <span>↓</span>
        </div>
      </section>

      {/* SPEAKERS / FEATURES */}
      {features.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-28">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-4">
            <span className="bg-gradient-to-r from-yellow-300 to-fuchsia-400 bg-clip-text text-transparent">
              Speakers
            </span>
          </h2>
          <p className="text-white/40 text-center mb-20 text-lg">
            Las mentes más brillantes comparten escenario.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="group relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:border-fuchsia-500/50 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none z-10" />
                {f.icon ? (
                  <div className="aspect-square bg-gradient-to-br from-fuchsia-600/20 to-yellow-400/20 flex items-center justify-center">
                    <span className="text-8xl">{f.icon}</span>
                  </div>
                ) : (
                  <div className="aspect-square bg-gradient-to-br from-fuchsia-600/10 to-yellow-400/10" />
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-2xl font-black mb-1">
                    {f.title || "Speaker"}
                  </h3>
                  <p className="text-white/50 text-sm">{f.description || ""}</p>
                </div>
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-fuchsia-500 flex items-center justify-center text-sm font-black opacity-0 group-hover:opacity-100 transition-opacity">
                  →
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY */}
      {gallery.length > 0 && (
        <section className="py-16">
          <div className="flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory">
            {gallery.map((url, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-80 h-56 rounded-2xl overflow-hidden snap-center border border-white/10"
              >
                <img
                  src={url}
                  alt={`Event ${i}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="max-w-4xl mx-auto px-6 py-24">
          <h2 className="text-4xl font-black text-center mb-16">
            Ediciones anteriores
          </h2>
          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex items-start gap-6 p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-yellow-400/30 transition-all"
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-fuchsia-500 flex items-center justify-center font-black text-black text-lg">
                  {(t.author || "A")[0]}
                </div>
                <div>
                  <p className="text-white/70 italic leading-relaxed mb-3">
                    &ldquo;{t.quote || "Increíble experiencia."}&rdquo;
                  </p>
                  <p className="font-bold text-yellow-300 text-sm">
                    {t.author || "Anónimo"}
                  </p>
                  {t.role && (
                    <p className="text-xs text-white/30">{t.role}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA FINAL */}
      <section className="relative py-28 text-center">
        <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-900/30 to-transparent pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-8">
            ¿Listo para{" "}
            <span className="bg-gradient-to-r from-yellow-300 to-fuchsia-400 bg-clip-text text-transparent">
              asistir
            </span>
            ?
          </h2>
          <button className="px-14 py-6 bg-gradient-to-r from-yellow-400 to-fuchsia-500 text-black font-black text-xl rounded-full hover:scale-105 transition-transform shadow-2xl shadow-fuchsia-500/20">
            {hero.buttonText || "REGISTRARME AHORA"}
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-sm">
            {footer.text || "© 2026 Todos los derechos reservados."}
          </p>
          <div className="flex gap-6">
            {footerLinks.map((link, i) => (
              <a
                key={i}
                href={link.url || "#"}
                className="text-white/30 text-sm hover:text-yellow-400 transition-colors"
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

export default Template4;