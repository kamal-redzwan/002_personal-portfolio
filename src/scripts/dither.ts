/*
 * Shared ordered-dither renderer.
 *
 * A scene is painted in greys (0 = ink, 1 = paper) onto a tiny offscreen
 * canvas with one pixel per dot. An 8x8 Bayer matrix then turns each grey into
 * either an ink square or bare paper on the visible canvas.
 */

// 8x8 Bayer threshold matrix, normalised to 0..1
export const BAYER: number[][] = (() => {
  let cur = [[0]];
  let size = 1;
  while (size < 8) {
    const next: number[][] = [];
    for (let y = 0; y < size * 2; y++) next.push(new Array(size * 2).fill(0));
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const v = cur[y][x] * 4;
        next[y][x] = v;
        next[y][x + size] = v + 2;
        next[y + size][x] = v + 3;
        next[y + size][x + size] = v + 1;
      }
    cur = next;
    size *= 2;
  }
  return cur.map((row) => row.map((v) => (v + 0.5) / 64));
})();

export type Painter = (g: CanvasRenderingContext2D, ...args: number[]) => void;

interface Options {
  /** CSS px per dot */
  cell: number;
  /** the scene is painted in this virtual box, scaled to fit the canvas */
  width: number;
  height: number;
  /** how much the picture fades away from the cursor (0 = no focus effect) */
  wash?: number;
}

/** cursor focus in CSS px relative to the canvas; amt 0..1 */
export interface Focus {
  x: number;
  y: number;
  amt: number;
}

/**
 * Returns render(...args), which repaints the scene with the given arguments
 * (e.g. time) and dithers it onto the canvas, plus a focus object: set its
 * x, y and amt and the area around the cursor sharpens while the rest washes out.
 */
export function createDither(canvas: HTMLCanvasElement, paint: Painter, opts: Options) {
  const ctx = canvas.getContext('2d')!;
  const off = document.createElement('canvas');
  const g = off.getContext('2d', { willReadFrequently: true })!;
  let cols = 0;
  let rows = 0;
  let ink = '#1c1b18';
  let last: number[] = [];
  const focus: Focus = { x: -999, y: -999, amt: 0 };
  const wash = opts.wash ?? 0;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.max(1, Math.round(r.width / opts.cell));
    rows = Math.max(1, Math.round(r.height / opts.cell));
    off.width = cols;
    off.height = rows;
    ink = getComputedStyle(canvas).color || ink;
    return true;
  };

  const render = (...args: number[]) => {
    last = args;
    if (!cols && !resize()) return;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#fff';
    g.fillRect(0, 0, cols, rows);
    g.setTransform(cols / opts.width, 0, 0, rows / opts.height, 0, 0);
    g.setLineDash([]);
    paint(g, ...args);

    const px = g.getImageData(0, 0, cols, rows).data;
    const cw = canvas.width / (Math.min(window.devicePixelRatio || 1, 2) * cols);
    const ch = canvas.height / (Math.min(window.devicePixelRatio || 1, 2) * rows);
    ctx.clearRect(0, 0, cols * cw, rows * ch);
    ctx.fillStyle = ink;
    const fx = focus.x / cw;
    const fy = focus.y / ch;
    const radius = Math.max(cols, rows) * 0.45;
    ctx.beginPath();
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        let v = px[(y * cols + x) * 4] / 255;
        if (wash) {
          const near = Math.max(0, 1 - Math.hypot(x - fx, y - fy) / radius);
          const sharp = near * near * focus.amt;
          v = v + (1 - v) * wash * (1 - sharp);
          v = 0.5 + (v - 0.5) * (1 + 0.6 * sharp);
        }
        if (v < 0.97 && v < BAYER[y & 7][x & 7]) ctx.rect(x * cw, y * ch, cw * 0.8, ch * 0.8);
      }
    ctx.fill();
  };

  new ResizeObserver(() => {
    if (resize()) render(...last);
  }).observe(canvas);

  return { render, focus };
}

/* ---- Small painting helpers shared by scenes ---- */

export const grey = (t: number) => {
  const c = Math.round(Math.min(1, Math.max(0, t)) * 255);
  return `rgb(${c},${c},${c})`;
};

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
