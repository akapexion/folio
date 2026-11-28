import React, { useState, useEffect } from "react";
import { ExternalLink, GitBranch, Info, CheckCircle2 } from "lucide-react";
const Github = GitBranch;
import { CASE_STUDIES } from "../data/portfolioData";

export default function CaseStudiesApp({ darkMode, initialStudyId }) {
  const [activeId, setActiveId] = useState(initialStudyId || CASE_STUDIES[0].id);

  useEffect(() => {
    if (initialStudyId) {
      setActiveId(initialStudyId);
    }
  }, [initialStudyId]);

  const study = CASE_STUDIES.find((c) => c.id === activeId) || CASE_STUDIES[0];

  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  return (
    <div className="grid h-full overflow-hidden md:grid-cols-[230px_1fr]">
      {/* Editorial Sidebar */}
      <aside
        className={`border-b p-3 md:border-b-0 md:border-r ${
          darkMode ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-neutral-50/70"
        }`}
      >
        <div className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-wider opacity-55">
          Engineering Case Studies
        </div>
        <div className="flex gap-1.5 overflow-x-auto md:flex-col">
          {CASE_STUDIES.map((cs, idx) => {
            const selected = cs.id === study.id;
            return (
              <button
                key={cs.id}
                type="button"
                onClick={() => setActiveId(cs.id)}
                className={`shrink-0 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  selected
                    ? darkMode
                      ? "bg-fuchsia-600/25 text-white ring-1 ring-fuchsia-400/40"
                      : "bg-fuchsia-50 text-fuchsia-950 ring-1 ring-fuchsia-300"
                    : darkMode
                    ? "hover:bg-white/5 text-neutral-300"
                    : "hover:bg-neutral-100 text-neutral-700"
                }`}
              >
                <div className="text-[10px] font-mono opacity-60">0{idx + 1}</div>
                <div className="text-xs font-semibold">{cs.title}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Editorial Body */}
      <article className="mac-scroll space-y-6 overflow-y-auto p-6 sm:p-8">
        {/* Header */}
        <header className="border-b border-current/10 pb-5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400">
            Case Study
          </div>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">{study.title}</h1>
          <p className="mt-1 text-sm opacity-75">{study.subtitle}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-fuchsia-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-fuchsia-700"
              >
                <ExternalLink size={13} />
                Open Live Project
              </a>
            )}
            {study.githubUrl && (
              <a
                href={study.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  darkMode
                    ? "border-white/15 bg-white/5 hover:bg-white/10"
                    : "border-neutral-300 bg-white hover:bg-neutral-100"
                }`}
              >
                <Github size={13} />
                Source Repository
              </a>
            )}
          </div>
        </header>

        {/* 1. Project Overview */}
        <section>
          <h2 className="mb-1.5 text-sm font-bold">1. Project Overview</h2>
          <p className="text-xs leading-relaxed opacity-85">{study.overview}</p>
        </section>

        {/* 2. Problem Statement */}
        <section className={`rounded-2xl border p-4 ${card}`}>
          <h2 className="mb-1.5 text-sm font-bold">2. Problem Statement</h2>
          <p className="text-xs leading-relaxed opacity-85">{study.problemStatement}</p>
        </section>

        {/* 3. Project Objectives */}
        <section>
          <h2 className="mb-2 text-sm font-bold">3. Project Objectives</h2>
          <ul className="space-y-1.5">
            {study.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2 text-xs leading-relaxed opacity-85">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-fuchsia-500" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. My Role and Responsibilities */}
        <section>
          <h2 className="mb-1.5 text-sm font-bold">4. My Role and Responsibilities</h2>
          <p className="text-xs leading-relaxed opacity-85">{study.role}</p>
        </section>

        {/* 5. Technical Architecture */}
        <section className={`rounded-2xl border p-4 ${card}`}>
          <h2 className="mb-2 text-sm font-bold">5. Technical Architecture</h2>
          <ul className="space-y-1.5">
            {study.architecture.verified.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed opacity-85">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-300">
            <Info size={14} className="mt-0.5 shrink-0" />
            <span>{study.architecture.note}</span>
          </div>
        </section>

        {/* 6. Technologies Used */}
        <section>
          <h2 className="mb-2 text-sm font-bold">6. Technologies Used</h2>
          <div className="flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-xl border px-3 py-1 text-xs font-medium ${card}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 7. Key Features and Implementation */}
        <section>
          <h2 className="mb-2.5 text-sm font-bold">7. Key Features and Implementation</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {study.keyFeatures.map((feat) => (
              <div key={feat.name} className={`rounded-2xl border p-3.5 ${card}`}>
                <div className="text-xs font-semibold">{feat.name}</div>
                <p className="mt-1 text-[11px] leading-relaxed opacity-75">{feat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. Challenges and Solutions */}
        <section className={`rounded-2xl border p-4 ${card}`}>
          <h2 className="mb-2 text-sm font-bold">8. Challenges and Solutions</h2>
          <ul className="space-y-1.5">
            {study.challengesAndSolutions.verified.map((c) => (
              <li key={c} className="text-xs leading-relaxed opacity-85">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-[11px] text-amber-700 dark:text-amber-300">
            <Info size={14} className="mt-0.5 shrink-0" />
            <span>{study.challengesAndSolutions.note}</span>
          </div>
        </section>

        {/* 9. Final Outcome & 10. Live Project Link */}
        <section className="grid gap-3 sm:grid-cols-2">
          <div className={`rounded-2xl border p-4 ${card}`}>
            <h2 className="mb-1.5 text-sm font-bold">9. Final Outcome</h2>
            <p className="text-xs leading-relaxed opacity-85">{study.outcome}</p>
          </div>

          <div className={`rounded-2xl border p-4 ${card}`}>
            <h2 className="mb-1.5 text-sm font-bold">10. Live Project Link</h2>
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-fuchsia-600 underline underline-offset-4 hover:text-fuchsia-500 dark:text-fuchsia-400"
            >
              <ExternalLink size={13} />
              {study.liveUrl}
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
