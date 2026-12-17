"use client";

import { useEffect, useRef } from "react";
import { AUTO_SPIN, RAMP, discRingPoints, rasterize } from "@/lib/ascii";

const CELL_W = 8;
const CELL_H = 14;
/** "Subtle": how strongly the characters show against the page. */
const OPACITY = 0.32;
/** Drags start only on empty background, never on text, links or controls. */
const NO_DRAG =
  "a,button,input,textarea,select,label,p,h1,h2,h3,h4,li,img,video,em,strong,[data-no-drag]";

/**
 * A ring of tilted discs drawn in ASCII characters, fixed behind every page. It spins
 * forever, leans toward the cursor, and can be dragged on empty background.
 * With "reduce motion" on it draws one still frame.
 */
export function AsciiBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const points = discRingPoints();
    const root = document.documentElement;
    let fg =
      getComputedStyle(root).getPropertyValue("--color-fg").trim() || "#0a0a0a";
    const themeWatch = new MutationObserver(() => {
      fg = getComputedStyle(root).getPropertyValue("--color-fg").trim() || fg;
      if (reduce) draw();
    });
    themeWatch.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    let W = 0,
      H = 0,
      cols = 0,
      rows = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CELL_W);
      rows = Math.ceil(H / CELL_H);
      if (reduce) draw();
    };

    // Rotation: a slow forever-spin, plus drag momentum and an eased lean toward the cursor.
    let ax = 1,
      ay = 0,
      vx = 0,
      vy = 0;
    let tiltX = 0,
      tiltY = 0,
      aimX = 0,
      aimY = 0;
    let drag: { x: number; y: number } | null = null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        aimX = (e.clientY / H - 0.5) * 0.6;
        aimY = (e.clientX / W - 0.5) * 0.8;
      }
      if (drag) {
        vy = (e.clientX - drag.x) * 0.004;
        vx = (e.clientY - drag.y) * 0.004;
        drag = { x: e.clientX, y: e.clientY };
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || e.pointerType !== "mouse") return;
      if ((e.target as Element | null)?.closest?.(NO_DRAG)) return;
      drag = { x: e.clientX, y: e.clientY };
      root.classList.add("ascii-dragging");
    };
    const onUp = () => {
      drag = null;
      root.classList.remove("ascii-dragging");
    };
    const onLeave = () => {
      aimX = aimY = 0;
    };

    function draw() {
      if (!ctx) return;
      const wide = W > 900;
      const lum = rasterize(points, {
        cols,
        rows,
        cellW: CELL_W,
        cellH: CELL_H,
        cx: wide ? W * 0.72 : W * 0.5,
        cy: H * 0.5,
        scale: Math.min(W, H) * 0.24,
        ax: ax + tiltX,
        ay: ay + tiltY,
      });
      ctx.clearRect(0, 0, W, H);
      ctx.font =
        "12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      ctx.textBaseline = "top";
      ctx.fillStyle = fg;
      // Narrow screens put the shape behind the text, so it goes fainter there.
      ctx.globalAlpha = wide ? OPACITY : OPACITY * 0.6;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = lum[r * cols + c];
          if (v > 0) ctx.fillText(RAMP[v], c * CELL_W, r * CELL_H);
        }
      }
      ctx.globalAlpha = 1;
    }

    let raf = 0;
    const tick = () => {
      ay += AUTO_SPIN + vy;
      ax += AUTO_SPIN * 0.55 + vx;
      if (!drag) {
        vx *= 0.95;
        vy *= 0.95;
      }
      tiltX += (aimX - tiltX) * 0.04;
      tiltY += (aimY - tiltY) * 0.04;
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      document.documentElement.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      root.classList.remove("ascii-dragging");
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="ascii-bg" />;
}
