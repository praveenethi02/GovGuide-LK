import styles from "./Hero.module.css";

export default function HeroActions() {
  return (
    <div className={styles.actions}>
      <a href="#services" className={styles.primary}>Browse services</a>
      <a href="#guides" className={styles.secondary}>Explore guides</a>
    </div>
  );
}
