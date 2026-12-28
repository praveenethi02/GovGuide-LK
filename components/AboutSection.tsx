"use client";

import Image from "next/image";
import styles from "./AboutSection.module.css";
import { useLanguage } from "./LanguageProvider";

export default function AboutSection() {
  const { t } = useLanguage();
  const principles = ["about.point1", "about.point2", "about.point3"];
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.container}>
        <div className={styles.photoFrame}>
          <Image src="/images/service-desk.webp" alt={t("about.imageAlt")} fill sizes="(max-width: 760px) 100vw, 50vw" className={styles.photo} />
          <span className={styles.photoCaption}>{t("about.imageCaption")}</span>
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t("about.eyebrow")}</p>
          <h2 id="about-title">{t("about.title")}</h2>
          <p className={styles.intro}>{t("about.description")}</p>
          <ul className={styles.principles}>
            {principles.map((key) => <li key={key}><span aria-hidden="true">✓</span>{t(key)}</li>)}
          </ul>
          <a className={styles.button} href="#services">{t("about.button")} <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
