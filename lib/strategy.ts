import type { Results, Segment } from "@/lib/results";

export interface Point {
  d: string;
  s: number | null; // growth of 1, strategy
  b: number | null; // growth of 1, benchmark
  g: Segment;
}

/** Weekly points for the long history and every day for the most recent stretch, to keep pages light. */
export function strategyPoints(r: Results, dailyTail = 0): Point[] {
  const { dates, segment, cum_return, benchmark_cum_return: b } = r.series;
  const n = dates.length;
  const out: Point[] = [];
  const grow = (x: number | null | undefined) => (x == null ? null : Number((1 + x).toFixed(4)));
  for (let i = 0; i < n; i++) {
    const edge = i === 0 || i === n - 1 || segment[i] !== segment[i - 1] || segment[i] !== segment[i + 1];
    if (!edge && i < n - dailyTail && i % 5) continue;
    out.push({ d: dates[i], s: grow(cum_return[i]), b: grow(b?.[i]), g: segment[i] });
  }
  return out;
}
