/**
 * Audience model for the hero `Cinema`: 200 seats in curved auditorium rows, a
 * per-viewer spring simulation (lean in, leave), and the canvas painter.
 * Pure functions + one mutable state array; no React.
 */
import { retentionAt } from "@/data/pulse-creators";

export type Seat = {
  x: number;
  y: number;
  size: number;
  leave: number;
  seed: number;
  dir: number;
};
export type Viewer = {
  present: number;
  pv: number;
  lean: number;
  lv: number;
  leanUntil: number;
};

const hash = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/** Progress at which a viewer of rank `share` walks out (never, if retention stays above it). */
function leaveAt(share: number): number {
  for (let k = 0; k <= 200; k++)
    if (retentionAt(k / 200) < share) return k / 200;
  return Infinity;
}

/**
 * `rows × perRow` seats (a representative house) in an auditorium: rows curve
 * toward the screen (the ends sit higher), get wider and larger toward the
 * front, and seats are spaced evenly along each row. Rows are packed tight
 * (a raked view from the back) so the whole house fits short laptop screens.
 */
export function layout(
  width: number,
  rows: number,
  perRow: number,
): { seats: Seat[]; height: number } {
  const seats: Seat[] = [];
  let y = 0;
  let n = 0;
  for (let r = 0; r < rows; r++) {
    const t = r / Math.max(rows - 1, 1);
    const rowWidth = width * (0.66 + 0.34 * t);
    const size = rowWidth / perRow;
    const offset = (width - rowWidth) / 2;
    const bend = size * (0.25 + 0.35 * t); // how far the row ends rise toward the screen
    y += size * (r === 0 ? 0.95 : 0.72);
    for (let c = 0; c < perRow; c++) {
      n++;
      const x = offset + (c + 0.5) * size;
      const u = (x - width / 2) / (rowWidth / 2); // -1 … 1 across the row
      seats.push({
        x,
        y: y - bend * u * u,
        size,
        leave: leaveAt(hash(n) * 0.999 + 0.0005),
        seed: n,
        dir: hash(n + 99) > 0.5 ? 1 : -1,
      });
    }
  }
  return { seats, height: y + (seats.at(-1)?.size ?? 0) * 0.6 };
}

export const freshViewers = (n: number): Viewer[] =>
  Array.from({ length: n }, () => ({
    present: 1,
    pv: 0,
    lean: 0,
    lv: 0,
    leanUntil: 0,
  }));

/** Damped spring step toward `target` (per-viewer physics, dt in seconds). */
function spring(
  x: number,
  v: number,
  target: number,
  dt: number,
  k = 90,
  c = 13,
): [number, number] {
  const a = k * (target - x) - c * v;
  const nv = v + a * dt;
  return [x + nv * dt, nv];
}

/** Advance every viewer: leave when progress passes their rank; lean in on random beats. */
export function step(
  seats: Seat[],
  viewers: Viewer[],
  p: number,
  now: number,
  dt: number,
) {
  const beats = Math.random() < 0.08 ? 1 : 0;
  for (let b = 0; b < beats; b++) {
    const v = viewers[Math.floor(Math.random() * viewers.length)];
    if (v) v.leanUntil = now + 900 + Math.random() * 1400;
  }
  seats.forEach((s, i) => {
    const v = viewers[i];
    if (!v) return;
    [v.present, v.pv] = spring(
      v.present,
      v.pv,
      p >= s.leave ? 0 : 1,
      dt,
      14,
      7.5,
    );
    [v.lean, v.lv] = spring(
      v.lean,
      v.lv,
      v.leanUntil > now && v.present > 0.5 ? 1 : 0,
      dt,
    );
  });
}

export type Tones = {
  body: string;
  seat: string;
  rim: string;
  good: string;
  hot: string;
};

/**
 * Seen from behind, in a dark room: a slim seat back, and on it a dark
 * head-and-shoulders silhouette with a thin rim of screen light (`rim`),
 * green while leaning in, orange while leaving (sliding out and fading).
 * An empty seat is just its seat back. Drawn back row first.
 */
export function paint(
  ctx: CanvasRenderingContext2D,
  seats: Seat[],
  viewers: Viewer[],
  tones: Tones,
) {
  const last = seats.at(-1)?.y ?? 1;
  for (let i = 0; i < seats.length; i++) {
    const { x, y, size, dir } = seats[i];
    const depth = 0.5 + 0.5 * Math.min(1, Math.max(0, y / last)); // back rows recede
    const v = viewers[i] ?? { present: 1, lean: 0 };
    const pres = Math.min(1, Math.max(0, v.present));
    const lean = Math.min(1, Math.max(0, v.lean));
    if (pres > 0.03) {
      const leaving = pres < 0.97;
      const px = x + (1 - pres) * size * 0.55 * dir;
      const hy = y - size * (0.34 + lean * 0.06);
      ctx.globalAlpha = pres;
      ctx.fillStyle = tones.body;
      ctx.beginPath();
      ctx.ellipse(px, y + size * 0.06, size * 0.3, size * 0.2, 0, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(px, hy, size * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = leaving
        ? tones.hot
        : lean > 0.35
          ? tones.good
          : tones.rim;
      ctx.globalAlpha = (leaving ? pres : 0.75 + lean * 0.25) * depth;
      ctx.lineWidth = Math.max(1.25, size * 0.045);
      ctx.beginPath();
      ctx.arc(px, hy, size * 0.15, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(
        px,
        y + size * 0.06,
        size * 0.3,
        size * 0.2,
        0,
        Math.PI * 1.2,
        Math.PI * 1.8,
      );
      ctx.stroke();
    }
    ctx.globalAlpha = depth;
    ctx.fillStyle = tones.seat;
    ctx.beginPath();
    ctx.roundRect(x - size * 0.34, y + size * 0.12, size * 0.68, size * 0.34, [
      size * 0.14,
      size * 0.14,
      size * 0.03,
      size * 0.03,
    ]);
    ctx.fill();
    // light catching the top edge of the seat back
    ctx.strokeStyle = tones.rim;
    ctx.globalAlpha = 0.22 * depth;
    ctx.lineWidth = Math.max(1, size * 0.025);
    ctx.beginPath();
    ctx.moveTo(x - size * 0.22, y + size * 0.13);
    ctx.lineTo(x + size * 0.22, y + size * 0.13);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
