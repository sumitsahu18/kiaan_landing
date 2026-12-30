import type { Metadata } from "next";
import LogisticsLandingClient from "@/components/top-selling/logistics/LogisticsLandingClient";
import { siteConfig } from "@/components/top-selling/logistics/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.productName} | ${siteConfig.companyName}`,
  description: siteConfig.description,
  keywords: [
    "Logistics Management Software",
    "Transport Management System",
    "Fleet Dispatch SaaS",
    "Warehouse and Yard Management",
    "Car Carrying Software",
    "Driver POD App",
    "Kiaan Technology",
  ],
};

export default function LogisticsWmsLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
      />
      <LogisticsLandingClient />
    </>
  );
}
