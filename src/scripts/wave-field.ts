/*
 * Dithered wave field with ink that flows from the cursor.
 *
 * Every frame each dot cell gets a darkness value from:
 *  - a few slow, layered wave ribbons drifting across the band
 *  - a vertical ramp that thickens toward the bottom so the band melts into
 *    the dark footer below it
 *  - an ink buffer: moving the pointer drops ink that spreads a little,
 *    drifts with the waves and slowly fades, like ink soaking into paper
 * An 8x8 Bayer matrix turns that darkness into dots.
 */
import { BAYER } from './dither';

const CELL = 3; // CSS px per dot

export function waveField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cols = 0;
  let rows = 0;
  let ink = new Float32Array(0);
  let spare = new Float32Array(0);
  let color = '#1c1b18';
  let raf = 0;
  let visible = false;
  let t = 0;
  let last = 0;
  let prev: { x: number; y: number } | null = null;
  let activeUntil = 0;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(r.width / CELL);
    rows = Math.ceil(r.height / CELL);
    ink = new Float32Array(cols * rows);
    spare = new Float32Array(cols * rows);
    color = getComputedStyle(canvas).color || color;
    draw();
  };

  // vertical ramp into the footer: solid ink a little before the bottom edge
  const ramp = (y: number) => Math.pow(Math.max(0, (y / rows - 0.42) / 0.36), 2) * 1.2;

  // darkness of the wave ribbons at a cell
  const waves = (x: number, y: number) => {
    const u = x / cols;
    const v = y / rows;
    let d = 0;
    for (let i = 0; i < 6; i++) {
      const base = 0.18 + i * 0.13;
      const line =
        base +
        0.07 * Math.sin(u * 7 + t * 0.6 + i * 0.9) +
        0.035 * Math.sin(u * 17 - t * 0.9 + i * 2.1);
      const dist = (v - line) * rows; // in cells
      const width = 2.2 + i * 0.5;
      d += Math.exp(-(dist * dist) / (width * width)) * (0.32 + i * 0.07);
    }
    // ramp into the footer
    return d + ramp(y);
  };

  const step = () => {
    // spread: a light blur, then drift right with the waves, then fade
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const l = x > 0 ? ink[i - 1] : 0;
        const r = x < cols - 1 ? ink[i + 1] : 0;
        const u = y > 0 ? ink[i - cols] : 0;
        const dn = y < rows - 1 ? ink[i + cols] : 0;
        spare[i] = (ink[i] * 0.6 + (l * 1.3 + r * 0.7 + u + dn) * 0.1) * 0.975;
      }
    const swap = ink;
    ink = spare;
    spare = swap;
  };

  const drop = (cx: number, cy: number, amount: number) => {
    const rad = 4;
    for (let y = Math.max(0, Math.floor(cy - rad)); y <= Math.min(rows - 1, cy + rad); y++)
      for (let x = Math.max(0, Math.floor(cx - rad)); x <= Math.min(cols - 1, cx + rad); x++) {
        const d = Math.hypot(x - cx, y - cy) / rad;
        if (d < 1) {
          const i = y * cols + x;
          ink[i] = Math.min(1.6, ink[i] + amount * (1 - d * d));
        }
      }
  };

  const draw = () => {
    ctx.clearRect(0, 0, cols * CELL, rows * CELL);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        // ink stays a halftone (never a solid blot)
        const d = waves(x, y) + Math.min(0.75, ink[y * cols + x]);
        if (d > 0.04 && 1 - d < BAYER[y & 7][x & 7]) {
          // full cells, no gaps: dense areas close up into solid ink
          ctx.rect(x * CELL, y * CELL, CELL, CELL);
        }
      }
    ctx.fill();
  };

  const frame = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    t += dt;
    if (now < activeUntil || ink.some((v) => v > 0.01)) step();
    draw();
    raf = visible ? requestAnimationFrame(frame) : 0;
    if (!raf) last = 0;
  };

  resize();
  new ResizeObserver(resize).observe(canvas);
  if (reduce) return;

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(frame);
  }).observe(canvas);

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const p = { x: (e.clientX - r.left) / CELL, y: (e.clientY - r.top) / CELL };
    // lay ink along the path so fast moves leave a continuous stroke
    const from = prev ?? p;
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - from.x, p.y - from.y) / 2));
    for (let k = 1; k <= n; k++)
      drop(from.x + ((p.x - from.x) * k) / n, from.y + ((p.y - from.y) * k) / n, 0.45);
    prev = p;
    activeUntil = performance.now() + 4000;
  });
  canvas.addEventListener('pointerleave', () => {
    prev = null;
  });
}
