"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./Hero.module.css";

export default function HeroActions() {
  const { t } = useLanguage();
  return (
    <div className={styles.actions}>
      <a href="#services" className={styles.primary}>{t("hero.browse")}</a>
      <a href="#guides" className={styles.secondary}>{t("hero.guides")}</a>
    </div>
  );
}
