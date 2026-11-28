import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import Wallpaper from "./components/Wallpaper";
import MenuBar from "./components/MenuBar";
import Dock from "./components/Dock";
import Window from "./components/Window";
import ContextMenu from "./components/ContextMenu";
import Spotlight from "./components/Spotlight";

import AboutApp from "./apps/AboutApp";
import ProjectsApp from "./apps/ProjectsApp";
import CaseStudiesApp from "./apps/CaseStudiesApp";
import ExperienceApp from "./apps/ExperienceApp";
import SkillsApp from "./apps/SkillsApp";
import EducationApp from "./apps/EducationApp";
import ContactApp from "./apps/ContactApp";
import ResumeApp from "./apps/ResumeApp";

// ----- Window Default Positions & Sizes -----
const WINDOW_DEFAULTS = {
  about:       { pos: { x: 90,  y: 46 }, size: { width: 820, height: 560 } },
  projects:    { pos: { x: 130, y: 54 }, size: { width: 920, height: 580 } },
  casestudies: { pos: { x: 160, y: 58 }, size: { width: 940, height: 580 } },
  experience:  { pos: { x: 110, y: 50 }, size: { width: 800, height: 540 } },
  skills:      { pos: { x: 120, y: 52 }, size: { width: 820, height: 540 } },
  education:   { pos: { x: 140, y: 56 }, size: { width: 780, height: 500 } },
  contact:     { pos: { x: 100, y: 48 }, size: { width: 820, height: 540 } },
  resume:      { pos: { x: 150, y: 50 }, size: { width: 820, height: 580 } },
};

const WINDOW_TITLES = {
  about:       "About Me — Asad Khan",
  projects:    "Projects Explorer",
  casestudies: "Engineering Case Studies",
  experience:  "Work Experience",
  skills:      "Technical Skills",
  education:   "Education & Certifications",
  contact:     "Contact — Asad Khan",
  resume:      "Resume.pdf — Asad Khan",
};

