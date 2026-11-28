import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { DESKTOP_APPS, PROFILE } from "../data/portfolioData";
import { AppIcon, SocialDockIcon } from "./AppIcon";

function DockItem({ mouseX, label, isOpen, onClick, href, children }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-130, 0, 130], [44, 68, 44]);
  const width = useSpring(widthSync, { mass: 0.12, stiffness: 220, damping: 16 });

  const content = (
    <motion.div
      ref={ref}
      style={{ width }}
      className="group relative flex aspect-square cursor-pointer items-center justify-center"
      whileTap={{ scale: 0.9 }}
    >
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-900/85 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100">
        {label}
      </span>

      <div className="flex h-full w-full items-center justify-center [&>*]:h-full [&>*]:w-full">
        {children}
      </div>

      {/* Open indicator dot */}
      {isOpen && (
        <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-white/90 shadow" />
      )}
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex items-end"
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} aria-label={label} className="flex items-end">
      {content}
    </button>
  );
}

export default function Dock({ windows, onOpenApp, darkMode }) {
  const mouseX = useMotionValue(Infinity);

  const dockBg = darkMode
    ? "bg-neutral-900/55 border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
    : "bg-white/35 border-white/50 shadow-[0_20px_50px_rgba(30,10,60,0.28)]";

  const divider = darkMode ? "bg-white/20" : "bg-black/15";

  const socialItems = [
    { id: "github",    label: "GitHub — @akapexion",   href: PROFILE.socials.github },
    { id: "linkedin",  label: "LinkedIn — in/asadklm", href: PROFILE.socials.linkedin },
    { id: "instagram", label: "Instagram — @asadklm",  href: PROFILE.socials.instagram },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-2.5 z-50 flex justify-center px-2">
      <motion.nav
        aria-label="macOS Dock"
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={`pointer-events-auto flex max-w-full items-end gap-1.5 overflow-x-auto rounded-2xl border px-2.5 py-2 backdrop-blur-2xl sm:gap-2 sm:overflow-visible sm:px-3 ${dockBg}`}
      >
        {/* ── App icons ── */}
        {DESKTOP_APPS.map((app) => {
          const winState = windows[app.id];
          const isOpen = Boolean(winState?.isOpen && !winState?.isMinimized);
          return (
            <DockItem
              key={app.id}
              mouseX={mouseX}
              label={app.title}
              isOpen={isOpen}
              onClick={() => onOpenApp(app.id)}
            >
              <AppIcon appId={app.id} />
            </DockItem>
          );
        })}

        {/* ── Divider ── */}
        <div className={`mx-0.5 h-9 w-px shrink-0 self-center ${divider}`} />

        {/* ── Social icons ── */}
        {socialItems.map((social) => (
          <DockItem
            key={social.id}
            mouseX={mouseX}
            label={social.label}
            href={social.href}
            isOpen={false}
          >
            <SocialDockIcon type={social.id} />
          </DockItem>
        ))}
      </motion.nav>
    </div>
  );
}
