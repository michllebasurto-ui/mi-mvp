import React from "react";
import  { type TemplateProps } from "@/types";

const MASONRY_HEIGHTS: string[] = [
  "h-64",
  "h-96",
  "h-72",
  "h-80",
  "h-56",
  "h-96",
  "h-64",
  "h-80",
  "h-72",
  "h-56",
];

const ROTATIONS: string[] = [
  "-rotate-2",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
  "-rotate-3",
  "rotate-1",
];

const Template5: React.FC<TemplateProps> = ({ data = {} }) => {
  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  return (
    <div className="min-h-screen bg-[#f0ebe3] text-black font-mono antialiased selection:bg-lime-300">
      {/* HERO — BRUTALISTA */}
      <section className="min-h-screen flex flex-col justify-between px-6 py-8 relative">
        {/* Top bar */}
        <div className="flex justify-between items-start">
          <div className="text-sm uppercase tracking-[0.5em] font-bold">
            Studio★
          </div>
          <div className="text-right text-xs uppercase tracking-widest text-black/40 leading-loose">
            <div>Diseño</div>
            <div>Branding</div>
            <div>Digital</div>
          </div>
        </div>

        {/* Main title */}
        <div className="flex-1 flex items-center">
          <div className="w-full">
            <h1 className="text-[clamp(3rem,12vw,12rem)] font-black leading-[0.85] tracking-tighter uppercase break-words">
              {hero.title || "CREAMOS COSAS QUE IMPORTAN"}
            </h1>
            <div className="mt-8 flex flex-col md:flex-row gap-8 items-start md:items-end justify-between">
              <p className="text-lg md:text-xl max-w-md text-black/50 leading-relaxed font-sans">
                {hero.subtitle ||
                  "Agencia creativa especializada en experiencias digitales que desafían lo convencional."}
              </p>
              <a
                href="#work"
                className="inline-block px-10 py-5 bg-black text-[#f0ebe3] font-black uppercase tracking-widest text-sm hover:-rotate-2 hover:bg-lime-300 hover:text-black transition-all duration-300 border-4 border-black"
              >
                {hero.buttonText || "VER TRABAJO →"}
              </a>
            </div>
          </div>
        </div>

        {/* Hero image — asymmetric */}
        {hero.image && (
          <div className="absolute top-20 right-6 md:right-20 w-48 md:w-72 rotate-3 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 transition-all duration-500 z-10 hidden lg:block">
            <img
              src={hero.image}
              alt="Hero"
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        )}

        {/* Marquee */}
        <div className="mt-10 overflow-hidden border-t-4 border-b-4 border-black py-4">
          <div className="flex gap-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="text-2xl md:text-4xl font-black uppercase tracking-wider"
              >
                Diseño ★ Estrategia ★ Código ★ Arte ★
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES / SERVICIOS */}
      {features.length > 0 && (
        <section className="px-6 py-24 border-t-4 border-black">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-20">
            Lo que
            <br />
            hacemos_
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-4 border-black">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-10 md:p-14 border-2 border-black hover:bg-black hover:text-[#f0ebe3] transition-all duration-300 cursor-pointer"
              >
                <div className="flex justify-between items-start mb-8">
                  <span className="text-6xl font-black text-black/10 group-hover:text-white/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-4xl">{f.icon || "→"}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4">
                  {f.title || "Servicio"}
                </h3>
                <p className="text-black/50 group-hover:text-white/50 font-sans leading-relaxed">
                  {f.description || ""}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* GALLERY — MASONRY IRREGULAR */}
      {gallery.length > 0 && (
        <section id="work" className="px-6 py-24 border-t-4 border-black">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-20">
            Trabajo_
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {gallery.map((url, i) => (
              <div
                key={i}
                className={`break-inside-avoid overflow-hidden border-4 border-black ${
                  ROTATIONS[i % ROTATIONS.length]
                } hover:rotate-0 transition-all duration-500 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]`}
              >
                <div
                  className={`${MASONRY_HEIGHTS[i % MASONRY_HEIGHTS.length]} overflow-hidden`}
                >
                  <img
                    src={url}
                    alt={`Work ${i}`}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110"
                  />
                </div>
                <div className="p-3 bg-black text-[#f0ebe3]">
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Proyecto {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TESTIMONIALS — RAW STYLE */}
      {testimonials.length > 0 && (
        <section className="px-6 py-24 border-t-4 border-black bg-lime-300">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-20">
            Dicen de
            <br />
            nosotros_
          </h2>
          <div className="space-y-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`p-8 md:p-12 bg-[#f0ebe3] border-4 border-black ${
                  ROTATIONS[i % ROTATIONS.length]
                } hover:rotate-0 transition-all duration-300 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`}
              >
                <p className="text-xl md:text-2xl font-black leading-snug mb-6 uppercase">
                  &ldquo;{t.quote || "Increíble trabajo."}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black text-[#f0ebe3] flex items-center justify-center font-black text-xl">
                    {(t.author || "A")[0]}
                  </div>
                  <div>
                    <p className="font-black uppercase tracking-wider text-sm">
                      {t.author || "Anónimo"}
                    </p>
                    {t.role && (
                      <p className="text-xs text-black/40 uppercase tracking-widest">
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
      <footer className="border-t-4 border-black bg-black text-[#f0ebe3] px-6 py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <span className="text-4xl font-black">Studio★</span>
            <p className="text-white/30 text-sm mt-4">
              {footer.text || "© 2026 Todos los derechos reservados."}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {footerLinks.map((link, i) => (
              <a
                key={i}
                href={link.url || "#"}
                className="text-white/50 text-sm uppercase tracking-widest hover:text-lime-300 transition-colors font-bold"
              >
                {link.label || "Enlace"}
              </a>
            ))}
          </div>
          <div className="text-8xl font-black text-white/5 hidden lg:block leading-none">
            EST.
            <br />
            2024
          </div>
        </div>
      </footer>

      {/* Marquee animation keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default Template5;