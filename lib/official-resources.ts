export type OfficialResource = {
  title: string;
  description: string;
  category: string;
  url: string;
};

export const officialResources: OfficialResource[] = [
  { title: "Birth, marriage and death certificates", description: "Request certified civil certificate copies through the eBMD portal.", category: "Civil registration", url: "https://online.ebmd.rgd.gov.lk/" },
  { title: "Driving licences and vehicle services", description: "Visit the Department of Motor Traffic for licensing and vehicle services.", category: "Transport", url: "https://dmt.gov.lk/" },
  { title: "Examination results", description: "View published examination results from the Department of Examinations.", category: "Education", url: "https://results.exams.gov.lk/home.htm" },
  { title: "Taxpayer services", description: "Find taxpayer registration and revenue information from the Inland Revenue Department.", category: "Tax", url: "https://www.ird.gov.lk/" },
];
