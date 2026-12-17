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

export type Spark = {
  shape: SparkShape;
  x: number;
  y: number;
  /** Direction it flies, in radians. */
  angle: number;
  /** How far it turns over its life, in radians (either direction). */
  spin: number;
};

/** Eight pieces, each shape twice, evenly spread around (x, y). */
export function sparkBurst(
  x: number,
  y: number,
  rand: () => number = Math.random,
): Spark[] {
  const offset = rand() * Math.PI * 2;
  return Array.from({ length: 8 }, (_, i) => ({
    shape: SPARK_SHAPES[i % SPARK_SHAPES.length],
    x,
    y,
    angle: offset + (i / 8) * Math.PI * 2,
    spin: (rand() - 0.5) * 4,
  }));
}
