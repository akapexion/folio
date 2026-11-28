import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { DESKTOP_APPS, PROJECTS, CASE_STUDIES } from "../data/portfolioData";
import { AppIcon } from "./AppIcon";

export default function Spotlight({ isOpen, darkMode, onClose, onOpenApp, onOpenCaseStudy }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedApps = DESKTOP_APPS.filter((a) => a.title.toLowerCase().includes(q));
  const matchedProjects = q
    ? PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q)
      )
    : [];
  const matchedStudies = q
    ? CASE_STUDIES.filter((c) => c.title.toLowerCase().includes(q))
    : [];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/25 px-4 pt-24 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: -10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-2xl ${
          darkMode
            ? "border-white/15 bg-neutral-900/90 text-white"
            : "border-white/60 bg-white/88 text-neutral-900"
        }`}
      >
        <div
          className={`flex items-center gap-3 border-b px-4 py-3 ${
            darkMode ? "border-white/10" : "border-black/10"
          }`}
        >
          <Search size={18} className="opacity-60" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Spotlight Search — apps, projects, skills..."
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
          />
          <kbd className="rounded border border-current/20 px-1.5 py-0.5 text-[10px] opacity-60">
            ESC
          </kbd>
        </div>

        <div className="mac-scroll max-h-80 overflow-y-auto p-2">
          {matchedApps.length > 0 && (
            <div className="mb-2">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                Applications
              </div>
              {matchedApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    onOpenApp(app.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                    darkMode ? "hover:bg-white/10" : "hover:bg-black/5"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <AppIcon appId={app.id} size="sm" />
                    <span className="font-medium">{app.title}</span>
                  </div>
                  <ArrowRight size={14} className="opacity-45" />
                </button>
              ))}
            </div>
          )}

          {matchedStudies.length > 0 && (
            <div className="mb-2">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                Case Studies
              </div>
              {matchedStudies.map((cs) => (
                <button
                  key={cs.id}
                  type="button"
                  onClick={() => {
                    onOpenCaseStudy(cs.id);
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                    darkMode ? "hover:bg-white/10" : "hover:bg-black/5"
                  }`}
                >
                  <span className="font-medium">{cs.title} — Case Study</span>
                  <ArrowRight size={14} className="opacity-45" />
                </button>
              ))}
            </div>
          )}

          {matchedProjects.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider opacity-50">
                Projects
              </div>
              {matchedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onOpenApp("projects");
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-sm transition-colors ${
                    darkMode ? "hover:bg-white/10" : "hover:bg-black/5"
                  }`}
                >
                  <div>
                    <div className="font-medium">{proj.title}</div>
                    <div className="text-xs opacity-60">{proj.tagline}</div>
                  </div>
                  <ArrowRight size={14} className="opacity-45" />
                </button>
              ))}
            </div>
          )}

          {matchedApps.length === 0 && matchedProjects.length === 0 && matchedStudies.length === 0 && (
            <div className="py-8 text-center text-xs opacity-60">No matching applications or projects found.</div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
