export interface BrandInfo {
  name: string;
  shortName: string;
  productTag: string;
  tagline: string;
  email: string;
  emailHref: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappHref: string;
  whatsappNumber: string;
  liveDemoUrl: string;
  location: string;
  copyrightYear: number;
  logoPath: string;
  heroImagePath: string;
  portalAdminPath: string;
  portalManagerPath: string;
  portalEmployeePath: string;
  portalAuditPath: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface TopStat {
  value: string;
  label: string;
  detail: string;
  iconName: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  shortDesc: string;
  iconName: string;
  highlights: string[];
}

export interface PortalItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  overlayLabel: string;
}

export interface AiMetric {
  label: string;
  value: number;
  color: string;
}

export interface SecurityItem {
  title: string;
  desc: string;
  iconName: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  desc: string;
}

export interface IntegrationItem {
  name: string;
  category: string;
  iconName: string;
  tint: string;
}

export interface OutcomeItem {
  metric: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface DashboardDataPoint {
  month: string;
  value: number;
  baseline: number;
}

export interface DashboardTab {
  id: string;
  label: string;
  kpi1Label: string;
  kpi1Value: string;
  kpi1Delta: string;
  kpi2Label: string;
  kpi2Value: string;
  kpi2Delta: string;
  chartTitle: string;
  data: DashboardDataPoint[];
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice: string;
  periodLabel: string;
  featured: boolean;
  badge?: string;
  cta: string;
  features: string[];
}

export interface FaqItem {
  q: string;
  a: string;
}

export const BRAND: BrandInfo = {
  name: "KIAAN Technology",
  shortName: "KIAAN",
  productTag: "HCM",
  tagline:
    "AI-powered Human Capital Management built for modern enterprises. Unify payroll, attendance, portals, and workforce analytics in one secure platform.",
  email: "info@kiaantechnology.com",
  emailHref: "mailto:info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappDisplay: "+91 97521 00980",
  whatsappHref: "https://wa.me/919752100980",
  whatsappNumber: "919752100980",
  liveDemoUrl: "https://hcm-demo.softwaredemolive.live/",
  location: "Indore, Madhya Pradesh, India",
  copyrightYear: 2026,
  logoPath: "/images/top-selling/hcm/images/kiaan-logo-sm.png",
  heroImagePath: "/images/top-selling/hcm/images/hero-laptop.jpg",
  portalAdminPath: "/images/top-selling/hcm/images/portal-admin.jpg",
  portalManagerPath: "/images/top-selling/hcm/images/portal-manager.jpg",
  portalEmployeePath: "/images/top-selling/hcm/images/portal-employee.jpg",
  portalAuditPath: "/images/top-selling/hcm/images/portal-audit.jpg",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Special Offer", href: "#special-offer" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SECTORS: string[] = [
  "Technology",
  "Logistics",
  "Healthcare",
  "Manufacturing",
  "Private Equity",
  "Retail Solutions",
  "Financial Services",
];

export const TOP_STATS: TopStat[] = [
  {
    value: "10x",
    label: "Faster HR Operations",
    detail: "Automate repetitive cycles & approvals",
    iconName: "Zap",
  },
  {
    value: "99.9%",
    label: "Payroll Accuracy",
    detail: "Automated tax, PF & compliance rules",
    iconName: "ShieldCheck",
  },
  {
    value: "5",
    label: "Unified Role Portals",
    detail: "Tailored views for every team tier",
    iconName: "Layers",
  },
  {
    value: "24/7",
    label: "Dedicated Support",
    detail: "Direct assistance from our team",
    iconName: "Headphones",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "recruitment",
    title: "AI Recruitment",
    shortDesc:
      "Streamline sourcing, interview scheduling, and offer rollouts from one collaborative pipeline.",
    iconName: "UserPlus",
    highlights: [
      "Structured requisition & approval workflows",
      "Unified candidate scorecards & interview feedback",
      "One-click offer letters & pre-onboarding checklists",
      "Zero data re-entry when converting candidates to employees",
    ],
  },
  {
    id: "attendance",
    title: "Smart Attendance",
    shortDesc:
      "Track shifts, remote check-ins, and biometric logs accurately across every branch and timezone.",
    iconName: "Clock",
    highlights: [
      "Web, mobile, geo-fenced & biometric device sync",
      "Flexible roster scheduling & overtime tracking",
      "Automated late-mark and missing-punch alerts",
      "Real-time branch-wise presence visibility",
    ],
  },
  {
    id: "time-leave",
    title: "Time & Leave Tracking",
    shortDesc:
      "Configure custom leave policies, holiday calendars, and instant multi-level manager approvals.",
    iconName: "CalendarCheck2",
    highlights: [
      "Automated accrual, carry-forward & encashment rules",
      "Department-specific holiday & shift calendars",
      "Instant self-service leave balance visibility",
      "Real-time calendar sync to prevent staffing gaps",
    ],
  },
  {
    id: "payroll",
    title: "Automated Payroll",
    shortDesc:
      "Run error-free monthly payroll with automatic attendance sync, deductions, and digital payslips.",
    iconName: "Wallet",
    highlights: [
      "One-click sync with attendance, leave & reimbursements",
      "Configurable earnings, deductions & statutory slabs",
      "Instant downloadable branded PDF payslips",
      "Full audit trail prior to disbursement sign-off",
    ],
  },
  {
    id: "performance",
    title: "Performance & OKRs",
    shortDesc:
      "Align teams around measurable quarterly goals, continuous check-ins, and fair review cycles.",
    iconName: "TrendingUp",
    highlights: [
      "Cascading company, department & individual OKRs",
      "360-degree peer, manager & self-evaluations",
      "Continuous 1:1 feedback logs & recognition notes",
      "Skill matrix insights for promotion planning",
    ],
  },
  {
    id: "expenses",
    title: "Expense Claims",
    shortDesc:
      "Capture receipts digitally, enforce policy limits automatically, and reimburse directly via payroll.",
    iconName: "Receipt",
    highlights: [
      "Category-wise spend caps & approval hierarchies",
      "Digital receipt attachments with instant audit view",
      "Multi-stage finance verification workflows",
      "Seamless payout inclusion in monthly payroll runs",
    ],
  },
  {
    id: "compliance",
    title: "Compliance & Policies",
    shortDesc:
      "Centralize employee handbooks, policy acknowledgments, statutory records, and contract renewals.",
    iconName: "FileCheck2",
    highlights: [
      "Digital policy publishing with signed employee tracking",
      "Centralized KYC & employment document vault",
      "Automated renewal & probation expiry reminders",
      "Export-ready reports for internal & statutory audits",
    ],
  },
  {
    id: "analytics",
    title: "People Analytics",
    shortDesc:
      "Turn live workforce records into clear dashboards for headcount, attrition, cost, and utilization.",
    iconName: "BarChart3",
    highlights: [
      "Live executive overview across departments & locations",
      "Attendance trends, absenteeism & overtime heatmaps",
      "Payroll cost variance & budget forecasting",
      "One-click CSV & PDF reporting exports",
    ],
  },
];

export const PORTALS: PortalItem[] = [
  {
    id: "admin",
    title: "Admin Portal",
    subtitle: "Organization policies, RBAC, branches & system controls",
    image: "/images/top-selling/hcm/images/portal-admin.jpg",
    overlayLabel: "Admin Portal",
  },
  {
    id: "manager",
    title: "Manager Hub",
    subtitle: "Approve leaves, track team attendance & run reviews",
    image: "/images/top-selling/hcm/images/portal-manager.jpg",
    overlayLabel: "Manager Hub",
  },
  {
    id: "employee",
    title: "Employee ESS",
    subtitle: "Self-service payslips, requests, documents & OKRs",
    image: "/images/top-selling/hcm/images/portal-employee.jpg",
    overlayLabel: "Employee ESS",
  },
  {
    id: "audit",
    title: "Audit Control",
    subtitle: "Immutable activity logs, compliance & payroll checks",
    image: "/images/top-selling/hcm/images/portal-audit.jpg",
    overlayLabel: "Audit Control",
  },
  {
    id: "executive",
    title: "Executive Insights",
    subtitle: "Board-ready workforce KPIs, costs & trend forecasting",
    image: "/images/top-selling/hcm/images/portal-admin.jpg",
    overlayLabel: "Executive Insights",
  },
];

export const AI_METRICS: AiMetric[] = [
  { label: "Retention Confidence", value: 94, color: "#158e83" },
  { label: "Shift Optimization", value: 87, color: "#1ba497" },
  { label: "Payroll Readiness", value: 99, color: "#0f6f66" },
];

export const INTELLIGENCE_POINTS: string[] = [
  "Predictive attrition & engagement signals",
  "Automated anomaly detection in timesheets",
  "Instant workforce cost & headcount summaries",
  "Actionable alerts before payroll cut-off dates",
];

export const SECURITY_FEATURES: SecurityItem[] = [
  {
    title: "Role-Based Access Control",
    desc: "Granular permissions ensure every user sees only authorized records.",
    iconName: "KeyRound",
  },
  {
    title: "End-to-End Encryption",
    desc: "All employee and payroll data is encrypted in transit and at rest.",
    iconName: "Lock",
  },
  {
    title: "Immutable Audit Logs",
    desc: "Timestamped history for every approval, edit, and payroll action.",
    iconName: "History",
  },
];

export const SECURITY_BADGES: SecurityItem[] = [
  { title: "RBAC Engine", desc: "Strict multi-tier access isolation", iconName: "Shield" },
  { title: "AES-256 Ready", desc: "Modern cryptographic protection", iconName: "Lock" },
  { title: "GDPR Aligned", desc: "Privacy-first data handling controls", iconName: "GlobeLock" },
  { title: "99.9% Uptime", desc: "Resilient cloud architecture design", iconName: "Activity" },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: "01",
    title: "Setup Org",
    desc: "Configure departments, locations, shifts, and custom leave policies in minutes.",
  },
  {
    step: "02",
    title: "Onboard Teams",
    desc: "Import employee rosters cleanly and invite managers and staff to dedicated portals.",
  },
  {
    step: "03",
    title: "Automate",
    desc: "Connect attendance sync, approval flows, reimbursements, and payroll schedules.",
  },
  {
    step: "04",
    title: "Scale",
    desc: "Track live analytics, OKRs, and compliance as your workforce grows seamlessly.",
  },
];

