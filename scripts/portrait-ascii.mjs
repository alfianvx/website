// Turns the profile photo into ASCII art for the home hero.
//
//   node scripts/portrait-ascii.mjs
//
// Reads assets/profile.jpeg (kept out of public/ so the original photo
// is not deployed), crops to the upper body and writes an
// ink level (1–10) per character cell to src/data/portrait.ts; the
// Portrait component maps levels to characters and animates them.
// Re-run it after replacing the photo.
//
// The studio backdrop is a smooth gradient, so a quadratic surface is
// fitted to it (from the top band and the upper side bands). Cells that
// differ from it, and whatever they enclose, form the silhouette; inside
// it the ink follows the photo's brightness, outside stays blank.
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const SRC = "assets/profile.jpeg";
const OUT = "src/data/portrait.ts";
// Crop box in source pixels (upper body).
const CROP = { left: 60, top: 330, width: 966, height: 1118 };
const COLS = Number(process.env.COLS ?? 110);
// Monospace cells are 0.6em wide and (with line-height 1) 1em tall.
const CELL_ASPECT = 0.6;
const ROWS = Math.round(COLS * (CROP.height / CROP.width) * CELL_ASPECT);
// Distance from the backdrop (0–255) below which a cell stays blank.
const T = Number(process.env.T ?? 16);
// Tone curve applied before picking a character (<1 lifts mid-tones).
const GAMMA = Number(process.env.GAMMA ?? 1.1);

// Backdrop fit on the full photo (more edge to sample), in crop coords.
const meta = await sharp(SRC).metadata();
const FW = 120;
const FH = Math.round((FW * meta.height) / meta.width);
const full = await sharp(SRC).greyscale().blur(2).resize(FW, FH, { fit: "fill" }).raw().toBuffer();
const terms = (u, v) => [1, u, v, u * u, v * v, u * v];
const A = Array.from({ length: 6 }, () => new Array(7).fill(0));
for (let y = 0; y < FH; y++)
  for (let x = 0; x < FW; x++) {
    const top = y < FH * 0.15;
    // Side bands run the full height (outside the arms) so the darker
    // bottom corners of the backdrop are part of the fit, not the figure.
    const side = x < FW * 0.07 || x > FW * 0.93;
    if (!top && !side) continue;
    const t = terms(x / FW, y / FH);
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 6; j++) A[i][j] += t[i] * t[j];
      A[i][6] += t[i] * full[y * FW + x];
    }
  }
for (let i = 0; i < 6; i++) {
  const p = A[i][i];
  for (let j = i; j < 7; j++) A[i][j] /= p;
  for (let k = 0; k < 6; k++) {
    if (k === i) continue;
    const f = A[k][i];
    for (let j = i; j < 7; j++) A[k][j] -= f * A[i][j];
  }
}
const coef = A.map((row) => row[6]);
const backdrop = (sx, sy) =>
  terms(sx / meta.width, sy / meta.height).reduce((sum, t, i) => sum + t * coef[i], 0);

// Ink source: local contrast (CLAHE) brings out folds in the black shirt
// and the features of the face.
const data = await sharp(
  await sharp(SRC)
    .extract(CROP)
    .greyscale()
    .clahe({ width: 160, height: 160, maxSlope: 3 })
    .png()
    .toBuffer(),
)
  .greyscale()
  .blur(1)
  .resize(COLS, ROWS, { fit: "fill" })
  .raw()
  .toBuffer();
// Backdrop distance uses the untouched photo.
const plain = await sharp(SRC)
  .extract(CROP)
  .greyscale()
  .blur(1)
  .resize(COLS, ROWS, { fit: "fill" })
  .raw()
  .toBuffer();

// Signed distance from the backdrop for every cell.
const delta = [];
for (let y = 0; y < ROWS; y++)
  for (let x = 0; x < COLS; x++) {
    const sx = CROP.left + ((x + 0.5) * CROP.width) / COLS;
    const sy = CROP.top + ((y + 0.5) * CROP.height) / ROWS;
    delta.push(plain[y * COLS + x] - backdrop(sx, sy));
  }
// Silhouette: cells that stand out from the backdrop, plus anything they
// enclose (cells not reachable from the top or sides through backdrop).
const stands = delta.map((d) => Math.abs(d) >= T);
const outside = new Uint8Array(COLS * ROWS);
const stack = [];
const visit = (x, y) => {
  const i = y * COLS + x;
  if (!stands[i] && !outside[i]) {
    outside[i] = 1;
    stack.push([x, y]);
  }
};
for (let x = 0; x < COLS; x++) visit(x, 0);
for (let y = 0; y < ROWS; y++) {
  visit(0, y);
  visit(COLS - 1, y);
}
while (stack.length) {
  const [x, y] = stack.pop();
  if (x > 0) visit(x - 1, y);
  if (x < COLS - 1) visit(x + 1, y);
  if (y > 0) visit(x, y - 1);
  if (y < ROWS - 1) visit(x, y + 1);
}

// Ink inside the silhouette follows the photo's own brightness,
// contrast-stretched over the subject.
const inside = [];
for (let i = 0; i < COLS * ROWS; i++) if (!outside[i]) inside.push(data[i]);
inside.sort((a, b) => a - b);
const lo = inside[Math.floor(inside.length * 0.03)];
const hi = inside[Math.floor(inside.length * 0.97)];

// One character per cell: " " outside the silhouette, otherwise the ink
// level 1–10 written as 1–9 and "a" (10 = densest on a light page).
const levels = [];
for (let y = 0; y < ROWS; y++) {
  let line = "";
  for (let x = 0; x < COLS; x++) {
    const i = y * COLS + x;
    if (outside[i]) {
      line += " ";
      continue;
    }
    const v = 1 - Math.min(1, Math.max(0, (data[i] - lo) / (hi - lo))); // dark → dense
    line += (1 + Math.round(Math.pow(v, GAMMA) * 9)).toString(11);
  }
  levels.push(line.replace(/\s+$/, ""));
}
// Drop blank rows above the head.
const first = levels.findIndex((line) => line.length > 0);
const rows = levels.slice(first);

writeFileSync(
  OUT,
  `// Generated by scripts/portrait-ascii.mjs from assets/profile.jpeg — do not edit.\n` +
    `export const portraitCols = ${COLS};\n` +
    `export const portraitRows = ${rows.length};\n` +
    `/** Ink level per cell: " " = blank, "1"–"9", "a" = 1–10 (dark ink on a light page). */\n` +
    `export const portraitLevels = ${JSON.stringify(rows.join("\n"))};\n`,
);
console.log(rows.join("\n"));
console.log(`\n${COLS}×${rows.length} → ${OUT}`);
