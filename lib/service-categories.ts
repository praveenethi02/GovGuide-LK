export type ServiceIconName = "identity" | "certificate" | "transport" | "education" | "tax" | "health";

export type ServiceCategory = {
  id: ServiceIconName;
  title: string;
  description: string;
  resources: { label: string; url: string; slug: string }[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "identity",
    title: "Identity & travel",
    description: "Find information on national identity cards and passports.",
    resources: [
      { label: "National identity cards — DRP", url: "https://drp.gov.lk/en/normal.php", slug: "national-identity-card" },
      { label: "Passport information — Immigration", url: "https://immigration.gov.lk/pages_e.php?id=8", slug: "passport" },
    ],
  },
  {
    id: "certificate",
    title: "Civil certificates",
    description: "Explore birth, marriage and death certificate services.",
    resources: [
      { label: "eBMD certificate portal", url: "https://online.ebmd.rgd.gov.lk/", slug: "civil-certificates" },
    ],
  },
  {
    id: "transport",
    title: "Transport",
    description: "Explore driving licences and vehicle registration.",
    resources: [
      { label: "Department of Motor Traffic", url: "https://dmt.gov.lk/", slug: "driving-licence" },
    ],
  },
  {
    id: "education",
    title: "Education",
    description: "Find examination results from the official department.",
    resources: [
      { label: "Examination results", url: "https://results.exams.gov.lk/home.htm", slug: "examination-results" },
    ],
  },
  {
    id: "tax",
    title: "Tax services",
    description: "Find taxpayer registration and revenue information.",
    resources: [
      { label: "Inland Revenue Department", url: "https://www.ird.gov.lk/", slug: "taxpayer-registration" },
    ],
  },
  {
    id: "health",
    title: "Public health",
    description: "Explore public health and disease surveillance information.",
    resources: [
      { label: "Epidemiology Unit", url: "https://www.epid.gov.lk/home", slug: "public-health-information" },
    ],
  },
];

