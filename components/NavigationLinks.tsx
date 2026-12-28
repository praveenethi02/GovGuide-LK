"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export const navigationItems = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Guides", href: "/#guides" },
  { label: "Help", href: "/#help" },
];
const keys = ["nav.home", "nav.about", "nav.services", "nav.guides", "nav.help"];

export default function NavigationLinks({ activeHash, onNavigate }: {
  activeHash: string; onNavigate: (hash: string) => void;
}) {
  const { t } = useLanguage();
  return navigationItems.map(({ href }, index) => {
    const hash = href.slice(1);
    const active = activeHash === hash;
    return <Link key={href} href={href} className={active ? "nav-link is-active" : "nav-link"}
      aria-current={active ? "location" : undefined} onClick={() => onNavigate(hash)}>{t(keys[index])}</Link>;
  });
}
