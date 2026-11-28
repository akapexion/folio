import React, { useEffect, useState, useRef } from "react";
import { Search, Sun, Moon, Wifi, SlidersHorizontal, Download } from "lucide-react";
import { DESKTOP_APPS, PROFILE } from "../data/portfolioData";

export default function MenuBar({
  activeAppTitle,
  darkMode,
  onToggleDark,
  onOpenApp,
  onOpenSpotlight,
  onCloseAll,
  onMinimizeAll,
}) {
  const [now, setNow] = useState(() => new Date());
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("mousedown", handleClickOutside);
    return () => window.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formattedDate = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const formattedTime = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const menuSurface = darkMode
    ? "bg-neutral-900/75 text-white border-white/10"
    : "bg-white/60 text-neutral-900 border-white/40";

  const dropdownSurface = darkMode
    ? "bg-neutral-900/90 text-neutral-100 border-white/15"
    : "bg-white/85 text-neutral-900 border-black/10";

  const menus = [
    {
      id: "apple",
      label: (
        <svg viewBox="0 0 17 20" className="h-3.5 w-3.5 fill-current" aria-label="Apple Menu">
          <path d="M13.9 10.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.8-2.8-.7-1.4 0-2.8.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.5-.1 0-2.6-1-2.6-3.6ZM11.8 4.2c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z" />
        </svg>
      ),
      items: [
        { label: "About Asad Khan", action: () => onOpenApp("about") },
        { label: "System Appearance", action: onToggleDark },
        { divider: true },
        { label: "Download Resume PDF", href: PROFILE.resumeUrl, download: PROFILE.resumeFileName },
        { divider: true },
        { label: "Close All Windows", action: onCloseAll },
      ],
    },
    {
      id: "file",
      label: "File",
      hideMobile: true,
      items: [
        { label: "Open Projects Explorer", action: () => onOpenApp("projects") },
        { label: "Open Case Studies", action: () => onOpenApp("casestudies") },
        { label: "View Resume.pdf", action: () => onOpenApp("resume") },
        { divider: true },
        { label: "Close All Windows", action: onCloseAll },
      ],
    },
    {
      id: "go",
      label: "Go",
      hideMobile: true,
      items: DESKTOP_APPS.map((app) => ({
        label: app.title,
        action: () => onOpenApp(app.id),
      })),
    },
    {
      id: "window",
      label: "Window",
      hideMobile: true,
      items: [
        { label: "Minimize All", action: onMinimizeAll },
        { label: "Close All", action: onCloseAll },
      ],
    },
    {
      id: "help",
      label: "Help",
      hideMobile: true,
      items: [
        { label: "Spotlight Search (Ctrl/⌘ + K)", action: onOpenSpotlight },
        { label: "Contact Asad Khan", action: () => onOpenApp("contact") },
      ],
    },
  ];

  return (
    <header
      ref={barRef}
      className={`fixed inset-x-0 top-0 z-50 flex h-7 items-center justify-between border-b px-3 text-[13px] font-medium backdrop-blur-xl transition-colors ${menuSurface}`}
    >
      {/* Left: Apple + Active App + Menus */}
      <div className="flex items-center gap-1">
        {menus.map((menu) => (
          <div key={menu.id} className={`relative ${menu.hideMobile ? "hidden sm:block" : ""}`}>
            <button
              type="button"
              onClick={() => setOpenMenu((prev) => (prev === menu.id ? null : menu.id))}
              className={`flex items-center rounded px-2 py-0.5 transition-colors ${
                openMenu === menu.id
                  ? darkMode
                    ? "bg-white/20"
                    : "bg-black/10"
                  : darkMode
                  ? "hover:bg-white/15"
                  : "hover:bg-black/10"
              }`}
            >
              {menu.label}
            </button>

            {openMenu === menu.id && (
              <div
                className={`absolute left-0 top-7 min-w-[210px] rounded-xl border p-1.5 shadow-2xl backdrop-blur-2xl ${dropdownSurface}`}
              >
                {menu.items.map((item, idx) =>
                  item.divider ? (
                    <div
                      key={idx}
                      className={`my-1 h-px ${darkMode ? "bg-white/10" : "bg-black/10"}`}
                    />
                  ) : item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      download={item.download}
                      onClick={() => setOpenMenu(null)}
                      className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        darkMode ? "hover:bg-blue-600 hover:text-white" : "hover:bg-blue-500 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <Download size={12} />
                    </a>
                  ) : (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        item.action?.();
                        setOpenMenu(null);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        darkMode ? "hover:bg-blue-600 hover:text-white" : "hover:bg-blue-500 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        ))}

        <span className="ml-1 font-semibold tracking-tight">{activeAppTitle || "Finder"}</span>
      </div>

      {/* Right: Status items + Clock */}
      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          onClick={onOpenSpotlight}
          title="Spotlight Search (Ctrl/⌘ + K)"
          className={`flex items-center gap-1 rounded px-1.5 py-0.5 transition-colors ${
            darkMode ? "hover:bg-white/15" : "hover:bg-black/10"
          }`}
        >
          <Search size={13} />
          <span className="hidden md:inline text-[11px] opacity-75">⌘K</span>
        </button>

        <button
          type="button"
          onClick={onToggleDark}
          title={darkMode ? "Switch to Light Appearance" : "Switch to Dark Appearance"}
          className={`rounded p-1 transition-colors ${
            darkMode ? "hover:bg-white/15" : "hover:bg-black/10"
          }`}
        >
          {darkMode ? <Sun size={13} /> : <Moon size={13} />}
        </button>

        <span className="hidden sm:inline-flex items-center opacity-85" title="Connected">
          <Wifi size={13} />
        </span>

        <span className="hidden md:inline-flex items-center opacity-85" title="Control Center">
          <SlidersHorizontal size={13} />
        </span>

        <div className="flex items-center gap-1.5 pl-1 font-medium tabular-nums">
          <span className="hidden sm:inline">{formattedDate}</span>
          <span>{formattedTime}</span>
        </div>
      </div>
    </header>
  );
}
