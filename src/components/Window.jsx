import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Minus, Maximize2, Minimize2 } from "lucide-react";

export default function Window({
  id,
  title,
  isOpen,
  isMinimized,
  isMaximized,
  isFocused,
  zIndex,
  defaultPosition,
  defaultSize,
  darkMode,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}) {
  const [pos, setPos] = useState(defaultPosition || { x: 120, y: 60 });
  const [size, setSize] = useState(defaultSize || { width: 820, height: 540 });
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  const dragRef = useRef(null);
  const resizeRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!isOpen) return null;

  const handleDragStart = (e) => {
    if (isMaximized || isMobile) return;
    if (e.target.closest("button")) return;
    onFocus(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = pos.x;
    const origY = pos.y;

    const onMouseMove = (moveEvent) => {
      const nextX = Math.max(0, Math.min(window.innerWidth - 160, origX + (moveEvent.clientX - startX)));
      const nextY = Math.max(28, Math.min(window.innerHeight - 100, origY + (moveEvent.clientY - startY)));
      setPos({ x: nextX, y: nextY });
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const handleResizeStart = (e) => {
    if (isMaximized || isMobile) return;
    e.stopPropagation();
    onFocus(id);

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = size.width;
    const origH = size.height;

    const onMouseMove = (moveEvent) => {
      const nextW = Math.max(420, Math.min(window.innerWidth - pos.x - 16, origW + (moveEvent.clientX - startX)));
      const nextH = Math.max(320, Math.min(window.innerHeight - pos.y - 84, origH + (moveEvent.clientY - startY)));
      setSize({ width: nextW, height: nextH });
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const fullMode = isMaximized || isMobile;

  const frameStyle = fullMode
    ? {
        top: 28,
        left: isMobile ? 6 : 12,
        right: isMobile ? 6 : 12,
        bottom: isMobile ? 84 : 88,
        width: "auto",
        height: "auto",
        zIndex,
      }
    : {
        top: pos.y,
        left: pos.x,
        width: Math.min(size.width, window.innerWidth - 32),
        height: Math.min(size.height, window.innerHeight - 120),
        zIndex,
      };

  const windowChrome = darkMode
    ? "bg-neutral-900/90 text-neutral-100 border-white/15"
    : "bg-white/88 text-neutral-900 border-white/60";

  const titleBarBg = darkMode
    ? isFocused
      ? "bg-neutral-800/90 border-white/10"
      : "bg-neutral-900/75 border-white/5"
    : isFocused
    ? "bg-white/80 border-black/10"
    : "bg-neutral-100/70 border-black/5";

  return (
    <motion.section
      role="dialog"
      aria-label={title}
      onMouseDown={() => onFocus(id)}
      style={frameStyle}
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={
        isMinimized
          ? {
              opacity: 0,
              scale: 0.15,
              y: typeof window !== "undefined" ? window.innerHeight - pos.y - 80 : 400,
              x: 0,
              pointerEvents: "none",
            }
          : { opacity: 1, scale: 1, y: 0, x: 0, pointerEvents: "auto" }
      }
      exit={{ opacity: 0, scale: 0.94, y: 12 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={`fixed flex flex-col overflow-hidden rounded-2xl border shadow-[0_28px_70px_rgba(0,0,0,0.36)] backdrop-blur-2xl ${windowChrome} ${
        isFocused ? "ring-1 ring-black/10" : "opacity-95"
      }`}
    >
      {/* Window Title Bar */}
      <div
        ref={dragRef}
        onMouseDown={handleDragStart}
        onDoubleClick={() => !isMobile && onToggleMaximize(id)}
        className={`flex h-10 shrink-0 cursor-default items-center justify-between border-b px-3.5 select-none ${titleBarBg}`}
      >
        {/* Traffic Lights */}
        <div className="group flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FF5F57] text-[#4d0000] shadow-inner ring-1 ring-black/10 transition-transform hover:scale-105"
          >
            <X size={9} strokeWidth={2.8} className="opacity-0 transition-opacity group-hover:opacity-100" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
            aria-label={`Minimize ${title}`}
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FEBC2E] text-[#5c3c00] shadow-inner ring-1 ring-black/10 transition-transform hover:scale-105"
          >
            <Minus size={9} strokeWidth={2.8} className="opacity-0 transition-opacity group-hover:opacity-100" />
          </button>

          {!isMobile && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMaximize(id);
              }}
              aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
              className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28C840] text-[#004d0c] shadow-inner ring-1 ring-black/10 transition-transform hover:scale-105"
            >
              {isMaximized ? (
                <Minimize2 size={8} strokeWidth={2.6} className="opacity-0 transition-opacity group-hover:opacity-100" />
              ) : (
                <Maximize2 size={8} strokeWidth={2.6} className="opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </button>
          )}
        </div>

        {/* Centered Title */}
        <div className="pointer-events-none truncate px-4 text-xs font-semibold tracking-tight opacity-85">
          {title}
        </div>

        {/* Right spacer for centering */}
        <div className="w-12" />
      </div>

      {/* Window Content */}
      <div className="mac-scroll flex-1 overflow-y-auto overflow-x-hidden">{children}</div>

      {/* Bottom-right resize grip on desktop */}
      {!fullMode && (
        <div
          ref={resizeRef}
          onMouseDown={handleResizeStart}
          title="Drag to resize"
          className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize"
        />
      )}
    </motion.section>
  );
}
