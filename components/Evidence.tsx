import data from "@/content/evidence.json";

/**
 * One chart per study, drawn from the same numbers as the tables on the study page.
 * Blue marks the result the study is about; everything else is ink or grey.
 */
const INK = "var(--ink)";
const BLUE = "var(--blue)";
const GREY = "var(--seen)";
const GRID = "#c3cde4";

type Box = { w: number; h: number; big: boolean };

const line = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function Growth({ w, h, big }: Box) {
  const { dates, equal, ml } = data.alpha;
  const L = 30;
  const R = big ? 130 : 122;
  const top = 10;
  const bot = h - 24;
  const hi = Math.log(Math.max(...equal, ...ml) * 1.05);
  const lo = Math.log(0.85);
  const x = (i: number) => L + ((w - L - R) * i) / (dates.length - 1);
  const y = (v: number) => bot - ((Math.log(v) - lo) / (hi - lo)) * (bot - top);
  const path = (s: number[]) => line(s.map((v, i) => [x(i), y(v)]));
  const last = dates.length - 1;
  return (
    <>
      {[1, 2, 4, 8].map((v) => (
        <g key={v}>
          <line x1={L} x2={w - R} y1={y(v)} y2={y(v)} stroke={GRID} />
          <text className="t" x={L - 8} y={y(v) + 4} textAnchor="end">{v}</text>
        </g>
      ))}
      {["2000", "2010", "2020"].map((yr) => {
        const i = dates.findIndex((d) => d.startsWith(yr));
        return <text key={yr} className="t" x={x(i)} y={h - 5} textAnchor="middle">{yr}</text>;
      })}
      <polyline points={path(equal)} fill="none" stroke={INK} strokeWidth={big ? 2 : 1.6} />
      <polyline points={path(ml)} fill="none" stroke={BLUE} strokeWidth={big ? 2.6 : 2.2} />
      <text className="h" x={x(last) + 8} y={y(equal[last]) + 1}>Equal weight</text>
      <text className="b" x={x(last) + 8} y={y(ml[last]) + 7}>Machine learning</text>
    </>
  );
}

function Chase({ w, h, big }: Box) {
  const { dates, pick, btc } = data.chase;
  const L = 34;
  const R = big ? 130 : 96;
  const top = 10;
  const bot = h - 24;
  const lo = Math.log(Math.min(...pick, ...btc) * 0.94);
  const hi = Math.log(Math.max(...pick, ...btc) * 1.7);
  const x = (i: number) => L + ((w - L - R) * i) / (dates.length - 1);
  const y = (v: number) => bot - ((Math.log(v) - lo) / (hi - lo)) * (bot - top);
  const path = (s: number[]) => line(s.map((v, i) => [x(i), y(v)]));
  const last = dates.length - 1;
  const peak = pick.indexOf(Math.max(...pick));
  return (
    <>
      {[1, 3, 10, 30].filter((v) => Math.log(v) < hi).map((v) => (
        <g key={v}>
          <line x1={L} x2={w - R} y1={y(v)} y2={y(v)} stroke={GRID} />
          <text className="t" x={L - 8} y={y(v) + 4} textAnchor="end">{v}x</text>
        </g>
      ))}
      {["2022", "2024", "2026"].map((yr) => (
        <text key={yr} className="t" x={x(dates.findIndex((d) => d.startsWith(yr)))} y={h - 5} textAnchor="middle">{yr}</text>
      ))}
      <polyline points={path(btc)} fill="none" stroke={INK} strokeWidth={big ? 2 : 1.6} />
      <polyline points={path(pick)} fill="none" stroke={BLUE} strokeWidth={big ? 2.6 : 2.2} />
      <circle cx={x(peak)} cy={y(pick[peak])} r={4} fill={BLUE} />
      <text className="b" x={x(peak) - 4} y={y(pick[peak]) - 9}>30x in September 2021</text>
      <text className="b" x={x(last) + 8} y={y(pick[last]) + 3}>{big ? "Highest return pick" : "Return pick"}</text>
      <text className="h" x={x(last) + 8} y={y(btc[last]) + 7}>Bitcoin</text>
    </>
  );
}

const VAR: [string, number, number | null][] = [
  ["GJR-EVT", 62, 56], ["FHS-GJR", 70, 65], ["GJR-GARCH-t", 75, 74], ["GARCH-t", 79, 74], ["EGARCH-t", 79, 78],
  ["FHS-GARCH", 83, 64], ["FHS-EWMA", 83, null], ["GARCH-N", 102, 101], ["Historical simulation", 102, null], ["EWMA-N", 121, null],
];

