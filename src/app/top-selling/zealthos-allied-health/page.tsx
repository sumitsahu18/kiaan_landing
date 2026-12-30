import type { Metadata } from "next";
import ZealthosLandingClient from "@/components/top-selling/zealthos/ZealthosLandingClient";
import { BRAND } from "@/components/top-selling/zealthos/siteConfig";

export const metadata: Metadata = {
  title: `${BRAND.productName} | ${BRAND.company} — Healthcare Practice Management`,
  description:
    "Modern practice management for healthcare clinics: unified appointment scheduling, AI-assisted SOAP notes, specialty templates, NDIS & Medicare billing workflows, and structured data migration. Built by KIAAN Technology, Indore.",
};

export default function ZealthosAlliedHealthLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />
      <ZealthosLandingClient />
    </>
  );
}
