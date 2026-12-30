export const siteConfig = {
  companyName: "Kiaan Technology",
  productName: "Kiaan Logistics Suite",
  tagline: "End-to-End Transport, Dispatch, Warehouse & Fleet Operations Platform",
  description:
    "A unified SaaS logistics operating system engineered by Kiaan Technology to connect load intake, dispatch planning, mobile driver POD, yard & warehouse stock control, accounts, payroll, and customer self-service.",
  logoPath: "/images/top-selling/logistics/kiaan-logo.jpg",
  images: {
    warehouseBg: "/images/top-selling/logistics/images/warehouse-bg.jpg",
    warehouseDispatch: "/images/top-selling/logistics/images/warehouse-dispatch.jpg",
    warehouseScanning: "/images/top-selling/logistics/images/warehouse-scanning.jpg",
    warehouseTeam: "/images/top-selling/logistics/images/warehouse-team.jpg",
  },
  liveDemoUrl: "https://warehouse-management-new.kiaansoftwaredemo.shop/auth/login",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
  defaultWhatsAppMessage:
    "Hello Kiaan Technology, I would like to enquire about your Transport & Logistics Management Software and schedule a demo.",
  defaultEmailSubject: "Enquiry: Kiaan Logistics Management Software",
  defaultEmailBody:
    "Hello Kiaan Technology Team,\n\nI am interested in learning more about your Transport & Logistics Management Software and would like to request a product demonstration.\n\nRegards,",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage || siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl({
  subject,
  body,
}: { subject?: string; body?: string } = {}): string {
  const s = subject || siteConfig.defaultEmailSubject;
  const b = body || siteConfig.defaultEmailBody;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
}
