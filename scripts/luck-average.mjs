// Average best backtest Sharpe ratio per dial position when every strategy is random.
// Run: node --experimental-strip-types scripts/luck-average.mjs
import { writeFileSync } from "node:fs";
import { drawPaths, STEPS } from "../lib/luck.ts";

const RUNS = 1000;
const sums = STEPS.map(() => 0);
for (let s = 0; s < RUNS; s++) {
  const paths = drawPaths(900001 + s, STEPS[STEPS.length - 1]);
  let best = -Infinity;
  let k = 0;
  paths.forEach((p, i) => {
    best = Math.max(best, p.seen);
    if (i + 1 === STEPS[k]) sums[k++] += best;
  });
}
const out = { runs: RUNS, steps: STEPS, average: sums.map((x) => Number((x / RUNS).toFixed(3))) };
writeFileSync(new URL("../content/luck.json", import.meta.url), JSON.stringify(out) + "\n");
console.log(out);
