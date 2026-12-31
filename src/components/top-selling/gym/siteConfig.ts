export const siteConfig = {
  companyName: "Kiaan Technology",
  productName: "Kiaan GymOS",
  tagline: "Cloud-Based Gym Management & Membership Billing Software",
  description:
    "Cloud-based gym management software engineered by Kiaan Technology to help gym owners, fitness clubs, fitness studios, and multi-branch chains manage member rosters, tiered workout plans, recurring gym billing, UPI QR/cash/card payments, automated renewal reminders, and revenue reporting from one workspace.",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  whatsappNumber: "919752100980",
  whatsappDefaultMessage:
    "Hello Kiaan Technology, I am interested in your Gym Management Software (Membership & Billing SaaS). Please share a free demo and pricing details.",
  location: "Indore, MP, India",
  logoPath: "/images/top-selling/gym/images/kiaan-logo.jpg",
  images: {
    heroBg: "/images/top-selling/gym/images/gym-hero-bg.jpg",
    workflow: "/images/top-selling/gym/images/gym-workflow.jpg",
    contactBg: "/images/top-selling/gym/images/gym-contact-bg.jpg",
  },
  liveDemoUrl: "https://kiaansoftwaredemo.shop/gym",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Who is this gym management software designed for?",
    answer:
      "Kiaan GymOS is built for gym owners, small gyms, fitness centers, fitness clubs, fitness studios, and multi-branch gym chains that need one online gym membership and billing system.",
  },
  {
    question: "What payment methods can our gym record and accept?",
    answer:
      "You can record and settle member invoices using Cash, custom UPI / QR Code (configured with your gym’s own QR image and UPI ID in settings), and Card payments, complete with settlement reference tracking.",
  },
  {
    question: "How does the automated gym billing, renewal reminder, and dunning system work?",
    answer:
      "The platform includes a built-in Reminders & Dunning Engine. Create reusable Email and SMS notification templates for upcoming or overdue dues, send individual or batch renewal reminders, and run dunning evaluations on failed payments.",
  },
  {
    question: "Can we pause, resume, or cancel a member’s recurring billing schedule?",
    answer:
      "Yes. Inside the Gym Membership & Recurring Billing module, admins can view all active schedules and pause, resume, or cancel any recurring billing schedule, as well as trigger due-billing batch processing.",
  },
  {
    question: "Does the gym software support INR and international currencies?",
    answer:
      "Yes. Facility settings support multi-currency gym billing out of the box—including INR (₹), USD ($), EUR (€), GBP (£), CAD ($), and AUD ($)—making it ready for gyms worldwide.",
  },
  {
    question: "Can we export member lists, payment logs, and gym revenue reports?",
    answer:
      "Yes. You can export your filtered member database and payment logs to CSV, and export revenue, membership, MRR, renewal, and payment performance reports to CSV or PDF/Print.",
  },
  {
    question: "Can we manage multiple gym branches or launch it as a multi-tenant SaaS?",
    answer:
      "Yes. Kiaan GymOS includes both a Gym Owner/Admin workspace and a Super Admin Control Plane to manage multiple gym branches or SaaS tenants, subscription plans, and platform-wide reporting.",
  },
  {
    question: "What is the gym management software pricing and is a free demo available?",
    answer:
      "Our Limited Time Launch Offer provides affordable gym management software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code ownership, Web, PWA, Android & iOS apps, and a branded business website. You can try the free live demo online or request a guided walkthrough.",
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Special Offer", href: "#special-offer" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function getMailtoUrl({
  subject,
  body,
}: { subject?: string; body?: string } = {}): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${siteConfig.email}${query ? `?${query}` : ""}`;
}
