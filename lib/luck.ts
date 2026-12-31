/**
 * Strategies with no skill: weekly returns drawn from a normal distribution with mean zero.
 * The seed makes every draw repeatable, and strategy k is the same whatever the number tried,
 * so moving the dial only adds strategies.
 */
export const SEEN = 260; // five years of weeks
export const UNSEEN = 196; // chosen so the test line sits where the page is split
export const STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
const VOL = 0.1 / Math.sqrt(52);

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sharpe(x: Float32Array, a: number, b: number) {
  let s = 0;
  let q = 0;
  for (let i = a; i < b; i++) {
    s += x[i];
    q += x[i] * x[i];
  }
  const n = b - a;
  const m = s / n;
  return (m / Math.sqrt((q - n * m * m) / (n - 1))) * Math.sqrt(52);
}

export interface Path {
  cum: Float32Array;
  seen: number;
  unseen: number;
}

export function drawPaths(seed: number, count: number): Path[] {
  const u = rng(seed);
  const T = SEEN + UNSEEN;
  const out: Path[] = [];
  for (let k = 0; k < count; k++) {
    const x = new Float32Array(T);
    for (let i = 0; i < T; i += 2) {
      const r = Math.sqrt(-2 * Math.log(1 - u())) * VOL;
      const th = 2 * Math.PI * u();
      x[i] = r * Math.cos(th);
      if (i + 1 < T) x[i + 1] = r * Math.sin(th);
    }
    const cum = new Float32Array(T + 1);
    for (let i = 0; i < T; i++) cum[i + 1] = cum[i] + x[i];
    out.push({ cum, seen: sharpe(x, 0, SEEN), unseen: sharpe(x, SEEN, T) });
  }
  return out;
}

export function best(paths: Path[], n: number) {
  let b = 0;
  for (let i = 1; i < Math.min(n, paths.length); i++) if (paths[i].seen > paths[b].seen) b = i;
  return b;
}