export const INTEGRATIONS: IntegrationItem[] = [
  { name: "Slack", category: "Team Alerts", iconName: "MessageSquare", tint: "bg-sky-50 text-sky-600" },
  { name: "Google Workspace", category: "SSO & Calendar", iconName: "Mail", tint: "bg-blue-50 text-blue-600" },
  { name: "Microsoft Teams", category: "Notifications", iconName: "Users", tint: "bg-indigo-50 text-indigo-600" },
  { name: "Biometric Sync", category: "Time Clocks", iconName: "Fingerprint", tint: "bg-teal-50 text-teal-600" },
  { name: "Accounting API", category: "Ledger Export", iconName: "Landmark", tint: "bg-amber-50 text-amber-600" },
];

export const OUTCOMES: OutcomeItem[] = [
  {
    metric: "15 hrs",
    title: "Saved per HR manager weekly",
    desc: "Eliminate manual spreadsheets, follow-up emails, and repetitive payroll checks every month.",
    iconName: "Clock",
  },
  {
    metric: "-40%",
    title: "Fewer payroll discrepancies",
    desc: "Direct sync from approved attendance and leave logs reduces last-minute manual corrections.",
    iconName: "TrendingDown",
  },
  {
    metric: "+22%",
    title: "Higher employee engagement",
    desc: "Self-service portals give teams fast access to payslips, requests, and transparent goal tracking.",
    iconName: "Sparkles",
  },
];

