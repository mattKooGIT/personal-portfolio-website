"use client";

import { useEffect, useRef } from "react";
import { SPARK_COLORS, sparkBurst, type Spark } from "@/lib/sparks";

const LIFE = 650; // ms
const DISTANCE = 36; // px each piece travels
const SIZE = 5; // half-width of each shape, px

type Live = Spark & { born: number };

/** Controller-shape sparks wherever the visitor clicks. Off with "reduce motion". */
export function ClickSparks() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let live: Live[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const shape = (s: Spark["shape"]) => {
      ctx.beginPath();
      if (s === "plus") {
        ctx.moveTo(-SIZE, 0);
        ctx.lineTo(SIZE, 0);
        ctx.moveTo(0, -SIZE);
        ctx.lineTo(0, SIZE);
      } else if (s === "circle") {
        ctx.arc(0, 0, SIZE * 0.85, 0, Math.PI * 2);
      } else if (s === "triangle") {
        ctx.moveTo(0, -SIZE);
        ctx.lineTo(SIZE * 0.95, SIZE * 0.7);
        ctx.lineTo(-SIZE * 0.95, SIZE * 0.7);
        ctx.closePath();
      } else {
        ctx.rect(-SIZE * 0.8, -SIZE * 0.8, SIZE * 1.6, SIZE * 1.6);
      }
      ctx.stroke();
    };

    const frame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      live = live.filter((p) => now - p.born < LIFE);
      ctx.lineWidth = 1.75;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const p of live) {
        const t = Math.max(0, (now - p.born) / LIFE);
        const e = 1 - Math.pow(1 - t, 3);
        ctx.save();
        ctx.translate(
          p.x + Math.cos(p.angle) * DISTANCE * e,
          p.y + Math.sin(p.angle) * DISTANCE * e,
        );
        ctx.rotate(p.spin * e);
        ctx.scale(1 - t * 0.4, 1 - t * 0.4);
        ctx.globalAlpha = 1 - t;
        ctx.strokeStyle = SPARK_COLORS[p.shape];
        shape(p.shape);
        ctx.restore();
      }
      raf = live.length ? requestAnimationFrame(frame) : 0;
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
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
