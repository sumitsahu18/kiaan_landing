import type { Metadata } from "next";
import MidcareLandingClient from "@/components/top-selling/midcare/MidcareLandingClient";
import { COMPANY_INFO } from "@/components/top-selling/midcare/siteConfig";

export const metadata: Metadata = {
  title: `${COMPANY_INFO.productName} | ${COMPANY_INFO.name}`,
  description:
    "Unified medical practice management, multi-modality clinical documentation, CMS-1500 billing, AI-assisted doctor notes, and patient packet builder by Kiaan Technology.",
};

export default function MedCareBillingLandingPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />
      <MidcareLandingClient />
    </>
  );
}
