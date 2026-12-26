export type ServiceGuideResource = {
  label: string;
  url: string;
};

export type ServiceGuide = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  beforeYouStart: string[];
  steps: string[];
  resources: ServiceGuideResource[];
};

export const serviceGuides: ServiceGuide[] = [
  {
    slug: "national-identity-card",
    title: "National identity card",
    category: "Identity & travel",
    summary: "Find the Department for Registration of Persons' guidance for identity card applications and services.",
    beforeYouStart: [
      "Review the current application instructions from the Department for Registration of Persons.",
      "Check which supporting documents and attestations apply to your case.",
      "Confirm current fees and service options with the department.",
    ],
    steps: [
      "Read the official identity card application guidance.",
      "Prepare the current official form and supporting documents requested for your application.",
      "Submit the application through the channel described by the department.",
      "Contact the department if you need to check your application status.",
    ],
    resources: [{ label: "Identity card application guidance — DRP", url: "https://drp.gov.lk/en/normal.php" }],
  },
  {
    slug: "passport",
    title: "Passport",
    category: "Identity & travel",
    summary: "Review passport information and application instructions from the Department of Immigration and Emigration.",
    beforeYouStart: [
      "Check the official passport instructions for your applicant type.",
      "Confirm the required documents, appointment details and service option.",
      "Use only the department's official website to begin an online application.",
    ],
    steps: [
      "Review the passport application guidance from Immigration and Emigration.",
      "Prepare the application and supporting documents specified by the department.",
      "Follow the official instructions for submission, appointments and biometrics if required.",
      "Use the department's guidance to follow up on your application.",
    ],
    resources: [{ label: "Passport information — Immigration and Emigration", url: "https://immigration.gov.lk/pages_e.php?id=8" }],
  },
  {
    slug: "civil-certificates",
    title: "Birth, marriage or death certificate",
    category: "Civil certificates",
    summary: "Learn how to request a certified copy through the Registrar General's eBMD service.",
    beforeYouStart: [
      "Choose whether you need a birth, marriage or death certificate copy.",
      "Check that the details you enter match the registered record.",
      "Review current delivery and payment information on the eBMD portal.",
    ],
    steps: [
      "Open the official eBMD online portal.",
      "Select the certificate type and complete the online request with accurate details.",
      "Follow the portal's instructions for payment and delivery.",
      "Use the portal or Registrar General's Department guidance if you need assistance.",
    ],
    resources: [{ label: "eBMD certificate request portal", url: "https://online.ebmd.rgd.gov.lk/" }],
  },
  {
    slug: "driving-licence",
    title: "Driving licence",
    category: "Transport",
    summary: "Find driving licence application, renewal and related service information from the Department of Motor Traffic.",
    beforeYouStart: [
      "Check which licence service applies to you.",
      "Review current eligibility, forms and supporting document requirements.",
      "Confirm appointment, examination and fee details with the department.",
    ],
    steps: [
      "Select the relevant driving licence service on the DMT website.",
      "Read the current instructions and prepare the documents requested.",
      "Follow the department's application or appointment process.",
      "Contact DMT directly for current processing or collection information.",
    ],
    resources: [{ label: "Driving licence services — DMT", url: "https://dmt.gov.lk/" }],
  },
  {
    slug: "vehicle-registration",
    title: "Vehicle registration",
    category: "Transport",
    summary: "Explore vehicle registration and ownership services provided by the Department of Motor Traffic.",
    beforeYouStart: [
      "Identify the vehicle registration or record service you need.",
      "Check the current document requirements for the vehicle and applicant.",
      "Confirm applicable fees and submission arrangements with DMT.",
    ],
    steps: [
      "Find the matching vehicle service on the official DMT website.",
      "Review the instructions and collect the required vehicle and applicant documents.",
      "Submit your request using the official process described by DMT.",
      "Use DMT's contact information to ask about your case.",
    ],
    resources: [{ label: "Vehicle services — DMT", url: "https://dmt.gov.lk/" }],
  },
  {
    slug: "examination-results",
    title: "Examination results",
    category: "Education",
    summary: "Check published examination results through the Department of Examinations eService.",
    beforeYouStart: [
      "Know the examination name or code.",
      "Have the index number available.",
      "Check the Department of Examinations instructions for that result.",
    ],
    steps: [
      "Open the official Examination Results eService.",
      "Choose the examination from the published results list.",
      "Enter the requested index number and any additional details.",
      "View or print the result using the options provided by the portal.",
    ],
    resources: [{ label: "Examination Results eService", url: "https://results.exams.gov.lk/home.htm" }],
  },
  {
    slug: "taxpayer-registration",
    title: "Taxpayer registration",
    category: "Tax services",
    summary: "Review taxpayer registration and TIN guidance from the Inland Revenue Department.",
    beforeYouStart: [
      "Check the Inland Revenue Department guidance for your taxpayer type.",
      "Prepare identification and supporting documents requested for your situation.",
      "Use the current IRD instructions to confirm registration steps.",
    ],
    steps: [
      "Open the official Inland Revenue Department website.",
      "Find the latest taxpayer registration or TIN instructions.",
      "Complete the relevant registration process as directed by IRD.",
      "Use IRD's official contact channels if you need help.",
    ],
    resources: [{ label: "eServices and taxpayer registration — IRD", url: "https://www.ird.gov.lk/" }],
  },
  {
    slug: "public-health-information",
    title: "Public health information",
    category: "Public health",
    summary: "Find public health and disease surveillance information from Sri Lanka's Epidemiology Unit.",
    beforeYouStart: [
      "Check the publication date and intended audience of health information.",
      "For personal medical concerns, contact a qualified health professional.",
    ],
    steps: [
      "Visit the official Epidemiology Unit website.",
      "Choose the relevant public health or surveillance information.",
      "Follow the instructions shown on the official page.",
      "For personal medical advice, contact a healthcare professional.",
    ],
    resources: [{ label: "Epidemiology Unit — Ministry of Health", url: "https://www.epid.gov.lk/home" }],
  },
];

export function getServiceGuide(slug: string) {
  return serviceGuides.find((guide) => guide.slug === slug);
}
