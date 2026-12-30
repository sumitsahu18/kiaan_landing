import type { Metadata } from "next";
import ConstructionLandingClient from "@/components/top-selling/construction/ConstructionLandingClient";
import { COMPANY } from "@/components/top-selling/construction/company";

export const metadata: Metadata = {
  title: "Facility & Property Maintenance Management Software | Kiaan",
  description:
    "Manage maintenance jobs, tenant bookings, technicians, quotations, inventory and financial performance with Kiaan Facility Management Software. Request a demo.",
  keywords: [
    "Facility Management Software",
    "Property Maintenance Software",
    "Society Maintenance Management Software",
    "Building Maintenance Software",
    "Maintenance Management System",
    "Work Order Management Software",
    "Tenant Maintenance Management Software",
    "Technician Scheduling Software",
    "Maintenance Booking System",
    "Maintenance Quotation Software",
    "Facility Maintenance Tracking System",
    "Maintenance Inventory Management Software",
    "Residential Property Maintenance Software",
    "Apartment Maintenance Management System",
    "Property Management Software",
    "Real Estate Management Software",
    "Rental Property Management Software",
    "Residential Property Management Software",
    "Commercial Property Management Software",
    "Property Portfolio Management Software",
    "Property Administration Software",
    "Property Owner Management System",
    "Property Tracking Software",
    "Real Estate Deal Tracking Software",
    "Real Estate Portfolio Tracking Software",
    "Real Estate CRM Software",
    "Rental Management Software",
    "Tenant Management Software",
    "Lease Management Software",
    "Rental Property Accounting Software",
    "Tenant Portal Software",
    "Multi-Property Management Software",
    "Real Estate Business Management Software",
    "Property Listing Management Software",
    "Real Estate Sales Management Software",
  ],
  alternates: {
    canonical: "/top-selling/construction-management/",
  },
  openGraph: {
    title: "Facility & Property Maintenance Management Software | Kiaan",
    description:
      "Manage maintenance jobs, tenant bookings, technicians, quotations, inventory and financial performance with Kiaan Facility Management Software. Request a demo.",
    type: "website",
    url: "/top-selling/construction-management/",
    siteName: COMPANY.name,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Facility & Property Maintenance Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Centralized facility and property maintenance management platform for work orders, tenant bookings, technicians, quotations, inventory, financial tracking, and service schedules.",
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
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
