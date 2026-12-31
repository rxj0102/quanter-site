import type { Metadata } from "next";
import { contests, otherContests, RANKED_ON } from "@/content/site";
import { longDate, topShare } from "@/lib/format";

export const metadata: Metadata = {
  title: "Competitions | Quanter",
  description: "Six top 10% places in contests set by CFM, QRT and Crédit Agricole Assurances, with how each entry works and what to be careful about.",
};

export default function Competitions() {
  return (
    <main id="main" className="page">
      <section className="plain">
        <h1>Competitions</h1>
        <p className="lede">
          I have entered nine contests on Challenge Data, the ENS platform in Paris where companies post real problems, all of them on my own. Six are in the top 10%. The ranks were read from the public leaderboards on {longDate(RANKED_ON)}, and
          final places can move when the private scores come out.
        </p>
      </section>
      <section className="plain" style={{ paddingTop: 48 }}>
        {contests.map((c) => (
          <article className="contest" key={c.name}>
            <div>
              <div className="rank">{c.rank} <small>of {c.of}</small></div>
              <p className="soft" style={{ marginTop: 8 }}>Top {topShare(c.rank, c.of)}</p>
            </div>
            <div>
              <h2>{c.name}</h2>
              <p className="soft">{c.host}. {c.score}.</p>
              <p>{c.task} {c.how}</p>
              <p><a href={c.href}>See the challenge</a></p>
            </div>
          </article>
        ))}
      </section>
      <section className="plain">
        <h2 className="h2">Also running</h2>
        <div className="more-list">
          {otherContests.map((x) => (
            <div key={x.name}><h3><a href={x.href}>{x.name}</a></h3><p>{x.text}</p></div>
          ))}
        </div>
      </section>
      <section className="plain">
        <h2 className="h2">What contests taught me</h2>
        <div className="more-list">
          <div><h3>A leaderboard is not a market</h3><p>Two of my best places came from structure in the data set that a real desk would never have. I say so on each entry, because the skill it shows is reading data closely, not predicting prices.</p></div>
          <div><h3>My own test can lie</h3><p>On the stock guessing contest, a network that did better in my own test did worse on the site. The test period had changed, and my check came from the wrong period.</p></div>
          <div><h3>The goal sets the risk</h3><p>When only return counts, big bets make sense. I measured what that does to real savings in <a href="/research/highest-return">a separate study</a>.</p></div>
        </div>
      </section>
    </main>
  );
}
