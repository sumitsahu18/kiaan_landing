export interface HrmPortal {
  id: string;
  label: string;
  title: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const HRM_PORTALS: HrmPortal[] = [
  {
    id: "admin",
    label: "Admin Control Center",
    title: "Employees, Attendance, Payroll, Invoices & Reports",
    summary:
      "HR administrators manage staff directories, shifts, hourly/daily salary rates, daily attendance logs, automated payroll cycles, invoices, reports, and multi-admin isolated system settings.",
    modules: [
      "Admin Dashboard with Workforce Overview",
      "Employee Management (EMP ID, Machine ID, Dept, Shift, E-Signature)",
      "Daily Attendance Tracking (Present, Absent, Late, Half-Day)",
      "Automated Payroll Cycles (Overtime, UIF, Deductions, Advance Repayment)",
      "Invoices, Exportable Reports & System Settings",
    ],
    outcome: "Centralizes HR administration and eliminates manual spreadsheet payroll calculations.",
  },
  {
    id: "biometric",
    label: "Biometric Cloud Sync",
    title: "Direct ADMS / iClock Device Integration & Live Monitor",
    summary:
      "Connect ZKTeco biometric devices directly to your cloud backend via ADMS push protocol or local sync bridge, mapping device serial numbers and user IDs straight into live attendance logs.",
    modules: [
      "Direct Cloud Push (ADMS / iClock Protocol)",
      "Device Serial Number (SN) Identification per Branch",
      "Automatic Raw Punch Log Capture & Processing",
      "Live Monitor View for Real-Time Check-In & Check-Out",
      "Local Sync Agent Fallback Support (Node / SDK)",
    ],
    outcome: "Connects office biometric machines to your cloud dashboard with zero manual imports.",
  },
  {
    id: "employee",
    label: "Employee Self-Service",
    title: "My Attendance, My Salary & Personal Profile Portal",
    summary:
      "Employees securely log in to view their personal attendance history, check worked hours, access salary and payroll summaries, and manage their profile details.",
    modules: [
      "Personal Employee Dashboard",
      "My Attendance History & Check-In/Out Timestamps",
      "My Salary & Payroll Cycle Breakdown",
      "Profile Details & Saved Signature Management",
      "Secure Role-Based Authentication",
    ],
    outcome: "Improves transparency and reduces repetitive HR inquiries from staff.",
  },
];

export const CORE_FEATURES = [
  {
    title: "Biometric ADMS / iClock Sync",
    desc: "Direct cloud push integration for ZKTeco biometric terminals with serial-number device tracking and raw log processing.",
  },
  {
    title: "Live Workforce Monitor",
    desc: "Track real-time employee check-ins, check-outs, total worked hours, late arrivals, and half-day statuses across shifts.",
  },
  {
    title: "Shift & Staff Management",
    desc: "Manage Morning, Evening, and Night shifts, departments, machine IDs, hourly or daily pay rates, and advance balances.",
  },
  {
    title: "Automated Payroll Engine",
    desc: "Generate cycle-based payroll with gross earnings, overtime, deductions, UIF calculations, advance repayments, and net salary.",
  },
  {
    title: "Invoices & Exportable Reports",
    desc: "Create invoices and export attendance and payroll reports cleanly for accounting, compliance, and management reviews.",
  },
  {
    title: "Employee Self-Service Portal",
    desc: "Dedicated login for employees to view their own attendance logs, salary statements, and profile information.",
  },
];

export const DEMO_CARDS = [
  {
    badge: "HRM & Attendance",
    title: "Biometric Attendance & HRM Suite",
    desc: "Connect biometric terminals with cloud ADMS sync, live check-in monitoring, shift tracking, and automated payroll generation.",
    bullets: ["ADMS / iClock Biometric Sync", "Live Monitor & Shift Attendance"],
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop",
    alt: "Biometric Attendance and HRM Suite dashboard preview",
  },
  {
    badge: "Payroll Automation",
    title: "Automated Payroll & Salary Software",
    desc: "Run hourly or daily salary cycles with automatic overtime, deductions, advance repayments, UIF rules, and net payout summaries.",
    bullets: ["Hourly & Daily Salary Cycles", "Overtime, UIF & Advance Deductions"],
    img: "https://images.unsplash.com/photo-1554224154-26032ffc0d07?q=80&w=900&auto=format&fit=crop",
    alt: "Automated Payroll and Salary Software preview",
  },
  {
    badge: "Self-Service Portal",
    title: "Employee Self-Service Portal",
    desc: "Give employees dedicated access to their daily attendance history, worked hours, salary breakdowns, and personal profile.",
    bullets: ["My Attendance & Punch Logs", "My Salary & Profile Access"],
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=900&auto=format&fit=crop",
    alt: "Employee Self-Service Portal preview",
  },
  {
    badge: "Billing & Analytics",
    title: "HR Reports & Invoice Management",
    desc: "Generate exportable attendance and payroll reports, manage company invoices, and maintain isolated multi-admin records.",
    bullets: ["Invoices & Exportable Reports", "Multi-Admin Data Isolation"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    alt: "HR Reports and Invoice Management preview",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Who is this cloud-based HRM software designed for?",
    a: "It is built as an online human resource management system for small businesses, startups, IT companies, agencies, manufacturing firms, and multi-branch organizations that need centralized HR administration, biometric attendance, and automated payroll.",
  },
  {
    q: "Does this HRM software connect directly with biometric attendance machines?",
    a: "Yes. The backend includes ADMS / iClock routes and device serial-number mapping so compatible biometric terminals (such as ZKTeco) can push punch logs directly to your cloud server.",
  },
  {
    q: "How does shift-based HR administration and employee record management work?",
    a: "Admins manage centralized employee directories with EMP ID, machine ID, department, Morning/Evening/Night shifts, saved e-signatures, and daily Present/Absent/Late/Half-Day attendance statuses.",
  },
  {
    q: "Can automated payroll handle both hourly and daily employee pay rates?",
    a: "Yes. Employee records support both hourly and daily salary types, shift tracking, overtime, deductions, UIF amounts, and advance repayments per payroll cycle.",
  },
  {
    q: "Do employees get their own self-service HR portal?",
    a: "Yes. Employees have a dedicated self-service dashboard with My Attendance, My Salary, and Profile views separate from Admin controls.",
  },
  {
    q: "Can multiple branches or admins use the HR management system separately?",
    a: "Yes. The database schema supports multi-admin data isolation and branch biometric device serial-number tracking across departments and locations.",
  },
  {
    q: "Can Kiaan Technology brand and deploy this HRM platform with our domain?",
    a: "Yes. We customize the software with your logo, brand colors, domain, and server hosting with complete source code ownership options.",
  },
  {
    q: "What is the HRM software pricing and is a free demo available?",
    a: "Our Limited Time Launch Offer provides affordable HRM software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code ownership, responsive web app, and branded business website. Request a free demo walkthrough through the enquiry form or WhatsApp.",
  },
];
