import { officialResources } from "../lib/official-resources";
import styles from "./ResourceHighlights.module.css";

export default function ResourceHighlights() {
  return (
    <section id="guides" className={styles.section} aria-labelledby="resources-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>OFFICIAL RESOURCES</p>
            <h2 id="resources-title">Useful services, in one place</h2>
            <p>Open a government institution&apos;s website for current information and requirements.</p>
          </div>
          <a className={styles.allLink} href="https://www.gov.lk/government/eservices" target="_blank" rel="noopener noreferrer">View government directory <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.grid}>
          {officialResources.map((resource) => (
            <a key={resource.url} className={styles.card} href={resource.url} target="_blank" rel="noopener noreferrer">
              <span className={styles.category}>{resource.category}</span>
              <strong>{resource.title}</strong>
              <span className={styles.description}>{resource.description}</span>
              <span className={styles.visit}>Visit official resource <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
