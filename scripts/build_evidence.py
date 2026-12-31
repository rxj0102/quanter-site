"""Rebuild content/evidence.json, the data behind the study charts.

Every number comes from committed output of the study repositories. Point the script at local
clones of them:

    python scripts/build_evidence.py --alpha ../Alpha-Engine --vol ../options-vol-surface --sentinel ../sentinel --pipeline ../quanter-pipeline
"""
import argparse
import csv
import json
import pathlib

import numpy as np
import pandas as pd


def main():
    p = argparse.ArgumentParser()
    for name in ("alpha", "vol", "sentinel", "pipeline"):
        p.add_argument(f"--{name}", required=True, type=pathlib.Path)
    a = p.parse_args()

    # Alpha-Engine: growth of 1 above Treasury bills, after costs, at each quarter end.
    d = pd.read_csv(a.alpha / "results/daily_returns.csv", index_col=0, parse_dates=True)
    rf = pd.read_csv(a.alpha / "data/snapshot/rf.csv", index_col=0, parse_dates=True)["RF"]
    summary = json.loads((a.alpha / "results/metrics.json").read_text())["summary"]
    out = {}
    cols = {"equal": "1/N", "ml": "ML"}
    ex = d[list(cols.values())].sub(rf.reindex(d.index).fillna(0), axis=0)
    for k, c in cols.items():
        sharpe = ex[c].mean() / ex[c].std() * 252**0.5
        print(k, "Sharpe above cash", round(sharpe, 3), "repo", summary[c]["sharpe"])
        assert abs(sharpe - summary[c]["sharpe"]) < 0.005
    g = (1 + ex).cumprod().resample("QE").last()
    out["alpha"] = {
        "dates": [str(x.date())[:7] for x in g.index],
        **{k: [round(v, 3) for v in g[c]] for k, c in cols.items()},
    }

    # options-vol-surface: VIX minus the volatility of the next 21 returns, non-overlapping blocks.
    v = pd.read_csv(a.vol / "data/vix_spx.csv.gz", parse_dates=["date"]).set_index("date")
    r = np.log(v["spx"]).diff()
    m = json.loads((a.vol / "results/metrics.json").read_text())["vrp"]
    start = v.index.get_loc(pd.Timestamp(m["first_block"]))
    gaps = []
    for i in range(start, len(v) - 21, 21):
        rv = 100 * np.sqrt(252 * (r.iloc[i + 1 : i + 22] ** 2).mean())
        gaps.append([str(v.index[i].date())[:7], round(float(v["vix"].iloc[i] - rv), 2)])
    x = np.array([q[1] for q in gaps])
    print("blocks", len(x), "repo", m["n_blocks"], "| mean", x.mean().round(3), "repo", m["vrp_vol_points_mean"],
          "| share", (x > 0).mean().round(4), "repo", m["share_implied_above_realized"])
    assert len(x) == m["n_blocks"] and abs(x.mean() - m["vrp_vol_points_mean"]) < 0.02
    out["vix"] = gaps

    # sentinel: share of index member days with no price in the free source.
    with open(a.sentinel / "evidence/data_quality/data_quality_coverage_by_year.csv") as f:
        out["coverage"] = [[int(q["year"]), round(float(q["missing_frac"]), 4)] for q in csv.DictReader(f)]

    # quanter-pipeline: the highest return pick in crypto against Bitcoin, on unseen data.
    c = json.loads((a.pipeline / "studies/max_return/results.json").read_text())["crypto_main"]
    out["chase"] = {"dates": c["dates"][::2], "pick": c["return"]["growth"][::2], "btc": c["Bitcoin"]["growth"][::2]}

    dst = pathlib.Path(__file__).resolve().parents[1] / "content/evidence.json"
    dst.write_text(json.dumps(out, separators=(",", ":")) + "\n")
    print("wrote", dst, dst.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
