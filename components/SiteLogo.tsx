import Link from "next/link";

export default function SiteLogo() {
  return (
    <Link href="/" className="site-logo" aria-label="GovGuide LK home">
      <svg className="logo-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M5 17 24 5l19 12H5Z" />
        <path d="M8 21h32M10 39h28M6 43h36M13 24v12m8-12v12m6-12v12m8-12v12" />
        <circle cx="24" cy="13" r="2" />
      </svg>
      <span className="logo-wordmark">
        <strong>GovGuide <span>LK</span></strong>
        <small>SRI LANKA SERVICE GUIDE</small>
      </span>
    </Link>
  );
}
