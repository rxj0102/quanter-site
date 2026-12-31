import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Evidence from "@/components/Evidence";
import { studies } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return studies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = studies.find((x) => x.slug === slug);
  if (!s) return {};
  const title = `${s.title} | Quanter`;
  return {
    title,
    description: s.short,
    openGraph: { title, description: s.short, type: "article", siteName: "Quanter", images: ["/og.png"] },
    twitter: { card: "summary_large_image", title, description: s.short, images: ["/og.png"] },
  };
}

const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export default async function StudyPage({ params }: Props) {
  const { slug } = await params;
  const i = studies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = studies[i];
  const next = studies[(i + 1) % studies.length];
  const prev = studies[(i - 1 + studies.length) % studies.length];
  const images = [...(s.figureSrc ? [{ src: s.figureSrc, caption: s.figure ?? s.title }] : []), ...(s.extraFigures ?? [])];

  const toc: [string, string][] = [["result", "Result"]];
  if (s.why) toc.push(["why", "Why I chose this"]);
  toc.push(["data", "Data"], ["method", "Method"]);
  if (s.tables || images.length) toc.push(["numbers", "The numbers"]);
  if (s.problems) toc.push(["problems", "Problems I ran into"]);
  toc.push(["limits", "Why this might be wrong"]);
  if (s.next) toc.push(["next", "What I would test next"]);
  toc.push(["rerun", "Run it yourself"]);

  return (
    <main id="main">
      <div className="sheet">
        <div className="split top">
          <div className="l">
            <a href="/#research">All studies</a>
            <h1>{s.title}</h1>
            <p className="q">{s.question}</p>
          </div>
          <div className="r">
            <p className="answer">{s.short}</p>
            <dl className="facts">
              <dt>Test</dt><dd>{s.span}</dd>
              <dt>Status</dt><dd>{s.status}</dd>
              <dt>Updated</dt><dd>{day(s.updated)}</dd>
              <dt>Code</dt><dd><a href={s.repoHref}>{s.repo}</a></dd>
            </dl>
          </div>
        </div>
      </div>

      <div className="doc" style={{ borderTop: "1.5px solid var(--ink)" }}>
        <nav className="toc" aria-label="On this page">
          {toc.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <div>
          <section id="result">
            <h2>Result</h2>
            <div className="prose"><p>{s.result}</p></div>
            <figure style={{ marginTop: 36 }}>
              <Evidence slug={s.slug} big />
              <figcaption className="cap">{s.chart}</figcaption>
            </figure>
          </section>
          {s.why ? <section id="why"><h2>Why I chose this</h2><div className="prose"><p>{s.why}</p></div></section> : null}
          <section id="data"><h2>Data</h2><div className="prose"><p>{s.data}</p></div></section>
          <section id="method"><h2>Method</h2><div className="prose"><p>{s.method}</p></div></section>
          {s.tables || images.length ? (
            <section id="numbers">
              <h2>The numbers</h2>
              {s.tables?.map((t) => (
                <figure key={t.caption}>
                  <div className="tw" tabIndex={0} role="region" aria-label={t.caption}>
                    <table>
                      <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                      <tbody>{t.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={t.head[k]}>{c}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  <figcaption className="cap">{t.caption}</figcaption>
                </figure>
              ))}
              {images.map((f) => (
                <figure key={f.src}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.src} alt={f.caption} loading="lazy" />
                  <figcaption className="cap">{f.caption}</figcaption>
                </figure>
              ))}
            </section>
          ) : null}
          {s.problems ? (
            <section id="problems" className="prose">
              <h2>Problems I ran into</h2>
              {s.problems.map((p) => <div key={p.title}><h3 style={{ marginTop: 28 }}>{p.title}</h3><p>{p.text}</p></div>)}
            </section>
          ) : null}
          <section id="limits" className="prose">
            <h2>Why this might be wrong</h2>
            <div className="warn"><p>{s.limit}</p></div>
          </section>
          {s.next ? (
            <section id="next" className="prose">
              <h2>What I would test next</h2>
              <ul>{s.next.map((n) => <li key={n}>{n}</li>)}</ul>
            </section>
          ) : null}
          <section id="rerun">
            <h2>Run it yourself</h2>
            <p>Clone <a href={s.repoHref}>{s.repo}</a>, then run this. The main entry point is {s.notebook}.</p>
            <pre><code>{s.command}</code></pre>
          </section>
          <nav className="pn" aria-label="More studies">
            <a href={`/research/${prev.slug}`}><span>Previous study</span>{prev.title}</a>
            <a href={`/research/${next.slug}`}><span>Next study</span>{next.title}</a>
          </nav>
        </div>
      </div>
    </main>
  );
}
