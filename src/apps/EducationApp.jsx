import React from "react";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";

export default function EducationApp({ darkMode }) {
  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  return (
    <div className="space-y-6 p-6 sm:p-8">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Education & Certifications</h1>
        <p className="mt-1 text-xs opacity-70">
          Academic background in Computer Science and specialized full-stack training.
        </p>
      </div>

      {/* Degree */}
      <div className={`rounded-2xl border p-6 ${card}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-500">
              <GraduationCap size={22} />
            </div>
            <div>
              <h2 className="text-base font-bold">{EDUCATION.degree.title}</h2>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {EDUCATION.degree.institution}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/5 px-3 py-1 text-xs font-medium dark:bg-white/10">
            <Calendar size={12} />
            {EDUCATION.degree.period}
          </span>
        </div>

        <p className="mt-4 text-xs leading-relaxed opacity-80">{EDUCATION.degree.details}</p>
      </div>

      {/* Certifications */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Award size={16} className="text-indigo-500" />
          Certifications
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {EDUCATION.certifications.map((cert) => (
            <div key={cert.title} className={`rounded-2xl border p-5 ${card}`}>
              <h3 className="text-sm font-semibold">{cert.title}</h3>
              <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                {cert.issuer}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed opacity-75">{cert.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
