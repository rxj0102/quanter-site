import type { Metadata } from "next";
import { GITHUB, openSource, repoGroups, smaller, studies } from "@/content/site";

export const metadata: Metadata = {
  title: "Code | Quanter",
  description: "The repositories behind the research: engines in C++, risk models, signals and finance models, each with its main result.",
};

export default function Code() {
  return (
    <main id="main" className="page">
      <section className="plain">
        <h1>Code</h1>
        <p className="lede">Every study on this site can be rerun. These are the repositories worth opening first, with the one result each is about.</p>
      </section>
      <section className="plain" style={{ paddingTop: 56 }}>
        <h2 className="h2" style={{ fontSize: 32 }}>Merged into other projects</h2>
        <div className="more-list">
          {openSource.map((x) => (
            <div key={x.project}><h3><a href={x.href}>{x.project}</a></h3><p>{x.about}. {x.fix}</p></div>
          ))}
        </div>
      </section>
      {repoGroups.map((g) => (
        <section className="plain" key={g.title} style={{ paddingTop: 56 }}>
          <h2 className="h2" style={{ fontSize: 32 }}>{g.title}</h2>
          <table className="txt repos">
            <thead><tr><th style={{ width: "24%" }}>Repository</th><th>What it does</th><th style={{ width: "27%" }}>Main result</th><th style={{ width: "11%" }}>Language</th></tr></thead>
            <tbody>
              {g.repos.map((x) => (
                <tr key={x.name}>
                  <td><a href={`${GITHUB}/${x.name}`}>{x.name}</a></td><td style={{ paddingRight: 24 }}>{x.what}</td>
                  <td><strong style={{ fontWeight: 600 }}>{x.result}</strong></td><td className="soft">{x.lang}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <section className="plain">
        <h2 className="h2" style={{ fontSize: 32 }}>Smaller projects and earlier studies</h2>
        <div className="more-list">
          {studies.filter((s) => s.minor).map((s) => (
            <div key={s.slug}><h3><a href={`/research/${s.slug}`}>{s.title}</a></h3><p>{s.short}</p></div>
          ))}
          {smaller.map((x) => (
            <div key={x.title}><h3><a href={x.href}>{x.title}</a></h3><p>{x.text}</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}
