import type { Metadata } from "next";
import ProjectManagementLandingClient from "@/components/top-selling/project-management/ProjectManagementLandingClient";
import { COMPANY } from "@/components/top-selling/project-management/company";

export const metadata: Metadata = {
  title: "Project Management Software | Jobs, Estimates, POs & Invoicing — Kiaan Technology",
  description:
    "Unified Project Management Software connecting admins, designers, and production teams across project workspaces, job tracking, cost estimates, POs, invoices, PDF export, and timesheets.",
  keywords: [
    "Project Management Software",
    "Job Tracking Software",
    "Production Management Software",
    "Agency Project Management",
    "Cost Estimate Software",
    "Purchase Order Software",
    "Project Invoicing Software",
    "Designer Workflow Software",
    "Timesheet Management Software",
    "Project Management System India",
    "Client and Supplier Management",
    "Creative Studio ERP",
  ],
  alternates: {
    canonical: "/top-selling/project-management/",
  },
  openGraph: {
    title: "Project Management Software | Jobs, Estimates, POs & Invoicing — Kiaan Technology",
    description:
      "Unified Project Management Software connecting admins, designers, and production teams across project workspaces, job tracking, cost estimates, POs, invoices, PDF export, and timesheets.",
    type: "website",
    url: "/top-selling/project-management/",
    siteName: COMPANY.name,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Project Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: COMPANY.description,
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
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
