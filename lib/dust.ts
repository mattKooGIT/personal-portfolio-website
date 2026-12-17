/** How many specks are on screen at once. */
export const DUST_COUNT = 46;

/** Upward speed range, as a fraction of the screen height per frame (~60 a second). */
export const DUST_SPEED: readonly [number, number] = [0.00012, 0.00032];

export type Speck = {
  /** Position as fractions of the screen width and height. */
  x: number;
  y: number;
  /** Size and brightness factor, 0.4–1.4. */
  s: number;
  /** Upward speed per frame. */
  v: number;
};

export function createDust(rand: () => number = Math.random): Speck[] {
  const [min, max] = DUST_SPEED;
  return Array.from({ length: DUST_COUNT }, () => ({
    x: rand(),
    y: rand(),
    s: 0.4 + rand(),
    v: min + rand() * (max - min),
  }));
}

/** Moves every speck up one frame; specks that leave the top come back in at the bottom. */
export function stepDust(dust: Speck[], rand: () => number = Math.random): void {
  for (const p of dust) {
    p.y -= p.v;
    if (p.y < -0.02) {
      p.y = 1.02;
      p.x = rand();
    }
  }
}