const INITIAL_WINDOW_STATE = Object.fromEntries(
  Object.keys(WINDOW_DEFAULTS).map((id) => [
    id,
    { isOpen: false, isMinimized: false, isMaximized: false },
  ])
);

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [windows, setWindows] = useState(INITIAL_WINDOW_STATE);
  const [zOrder, setZOrder] = useState([]); // array of ids, last = top
  const [contextMenu, setContextMenu] = useState(null); // { x, y }
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [caseStudyTarget, setCaseStudyTarget] = useState(null);

  // ----- Keyboard Shortcuts -----
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setSpotlightOpen(false);
        setContextMenu(null);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // ----- Click-away: close context menu -----
  const handleDesktopClick = useCallback(() => {
    setContextMenu(null);
  }, []);

  // ----- Context Menu -----
  const handleContextMenu = useCallback((e) => {
    // Only show on bare desktop (not inside a window)
    if (e.target.closest("[role='dialog']")) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  }, []);

  // ----- Z-Order / Focus -----
  const focusWindow = useCallback((id) => {
    setZOrder((prev) => {
      const without = prev.filter((x) => x !== id);
      return [...without, id];
    });
  }, []);

  const getZ = useCallback(
    (id) => {
      const BASE = 20;
      const idx = zOrder.indexOf(id);
      return idx === -1 ? BASE : BASE + idx;
    },
    [zOrder]
  );

  // ----- Window Operations -----
  const openApp = useCallback(
    (id) => {
      setWindows((prev) => {
        const current = prev[id] || {};
        if (current.isOpen && current.isMinimized) {
          return { ...prev, [id]: { ...current, isMinimized: false } };
        }
        if (current.isOpen) {
          focusWindow(id);
          return prev;
        }
        return { ...prev, [id]: { isOpen: true, isMinimized: false, isMaximized: false } };
      });
      focusWindow(id);
    },
    [focusWindow]
  );

  const closeWindow = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMinimized: false, isMaximized: false },
    }));
    setZOrder((prev) => prev.filter((x) => x !== id));
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
  }, []);

  const toggleMaximize = useCallback((id) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  }, []);

  const closeAllWindows = useCallback(() => {
    setWindows(INITIAL_WINDOW_STATE);
    setZOrder([]);
  }, []);

  const minimizeAllWindows = useCallback(() => {
    setWindows((prev) =>
      Object.fromEntries(
        Object.entries(prev).map(([id, win]) => [
          id,
          win.isOpen ? { ...win, isMinimized: true } : win,
        ])
      )
    );
  }, []);

  // ----- Case Study Quick Open -----
  const openCaseStudy = useCallback(
    (studyId) => {
      setCaseStudyTarget(studyId);
      openApp("casestudies");
    },
    [openApp]
  );

  // ----- Active App Title -----
  const topAppId = zOrder[zOrder.length - 1];
  const activeAppTitle = topAppId ? WINDOW_TITLES[topAppId] : null;

  // ----- App Content Renderer -----
  const renderApp = (id) => {
    const props = { darkMode };
    switch (id) {
      case "about":
        return <AboutApp {...props} onOpenApp={openApp} />;
      case "projects":
        return <ProjectsApp {...props} onOpenCaseStudy={openCaseStudy} />;
      case "casestudies":
        return <CaseStudiesApp {...props} initialStudyId={caseStudyTarget} />;
      case "experience":
        return <ExperienceApp {...props} />;
      case "skills":
        return <SkillsApp {...props} />;
      case "education":
        return <EducationApp {...props} />;
      case "contact":
        return <ContactApp {...props} />;
      case "resume":
        return <ResumeApp {...props} />;
      default:
        return null;
    }
  };

  return (
    <div
      className={`relative h-screen w-screen overflow-hidden ${
        darkMode ? "text-neutral-100" : "text-neutral-900"
      }`}
      onClick={handleDesktopClick}
      onContextMenu={handleContextMenu}
    >
      {/* ── Wallpaper ── */}
      <Wallpaper />

      {/* ── Menu Bar ── */}
      <MenuBar
        activeAppTitle={activeAppTitle}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((v) => !v)}
        onOpenApp={openApp}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onCloseAll={closeAllWindows}
        onMinimizeAll={minimizeAllWindows}
      />


      {/* ── Application Windows ── */}
      <AnimatePresence>
        {Object.entries(windows).map(([id, win]) => {
          if (!win.isOpen) return null;
          const defaults = WINDOW_DEFAULTS[id];
          const isFocused = zOrder[zOrder.length - 1] === id;
          return (
            <Window
              key={id}
              id={id}
              title={WINDOW_TITLES[id]}
              isOpen={win.isOpen}
              isMinimized={win.isMinimized}
              isMaximized={win.isMaximized}
              isFocused={isFocused}
              zIndex={getZ(id)}
              defaultPosition={defaults.pos}
              defaultSize={defaults.size}
              darkMode={darkMode}
              onFocus={focusWindow}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximize}
            >
              {renderApp(id)}
            </Window>
          );
        })}
      </AnimatePresence>

      {/* ── Dock ── */}
      <Dock windows={windows} onOpenApp={openApp} darkMode={darkMode} />

      {/* ── Spotlight Overlay ── */}
      <AnimatePresence>
        {spotlightOpen && (
          <Spotlight
            isOpen={spotlightOpen}
            darkMode={darkMode}
            onClose={() => setSpotlightOpen(false)}
            onOpenApp={openApp}
            onOpenCaseStudy={openCaseStudy}
          />
        )}
      </AnimatePresence>

      {/* ── Context Menu ── */}
      <AnimatePresence>
        {contextMenu && (
          <ContextMenu
            position={contextMenu}
            darkMode={darkMode}
            onClose={() => setContextMenu(null)}
            onOpenApp={openApp}
            onToggleDark={() => setDarkMode((v) => !v)}
            onOpenSpotlight={() => setSpotlightOpen(true)}
            onCloseAll={closeAllWindows}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
