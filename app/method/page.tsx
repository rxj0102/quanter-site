import type { Metadata } from "next";
import { corrections, processSteps, studies } from "@/content/site";

export const metadata: Metadata = {
  title: "Method and corrections | Quanter",
  description: "How each study is run, and the mistakes I found in my own work along the way.",
};

export default function Method() {
  return (
    <main id="main" className="page">
      <section className="plain">
        <h1>How I try not to fool myself</h1>
        <p className="lede">A strategy goes through these steps in this order. Much of the list comes from mistakes I made, and those are written down below it.</p>
        <ol className="steps">
          {processSteps.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
        </ol>
      </section>
      <section className="plain">
        <h2 className="h2">Mistakes I found in my own work</h2>
        <table className="txt" style={{ marginTop: 28 }}>
          <thead><tr><th>What I got wrong</th><th style={{ width: "32%" }}>What changed</th><th style={{ width: "26%" }}>Study</th></tr></thead>
          <tbody>
            {corrections.map((c) => (
              <tr key={c.slug}>
                <td>{c.wrong}</td><td><strong style={{ fontWeight: 600 }}>{c.fix}</strong></td>
                <td><a href={`/research/${c.slug}#problems`}>{studies.find((s) => s.slug === c.slug)?.title}</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
