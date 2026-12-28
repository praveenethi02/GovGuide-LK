"use client";

import { languages } from "../lib/translations";
import { useLanguage } from "./LanguageProvider";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="language-switcher" role="group" aria-label={t("language.label")}>
      {languages.map((item) => (
        <button
          key={item.code}
          type="button"
          lang={item.code}
          aria-label={item.name}
          aria-pressed={language === item.code}
          className={language === item.code ? "language-option is-selected" : "language-option"}
          onClick={() => setLanguage(item.code)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