function Violations({ w, h, big }: Box) {
  const L = big ? 160 : 136;
  const top = 26;
  const x = (v: number) => L + ((v - 50) / 78) * (w - L - 24);
  const row = (h - top - 2) / VAR.length;
  return (
    <>
      <line x1={x(65)} x2={x(65)} y1={top - 6} y2={h} stroke={INK} strokeWidth={1.4} />
      <text className="h" x={x(65)} y={12} textAnchor="middle">65 expected</text>
      {VAR.map(([name, n, cut], k) => {
        const cy = top + row * (k + 0.5);
        const pass = name === "GJR-GARCH-t";
        return (
          <g key={name}>
            <line x1={x(Math.min(65, n))} x2={x(Math.max(65, n))} y1={cy} y2={cy} stroke={pass ? BLUE : GRID} strokeWidth={big ? 3 : 2} />
            <text className={pass ? "b" : undefined} x={L - 12} y={cy + 4} textAnchor="end">{name}</text>
            {big && cut != null && cut !== n ? <circle cx={x(cut)} cy={cy} r={5} fill="none" stroke={GREY} strokeWidth={1.6} /> : null}
            <circle cx={x(n)} cy={cy} r={big ? 6 : 4.6} fill={pass ? BLUE : INK} />
            <text className={pass ? "b" : "t"} x={x(n) + (n < 65 ? -11 : 11)} y={cy + 4} textAnchor={n < 65 ? "end" : "start"}>{pass ? `${n}, the only pass` : n}</text>
          </g>
        );
      })}
    </>
  );
}

const SLOPE = [
  { name: "Real edge, 6 planned ideas", a: 1.49, b: 1.33, c: BLUE, dy: -4 },
  { name: "Real edge, 100 random", a: 1.57, b: 1.03, c: INK, dy: 6 },
  { name: "No edge, 6 planned ideas", a: 0.37, b: -0.21, c: GREY, dy: -2 },
  { name: "No edge, 100 random", a: 0.7, b: -0.38, c: GREY, dy: 9 },
];

function Slope({ w, h, big }: Box) {
  const x1 = 34;
  const x2 = w - (big ? 250 : 228);
  const y = (v: number) => 28 + ((1.65 - v) / 2.15) * (h - 40);
  return (
    <>
      <text className="t" x={x1} y={12}>In the backtest</text>
      <text className="t" x={x2} y={12} textAnchor="middle">On hidden data</text>
      <line x1={x1} x2={w} y1={y(0)} y2={y(0)} stroke={GRID} strokeWidth={1.4} />
      <text className="t" x={x1 - 10} y={y(0) + 4} textAnchor="end">0</text>
      <text className="t" x={x1 - 10} y={y(1) + 4} textAnchor="end">1</text>
      <line x1={x1} x2={x2} y1={y(1)} y2={y(1)} stroke={GRID} />
      {SLOPE.map((s) => (
        <g key={s.name}>
          <line x1={x1} x2={x2} y1={y(s.a)} y2={y(s.b)} stroke={s.c} strokeWidth={s.c === BLUE ? 3 : 2} />
          <circle cx={x1} cy={y(s.a)} r={4} fill={s.c} />
          <circle cx={x2} cy={y(s.b)} r={4.6} fill={s.c} />
          <text className={s.c === BLUE ? "b" : undefined} x={x2 + 12} y={y(s.b) + 4 + s.dy}>{s.b.toFixed(2)}  {s.name}</text>
        </g>
      ))}
    </>
  );
}

function Premium({ w, h, big }: Box) {
  const v = data.vix as [string, number][];
  const L = 34;
  const lo = -48;
  const hi = 27;
  const y = (a: number) => 8 + ((hi - a) / (hi - lo)) * (h - 32);
  const bw = (w - L) / v.length;
  const mark = (ym: string) => L + bw * v.findIndex(([d]) => d >= ym);
  return (
    <>
      {[20, 0, -20, -40].map((t) => (
        <g key={t}>
          <line x1={L} x2={w} y1={y(t)} y2={y(t)} stroke={t ? GRID : INK} />
          <text className="t" x={L - 8} y={y(t) + 4} textAnchor="end">{t}</text>
        </g>
      ))}
      {v.map(([d, a], i) => (
        <rect key={d + i} x={L + i * bw} y={a > 0 ? y(a) : y(0)} width={Math.max(0.6, bw * 0.86)} height={Math.abs(y(a) - y(0))} fill={a > 0 ? GREY : BLUE} />
      ))}
      {["2000", "2010", "2020"].map((yr) => <text key={yr} className="t" x={mark(yr)} y={h - 4} textAnchor="middle">{yr}</text>)}
      <text className="b" x={mark("2008-10") - 10} y={y(-29)} textAnchor="end">October 2008</text>
      <text className="b" x={mark("2020-02") - 10} y={y(-43)} textAnchor="end">February 2020</text>
      {big ? <text className="t" x={L + 6} y={y(20) + 15}>VIX was too high</text> : null}
      {big ? <text className="t" x={L + 6} y={y(-40) - 8}>VIX was too low</text> : null}
    </>
  );
}

const VOL: { name: string; d: [number, number][] }[] = [
  { name: "GJR-GARCH", d: [[-0.056, -6.7], [-0.036, -4.7], [-0.017, -1.6]] },
  { name: "Random forest", d: [[-0.057, -5.7], [-0.029, -2.9], [0.024, 1.1]] },
  { name: "Lasso", d: [[0.133, 4.8], [0.027, 1.5], [-0.007, -0.5]] },
  { name: "Gradient boosting", d: [[0.102, 2.7], [0.053, 1.7], [0.102, 2.5]] },
];

