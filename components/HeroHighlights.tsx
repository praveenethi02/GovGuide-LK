"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./Hero.module.css";

const items = [
  ["services", "hero.highlight.services", "hero.highlight.servicesNote"],
  ["guides", "hero.highlight.guides", "hero.highlight.guidesNote"],
  ["links", "hero.highlight.links", "hero.highlight.linksNote"],
] as const;

function HighlightIcon({ name }: { name: string }) {
  if (name === "services") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
  if (name === "guides") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6C9 3 5 3 2 4v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2Zm0 0v15"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7m0-7L10 14M10 5H4v15h15v-6"/></svg>;
}

export default function HeroHighlights() {
  const { t } = useLanguage();
  return (
    <ul className={styles.highlights} aria-label={t("hero.eyebrow")}>
      {items.map(([icon, title, detail]) => (
        <li key={icon} className={styles.highlight}>
          <HighlightIcon name={icon}/>
          <span><strong>{t(title)}</strong><small>{t(detail)}</small></span>
        </li>
      ))}
    </ul>
  );
}
