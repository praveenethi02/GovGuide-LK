"use client";

import type { ServiceCategory } from "../lib/service-categories";
import ServiceIcon from "./ServiceIcon";
import { useLanguage } from "./LanguageProvider";
import styles from "./ServiceDirectory.module.css";

type Props = { category: ServiceCategory; onSelect: (category: ServiceCategory) => void };
const titles: Record<string, string> = { identity:"service.identity", certificate:"service.certificate", transport:"service.transport", education:"service.education", tax:"service.tax", health:"service.health" };
const descriptions: Record<string, string> = { identity:"service.identityDescription", certificate:"service.certificateDescription", transport:"service.transportDescription", education:"service.educationDescription", tax:"service.taxDescription", health:"service.healthDescription" };

export default function ServiceCard({ category, onSelect }: Props) {
  const { t } = useLanguage();
  return (
    <button type="button" className={styles.card} onClick={() => onSelect(category)} aria-haspopup="dialog"
      aria-label={`${t(titles[category.id])} services. ${t(descriptions[category.id])}`}>
      <span className={styles.icon} data-category={category.id}><ServiceIcon name={category.id} /></span>
      <strong className={styles.cardTitle}>{t(titles[category.id])}</strong>
      <span className={styles.cardDescription}>{t(descriptions[category.id])}</span>
      <span className={styles.cardAction}>{t("directory.view")} <span aria-hidden="true">→</span></span>
    </button>
  );
}
