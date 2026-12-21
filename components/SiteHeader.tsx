import SiteLogo from "./SiteLogo";
import NavigationMenu from "./NavigationMenu";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="header-container utility-content">
          <span>Sri Lanka · Public Service Guide</span>
          <a href="https://www.gov.lk/" target="_blank" rel="noopener noreferrer">
            Government portal <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="header-container header-main">
        <SiteLogo />
        <NavigationMenu />
      </div>
    </header>
  );
}
