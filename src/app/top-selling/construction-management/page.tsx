import type { Metadata } from "next";
import ConstructionLandingClient from "@/components/top-selling/construction/ConstructionLandingClient";
import { COMPANY } from "@/components/top-selling/construction/company";
import { FAQ_ITEMS } from "@/components/top-selling/construction/platformData";

const PAGE_PATH = "/top-selling/construction-management/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Construction Management Software & ERP | Free Demo – Kiaan";
const PAGE_DESCRIPTION =
  "Cloud-based construction management software for contractors & builders. Track multi-site projects, Gantt schedules, GPS attendance & blueprints. Free demo.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop";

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
        alt: "Kiaan Technology cloud-based construction management software platform",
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
  name: "Kiaan Construction Management Software",
  alternateName: "Kiaan Construction Management Platform",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Android, iOS",
  url: PAGE_URL,
  description:
    "All-in-one cloud-based construction management software for contractors, builders, and construction firms to manage multiple projects, Gantt scheduling, estimates, PDF blueprints, subcontractor bidding, GPS attendance, timesheets, daily logs, RFIs, purchase orders, live chat, and PDF/Excel reports.",
  featureList: [
    "Multi-site construction project and job tracking",
    "Gantt and Calendar construction project scheduling",
    "Project estimates and purchase order management",
    "Architectural PDF blueprint viewer and subcontractor bidding",
    "GPS employee attendance (Worker Punch & Crew Clock) and timesheets",
    "Daily site logs with weather, manpower, site photos, and deficiencies",
    "RFI management and real-time team chat",
    "Exportable PDF and Excel project reports",
    "Multi-tenant workspaces with role-based access control",
    "Web, PWA, Android, and iOS ready with white-label deployment",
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
      name: "Construction Management Software",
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

export default function ConstructionManagementLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap"
      />
      <ConstructionLandingClient />
    </>
  );
}
