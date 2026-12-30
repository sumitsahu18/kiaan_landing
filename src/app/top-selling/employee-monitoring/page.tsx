import type { Metadata } from "next";
import InsightfullLandingClient from "@/components/top-selling/insightfull/InsightfullLandingClient";

export const metadata: Metadata = {
  title:
    "Kiaan Technology — Intelligent Workforce Monitoring & Productivity Analytics",
  description:
    "Monitor employee activity, understand workforce performance, and make smarter operational decisions with powerful real-time insights — all from one intelligent platform.",
};

export default function EmployeeMonitoringLandingPage() {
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      />
      <InsightfullLandingClient />
    </>
  );
}
