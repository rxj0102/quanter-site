"use client";
import { useEffect, useRef, useState } from "react";
import type { Point } from "@/lib/strategy";

type Range = "all" | "test" | "paper";
type Props = { points: Point[]; ticker: string; ranges?: boolean; height?: number };

const nice = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const signed = (v: number) => `${v >= 0 ? "+" : ""}${(v * 100).toFixed(1)}%`;

export default function StrategyChart({ points, ticker, ranges, height = 340 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(1240);
  const [hover, setHover] = useState<number | null>(null);
  const [range, setRange] = useState<Range>("all");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A shorter range starts from the last close before it, so its totals match the record table.
  const from = range === "all" ? 0 : Math.max(0, points.findIndex((p) => (range === "test" ? p.g !== "in_sample" : p.g === "paper")) - 1);
  const keep = points.slice(from);
  const s0 = keep.find((p) => p.s != null)?.s ?? 1;
  const b0 = keep.find((p) => p.b != null)?.b ?? 1;
  const v = keep.map((p) => ({ ...p, s: p.s == null ? null : p.s / s0, b: p.b == null ? null : p.b / b0, t: Date.parse(p.d) }));

  const H = height;
  const top = 14;
  const bot = H - 40;
  const t0 = v[0].t;
  const t1 = v[v.length - 1].t;
  const cut = range === "all" ? v.find((p) => p.g !== "in_sample")?.t ?? null : null;
  // On the full view the test line sits where the page is split, so the time scale is set from there.
  const split = 0.57 * W;
  const per = cut != null ? Math.min((W - split) / (t1 - cut), split / (cut - t0)) : W / (t1 - t0 || 1);
  const x = (t: number) => (cut != null ? split + (t - cut) * per : (t - t0) * per);
  const vals = v.flatMap((p) => [p.s, p.b]).filter((q): q is number => q != null);
  const lo = Math.log(Math.min(...vals) * 0.985);
  const hi = Math.log(Math.max(...vals) * 1.02);
  const y = (q: number) => bot - ((Math.log(q) - lo) / (hi - lo)) * (bot - top);
  const path = (k: "s" | "b", f: (p: (typeof v)[number], i: number) => boolean) =>
    v.filter((p, i) => p[k] != null && f(p, i)).map((p) => `${x(p.t).toFixed(1)},${y(p[k]!).toFixed(1)}`).join(" ");

  const ticks = range === "paper" ? [0.9, 0.95, 1, 1.05] : [1, 2, 4, 8];
  const years = Array.from(new Set(v.map((p) => p.d.slice(0, 4))));
  const step = Math.ceil(years.length / Math.max(3, Math.floor(W / 110)));
  const xt =
    range === "paper"
      ? Array.from(new Set(v.map((p) => p.d.slice(0, 7)))).slice(1).map((m) => ({ t: Date.parse(`${m}-01`), l: new Date(`${m}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }) }))
      : years.slice(2).filter((_, i) => i % step === 0).map((yr) => ({ t: Date.parse(`${yr}-01-01`), l: yr }));

  const paperT = v.find((p) => p.g === "paper")?.t;
  const at = hover == null ? v.length - 1 : hover;
  const p = v[at];
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    const px = e.clientX - e.currentTarget.getBoundingClientRect().left;
    let k = 0;
    for (let i = 1; i < v.length; i++) if (Math.abs(x(v[i].t) - px) < Math.abs(x(v[k].t) - px)) k = i;
    setHover(k);
  };

  return (
    <div className="sc">
      {ranges ? (
        <div className="ranges" role="group" aria-label="Period shown">
          {([["all", "Since 2010"], ["test", "Test period and after"], ["paper", "Paper trading only"]] as [Range, string][]).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={range === k} onClick={() => { setRange(k); setHover(null); }}>{l}</button>
          ))}
        </div>
      ) : null}
      <div className="read">
        <span className="soft">{hover == null ? "Total to " : ""}{nice(p.d)}</span>
        <span className="key"><i style={{ background: "var(--blue)" }} />Strategy {p.s == null ? "" : signed(p.s - 1)}</span>
        <span className="key"><i style={{ background: "var(--seen)" }} />Holding {ticker} {p.b == null ? "" : signed(p.b - 1)}</span>
      </div>
      <div ref={box}>
        <svg height={H} width={W} role="img" aria-label={`Growth of 1 for the strategy after costs and for holding ${ticker}, log scale`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setHover(null)}>
          {cut != null ? <rect x={split} y={0} width={W - split} height={H} fill="var(--tint)" /> : null}
          {ticks.filter((q) => Math.log(q) >= lo && Math.log(q) <= hi).map((q) => (
            <g key={q}>
              <line x1={0} x2={W} y1={y(q)} y2={y(q)} stroke="var(--rule)" />
              <text x={0} y={range !== "paper" && q === 1 ? y(q) + 15 : y(q) - 5}>{range === "paper" ? (q === 1 ? "0%" : signed(q - 1).replace(".0", "")) : `${q}x`}</text>
            </g>
          ))}
          {xt.map((m) => <text key={m.l} x={x(m.t)} y={H - 6} textAnchor="middle">{m.l}</text>)}
          {cut != null ? (
            <>
              <line x1={split} x2={split} y1={0} y2={H} stroke="var(--blue)" strokeWidth={2} />
              <text x={split - 10} y={top + 6} textAnchor="end">{W > 700 ? "Built on this data" : "Built on this"}</text>
              <text x={split + 10} y={top + 6} style={{ fill: "var(--blue)", fontWeight: 640 }}>{W > 700 ? "Tested on this data" : "Tested on this"}</text>
            </>
          ) : null}
          {range !== "paper" && paperT ? (
            <line x1={x(paperT)} x2={x(paperT)} y1={top + 14} y2={bot} stroke="var(--blue)" strokeDasharray="2 4" />
          ) : null}
          <polyline points={path("b", () => true)} fill="none" stroke="var(--seen)" strokeWidth={1.5} strokeLinejoin="round" />
          <polyline points={path("s", (q, i) => (q.g === "in_sample" || v[i - 1]?.g === "in_sample") && range === "all")} fill="none" stroke="var(--ink)" strokeWidth={2.4} strokeLinejoin="round" />
          <polyline points={path("s", (q) => range !== "all" || q.g !== "in_sample")} fill="none" stroke="var(--blue)" strokeWidth={2.6} strokeLinejoin="round" />
          {hover != null && p.s != null ? (
            <g pointerEvents="none">
              <line x1={x(p.t)} x2={x(p.t)} y1={top} y2={bot} stroke="var(--ink)" />
              <circle cx={x(p.t)} cy={y(p.s)} r={4.5} fill="var(--blue)" />
              {p.b != null ? <circle cx={x(p.t)} cy={y(p.b)} r={4} fill="var(--seen)" /> : null}
            </g>
          ) : null}
        </svg>
      </div>
    </div>
  );
}
