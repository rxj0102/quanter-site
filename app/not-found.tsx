export default function NotFound() {
  return (
    <main id="main" className="page">
      <section className="plain">
        <h1>This page does not exist</h1>
        <p className="lede">The link may be old, or the study may have a new address.</p>
        <p style={{ marginTop: 28 }}><a href="/#research" className="btn">See all studies</a></p>
      </section>
    </main>
  );
}
