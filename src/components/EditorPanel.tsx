import React, { useState } from "react";
import type {
  LandingPageData,
  FeatureItem,
  TestimonialItem,
  FooterLink,
  EditorSection,
} from "@/types";

// ==========================================
// SUB-COMPONENTES REUTILIZABLES DEL EDITOR
// ==========================================

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "url";
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white hover:border-gray-300 transition-colors"
    />
  </div>
);

interface TextAreaFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  value,
  onChange,
  placeholder = "",
  rows = 3,
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
      {label}
    </label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white hover:border-gray-300 transition-colors resize-none"
    />
  </div>
);

interface SectionHeaderProps {
  icon: string;
  title: string;
  subtitle: string;
  section: EditorSection;
  activeSection: EditorSection | null;
  onToggle: (section: EditorSection) => void;
  count?: number;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  icon,
  title,
  subtitle,
  section,
  activeSection,
  onToggle,
  count,
}) => {
  const isOpen = activeSection === section;
  return (
    <button
      onClick={() => onToggle(section)}
      className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all duration-200 text-left ${
        isOpen
          ? "bg-blue-50 border border-blue-200"
          : "bg-gray-50 border border-transparent hover:bg-gray-100"
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-gray-800">{title}</span>
          {count !== undefined && (
            <span className="px-2 py-0.5 rounded-full bg-gray-200 text-[10px] font-bold text-gray-500">
              {count}
            </span>
          )}
        </div>
        <span className="text-xs text-gray-400">{subtitle}</span>
      </div>
      <span
        className={`text-gray-400 transition-transform duration-200 ${
          isOpen ? "rotate-180" : ""
        }`}
      >
        ▼
      </span>
    </button>
  );
};

// ==========================================
// EDITOR PANEL PRINCIPAL
// ==========================================

interface EditorPanelProps {
  data: LandingPageData;
  onChange: (data: LandingPageData) => void;
  onReset: () => void;
}

const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  onChange,
  onReset,
}) => {
  const [activeSection, setActiveSection] = useState<EditorSection | null>(
    "hero",
  );

  const hero = data.hero ?? {};
  const features = data.features ?? [];
  const gallery = data.gallery ?? [];
  const testimonials = data.testimonials ?? [];
  const footer = data.footer ?? {};
  const footerLinks = footer.links ?? [];

  const toggleSection = (section: EditorSection): void => {
    setActiveSection(activeSection === section ? null : section);
  };

  // ---- UPDATERS ----

  const updateHero = (
    field: keyof NonNullable<LandingPageData["hero"]>,
    value: string,
  ): void => {
    onChange({
      ...data,
      hero: { ...hero, [field]: value },
    });
  };

  const updateFeature = (
    index: number,
    field: keyof FeatureItem,
    value: string,
  ): void => {
    const updated = [...features];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, features: updated });
  };

  const addFeature = (): void => {
    onChange({
      ...data,
      features: [
        ...features,
        { title: "Nueva feature", description: "Descripción aquí", icon: "✨" },
      ],
    });
  };

  const removeFeature = (index: number): void => {
    onChange({
      ...data,
      features: features.filter((_, i) => i !== index),
    });
  };

  const updateGalleryItem = (index: number, value: string): void => {
    const updated = [...gallery];
    updated[index] = value;
    onChange({ ...data, gallery: updated });
  };

  const addGalleryItem = (): void => {
    onChange({
      ...data,
      gallery: [
        ...gallery,
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
      ],
    });
  };

  const removeGalleryItem = (index: number): void => {
    onChange({
      ...data,
      gallery: gallery.filter((_, i) => i !== index),
    });
  };

  const updateTestimonial = (
    index: number,
    field: keyof TestimonialItem,
    value: string,
  ): void => {
    const updated = [...testimonials];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, testimonials: updated });
  };

  const addTestimonial = (): void => {
    onChange({
      ...data,
      testimonials: [
        ...testimonials,
        { quote: "Nueva cita aquí", author: "Nombre", role: "Cargo" },
      ],
    });
  };

  const removeTestimonial = (index: number): void => {
    onChange({
      ...data,
      testimonials: testimonials.filter((_, i) => i !== index),
    });
  };

  const updateFooterText = (value: string): void => {
    onChange({
      ...data,
      footer: { ...footer, text: value },
    });
  };

  const updateFooterLink = (
    index: number,
    field: keyof FooterLink,
    value: string,
  ): void => {
    const updated = [...footerLinks];
    updated[index] = { ...updated[index], [field]: value };
    onChange({
      ...data,
      footer: { ...footer, links: updated },
    });
  };

  const addFooterLink = (): void => {
    onChange({
      ...data,
      footer: {
        ...footer,
        links: [...footerLinks, { label: "Nuevo enlace", url: "#" }],
      },
    });
  };

  const removeFooterLink = (index: number): void => {
    onChange({
      ...data,
      footer: {
        ...footer,
        links: footerLinks.filter((_, i) => i !== index),
      },
    });
  };

  return (
    <div className="flex flex-col h-full">
      {/* Editor header */}
      <div className="p-4 border-b bg-white shrink-0">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-black text-gray-900 text-lg">Contenido</h2>
          <button
            onClick={onReset}
            className="text-xs font-bold text-red-400 hover:text-red-600 transition-colors uppercase tracking-wider px-3 py-1.5 rounded-lg hover:bg-red-50"
          >
            Reset
          </button>
        </div>
        <p className="text-xs text-gray-400">
          Edita cada sección de tu landing page
        </p>
      </div>

      {/* Scrollable sections */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {/* ======================== HERO ======================== */}
        <SectionHeader
          icon="🚀"
          title="Hero"
          subtitle="Título, subtítulo e imagen principal"
          section="hero"
          activeSection={activeSection}
          onToggle={toggleSection}
        />
        {activeSection === "hero" && (
          <div className="pl-2 pr-1 pb-4 space-y-4 animate-in slide-in-from-top-2">
            <InputField
              label="Título"
              value={hero.title ?? ""}
              onChange={(v) => updateHero("title", v)}
              placeholder="Tu título principal aquí..."
            />
            <TextAreaField
              label="Subtítulo"
              value={hero.subtitle ?? ""}
              onChange={(v) => updateHero("subtitle", v)}
              placeholder="Descripción breve..."
            />
            <InputField
              label="Texto del botón"
              value={hero.buttonText ?? ""}
              onChange={(v) => updateHero("buttonText", v)}
              placeholder="Comenzar gratis →"
            />
            <InputField
              label="URL de imagen"
              value={hero.image ?? ""}
              onChange={(v) => updateHero("image", v)}
              placeholder="https://..."
              type="url"
            />
            {hero.image && (
              <div className="rounded-lg overflow-hidden border border-gray-200">
                <img
                  src={hero.image}
                  alt="Preview"
                  className="w-full h-32 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* ======================== FEATURES ======================== */}
        <SectionHeader
          icon="⚡"
          title="Features"
          subtitle="Características o servicios"
          section="features"
          activeSection={activeSection}
          onToggle={toggleSection}
          count={features.length}
        />
        {activeSection === "features" && (
          <div className="pl-2 pr-1 pb-4 space-y-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400">
                    Feature #{i + 1}
                  </span>
                  <button
                    onClick={() => removeFeature(i)}
                    className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-600 transition-all px-2 py-1 rounded hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </div>
                <div className="flex gap-3">
                  <div className="w-20">
                    <InputField
                      label="Icono"
                      value={f.icon ?? ""}
                      onChange={(v) => updateFeature(i, "icon", v)}
                      placeholder="⚡"
                    />
                  </div>
                  <div className="flex-1">
                    <InputField
                      label="Título"
                      value={f.title ?? ""}
                      onChange={(v) => updateFeature(i, "title", v)}
                      placeholder="Nombre de la feature"
                    />
                  </div>
                </div>
                <TextAreaField
                  label="Descripción"
                  value={f.description ?? ""}
                  onChange={(v) => updateFeature(i, "description", v)}
                  placeholder="Describe esta feature..."
                  rows={2}
                />
              </div>
            ))}
            <button
              onClick={addFeature}
              className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-sm font-semibold text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/50 transition-all"
            >
              + Agregar feature
            </button>
          </div>
        )}

        {/* ======================== GALLERY ======================== */}
        <SectionHeader
          icon="🖼️"
          title="Galería"
          subtitle="Imágenes de producto o proyecto"
          section="gallery"
          activeSection={activeSection}
          onToggle={toggleSection}
          count={gallery.length}
        />
        {activeSection === "gallery" && (
          <div className="pl-2 pr-1 pb-4 space-y-3">
            {gallery.map((url, i) => (
              <div key={i} className="flex items-start gap-3 group">
                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200 shrink-0 bg-gray-100">
                  <img
                    src={url}
                    alt={`Gallery ${i}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "";
                      (e.target as HTMLImageElement).alt = "!";
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-gray-400">
                      Imagen #{i + 1}
                    </span>
                    <button
                      onClick={() => removeGalleryItem(i)}
                      className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-600 transition-all"
                    >
                      ✕
                    </button>
                  </div>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateGalleryItem(i, e.target.value)}
                    placeholder="https://..."
                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-none bg-white font-mono truncate"
                  />
                </div>
              </div>
            ))}
            <button
              onClick={addGalleryItem}
              className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-sm font-semibold text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/50 transition-all"
            >
              + Agregar imagen
            </button>
          </div>
        )}

        {/* ======================== TESTIMONIALS ======================== */}
        <SectionHeader
          icon="💬"
          title="Testimonios"
          subtitle="Citas de clientes o asistentes"
          section="testimonials"
          activeSection={activeSection}
          onToggle={toggleSection}
          count={testimonials.length}
        />
        {activeSection === "testimonials" && (
          <div className="pl-2 pr-1 pb-4 space-y-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-gray-200 bg-gray-50/50 space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-400">
                    Testimonio #{i + 1}
                  </span>
                  <button
                    onClick={() => removeTestimonial(i)}
                    className="opacity-0 group-hover:opacity-100 text-xs text-red-400 hover:text-red-600 transition-all px-2 py-1 rounded hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </div>
                <TextAreaField
                  label="Cita"
                  value={t.quote ?? ""}
                  onChange={(v) => updateTestimonial(i, "quote", v)}
                  placeholder="Lo que dijo el cliente..."
                  rows={3}
                />
                <div className="grid grid-cols-2 gap-3">
                  <InputField
                    label="Autor"
                    value={t.author ?? ""}
                    onChange={(v) => updateTestimonial(i, "author", v)}
                    placeholder="María González"
                  />
                  <InputField
                    label="Cargo / Rol"
                    value={t.role ?? ""}
                    onChange={(v) => updateTestimonial(i, "role", v)}
                    placeholder="CTO en Empresa"
                  />
                </div>
              </div>
            ))}
            <button
              onClick={addTestimonial}
              className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 text-sm font-semibold text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/50 transition-all"
            >
              + Agregar testimonio
            </button>
          </div>
        )}

        {/* ======================== FOOTER ======================== */}
        <SectionHeader
          icon="📎"
          title="Footer"
          subtitle="Texto legal y enlaces"
          section="footer"
          activeSection={activeSection}
          onToggle={toggleSection}
          count={footerLinks.length}
        />
        {activeSection === "footer" && (
          <div className="pl-2 pr-1 pb-4 space-y-4">
            <TextAreaField
              label="Texto del footer"
              value={footer.text ?? ""}
              onChange={updateFooterText}
              placeholder="© 2026 Tu empresa..."
              rows={2}
            />
            <div className="space-y-3">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Enlaces
              </label>
              {footerLinks.map((link, i) => (
                <div key={i} className="flex items-center gap-2 group">
                  <input
                    type="text"
                    value={link.label ?? ""}
                    onChange={(e) =>
                      updateFooterLink(i, "label", e.target.value)
                    }
                    placeholder="Label"
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  />
                  <input
                    type="url"
                    value={link.url ?? ""}
                    onChange={(e) => updateFooterLink(i, "url", e.target.value)}
                    placeholder="URL"
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white font-mono text-xs"
                  />
                  <button
                    onClick={() => removeFooterLink(i)}
                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all p-1"
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={addFooterLink}
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-gray-300 text-sm font-semibold text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50/50 transition-all"
              >
                + Agregar enlace
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Export JSON button */}
      <div className="p-4 border-t bg-white shrink-0">
        <button
          onClick={() => {
            const json = JSON.stringify(data, null, 2);
            navigator.clipboard.writeText(json).then(() => {
              alert("JSON copiado al portapapeles ✅");
            });
          }}
          className="w-full py-3 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          📋 Exportar JSON
        </button>
      </div>
    </div>
  );
};

export default EditorPanel;
