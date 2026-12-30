export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Construction Management Platform",
  tagline: "Unified Field-to-Office Construction Operations Software",
  description:
    "Multi-tenant construction management software engineered to connect company owners, project managers, foremen, and field crews across projects, blueprints, GPS timesheets, daily logs, and real-time communication.",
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
