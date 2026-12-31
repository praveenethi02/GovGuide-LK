"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { translate, type Language } from "../lib/translations";

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: string) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => { listeners.delete(listener); window.removeEventListener("storage", listener); };
}

function getLanguage(): Language {
  const saved = window.localStorage.getItem("govguide-language");
  return saved === "si" || saved === "ta" ? saved : "en";
}

function getServerLanguage(): Language { return "en"; }

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getLanguage, getServerLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  function setLanguage(next: Language) {
    window.localStorage.setItem("govguide-language", next);
    document.documentElement.lang = next;
    listeners.forEach((listener) => listener());
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t: (key) => translate(language, key) }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
