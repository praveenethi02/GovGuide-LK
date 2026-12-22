import styles from "./Hero.module.css";

const highlights = [
  { title: "Services", detail: "Browse topics", icon: "services" },
  { title: "Guides", detail: "Explore resources", icon: "guides" },
  { title: "Official links", detail: "Visit institutions", icon: "links" },
];

function HighlightIcon({ name }: { name: string }) {
  if (name === "services") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>;
  }
  if (name === "guides") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6C9 3 5 3 2 4v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2Zm0 0v15" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h7v7m0-7L10 14M10 5H4v15h15v-6" /></svg>;
}

export default function HeroHighlights() {
  return (
    <ul className={styles.highlights} aria-label="Explore GovGuide LK">
      {highlights.map(({ title, detail, icon }) => (
        <li key={title} className={styles.highlight}>
          <HighlightIcon name={icon} />
          <span><strong>{title}</strong><small>{detail}</small></span>
        </li>
      ))}
    </ul>
  );
}
