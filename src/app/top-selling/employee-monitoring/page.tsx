import type { Metadata } from "next";
import InsightfullLandingClient from "@/components/top-selling/insightfull/InsightfullLandingClient";
import { FAQ_ITEMS } from "@/components/top-selling/insightfull/faqData";

const PAGE_PATH = "/top-selling/employee-monitoring/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Employee Monitoring Software & Analytics | Free Demo – Kiaan";
const PAGE_DESCRIPTION =
  "Cloud-based employee monitoring software for remote & office teams. Track activity, productivity, app usage, shifts & real-time reports. Free live demo.";
const OG_IMAGE =
  "https://kiaantechnology.com/images/top-selling/insightfull/contact-backdrop.jpg";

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
    siteName: "Kiaan Technology",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Kiaan Technology cloud-based employee monitoring software platform",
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
  name: "Kiaan Employee Monitoring Software",
  alternateName: "Kiaan Workforce Monitoring & Productivity Analytics",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Mobile",
  url: PAGE_URL,
  description:
    "Cloud-based employee monitoring software for remote, hybrid, and office teams covering real-time presence and activity monitoring, productivity classification, app and website usage tracking, shift timelines, clock-in/out logs, workload/burnout alerts, and CSV reports.",
  featureList: [
    "Real-time employee presence and activity monitoring (active, idle, offline)",
    "Productivity and Focus Score classification (Productive, Neutral, Unproductive)",
    "Employee application and website usage monitoring",
    "Hourly shift timelines, clock-in/out logs, break tracking, and 7-day focus heatmaps",
    "Remote, hybrid, and in-office workforce monitoring views",
    "Department utilization balance, overtime alerts, and burnout guard",
    "Role-based permissions and activity/shift/executive CSV reports",
    "Web, PWA, and mobile-ready apps with complete source code ownership",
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
    name: "Kiaan Technology",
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
      name: "Employee Monitoring Software",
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

export default function EmployeeMonitoringLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      />
      <InsightfullLandingClient />
    </>
  );
}
