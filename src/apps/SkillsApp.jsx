import React from "react";
import { Layout, Server, Database, Wrench } from "lucide-react";
import { SKILLS } from "../data/portfolioData";

const CATEGORY_ICONS = {
  Frontend: Layout,
  Backend: Server,
  Databases: Database,
  "Development Tools": Wrench,
};

const CATEGORY_ACCENTS = {
  Frontend: "text-sky-500 bg-sky-500/10",
  Backend: "text-violet-500 bg-violet-500/10",
  Databases: "text-emerald-500 bg-emerald-500/10",
  "Development Tools": "text-amber-500 bg-amber-500/10",
};

export default function SkillsApp({ darkMode }) {
  const card = darkMode
    ? "bg-white/5 border-white/10"
    : "bg-neutral-50/90 border-neutral-200/80";

  const itemBg = darkMode
    ? "bg-white/5 border-white/10 hover:border-white/25"
    : "bg-white border-neutral-200/80 hover:border-neutral-300";

  return (
    <div className="space-y-6 p-6 sm:p-8">
      <div>
        <h1 className="text-xl font-bold tracking-tight">Technical Skills</h1>
        <p className="mt-1 text-xs opacity-70">
          Verified stack across MERN, PHP/Laravel, relational & document databases, and API tooling.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {SKILLS.map((group) => {
          const Icon = CATEGORY_ICONS[group.category] || Layout;
          const accent = CATEGORY_ACCENTS[group.category] || "text-blue-500 bg-blue-500/10";

          return (
            <div key={group.category} className={`rounded-2xl border p-5 ${card}`}>
              <div className="mb-3 flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent}`}>
                  <Icon size={18} />
                </div>
                <div>
                  <h2 className="text-sm font-semibold">{group.category}</h2>
                  <p className="text-[11px] opacity-65">{group.description}</p>
                </div>
              </div>

              <div className="space-y-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className={`rounded-xl border px-3.5 py-2.5 transition-colors ${itemBg}`}
                  >
                    <div className="text-xs font-semibold">{skill.name}</div>
                    <div className="mt-0.5 text-[11px] opacity-70">{skill.note}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
