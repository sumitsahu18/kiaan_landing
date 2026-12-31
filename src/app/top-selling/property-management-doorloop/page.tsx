import type { Metadata } from "next";
import DoorloopLandingClient from "@/components/top-selling/doorloop/DoorloopLandingClient";
import { COMPANY, DOORLOOP_IMAGES, FAQ_ITEMS } from "@/components/top-selling/doorloop/siteContent";

const PAGE_PATH = "/top-selling/property-management-doorloop/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Property Management Software | Free Demo – Kiaan Technology";
const PAGE_DESCRIPTION =
  "Cloud-based property management software for landlords & rental teams. Online rent collection, tenant portal, accounting, maintenance & CRM. Free demo.";
const OG_IMAGE = `https://kiaantechnology.com${DOORLOOP_IMAGES.heroProperty}`;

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
        alt: "Kiaan Technology cloud-based property management software platform",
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
  name: "Kiaan Property Management Software",
  alternateName: "Kiaan Property Management Platform",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Android, iOS",
  url: PAGE_URL,
  description:
    "All-in-one cloud-based property management software for landlords, rental businesses, and real estate teams—unifying leasing, property CRM, tenant screening, online rent collection, full double-entry property accounting, maintenance work orders, document e-signatures, 5 role-based portals, and a built-in AI assistant.",
  featureList: [
    "Residential and commercial multi-property and unit management",
    "Property CRM lead pipeline, rental applications, and tenant screening wizard",
    "Automated rent charges, online rent collection, rent ledger, and payment plans",
    "Full double-entry property accounting, general ledger, bank reconciliation, and owner statements",
    "Property maintenance requests, work orders, preventive maintenance, inspections, and vendor invoices",
    "Property document hub with electronic signatures, templates, and audit trails",
    "Unified communication hub with shared inbox, email, SMS, chat, and announcements",
    "Rent Roll, Occupancy, Delinquency, and Profit & Loss reports with PDF/Excel exports",
    "Five dedicated portals: Property Manager, Owner, Tenant, Maintenance Staff, and Super Admin",
    "Built-in AI assistant with Web, PWA, Android, iOS apps, and full source code",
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
      name: "Property Management Software",
      item: PAGE_URL,
    },
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function PropertyManagementDoorloopPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />
      <DoorloopLandingClient />
    </>
  );
}
