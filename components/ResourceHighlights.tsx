"use client";

import { officialResources } from "../lib/official-resources";
import styles from "./ResourceHighlights.module.css";
import { useLanguage } from "./LanguageProvider";

const resourceKeys = [
  ["resources.certificates", "resources.certificatesDescription", "resources.category.civil"],
  ["resources.vehicles", "resources.vehiclesDescription", "resources.category.transport"],
  ["resources.examResults", "resources.examResultsDescription", "resources.category.education"],
  ["resources.taxServices", "resources.taxServicesDescription", "resources.category.tax"],
] as const;

export default function ResourceHighlights() {
  const { t } = useLanguage();
  return (
    <section id="guides" className={styles.section} aria-labelledby="resources-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <div><p className={styles.eyebrow}>{t("resources.eyebrow")}</p>
            <h2 id="resources-title">{t("resources.title")}</h2>
            <p>{t("resources.description")}</p></div>
          <a className={styles.allLink} href="https://www.gov.lk/government/eservices" target="_blank" rel="noopener noreferrer">
            {t("resources.all")} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className={styles.grid}>
          {officialResources.map((resource, index) => {
            const [titleKey, descriptionKey, categoryKey] = resourceKeys[index];
            return (
              <a key={resource.url} className={styles.card} href={resource.url} target="_blank" rel="noopener noreferrer">
                <span className={styles.category}>{t(categoryKey)}</span>
                <strong>{t(titleKey)}</strong>
                <span className={styles.description}>{t(descriptionKey)}</span>
                <span className={styles.visit}>{t("resources.visit")} <span aria-hidden="true">↗</span></span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
