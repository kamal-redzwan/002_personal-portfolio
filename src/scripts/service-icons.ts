/*
 * Dithered, animated service icons.
 *
 * Each scene is painted in a 160 x 100 box with soft gradients (which dither
 * into nice halftones) and takes two numbers:
 *   t  seconds since the animation started
 *   m  how much motion: 1 while animating, 0 for the still frame shown
 *      when the visitor has reduced motion turned on
 */
import { createDither, grey, clamp01, ease, lerp, type Painter } from './dither';

type G = CanvasRenderingContext2D;

const linear = (g: G, x0: number, y0: number, x1: number, y1: number, stops: [number, number][]) => {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, v]) => gr.addColorStop(o, grey(v)));
  return gr;
};

const radial = (g: G, x: number, y: number, r: number, inner: number, outer: number) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, Math.max(0.1, r));
  gr.addColorStop(0, grey(inner));
  gr.addColorStop(1, grey(outer));
  return gr;
};

const box = (g: G, x: number, y: number, w: number, h: number, fill: string | CanvasGradient) => {
  g.fillStyle = fill;
  g.fillRect(x, y, w, h);
};

const outline = (g: G, x: number, y: number, w: number, h: number, tone = 0.12, lw = 3) => {
  g.strokeStyle = grey(tone);
  g.lineWidth = lw;
  g.strokeRect(x, y, w, h);
};

/* 01 Company websites: the windows light up across the building */
const company: Painter = (g, t, m) => {
  // soft ground shadow
  g.fillStyle = radial(g, 80, 94, 70, 0.7, 1);
  g.fillRect(0, 84, 160, 16);
  box(g, 44, 18, 72, 76, linear(g, 44, 0, 116, 0, [[0, 0.62], [0.35, 0.5], [1, 0.22]]));
  box(g, 44, 18, 72, 5, grey(0.12));
  box(g, 71, 74, 18, 20, grey(0.06));
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const i = r * 3 + c;
      const lit = m * Math.pow(Math.max(0, Math.sin(t * 2.2 - i * 0.55)), 2);
      const x = 52 + c * 20;
      const y = 30 + r * 14;
      if (lit > 0.05) {
        g.fillStyle = radial(g, x + 6, y + 4, 12, lerp(0.5, 1, lit), 0.5);
        g.globalAlpha = lit;
        g.fillRect(x - 6, y - 6, 24, 20);
        g.globalAlpha = 1;
      }
      box(g, x, y, 13, 8, grey(lerp(0.1, 1, lit)));
    }
  box(g, 8, 93, 144, 3, grey(0.1));
};

/* 02 Redesigns: a fresh page slides over the old, dashed one */
const redesign: Painter = (g, t, m) => {
  // old page
  box(g, 12, 14, 84, 56, grey(0.88));
  g.setLineDash([4, 4]);
  outline(g, 12, 14, 84, 56, 0.35, 2.5);
  g.setLineDash([]);
  box(g, 12, 14, 84, 11, grey(0.7));

  const p = m * ease((Math.sin(t * 1.9 - Math.PI / 2) + 1) / 2);
  const dx = -28 * p;
  const dy = -12 * p;
  g.save();
  g.translate(dx, dy);
  // shadow grows as the page lifts
  g.fillStyle = radial(g, 104, 66, 60, lerp(0.75, 0.55, p), 1);
  g.fillRect(48, 30, 112, 70);
  box(g, 56, 32, 92, 60, linear(g, 0, 32, 0, 92, [[0, 0.12], [1, 0.32]]));
  box(g, 56, 32, 92, 11, grey(0.04));
  [56, 66, 76].forEach((y, i) => box(g, 66, y, [44, 32, 22][i], 3, grey(0.9)));
  box(g, 118, 52, 22, 30, radial(g, 124, 60, 22, 1, 0.45));
  g.restore();
};

