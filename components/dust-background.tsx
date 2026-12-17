"use client";

import { useEffect, useRef } from "react";
import { createDust, stepDust } from "@/lib/dust";

/**
 * Faint specks drifting slowly upward behind every page, like dust in light.
 * With "reduce motion" on they stay still.
 */
export function DustBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const dust = createDust();
    let fg = "#0a0a0a";
    const readColor = () => {
      fg = getComputedStyle(root).getPropertyValue("--color-fg").trim() || fg;
    };
    let W = 0,
      H = 0;

    const draw = (now: number) => {
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = fg;
      for (const p of dust) {
        // A gentle side-to-side sway, different for each speck.
        const x = p.x * W + Math.sin(now / 3000 + p.s * 9) * 18;
        ctx.globalAlpha = 0.18 * p.s;
        ctx.beginPath();
        ctx.arc(x, p.y * H, 1.2 * p.s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const themeWatch = new MutationObserver(() => {
      readColor();
      if (reduce) draw(0);
    });
    themeWatch.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

    let raf = 0;
    const tick = (now: number) => {
      stepDust(dust);
      draw(now);
      raf = requestAnimationFrame(tick);
    };

    readColor();
    resize();
    window.addEventListener("resize", resize);
    if (!reduce) raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      themeWatch.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="dust-bg" />;
}
