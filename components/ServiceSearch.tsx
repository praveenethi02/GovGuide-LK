import styles from "./ServiceDirectory.module.css";

type ServiceSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
  resultCount: number;
};

export default function ServiceSearch({ query, onQueryChange, resultCount }: ServiceSearchProps) {
  return (
    <div className={styles.searchArea}>
      <label className={styles.searchBox}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 5 5" />
        </svg>
        <span className={styles.visuallyHidden}>Search service categories and resources</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search services, topics or resources"
          autoComplete="off"
        />
        {query && (
          <button type="button" className={styles.clearSearch} onClick={() => onQueryChange("")}>
            Clear
          </button>
        )}
      </label>
      <p className={styles.resultCount} aria-live="polite">
        {query
          ? `${resultCount} ${resultCount === 1 ? "category" : "categories"} found`
          : "Search across categories and official resources"}
      </p>
    </div>
  );
}