function Loss({ w, h, big }: Box) {
  const L = big ? 160 : 130;
  const top = 26;
  const x = (v: number) => L + 14 + ((v + 0.07) / 0.215) * (w - L - 30);
  const row = (h - top) / VOL.length;
  const r = big ? 14 : 10;
  return (
    <>
      <line x1={x(0)} x2={x(0)} y1={top - 6} y2={h} stroke={INK} strokeWidth={1.4} />
      <text className="t" x={x(0) - 8} y={12} textAnchor="end">better than HAR</text>
      <text className="t" x={x(0) + 8} y={12}>worse</text>
      {VOL.map((m, k) => {
        const cy = top + row * (k + 0.5);
        const clash = Math.abs(m.d[0][0] - m.d[2][0]) < 0.01;
        return (
          <g key={m.name}>
            <line x1={L} x2={w} y1={top + row * (k + 1)} y2={top + row * (k + 1)} stroke={GRID} />
            <text x={L - 12} y={cy + 4} textAnchor="end">{m.name}</text>
            {m.d.map(([v, t], j) => {
              const better = t < -1.96;
              const yy = clash ? cy + (j === 0 ? -r : j === 2 ? r : 0) * 0.8 : cy;
              return (
                <g key={j}>
                  <circle cx={x(v)} cy={yy} r={r} fill={better ? BLUE : "#fff"} stroke={better ? BLUE : INK} strokeWidth={1.4} />
                  <text x={x(v)} y={yy + 4} textAnchor="middle" style={{ fill: better ? "#fff" : INK, fontSize: 11.5, fontWeight: 600 }}>{[1, 5, 22][j]}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function Coverage({ w, h }: Box) {
  const c = data.coverage as [number, number][];
  const top = 24;
  const bot = h - 24;
  const bw = w / c.length;
  const y = (v: number) => bot - (v / 0.4) * (bot - top);
  return (
    <>
      {c.map(([yr, v], i) => {
        const edge = i === 0 || i === c.length - 1;
        return (
          <g key={yr}>
            <rect x={i * bw + bw * 0.1} y={y(v)} width={bw * 0.8} height={bot - y(v)} fill={BLUE} />
            {edge ? <text className="b" x={i ? w - 2 : bw * 0.1} y={y(v) - 7} textAnchor={i ? "end" : "start"}>{Math.round(v * 100)}%{i ? "" : " of stock days have no price"}</text> : null}
            {(yr % 5 === 0 && yr !== 2020) || i === c.length - 1 ? <text className="t" x={i === 0 ? bw * 0.1 : i === c.length - 1 ? w - bw * 0.1 : (i + 0.5) * bw} y={h - 6} textAnchor={i === 0 ? "start" : i === c.length - 1 ? "end" : "middle"}>{yr}</text> : null}
          </g>
        );
      })}
      <line x1={0} x2={w} y1={bot} y2={bot} stroke={INK} />
    </>
  );
}

const CHARTS: Record<string, { draw: (b: Box) => React.ReactNode; h: number; bigH: number; label: string }> = {
  "highest-return": { draw: Chase, h: 200, bigH: 380, label: "Growth of 1 from January 2021. The highest return pick reaches 30 in September 2021, then falls and ends at 5.6. Bitcoin ends at 2.7." },
  "ml-views-multi-asset": { draw: Growth, h: 190, bigH: 380, label: "Growth of 1 above Treasury bills from 1996 to 2026. Equal weight ends higher than the machine learning portfolio." },
  "var-models-backtest": { draw: Violations, h: 226, bigH: 380, label: "Violations for ten VaR models against 65 expected. GJR-GARCH-t, with 75, is the only model that passes." },
  "ai-agents-and-luck": { draw: Slope, h: 200, bigH: 360, label: "Sharpe ratios fall from the backtest to hidden data. With a real edge, planned ideas keep 1.33 and random ones 1.03. With no edge, both turn negative." },
  "vix-premium-and-spy-surface": { draw: Premium, h: 200, bigH: 360, label: "VIX minus the volatility that followed, 381 months from 1995. Mostly positive, with deep negative months in 2008 and 2020." },
  "regime-aware-volatility": { draw: Loss, h: 190, bigH: 320, label: "Forecast loss compared with HAR at 1, 5 and 22 days. GJR-GARCH and random forest are significantly better at 1 and 5 days." },
  "behavioral-signals-cross-section": { draw: Coverage, h: 180, bigH: 300, label: "Share of S&P 500 stock days with no free price, falling from 38 percent in 2005 to 6 percent in 2022." },
};

export default function Evidence({ slug, big }: { slug: string; big?: boolean }) {
  const c = CHARTS[slug];
  if (!c) return null;
  const svg = (w: number, h: number, isBig: boolean, cls: string) => (
    <svg className={`ev ${cls}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={c.label}>
      {c.draw({ w, h, big: isBig })}
    </svg>
  );
  if (!big) return svg(430, c.h, false, "");
  return (
    <>
      {svg(960, c.bigH, true, "ev-wide")}
      {svg(430, c.h, false, "ev-narrow")}
    </>
  );
}
