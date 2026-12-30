import type { Metadata } from "next";
import HcmLandingClient from "@/components/top-selling/hcm/HcmLandingClient";

export const metadata: Metadata = {
  title: "KIAAN Technology — AI-Powered Workforce & HCM Platform",
  description:
    "Transform workforce management with AI. KIAAN Technology delivers unified HR portals, automated payroll, smart attendance, people analytics, and enterprise-grade security from Indore, Madhya Pradesh, India.",
};

export default function HcmWorkforceLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
      />
      <HcmLandingClient />
    </>
  );
}
