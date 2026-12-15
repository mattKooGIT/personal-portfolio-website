/** The loader's token count is drawn from this range (inclusive start, exclusive end). */
export const TOKEN_RANGE = [2_000_000_000, 9_000_000_000] as const;

/** A fresh, high token count for each page load. */
export function randomTokenCount(rand: () => number = Math.random): number {
  const [min, max] = TOKEN_RANGE;
  return Math.floor(min + rand() * (max - min));
}
