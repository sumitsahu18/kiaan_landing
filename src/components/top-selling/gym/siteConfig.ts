export const siteConfig = {
  companyName: "Kiaan Technology",
  productName: "Kiaan GymOS",
  tagline: "Gym Membership & Billing Management Software",
  description:
    "A complete SaaS platform engineered by Kiaan Technology to help gyms, fitness studios, and multi-branch operators manage members, recurring billing, QR/cash/card payments, automated dunning, and financial reporting from one unified workspace.",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  whatsappNumber: "919752100980",
  whatsappDefaultMessage:
    "Hello Kiaan Technology, I am interested in your Gym Membership & Billing SaaS platform. Please share a demo and pricing details.",
  location: "Indore, MP, India",
  logoPath: "/images/top-selling/gym/images/kiaan-logo.jpg",
  images: {
    heroBg: "/images/top-selling/gym/images/gym-hero-bg.jpg",
    workflow: "/images/top-selling/gym/images/gym-workflow.jpg",
    contactBg: "/images/top-selling/gym/images/gym-contact-bg.jpg",
  },
  liveDemoUrl: "https://kiaansoftwaredemo.shop/gym",
};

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
