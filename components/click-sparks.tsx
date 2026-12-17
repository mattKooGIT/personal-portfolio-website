"use client";

import { useEffect, useRef } from "react";
import {
  SPARK_DISTANCE,
  SPARK_LIFE,
  SPARK_LINE,
  sparkBurst,
  type Spark,
} from "@/lib/sparks";

type Live = Spark & { born: number };

/**
 * The classic click spark: eight short lines that fly out and shrink.
 * Drawn in the text colour (black, or white in dark mode). Off with "reduce motion".
 */
export function ClickSparks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let live: Live[] = [];
    let raf = 0;
    let color = "#0a0a0a";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      live = live.filter((p) => now - p.born < SPARK_LIFE);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      for (const p of live) {
        const t = Math.max(0, (now - p.born) / SPARK_LIFE);
        const e = 1 - Math.pow(1 - t, 3);
        const d = e * SPARK_DISTANCE;
        const len = SPARK_LINE * (1 - e);
        const cos = Math.cos(p.angle),
          sin = Math.sin(p.angle);
        ctx.beginPath();
        ctx.moveTo(p.x + cos * d, p.y + sin * d);
        ctx.lineTo(p.x + cos * (d + len), p.y + sin * (d + len));
        ctx.stroke();
      }
      raf = live.length ? requestAnimationFrame(frame) : 0;
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      color =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--color-fg")
          .trim() || color;
      const born = performance.now();
      live.push(
        ...sparkBurst(e.clientX, e.clientY).map((s) => ({ ...s, born })),
      );
      if (!raf) raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="click-sparks" />;
}