/* 03 Landing pages: the cursor clicks the button and it ripples */
const landing: Painter = (g, t, m) => {
  box(g, 44, 6, 72, 90, linear(g, 0, 6, 0, 96, [[0, 0.97], [1, 0.86]]));
  outline(g, 44, 6, 72, 90, 0.15);
  box(g, 54, 16, 50, 4, grey(0.35));
  box(g, 54, 25, 36, 3, grey(0.6));
  box(g, 54, 74, 50, 3, grey(0.6));
  box(g, 54, 83, 34, 3, grey(0.6));

  const f = (t % 2.4) / 2.4;
  const press = m * Math.exp(-Math.pow((f - 0.5) * 14, 2));
  // ripple ring from the click
  if (m > 0.05 && f > 0.48 && f < 0.95) {
    const k = (f - 0.48) / 0.47;
    g.globalAlpha = (1 - k) * m;
    g.strokeStyle = grey(0.25);
    g.lineWidth = 3;
    g.beginPath();
    g.arc(80, 51, 10 + k * 34, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = 1;
  }
  const s = 1 - press * 0.08;
  g.save();
  g.translate(80, 51);
  g.scale(s, s);
  box(g, -23, -9, 46, 18, linear(g, 0, -9, 0, 9, [[0, 0.22], [1, 0.04]]));
  box(g, -11, -1.5, 22, 3, grey(0.95));
  g.restore();

  // cursor travels in, clicks, drifts back out
  const travel = f < 0.4 ? ease(f / 0.4) : f < 0.62 ? 1 : 1 - ease((f - 0.62) / 0.38);
  const k = m * travel;
  g.save();
  g.translate(lerp(124, 96, k), lerp(78, 56, k));
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(0, 18);
  g.lineTo(5, 13);
  g.lineTo(9, 21);
  g.lineTo(12, 19);
  g.lineTo(8, 12);
  g.lineTo(15, 11);
  g.closePath();
  g.fillStyle = grey(1);
  g.fill();
  g.strokeStyle = grey(0.05);
  g.lineWidth = 2;
  g.stroke();
  g.restore();
};

/* 04 Portfolios: four framed pictures take turns stepping forward */
const portfolio: Painter = (g, t, m) => {
  const frames: [number, number][] = [[22, 10], [84, 10], [22, 54], [84, 54]];
  frames.forEach(([x, y], i) => {
    const lift = m * Math.pow(Math.max(0, Math.sin(t * 2 - i * 0.9)), 3) * 6;
    // shadow stays on the wall as the frame rises
    if (lift > 0.2) {
      g.globalAlpha = Math.min(1, lift / 6);
      box(g, x + 3, y + 4, 54, 38, radial(g, x + 30, y + 24, 34, 0.7, 1));
      g.globalAlpha = 1;
    }
    const yy = y - lift;
    // a tiny landscape: sky, sun, hills
    box(g, x, yy, 54, 38, linear(g, 0, yy, 0, yy + 38, [[0, 0.95], [1, 0.62]]));
    g.fillStyle = radial(g, x + (i % 2 ? 14 : 40), yy + 11, 7, 0.98, 0.7);
    g.beginPath();
    g.arc(x + (i % 2 ? 14 : 40), yy + 11, 6, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = linear(g, 0, yy + 18, 0, yy + 38, [[0, 0.35], [1, 0.12]]);
    g.beginPath();
    g.moveTo(x, yy + 38);
    g.lineTo(x, yy + 30);
    g.lineTo(x + 16, yy + 18 + (i % 3) * 2);
    g.lineTo(x + 28, yy + 28);
    g.lineTo(x + 38, yy + 22);
    g.lineTo(x + 54, yy + 32);
    g.lineTo(x + 54, yy + 38);
    g.fill();
    outline(g, x, yy, 54, 38, 0.1, 2.5);
  });
};

/* 05 Product and startup sites: the chart draws itself, the phone floats */
const product: Painter = (g, t, m) => {
  box(g, 14, 10, 104, 70, grey(0.97));
  box(g, 14, 10, 104, 11, grey(0.55));
  outline(g, 14, 10, 104, 70, 0.15);

  const pts: [number, number][] = [[24, 68], [44, 56], [60, 60], [80, 40], [104, 30]];
  const loop = clamp01(((t % 3) / 3) * 1.6);
  const p = lerp(1, loop, m);
  const maxX = lerp(24, 104, p);
  g.save();
  g.beginPath();
  g.rect(0, 0, maxX + 1, 100);
  g.clip();
  // area under the line
  g.fillStyle = linear(g, 0, 30, 0, 74, [[0, 0.45], [1, 0.97]]);
  g.beginPath();
  g.moveTo(24, 74);
  pts.forEach(([x, y]) => g.lineTo(x, y));
  g.lineTo(104, 74);
  g.fill();
  g.strokeStyle = grey(0.05);
  g.lineWidth = 3;
  g.lineJoin = 'round';
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
  g.restore();

  const bob = -5 * m * Math.sin(t * 2.1);
  g.save();
  g.translate(0, bob);
  g.globalAlpha = 0.9;
  box(g, 110, 40, 38, 60, radial(g, 129, 70, 30, 0.7, 1));
  g.globalAlpha = 1;
  box(g, 108, 34, 36, 62, linear(g, 108, 0, 144, 0, [[0, 0.3], [0.4, 0.12], [1, 0.04]]));
  box(g, 113, 42, 26, 44, linear(g, 0, 42, 0, 86, [[0, 0.98], [1, 0.72]]));
  box(g, 118, 50, 16, 3, grey(0.3));
  box(g, 118, 57, 11, 3, grey(0.5));
  box(g, 118, 68, 16, 9, grey(0.15));
  g.restore();
};

/* 06 Care after launch: a heartbeat trace on a dark monitor */
const CARE: [number, number][] = [
  [30, 52], [58, 52], [66, 34], [76, 72], [86, 44], [92, 52], [130, 52],
];
const CARE_LEN = CARE.reduce(
  (a, [x, y], i) => (i ? a + Math.hypot(x - CARE[i - 1][0], y - CARE[i - 1][1]) : 0),
  0
);

const care: Painter = (g, t, m) => {
  // dark screen with a soft centre glow
  box(g, 20, 14, 120, 72, radial(g, 80, 50, 70, 0.32, 0.06));
  g.strokeStyle = grey(0.24);
  g.lineWidth = 1;
  for (let x = 40; x < 140; x += 20) {
    g.beginPath();
    g.moveTo(x, 16);
    g.lineTo(x, 84);
    g.stroke();
  }
  outline(g, 20, 14, 120, 72, 0.05);

  const f = (t % 2.2) / 2.2;
  const head = f < 0.55 ? ease(f / 0.55) : 1;
  const tail = f < 0.7 ? 0 : ease((f - 0.7) / 0.3);
  const h = lerp(1, head, m);
  const tl = lerp(0, tail, m);

  g.strokeStyle = grey(1);
  g.lineWidth = 3;
  g.lineJoin = 'round';
  g.setLineDash([Math.max(0.01, (h - tl) * CARE_LEN), CARE_LEN * 2]);
  g.lineDashOffset = -tl * CARE_LEN;
  g.beginPath();
  CARE.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.stroke();
  g.setLineDash([]);

  // the dot beats as the trace arrives
  const beat = m * Math.exp(-Math.pow((f - 0.58) * 10, 2));
  g.fillStyle = radial(g, 130, 52, 9 + beat * 10, 1, 0.1);
  g.beginPath();
  g.arc(130, 52, 9 + beat * 10, 0, Math.PI * 2);
  g.fill();
};

const scenes: Record<string, Painter> = { company, redesign, landing, portfolio, product, care };

/* ---- Wiring: always animating while on screen; the cursor sharpens ---- */

export function serviceIcons(root: ParentNode = document) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  root.querySelectorAll<HTMLCanvasElement>('canvas[data-dither-icon]').forEach((canvas, i) => {
    const scene = scenes[canvas.dataset.ditherIcon ?? ''];
    if (!scene) return;
    const { render, focus } = createDither(canvas, scene, {
      cell: 3,
      width: 160,
      height: 100,
      wash: fine && !reduce ? 0.16 : 0,
    });

    // reduced motion: one calm, complete frame
    if (reduce) {
      render(0, 0);
      return;
    }

    const card = canvas.closest<HTMLElement>('.svc') ?? canvas;
    let t = i * 0.37; // offset so the six icons don't move in lockstep
    let target = { x: -999, y: -999, amt: 0 };
    let lastTime = 0;
    let raf = 0;
    let visible = false;

    const frame = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
      lastTime = now;
      t += dt;
      const k = Math.min(1, dt * 10);
      if (focus.x < -500) {
        focus.x = target.x;
        focus.y = target.y;
      }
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
