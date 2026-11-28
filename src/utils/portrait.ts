/**
 * Character mapping for the ASCII portrait (see scripts/portrait-ascii.mjs
 * and components/home/Portrait.astro).
 */

/** Ink ramp, index 0 = blank … 10 = densest. */
export const PORTRAIT_RAMP = " .,:;-=+*#%";

/** Parses generated levels ("1"–"9", "a"; " " = blank) into rows of numbers. */
export function parseLevels(levels: string): number[][] {
  return levels.split("\n").map((line) => [...line].map((ch) => (ch === " " ? 0 : parseInt(ch, 11))));
}

/** Stable pseudo-random value in [0, 1) for a cell. */
function hash(x: number, y: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * The portrait as text. On a dark page the levels are inverted so skin
 * carries the light ink. `keep(x, y)` (0–1) thins cells out: each cell
 * survives when its fixed random value is below it, so the pattern is
 * stable from frame to frame.
 */
export function portraitText(
  grid: number[][],
  dark: boolean,
  keep: (x: number, y: number) => number = () => 1,
): string {
  const last = PORTRAIT_RAMP.length - 1;
  return grid
    .map((row, y) =>
      row
        .map((level, x) => {
          if (level === 0 || hash(x, y) >= keep(x, y)) return " ";
          return PORTRAIT_RAMP[dark ? last + 1 - level : level];
        })
        .join("")
        .replace(/\s+$/, ""),
    )
    .join("\n");
}
