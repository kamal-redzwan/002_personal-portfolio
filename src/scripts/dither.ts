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
        if (v < 0.97 && v < BAYER[y & 7][x & 7]) ctx.rect(x * cw, y * ch, cw * 0.85, ch * 0.85);
      }
    ctx.fill();
  };

  new ResizeObserver(() => {
    if (resize()) render(...last);
  }).observe(canvas);

  return { render, focus };
}

/* ---- Animated icon sets ---- */

interface IconOptions {
  width: number;
  height: number;
  /** closest ancestor that tracks the cursor for the focus effect */
  card: string;
  cell?: number;
  /** fade each icon in, dot by dot, the first time it scrolls into view */
  reveal?: boolean;
}

/**
 * Wires a set of canvases (each with data-dither-icon naming a scene) so they
 * animate continuously while on screen, sharpen around the cursor, and show a
 * single still frame when the visitor prefers reduced motion.
 * Scenes receive (t seconds, m motion 0..1).
 */
export function ditherIcons(
  canvases: NodeListOf<HTMLCanvasElement>,
  scenes: Record<string, Painter>,
  opts: IconOptions
) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  canvases.forEach((canvas, i) => {
    const scene = scenes[canvas.dataset.ditherIcon ?? ''];
    if (!scene) return;

    let reveal = opts.reveal && !reduce ? 0 : 1;
    const paint: Painter = (g, t, m) => {
      scene(g, t, m);
      if (reveal < 1) {
        // wash toward the background so the dither thins out evenly
        g.globalAlpha = 1 - reveal;
        g.fillStyle = '#fff';
        g.fillRect(0, 0, opts.width, opts.height);
        g.globalAlpha = 1;
      }
    };

    const { render, focus } = createDither(canvas, paint, {
      cell: opts.cell ?? 2,
      width: opts.width,
      height: opts.height,
      wash: fine && !reduce ? 0.07 : 0,
    });

    if (reduce) {
      render(0, 0);
      return;
    }

    const card = canvas.closest<HTMLElement>(opts.card) ?? canvas;
    let t = i * 0.37; // offset so icons don't move in lockstep
    let target = { x: -999, y: -999, amt: 0 };
    let revealStart = 0;
    let lastTime = 0;
    let raf = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      t += dt;
      if (reveal < 1) {
        if (!revealStart) revealStart = now + i * 120;
        reveal = Math.min(1, Math.max(0, (now - revealStart) / 1100));
      }
      if (focus.x < -500) {
        focus.x = target.x;
        focus.y = target.y;
      }
      const k = Math.min(1, dt * 10);
      focus.x += (target.x - focus.x) * k;
      focus.y += (target.y - focus.y) * k;
      focus.amt += (target.amt - focus.amt) * Math.min(1, dt * 6);
      render(t, 1);
      raf = visible ? requestAnimationFrame(frame) : 0;
      if (!raf) lastTime = 0;
    };

    render(t, 1);
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    }).observe(canvas);

    if (!fine) return;
    card.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      target = { x: e.clientX - r.left, y: e.clientY - r.top, amt: 1 };
    });
    card.addEventListener('pointerleave', () => {
      target = { ...target, amt: 0 };
    });
  });
}

/* ---- Small painting helpers shared by scenes ---- */

export const grey = (t: number) => {
  const c = Math.round(Math.min(1, Math.max(0, t)) * 255);
  return `rgb(${c},${c},${c})`;
};

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const ease = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
