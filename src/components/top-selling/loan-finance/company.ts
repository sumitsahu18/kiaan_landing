export const COMPANY = {
  name: "Kiaan Technology",
  shortName: "KT",
  productName: "Loan & Finance Management Software",
  tagline: "End-to-End Loan Origination, Verification, Disbursement & Recovery Platform",
  description:
    "Role-based loan and finance management software connecting borrowers, HR verifiers, credit officers, finance teams, recovery agents, administrators, and executives across one unified lending platform.",
  logoPath: "/images/top-selling/construction/logo.jpg",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
  liveDemoUrl: "https://loan-credit-management.kiaansoftwaredemo.shop",
};

export function getWhatsAppUrl(customMessage?: string) {
  const defaultMessage =
    "Hello Kiaan Technology, I am interested in your Loan & Finance Management Software. Please share a live demo and pricing details.";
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
