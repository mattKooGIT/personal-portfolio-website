"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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

/** Draws "MK" in the given element's font onto a canvas, as a PNG data URL for the shader. */
function drawMark(el: HTMLElement): string {
  const style = getComputedStyle(el);
  const size = 400;
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
  const tracking =
    style.letterSpacing === "normal"
      ? "0px"
      : `${(parseFloat(style.letterSpacing) / parseFloat(style.fontSize)) * size}px`;
  ctx.font = font;
  ctx.letterSpacing = tracking;
  const m = ctx.measureText("MK");
  const pad = size * 0.06;
  canvas.width = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight + pad * 2);
  canvas.height = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + pad * 2);
  // Resizing the canvas resets its state, so set the font again before drawing.
  ctx.font = font;
  ctx.letterSpacing = tracking;
  ctx.fillStyle = "#000";
  ctx.fillText("MK", pad + m.actualBoundingBoxLeft, pad + m.actualBoundingBoxAscent);
  return canvas.toDataURL("image/png");
}

/**
 * The header's home mark: "MK" in the site's own font, which becomes liquid chrome once
 * the fonts and the shader load. Visitors who prefer reduced motion keep the chrome, still.
 */
export function MkMark() {
  const textRef = useRef<HTMLSpanElement>(null);
  const [image, setImage] = useState<string | null>(null);
  const still = useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => false);

  useEffect(() => {
    let live = true;
    document.fonts.ready.then(() => {
      if (live && textRef.current) setImage(drawMark(textRef.current));
    });
    return () => {
      live = false;
    };
  }, []);

  return (
    <span className="mk-mark relative inline-flex items-center">
      <span
        ref={textRef}
        className="mk-text text-[32px] font-semibold leading-none tracking-[-0.045em]"
        style={{ opacity: image ? 0 : 1 }}
      >
        MK
      </span>
      {image && (
        <LiquidMetal
          image={image}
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
          className="mk-liquid absolute -inset-y-[6%] -inset-x-[3%]"
        />
      )}
    </span>
  );
}
