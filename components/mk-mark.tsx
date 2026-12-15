"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// MK monogram, drawn as solid shapes on a 196 × 120 grid.
const SHAPES = [
  "0,120 0,0 28,0 50,54 72,0 100,0 100,120 76,120 76,50 59,92 41,92 24,50 24,120", // M
  "112,0 136,0 136,120 112,120", // K stem
  "136,58 168,0 196,0 156,70 136,70", // K upper arm
  "146,60 196,120 166,120 136,82", // K lower arm
];
const VIEWBOX = "0 0 196 120";
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="784" height="480">${SHAPES.map(
  (p) => `<polygon points="${p}" fill="#000"/>`,
).join("")}</svg>`;
const MARK_URL = `data:image/svg+xml;utf8,${encodeURIComponent(MARK_SVG)}`;

const REDUCE = "(prefers-reduced-motion: reduce)";
const prefersReducedMotion = () => window.matchMedia(REDUCE).matches;
function subscribeMotion(onChange: () => void) {
  const q = window.matchMedia(REDUCE);
  q.addEventListener("change", onChange);
  return () => q.removeEventListener("change", onChange);
}

// WebGL only runs in the browser, so the shader loads after the page.
const LiquidMetal = dynamic(
  () => import("@paper-design/shaders-react").then((m) => m.LiquidMetal),
  { ssr: false },
);

/**
 * The header's home mark: a flat MK that becomes liquid chrome once the shader loads.
 * Visitors who prefer reduced motion keep the chrome look, standing still.
 */
export function MkMark() {
  const still = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => false);

  return (
    <span className="mk-mark relative inline-block h-[30px] w-[49px]">
      <svg viewBox={VIEWBOX} className="absolute inset-0 h-full w-full" aria-hidden="true">
        {SHAPES.map((p) => (
          <polygon key={p} points={p} fill="currentColor" />
        ))}
      </svg>
      <LiquidMetal
        image={MARK_URL}
        colorBack="#00000000"
        colorTint="#ffffff"
        shape="diamond"
        repetition={2}
        softness={0.1}
        shiftRed={0.3}
        shiftBlue={0.3}
        distortion={0.07}
        contour={0.4}
        angle={70}
        scale={1}
        fit="contain"
        speed={still ? 0 : 1}
        className="mk-liquid absolute inset-0"
      />
    </span>
  );
}
