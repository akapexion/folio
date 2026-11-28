import React from "react";
import { motion } from "framer-motion";
import {
  User,
  FolderGit2,
  BookOpenText,
  Moon,
  Sun,
  Download,
  XCircle,
  Search,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ContextMenu({
  position,
  darkMode,
  onClose,
  onOpenApp,
  onToggleDark,
  onOpenSpotlight,
  onCloseAll,
}) {
  if (!position) return null;

  const menuWidth = 228;
  const menuHeight = 250;
  const x = Math.min(position.x, window.innerWidth - menuWidth - 12);
  const y = Math.min(position.y, window.innerHeight - menuHeight - 12);

  const surface = darkMode
    ? "bg-neutral-900/90 text-neutral-100 border-white/15"
    : "bg-white/88 text-neutral-900 border-black/10";

  const itemHover = darkMode
    ? "hover:bg-blue-600 hover:text-white"
    : "hover:bg-blue-500 hover:text-white";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.12 }}
      style={{ left: x, top: y, width: menuWidth }}
      onClick={(e) => e.stopPropagation()}
      className={`fixed z-[70] rounded-xl border p-1.5 text-xs shadow-2xl backdrop-blur-2xl ${surface}`}
    >
      <button
        type="button"
        onClick={() => {
          onOpenApp("about");
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <User size={14} />
        <span>Open About Me</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onOpenApp("projects");
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <FolderGit2 size={14} />
        <span>Open Projects Explorer</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onOpenApp("casestudies");
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <BookOpenText size={14} />
        <span>Open Case Studies</span>
      </button>

      <div className={`my-1 h-px ${darkMode ? "bg-white/10" : "bg-black/10"}`} />

      <button
        type="button"
        onClick={() => {
          onOpenSpotlight();
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <Search size={14} />
        <span>Spotlight Search</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onToggleDark();
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        {darkMode ? <Sun size={14} /> : <Moon size={14} />}
        <span>{darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
      </button>

      <a
        href={PROFILE.resumeUrl}
        download={PROFILE.resumeFileName}
        onClick={onClose}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <Download size={14} />
        <span>Download Resume.pdf</span>
      </a>

      <div className={`my-1 h-px ${darkMode ? "bg-white/10" : "bg-black/10"}`} />

      <button
        type="button"
        onClick={() => {
          onCloseAll();
          onClose();
        }}
        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors ${itemHover}`}
      >
        <XCircle size={14} />
        <span>Close All Windows</span>
      </button>
    </motion.div>
  );
}
