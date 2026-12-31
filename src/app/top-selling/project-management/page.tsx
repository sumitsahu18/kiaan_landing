import type { Metadata } from "next";
import ProjectManagementLandingClient from "@/components/top-selling/project-management/ProjectManagementLandingClient";
import { COMPANY } from "@/components/top-selling/project-management/company";
import { FAQ_ITEMS } from "@/components/top-selling/project-management/platformData";

const PAGE_PATH = "/top-selling/project-management/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Project Management Software | Jobs, POs & Billing – Kiaan";
const PAGE_DESCRIPTION =
  "Cloud-based project management software for task & job tracking. Manage cost estimates, receivable POs, PDF invoices & team timesheets. Free live demo.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1200&auto=format&fit=crop";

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
        alt: "Kiaan Technology cloud-based project management software suite",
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
  name: "Kiaan Project Management Software",
  alternateName: "Project & Production Job Management Suite",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Responsive Web App",
  url: PAGE_URL,
  description: COMPANY.description,
  featureList: [
    "Project workspaces (Overview, Jobs, Finance tabs) with task lists",
    "End-to-end job tracker with Assigned, In Progress, Completed, and Rejected queues",
    "Cost estimates with downloadable CE PDF exports and tax/currency settings",
    "Receivable purchase orders (POs) and client invoicing with Invoice PDF exports",
    "Designer and production timesheets, time logs, and Reports & Analytics",
    "Clients and suppliers directory with role-based permissions and multi-tenant support",
    "3 dedicated role portals: Admin/Finance, Designer, and Production",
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
      name: "Project Management Software",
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

export default function ProjectManagementPage() {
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
      <ProjectManagementLandingClient />
    </>
  );
}
