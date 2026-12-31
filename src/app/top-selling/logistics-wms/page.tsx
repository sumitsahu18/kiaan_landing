import type { Metadata } from "next";
import LogisticsLandingClient from "@/components/top-selling/logistics/LogisticsLandingClient";
import { siteConfig } from "@/components/top-selling/logistics/siteConfig";
import { faqs } from "@/components/top-selling/logistics/landingData";

const PAGE_PATH = "/top-selling/logistics-wms/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Warehouse Management Software & WMS | Free Demo – Kiaan Tech";
const PAGE_DESCRIPTION =
  "Cloud-based warehouse management software with bin-level inventory control, barcode scanning, pick & pack, multi-stop dispatch & real-time P&L. Free demo.";
const OG_IMAGE = `https://kiaantechnology.com${siteConfig.images.warehouseBg}`;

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
    siteName: siteConfig.companyName,
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Kiaan Technology cloud-based warehouse management software platform",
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
  name: "Kiaan Warehouse Management Software",
  alternateName: "Kiaan Logistics & WMS Suite",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Android, iOS",
  url: PAGE_URL,
  description:
    "All-in-one cloud-based warehouse management software covering multi-warehouse Zone/Aisle/Bin inventory control, putaway, pick and pack queues, yard staging, barcode and VIN scanning, stock alerts, multi-stop dispatch, offline-ready driver POD, customer portal, freight invoicing, payroll, GST/PAYG, and real-time P&L.",
  featureList: [
    "Multi-warehouse stock control with Zone, Aisle, and Bin management",
    "Inbound receiving, yard and dock staging, putaway, and pick & pack queues",
    "High-speed barcode and VIN scanning with stock alerts and cycle counts",
    "Multi-stop dispatch planning and human-confirmed AI Load Inbox & OCR",
    "Mobile Driver Portal with offline sync queue, POD photos, and digital signatures",
    "Customer self-service portal for load requests, tracking, PODs, and invoices",
    "Freight invoicing, accounts review, employee/contractor payroll, GST/PAYG, and real-time P&L",
    "9 role-based portals across General Freight, Car Carrying, and Dangerous Goods",
    "Web, PWA, Android, and iOS ready with white-label deployment and source code ownership",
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
    name: siteConfig.companyName,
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
      name: "Warehouse Management Software",
      item: PAGE_URL,
    },
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function LogisticsWmsLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
      />
      <LogisticsLandingClient />
    </>
  );
}
