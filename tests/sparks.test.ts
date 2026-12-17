import { describe, expect, it } from "vitest";
import { SPARK_COLORS, SPARK_SHAPES, sparkBurst } from "@/lib/sparks";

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

  it("bursts eight pieces, each shape twice, spread evenly around the click", () => {
    const burst = sparkBurst(100, 50, () => 0.5);
    expect(burst).toHaveLength(8);
    for (const shape of SPARK_SHAPES) {
      expect(burst.filter((p) => p.shape === shape)).toHaveLength(2);
    }
    expect(burst.every((p) => p.x === 100 && p.y === 50)).toBe(true);
    const angles = burst.map((p) => p.angle).sort((a, b) => a - b);
    for (let i = 1; i < angles.length; i++) {
      expect(angles[i] - angles[i - 1]).toBeCloseTo((Math.PI * 2) / 8, 5);
    }
  });

  it("varies spin so the pieces don't turn in lockstep", () => {
    let n = 0;
    const burst = sparkBurst(0, 0, () => (n++ % 10) / 10);
    expect(new Set(burst.map((p) => p.spin)).size).toBeGreaterThan(1);
  });
});
