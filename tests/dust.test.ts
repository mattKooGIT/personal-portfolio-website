import { describe, expect, it } from "vitest";
import { DUST_COUNT, DUST_SPEED, createDust, stepDust } from "@/lib/dust";

describe("drifting dust", () => {
  it("scatters a sparse set of specks across the screen", () => {
    const dust = createDust(() => 0.5);
    expect(dust).toHaveLength(DUST_COUNT);
    expect(DUST_COUNT).toBeLessThanOrEqual(60);
    for (const p of dust) {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(1);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThanOrEqual(1);
    }
  });

  it("drifts slowly upward", () => {
    const [min, max] = DUST_SPEED;
    expect(max).toBeLessThanOrEqual(0.0004);
    const dust = createDust(() => 0.5);
    const before = dust.map((p) => p.y);
    stepDust(dust);
    dust.forEach((p, i) => {
      expect(before[i] - p.y).toBeGreaterThanOrEqual(min);
      expect(before[i] - p.y).toBeLessThanOrEqual(max);
    });
  });

  it("re-enters from the bottom after floating off the top", () => {
    const dust = createDust(() => 0.5);
    dust[0].y = -0.03;
    stepDust(dust, () => 0.25);
    expect(dust[0].y).toBeGreaterThan(1);
    expect(dust[0].x).toBe(0.25);
  });
});
