export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Project Management Software",
  tagline: "Cloud-Based Project Management, Job Tracking, Cost Estimates, POs & Invoicing",
  description:
    "Cloud-based project management software connecting admins, designers, and production teams across project workspaces, task and job tracking, cost estimates, receivable purchase orders, PDF invoices, and timesheets.",
  logoPath: "/images/top-selling/construction/logo.jpg",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMessage =
    "Hello Kiaan Technology, I am interested in your Project Management Software. Please share a demo and pricing details.";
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
