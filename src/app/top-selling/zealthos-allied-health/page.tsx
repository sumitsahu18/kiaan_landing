import type { Metadata } from "next";
import ZealthosLandingClient from "@/components/top-selling/zealthos/ZealthosLandingClient";
import { BRAND, FAQS } from "@/components/top-selling/zealthos/siteConfig";

const PAGE_PATH = "/top-selling/zealthos-allied-health/";
const PAGE_URL = `https://kiaantechnology.com${PAGE_PATH}`;
const PAGE_TITLE = "Medical Billing & Clinical Platform | Free Demo – Kiaan Tech";
const PAGE_DESCRIPTION =
  "Cloud-based medical billing & clinical management software for clinics. Manage appointments, AI SOAP notes, insurance claims & telehealth. Free live demo.";
const OG_IMAGE =
  "https://kiaantechnology.com/images/top-selling/zealthos/images/hero-clinic.jpg";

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
    siteName: BRAND.company,
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "KIAAN HealthOS cloud-based medical billing and clinical platform",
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
  name: "Kiaan Medical Billing & Clinical Platform",
  alternateName: BRAND.productName,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, PWA, Mobile",
  url: PAGE_URL,
  description:
    "All-in-one cloud-based medical billing and clinical management platform covering multi-clinician appointment scheduling, telehealth slots, AI-assisted SOAP notes, discipline-specific templates, NDIS/Medicare EPC/CMS-1500/private billing workflows, encrypted patient records, and structured CSV/JSON clinic migration.",
  featureList: [
    "Multi-clinician appointment scheduling, treatment rooms, and telehealth slots",
    "AI Clinical Scribe and structured SOAP note documentation",
    "Specialty clinical templates (Physiotherapy, Psychology, Podiatry, Speech Pathology, OT)",
    "Medical billing and claims workflows (NDIS, Medicare EPC, Private Health, CMS-1500, A/R aging, NHS/UDAs)",
    "Encrypted clinical and patient records (AES-256 at rest, TLS 1.3 in transit, RBAC)",
    "Legacy clinic data migration via CSV/JSON (Cliniko, Halaxy, Power Diary)",
    "Multi-clinic SaaS network, lab coordination, eMAR care plans, and healthcare CRM suites",
  ],
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "15000",
    highPrice: "25000",
    priceCurrency: "INR",
    offerCount: "1",
    url: `${PAGE_URL}#top`,
  },
  provider: {
    "@type": "Organization",
    name: BRAND.company,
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
      name: "Medical Billing & Clinical Platform",
      item: PAGE_URL,
    },
  ],
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function ZealthosAlliedHealthLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />
      <ZealthosLandingClient />
    </>
  );
}
