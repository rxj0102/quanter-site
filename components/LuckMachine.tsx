"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { best, drawPaths, SEEN, STEPS, UNSEEN } from "@/lib/luck";

const T = SEEN + UNSEEN;
const START_SEED = 7;

export default function LuckMachine({ average }: { average: number[] }) {
  const [seed, setSeed] = useState(START_SEED);
  const [step, setStep] = useState(6);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef(1);
  const n = STEPS[step];
  const paths = useMemo(() => drawPaths(seed, STEPS[STEPS.length - 1]), [seed]);
  const pick = best(paths, n);

  const paint = useCallback(() => {
    const c = canvas.current;
    if (!c) return;
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--ink").trim();
    const blue = css.getPropertyValue("--blue").trim();
    const tint = css.getPropertyValue("--tint").trim();
    const W = c.clientWidth;
    const H = c.clientHeight;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = W * dpr;
    c.height = H * dpr;
    const g = c.getContext("2d");
    if (!g) return;
    g.scale(dpr, dpr);
    const pad = Math.max(24, (window.innerWidth - 1240) / 2);
    const inner = W - 2 * pad;
    const split = pad + 0.57 * inner;
    const x = (i: number) => (i <= SEEN ? pad + ((split - pad) * i) / SEEN : split + ((W - pad - split) * (i - SEEN)) / UNSEEN);
    let peak = 0;
    for (const v of paths[pick].cum) peak = Math.max(peak, v);
    const scale = Math.min(0.6, 0.5 / peak); // keep the highlighted line inside the frame
    const y = (v: number) => H * 0.55 - v * H * scale;
    // On wide screens the page itself draws the tint and the line behind this canvas.
    const own = window.innerWidth <= 860;
    if (own) {
      g.fillStyle = tint;
      g.fillRect(split, 0, W - split, H);
    }
    const end = Math.max(1, Math.round(progress.current * T));
    const line = (cum: Float32Array, a: number, b: number) => {
      g.beginPath();
      for (let i = a; i <= b; i += 2) (i === a ? g.moveTo : g.lineTo).call(g, x(i), y(cum[i]));
      g.stroke();
    };
    g.save();
    g.beginPath();
    g.rect(0, 0, W, H);
    g.clip();
    g.lineWidth = 0.8;
    g.strokeStyle = ink;
    g.globalAlpha = n > 200 ? 0.07 : n > 20 ? 0.13 : 0.3;
    for (let k = 0; k < Math.min(n, 400); k++) if (k !== pick) line(paths[k].cum, 0, end);
    g.globalAlpha = 1;
    g.lineWidth = 3;
    g.lineJoin = "round";
    line(paths[pick].cum, 0, Math.min(end, SEEN));
    if (end > SEEN) {
      g.strokeStyle = blue;
      line(paths[pick].cum, SEEN, end);
    }
    g.restore();
    if (own) {
      g.fillStyle = blue;
      g.fillRect(split - 1, 0, 2, H);
    }
  }, [n, paths, pick]);

  useEffect(() => {
    paint();
    window.addEventListener("resize", paint);
    return () => window.removeEventListener("resize", paint);
  }, [paint]);

  // A new draw plays out from left to right, so the reader meets the backtest before the test.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      progress.current = Math.min(1, (t - t0) / 1700);
      paint();
      if (progress.current < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      progress.current = 1;
    };
    // Only a new seed replays the reveal; the dial redraws at once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed]);

  const p = paths[pick];
  return (
    <div className="luck">
      <canvas
        ref={canvas}
        role="img"
        aria-label={`${n} simulated strategies with no skill. The one with the best backtest is highlighted before and after the test line.`}
      />
      <div className="split">
        <div className="l out">
          <p>Best backtest Sharpe ratio, out of {n} {n === 1 ? "strategy" : "strategies"} with no skill</p>
          <p className="big">{p.seen.toFixed(2)}</p>
          <div className="dial">
            <label htmlFor="tries">Strategies tried <output htmlFor="tries">{n}</output></label>
            <input
              id="tries"
              type="range"
              min={0}
              max={STEPS.length - 1}
              value={step}
              aria-valuetext={`${n}`}
              onChange={(e) => {
                progress.current = 1;
                setStep(Number(e.target.value));
              }}
            />
            <button className="btn" type="button" onClick={() => setSeed((s) => s + 1)}>Draw again</button>
          </div>
        </div>
        <div className="r out">
          <p>The same strategy on data it had not seen</p>
          <p className="big">{p.unseen.toFixed(2)}</p>
          <p className="small" style={{ marginTop: 20, maxWidth: "46ch" }}>
            Every line is random, so the true Sharpe ratio is always zero. With {n} {n === 1 ? "try" : "tries"}, luck alone
            produces a best backtest of {average[step].toFixed(1)} on average.{" "}
            <a href="/research/ai-agents-and-luck">See the study</a>
          </p>
        </div>
      </div>
    </div>
  );
}
