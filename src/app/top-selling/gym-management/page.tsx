import type { Metadata } from "next";
import GymLandingClient from "@/components/top-selling/gym/GymLandingClient";
import { siteConfig } from "@/components/top-selling/gym/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.productName} | ${siteConfig.tagline} — ${siteConfig.companyName}`,
  description: siteConfig.description,
};

export default function GymManagementLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
      />
      <GymLandingClient />
    </>
  );
}
