import type { Metadata } from "next";
import ConstructionLandingClient from "@/components/top-selling/construction/ConstructionLandingClient";
import { COMPANY } from "@/components/top-selling/construction/company";

export const metadata: Metadata = {
  title: `${COMPANY.name} | Construction Management SaaS Platform`,
  description: COMPANY.description,
};

export default function ConstructionManagementLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600;700&display=swap"
      />
      <ConstructionLandingClient />
    </>
  );
}
