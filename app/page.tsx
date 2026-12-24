import AboutSection from "../components/AboutSection";
import Hero from "../components/Hero";
import ResourceHighlights from "../components/ResourceHighlights";
import ServiceDirectory from "../components/ServiceDirectory";

export default function Home() {
  return (
    <main id="home">
      <Hero />
      <AboutSection />
      <ServiceDirectory />
      <ResourceHighlights />
      <section id="help" className="content-section">
        <p className="eyebrow">HELP</p>
        <h2>Need assistance?</h2>
        <p>Visit the <a href="https://www.gov.lk/" target="_blank" rel="noopener noreferrer">government portal</a> to find official institutions and contacts.</p>
      </section>
    </main>
  );
}
