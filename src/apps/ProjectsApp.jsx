import React, { useState } from "react";
import { ExternalLink, GitBranch, BookOpenText, Search, Layers } from "lucide-react";
const Github = GitBranch;
import { PROJECTS } from "../data/portfolioData";

const CATEGORIES = ["All", "MERN Stack", "PHP / Laravel", "React / Frontend"];

export default function ProjectsApp({ darkMode, onOpenCaseStudy }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);

  const filtered = PROJECTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQuery;
  });

  const activeProject =
    filtered.find((p) => p.id === selectedId) || filtered[0] || PROJECTS[0];

  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${
          darkMode ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-neutral-50/70"
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? "bg-violet-600 text-white shadow-sm"
                  : darkMode
                  ? "hover:bg-white/10 text-neutral-300"
                  : "hover:bg-black/5 text-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div
          className={`flex items-center gap-2 rounded-lg border px-2.5 py-1 text-xs ${
            darkMode ? "border-white/15 bg-white/5" : "border-neutral-300 bg-white"
          }`}
        >
          <Search size={13} className="opacity-55" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects or stack..."
            className="w-40 bg-transparent outline-none placeholder:opacity-50"
          />
        </div>
      </div>

      {/* Split Explorer Layout */}
      <div className="grid flex-1 overflow-hidden md:grid-cols-[270px_1fr]">
        {/* Left Sidebar List */}
        <div
          className={`mac-scroll overflow-y-auto border-b p-3 md:border-b-0 md:border-r ${
            darkMode ? "border-white/10" : "border-black/10"
          }`}
        >
          <div className="space-y-1.5">
            {filtered.map((proj) => {
              const isSelected = activeProject?.id === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSelectedId(proj.id)}
                  className={`w-full rounded-xl p-3 text-left transition-all ${
                    isSelected
                      ? darkMode
                        ? "bg-violet-600/25 ring-1 ring-violet-400/40"
                        : "bg-violet-50 ring-1 ring-violet-300"
                      : darkMode
                      ? "hover:bg-white/5"
                      : "hover:bg-neutral-100"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{proj.title}</span>
                    {proj.liveUrl && (
                      <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                        Live
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-[11px] opacity-65">{proj.tagline}</p>
                </button>
              );
            })}

            {filtered.length === 0 && (
              <p className="py-8 text-center text-xs opacity-60">No projects match your filter.</p>
            )}
          </div>
        </div>

        {/* Right Detail Panel */}
        {activeProject && (
          <div className="mac-scroll overflow-y-auto p-6">
            {/* Visual Header Banner */}
            <div
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${activeProject.accent} p-6 text-white shadow-lg`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm">
                    <Layers size={11} />
                    {activeProject.category}
                  </span>
                  <h2 className="mt-2.5 text-2xl font-bold tracking-tight">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/85">{activeProject.tagline}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-neutral-900 shadow-sm transition-transform hover:scale-105"
                    >
                      <ExternalLink size={13} />
                      Live Demo
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-black/30 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors hover:bg-black/45"
                    >
                      <Github size={13} />
                      GitHub Repo
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className={`mt-5 rounded-2xl border p-5 ${card}`}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-60">
                Overview
              </h3>
              <p className="text-sm leading-relaxed opacity-90">{activeProject.description}</p>
            </div>

            {/* Features & Stack */}
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className={`rounded-2xl border p-5 ${card}`}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider opacity-60">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {activeProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs leading-relaxed">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`rounded-2xl border p-5 ${card}`}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider opacity-60">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className={`rounded-xl border px-3 py-1 text-xs font-medium ${
                        darkMode
                          ? "border-white/15 bg-white/5"
                          : "border-neutral-200 bg-white"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {activeProject.hasCaseStudy && (
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeProject.id)}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-700"
                  >
                    <BookOpenText size={14} />
                    Read Engineering Case Study
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
