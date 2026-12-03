/*
 * Dithered, animated Process icons (dark band: dots are drawn in paper colour).
 * Scenes are painted in a 200 x 120 box where 0 = a solid dot and 1 = empty.
 * They take t (seconds) and m (1 while animating, 0 for a still frame).
 */
import { ditherIcons, grey, ease, lerp, type Painter } from './dither';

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

const stroke = (g: G, tone: number, lw = 3) => {
  g.strokeStyle = grey(tone);
  g.lineWidth = lw;
  g.lineJoin = 'round';
  g.lineCap = 'round';
};

const path = (g: G, pts: [number, number][], close = false) => {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (close) g.closePath();
};

/* 01 Discovery: a question bubble types, the reply bubble floats */
const talk: Painter = (g, t, m) => {
  // outlined question bubble
  path(g, [[18, 18], [112, 18], [112, 62], [50, 62], [34, 78], [34, 62], [18, 62]], true);
  g.fillStyle = grey(0.9);
  g.fill();
  stroke(g, 0.05);
  g.stroke();
  [48, 65, 82].forEach((x, i) => {
    const on = m ? Math.pow(Math.max(0, Math.sin(t * 4.2 - i * 0.9)), 2) : 1;
    g.fillStyle = radial(g, x, 40, 6, lerp(0.7, 0, on), 0.9);
    g.beginPath();
    g.arc(x, 40, 5.5, 0, Math.PI * 2);
    g.fill();
  });

  // solid reply bubble, softly shaded, bobbing
  const bob = -5 * m * Math.sin(t * 1.85);
  g.save();
  g.translate(0, bob);
  path(g, [[88, 52], [182, 52], [182, 92], [166, 92], [166, 106], [152, 92], [88, 92]], true);
  g.fillStyle = linear(g, 88, 52, 182, 92, [[0, 0], [1, 0.3]]);
  g.fill();
  box(g, 102, 64, 64, 4, grey(1));
  box(g, 102, 76, 46, 4, grey(1));
  g.restore();
};

/* 02 Wireframes: each block lights up in turn as it's reviewed */
const wireframe: Painter = (g, t, m) => {
  box(g, 30, 10, 70, 100, grey(0.92));
  g.strokeStyle = grey(0.05);
  g.lineWidth = 3;
  g.strokeRect(30, 10, 70, 100);
  box(g, 40, 22, 50, 4, grey(0.1));
  box(g, 40, 32, 36, 3, grey(0.45));

  const blocks: [number, number, number, number][] = [[40, 46, 50, 24], [40, 80, 22, 20], [68, 80, 22, 20]];
  blocks.forEach(([x, y, w, h], i) => {
    const f = ((t / 3.3 - i * 0.22) % 1 + 1) % 1;
    const on = m * Math.exp(-Math.pow((f - 0.15) * 7, 2));
    box(g, x, y, w, h, radial(g, x + w / 2, y + h / 2, w, lerp(0.75, 0.05, on), lerp(0.85, 0.4, on)));
    g.strokeStyle = grey(0.1);
    g.lineWidth = lerp(2, 4, on);
    g.strokeRect(x, y, w, h);
  });

  // the finished page beside it, floating
  const bob = -4 * m * Math.sin(t * 1.7 + 1);
  g.save();
  g.translate(0, bob);
  box(g, 112, 22, 64, 82, linear(g, 112, 22, 176, 104, [[0, 0], [1, 0.28]]));
  box(g, 122, 34, 44, 4, grey(1));
  box(g, 122, 44, 30, 3, grey(0.7));
  box(g, 122, 56, 44, 20, radial(g, 136, 62, 30, 1, 0.6));
  box(g, 122, 86, 18, 3, grey(0.7));
  g.restore();
};

/* 03 Design and build: brackets breathe, lines of code type out */
const build: Painter = (g, t, m) => {
  box(g, 24, 12, 152, 96, grey(0.93));
  g.strokeStyle = grey(0.05);
  g.lineWidth = 3;
  g.strokeRect(24, 12, 152, 96);
  box(g, 24, 12, 152, 16, grey(0.45));
  [36, 47].forEach((x) => {
    g.fillStyle = grey(0);
    g.beginPath();
    g.arc(x, 20, 3, 0, Math.PI * 2);
    g.fill();
  });

  box(g, 38, 42, 74, 52, linear(g, 38, 42, 112, 94, [[0, 0], [1, 0.3]]));
  const n = 4 * m * Math.sin(t * 2.6);
  stroke(g, 1, 4);
  path(g, [[66 - n, 56], [54 - n, 68], [66 - n, 80]]);
  g.stroke();
  path(g, [[84 + n, 56], [96 + n, 68], [84 + n, 80]]);
  g.stroke();

  const lines: [number, number][] = [[46, 38], [58, 26], [70, 38], [82, 18]];
  lines.forEach(([y, w], i) => {
    const f = ((t / 4 - i * 0.12) % 1 + 1) % 1;
    const grow = m ? (f < 0.3 ? ease(f / 0.3) : f < 0.85 ? 1 : 1 - ease((f - 0.85) / 0.15)) : 1;
    const len = w * grow;
    if (len > 0.5) box(g, 124, y - 2, len, 4, grey(0.08));
    // caret at the end of the line being typed
    if (m && f < 0.3) box(g, 124 + len + 2, y - 4, 2, 8, grey(0));
  });
};

