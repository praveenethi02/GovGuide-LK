export default function Home() {
  return (
    <main id="home">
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
      <section id="about" className="content-section">
        <p className="eyebrow">ABOUT THE GUIDE</p>
        <h2>About GovGuide LK</h2>
        <p>An independent guide to help citizens find public service information in Sri Lanka.</p>
      </section>
      <section id="services" className="content-section">
        <p className="eyebrow">SERVICE DIRECTORY</p>
        <h2>Government Services</h2>
        <p>The category directory will be added in a future update.</p>
        <a href="https://www.gov.lk/government/eservices" target="_blank" rel="noopener noreferrer">
          Browse official online services ↗
        </a>
      </section>
      <section id="guides" className="content-section">
        <p className="eyebrow">GUIDES</p>
        <h2>Useful resources</h2>
        <ul>
          <li><a href="https://online.ebmd.rgd.gov.lk/" target="_blank" rel="noopener noreferrer">Birth, marriage and death certificates ↗</a></li>
          <li><a href="https://dmt.gov.lk/" target="_blank" rel="noopener noreferrer">Motor traffic services ↗</a></li>
          <li><a href="https://results.exams.gov.lk/home.htm" target="_blank" rel="noopener noreferrer">Examination results ↗</a></li>
        </ul>
      </section>
      <section id="help" className="content-section">
        <p className="eyebrow">HELP</p>
        <h2>Need assistance?</h2>
        <p>Visit the <a href="https://www.gov.lk/" target="_blank" rel="noopener noreferrer">government portal</a> to find official institutions and contacts.</p>
      </section>
    </main>
  );
}
