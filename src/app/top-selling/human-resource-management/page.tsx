import type { Metadata } from "next";
import HrmAttendanceLandingClient from "@/components/top-selling/hrm-attendance/HrmAttendanceLandingClient";
import { COMPANY } from "@/components/top-selling/hrm-attendance/company";
import { FAQ_ITEMS } from "@/components/top-selling/hrm-attendance/platformData";

const PAGE_PATH = "/top-selling/human-resource-management/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "HRM Software & Biometric Attendance | Free Demo – Kiaan Tech";
const PAGE_DESCRIPTION =
  "Cloud-based HRM software for human resource management, biometric ADMS attendance, multi-shift tracking, automated payroll & self-service. Free live demo.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
    url: PAGE_URL,
    siteName: COMPANY.name,
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Kiaan Technology cloud-based HRM and biometric attendance software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Human Resource Management Software",
  alternateName: "Kiaan HRM & Attendance Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Responsive Web App",
  url: PAGE_URL,
  description: COMPANY.description,
  featureList: [
    "Centralized HR administration and employee directory with EMP ID, department, and e-signature",
    "Direct biometric ADMS / iClock (ZKTeco) cloud push sync per branch serial number",
    "Live attendance monitoring (Present, Absent, Late, Half-Day) and worked hours tracking",
    "Multi-shift support (Morning, Evening, Night) with hourly and daily salary rates",
    "Automated payroll cycles with overtime, UIF, deductions, and advance repayments",
    "Invoices and exportable attendance and payroll reports",
    "Employee self-service portal for My Attendance, My Salary, and Profile",
    "Multi-admin record isolation with role-based authentication and source code ownership",
  ],
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "15000",
    highPrice: "25000",
    priceCurrency: "INR",
    offerCount: "1",
    url: `${PAGE_URL}#special-offer`,
  },
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
    url: "https://kiaantechnology.com",
  },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://kiaantechnology.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Top Selling",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Human Resource Management Software",
      item: PAGE_URL,
    },
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function HumanResourceManagementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
      />
      <HrmAttendanceLandingClient />
    </>
  );
}
