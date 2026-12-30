export const COMPANY_INFO = {
  name: "Kiaan Technology",
  productName: "MedCare Clinical & Billing Platform",
  tagline:
    "Multi-Specialty Medical Practice, Clinical Documentation & Billing Software",
  email: "info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappNumber: "919752100980",
  location: "Indore, MP, India",
  logoPath: "/images/top-selling/midcare/kt-logo.png",
  liveDemoUrl: "https://kiaansoftwaredemo.shop/clinicmanagement/login",
  defaultWhatsappMessage:
    "Hello Kiaan Technology, I am interested in learning more about the Medical Practice Billing & Clinical Documentation Platform. Please share demo details and pricing.",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || COMPANY_INFO.defaultWhatsappMessage
  );
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`;
}

export function buildMailtoUrl({
  subject,
  body,
}: { subject?: string; body?: string } = {}): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${COMPANY_INFO.email}${query ? `?${query}` : ""}`;
}

export const NAV_LINKS = [
  { label: "Offer", href: "#special-offer" },
  { label: "Overview", href: "#overview" },
  { label: "Modules", href: "#features" },
  { label: "Roles", href: "#roles" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#enquiry" },
];

export interface CoreModule {
  id: string;
  icon:
    | "Users"
    | "CalendarCheck"
    | "FileText"
    | "Receipt"
    | "FolderKanban"
    | "ShieldCheck";
  title: string;
  description: string;
  highlights: string[];
}

export const CORE_MODULES: CoreModule[] = [
  {
    id: "patients-cases",
    icon: "Users",
    title: "Patient & Clinical Case Management",
    description:
      "Create each patient and accident or clinical case once, then link every visit, provider, diagnosis, attorney detail, and document to that single unified record.",
    highlights: [
      "Centralized patient directory & intake forms",
      "Accident & multi-specialty case tracking",
      "Attorney & lien information linked per case",
    ],
  },
  {
    id: "appointments-checkin",
    icon: "CalendarCheck",
    title: "Scheduling, Self-Booking & Lobby Check-In",
    description:
      "Manage clinic schedules across providers, accept online requests through a dedicated Patient Self-Booking portal, and track arrivals in a live Lobby Check-In queue.",
    highlights: [
      "Interactive multi-provider appointment calendar",
      "Public Patient Self-Booking portal (/book)",
      "Appointment reminder status tracking & check-in queue",
    ],
  },
  {
    id: "clinical-docs",
    icon: "FileText",
    title: "Multi-Modality Clinical Documentation",
    description:
      "Standardized clinical notes, therapy assessments, and procedure forms tailored to each specialty—eliminating inconsistent standalone templates.",
    highlights: [
      "Pain Management & Physician Consultation forms",
      "Shockwave (ESWT), Laser, TECAR & TPI procedure logs",
      "Behavioral health & trauma counseling session records",
    ],
  },
  {
    id: "billing-cms1500",
    icon: "Receipt",
    title: "Multi-Provider Billing & CMS-1500 Claims",
    description:
      "Generate separate provider bills under the same patient case, manage CPT/ICD fee schedules, preview CMS-1500 red-grid claims, and monitor Accounts Receivable aging.",
    highlights: [
      "Multi-provider bills ledger (4 to 6 providers per case)",
      "Visual CMS-1500 claim form editor & red-grid preview",
      "Payments, adjustments & AR aging summary reports",
    ],
  },
  {
    id: "packet-builder",
    icon: "FolderKanban",
    title: "Documents Repository & Patient Packet Builder",
    description:
      "Stop manually merging scattered PDFs. Organize case files in one repository and assemble complete, structured patient packets for attorneys or insurers.",
    highlights: [
      "Provider cover pages, assessments & final reports",
      "Combined clinical notes & billing statements",
      "Print-ready & exportable structured packet view",
    ],
  },
  {
    id: "admin-compliance",
    icon: "ShieldCheck",
    title: "Administration, RBAC & Audit Logs",
    description:
      "Control staff access with role-based permissions, manage provider profiles and CPT fee schedules, and maintain an administrative audit trail.",
    highlights: [
      "6 role-specific dashboards & route-level guards",
      "Configurable providers, modalities & fee schedules",
      "Security settings, MFA flow & compliance audit logs",
    ],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Patient Intake & Case Setup",
    description:
      "Register patient demographics, insurance or legal lien details, and open a unified clinical or accident case once.",
  },
  {
    step: "02",
    title: "Scheduling & Lobby Check-In",
    description:
      "Book appointments via staff calendar or the patient self-booking portal, track automated reminder status, and check patients in at the front desk.",
  },
  {
    step: "03",
    title: "Clinical & Therapy Documentation",
    description:
      "Doctors, therapists, and counselors record modality-specific assessments, treatment sessions, and AI-assisted clinical notes with formal review.",
  },
  {
    step: "04",
    title: "Multi-Provider Billing & CMS-1500",
    description:
      "Automatically link completed visits to separate provider billing statements, CPT/ICD codes, CMS-1500 claim previews, and AR aging ledgers.",
  },
  {
    step: "05",
    title: "Packet Assembly & Reporting",
    description:
      "Compile cover pages, clinical evaluations, procedure logs, final reports, and billing statements into a single organized packet.",
  },
];

export const AI_FEATURES = [
  {
    title: "AI Clinical Note Drafting",
    description:
      "Generate structured History of Present Illness (HPI) and clinical note drafts directly from patient complaints and case context to reduce repetitive typing.",
  },
  {
    title: "Clinician Review & Approval Queue",
    description:
      "Every AI-generated draft passes through an explicit human-in-the-loop review workflow with Pending Review, Approved, Rejected, and Locked states.",
  },
  {
    title: "Dedicated AI Doctor Note Workspace",
    description:
      "Review, edit, and finalize structured doctor notes linked directly to active patient cases within the legal and documents workflow.",
  },
];

export interface UserRole {
  id: string;
  name: string;
  badge: string;
  summary: string;
  capabilities: string[];
}

export const USER_ROLES: UserRole[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    badge: "Full Practice Control",
    summary:
      "Complete visibility across clinical operations, multi-provider financials, staff management, CPT/ICD fee schedules, executive reports, and audit trails.",
    capabilities: [
      "Practice-wide KPI dashboard & provider filters",
      "Staff, provider & fee schedule configuration",
      "Full billing, CMS-1500, packets & audit logs",
    ],
  },
  {
    id: "receptionist",
    name: "Receptionist",
    badge: "Front Desk & Intake",
    summary:
      "Focused workspace for patient registration, appointment calendar management, lobby check-in queues, and front-desk document uploads.",
    capabilities: [
      "Patient intake & profile updates",
      "Appointments calendar & lobby check-in",
      "Document repository access without billing clutter",
    ],
  },
  {
    id: "doctor",
    name: "Doctor",
    badge: "Attending Physician",
    summary:
      "Clinical workspace for physician consultations, pain management reports, AI note drafting and approval, treatment oversight, and patient packets.",
    capabilities: [
      "Pain management & physician consultation forms",
      "AI Note Assistant & draft approval workflow",
      "Clinical records, treatment sessions & packet builder",
    ],
  },
  {
    id: "therapist",
    name: "Therapist",
    badge: "Therapy & Modalities",
    summary:
      "Streamlined interface for logging Shockwave (ESWT), Class IV Laser, TECAR, and physical therapy procedure forms and recurring treatment sessions.",
    capabilities: [
      "Modality-specific assessment & procedure forms",
      "Treatment session tracking & progress logs",
      "Case documents & packet preparation",
    ],
  },
  {
    id: "counselor",
    name: "Counselor",
    badge: "Behavioral Health",
    summary:
      "Dedicated behavioral health and trauma counseling workflow covering psychiatric reports, session notes, course of care, discharge plans, and view-only billing.",
    capabilities: [
      "Behavioral health & PTSD assessment forms",
      "Session notes, treatment summaries & discharge plans",
      "AI Note Assistant & view-only provider bill ledger",
    ],
  },
  {
    id: "billing-staff",
    name: "Billing Staff",
    badge: "Revenue & Claims",
    summary:
      "Financial operations workspace for multi-provider bills, CMS-1500 claim preparation, payments & adjustments, accounts aging, and practice reports.",
    capabilities: [
      "Multi-provider bills ledger & printable statements",
      "CMS-1500 red-grid claim editor & preview",
      "Payments, adjustments, AR aging & financial reports",
    ],
  },
];

