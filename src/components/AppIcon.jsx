import React from "react";
import {
  User,
  FolderGit2,
  BookOpenText,
  Briefcase,
  Cpu,
  GraduationCap,
  Mail,
  FileText,
} from "lucide-react";

const ICON_MAP = {
  about: User,
  projects: FolderGit2,
  casestudies: BookOpenText,
  experience: Briefcase,
  skills: Cpu,
  education: GraduationCap,
  contact: Mail,
  resume: FileText,
};

const GRADIENT_MAP = {
  about: "from-sky-400 via-blue-500 to-blue-700",
  projects: "from-violet-500 via-purple-600 to-indigo-700",
  casestudies: "from-fuchsia-500 via-pink-600 to-rose-700",
  experience: "from-amber-400 via-orange-500 to-orange-700",
  skills: "from-emerald-400 via-teal-500 to-emerald-700",
  education: "from-indigo-400 via-blue-600 to-indigo-800",
  contact: "from-cyan-400 via-sky-500 to-blue-600",
  resume: "from-rose-400 via-red-500 to-pink-700",
};

export function AppIcon({ appId, size = "md" }) {
  const Icon = ICON_MAP[appId] || FileText;
  const gradient = GRADIENT_MAP[appId] || "from-slate-500 to-slate-700";

  const sizeClasses =
    size === "lg"
      ? "h-14 w-14 rounded-2xl"
      : size === "sm"
      ? "h-8 w-8 rounded-lg"
      : "h-11 w-11 rounded-[13px]";

  const iconSize = size === "lg" ? 28 : size === "sm" ? 16 : 22;

  return (
    <div
      className={`relative flex items-center justify-center bg-gradient-to-br ${gradient} ${sizeClasses} shadow-md ring-1 ring-white/30`}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[inherit] bg-gradient-to-b from-white/35 to-transparent" />
      <Icon size={iconSize} className="relative text-white drop-shadow-sm" strokeWidth={2} />
    </div>
  );
}

export function SocialDockIcon({ type }) {
  if (type === "github") {
    return (
      <div className="relative flex h-11 w-11 items-center justify-center rounded-[13px] bg-gradient-to-br from-neutral-800 to-black shadow-md ring-1 ring-white/25">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[13px] bg-gradient-to-b from-white/20 to-transparent" />
        <svg viewBox="0 0 24 24" className="relative h-6 w-6 fill-white" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      </div>
    );
  }

  if (type === "linkedin") {
    return (
      <div className="relative flex h-11 w-11 items-center justify-center rounded-[13px] bg-gradient-to-br from-sky-500 to-blue-700 shadow-md ring-1 ring-white/30">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[13px] bg-gradient-to-b from-white/30 to-transparent" />
        <svg viewBox="0 0 24 24" className="relative h-6 w-6 fill-white" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-11 w-11 items-center justify-center rounded-[13px] bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 shadow-md ring-1 ring-white/30">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[13px] bg-gradient-to-b from-white/30 to-transparent" />
      <svg viewBox="0 0 24 24" className="relative h-6 w-6 fill-white" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
      </svg>
    </div>
  );
}
