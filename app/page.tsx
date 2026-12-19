export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO GOVGUIDE LK</p>
          <h1>
            Public services.
            <br />
            Clear guidance.
            <br />
            <span>For everyone.</span>
          </h1>
          <p className="hero-description">
            Explore Sri Lanka&apos;s government services in one place.
          </p>
          <a href="#services" className="hero-button">Browse services</a>
        </div>
      </section>
      <section id="services">
        <h2>Government Services</h2>
        <p>Service directory coming soon.</p>
      </section>
    </main>
  );
}

