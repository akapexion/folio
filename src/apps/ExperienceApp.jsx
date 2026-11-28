import React from "react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCE } from "../data/portfolioData";

export default function ExperienceApp({ darkMode }) {
  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  return (
    <div className="space-y-6 p-6 sm:p-8">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Work Experience</h1>
        <p className="mt-1 text-xs opacity-70">
          3+ years building production MERN & PHP/Laravel applications and mentoring developers.
        </p>
      </div>

      <div className="relative space-y-5 pl-6 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-gradient-to-b before:from-amber-500 before:via-violet-500 before:to-transparent">
        {EXPERIENCE.map((item) => (
          <div key={item.id} className="relative">
            {/* Timeline Node */}
            <span
              className={`absolute -left-6 top-5 flex h-5 w-5 items-center justify-center rounded-full ring-4 ${
                item.current
                  ? "bg-amber-500 text-white ring-amber-500/20"
                  : darkMode
                  ? "bg-neutral-700 text-neutral-200 ring-neutral-900"
                  : "bg-neutral-300 text-neutral-700 ring-white"
              }`}
            >
              <Briefcase size={10} />
            </span>

            <div className={`rounded-2xl border p-5 transition-colors ${card}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold">{item.role}</h2>
                  <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                    {item.company}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {item.current && (
                    <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      Current
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded-lg bg-black/5 px-2.5 py-1 text-xs font-medium opacity-80 dark:bg-white/10">
                    <Calendar size={12} />
                    {item.period}
                  </span>
                </div>
              </div>

              <ul className="mt-3.5 space-y-2">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2 text-xs leading-relaxed opacity-85">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-amber-500" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-medium ${
                      darkMode ? "bg-white/10 text-neutral-200" : "bg-neutral-200/70 text-neutral-800"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
