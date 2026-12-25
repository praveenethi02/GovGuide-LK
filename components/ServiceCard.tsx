import type { ServiceCategory } from "../lib/service-categories";
import ServiceIcon from "./ServiceIcon";
import styles from "./ServiceDirectory.module.css";

type ServiceCardProps = {
  category: ServiceCategory;
  onSelect: (category: ServiceCategory) => void;
};

export default function ServiceCard({ category, onSelect }: ServiceCardProps) {
  return (
    <button
      type="button"
      className={styles.card}
      onClick={() => onSelect(category)}
      aria-haspopup="dialog"
      aria-label={`${category.title} services. ${category.description}`}
    >
      <span className={styles.icon} data-category={category.id}><ServiceIcon name={category.id} /></span>
      <strong className={styles.cardTitle}>{category.title}</strong>
      <span className={styles.cardDescription}>{category.description}</span>
      <span className={styles.cardAction}>View services <span aria-hidden="true">→</span></span>
    </button>
  );
}
