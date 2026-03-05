import React, { useState } from "react";
import Template1 from "@/template/Template1";
import Template2 from "@/template/Template2";
import Template3 from "@/template/Template3";
import Template4 from "@/template/Template4";
import Template5 from "@/template/Template5";
import sampleData from "@/data/sampleData.json";
import EditorPanel from "@/components/EditorPanel";
import ViewportFrame, { VIEWPORTS } from "@/components/ViewportFrame";
import type { LandingPageData, TemplateProps, ViewportSize } from "./types";

// ==========================================
// CONFIGURACIÓN DE PLANTILLAS
// ==========================================

interface TemplateConfig {
  id: string;
  label: string;
  component: React.FC<TemplateProps>;
  color: string;
  description: string;
}

const templates: TemplateConfig[] = [
  {
    id: "t1",
    label: "SaaS / Software",
    component: Template1,
    color: "bg-violet-600",
    description: "Dark mode, bento grid",
  },
  {
    id: "t2",
    label: "E-commerce",
    component: Template2,
    color: "bg-stone-700",
    description: "Split screen, minimalista",
  },
  {
    id: "t3",
    label: "Consultoría",
    component: Template3,
    color: "bg-blue-600",
    description: "Corporativo, elegante",
  },
  {
    id: "t4",
    label: "Evento / Webinar",
    component: Template4,
    color: "bg-fuchsia-600",
    description: "Vibrante, urgente",
  },
  {
    id: "t5",
    label: "Agencia Creativa",
    component: Template5,
    color: "bg-lime-500",
    description: "Brutalismo, masonry",
  },
];

// ==========================================
// APP PRINCIPAL
// ==========================================

const App: React.FC = () => {
  const [active, setActive] = useState<string>("t1");
  const [data, setData] = useState<LandingPageData>(
    sampleData as LandingPageData,
  );
  const [viewport, setViewport] = useState<ViewportSize>("desktop");
  const [sidebarTab, setSidebarTab] = useState<"templates" | "editor">(
    "templates",
  );

  const activeConfig = templates.find((t) => t.id === active);
  const ActiveTemplate: React.FC<TemplateProps> =
    activeConfig?.component ?? Template1;

  const handleReset = (): void => {
    setData(sampleData as LandingPageData);
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* ======================== SIDEBAR ======================== */}
      <aside className="w-80 bg-white shadow-xl flex flex-col z-20 border-r shrink-0 h-full">
        {/* Logo / Brand */}
        <div className="px-5 py-4 border-b bg-gray-950 text-white flex items-center gap-3 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center font-black text-sm">
            P
          </div>
          <div>
            <h1 className="font-black text-sm tracking-tight">Page Builder</h1>
            <p className="text-[10px] text-gray-400">
              Landing Page Editor v1.0
            </p>
          </div>
        </div>

        {/* Tab Switcher: Templates vs Editor */}
        <div className="flex border-b shrink-0">
          <button
            onClick={() => setSidebarTab("templates")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
              sidebarTab === "templates"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            🎨 Plantillas
          </button>
          <button
            onClick={() => setSidebarTab("editor")}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
              sidebarTab === "editor"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            ✏️ Contenido
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {sidebarTab === "templates" ? (
            /* ---- TEMPLATES TAB ---- */
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActive(t.id);
                    setSidebarTab("editor");
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-left transition-all duration-200 ${
                    active === t.id
                      ? "bg-gray-900 text-white shadow-lg shadow-gray-900/20"
                      : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-transparent hover:border-gray-200"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full shrink-0 ${t.color} ${
                      active === t.id ? "ring-2 ring-white/30" : ""
                    }`}
                  />
                  <div className="min-w-0">
                    <span className="font-bold text-sm block">{t.label}</span>
                    <span
                      className={`text-xs ${
                        active === t.id ? "text-gray-400" : "text-gray-400"
                      }`}
                    >
                      {t.description}
                    </span>
                  </div>
                  {active === t.id && (
                    <span className="ml-auto text-xs bg-white/20 px-2 py-0.5 rounded-full font-semibold">
                      Activa
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            /* ---- EDITOR TAB ---- */
            <EditorPanel data={data} onChange={setData} onReset={handleReset} />
          )}
        </div>
      </aside>

      {/* ======================== MAIN AREA ======================== */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top toolbar: Viewport Switcher */}
        <div className="bg-white border-b px-6 py-3 flex items-center justify-between shrink-0 shadow-sm">
          {/* Left: Active template info */}
          <div className="flex items-center gap-3">
            <span
              className={`w-3 h-3 rounded-full ${activeConfig?.color ?? "bg-gray-400"}`}
            />
            <span className="font-bold text-sm text-gray-800">
              {activeConfig?.label ?? "Template"}
            </span>
            <span className="text-xs text-gray-400">|</span>
            <span className="text-xs text-gray-400">
              {activeConfig?.description}
            </span>
          </div>

          {/* Center: Viewport buttons */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {VIEWPORTS.map((v) => (
              <button
                key={v.id}
                onClick={() => setViewport(v.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 flex items-center gap-2 ${
                  viewport === v.id
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                <span>{v.icon}</span>
                <span className="hidden sm:inline">{v.label}</span>
              </button>
            ))}
          </div>

          {/* Right: Export */}
          <button
            onClick={() => {
              const exportPayload = {
                templateId: active,
                landingData: data,
              };
              const json = JSON.stringify(exportPayload, null, 2);
              const blob = new Blob([json], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "landing-page-data.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="px-4 py-2 rounded-lg bg-gray-900 text-white text-xs font-bold hover:bg-gray-800 transition-colors flex items-center gap-2"
          >
            ⬇️ Descargar JSON
          </button>
        </div>

        {/* Preview area */}
        <ViewportFrame activeViewport={viewport}>
          <ActiveTemplate data={data} />
        </ViewportFrame>
      </div>
    </div>
  );
};

export default App;
