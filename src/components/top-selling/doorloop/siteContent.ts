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
  productName: "Kiaan Property Management Software",
  shortTagline: "All-in-One Cloud-Based Property Management Software",
  description:
    "Cloud-based property management software for landlords, rental businesses, and real estate teams—unifying leasing, property CRM, tenant screening, online rent collection, full property accounting, maintenance work orders, document e-signatures, and 5 portals for owners, tenants, and staff.",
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
    title: "Multi-Property & Unit Management",
    summary:
      "Manage residential, commercial, apartment, and building portfolios across units with bulk import tools and real-time vacancy tracking.",
    highlights: [
      "Property, building, and unit directories",
      "Bulk CSV/Excel property & unit import",
      "Vacancy tracking and multi-property overview",
    ],
  },
  {
    id: "leasing",
    icon: "FileSignature",
    title: "Property CRM, Leasing & Screening",
    summary:
      "Convert rental enquiries into tenants with a property CRM lead pipeline, rental applications, tenant screening wizard, and inspection checklists.",
    highlights: [
      "Property CRM lead pipeline & rental applications",
      "Tenant screening wizard & applicant reports",
      "Rental agreements, renewals & move-in/out inspections",
    ],
  },
  {
    id: "rent",
    icon: "Wallet",
    title: "Online Rent Collection & Payments",
    summary:
      "Automate recurring rent charges, property billing, invoices, payment plans, security deposits, and rental payment tracking with balance validation.",
    highlights: [
      "Automated rent charges, invoices & rent ledger",
      "Online rent collection with zero-balance validation",
      "Security deposits, payment plans & tenant refunds",
    ],
  },
  {
    id: "accounting",
    icon: "Landmark",
    title: "Property Accounting & Reporting",
    summary:
      "Run full double-entry rental and landlord accounting with general ledger, bank reconciliation, expense/income tracking, budgets, and owner statements.",
    highlights: [
      "Chart of accounts, general ledger & journal entries",
      "Bank reconciliation, property budgets & recurring entries",
      "Vendor bills, tax tracking, year-end & owner statements",
    ],
  },
  {
    id: "maintenance",
    icon: "Wrench",
    title: "Property Maintenance & Work Orders",
    summary:
      "Manage property repairs, work orders, preventive maintenance schedules, inspections, assets, and vendor invoices from one operations hub.",
    highlights: [
      "Work orders, preventive maintenance & schedules",
      "Property asset tracking, inventory & violations log",
      "Vendor directory, assignments & vendor invoices",
    ],
  },
  {
    id: "documents",
    icon: "FolderLock",
    title: "Property Document & E-Signatures",
    summary:
      "Store, request, share, and electronically sign rental agreements, property contracts, and compliance documents with full version history.",
    highlights: [
      "Document folders, templates & version control",
      "Built-in electronic contract signing viewer",
      "Granular permissions, requests & audit trail",
    ],
  },
  {
    id: "communication",
    icon: "MessageSquare",
    title: "Tenant & Owner Communication Hub",
    summary:
      "Keep tenant and owner conversations organized across a shared inbox, real-time chat, email, SMS, scheduled messages, and announcements.",
    highlights: [
      "Real-time unified chat hub & shared inbox",
      "Email, SMS, templates & scheduled reminders",
      "Property-wide announcements & updates",
    ],
  },
  {
    id: "reports",
    icon: "BarChart3",
    title: "Property Financial Reporting",
    summary:
      "Export audit-ready operational and property financial reports in PDF and Excel with strict company-level access controls.",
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
      "It is designed as all-in-one property management software for small landlords, rental businesses, apartment owners, commercial building operators, property managers, and real estate companies managing single or multiple properties.",
  },
  {
    question:
      "Does it include a tenant portal, owner portal, and maintenance staff workspace?",
    answer:
      "Yes. Alongside the Property Manager and Super Admin dashboards, the platform includes dedicated self-service portals for Property Owners, Tenants, and Maintenance Staff—each with role-specific permissions and navigation.",
  },
  {
    question:
      "Is property accounting and landlord accounting built in?",
    answer:
      "Yes. Full double-entry property accounting is built in, including Chart of Accounts, General Ledger, Journal Entries, Bank Reconciliation, Property Income & Expense Tracking, Vendor Bills, Recurring Entries, Budgets, Taxes, Year-End Closing, and Owner Statements.",
  },
  {
    question: "Does it support property CRM, tenant screening, and rental agreements?",
    answer:
      "Yes. Manage rental enquiries and leads in the built-in property CRM, accept online rental applications, run the applicant screening wizard, prepare rental agreements and renewals, conduct move-in/out inspections, and collect electronic signatures.",
  },
  {
    question: "Can tenants pay rent online and submit maintenance requests?",
    answer:
      "Yes. Through the Tenant Portal, residents can view balances, pay rent online (with zero-balance validation to prevent duplicate payments), submit maintenance work orders, register visitors, track packages, and upload agreements and ID proofs.",
  },
  {
    question: "How does automated billing and scheduled communication work?",
    answer:
      "You can automate recurring rent charges and invoices on the rent ledger and send scheduled email, SMS, or in-app messages and announcements to keep tenants and owners informed.",
  },
  {
    question: "How does the built-in AI Assistant help property managers?",
    answer:
      "The built-in AI Assistant lets property managers query operational and financial data—such as overdue rent, expiring leases, vacant units, maintenance requests, and rent rolls—using natural language with admin-controlled history retention.",
  },
  {
    question: "What is the pricing for this affordable property management software?",
    answer:
      "Our Limited Time Launch Offer is priced between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code ownership, Web, PWA, Android & iOS apps, a branded business website, deployment support, and basic customization.",
  },
  {
    question:
      "Is a property management software free demo available?",
    answer:
      "Yes. You can try the free live demo online right now, submit the enquiry form below, email info@kiaantechnology.com, or chat on WhatsApp at +91 97521 00980 for a guided walkthrough and customization quote.",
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