export const DASHBOARD_TABS: DashboardTab[] = [
  {
    id: "overview",
    label: "Overview",
    kpi1Label: "Active Employees",
    kpi1Value: "1,248",
    kpi1Delta: "+6.4% this quarter",
    kpi2Label: "On-Time Rate",
    kpi2Value: "98.3%",
    kpi2Delta: "+1.8% vs last month",
    chartTitle: "Workforce Presence & Productivity Index",
    data: [
      { month: "Jan", value: 74, baseline: 68 },
      { month: "Feb", value: 78, baseline: 70 },
      { month: "Mar", value: 82, baseline: 72 },
      { month: "Apr", value: 85, baseline: 74 },
      { month: "May", value: 89, baseline: 76 },
      { month: "Jun", value: 93, baseline: 79 },
      { month: "Jul", value: 98, baseline: 81 },
    ],
  },
  {
    id: "attendance",
    label: "Attendance",
    kpi1Label: "Daily Check-Ins",
    kpi1Value: "1,219",
    kpi1Delta: "97.7% checked in",
    kpi2Label: "Avg Shift Adherence",
    kpi2Value: "96.4%",
    kpi2Delta: "+2.1% improvement",
    chartTitle: "Monthly Attendance Consistency (%)",
    data: [
      { month: "Jan", value: 91, baseline: 88 },
      { month: "Feb", value: 93, baseline: 89 },
      { month: "Mar", value: 92, baseline: 89 },
      { month: "Apr", value: 95, baseline: 90 },
      { month: "May", value: 96, baseline: 91 },
      { month: "Jun", value: 97, baseline: 92 },
      { month: "Jul", value: 98, baseline: 93 },
    ],
  },
  {
    id: "payroll",
    label: "Payroll",
    kpi1Label: "Processed On-Time",
    kpi1Value: "100%",
    kpi1Delta: "Zero late cycles",
    kpi2Label: "Reconciliation Score",
    kpi2Value: "99.9%",
    kpi2Delta: "Automated sync",
    chartTitle: "Payroll Automation Accuracy (%)",
    data: [
      { month: "Jan", value: 94, baseline: 86 },
      { month: "Feb", value: 95, baseline: 88 },
      { month: "Mar", value: 97, baseline: 89 },
      { month: "Apr", value: 98, baseline: 90 },
      { month: "May", value: 99, baseline: 92 },
      { month: "Jun", value: 99.5, baseline: 93 },
      { month: "Jul", value: 99.9, baseline: 94 },
    ],
  },
  {
    id: "performance",
    label: "Performance",
    kpi1Label: "OKR Completion",
    kpi1Value: "88.6%",
    kpi1Delta: "+11.2% QoQ",
    kpi2Label: "Review Turnaround",
    kpi2Value: "4.2 days",
    kpi2Delta: "Down from 14 days",
    chartTitle: "Quarterly Goal Attainment Trend (%)",
    data: [
      { month: "Jan", value: 64, baseline: 58 },
      { month: "Feb", value: 69, baseline: 60 },
      { month: "Mar", value: 75, baseline: 63 },
      { month: "Apr", value: 79, baseline: 66 },
      { month: "May", value: 83, baseline: 68 },
      { month: "Jun", value: 86, baseline: 71 },
      { month: "Jul", value: 89, baseline: 74 },
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter Package",
    tagline: "Essential HR & attendance setup for growing teams.",
    price: "₹15,000",
    originalPrice: "₹35,000",
    periodLabel: "Complete Package",
    featured: false,
    cta: "Get Starter Offer",
    features: [
      "Core employee directory & docs",
      "Attendance & leave tracking",
      "Employee self-service portal",
      "Basic brand customization",
      "Deployment & setup support",
    ],
  },
  {
    id: "complete",
    name: "Complete HCM Suite",
    tagline: "Full source code, portals & business website included.",
    price: "₹20,000",
    originalPrice: "₹50,000+",
    periodLabel: "Best Value Offer",
    featured: true,
    badge: "MOST POPULAR • SAVE 60%+",
    cta: "Get This Offer Now",
    features: [
      "Complete Source Code (Your Ownership)",
      "Automated payroll & digital payslips",
      "Web, PWA, Android & iOS ready",
      "Your Business Website included",
      "Logo, brand colors & setup support",
      "Priority WhatsApp & phone support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise Package",
    tagline: "Multi-branch governance & custom integrations.",
    price: "₹25,000",
    originalPrice: "₹65,000+",
    periodLabel: "Full Custom Suite",
    featured: false,
    cta: "Contact Sales",
    features: [
      "Everything in Complete HCM Suite",
      "Custom workflow & policy engine",
      "Biometric & ERP API integrations",
      "Multi-entity & branch hierarchy",
      "Dedicated onboarding & post-launch support",
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    q: "How quickly can we roll out the KIAAN HCM platform?",
    a: "Most teams complete initial organization setup, policy rules, and employee roster onboarding within a few days, supported directly by our implementation team in Indore.",
  },
  {
    q: "What is included in the ₹15,000 – ₹25,000 Special Offer?",
    a: "You receive the complete HCM source code with full ownership rights, deployment on your server/domain, basic brand customization, Web + PWA + Android & iOS readiness, and a business website.",
  },
  {
    q: "Can it integrate with existing biometric devices and tools?",
    a: "Yes. The platform is designed to sync attendance logs from common biometric hardware, alongside notifications and workflows via Slack, Google Workspace, Microsoft Teams, and REST APIs.",
  },
  {
    q: "Are employee records and payroll data kept secure?",
    a: "Yes. Access is enforced through strict Role-Based Access Control (RBAC), encrypted connections, and immutable audit logs covering every change and payroll approval.",
  },
  {
    q: "Do we get full source code ownership and post-launch support?",
    a: "Yes. Once deployed on your domain and server, you own 100% of the source code with zero recurring license lock-in, backed by post-deployment support and guidance from KIAAN Technology.",
  },
  {
    q: "How do I request a live walkthrough or custom quote?",
    a: "Use the contact form below to submit your enquiry directly via WhatsApp or Email, call us at +91 97521 00980, or write to info@kiaantechnology.com.",
  },
];
