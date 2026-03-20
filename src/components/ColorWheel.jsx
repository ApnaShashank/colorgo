import React, { useRef, useEffect, useCallback } from "react";
import { hslToHex } from "../utils/colors";

export default function ColorWheel({
  baseColor,
  setBaseColor,
  mode,
  pushHistory,
  palette,
}) {
  const wheelRef = useRef(null);
  const isDragging = useRef(false);

  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

  const updateColorFromEvent = useCallback(
    (e, isCommit = false) => {
      if (!wheelRef.current) return;
      const rect = wheelRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;

      const dx = clientX - centerX;
      const dy = clientY - centerY;

      let rawAngle = Math.atan2(dy, dx) * (180 / Math.PI);
      let hue = (rawAngle + 90) % 360;
      if (hue < 0) hue += 360;

      const maxRadius = rect.width / 2;
      const radius = clamp(Math.sqrt(dx * dx + dy * dy), 0, maxRadius);
      const saturation = (radius / maxRadius) * 100;

      const newColor = { h: hue, s: saturation, l: baseColor.l };
      setBaseColor(newColor);
      if (isCommit) pushHistory(newColor, mode);
    },
    [baseColor.l, mode, pushHistory, setBaseColor],
  );

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging.current) updateColorFromEvent(e);
    };
    const handleMouseUp = (e) => {
      if (isDragging.current) {
        isDragging.current = false;
        updateColorFromEvent(e, true);
      }
    };
    const handleTouchMove = (e) => {
      if (isDragging.current) {
        e.preventDefault();
        updateColorFromEvent(e);
      }
    };
    const handleTouchEnd = () => {
      if (isDragging.current) {
        isDragging.current = false;
        pushHistory(baseColor, mode);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [updateColorFromEvent, baseColor, mode, pushHistory]);

  const handleStart = (e) => {
    isDragging.current = true;
    updateColorFromEvent(e.touches ? e : e);
  };

  return (
    <div className="flex items-center justify-center w-full py-8">
      <div
        className="relative w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] flex-shrink-0 cursor-crosshair select-none"
        onMouseDown={handleStart}
        onTouchStart={(e) => {
          isDragging.current = true;
          updateColorFromEvent(e.touches ? e.touches[0] : e, false);
        }}
      >
        {/* Layer 1: The Masked Color Circle */}
        <div ref={wheelRef} className="absolute inset-0 rounded-full overflow-hidden border-[8px] border-white/5 shadow-[0_0_60px_rgba(6,182,212,0.1)]">
          <div 
            className="absolute -inset-[2px]" 
            style={{
              background: "conic-gradient(from 0deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)",
            }}
          />
          {/* Lightness & White-point overlays */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ 
              background: "radial-gradient(circle at center, #fff 0%, transparent 100%)",
              opacity: 1
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ 
              backgroundColor: "#111827", 
              opacity: Math.max(0, 1 - (baseColor.l / 50)) 
            }}
          />
        </div>

        {/* Layer 2: Outer Glow Decor (Static) */}
        <div className="absolute -inset-4 rounded-full border border-white/[0.03] pointer-events-none shadow-[0_0_40px_rgba(6,182,212,0.03)]" />

        {/* Layer 3: Interaction Markers (Overflows visible) */}
        <div className="absolute inset-0 pointer-events-none">
          {palette.map((c, i) => {
            const angleRad = (c.h - 90) * (Math.PI / 180);
            const radiusPct = c.s / 100;
            const left = 50 + Math.cos(angleRad) * radiusPct * 50;
            const top = 50 + Math.sin(angleRad) * radiusPct * 50;
            const isBase = i === 0;
            return (
              <div
                key={i}
                className={`absolute w-7 h-7 -ml-3.5 -mt-3.5 rounded-full border-[3.5px] shadow-2xl transition-all duration-200 ${isBase ? "scale-125 z-20 border-white ring-4 ring-cyan-500/30" : "border-white/80 scale-100 z-10"}`}
                style={{
                  left: `${left}%`,
                  top: `${top}%`,
                  backgroundColor: hslToHex(c.h, c.s, c.l),
                }}
              >
                {isBase && (
                  <div className="absolute -inset-2.5 rounded-full border-2 border-cyan-400/40 animate-ping opacity-60" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
