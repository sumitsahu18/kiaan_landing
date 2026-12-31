export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Construction Management Software",
  tagline: "All-in-One Cloud-Based Construction Operations Platform",
  description:
    "Cloud-based construction management software and platform built for contractors, builders, small construction companies, and site engineers. Track multiple projects, Gantt schedules, architectural blueprints, GPS attendance and timesheets, daily logs, purchase orders, and PDF/Excel reports from one dashboard.",
  logoPath: "/images/top-selling/construction/logo.jpg",
  contactBackdropPath: "/images/top-selling/construction/contact-backdrop.jpg",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
  liveDemoUrl: "https://kiaansoftwaredemo.shop/constructionbuild",
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMessage =
    "Hello Kiaan Technology, I am interested in your Construction Management Software. Please share a demo and pricing details.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

export function getMailtoUrl({ subject, body }: { subject?: string; body?: string } = {}) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${COMPANY.email}${query ? `?${query}` : ""}`;
}
