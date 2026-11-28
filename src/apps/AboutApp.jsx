import React from "react";
import { MapPin, Briefcase, Download, Mail, FileText, Sparkles, Code2 } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function AboutApp({ darkMode, onOpenApp }) {
  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  return (
    <div className="space-y-6 p-6 sm:p-8">
      {/* Hero Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-indigo-700 text-xl font-bold text-white shadow-lg">
            AK
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
            <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
              {PROFILE.title}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs opacity-75">
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase size={13} />
                {PROFILE.experienceYears} experience
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-violet-700"
          >
            <Download size={14} />
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => onOpenApp("resume")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              darkMode
                ? "border-white/15 bg-white/5 hover:bg-white/10"
                : "border-neutral-300 bg-white hover:bg-neutral-100"
            }`}
          >
            <FileText size={14} />
            View Resume
          </button>
          <button
            type="button"
            onClick={() => onOpenApp("contact")}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
              darkMode
                ? "border-white/15 bg-white/5 hover:bg-white/10"
                : "border-neutral-300 bg-white hover:bg-neutral-100"
            }`}
          >
            <Mail size={14} />
            Contact Me
          </button>
        </div>
      </div>

      {/* Professional Summary */}
      <div className={`rounded-2xl border p-5 ${card}`}>
        <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider opacity-60">
          Professional Summary
        </h2>
        <p className="text-sm leading-relaxed opacity-90">{PROFILE.summary}</p>
      </div>

      {/* Development Philosophy */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Code2 size={16} className="text-violet-500" />
          Development Philosophy
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {PROFILE.philosophy.map((item) => (
            <div key={item.title} className={`rounded-2xl border p-4 ${card}`}>
              <h3 className="mb-1.5 text-sm font-semibold">{item.title}</h3>
              <p className="text-xs leading-relaxed opacity-75">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Professional Interests */}
      <div>
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
          <Sparkles size={16} className="text-fuchsia-500" />
          Professional Interests
        </h2>
        <div className="flex flex-wrap gap-2">
          {PROFILE.interests.map((interest) => (
            <span
              key={interest}
              className={`rounded-xl border px-3 py-1.5 text-xs font-medium ${card}`}
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
