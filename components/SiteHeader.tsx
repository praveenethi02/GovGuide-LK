"use client";

import SiteLogo from "./SiteLogo";
import NavigationMenu from "./NavigationMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "./LanguageProvider";

export default function SiteHeader() {
  const { t } = useLanguage();
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="header-container utility-content">
          <span>{t("utility.tagline")}</span>
          <a href="https://www.gov.lk/" target="_blank" rel="noopener noreferrer">
            {t("utility.govPortal")} <span aria-hidden="true">↗</span>
          </a>
          <LanguageSwitcher />
        </div>
      </div>
      <div className="header-container header-main">
        <SiteLogo />
        <NavigationMenu />
      </div>
    </header>
  );
}
