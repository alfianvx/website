/**
 * ASCII "wave field" used as decoration (page heroes, About, the closing
 * strip above the footer, empty grid cells). Shared by the build-time
 * render (first frame, so nothing is empty without JS) and the
 * client-side animation.
 */

/** Characters from empty to dense. */
export const ASCII_RAMP = " .:-=+*#";

/** Where the field is densest; the opposite side fades to blank. */
export type AsciiBias = "right" | "left" | "center" | "none";

export interface AsciiOptions {
  bias?: AsciiBias;
  /** Shifts the pattern so several fields on one page don't look alike. */
  seed?: number;
}

/** Stable pseudo-random value in [0, 1) for a grid cell. */
function hash(x: number, y: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/** 0 → 1 weight across the width for a given bias. */
function biasWeight(nx: number, bias: AsciiBias): number {
  switch (bias) {
    case "right": {
      const v = Math.min(1, Math.max(0, (nx - 0.1) / 0.9));
      return v * v * v; // ease-in: stays light until mid-way
    }
    case "left": {
      const v = Math.min(1, Math.max(0, (0.9 - nx) / 0.9));
      return v * v * v;
    }
    case "center": {
      const v = 1 - Math.min(1, Math.abs(nx - 0.5) * 2);
      return v * v * (3 - 2 * v); // smoothstep
    }
    case "none":
      return 0.75;
  }
}

/**
 * One frame of the field as newline-joined rows. `t` is time in arbitrary
 * units; ~0.04 per frame at 15fps gives a slow drift.
 *
 * The value is a sum of sine waves (two directional bands, a diagonal
 * band and a ripple from a seed-dependent point), weighted by `bias`, then
 * dithered per cell so density boundaries break up instead of forming
 * hard edges.
 */
export function asciiFrame(
  cols: number,
  rows: number,
  t: number,
  { bias = "right", seed = 0 }: AsciiOptions = {},
): string {
  const last = ASCII_RAMP.length - 1;
  const time = t + seed * 7.31;
  // Ripple origin: on the dense side, nudged by the seed (±0.1).
  const anchor = { right: 0.78, left: 0.22, center: 0.5, none: 0.5 }[bias];
  const cx = cols * (anchor + ((seed * 0.37) % 0.2) - 0.1);
  const cy = rows * (0.25 + ((seed * 0.23) % 0.5));
  const lines: string[] = [];

  for (let y = 0; y < rows; y++) {
    let line = "";
    for (let x = 0; x < cols; x++) {
      const ripple = Math.hypot((x - cx) * 0.5, y - cy);
      const wave =
        Math.sin(x * 0.08 + time) +
        Math.sin(y * 0.22 - time * 0.8) +
        Math.sin(x * 0.04 + y * 0.11 + time * 0.6) +
        Math.sin(ripple * 0.35 - time * 1.4);
      const value = (wave + 4) / 8; // 0..1
      const weight = biasWeight(x / cols, bias);
      const index = Math.floor(value * weight * last * 1.15 + hash(x, y) * 0.85);
      line += ASCII_RAMP[Math.min(last, Math.max(0, index))];
    }
    lines.push(line);
  }

  return lines.join("\n");
}
