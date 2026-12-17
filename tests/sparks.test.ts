import { describe, expect, it } from "vitest";
import { SPARK_DISTANCE, SPARK_LIFE, SPARK_LINE, sparkBurst } from "@/lib/sparks";

describe("click sparks", () => {
  it("is the classic spark: eight short lines in an even ring", () => {
    const burst = sparkBurst(100, 50);
    expect(burst).toHaveLength(8);
    expect(burst.every((p) => p.x === 100 && p.y === 50)).toBe(true);
    for (let i = 0; i < 8; i++) {
      expect(burst[i].angle).toBeCloseTo((i / 8) * Math.PI * 2, 5);
    }
    expect(burst[0]).not.toHaveProperty("shape");
  });

  it("keeps the small radius and quick speed", () => {
    expect(SPARK_DISTANCE).toBeGreaterThanOrEqual(14);
    expect(SPARK_DISTANCE).toBeLessThanOrEqual(18);
    expect(SPARK_LINE).toBeLessThan(SPARK_DISTANCE);
    expect(SPARK_LIFE).toBeLessThanOrEqual(260);
  });
});
