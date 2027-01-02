export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Human Resource Management Software",
  tagline: "Cloud-Based HRM Software for Biometric Attendance & Automated Payroll",
  description:
    "Cloud-based HRM software and human resource management system connecting biometric ADMS/iClock hardware, live attendance monitoring, multi-shift employee records, automated payroll cycles, invoices, and employee self-service portals.",
  logoPath: "/images/top-selling/construction/logo.jpg",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMessage =
    "Hello Kiaan Technology, I am interested in your Human Resource & Attendance Management Software. Please share a demo and pricing details.";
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
