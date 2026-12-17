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
    const ct = Math.cos(t),
      st = Math.sin(t);
    for (let f = 0; f < Math.PI * 2; f += 0.02) {
      const cf = Math.cos(f),
        sf = Math.sin(f);
      pts.push([
        (R + r * ct) * cf,
        r * st,
        (R + r * ct) * sf,
        ct * cf,
        st,
        ct * sf,
      ]);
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
  const cA = Math.cos(o.ax),
    sA = Math.sin(o.ax);
  const cB = Math.cos(o.ay),
    sB = Math.sin(o.ay);
  const top = RAMP.length - 1;

  for (const [x, y, z, nx, ny, nz] of points) {
    const x1 = x * cB + z * sB,
      z1 = -x * sB + z * cB;
    const y2 = y * cA - z1 * sA,
      z2 = y * sA + z1 * cA;
    const ooz = 1 / (z2 + 4); // perspective, camera 4 units back
    const sx = o.cx + x1 * o.scale * ooz * 4;
    const sy = o.cy - y2 * o.scale * ooz * 4;
    const c = Math.floor(sx / o.cellW),
      r = Math.floor(sy / o.cellH);
    if (c < 0 || r < 0 || c >= o.cols || r >= o.rows) continue;
    const i = r * o.cols + c;
    if (ooz <= depth[i]) continue;
    depth[i] = ooz;
    const nx1 = nx * cB + nz * sB,
      nz1 = -nx * sB + nz * cB;
    const ny2 = ny * cA - nz1 * sA,
      nz2 = ny * sA + nz1 * cA;
    const l = nx1 * LIGHT[0] + ny2 * LIGHT[1] + nz2 * LIGHT[2];
    lum[i] = Math.max(1, Math.min(top, Math.round(((l + 1) / 2) * top)));
  }
  return lum;
}

/** How many discs make up the disc ring. */
export const DISC_COUNT = 12;

/**
 * A ring of thin discs, like a fanned stack of coins bent into a circle.
 * Each disc stands across the ring, tilted the same way, so together they
 * read as one twisting band. Points cover both faces and the rim.
 */
export function discRingPoints(
  R = 1,
  r = 0.42,
  thickness = 0.05,
  tilt = 1.2,
  count = DISC_COUNT,
): SurfacePoint[] {
  const pts: SurfacePoint[] = [];
  const ct = Math.cos(tilt),
    st = Math.sin(tilt);
  for (let k = 0; k < count; k++) {
    const phi = (k / count) * Math.PI * 2;
    const cp = Math.cos(phi),
      sp = Math.sin(phi);
    const C = [R * cp, 0, R * sp];
    const T = [-sp, 0, cp]; // along the ring
    const U = [cp, 0, sp]; // out from the centre
    // Face normal: along the ring, tipped up by `tilt`.
    const N = [T[0] * ct, st, T[2] * ct];
    // Second in-plane axis: N × U.
    const V = [
      N[1] * U[2] - N[2] * U[1],
      N[2] * U[0] - N[0] * U[2],
      N[0] * U[1] - N[1] * U[0],
    ];
    const at = (a: number, b: number, h: number): [number, number, number] => [
      C[0] + U[0] * a + V[0] * b + N[0] * h,
      C[1] + U[1] * a + V[1] * b + N[1] * h,
      C[2] + U[2] * a + V[2] * b + N[2] * h,
    ];
    // Both faces.
    for (let rho = 0; rho <= r; rho += 0.03) {
      const steps = Math.max(1, Math.round((Math.PI * 2 * rho) / 0.03));
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const x = Math.cos(a) * rho,
          y = Math.sin(a) * rho;
        pts.push([...at(x, y, thickness / 2), N[0], N[1], N[2]]);
        pts.push([...at(x, y, -thickness / 2), -N[0], -N[1], -N[2]]);
      }
    }
    // The rim, which catches the light at a glance.
    for (let a = 0; a < Math.PI * 2; a += 0.02) {
      const c = Math.cos(a),
        s = Math.sin(a);
      const n: [number, number, number] = [
        U[0] * c + V[0] * s,
        U[1] * c + V[1] * s,
        U[2] * c + V[2] * s,
      ];
      for (
        let h = -thickness / 2;
        h <= thickness / 2 + 1e-9;
        h += thickness / 2
      ) {
        pts.push([...at(c * r, s * r, h), ...n]);
      }
    }
  }
  return pts;
}
