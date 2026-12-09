export default function NotFoundPage() {
  return (
    <section className="page-hero">
      <div className="container">
        <span className="section-label">404 · Page not found</span>
        <h1>This page isn’t here.</h1>
        <p className="home-scope">The address may be incorrect or the page may have moved.
          Explore our services or return to the homepage.</p>
        <div className="not-found-actions">
          <a className="btn-primary" href="/">Return home</a>
          <a className="btn-ghost" href="/services">Explore services</a>
        </div>
      </div>
    </section>
  );
}
