export interface CompanyInfo {
  name: string;
  productName: string;
  shortTagline: string;
  description: string;
  email: string;
  phoneDisplay: string;
  phoneRaw: string;
  location: string;
  logoPath: string;
  liveDemoUrl: string;
}

export const COMPANY: CompanyInfo = {
  name: "Kiaan Technology",
  productName: "Kiaan Property Management Platform",
  shortTagline: "All-in-One Property Management Software",
  description:
    "A complete SaaS property management platform engineered to unify leasing, rent collection, full-ledger accounting, maintenance workflows, document e-signatures, and self-service portals for owners, tenants, and staff.",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneRaw: "919752100980",
  location: "Indore, MP, India",
  logoPath: "/images/top-selling/doorloop/logo.jpg",
  liveDemoUrl: "https://kiaansoftwaredemo.shop/doorloop",
};

export const DOORLOOP_IMAGES = {
  heroProperty: "/images/top-selling/doorloop/images/hero-property.jpg",
  overviewArchitecture:
    "/images/top-selling/doorloop/images/overview-architecture.jpg",
  portalWorkspace: "/images/top-selling/doorloop/images/portal-workspace.jpg",
  aiProptech: "/images/top-selling/doorloop/images/ai-proptech.jpg",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    customMessage ||
    `Hello ${COMPANY.name} team, I am interested in your Property Management Software and would like to schedule a demo / discuss our requirements.`;
  return `https://wa.me/${COMPANY.phoneRaw}?text=${encodeURIComponent(defaultMessage)}`;
}

