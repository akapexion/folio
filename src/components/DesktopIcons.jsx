import React from "react";
import { DESKTOP_APPS } from "../data/portfolioData";
import { AppIcon } from "./AppIcon";

export default function DesktopIcons({ selectedId, onSelect, onOpenApp }) {
  return (
    <div
      className="fixed left-3 top-11 z-10 grid grid-cols-2 gap-2 sm:left-5 sm:top-12 sm:grid-cols-1 sm:gap-3"
      aria-label="Desktop Applications"
    >
      {DESKTOP_APPS.map((app) => {
        const isSelected = selectedId === app.id;
        return (
          <button
            key={app.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(app.id);
              // On touch screens / small viewports, single tap launches cleanly
              if (window.innerWidth < 768) {
                onOpenApp(app.id);
              }
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              onOpenApp(app.id);
            }}
            className={`group flex w-[84px] flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-all focus:outline-none ${
              isSelected
                ? "bg-white/25 ring-1 ring-white/50 backdrop-blur-md"
                : "hover:bg-white/15"
            }`}
          >
            <div className="transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
              <AppIcon appId={app.id} size="lg" />
            </div>
            <span
              className={`max-w-full truncate rounded px-1.5 py-0.5 text-[11px] font-medium leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] ${
                isSelected ? "bg-blue-600/90" : ""
              }`}
            >
              {app.shortTitle}
            </span>
          </button>
        );
      })}
    </div>
  );
}
