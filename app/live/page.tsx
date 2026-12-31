import type { Metadata } from "next";
import StrategyChart from "@/components/StrategyChart";
import { FLAG_LABEL, getResults, MIN_ANNUALIZE_DAYS, num, pct, segmentTotalReturn, type Results, type Segment } from "@/lib/results";
import { getCryptoPaper, type CryptoPaper } from "@/lib/crypto";
import { strategyPoints } from "@/lib/strategy";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Live strategies | Quanter",
  description: "Two strategies on paper money, updated automatically and shown against simply holding the market.",
};

const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const NAMES: [Segment, string][] = [
  ["in_sample", "Built on"],
  ["out_of_sample", "Tested on"],
  ["paper", "Paper trading"],
];

function Record_({ r }: { r: Results }) {
  return (
    <div className="tw" tabIndex={0} role="region" aria-label="Results by period">
      <table>
        <thead>
          <tr><th>Period</th><th>Days</th><th>Total return</th><th>Return a year</th><th>Volatility</th><th>Sharpe above cash</th><th>Worst fall</th></tr>
        </thead>
        <tbody>
          {NAMES.flatMap(([k, name]) => {
            const x = r.segments[k];
            const h = r.benchmark?.segments[k];
            const short = x.days < MIN_ANNUALIZE_DAYS;
            const a = (v: string) => (short ? "too short" : v);
            return [
              <tr key={k}>
                <td><strong>{name}</strong>{x.start && x.end ? <span className="soft">, {x.start.slice(0, 7)} to {x.end.slice(0, 7)}</span> : null}</td>
                <td>{x.days.toLocaleString("en-US")}</td><td>{pct(segmentTotalReturn(r, k))}</td><td>{a(pct(x.ann_return))}</td>
                <td>{a(pct(x.ann_vol))}</td><td>{a(num(x.sharpe_excess))}</td><td>{pct(x.max_drawdown)}</td>
              </tr>,
              ...(h ? [
                <tr key={`${k}h`} className="hold">
                  <td>Holding {r.meta.ticker}</td><td>{h.days.toLocaleString("en-US")}</td><td>{pct(h.total_return)}</td><td>{a(pct(h.ann_return))}</td>
                  <td>{a(pct(h.ann_vol))}</td><td>{a(num(h.sharpe_excess))}</td><td>{pct(h.max_drawdown)}</td>
                </tr>,
              ] : []),
            ];
          })}
        </tbody>
      </table>
    </div>
  );
}

