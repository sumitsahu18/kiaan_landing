import type { Metadata } from "next";
import GymLandingClient from "@/components/top-selling/gym/GymLandingClient";
import { faqItems, siteConfig } from "@/components/top-selling/gym/siteConfig";

const PAGE_PATH = "/top-selling/gym-management/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Gym Management Software | Billing & Free Demo – Kiaan Tech";
const PAGE_DESCRIPTION =
  "Cloud-based gym management software for gyms & fitness clubs. Manage memberships, recurring billing, UPI QR payments, renewals & reports. Free live demo.";
const OG_IMAGE = `https://kiaantechnology.com${siteConfig.images.heroBg}`;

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
        alt: "Kiaan Technology cloud-based gym management software platform",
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
  name: "Kiaan Gym Management Software",
  alternateName: siteConfig.productName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Android, iOS",
  url: PAGE_URL,
  description:
    "All-in-one cloud-based gym management software for gym owners, fitness clubs, fitness studios, and multi-branch operators covering membership tracking, tiered workout plans, recurring billing, UPI QR/cash/card payments, automated renewal reminders, and revenue reporting.",
  featureList: [
    "Gym member onboarding, database roster, and active/expiring/PT plans",
    "Tiered workout plan configuration",
    "Recurring gym billing schedules with pause, resume, cancel, and batch processing",
    "Instant invoices with UPI QR, Cash, and Card payment settlement tracking",
    "Automated Email and SMS renewal reminders and failed-payment dunning engine",
    "Revenue, MRR, renewal, and churn reporting with CSV and PDF exports",
    "Multi-currency billing support (INR, USD, EUR, GBP, CAD, AUD)",
    "Multi-branch / multi-tenant SaaS with Gym Admin and Super Admin Control Plane",
    "Web, PWA, Android, and iOS ready with complete source code ownership",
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
      name: "Gym Management Software",
      item: PAGE_URL,
    },
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function GymManagementLandingPage() {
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
      <GymLandingClient />
    </>
  );
}
