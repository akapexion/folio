import React from "react";
import { Download, ExternalLink, FileText } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ResumeApp({ darkMode }) {
  return (
    <div className="flex h-full flex-col">
      {/* Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3 ${
          darkMode ? "border-white/10 bg-white/[0.02]" : "border-black/10 bg-neutral-50/70"
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-semibold">
          <FileText size={15} className="text-rose-500" />
          <span>{PROFILE.resumeFileName}</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
              darkMode
                ? "border-white/15 bg-white/5 hover:bg-white/10"
                : "border-neutral-300 bg-white hover:bg-neutral-100"
            }`}
          >
            <ExternalLink size={13} />
            Open in New Tab
          </a>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
          >
            <Download size={13} />
            Download PDF
          </a>
        </div>
      </div>

      {/* Embedded PDF Preview */}
      <div className="flex-1 bg-neutral-800/20 p-2 sm:p-4">
        <iframe
          src={PROFILE.resumeUrl}
          title="Asad Khan Resume PDF"
          className="h-full min-h-[420px] w-full rounded-xl border border-black/10 bg-white shadow-inner"
        />
      </div>
    </div>
  );
}
