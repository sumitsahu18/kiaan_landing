export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Business CRM Software",
  tagline: "Multi-Tenant CRM, Project Management, Finance, HR & Client Portal Suite",
  description:
    "All-in-one multi-tenant business CRM software unifying leads, clients, projects, tasks, proposals, invoices, contracts, store orders, team attendance, support tickets, and client portals.",
  logoPath: "/images/top-selling/construction/logo.jpg",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMessage =
    "Hello Kiaan Technology, I am interested in your Business CRM Software. Please share a demo and pricing details.";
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
