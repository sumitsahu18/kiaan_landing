import type { Metadata } from "next";
import BusinessCrmLandingClient from "@/components/top-selling/business-crm/BusinessCrmLandingClient";
import { COMPANY } from "@/components/top-selling/business-crm/company";
import { FAQ_ITEMS } from "@/components/top-selling/business-crm/platformData";

const PAGE_PATH = "/top-selling/business-crm/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Business CRM Software | Leads, Projects & Billing – Kiaan";
const PAGE_DESCRIPTION =
  "Cloud-based business CRM software for leads, clients & projects. Manage proposals, invoices, contracts, team HR, tickets & client portals. Free live demo.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop";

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
        alt: "Kiaan Technology cloud-based business CRM software suite",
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
  name: "Kiaan Business CRM Software",
  alternateName: "Multi-Tenant Business CRM & Project Suite",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Responsive Web App",
  url: PAGE_URL,
  description: COMPANY.description,
  featureList: [
    "CRM lead management and client directory with proposals, estimates, and contracts",
    "Projects, task assignments, time tracking, and shared calendars",
    "Invoices, payments, credit notes, expenses, bank accounts, items, store, and orders",
    "Team and HR operations with employees, departments, positions, attendance, and leaves",
    "Internal messaging, helpdesk support tickets, and reporting",
    "4 dedicated portals: Super Admin, Company Admin, Employee, and Client Portal",
    "Multi-tenant SaaS subscription packages, billing, and source code ownership options",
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
      name: "Business CRM Software",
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

export default function BusinessCrmPage() {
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
      <BusinessCrmLandingClient />
    </>
  );
}
