import type { Metadata } from "next";
import LoanFinanceLandingClient from "@/components/top-selling/loan-finance/LoanFinanceLandingClient";
import { COMPANY } from "@/components/top-selling/loan-finance/company";
import { FAQ_ITEMS } from "@/components/top-selling/loan-finance/platformData";

const PAGE_PATH = "/top-selling/loan-and-finance/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Loan & Finance Management Software | Free Demo – Kiaan Tech";
const PAGE_DESCRIPTION =
  "Cloud-based loan & finance management software for NBFCs & lenders. 7 portals for origination, credit, EMI tracking, payouts & recovery. Free live demo.";
const OG_IMAGE =
  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop";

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
        alt: "Kiaan Technology cloud-based loan and finance management software",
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
  name: "Kiaan Loan & Finance Management Software",
  alternateName: "Kiaan Digital Lending & LMS Suite",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Responsive Web App",
  url: PAGE_URL,
  description: COMPANY.description,
  featureList: [
    "7 role-based portals (Borrower, HR, Credit, Finance, Recovery, Management, Admin)",
    "Digital loan origination with auto net-income math, documents, and digital signatures",
    "HR employment verification, credit assessment, and risk review workflows",
    "Loan disbursement payouts, batch reconciliation, settlements, and journal write-offs",
    "Automated PDF statements, settlement letters, decline letters, and remittance advices",
    "Recovery and collections tracking with reinstatement controls",
    "Portfolio analytics, 30/60/90/120+ day age analysis, and Investor Center",
    "Audit trails, system backups, and source code ownership options",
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
      name: "Loan & Finance Management Software",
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

export default function LoanAndFinanceLandingPage() {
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
      <LoanFinanceLandingClient />
    </>
  );
}
