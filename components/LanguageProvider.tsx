"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translate, type Language } from "../lib/translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setCurrentLanguage] = useState<Language>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("govguide-language");
    if (saved === "en" || saved === "si" || saved === "ta") { setCurrentLanguage(saved); document.documentElement.lang = saved; }
  }, []);

  function setLanguage(next: Language) {
    setCurrentLanguage(next);
    window.localStorage.setItem("govguide-language", next);
    document.documentElement.lang = next;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: (key) => translate(language, key) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}


