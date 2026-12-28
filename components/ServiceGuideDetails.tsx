"use client";

import Link from "next/link";
import type { ServiceGuide } from "../lib/service-guides";
import { useLanguage } from "./LanguageProvider";
import styles from "./ServiceGuideDetails.module.css";

export default function ServiceGuideDetails({ guide }: { guide: ServiceGuide }) {
  const { t } = useLanguage();
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label={t("guide.breadcrumb")}>
          <Link href="/">{t("guide.home")}</Link><span aria-hidden="true">/</span>
          <Link href="/#services">{t("guide.services")}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{guide.title}</span>
        </nav>
        <header className={styles.header}>
          <p className={styles.eyebrow}>{guide.category}</p><h1>{guide.title}</h1><p>{guide.summary}</p>
        </header>
        <div className={styles.columns}>
          <section className={styles.panel} aria-labelledby="before-heading">
            <p className={styles.eyebrow}>{t("guide.before")}</p>
            <h2 id="before-heading">{t("guide.checks")}</h2>
            <ul className={styles.checkList}>{guide.beforeYouStart.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className={styles.panel} aria-labelledby="steps-heading">
            <p className={styles.eyebrow}>{t("guide.process")}</p>
            <h2 id="steps-heading">{t("guide.steps")}</h2>
            <ol className={styles.steps}>{guide.steps.map((step, index) =>
              <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol>
          </section>
        </div>
        <section className={styles.official} aria-labelledby="official-heading">
          <p className={styles.eyebrow}>{t("guide.official")}</p>
          <h2 id="official-heading">{t("guide.current")}</h2>
          <p>{t("guide.currentNote")}</p>
          <ul>{guide.resources.map((resource) => <li key={resource.url}>
            <a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.label} <span aria-hidden="true">↗</span></a>
          </li>)}</ul>
        </section>
        <Link className={styles.backLink} href="/#services">← {t("guide.back")}</Link>
      </div>
    </main>
  );
}
