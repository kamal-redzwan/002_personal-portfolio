/*
 * Dithered Kuala Lumpur skyline.
 *
 * The scene (hills, the twin towers, KL Tower, Merdeka 118 and a band of
 * smaller blocks) is painted in greys onto a tiny offscreen canvas, one pixel
 * per dot. Each frame, an 8x8 Bayer matrix turns those greys into ink squares.
 * Away from the cursor the image is washed out; near it the full tones come
 * back, so the city sharpens under the pointer. On load the image "develops"
 * from blank paper.
 */

const CELL = 4; // px per dot (CSS pixels)

// 8x8 Bayer threshold matrix, normalised to 0..1
const BAYER = (() => {
  const m = [[0]];
  let size = 1;
  let cur = m;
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

/* ---- Scene, in a 0..1 box (x right, y down). Grey 0 = ink, 1 = paper ---- */

function paintScene(g: CanvasRenderingContext2D, w: number, h: number) {
  const X = (v: number) => v * w;
  const Y = (v: number) => v * h;
  const grey = (t: number) => {
    const c = Math.round(Math.min(1, Math.max(0, t)) * 255);
    return `rgb(${c},${c},${c})`;
  };

  // rounded shading across a width: dark edges, light band left of centre
  const roundFill = (x0: number, x1: number, base: number) => {
    const gr = g.createLinearGradient(X(x0), 0, X(x1), 0);
    gr.addColorStop(0, grey(base + 0.05));
    gr.addColorStop(0.3, grey(base + 0.32));
    gr.addColorStop(0.65, grey(base + 0.08));
    gr.addColorStop(1, grey(base - 0.06));
    return gr;
  };

  // a thin vertical line at least ~1.6 dots wide so it never drops out
  const mast = (cx: number, top: number, bottom: number, tone: number) => {
    const mw = Math.max(1.6, X(0.006));
    g.fillStyle = grey(tone);
    g.fillRect(X(cx) - mw / 2, Y(top), mw, Y(bottom - top));
  };

  // sky: clean paper, faint haze near the horizon
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#fff');
  sky.addColorStop(0.6, '#fff');
  sky.addColorStop(0.85, '#e6e6e6');
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);

  // Titiwangsa hills behind the city
  const hill = (base: number, amp: number, tone: number, seed: number) => {
    g.fillStyle = grey(tone);
    g.beginPath();
    g.moveTo(0, h);
    for (let i = 0; i <= 80; i++) {
      const t = i / 80;
      const y =
        base -
        amp *
          (0.55 * Math.sin(t * 5.2 + seed) +
            0.3 * Math.sin(t * 11.7 + seed * 2) +
            0.15 * Math.sin(t * 23 + seed));
      g.lineTo(X(t), Y(y));
    }
    g.lineTo(w, h);
    g.fill();
  };
  hill(0.66, 0.06, 0.8, 1.3);
  hill(0.73, 0.04, 0.68, 4.1);

  // box building with a lit left face
  const block = (x: number, bw: number, top: number, tone: number) => {
    g.fillStyle = grey(tone);
    g.fillRect(X(x), Y(top), X(bw), h - Y(top));
    g.fillStyle = grey(tone + 0.2);
    g.fillRect(X(x), Y(top), X(bw * 0.35), h - Y(top));
  };

  // back row of mid-rise blocks
  const back: [number, number, number][] = [
    [0.0, 0.07, 0.7], [0.06, 0.06, 0.64], [0.2, 0.06, 0.67], [0.27, 0.05, 0.6],
    [0.55, 0.06, 0.63], [0.62, 0.05, 0.58], [0.85, 0.06, 0.62], [0.92, 0.08, 0.68],
  ];
  back.forEach(([x, bw, top]) => block(x, bw, top, 0.55));

  /* KL Tower: tapering shaft, lens-shaped pod with a window band, mast */
  {
    const cx = 0.15;
    const podY = 0.36;
    // shaft, wider at the base
    g.fillStyle = roundFill(cx - 0.02, cx + 0.02, 0.22);
    g.beginPath();
    g.moveTo(X(cx - 0.02), h);
    g.lineTo(X(cx - 0.009), Y(podY));
    g.lineTo(X(cx + 0.009), Y(podY));
    g.lineTo(X(cx + 0.02), h);
    g.fill();
    // pod: cone underneath, a band of windows, domed cap
    g.fillStyle = roundFill(cx - 0.05, cx + 0.05, 0.12);
    g.beginPath();
    g.moveTo(X(cx - 0.009), Y(podY + 0.01));
    g.lineTo(X(cx - 0.05), Y(podY - 0.05));
    g.lineTo(X(cx - 0.05), Y(podY - 0.075));
    g.quadraticCurveTo(X(cx), Y(podY - 0.13), X(cx + 0.05), Y(podY - 0.075));
    g.lineTo(X(cx + 0.05), Y(podY - 0.05));
    g.lineTo(X(cx + 0.009), Y(podY + 0.01));
    g.fill();
    g.fillStyle = grey(0.55);
    g.fillRect(X(cx - 0.05), Y(podY - 0.068), X(0.1), Y(0.012));
    // mast and antenna
    g.fillStyle = grey(0.15);
    g.fillRect(X(cx - 0.008), Y(podY - 0.16), X(0.016), Y(0.06));
    mast(cx, 0.03, podY - 0.15, 0.1);
  }

  /* Petronas Twin Towers: stepped setbacks into a pointed crown and spire */
  const petronas = (cx: number) => {
    const hw = 0.052;
    // [top of tier, half width as a share of hw]
    const tiers: [number, number][] = [
      [0.44, 1], [0.36, 0.86], [0.3, 0.72], [0.255, 0.58], [0.22, 0.46],
    ];
    let bottom = 1;
    tiers.forEach(([top, s]) => {
      const x0 = cx - hw * s;
      const x1 = cx + hw * s;
      g.fillStyle = roundFill(x0, x1, 0.12);
      g.fillRect(X(x0), Y(top), X(x1 - x0), Y(bottom - top) + 1);
      bottom = top;
    });
    // pointed crown
    g.fillStyle = roundFill(cx - hw * 0.46, cx + hw * 0.46, 0.1);
    g.beginPath();
    g.moveTo(X(cx - hw * 0.46), Y(0.221));
    g.lineTo(X(cx - hw * 0.12), Y(0.15));
    g.lineTo(X(cx + hw * 0.12), Y(0.15));
    g.lineTo(X(cx + hw * 0.46), Y(0.221));
    g.fill();
    mast(cx, 0.05, 0.16, 0.08);
  };
  petronas(0.4);
  petronas(0.56);
  // skybridge with its inverted-V legs
  g.fillStyle = grey(0.2);
  g.fillRect(X(0.45), Y(0.57), X(0.06), Y(0.02));
  g.strokeStyle = grey(0.2);
  g.lineWidth = Math.max(1.4, X(0.005));
  g.beginPath();
  g.moveTo(X(0.452), Y(0.68));
  g.lineTo(X(0.48), Y(0.59));
  g.lineTo(X(0.508), Y(0.68));
  g.stroke();

  /* Merdeka 118: faceted tower narrowing into a long spire */
  {
    const cx = 0.79;
    g.fillStyle = roundFill(cx - 0.05, cx + 0.05, 0.12);
    g.beginPath();
    g.moveTo(X(cx - 0.05), h);
    g.lineTo(X(cx - 0.045), Y(0.45));
    g.lineTo(X(cx - 0.022), Y(0.17));
    g.lineTo(X(cx), Y(0.12));
    g.lineTo(X(cx + 0.022), Y(0.17));
    g.lineTo(X(cx + 0.045), Y(0.45));
    g.lineTo(X(cx + 0.05), h);
    g.fill();
    mast(cx, 0.0, 0.13, 0.08);
  }

  // front row of low blocks, darkest
  const front: [number, number, number][] = [
    [0.0, 0.1, 0.83], [0.09, 0.05, 0.79], [0.22, 0.08, 0.81], [0.3, 0.04, 0.77],
    [0.64, 0.06, 0.8], [0.7, 0.04, 0.84], [0.86, 0.06, 0.78], [0.92, 0.08, 0.82],
  ];
  front.forEach(([x, bw, top]) => block(x, bw, top, 0.32));
}

/* ---- Renderer ---- */

export function ditherSkyline(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = document.createElement('canvas');
  const offCtx = off.getContext('2d', { willReadFrequently: true })!;

  let cols = 0;
  let rows = 0;
  let lum = new Float32Array(0);
  let ink = '#1c1b18';

  // focus point in grid cells, eased toward the pointer
  const focus = { x: -999, y: -999, tx: -999, ty: -999, amt: 0, tAmt: 0 };
  let develop = reduce ? 1 : 0; // 0 blank paper -> 1 developed
  let raf = 0;
  const start = performance.now();
  let visible = true;

  const build = () => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(rect.width / CELL);
    rows = Math.ceil(rect.height / CELL);
    off.width = cols;
    off.height = rows;
    paintScene(offCtx, cols, rows);
    const px = offCtx.getImageData(0, 0, cols, rows).data;
    lum = new Float32Array(cols * rows);
    // soften the edges so the city dissolves into the paper instead of
    // ending in a hard box: fade the sides and the base
    const smooth = (t: number) => t * t * (3 - 2 * t);
    for (let y = 0; y < rows; y++) {
      const ey = smooth(Math.min(1, (1 - y / rows) / 0.22));
      for (let x = 0; x < cols; x++) {
        const u = x / cols;
        const ex = smooth(Math.min(1, Math.min(u, 1 - u) / 0.08));
        const i = y * cols + x;
        lum[i] = 1 - (1 - px[i * 4] / 255) * ex * ey;
      }
    }
    ink = getComputedStyle(canvas).color || ink;
    draw();
  };

  const draw = () => {
    const w = cols * CELL;
    const h = rows * CELL;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ink;

    const radius = Math.max(cols, rows) * 0.28;
    const wash = 0.14; // how much the image fades away from the cursor
    const revealRow = rows * (1 - develop);

    ctx.beginPath();
    for (let y = 0; y < rows; y++) {
      // develop from the ground up
      const rowFade = develop >= 1 ? 1 : Math.min(1, Math.max(0, (y - revealRow) / (rows * 0.25)));
      if (rowFade <= 0) continue;
      for (let x = 0; x < cols; x++) {
        let v = lum[y * cols + x];
        const dx = x - focus.x;
        const dy = y - focus.y;
        const near = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / radius);
        const sharp = near * near * focus.amt;
        // washed out: pull toward paper; in focus: true tone with extra contrast
        v = v + (1 - v) * wash * (1 - sharp);
        v = 0.5 + (v - 0.5) * (1 + 0.6 * sharp);
        v = 1 - (1 - v) * rowFade;
        if (v > 0.965) continue; // keep the open sky clean (no stray grid of dots)
        if (v < BAYER[y & 7][x & 7]) ctx.rect(x * CELL, y * CELL, CELL - 1, CELL - 1);
      }
    }
    ctx.fill();
  };

  const tick = () => {
    raf = 0;
    let moving = false;
    if (develop < 1) {
      develop = Math.min(1, (performance.now() - start) / 1400);
      moving = true;
    }
    const k = 0.14;
    if (Math.abs(focus.tx - focus.x) > 0.05 || Math.abs(focus.ty - focus.y) > 0.05) {
      focus.x += (focus.tx - focus.x) * k;
      focus.y += (focus.ty - focus.y) * k;
      moving = true;
    }
    if (Math.abs(focus.tAmt - focus.amt) > 0.005) {
      focus.amt += (focus.tAmt - focus.amt) * 0.1;
      moving = true;
    }
    draw();
    if (moving && visible) raf = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (!raf && visible) raf = requestAnimationFrame(tick);
  };

  build();
  kick();

  new ResizeObserver(() => build()).observe(canvas);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) kick();
  }).observe(canvas);

  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // track the pointer over the whole hero so focus follows naturally
  const area = canvas.closest('section') ?? canvas;
  area.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    focus.tx = ((e as PointerEvent).clientX - r.left) / CELL;
    focus.ty = ((e as PointerEvent).clientY - r.top) / CELL;
    if (focus.x < -500) {
      focus.x = focus.tx;
      focus.y = focus.ty;
    }
    focus.tAmt = 1;
    kick();
  });
  area.addEventListener('pointerleave', () => {
    focus.tAmt = 0;
    kick();
  });
}
