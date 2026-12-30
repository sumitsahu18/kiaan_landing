import type { Metadata } from "next";
import LoanFinanceLandingClient from "@/components/top-selling/loan-finance/LoanFinanceLandingClient";
import { COMPANY } from "@/components/top-selling/loan-finance/company";

export const metadata: Metadata = {
  title: "Loan & Finance Management Software | Kiaan Technology",
  description:
    "End-to-end Loan & Finance Management Software with 7 role portals for borrowers, HR verification, credit assessment, finance payouts, settlements, recovery, and executive analytics.",
  keywords: [
    "Loan Management Software",
    "Loan and Finance Software",
    "Lending Management System",
    "Loan Origination Software",
    "NBFC Loan Management Software",
    "Microfinance Software",
    "Loan Recovery Software",
    "Payroll Loan Management System",
    "Credit Assessment Software",
    "Loan Settlement Software",
    "Loan Portfolio Analytics",
    "Fintech SaaS Platform",
    "Loan and Credit Management Software",
    "EMI Management Software",
    "Loan Disbursement Software",
    "Digital Lending Platform",
    "Banking Management Software",
    "Accounting Management Software",
    "GST Accounting Software",
    "Financial Reconciliation Software",
    "Loan Management Software Demo",
  ],
  alternates: {
    canonical: "/top-selling/loan-and-finance/",
  },
  openGraph: {
    title: "Loan & Finance Management Software | Kiaan Technology",
    description:
      "End-to-end Loan & Finance Management Software with 7 role portals for borrowers, HR verification, credit assessment, finance payouts, settlements, recovery, and executive analytics.",
    type: "website",
    url: "/top-selling/loan-and-finance/",
    siteName: COMPANY.name,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kiaan Loan & Finance Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: COMPANY.description,
  provider: {
    "@type": "Organization",
    name: COMPANY.name,
  },
};

export default function LoanAndFinanceLandingPage() {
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
      <LoanFinanceLandingClient />
    </>
  );
}
