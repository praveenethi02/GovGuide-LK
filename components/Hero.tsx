"use client";

import Image from "next/image";
import HeroActions from "./HeroActions";
import HeroHighlights from "./HeroHighlights";
import styles from "./Hero.module.css";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.visual} aria-hidden="true">
        <Image src="/images/civic-landscape.webp" alt="" fill sizes="100vw" preload className={styles.image} />
        <span className={styles.caption}>{t("hero.illustration")}</span>
      </div>
      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{t("hero.eyebrow")}</p>
          <h1 id="hero-title" className={styles.title}>
            {t("hero.line1")}<br />{t("hero.line2")}<br /><span>{t("hero.line3")}</span>
          </h1>
          <p className={styles.description}>{t("hero.description")}</p>
          <HeroActions />
          <HeroHighlights />
        </div>
      </div>
    </section>
  );
}
