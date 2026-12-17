export type SparkShape = "plus" | "circle" | "triangle" | "square";

/** The four controller-button shapes, in the order they're dealt around a click. */
export const SPARK_SHAPES: readonly SparkShape[] = [
  "plus",
  "circle",
  "triangle",
  "square",
];

/** Blue cross, red circle, green triangle, pink square. */
export const SPARK_COLORS: Record<SparkShape, string> = {
  plus: "#7c9ce5",
  circle: "#e5525a",
  triangle: "#3ebfa0",
  square: "#e58cc4",
};

/** How long a burst lasts, in ms. */
export const SPARK_LIFE = 380;

/** How far each piece travels, in px: each one picks its own distance in this range. */
export const SPARK_DISTANCE: readonly [number, number] = [10, 22];

export type Spark = {
  shape: SparkShape;
  x: number;
  y: number;
  /** Direction it flies, in radians. */
  angle: number;
  /** How far it flies, in px. */
  distance: number;
  /** How far it turns over its life, in radians (either direction). */
  spin: number;
};

/**
 * Eight pieces, each shape twice, scattered loosely around (x, y): each gets
 * its own slot around the click, nudged off-centre, and its own distance.
 */
export function sparkBurst(
  x: number,
  y: number,
  rand: () => number = Math.random,
): Spark[] {
  const offset = rand() * Math.PI * 2;
  const slot = (Math.PI * 2) / 8;
  const [near, far] = SPARK_DISTANCE;
  return Array.from({ length: 8 }, (_, i) => ({
    shape: SPARK_SHAPES[i % SPARK_SHAPES.length],
    x,
    y,
    angle: offset + i * slot + (rand() - 0.5) * slot * 0.9,
    distance: near + rand() * (far - near),
    spin: (rand() - 0.5) * 4,
  }));
}
