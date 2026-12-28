"use client";

import { useLanguage } from "./LanguageProvider";
import styles from "./ServiceDirectory.module.css";

type ServiceSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
  resultCount: number;
};

export default function ServiceSearch({ query, onQueryChange, resultCount }: ServiceSearchProps) {
  const { t } = useLanguage();
  return (
    <div className={styles.searchArea}>
      <label className={styles.searchBox}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
        <span className={styles.visuallyHidden}>{t("directory.searchLabel")}</span>
        <input type="search" value={query} onChange={(event) => onQueryChange(event.target.value)}
          placeholder={t("directory.searchPlaceholder")} autoComplete="off" />
        {query && <button type="button" className={styles.clearSearch} onClick={() => onQueryChange("")}>{t("directory.clear")}</button>}
      </label>
      <p className={styles.resultCount} aria-live="polite">
        {query ? `${resultCount} ${t(resultCount === 1 ? "directory.oneFound" : "directory.manyFound")}` : t("directory.searchHint")}
      </p>
    </div>
  );
}