function Crypto({ c }: { c: CryptoPaper }) {
  const names = Object.entries(c.holdings).sort((a, b) => b[1] - a[1]);
  const last = c.growth.length - 1;
  return (
    <>
      <table className="txt" style={{ marginTop: 28 }}>
        <tbody>
          <tr><td style={{ width: "20%" }}>First trade</td><td style={{ width: "28%", paddingLeft: 0 }}><strong>{day(c.first_trade)}</strong></td><td className="soft" style={{ paddingLeft: 0 }}>Nothing before this date counts, and past rows of the log are never changed.</td></tr>
          <tr>
            <td>Return so far</td>
            <td style={{ paddingLeft: 0 }}><strong>{last >= 0 ? `${pct(c.growth[last] - 1)} in ${c.days} ${c.days === 1 ? "day" : "days"}` : "Not started"}</strong></td>
            <td className="soft" style={{ paddingLeft: 0 }}>{last >= 0 ? `Bitcoin over the same days: ${pct(c.btc[last] - 1)}. Deepest fall so far: ${pct(c.worst_fall ?? 0)}.` : "The first result appears the day after the first trade."}</td>
          </tr>
          <tr>
            <td>Holding now</td>
            <td style={{ paddingLeft: 0 }}><strong>{c.days === 0 ? "Nothing yet" : names.length ? names.map(([n]) => n.replace("USDT", "")).join(", ") : "Cash"}</strong></td>
            <td className="soft" style={{ paddingLeft: 0 }}>{c.days > 0 && !names.length ? "Bitcoin is below its 100-day average, so the rule stays out." : "Equal amounts at each weekly trade."} Next trade: {day(c.next_trade)}.</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}

export default async function Live() {
  const [r, crypto] = await Promise.all([getResults(), getCryptoPaper()]);
  if (!r)
    return (
      <main id="main" className="page">
        <section className="plain">
          <h1>The daily results could not be loaded</h1>
          <p className="lede">The page reads them from the pipeline repository. Try again in a few minutes, or <a href="https://github.com/rxj0102/quanter-pipeline">open the repository</a>.</p>
        </section>
      </main>
    );

  const a = r.meta.assumptions;
  const s = r.summary;
  const stop = s.drawdown_stop;
  const decay = s.decay;
  const paper = segmentTotalReturn(r, "paper");
  const hold = r.benchmark?.segments.paper.total_return;

  const trend = a.trend_window ?? 200;
  const now: [string, string, string][] = [
    ["Latest signal", s.regime === "risk-off" ? "Out of the market" : "In the market", `The rule holds ${r.meta.ticker} only while its price is above its ${trend}-day average. A new signal takes effect the next trading day.`],
    ["Drawdown stop", stop ? (stop.active ? "Engaged" : "Ready") : "Not reported", stop ? `Closes the position after a fall of ${pct(stop.threshold, 0)} from the peak and waits ${stop.cooldown_days} trading days. It has triggered ${stop.trigger_count === 0 ? "zero" : stop.trigger_count} times since 2010.` : ""],
    ["Decay check", decay?.status === "review" ? "Under review" : decay?.status === "within_range" ? "Within the tested range" : "Too early to say",
      decay?.status === "review" ? decay.flags.map((f) => FLAG_LABEL[f] ?? f).join("; ") : `Compares the last ${decay?.window ?? 126} trading days with every stretch of that length in the test period.`],
    ["One-day risk", pct(s.var_95_1d, 2), `The loss that should be exceeded on about 1 day in 20. On those days the average loss has been ${pct(s.cvar_95_1d, 2)}.`],
  ];

  return (
    <main id="main" className="page">
      {r.meta.synthetic ? <p className="plain">This data is synthetic and exists only to test the page.</p> : null}
      <section className="plain">
        <h1>Tested in public, every day</h1>
        <p className="lede">
          Two strategies run on paper money. One is <a href="#crypto">built for the highest return</a> and starts on January 1, 2027. The other, below, is built to fall less than the market. It holds {r.meta.ticker} while the price is above its {a.trend_window ?? 200}-day average, sizes the position to {pct(a.target_vol, 0)} volatility a year, and moves to cash when the price falls below. It has traded on paper since {day(a.paper_start)}. Every
          number here is updated after the market closes and none is typed by hand.
        </p>
      </section>

      <section className="plain" style={{ paddingTop: 48 }}>
        <StrategyChart points={strategyPoints(r, 260)} ticker={r.meta.ticker} ranges height={440} />
        <p className="cap">Growth of 1 after costs, on a log scale. The dotted line is the start of paper trading. Move across the chart to read any date.</p>
      </section>

      <section className="plain" id="record">
        <h2 className="h2">The record</h2>
        <p className="lede">
          In {s.paper_days} days of paper trading the strategy returned {pct(paper)}{hold != null ? `, against ${pct(hold)} for holding ${r.meta.ticker}` : ""}. That is far too short to judge it either way, so
          annual figures stay hidden until there are {MIN_ANNUALIZE_DAYS} days.
        </p>
        <div style={{ marginTop: 32 }}><Record_ r={r} /></div>
        <p className="cap">Sharpe ratios are measured above the 3-month Treasury bill. Holding {r.meta.ticker} is shown without trading costs.</p>
      </section>

      <section className="plain">
        <h2 className="h2">Where it stands on {day(r.meta.last_data_date)}</h2>
        <table className="txt" style={{ marginTop: 28 }}>
          <tbody>
            {now.map(([k, v, why]) => (
              <tr key={k}><td style={{ width: "20%" }}>{k}</td><td style={{ width: "28%", paddingLeft: 0 }}><strong>{v}</strong></td><td className="soft" style={{ paddingLeft: 0 }}>{why}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="plain">
        <h2 className="h2">What these numbers assume</h2>
        <div className="more-list">
          <div><h3>Costs</h3><p>{a.cost_bps} basis points for every unit traded. Trades fill at the daily close, with no other slippage.</p></div>
          <div><h3>Exposure</h3><p>Never more than {a.max_leverage === 1 ? "the full account, so no borrowing" : `${a.max_leverage} times the account`}.</p></div>
          <div><h3>Number of tries</h3><p>One. The rule and its settings have not changed since the first commit, so there is no luck to subtract for picking the best of many.</p></div>
          <div><h3>History</h3><p>The paper trading log only gains rows, and <a href="https://github.com/rxj0102/quanter-pipeline/commits/main/site_data/paper_log.csv">every change to it is public</a>.</p></div>
        </div>
      </section>

      {crypto ? (
        <section className="plain" id="crypto">
          <h2 className="h2">The highest return pick, in crypto</h2>
          <p className="lede">
            Every week it buys the five coins that rose the most over two weeks, out of the 50 most traded, and sits in cash while Bitcoin is below its 100-day average. In my <a href="/research/highest-return">highest return study</a> this rule made 30 times its
            money in 2021 and then lost 81% of it. I expect it to be wild, and I do not know if it will make money.
          </p>
          <Crypto c={crypto} />
          <p className="cap">
            Costs are 10 basis points per unit traded. <a href="https://github.com/rxj0102/quanter-pipeline/blob/main/quanter/crypto_paper.py">Read the code</a>
          </p>
        </section>
      ) : null}
    </main>
  );
}
