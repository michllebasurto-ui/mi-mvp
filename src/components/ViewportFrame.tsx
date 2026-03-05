import React from "react";
import type { ViewportSize, ViewportConfig } from "@/types";

interface ViewportFrameProps {
  activeViewport: ViewportSize;
  children: React.ReactNode;
}

export const VIEWPORTS: ViewportConfig[] = [
  {
    id: "desktop",
    label: "Desktop",
    icon: "🖥️",
    width: "100%",
    maxWidth: 9999,
  },
  { id: "tablet", label: "Tablet", icon: "📱", width: "768px", maxWidth: 768 },
  { id: "mobile", label: "Mobile", icon: "📲", width: "375px", maxWidth: 375 },
];

const ViewportFrame: React.FC<ViewportFrameProps> = ({
  activeViewport,
  children,
}) => {
  const config = VIEWPORTS.find((v) => v.id === activeViewport) ?? VIEWPORTS[0];
  const isDesktop = activeViewport === "desktop";

  return (
    <div className="flex-1 flex flex-col items-center bg-gray-200 overflow-hidden h-full">
      {/* Viewport indicator bar */}
      <div className="w-full bg-gray-100 border-b border-gray-300 px-4 py-2 flex items-center justify-center gap-2 shrink-0">
        <span className="text-xs text-gray-400 font-mono">
          {config.icon} {config.label}
          {!isDesktop && ` — ${config.width}`}
        </span>
      </div>

      {/* Frame container */}
      <div
        className={`h-full overflow-y-auto transition-all duration-500 ease-in-out bg-white ${
          isDesktop
            ? "w-full"
            : "shadow-2xl rounded-xl my-4 border border-gray-300"
        }`}
        style={{
          width: isDesktop ? "100%" : config.width,
          maxWidth: isDesktop ? "100%" : config.maxWidth,
        }}
      >
        {/* Phone notch for mobile */}
        {activeViewport === "mobile" && (
          <div className="sticky top-0 z-50 bg-black rounded-t-xl py-2 flex justify-center">
            <div className="w-28 h-5 bg-gray-900 rounded-full" />
          </div>
        )}

        {/* Tablet camera for tablet */}
        {activeViewport === "tablet" && (
          <div className="sticky top-0 z-50 bg-gray-900 rounded-t-xl py-1.5 flex justify-center">
            <div className="w-3 h-3 bg-gray-700 rounded-full" />
          </div>
        )}

        {children}

        {/* Phone bottom bar for mobile */}
        {activeViewport === "mobile" && (
          <div className="sticky bottom-0 z-50 bg-black rounded-b-xl py-2 flex justify-center">
            <div className="w-24 h-1 bg-gray-600 rounded-full" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewportFrame;
