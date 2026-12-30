import type { Metadata } from "next";
import HorizexLandingClient from "@/components/top-selling/horizex/HorizexLandingClient";
import { COMPANY } from "@/components/top-selling/horizex/platformData";

export const metadata: Metadata = {
  title: `${COMPANY.name} — Real Estate & Property Management SaaS Platform`,
  description:
    "Unified property management SaaS platform by KIAAN Technology featuring dedicated Admin, Owner, and Tenant portals, leasing, rent roll, accounting with QuickBooks sync, maintenance inspections, communication hubs, and payroll.",
};

export default function HorizexPropertyLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
      />
      <HorizexLandingClient />
    </>
  );
}
