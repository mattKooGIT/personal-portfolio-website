/** A point on a surface: position x, y, z and its unit normal nx, ny, nz. */
export type SurfacePoint = [number, number, number, number, number, number];

/** Characters from darkest-facing to brightest-facing. Index 0 (space) is never drawn. */
export const RAMP = " .,-~:;=!*#$@";

/** Forever-spin speed in radians per frame (about 60 frames a second). */
export const AUTO_SPIN = 0.0025;

/** A torus (donut) lying in the x–z plane, sampled densely enough to fill its cells. */
export function torusPoints(R = 1, r = 0.45): SurfacePoint[] {
  const pts: SurfacePoint[] = [];
  for (let t = 0; t < Math.PI * 2; t += 0.05) {
    const ct = Math.cos(t), st = Math.sin(t);
    for (let f = 0; f < Math.PI * 2; f += 0.02) {
      const cf = Math.cos(f), sf = Math.sin(f);
      pts.push([(R + r * ct) * cf, r * st, (R + r * ct) * sf, ct * cf, st, ct * sf]);
    }
  }
  return pts;
}

export type RasterOptions = {
  cols: number;
  rows: number;
  cellW: number;
  cellH: number;
  /** Shape centre on screen, in CSS pixels. */
  cx: number;
  cy: number;
  /** Shape size in CSS pixels. */
  scale: number;
  /** Rotation around the x axis, then the y axis, in radians. */
  ax: number;
  ay: number;
};

const LIGHT = [0, Math.SQRT1_2, -Math.SQRT1_2]; // from above and in front

/**
 * Projects the points onto a character grid with a depth buffer.
 * Returns one entry per cell: -1 for empty, otherwise an index into RAMP.
 */
export function rasterize(points: SurfacePoint[], o: RasterOptions): Int8Array {
  const n = o.cols * o.rows;
  const lum = new Int8Array(n).fill(-1);
  const depth = new Float32Array(n);
  const cA = Math.cos(o.ax), sA = Math.sin(o.ax);
  const cB = Math.cos(o.ay), sB = Math.sin(o.ay);
  const top = RAMP.length - 1;

  for (const [x, y, z, nx, ny, nz] of points) {
    const x1 = x * cB + z * sB, z1 = -x * sB + z * cB;
    const y2 = y * cA - z1 * sA, z2 = y * sA + z1 * cA;
    const ooz = 1 / (z2 + 4); // perspective, camera 4 units back
    const sx = o.cx + x1 * o.scale * ooz * 4;
    const sy = o.cy - y2 * o.scale * ooz * 4;
    const c = Math.floor(sx / o.cellW), r = Math.floor(sy / o.cellH);
    if (c < 0 || r < 0 || c >= o.cols || r >= o.rows) continue;
    const i = r * o.cols + c;
    if (ooz <= depth[i]) continue;
    depth[i] = ooz;
    const nx1 = nx * cB + nz * sB, nz1 = -nx * sB + nz * cB;
    const ny2 = ny * cA - nz1 * sA, nz2 = ny * sA + nz1 * cA;
    const l = nx1 * LIGHT[0] + ny2 * LIGHT[1] + nz2 * LIGHT[2];
    lum[i] = Math.max(1, Math.min(top, Math.round(((l + 1) / 2) * top)));
  }
  return lum;
}
