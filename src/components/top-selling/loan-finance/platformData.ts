export interface RolePortal {
  id: string;
  label: string;
  title: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const ROLE_PORTALS: RolePortal[] = [
  {
    id: "employee",
    label: "Borrower / Employee",
    title: "Digital Loan Application & Self-Service Portal",
    summary:
      "Applicants submit structured loan applications with automatic net-income calculation, salary-frequency-based term scales, supporting document uploads, mandatory compliance acknowledgements, and digital signatures.",
    modules: [
      "Guided Loan Application Form (draw, upload, or mobile-link signature)",
      "Real-Time Application Status & Processing Notices",
      "Downloadable PDF Statements & Final Settlement Letters",
      "Formal Decline Letters with Clear Rejection Reasons",
      "Letters & Documents Center + Applicant Profile",
    ],
    outcome: "Reduces manual paperwork and gives borrowers clear visibility at every stage.",
  },
  {
    id: "hr",
    label: "HR Verification",
    title: "Employer Verification Queue & Remittance Reporting",
    summary:
      "Employer HR teams review pending employee loan applications, manage employee records, and generate company-filtered remittance, new loan, and overdue reports.",
    modules: [
      "Pending Verification Queue & Detailed Applicant Review",
      "Employee Registry & Company Profile Management",
      "Remittance Advices & Payroll Deduction Tracking",
      "New Loans Report & Overdue Report with Company Filters",
      "HR Activity Reports & Dashboards",
    ],
    outcome: "Verifies employment and payroll capacity accurately before credit approval.",
  },
  {
    id: "credit",
    label: "Credit & Risk",
    title: "Credit Queue, Risk Reviews & Final Outcome Decisions",
    summary:
      "Credit officers inspect full loan applications, review applicant financial profiles and supporting documents, assess risk, and record final approval or decline outcomes.",
    modules: [
      "Dedicated Credit Assessment Dashboard",
      "Structured Credit Queue & Full Loan Application View",
      "Applicant Credit Profile & Income/Expense Review",
      "Risk Reviews & Policy Alerts",
      "Final Outcome Tracking & Status Updates",
    ],
    outcome: "Standardizes underwriting decisions with clear financial review trails.",
  },
  {
    id: "finance",
    label: "Finance & Treasury",
    title: "Payouts, Batch Processing, Settlements & Write-Offs",
    summary:
      "Finance teams manage loan disbursements, per-company batch reconciliation, previous-loan settlements, journal write-offs, and date-range financial reporting.",
    modules: [
      "Finance Dashboard & Payout Queue",
      "Per-Company Batch Processing & Reconciliation",
      "Dedicated Settlement Capture Module",
      "Journal Write Offs with Manual Override Support",
      "Date-Filtered Finance Reports & Transaction History",
    ],
    outcome: "Keeps disbursements, repayments, and accounting adjustments organized per company.",
  },
  {
    id: "recovery",
    label: "Recovery",
    title: "Collections Case Tracking & Reinstatement Controls",
    summary:
      "Recovery teams monitor overdue accounts, track monthly movements into recovery, review write-off eligibility for non-paying loans, and reinstate payroll deductions.",
    modules: [
      "Recovery Dashboard with Monthly Movement Metrics",
      "Recovery Case List & Individual Case Detail Views",
      "Payment Tracking & Collection Follow-Ups",
      "Non-Payment Write-Off Identification Controls",
      "Reinstatement Options (Original or New Entity)",
    ],
    outcome: "Improves visibility on delinquent accounts and streamlines reinstatement workflows.",
  },
  {
    id: "management",
    label: "Management",
    title: "Portfolio Analytics, Age Analysis & Investor Center",
    summary:
      "Executives access date-range portfolio insights, 30/60/90/120+ day age analysis, loan reason charts, investor reporting views, audit trails, and system backups.",
    modules: [
      "Executive Management Dashboard with Global Date Filters",
      "Age Analysis Reports (30, 60, 90, 120+ Days)",
      "Investor Center with Portfolio Charts & Percentages",
      "Loan Reason & Demographic Breakdown Reports",
      "Audit Trail & System Backups Center",
    ],
    outcome: "Equips leadership and investors with clear, filterable portfolio oversight.",
  },
  {
    id: "admin",
    label: "System Admin",
    title: "User Roles, Permissions, Email Settings & Audit Logs",
    summary:
      "Administrators govern application statuses, payment processing, user and role permissions, document templates, email settings, and full platform audit logs.",
    modules: [
      "Admin Overview & Application Status Management",
      "User Management & Role Permissions Matrix",
      "Payment Processing & System Controls",
      "Document Center & Email Configuration",
      "Complete System Audit Logs",
    ],
    outcome: "Centralizes security, role-based access, and operational governance.",
  },
];

export const CORE_FEATURES = [
  {
    title: "7 Role-Based Dashboards",
    desc: "Dedicated workspaces for Borrowers, HR, Credit, Finance, Recovery, Management, and System Admins with controlled access.",
  },
  {
    title: "Structured Loan Origination",
    desc: "Multi-step applications with auto net-income math, frequency-scaled loan terms, document uploads, and digital signatures.",
  },
  {
    title: "Automated PDF Document Engine",
    desc: "Generate clean PDF statements, final settlement letters, formal decline letters, and remittance advices on demand.",
  },
  {
    title: "Batch Processing & Settlements",
    desc: "Per-company reconciliation, payout queues, dedicated settlement capture, and journal write-off controls with overrides.",
  },
  {
    title: "Age Analysis & Investor Center",
    desc: "Filterable 30/60/90/120+ day aging reports, loan reason charts, demographic insights, and investor-ready summaries.",
  },
  {
    title: "Audit Trail & System Backups",
    desc: "Complete activity logging across approvals, payments, and recovery actions alongside dedicated system backup tools.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Who is this Loan & Finance Management Software built for?",
    a: "It is designed as cloud-based loan management software for NBFCs, microfinance institutions, lending businesses, employer-backed loan programs, and finance teams that need structured workflows from application to recovery.",
  },
  {
    q: "Does the platform include loan origination, credit assessment, and disbursement workflows?",
    a: "Yes. Borrowers submit guided loan applications with net-income calculations, document uploads, and digital signatures. Applications flow through HR verification, credit and risk assessment, approval/decline outcome letters, and finance payout queues.",
  },
  {
    q: "How are EMI tracking, repayments, settlements, and recovery collections handled?",
    a: "Finance teams run per-company batch processing, repayment reconciliation, settlement capture, and journal write-offs, while Recovery portals monitor overdue accounts, follow-ups, write-off eligibility, and payroll reinstatement controls.",
  },
  {
    q: "Does the software support separate portals for different lending departments?",
    a: "Yes. It includes 7 role-based portals for Borrowers/Employees, HR Verification, Credit & Risk Officers, Finance & Treasury, Recovery & Collections, Executive Management, and System Administrators.",
  },
  {
    q: "How are loan documents and digital signatures handled?",
    a: "Applicants can upload supporting documents and sign by drawing, uploading an image, or using a mobile link. The automated PDF engine generates statements, final settlement letters, decline letters, and remittance advices on demand.",
  },
  {
    q: "Can finance and management teams view aging reports and investor analytics?",
    a: "Yes. Reports across HR, Finance, and Management support company-level filtering and date-range selection, including 30/60/90/120+ day age analysis, audit trails, system backups, and Investor Center portfolio charts.",
  },
  {
    q: "Can this loan management system be customized with our branding and domain?",
    a: "Yes. Kiaan Technology deploys the platform with your logo, brand colors, custom domain, server setup, and complete source code ownership options.",
  },
  {
    q: "What is the loan management software pricing and is a free demo available?",
    a: "Our Limited Time Launch Offer provides affordable loan & finance management software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code, responsive web app, and branded business website. Explore the free live demo online or request a guided walkthrough.",
  },
];