/* 04 Launch: the live ring pulses out, the check redraws, a light blinks */
const launch: Painter = (g, t, m) => {
  box(g, 34, 12, 132, 84, grey(0.93));
  g.strokeStyle = grey(0.05);
  g.lineWidth = 3;
  g.strokeRect(34, 12, 132, 84);
  box(g, 34, 12, 132, 16, grey(0.45));
  const blink = m ? 0.5 + 0.5 * Math.sin(t * 2.9) : 1;
  g.fillStyle = radial(g, 154, 20, 7, lerp(0.6, 0, blink), 0.45);
  g.beginPath();
  g.arc(154, 20, 6, 0, Math.PI * 2);
  g.fill();

  // expanding ring
  if (m) {
    const f = (t % 2.2) / 2.2;
    g.globalAlpha = (1 - f) * 0.9;
    stroke(g, 0.1, 3);
    g.beginPath();
    g.arc(100, 62, 22 + ease(f) * 18, 0, Math.PI * 2);
    g.stroke();
    g.globalAlpha = 1;
  }

  // glowing badge
  g.fillStyle = radial(g, 94, 56, 26, 0, 0.3);
  g.beginPath();
  g.arc(100, 62, 22, 0, Math.PI * 2);
  g.fill();

  const f2 = (t % 4.4) / 4.4;
  const draw = m ? (f2 < 0.12 ? 0 : ease((f2 - 0.12) / 0.23)) : 1;
  const check: [number, number][] = [[89, 62], [97, 70], [112, 54]];
  const total = Math.hypot(8, 8) + Math.hypot(15, 16);
  g.setLineDash([Math.max(0.01, draw * total), total * 2]);
  stroke(g, 1, 4.5);
  path(g, check);
  g.stroke();
  g.setLineDash([]);

  box(g, 34, 108, 132, 3, grey(0.1));
};

/* 05 Support: the arrows keep turning around a beating plus */
const support: Painter = (g, t, m) => {
  const a = m * t * ((Math.PI * 2) / 9);
  g.save();
  g.translate(100, 60);
  g.rotate(a);
  stroke(g, 0.05, 3.5);
  g.beginPath();
  g.arc(0, 0, 46, Math.PI * 1.02, Math.PI * 1.78);
  g.stroke();
  g.beginPath();
  g.arc(0, 0, 46, Math.PI * 0.02, Math.PI * 0.78);
  g.stroke();
  // arrow heads at the end of each arc
  [Math.PI * 1.78, Math.PI * 0.78].forEach((end) => {
    g.save();
    g.rotate(end);
    g.translate(46, 0);
    g.fillStyle = grey(0.05);
    path(g, [[-9, -2], [9, -2], [0, 10]], true);
    g.fill();
    g.restore();
  });
  g.restore();

  const f = (t % 2.25) / 2.25;
  const beat = m * (f < 0.2 ? Math.sin((f / 0.2) * Math.PI) : 0);
  const r = 20 * (1 + beat * 0.14);
  g.fillStyle = radial(g, 100, 60, r + 14, 0.35, 1);
  g.beginPath();
  g.arc(100, 60, r + 14, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = radial(g, 95, 55, r, 0, 0.25);
  g.beginPath();
  g.arc(100, 60, r, 0, Math.PI * 2);
  g.fill();
  box(g, 91, 58, 18, 4, grey(1));
  box(g, 98, 51, 4, 18, grey(1));
};

const scenes: Record<string, Painter> = { talk, wireframe, build, launch, support };

export function processIcons() {
  ditherIcons(document.querySelectorAll<HTMLCanvasElement>('.step canvas[data-dither-icon]'), scenes, {
    width: 200,
    height: 120,
    card: '.step',
    reveal: true,
  });
}
