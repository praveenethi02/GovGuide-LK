import Link from "next/link";
import type { ServiceGuide } from "../lib/service-guides";
import styles from "./ServiceGuideDetails.module.css";

export default function ServiceGuideDetails({ guide }: { guide: ServiceGuide }) {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/#services">Services</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{guide.title}</span>
        </nav>

        <header className={styles.header}>
          <p className={styles.eyebrow}>{guide.category}</p>
          <h1>{guide.title}</h1>
          <p>{guide.summary}</p>
        </header>

        <div className={styles.columns}>
          <section className={styles.panel} aria-labelledby="before-heading">
            <p className={styles.eyebrow}>BEFORE YOU START</p>
            <h2 id="before-heading">Things to check</h2>
            <ul className={styles.checkList}>
              {guide.beforeYouStart.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section className={styles.panel} aria-labelledby="steps-heading">
            <p className={styles.eyebrow}>GENERAL PROCESS</p>
            <h2 id="steps-heading">Suggested steps</h2>
            <ol className={styles.steps}>
              {guide.steps.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>
              ))}
            </ol>
          </section>
        </div>

        <section className={styles.official} aria-labelledby="official-heading">
          <p className={styles.eyebrow}>OFFICIAL INFORMATION</p>
          <h2 id="official-heading">Check the current instructions</h2>
          <p>Requirements and processes can change. Confirm details with the responsible institution before applying.</p>
          <ul>
            {guide.resources.map((resource) => (
              <li key={resource.url}>
                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                  {resource.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <Link className={styles.backLink} href="/#services">← Back to service categories</Link>
      </div>
    </main>
  );
}