export function getMailtoUrl({
  subject,
  body,
}: { subject?: string; body?: string } = {}): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${COMPANY.email}${query ? `?${query}` : ""}`;
}

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Offer", href: "#special-offer" },
  { label: "Features", href: "#features" },
  { label: "Portals", href: "#portals" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#enquiry" },
];

export interface FeatureModule {
  id: string;
  icon:
    | "Building2"
    | "FileSignature"
    | "Wallet"
    | "Landmark"
    | "Wrench"
    | "FolderLock"
    | "MessageSquare"
    | "BarChart3";
  title: string;
  summary: string;
  highlights: string[];
}

export const FEATURE_MODULES: FeatureModule[] = [
  {
    id: "properties",
    icon: "Building2",
    title: "Properties & Units Management",
    summary:
      "Organize residential and commercial portfolios across buildings and individual units with bulk import tools and draft property support.",
    highlights: [
      "Property, building, and unit directories",
      "Bulk CSV/Excel property & unit import",
      "Vacancy tracking and unit status overview",
    ],
  },
  {
    id: "leasing",
    icon: "FileSignature",
    title: "CRM, Leasing & Inspections",
    summary:
      "Convert prospects into long-term tenants with lead tracking, rental applications, screening wizards, and standardized inspection checklists.",
    highlights: [
      "CRM lead pipeline & rental applications",
      "Applicant screening wizard & reports",
      "Leases, renewals, move-in/out & damage reviews",
    ],
  },
  {
    id: "rent",
    icon: "Wallet",
    title: "Rent Collection & Payments",
    summary:
      "Streamline recurring rent charges, invoices, payment plans, security deposits, and online rent collection with clear tenant balance tracking.",
    highlights: [
      "Automated rent charges, invoices & rent ledger",
      "Online payments with zero-balance validation",
      "Security deposits, payment plans & refunds",
    ],
  },
  {
    id: "accounting",
    icon: "Landmark",
    title: "Full Property Accounting",
    summary:
      "Run complete double-entry property accounting with general ledger, bank reconciliation, budgeting, vendor bills, and owner financial statements.",
    highlights: [
      "Chart of accounts, general ledger & journal entries",
      "Bank reconciliation, recurring entries & budgets",
      "Vendor bills, tax tracking, year-end & owner statements",
    ],
  },
  {
    id: "maintenance",
    icon: "Wrench",
    title: "Maintenance, Assets & Vendors",
    summary:
      "Coordinate maintenance requests, work orders, preventive maintenance schedules, property inspections, and vendor invoices from one hub.",
    highlights: [
      "Work orders, preventive maintenance & calendar",
      "Asset tracking, inventory & violations log",
      "Vendor directory, assignments & vendor invoices",
    ],
  },
  {
    id: "documents",
    icon: "FolderLock",
    title: "Document Hub & E-Signatures",
    summary:
      "Store, request, share, and electronically sign leases and compliance documents with version history, folder organization, and audit trails.",
    highlights: [
      "Document folders, templates & version control",
      "Built-in electronic document signing viewer",
      "Granular permissions, document requests & audit log",
    ],
  },
  {
    id: "communication",
    icon: "MessageSquare",
    title: "Unified Communication Hub",
    summary:
      "Keep every conversation organized across a shared inbox, real-time chat hub, email, SMS, announcements, and scheduled communications.",
    highlights: [
      "Real-time unified chat hub & shared inbox",
      "Email, SMS, templates & scheduled messages",
      "Property-wide announcements & campaigns",
    ],
  },
  {
    id: "reports",
    icon: "BarChart3",
    title: "Reporting & Export Center",
    summary:
      "Generate audit-ready operational and financial reports with PDF and Excel export capabilities isolated by company access controls.",
    highlights: [
      "Rent Roll, Occupancy & Delinquency reports",
      "Profit & Loss, Maintenance Log & Payment History",
      "PDF/Excel exports with export audit history",
    ],
  },
];

export interface RolePortal {
  id: "manager" | "owner" | "tenant" | "staff" | "admin";
  label: string;
  badge: string;
  title: string;
  description: string;
  capabilities: string[];
}

export const ROLE_PORTALS: RolePortal[] = [
  {
    id: "manager",
    label: "Property Manager",
    badge: "Operations Hub",
    title: "Complete Operational Control for Property Managers",
    description:
      "A unified command center for day-to-day portfolio management—covering leasing, rent collection, accounting, maintenance dispatch, and tenant communications.",
    capabilities: [
      "Executive dashboard with collection metrics and occupancy visibility",
      "End-to-end leasing workflow from CRM leads to e-signed leases",
      "Full accounting suite with bank reconciliation and owner statements",
      "Work order dispatch, vendor invoice tracking, and inspections",
      "Built-in AI Assistant for instant operational and financial queries",
    ],
  },
  {
    id: "owner",
    label: "Property Owner",
    badge: "Owner Portal",
    title: "Transparent Financial & Portfolio Visibility for Owners",
    description:
      "A dedicated self-service portal that keeps property owners informed with real-time financial statements, distributions, and property-level updates.",
    capabilities: [
      "Track property performance, income, expenses, and distributions",
      "Add and manage owned properties directly from the portal",
      "Access and download monthly owner statements and financial reports",
      "Upload and organize tax, insurance, contract, and inspection documents",
      "Review maintenance activity and message managers directly",
    ],
  },
  {
    id: "tenant",
    label: "Tenant",
    badge: "Tenant Portal",
    title: "Modern Self-Service Experience for Every Tenant",
    description:
      "Reduce support calls by giving residents a convenient portal to pay rent, log maintenance tickets, access lease files, and stay updated on announcements.",
    capabilities: [
      "Pay rent online with automatic zero-balance validation to prevent duplicates",
      "Submit and track maintenance requests with status updates",
      "View active lease details, announcements, and renter’s insurance records",
      "Upload rental agreements, ID proofs, and utility bills securely",
      "Register visitors, track delivered packages, and message management",
    ],
  },
  {
    id: "staff",
    label: "Maintenance Staff",
    badge: "Technician Workspace",
    title: "Focused Task Workspace for Maintenance Teams",
    description:
      "Equip field technicians and maintenance staff with a clean, distraction-free workspace for assigned work orders, task details, and schedules.",
    capabilities: [
      "Dedicated view of assigned maintenance tasks and work orders",
      "Access task details, property locations, and priority statuses",
      "Receive role-specific maintenance notifications in real time",
      "Update work progress and coordinate with property managers",
    ],
  },
  {
    id: "admin",
    label: "Super Admin",
    badge: "System Governance",
    title: "Enterprise Governance, Security & Integrations",
    description:
      "Centralized system administration for multi-team organizations requiring strict permission controls, audit logs, and external connectivity.",
    capabilities: [
      "Role-based access control (RBAC) with granular permission matrix",
      "User invitations, team management, suspend/activate, and revoke controls",
      "API key management, webhooks, and third-party integration settings",
      "System-wide activity logs, security settings, and restore bin",
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who is this property management software built for?",
    answer:
      "It is designed for property management companies, residential and commercial landlords, real estate portfolio owners, and building operations teams who need a unified platform for leasing, accounting, maintenance, and stakeholder portals.",
  },
  {
    question:
      "Does the platform include separate portals for Owners, Tenants, and Maintenance Staff?",
    answer:
      "Yes. In addition to the Property Manager and Super Admin dashboards, the software includes dedicated self-service portals for Property Owners, Tenants, and Maintenance Staff—each with role-specific navigation and permissions.",
  },
  {
    question:
      "Is full property accounting included, or do we need external accounting software?",
    answer:
      "Full property accounting is built directly into the platform. It includes Chart of Accounts, General Ledger, Journal Entries, Bank Reconciliation, Income & Expense tracking, Vendor Bills, Recurring Transactions, Budgets, Taxes, Year-End closing, and Owner Statements.",
  },
  {
    question: "How does the built-in AI Assistant work?",
    answer:
      "The built-in AI Assistant allows managers to query operational and financial data—such as overdue rent, expiring leases, vacant units, maintenance requests, and rent rolls—using natural language. Admins also have full control over enabling the assistant and managing conversation history retention.",
  },
  {
    question: "Can tenants pay rent and upload documents online?",
    answer:
      "Yes. Through the Tenant Portal, residents can view balances, pay rent online (with built-in zero-balance validation to prevent duplicate payments), submit maintenance tickets, register visitors, track packages, and upload categorized documents such as rental agreements and ID proofs.",
  },
  {
    question:
      "How can we schedule a live demo or discuss customization with Kiaan Technology?",
    answer:
      "You can submit the enquiry form below, email us directly at info@kiaantechnology.com, or message/call us on WhatsApp at +91 97521 00980. Our team will walk you through the live software and discuss deployment options.",
  },
];

export const ENQUIRY_INTEREST_OPTIONS: string[] = [
  "Special Launch Offer (₹15,000 – ₹25,000 Package)",
  "Live Product Demo",
  "Full Property Management Platform Deployment",
  "Custom Branding / White-Label Setup",
  "Pricing & Licensing Enquiry",
  "Custom Module / Integration Requirement",
  "General Business Enquiry",
];

export const OFFER_HERO_POINTS: string[] = [
  "Complete Source Code (Your Ownership)",
  "Deployment & Setup Support",
  "Basic Customization Included",
  "Your Business Website (Included)",
  "Available as Web, PWA, Android & iOS Apps",
];

export interface OfferPlatform {
  id: "web" | "pwa" | "android" | "ios" | "website";
  label: string;
}

export const OFFER_PLATFORMS: OfferPlatform[] = [
  { id: "web", label: "Web App" },
  { id: "pwa", label: "PWA App" },
  { id: "android", label: "Android App" },
  { id: "ios", label: "iOS App" },
  { id: "website", label: "Business Website" },
];

export interface OfferInclude {
  icon: "Code2" | "Rocket" | "Sliders" | "Smartphone" | "Globe" | "Headphones";
  title: string;
  description: string;
}

export const OFFER_INCLUDES: OfferInclude[] = [
  {
    icon: "Code2",
    title: "Complete Source Code",
    description: "With full ownership rights",
  },
  {
    icon: "Rocket",
    title: "Deployment Support",
    description: "Setup on your own domain & server",
  },
  {
    icon: "Sliders",
    title: "Basic Customization",
    description: "Logo, brand, colors & business info",
  },
  {
    icon: "Smartphone",
    title: "Multi-Platform Apps",
    description: "Web + PWA + Android + iOS",
  },
  {
    icon: "Globe",
    title: "Business Website",
    description: "A professional website for your business",
  },
  {
    icon: "Headphones",
    title: "Support & Guidance",
    description: "Post-deployment assistance",
  },
];
