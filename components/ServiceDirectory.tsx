"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { filterServiceCategories } from "../lib/filter-service-categories";
import { serviceCategories, type ServiceCategory } from "../lib/service-categories";
import ServiceCard from "./ServiceCard";
import ServiceSearch from "./ServiceSearch";
import { useLanguage } from "./LanguageProvider";
import styles from "./ServiceDirectory.module.css";

const titleKeys: Record<string, string> = { identity:"service.identity", certificate:"service.certificate", transport:"service.transport", education:"service.education", tax:"service.tax", health:"service.health" };
const descriptionKeys: Record<string, string> = { identity:"service.identityDescription", certificate:"service.certificateDescription", transport:"service.transportDescription", education:"service.educationDescription", tax:"service.taxDescription", health:"service.healthDescription" };
const resourceKeys: Record<string, string> = { "national-identity-card":"service.nic", passport:"service.passport", "civil-certificates":"service.ebmd", "driving-licence":"service.dmt", "vehicle-registration":"service.dmt", "examination-results":"service.results", "taxpayer-registration":"service.ird", "public-health-information":"service.epid" };

export default function ServiceDirectory() {
  const [selected, setSelected] = useState<ServiceCategory | null>(null);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { t } = useLanguage();
  const localized = serviceCategories.map((category) => ({
    ...category,
    title: t(titleKeys[category.id]),
    description: t(descriptionKeys[category.id]),
    resources: category.resources.map((resource) => ({ ...resource, label: t(resourceKeys[resource.slug]) })),
  }));
  const filteredCategories = filterServiceCategories(localized, query);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  return (
    <section id="services" className={styles.directory} aria-labelledby="services-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>{t("directory.eyebrow")}</p>
          <h2 id="services-title">{t("directory.title")}</h2>
          <p>{t("directory.description")}</p>
        </div>
        <ServiceSearch query={query} onQueryChange={setQuery} resultCount={filteredCategories.length} />
        {filteredCategories.length > 0 ? (
          <div className={styles.grid}>{filteredCategories.map((category) =>
            <ServiceCard key={category.id} category={category} onSelect={setSelected} />)}</div>
        ) : <p className={styles.emptyState}>{t("directory.noResults")}</p>}
        <a className={styles.portalLink} href="https://www.gov.lk/government/eservices" target="_blank" rel="noopener noreferrer">{t("directory.browseAll")} ↗</a>
      </div>
      <dialog ref={dialogRef} className={styles.dialog} aria-labelledby="category-title" onClose={() => setSelected(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        {selected && <div className={styles.dialogContent}>
          <button type="button" className={styles.close} aria-label={t("nav.close")} onClick={() => dialogRef.current?.close()}>×</button>
          <p className={styles.eyebrow}>{t("directory.official")}</p>
          <h2 id="category-title">{t(titleKeys[selected.id])}</h2>
          <p>{t(descriptionKeys[selected.id])}</p>
          <ul className={styles.resourceList}>{selected.resources.map((resource) =>
            <li key={resource.url}><Link href={`/services/${resource.slug}`}>{t(resourceKeys[resource.slug])} →</Link></li>)}</ul>
          <p className={styles.note}>{t("directory.confirm")}</p>
        </div>}
      </dialog>
    </section>
  );
}
