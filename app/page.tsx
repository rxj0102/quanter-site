import Evidence from "@/components/Evidence";
import LuckMachine from "@/components/LuckMachine";
import StrategyChart from "@/components/StrategyChart";
import { about, contact, contests, openSource, repoGroups, signals, studies } from "@/content/site";
import { topShare } from "@/lib/format";
import luck from "@/content/luck.json";
import { getResults, num, pct } from "@/lib/results";
import { strategyPoints } from "@/lib/strategy";

export const revalidate = 3600;

const COUNT = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

const main = studies.filter((s) => !s.minor);
const best = repoGroups.flatMap((g) => g.repos).filter((x) => x.best);
const maxT = Math.max(...signals.map((x) => x.t));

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
            <p>
              I also rank in the <a href="#competitions">top 10% of six contests</a> set by CFM, QRT and Crédit Agricole Assurances.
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

        <section id="competitions" aria-labelledby="comp-h">
          <div className="split open" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="l">
              <h2 id="comp-h">Competitions</h2>
              <p>Contests set by quant funds and an insurer, all entered on my own. These six are in the top 10% of their public leaderboards.</p>
            </div>
            <div className="r"><p>Where I rank</p></div>
          </div>
          {contests.map((c) => (
            <div className="split line" key={c.name}>
              <div className="l">
                <h3><a href="/competitions">{c.name}</a></h3>
                <p>{c.host}</p>
              </div>
              <div className="r">
                <span className="rank">{c.rank} <small>of {c.of}</small></span>
                <span>Top {topShare(c.rank, c.of)}</span>
              </div>
            </div>
          ))}
          <div className="after"><p className="soft">Read on December 31, 2026. <a href="/competitions">How each entry works, and what to be careful about</a></p></div>
        </section>

        <section id="strongest" aria-labelledby="sig-h">
          <div className="split open" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="l">
              <h2 id="sig-h">Strongest signals</h2>
              <p>The six clearest effects in my research, by t-statistic. I picked them from many tests, and the ones that failed are public too.</p>
            </div>
            <div className="r"><p>Strength of the evidence</p></div>
          </div>
          {signals.map((x) => (
            <div className="split line bars" key={x.claim}>
              <div className="l">
                <h3><a href={x.href}>{x.claim}</a></h3>
                <p>{x.detail}</p>
              </div>
              <div className="r">
                <i className="sbar" style={{ width: `calc((100% - 150px) * ${(x.t / maxT).toFixed(3)})` }} />
                <span className="tval">t = {x.t}</span>
              </div>
            </div>
          ))}
          <div className="after"><p className="soft">A strong effect is not always a profit. The S&amp;P 400 jump, for example, is over before anyone can trade the news.</p></div>
        </section>

        <section id="signals" aria-labelledby="live-h">
          <div className="split open keep" style={{ borderTop: "1px solid var(--rule)" }}>
            <div className="l">
              <h2 id="live-h">Tested in public, every day</h2>
              <p>
                A simple trend rule on {r?.meta.ticker ?? "SPY"} that runs every trading day on paper money. It is a plain rule, and
                the point is to test the process where anyone can watch it.
              </p>
              <p>
                A second one starts on January 1, 2027: the crypto pick from the highest return study, to see whether a huge past return repeats.
              </p>
              <p><a href="/live">See both records</a></p>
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
        <h2 className="h2">Best repositories</h2>
        <div className="more-list">
          {best.map((x) => (
            <div key={x.name}>
              <h3><a href={`https://github.com/rxj0102/${x.name}`}>{x.name}</a></h3>
              <p>{x.what}</p>
              <p style={{ color: "var(--ink)", fontWeight: 600 }}>{x.result}</p>
            </div>
          ))}
        </div>
        <p className="lede" style={{ marginTop: 32 }}>
          I also have fixes merged into {openSource.map((x, i) => <span key={x.project}>{i ? " and " : ""}<a href={x.href}>{x.project}</a></span>)}, two open source projects I do not own.
        </p>
        <p style={{ marginTop: 28 }}><a href="/code" className="btn">See all code</a></p>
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
