import Evidence from "@/components/Evidence";
import LuckMachine from "@/components/LuckMachine";
import StrategyChart from "@/components/StrategyChart";
import { about, contact, smaller, studies } from "@/content/site";
import luck from "@/content/luck.json";
import { getResults, num, pct } from "@/lib/results";
import { strategyPoints } from "@/lib/strategy";

export const revalidate = 3600;

const COUNT = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

const main = studies.filter((s) => !s.minor);
const more = studies.filter((s) => s.minor);

export default async function Home() {
  const r = await getResults();
  const oos = r?.segments.out_of_sample;
  const hold = r?.benchmark?.segments.out_of_sample;

  return (
    <main id="main">
      <div className="sheet">
        <div className="split hero">
          <div className="l">
            <h1>When can you trust a backtest?</h1>
            <p>
              Try enough strategies and one of them will look brilliant by luck. This site is my answer to that problem:{" "}
              {COUNT[main.length].toLowerCase()} studies of trading and risk models, each with the test it had to survive.
            </p>
          </div>
          <div className="r">
            <p>
              Left of the line is the data a strategy was chosen on. Right of the line is data it had never seen. Try it with
              strategies that have no skill at all.
            </p>
          </div>
        </div>
        <LuckMachine average={luck.average} />

        <section id="research" aria-labelledby="studies-h">
          <div className="split open">
            <div className="l">
              <h2 id="studies-h">{COUNT[main.length] ?? main.length} studies</h2>
              <p>Why I asked the question, what broke along the way, and what I would test next are on each page. All of the code and data is public.</p>
            </div>
            <div className="r"><p>What the test showed</p></div>
          </div>
          {main.map((s) => (
            <article className="split study" key={s.slug}>
              <div className="l">
                <h3><a href={`/research/${s.slug}`}>{s.title}</a></h3>
                <p className="q">{s.question}</p>
                <div className="links">
                  <a href={`/research/${s.slug}`} aria-label={`Read the study: ${s.title}`}>Read the study</a>
                  <a href={s.repoHref} aria-label={`Code for ${s.title}`}>Code</a>
                  {s.status === "In progress" ? <span className="soft">Still in progress</span> : null}
                </div>
              </div>
              <div className="r">
                <p className="verdict">{s.short}</p>
                <Evidence slug={s.slug} />
              </div>
            </article>
          ))}
        </section>

        <section id="signals" aria-labelledby="live-h">
          <div className="split open keep" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="l">
              <h2 id="live-h">One strategy, tested in public</h2>
              <p>
                A simple trend rule on {r?.meta.ticker ?? "SPY"} that runs every trading day on paper money. It is a plain rule, and
                the point is to test the process where anyone can watch it.
              </p>
              <p><a href="/live">See the full record</a></p>
            </div>
            <div className="r">
              {oos && hold ? (
                <div style={{ width: "100%" }}>
                  <p className="verdict">
                    {(oos.sharpe_excess ?? 0) < (hold.sharpe_excess ?? 0)
                      ? "It falls less than the market, but it has not beaten it."
                      : "It has beaten the market for the risk it takes, so far."}
                  </p>
                  <table>
                    <thead><tr><th>On test data</th><th>Strategy</th><th>Holding {r!.meta.ticker}</th></tr></thead>
                    <tbody>
                      <tr><td>Return a year</td><td>{pct(oos.ann_return)}</td><td>{pct(hold.ann_return)}</td></tr>
                      <tr><td>Sharpe above cash</td><td>{num(oos.sharpe_excess)}</td><td>{num(hold.sharpe_excess)}</td></tr>
                      <tr><td>Worst fall</td><td>{pct(oos.max_drawdown)}</td><td>{pct(hold.max_drawdown)}</td></tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>The daily results could not be loaded. They are also in the quanter-pipeline repository on GitHub.</p>
              )}
            </div>
          </div>
          {r ? (
            <div className="full" style={{ paddingTop: 12, paddingBottom: 72 }}>
              <StrategyChart points={strategyPoints(r)} ticker={r.meta.ticker} />
            </div>
          ) : null}
        </section>
      </div>

      <section id="tools" className="plain" style={{ borderTop: "1.5px solid var(--ink)" }}>
        <h2 className="h2">More work</h2>
        <div className="more-list">
          {more.map((s) => (
            <div key={s.slug}>
              <h3><a href={`/research/${s.slug}`}>{s.title}</a></h3>
              <p>{s.short}</p>
            </div>
          ))}
          {smaller.map((x) => (
            <div key={x.title}>
              <h3><a href={x.href}>{x.title}</a></h3>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="plain">
        <div className="about">
          <div>
            <h2 className="h2">Raj Jadhav</h2>
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="contact">
            <li><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><span>LinkedIn</span><a href={contact.linkedin}>rajvardhan-jadhav</a></li>
            <li><span>GitHub</span><a href={contact.github.href}>rxj0102</a></li>
            <li><span>Portfolio</span><a href={contact.portfolio}>{contact.portfolio.replace("https://", "")}</a></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
