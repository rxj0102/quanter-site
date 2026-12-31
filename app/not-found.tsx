export default function NotFound() {
  return (
    <main className="memo">
      <div className="eyebrow">404</div>
      <h1 className="memo-title">This page does not exist.</h1>
      <p className="memo-lead">The link may be old, or the study may have a new address.</p>
      <p style={{ marginTop: 28 }}>
        <a href="/#research" className="btn primary">See all studies</a>
      </p>
    </main>
  );
}
