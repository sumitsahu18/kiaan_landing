import type { Metadata } from "next";
import BusinessCrmLandingClient from "@/components/top-selling/business-crm/BusinessCrmLandingClient";
import { COMPANY } from "@/components/top-selling/business-crm/company";

export const metadata: Metadata = {
  title: "Business CRM Software | Multi-Tenant CRM & Project Suite — Kiaan Technology",
  description:
    "All-in-one multi-tenant Business CRM Software uniting leads, clients, projects, tasks, proposals, invoices, contracts, store orders, HR attendance, tickets, and client portals.",
  keywords: [
    "Business CRM Software",
    "Multi-Tenant CRM Software",
    "CRM and Project Management Software",
    "Client Portal Software",
    "Lead Management Software",
    "Proposal and Invoice Software",
    "Contract Management Software",
    "Agency Management Software",
    "Support Ticket System",
    "Time Tracking CRM",
    "CRM Software India",
    "SaaS CRM Platform",
  ],
  alternates: {
    canonical: "/top-selling/business-crm/",
  },
  openGraph: {
    title: "Business CRM Software | Multi-Tenant CRM & Project Suite — Kiaan Technology",
    description:
      "All-in-one multi-tenant Business CRM Software uniting leads, clients, projects, tasks, proposals, invoices, contracts, store orders, HR attendance, tickets, and client portals.",
    type: "website",
    url: "/top-selling/business-crm/",
    siteName: COMPANY.name,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Business CRM Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: COMPANY.description,
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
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
