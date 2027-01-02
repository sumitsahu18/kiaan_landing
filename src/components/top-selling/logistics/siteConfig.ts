export const siteConfig = {
  companyName: "Kiaan Technology",
  productName: "Kiaan Warehouse Management Software",
  tagline: "Cloud-Based Warehouse Management, Dispatch, Yard & Fleet Platform",
  description:
    "Cloud-based warehouse management software engineered by Kiaan Technology to connect multi-warehouse bin-level stock control, barcode scanning, pick and pack queues, yard staging, multi-stop dispatch, mobile driver POD, freight invoicing, payroll, and real-time P&L.",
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
    "Hello Kiaan Technology, I would like to enquire about your Warehouse Management Software (WMS & Logistics Suite) and schedule a free demo.",
  defaultEmailSubject: "Enquiry: Kiaan Warehouse Management Software",
  defaultEmailBody:
    "Hello Kiaan Technology Team,\n\nI am interested in your Warehouse Management Software (WMS & Logistics Suite) and would like to request a product demonstration and pricing details.\n\nRegards,",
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
