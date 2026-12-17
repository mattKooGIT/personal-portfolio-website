import { describe, expect, it } from "vitest";
import { AUTO_SPIN, RAMP, rasterize, torusPoints } from "@/lib/ascii";

describe("ascii background", () => {
  it("spins slowly: under half the preview's 0.006 rad per frame", () => {
    expect(AUTO_SPIN).toBeGreaterThan(0);
    expect(AUTO_SPIN).toBeLessThanOrEqual(0.003);
  });

  it("builds a torus as points with unit normals", () => {
    const pts = torusPoints();
    expect(pts.length).toBeGreaterThan(5000);
    for (const p of pts.slice(0, 50)) {
      expect(p).toHaveLength(6);
      expect(Math.hypot(p[3], p[4], p[5])).toBeCloseTo(1, 5);
    }
  });

  it("rasterizes into the grid: lit cells near the centre, empty corners", () => {
    const cols = 80, rows = 40;
    const lum = rasterize(torusPoints(), {
      cols, rows, cellW: 8, cellH: 14, cx: 320, cy: 280, scale: 200, ax: 1, ay: 0.3,
    });
    expect(lum).toHaveLength(cols * rows);
    const lit = Array.from(lum).filter((v) => v >= 0);
    expect(lit.length).toBeGreaterThan(100);
    expect(lit.every((v) => v >= 1 && v < RAMP.length)).toBe(true);
    expect(lum[0]).toBe(-1);
    expect(lum[cols * rows - 1]).toBe(-1);
  });

  it("drops points that fall outside the grid instead of wrapping", () => {
    const lum = rasterize(torusPoints(), {
      cols: 10, rows: 10, cellW: 8, cellH: 14, cx: -5000, cy: -5000, scale: 200, ax: 0, ay: 0,
    });
    expect(Array.from(lum).every((v) => v === -1)).toBe(true);
  });
});
