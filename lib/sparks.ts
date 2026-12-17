/** How long a burst lasts, in ms. */
export const SPARK_LIFE = 380;

/** How far each line's tip travels from the click, in px. */
export const SPARK_DISTANCE = 16;

/** Each line's starting length, in px; it shrinks to nothing as it flies. */
export const SPARK_LINE = 7;

export type Spark = {
  x: number;
  y: number;
  /** Direction it flies, in radians. */
  angle: number;
};

/** The classic click spark: eight short lines in an even ring around (x, y). */
export function sparkBurst(x: number, y: number): Spark[] {
  return Array.from({ length: 8 }, (_, i) => ({
    x,
    y,
    angle: (i / 8) * Math.PI * 2,
  }));
}