export const BUSINESS_BENEFITS = [
  {
    title: "Zero Duplicate Data Entry",
    description:
      "Enter patient and accident case information once and reuse it automatically across appointments, clinical forms, provider bills, and CMS-1500 claims.",
  },
  {
    title: "Built for Multi-Provider Clinics",
    description:
      "Manage pain management, shockwave therapy, laser therapy, counseling, and additional specialties under one roof with independent provider billing.",
  },
  {
    title: "Faster Attorney & Insurance Packets",
    description:
      "Replace hours of manual document collating with a structured Patient Packet Builder that keeps clinical notes and billing statements aligned.",
  },
  {
    title: "Clear Role Separation",
    description:
      "Give front desk, doctors, therapists, counselors, billing teams, and administrators tailored views so every team member stays focused and accountable.",
  },
];

export const FAQ_ITEMS = [
  {
    question:
      "Who is this Medical Billing & Clinical Documentation Platform designed for?",
    answer:
      "It is built for multi-specialty outpatient clinics, accident and personal injury recovery centers, pain management practices, therapy clinics (Shockwave, Laser, TECAR), behavioral health counseling practices, and medical billing teams managing multi-provider cases.",
  },
  {
    question:
      "How does multi-provider billing work under a single patient case?",
    answer:
      "A single patient case can involve multiple independent providers or treatment modalities. The platform maintains separate provider profiles, CPT/ICD fee schedules, billing statements, and CMS-1500 claim previews while keeping everything linked to one patient case.",
  },
  {
    question: "How do the AI clinical documentation features work?",
    answer:
      "The platform includes an AI Note Assistant and AI Doctor Note workspace to help draft structured clinical notes from patient complaints and case records. All drafts are designed for clinician review with explicit Pending Review, Approved, Rejected, and Locked statuses—never autonomous clinical decisions.",
  },
  {
    question:
      "Can different staff members have restricted access based on their role?",
    answer:
      "Yes. The software includes six role-specific workspaces—Super Admin, Receptionist, Doctor, Therapist, Counselor, and Billing Staff—each with tailored navigation menus and route-level access permissions.",
  },
  {
    question:
      "Can Kiaan Technology customize this platform for our clinic’s workflows and branding?",
    answer:
      "Yes. Kiaan Technology can tailor provider profiles, clinical form templates, branding, backend integrations, and deployment to match your clinic’s operational requirements. Reach out via the enquiry form, email, or WhatsApp to discuss your needs.",
  },
];

export const ENQUIRY_INTEREST_OPTIONS = [
  "Live Product Demo",
  "Custom Clinic Deployment",
  "Multi-Provider Billing & CMS-1500 Module",
  "Clinical Documentation & Packet Builder",
  "Custom Software Development / Integration",
  "Pricing & Licensing Enquiry",
];
