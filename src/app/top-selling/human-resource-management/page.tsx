import type { Metadata } from "next";
import HrmAttendanceLandingClient from "@/components/top-selling/hrm-attendance/HrmAttendanceLandingClient";
import { COMPANY } from "@/components/top-selling/hrm-attendance/company";

export const metadata: Metadata = {
  title: "Human Resource & Attendance Management Software | Kiaan Technology",
  description:
    "Unified HRM and attendance management software with biometric ADMS/iClock cloud sync, live workforce monitoring, shift tracking, automated payroll, invoices, and employee self-service.",
  keywords: [
    "Human Resource Management Software",
    "HRM Software",
    "Attendance Management Software",
    "Biometric Attendance System",
    "ZKTeco ADMS Integration",
    "Payroll Management Software",
    "Employee Self-Service Portal",
    "Shift Management Software",
    "Live Attendance Monitoring",
    "HRMS Software India",
    "Automated Salary Software",
    "Workforce Management System",
  ],
  alternates: {
    canonical: "/top-selling/human-resource-management/",
  },
  openGraph: {
    title: "Human Resource & Attendance Management Software | Kiaan Technology",
    description:
      "Unified HRM and attendance management software with biometric ADMS/iClock cloud sync, live workforce monitoring, shift tracking, automated payroll, invoices, and employee self-service.",
    type: "website",
    url: "/top-selling/human-resource-management/",
    siteName: COMPANY.name,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Human Resource & Attendance Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: COMPANY.description,
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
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
