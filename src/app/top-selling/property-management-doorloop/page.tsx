import type { Metadata } from "next";
import DoorloopLandingClient from "@/components/top-selling/doorloop/DoorloopLandingClient";
import { COMPANY } from "@/components/top-selling/doorloop/siteContent";

export const metadata: Metadata = {
  title: `${COMPANY.productName} | ${COMPANY.name}`,
  description: COMPANY.description,
};

export default function PropertyManagementDoorloopPage() {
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
      <DoorloopLandingClient />
    </>
  );
}
