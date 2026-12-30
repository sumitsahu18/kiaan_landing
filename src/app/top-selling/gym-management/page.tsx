import type { Metadata } from "next";
import GymLandingClient from "@/components/top-selling/gym/GymLandingClient";
import { siteConfig } from "@/components/top-selling/gym/siteConfig";

export const metadata: Metadata = {
  title: "Gym & Fitness Management Software | Kiaan Technology",
  description:
    "Simplify your gym operations with Kiaan Gym Management Software. Explore membership management, fitness business tools and centralized operations. Request a demo today.",
  keywords: [
    "Gym Management Software",
    "Fitness Management Software",
    "Gym Membership Management Software",
    "Fitness Club Management Software",
    "Gym ERP Software",
    "Gym CRM Software",
    "Fitness Center Management System",
    "Online Gym Management Software",
    "Gym Administration Software",
    "Health Club Management Software",
    "Gym Member Management Software",
    "Gym Attendance Management System",
    "Gym Billing and Payment Software",
    "Gym Membership Renewal Software",
    "Personal Trainer Management Software",
    "Fitness Class Scheduling Software",
    "Gym Workout Management Software",
    "Gym Diet Plan Management Software",
    "Gym Revenue Tracking Software",
    "Multi-Branch Gym Management Software",
    "Gym Management Software Demo",
    "Fitness Studio Management Software",
  ],
  alternates: {
    canonical: "/top-selling/gym-management/",
  },
  openGraph: {
    title: "Gym & Fitness Management Software | Kiaan Technology",
    description:
      "Simplify your gym operations with Kiaan Gym Management Software. Explore membership management, fitness business tools and centralized operations. Request a demo today.",
    type: "website",
    url: "/top-selling/gym-management/",
    siteName: siteConfig.companyName,
  },
};

const softwareStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gym & Fitness Management Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Centralized gym and fitness management software for membership management, QR attendance check-ins, personal training schedules, workout and diet plans, billing, and renewal reminders.",
  provider: {
    "@type": "Organization",
    name: siteConfig.companyName,
  },
};

export default function GymManagementLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareStructuredData),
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
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap"
      />
      <GymLandingClient />
    </>
  );
}
