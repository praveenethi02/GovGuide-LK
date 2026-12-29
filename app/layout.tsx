import type { Metadata } from "next";
import SiteHeader from "../components/SiteHeader";
import { LanguageProvider } from "../components/LanguageProvider";
import { getSiteUrl } from "../lib/site-url";
import "./globals.css";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "GovGuide LK | Sri Lanka Public Service Guide",
    template: "%s | GovGuide LK",
  },
  description: "Find information about Sri Lankan public services and follow links to official government institutions.",
  applicationName: "GovGuide LK",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "GovGuide LK",
    title: "GovGuide LK | Sri Lanka Public Service Guide",
    description: "Find information about Sri Lankan public services and follow links to official government institutions.",
    locale: "en_LK",
  },
  twitter: {
    card: "summary_large_image",
    title: "GovGuide LK | Sri Lanka Public Service Guide",
    description: "Find information about Sri Lankan public services and follow links to official government institutions.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <SiteHeader />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
