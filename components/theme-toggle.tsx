"use client";

import { useEffect, useRef, useState } from "react";
import { THEME_KEY, type Theme } from "@/lib/theme";

const SETTLE_MS = 380;

/** Knob size (px) while pressed; the glass lens is built for this size. */
const PRESSED = { w: 42, h: 38 };

/**
 * A displacement map for a pill-shaped lens: the edges push the page outward
 * (refraction) and the centre magnifies slightly. Returns a data URL, or null
 * where canvas is unavailable.
 */
function lensMap(w: number, h: number): string | null {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(w, h);
  const r = h / 2;
  const edge = Math.max(2, h * 0.22);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const cx = Math.min(Math.max(x + 0.5, r), w - r);
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - h / 2;
      const d = Math.hypot(dx, dy);
      const inside = r - d;
      const nx = d > 1e-4 ? dx / d : 0;
      const ny = d > 1e-4 ? dy / d : 0;
      const rim = inside > 0 && inside < edge ? (1 - inside / edge) ** 2 : 0;
      const k = Math.min(1, rim + (inside > 0 ? 0.12 * (d / r) : 0));
      const i = (y * w + x) * 4;
      img.data[i] = 128 + nx * k * 127;
      img.data[i + 1] = 128 + ny * k * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

const SunIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
);

/**
 * Light/dark switch in the iOS 26 style: a solid knob at rest that swells
 * into a liquid-glass bubble while pressed. The glass bends what's beneath it
 * in Chromium browsers; elsewhere it is frosted only.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [pressed, setPressed] = useState(false);
  const [lens, setLens] = useState<string | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the start-up script set the theme before React loaded
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    setLens(lensMap(PRESSED.w, PRESSED.h));
    return () => {
      if (settle.current) clearTimeout(settle.current);
    };
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    setTheme(next);
  }

  function press() {
    if (settle.current) clearTimeout(settle.current);
    setPressed(true);
  }

  function release() {
    if (settle.current) clearTimeout(settle.current);
    settle.current = setTimeout(() => setPressed(false), SETTLE_MS);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      data-pressed={pressed || undefined}
      onClick={toggle}
      onPointerDown={press}
      onPointerUp={release}
      onPointerLeave={() => pressed && release()}
      className="theme-switch"
    >
      {lens && (
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <filter id="theme-lens" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feImage href={lens} x="0" y="0" width={PRESSED.w} height={PRESSED.h} preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={-Math.round(PRESSED.h * 0.28)} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      <span className="theme-switch-knob" />
      <span className="theme-switch-icon" data-on={theme === "light" || undefined}>
        <SunIcon />
      </span>
      <span className="theme-switch-icon" data-on={theme === "dark" || undefined}>
        <MoonIcon />
      </span>
    </button>
  );
}

