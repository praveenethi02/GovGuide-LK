"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { filterServiceCategories } from "../lib/filter-service-categories";
import { serviceCategories, type ServiceCategory } from "../lib/service-categories";
import ServiceCard from "./ServiceCard";
import ServiceSearch from "./ServiceSearch";
import styles from "./ServiceDirectory.module.css";

export default function ServiceDirectory() {
  const [selected, setSelected] = useState<ServiceCategory | null>(null);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filteredCategories = filterServiceCategories(serviceCategories, query);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  function openCategory(category: ServiceCategory) {
    setSelected(category);
  }

  return (
    <section id="services" className={styles.directory} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>SERVICE DIRECTORY</p>
          <h2 id="services-title">Explore government services</h2>
          <p>Choose a category to find official information and resources.</p>
        </div>
        <ServiceSearch query={query} onQueryChange={setQuery} resultCount={filteredCategories.length} />
        {filteredCategories.length > 0 ? (
          <div className={styles.grid}>
            {filteredCategories.map((category) => (
              <ServiceCard key={category.id} category={category} onSelect={openCategory} />
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>No matching services. Try another keyword.</p>
        )}
        <a className={styles.portalLink} href="https://www.gov.lk/government/eservices" target="_blank" rel="noopener noreferrer">
          Browse all official online services ↗
        </a>
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="category-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {selected && (
          <div className={styles.dialogContent}>
            <button type="button" className={styles.close} aria-label="Close category" onClick={() => dialogRef.current?.close()}>×</button>
            <p className={styles.eyebrow}>OFFICIAL RESOURCES</p>
            <h2 id="category-title">{selected.title}</h2>
            <p>{selected.description}</p>
            <ul className={styles.resourceList}>
              {selected.resources.map((resource) => (
                <li key={resource.url}>
                  <Link href={`/services/${resource.slug}`}>{resource.label} <span aria-hidden="true">→</span></Link>
                </li>
              ))}
            </ul>
            <p className={styles.note}>Choose a service for a step-by-step overview. Confirm current requirements with the responsible institution.</p>
          </div>
        )}
      </dialog>
    </section>
  );
}

