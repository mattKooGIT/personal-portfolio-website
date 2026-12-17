import { describe, expect, it } from "vitest";
import { SPARK_COLORS, SPARK_DISTANCE, SPARK_LIFE, SPARK_SHAPES, sparkBurst } from "@/lib/sparks";

describe("click sparks", () => {
  it("uses the four controller shapes in their classic colours", () => {
    expect(SPARK_SHAPES).toEqual(["plus", "circle", "triangle", "square"]);
    expect(SPARK_COLORS).toEqual({
      plus: "#7c9ce5",
      circle: "#e5525a",
      triangle: "#3ebfa0",
      square: "#e58cc4",
    });
  });

  it("bursts eight pieces, each shape twice, from the click point", () => {
    const burst = sparkBurst(100, 50, () => 0.5);
    expect(burst).toHaveLength(8);
    for (const shape of SPARK_SHAPES) {
      expect(burst.filter((p) => p.shape === shape)).toHaveLength(2);
    }
    expect(burst.every((p) => p.x === 100 && p.y === 50)).toBe(true);
  });

  it("scatters unevenly: angles and distances vary piece to piece", () => {
    let n = 0;
    const seq = [0.1, 0.9, 0.3, 0.7, 0.05, 0.6, 0.45, 0.85, 0.2, 0.95];
    const burst = sparkBurst(0, 0, () => seq[n++ % seq.length]);
    const angles = burst.map((p) => p.angle).sort((a, b) => a - b);
    const gaps = angles.slice(1).map((a, i) => a - angles[i]);
    expect(Math.max(...gaps) - Math.min(...gaps)).toBeGreaterThan(0.1);
    expect(new Set(burst.map((p) => p.distance.toFixed(3))).size).toBeGreaterThan(1);
  });

  it("stays small and quick", () => {
    const [min, max] = SPARK_DISTANCE;
    for (const r of [0, 0.5, 0.999]) {
      for (const p of sparkBurst(0, 0, () => r)) {
        expect(p.distance).toBeGreaterThanOrEqual(min);
        expect(p.distance).toBeLessThanOrEqual(max);
      }
    }
    expect(max).toBeLessThanOrEqual(24);
    expect(SPARK_LIFE).toBeLessThanOrEqual(450);
  });

  it("varies spin so the pieces don't turn in lockstep", () => {
    let n = 0;
    const burst = sparkBurst(0, 0, () => (n++ % 10) / 10);
    expect(new Set(burst.map((p) => p.spin)).size).toBeGreaterThan(1);
  });
});
