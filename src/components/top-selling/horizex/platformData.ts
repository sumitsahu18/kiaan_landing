export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  productLabel: string;
  email: string;
  emailHref: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  liveDemoHref: string;
  locationFull: string;
  locationShort: string;
  logoPath: string;
}

export const COMPANY: CompanyInfo = {
  name: "KIAAN Technology",
  shortName: "KIAAN",
  tagline: "Real Estate Management",
  productLabel: "Property Management SaaS",
  email: "info@kiaantechnology.com",
  emailHref: "mailto:info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappDisplay: "+91 97521 00980",
  whatsappHref: "https://wa.me/919752100980",
  liveDemoHref: "https://kiaansoftwaredemo.shop/realestatex",
  locationFull: "Indore, Madhya Pradesh, India",
  locationShort: "Indore, MP, India",
  logoPath: "/images/top-selling/horizex/kiaan-logo.png",
};

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Platform", href: "#platform" },
  { label: "Portals", href: "#portals" },
  { label: "Modules", href: "#modules" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export interface PortalSidebarGroup {
  heading: string;
  items: string[];
}

export interface PortalHighlight {
  label: string;
  detail: string;
}

export interface PortalItem {
  id: "admin" | "tenant" | "owner";
  label: string;
  fullTitle: string;
  roleHint: string;
  dotClass: string;
  borderActiveClass: string;
  accentText: string;
  accentBg: string;
  summary: string;
  sidebarGroups: PortalSidebarGroup[];
  highlights: PortalHighlight[];
}

export const PORTALS: PortalItem[] = [
  {
    id: "admin",
    label: "Admin",
    fullTitle: "Admin & Operations Console",
    roleHint: "Admin • Property Manager • Accountant • Staff",
    dotClass: "bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.9)]",
    borderActiveClass: "border-blue-400/50 bg-blue-500/10 text-white",
    accentText: "text-blue-300",
    accentBg: "bg-blue-500/15 border-blue-400/30",
    summary:
      "Central command workspace covering portfolio setup, leasing workflows, financial ledger management, legal tracking, communication hubs, and workforce payroll.",
    sidebarGroups: [
      {
        heading: "Portfolio",
        items: [
          "Overview Dashboard",
          "Vacancy & Revenue",
          "Properties & Buildings",
          "Units & Bedroom Mode",
        ],
      },
      {
        heading: "Leasing & Finance",
        items: [
          "Rental Applications",
          "Leases & Renewals",
          "Rent Roll & Invoices",
          "Accounting & QuickBooks",
        ],
      },
      {
        heading: "Operations",
        items: [
          "Inspections & Unit Prep",
          "TAL Legal Cases",
          "Email & SMS Hubs",
          "Payroll & Attendance",
        ],
      },
    ],
    highlights: [
      {
        label: "Multi-Window Workspace",
        detail:
          "Manage parallel operational tabs and split views across active modules.",
      },
      {
        label: "Granular Permissions",
        detail:
          "Control access for company admins, managers, accountants, and coworkers.",
      },
      {
        label: "Insurance & Document Trails",
        detail:
          "Centralize insurance alerts, lease documents, and shared notes.",
      },
    ],
  },
  {
    id: "tenant",
    label: "Tenant",
    fullTitle: "Tenant Self-Service Portal",
    roleHint: "Active Residents • Invited Applicants",
    dotClass: "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]",
    borderActiveClass: "border-emerald-400/50 bg-emerald-500/10 text-white",
    accentText: "text-emerald-300",
    accentBg: "bg-emerald-500/15 border-emerald-400/30",
    summary:
      "A clear resident workspace where tenants onboard via invitation links, inspect active leases, review rent invoices, submit repair tickets, and manage records.",
    sidebarGroups: [
      {
        heading: "Residence",
        items: [
          "Tenant Dashboard",
          "Lease Agreement",
          "Document Library",
          "Insurance Records",
        ],
      },
      {
        heading: "Payments",
        items: ["Rent Invoices", "Payment History", "Reports"],
      },
      {
        heading: "Support",
        items: [
          "Maintenance Tickets",
          "Vehicle Registration",
          "Communication Hub",
          "Profile Settings",
        ],
      },
    ],
    highlights: [
      {
        label: "Guided Invite Onboarding",
        detail:
          "Secure token-based tenant invitation route directly into the portal.",
      },
      {
        label: "Direct Maintenance Tracking",
        detail:
          "Submit repair requests and monitor ticket updates from one place.",
      },
      {
        label: "Transparent Lease & Billing",
        detail:
          "Easy access to lease details, invoices, payments, and insurance docs.",
      },
    ],
  },
  {
    id: "owner",
    label: "Owner",
    fullTitle: "Property Owner Portal",
    roleHint: "Asset Owners • Portfolio Stakeholders",
    dotClass: "bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.9)]",
    borderActiveClass: "border-purple-400/50 bg-purple-500/10 text-white",
    accentText: "text-purple-300",
    accentBg: "bg-purple-500/15 border-purple-400/30",
    summary:
      "Dedicated visibility for property owners to monitor assigned buildings, rent roll status, financial statements, downloadable reports, and manager communications.",
    sidebarGroups: [
      {
        heading: "Portfolio",
        items: ["Owner Dashboard", "Assigned Properties", "Rent Roll View"],
      },
      {
        heading: "Financials",
        items: ["Financial Statements", "Portfolio Reports"],
      },
      {
        heading: "Account",
        items: ["Owner Communication", "Profile Preferences"],
      },
    ],
    highlights: [
      {
        label: "Real-Time Portfolio Clarity",
        detail:
          "View assigned buildings and rent roll status without admin clutter.",
      },
      {
        label: "Financial Reporting Access",
        detail:
          "Review financial summaries and structured owner portfolio reports.",
      },
      {
        label: "Direct Manager Channel",
        detail:
          "Keep communication threads organized inside the Owner Portal.",
      },
    ],
  },
];

export type ModuleIconName =
  | "ArrowLeftRight"
  | "BarChart3"
  | "BookOpenCheck"
  | "Building2"
  | "CheckCircle2"
  | "ClipboardCheck"
  | "ClipboardPlus"
  | "Clock"
  | "FileSignature"
  | "FolderOpen"
  | "Landmark"
  | "Layers"
  | "LifeBuoy"
  | "Mail"
  | "MessageSquare"
  | "Receipt"
  | "RefreshCw"
  | "RotateCcw"
  | "Scale"
  | "ShieldAlert"
  | "TableProperties"
  | "UserCog"
  | "Users"
  | "Wallet"
  | "Wrench";

export interface ModuleItem {
  icon: ModuleIconName;
  title: string;
  description: string;
}

export interface ModuleCategory {
  id: string;
  label: string;
  icon: ModuleIconName;
  description: string;
  items: ModuleItem[];
}

export const MODULE_CATEGORIES: ModuleCategory[] = [
  {
    id: "portfolio",
    label: "Portfolio & Leasing",
    icon: "Building2",
    description:
      "End-to-end structure for companies, buildings, units, bedroom rentals, tenants, and lease lifecycles.",
    items: [
      {
        icon: "Building2",
        title: "Properties & Buildings",
        description:
          "Organize multiple companies, buildings, and property detail views in a single directory.",
      },
      {
        icon: "Layers",
        title: "Units & Bedroom Mode",
        description:
          "Configure whole-unit or individual bedroom rentals with dedicated rental mode switching.",
      },
      {
        icon: "CheckCircle2",
        title: "Unit Readiness & Vacancy",
        description:
          "Track unit prep status alongside a dedicated vacancy dashboard to reduce downtime.",
      },
      {
        icon: "FileSignature",
        title: "Applications & Leases",
        description:
          "Process rental applications, create standard or bedroom leases, and manage lease renewals.",
      },
      {
        icon: "Users",
        title: "Tenants, Owners & Vehicles",
        description:
          "Maintain structured tenant directories, vehicle records, and property owner profiles.",
      },
      {
        icon: "TableProperties",
        title: "Rent Roll Dashboard",
        description:
          "Consolidate active leases, occupancy status, and billing schedules in one live view.",
      },
    ],
  },
  {
    id: "finance",
    label: "Finance & Accounting",
    icon: "Landmark",
    description:
      "Structured bookkeeping, rent collection, tax configuration, and external accounting sync.",
    items: [
      {
        icon: "Receipt",
        title: "Invoices & Rent Collection",
        description:
          "Generate rent invoices, record new payments, and track received and outstanding balances.",
      },
      {
        icon: "RotateCcw",
        title: "Refunds & Adjustments",
        description:
          "Handle credits, deposit adjustments, and refund workflows with clear ledger records.",
      },
      {
        icon: "BookOpenCheck",
        title: "Accounting & Chart of Accounts",
        description:
          "Maintain a complete accounting ledger, categorized chart of accounts, and tax settings.",
      },
      {
        icon: "ArrowLeftRight",
        title: "Bookkeeping & Reconciliation",
        description:
          "Manage bank accounts, transactions, inter-account transfers, and bank reconciliation.",
      },
      {
        icon: "RefreshCw",
        title: "QuickBooks Sync",
        description:
          "Connect accounting workflows through dedicated QuickBooks synchronization settings.",
      },
      {
        icon: "BarChart3",
        title: "Revenue & Financial Reports",
        description:
          "Monitor revenue dashboards and structured bookkeeping and owner financial reports.",
      },
    ],
  },
  {
    id: "operations",
    label: "Maintenance & Legal",
    icon: "Wrench",
    description:
      "Field workflows, inspections, repair tracking, insurance monitoring, and tribunal legal cases.",
    items: [
      {
        icon: "Wrench",
        title: "Maintenance & Repairs",
        description:
          "Coordinate ongoing maintenance tasks and internal repair tracking across properties.",
      },
      {
        icon: "ClipboardPlus",
        title: "Public Repair Request Routes",
        description:
          "Dedicated repair request entry points allowing residents to report issues quickly.",
      },
      {
        icon: "LifeBuoy",
        title: "Support Tickets",
        description:
          "Centralized ticket queues keeping operational issues visible from intake to resolution.",
      },
      {
        icon: "ClipboardCheck",
        title: "Move-In / Move-Out Inspections",
        description:
          "Structured inspection templates, response groups, unit-prep workflows, and checklists.",
      },
      {
        icon: "ShieldAlert",
        title: "Insurance Alerts",
        description:
          "Monitor tenant insurance status and surface timely alerts before policies expire.",
      },
      {
        icon: "Scale",
        title: "TAL Legal Cases & Calendar",
        description:
          "Track legal proceedings, case details, and scheduled dates in a dedicated legal calendar.",
      },
    ],
  },
  {
    id: "comms",
    label: "Comms & Workforce",
    icon: "MessageSquare",
    description:
      "Omnichannel email and SMS tools, shared documents, team management, and built-in payroll.",
    items: [
      {
        icon: "Mail",
        title: "Email Composer & Templates",
        description:
          "Draft outbound emails, reuse standardized templates, and inspect full email history.",
      },
      {
        icon: "MessageSquare",
        title: "SMS Inbox & Campaigns",
        description:
          "Handle two-way SMS conversations, reusable templates, and targeted SMS campaigns.",
      },
      {
        icon: "FolderOpen",
        title: "Document Library & Notes Hub",
        description:
          "Store property documents and organize collaborative operational notes by record.",
      },
      {
        icon: "UserCog",
        title: "Team & Permissions",
        description:
          "Manage staff roles, coworker permissions, and user profiles from one control panel.",
      },
      {
        icon: "Clock",
        title: "Attendance, Shifts & Leaves",
        description:
          "Track employee schedules, shift logs, leave requests, and overtime records.",
      },
      {
        icon: "Wallet",
        title: "Payroll Processing",
        description:
          "Run payroll cycles using the integrated employee directory, dashboard, and timeline.",
      },
    ],
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Configure Your Portfolio",
    description:
      "Add companies, buildings, units, and owner records. Set up whole-unit or bedroom rental modes and assign staff permissions.",
  },
  {
    step: "02",
    title: "Onboard Tenants & Leases",
    description:
      "Process rental applications, invite residents to the Tenant Portal, issue leases, and keep renewals and insurance records organized.",
  },
  {
    step: "03",
    title: "Run Billing & Accounting",
    description:
      "Track invoices, rent collection, bank reconciliation, chart of accounts, tax rules, and sync cleanly with QuickBooks.",
  },
  {
    step: "04",
    title: "Coordinate Workflows & Portals",
    description:
      "Manage inspections, repair tickets, TAL legal calendars, Email/SMS hubs, and staff payroll while owners and tenants stay informed.",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What type of platform is showcased on this page?",
    a: "It is a comprehensive Property Management SaaS platform designed for real estate teams, combining portfolio management, leasing, rent roll, accounting, maintenance workflows, legal case tracking, communication hubs, and staff payroll.",
  },
  {
    q: "Which user portals are included in the architecture?",
    a: "The system provides three separate portals: an Admin & Operations Console (for admins, property managers, accountants, maintenance staff, and coworkers), an Owner Portal, and a Tenant Self-Service Portal.",
  },
  {
    q: "Does the platform support accounting and QuickBooks integration?",
    a: "Yes. Alongside rent invoicing, payment tracking, refunds, and financial reports, the platform includes an accounting ledger, chart of accounts, bank reconciliation, tax settings, and dedicated QuickBooks sync settings.",
  },
  {
    q: "Can it handle both whole-unit and bedroom-based rentals?",
    a: "Yes. The unit management architecture includes dedicated bedroom setup, bedroom lease creation, and rental mode switching routes.",
  },
  {
    q: "Does it include Email, SMS, and Employee Payroll?",
    a: "Yes. The platform includes an Email composer with templates, two-way SMS inbox & campaigns, attendance & shift tracking, and integrated payroll processing.",
  },
  {
    q: "How can I contact KIAAN Technology for a walkthrough or deployment?",
    a: "You can reach KIAAN Technology directly via WhatsApp or Phone at +91 97521 00980, or send an email to info@kiaantechnology.com. We are based in Indore, Madhya Pradesh, India.",
  },
];
