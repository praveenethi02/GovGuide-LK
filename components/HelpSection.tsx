"use client";

import { useLanguage } from "./LanguageProvider";

export default function HelpSection() {
  const { t } = useLanguage();
  return (
    <section id="help" className="content-section">
      <p className="eyebrow">{t("help.eyebrow")}</p>
      <h2>{t("help.title")}</h2>
      <p>{t("help.description")} <a href="https://www.gov.lk/" target="_blank" rel="noopener noreferrer">gov.lk ↗</a></p>
    </section>
  );
}
