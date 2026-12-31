export const BRAND = {
  company: "KIAAN Technology",
  productName: "KIAAN HealthOS",
  tagline: "Medical Billing & Clinical Practice Management Platform",
  logoPath: "/images/top-selling/zealthos/images/kiaan-logo.png",
  email: "info@kiaantechnology.com",
  emailHref: "mailto:info@kiaantechnology.com",
  phoneDisplay: "+91 97521 00980",
  phoneHref: "tel:+919752100980",
  whatsappDisplay: "+91 97521 00980",
  whatsappHref:
    "https://wa.me/919752100980?text=Hello%20KIAAN%20Technology%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20healthcare%20practice%20management%20platform.",
  liveDemoHref: "https://kiaansoftwaredemo.shop/zealthos",
  location: "Indore, Madhya Pradesh, India",
  locationShort: "Indore, MP, India",
};

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Preview", href: "#preview" },
  { label: "Specialties", href: "#specialties" },
  { label: "Estimator", href: "#estimator" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export interface SandboxAppointment {
  id: string;
  time: string;
  client: string;
  discipline: string;
  service: string;
  room: string;
  status: string;
  statusTone: "emerald" | "indigo" | "amber" | "violet";
  billingNote: string;
  summary: string;
}

export const SANDBOX_APPOINTMENTS: SandboxAppointment[] = [
  {
    id: "apt-1",
    time: "09:00 – 09:45",
    client: "Sample Client A",
    discipline: "Physiotherapy",
    service: "Initial Musculoskeletal Assessment",
    room: "Room 2",
    status: "Checked In",
    statusTone: "emerald",
    billingNote: "NDIS Plan-Managed • Support line ready",
    summary: "Baseline range-of-motion intake and home exercise plan review.",
  },
  {
    id: "apt-2",
    time: "10:00 – 10:45",
    client: "Sample Client B",
    discipline: "Physiotherapy",
    service: "Clinical Rehab & Follow-up",
    room: "Studio A",
    status: "In Session",
    statusTone: "indigo",
    billingNote: "Medicare EPC • Item 10960 (Session 3/5)",
    summary: "Progressing loaded strengthening routine; pain trend tracked.",
  },
  {
    id: "apt-3",
    time: "11:15 – 12:00",
    client: "Sample Client C",
    discipline: "Podiatry",
    service: "Biomechanical Gait Screening",
    room: "Room 1",
    status: "Upcoming",
    statusTone: "amber",
    billingNote: "Private Health • Itemized receipt draft",
    summary:
      "Pre-session orthotic order notes and foot-screening template attached.",
  },
  {
    id: "apt-4",
    time: "13:30 – 14:15",
    client: "Sample Client D",
    discipline: "Speech Pathology",
    service: "Capacity Building Review",
    room: "Telehealth",
    status: "Confirmed",
    statusTone: "violet",
    billingNote: "NDIS Capacity Building • Summary queued",
    summary:
      "Goal attainment review prepared with shared caregiver update draft.",
  },
];

export interface SpecialtyItem {
  id: "physio" | "psych" | "podiatry" | "speech" | "ot";
  name: string;
  badge: string;
  headline: string;
  description: string;
  templateTitle: string;
  codeSample: string;
  points: string[];
  sections: { label: string; text: string }[];
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "physio",
    name: "Physiotherapy",
    badge: "EPC & NDIS Workflows",
    headline: "Biomechanical assessments & structured rehab notes",
    description:
      "Organize joint range-of-motion charts, visual pain mapping, exercise prescriptions, and chronic disease management billing in one calm workspace.",
    templateTitle: "SOAP: Lower Limb & Lumbar Assessment",
    codeSample: "MBS Item 10960  |  NDIS Therapy Support Line",
    points: [
      "Body chart annotation and visual pain tracking",
      "Structured home exercise plan documentation",
      "GP progress referral letter drafting",
    ],
    sections: [
      {
        label: "S — Subjective",
        text: "Reports gradual reduction in tendon discomfort following eccentric loading plan.",
      },
      {
        label: "O — Objective",
        text: "Knee flexion improved; bilateral symmetry observed across functional squat screen.",
      },
      {
        label: "P — Plan",
        text: "Continue progressive strength protocol and schedule 2-week reassessment.",
      },
    ],
  },
  {
    id: "psych",
    name: "Psychology",
    badge: "MHTP & Telehealth",
    headline: "Outcome tracking inside an encrypted session space",
    description:
      "Keep psychometric assessments, telehealth scheduling, and Mental Health Treatment Plan review reminders cleanly connected to each client file.",
    templateTitle: "Clinical Formulation: CBT Progress Note",
    codeSample: "MBS Item 80110  |  Encrypted Telehealth Ready",
    points: [
      "Structured outcome score tracking (DASS-21, K10, GAD-7)",
      "Pre-session client intake & self-assessment workflows",
      "Six-session GP review reminder tracking",
    ],
    sections: [
      {
        label: "Focus",
        text: "Cognitive reframing strategies and sleep routine stabilization reviewed.",
      },
      {
        label: "Measures",
        text: "Self-report questionnaire logged securely inside encrypted client record.",
      },
      {
        label: "Next Step",
        text: "Review progress against treatment plan goals prior to upcoming GP letter.",
      },
    ],
  },
  {
    id: "podiatry",
    name: "Podiatry",
    badge: "DVA & Biomechanics",
    headline: "Foot screening, orthotic tracking & provider billing",
    description:
      "Streamline diabetic foot risk assessments, neuro-vascular notes, orthotic lab orders, and scheme-specific claim exports without switching tools.",
    templateTitle: "Neuro-Vascular & Biomechanical Screening",
    codeSample: "DVA Item F004  |  MBS Item 10962",
    points: [
      "Orthotic lab order status and tracking notes",
      "Vascular Doppler and monofilament checklists",
      "Structured DVA and private health claim exports",
    ],
    sections: [
      {
        label: "Screening",
        text: "Monofilament and pedal pulse checks completed and recorded symmetrically.",
      },
      {
        label: "Devices",
        text: "Custom orthotic review scheduled; wear-in guidance shared with patient.",
      },
      {
        label: "Billing",
        text: "Appropriate provider item code linked directly to completed appointment.",
      },
    ],
  },
  {
    id: "speech",
    name: "Speech Pathology",
    badge: "NDIS Core & Capacity",
    headline: "Communication goals & clear NDIS reporting",
    description:
      "Track articulation, language milestones, and dysphagia assessments alongside structured end-of-plan summaries for families and coordinators.",
    templateTitle: "NDIS Plan Review & Capacity Building Report",
    codeSample: "NDIS Capacity Building Support Category",
    points: [
      "Goal attainment tracking matrices",
      "Structured end-of-plan progress report drafts",
      "Shared updates for caregivers and educators",
    ],
    sections: [
      {
        label: "Goal Area",
        text: "Functional expressive communication in classroom and home environments.",
      },
      {
        label: "Progress",
        text: "Consistent use of visual cues logged across consecutive therapy sessions.",
      },
      {
        label: "Summary",
        text: "Draft review report ready for clinician verification and plan export.",
      },
    ],
  },
  {
    id: "ot",
    name: "Occupational Therapy",
    badge: "Home & Workplace",
    headline: "Sensory profiles, ergonomics & daily living reviews",
    description:
      "Coordinate home modification notes, functional matrices, assistive equipment trials, and plan manager invoicing without duplicate data entry.",
    templateTitle: "Functional Living & Equipment Review",
    codeSample: "NDIS Assistive Tech  |  Workplace Assessment",
    points: [
      "Equipment trial quotes and supplier follow-ups",
      "Home safety checklists with supporting attachments",
      "Plan Manager & Support Coordinator invoice workflows",
    ],
    sections: [
      {
        label: "Environment",
        text: "Home entry and bathroom access checklist completed with recommendations.",
      },
      {
        label: "Trials",
        text: "Assistive aid feedback documented; supplier quote attached to client record.",
      },
      {
        label: "Admin",
        text: "Itemized invoice queued for plan-managed billing export.",
      },
    ],
  },
];

export interface CoreFeature {
  title: string;
  description: string;
  icon: "calendar" | "sparkles" | "fileText" | "creditCard" | "shield" | "database";
  accent: "indigo" | "gold" | "emerald" | "violet";
  span: string;
  highlights: string[];
}

export const CORE_FEATURES: CoreFeature[] = [
  {
    title: "Multi-Clinician Appointment Scheduling",
    description:
      "Manage shared calendars, treatment rooms, telehealth slots, and live patient appointment statuses across every practitioner from one clear view.",
    icon: "calendar",
    accent: "indigo",
    span: "md:col-span-2",
    highlights: ["Room allocation", "Status tracking", "Telehealth slots"],
  },
  {
    title: "AI Clinical Scribe",
    description:
      "Turn session notes or dictation into structured SOAP progress records faster — while keeping final review strictly with the clinician.",
    icon: "sparkles",
    accent: "gold",
    span: "md:col-span-1",
    highlights: ["SOAP formatting", "Auto-summaries"],
  },
  {
    title: "Discipline-Specific Templates",
    description:
      "Skip generic medical forms. Use tailored clinical note layouts built around physiotherapy, psychology, podiatry, speech pathology, and OT workflows.",
    icon: "fileText",
    accent: "emerald",
    span: "md:col-span-1",
    highlights: ["Custom note blocks", "Outcome tracking"],
  },
  {
    title: "Medical Billing & Claims Workflows",
    description:
      "Organize NDIS support items, Medicare EPC claims, CMS-1500/NHS workflows, and private health invoices with item-code lookups and clean batch exports.",
    icon: "creditCard",
    accent: "violet",
    span: "md:col-span-2",
    highlights: ["Plan & self-managed", "EPC & claims export", "Batch billing prep"],
  },
  {
    title: "Encrypted Clinical & Patient Records",
    description:
      "Engineered around modern encryption standards (AES-256 at rest, TLS 1.3 in transit) and privacy-principle aligned role-based access controls.",
    icon: "shield",
    accent: "emerald",
    span: "md:col-span-1",
    highlights: ["Role-based access", "Encrypted transport"],
  },
  {
    title: "Smooth Legacy Data Migration",
    description:
      "Bring client lists, historical notes, contacts, and appointments across via structured CSV/JSON imports from tools like Cliniko, Halaxy, or Power Diary.",
    icon: "database",
    accent: "gold",
    span: "md:col-span-2",
    highlights: ["CSV / JSON import", "Guided clinic setup"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Configure & Import",
    description:
      "Set up your practitioners, rooms, and discipline templates, then bring existing client records across using structured CSV/JSON import tools.",
  },
  {
    step: "02",
    title: "Schedule & Document",
    description:
      "Run daily appointments across clinics or telehealth and complete structured SOAP notes with optional AI-assisted summarization.",
  },
  {
    step: "03",
    title: "Bill & Track Practice Health",
    description:
      "Prepare clean NDIS, Medicare EPC, and private health billing entries and monitor clinic utilization from a single workspace.",
  },
];

export const FAQS = [
  {
    q: "What types of clinics is this medical billing and clinical platform designed for?",
    a: "It is designed for small clinics, private practices, allied health clinics, and multi-clinic healthcare networks—including physiotherapy, psychology and mental health, podiatry, speech pathology, and occupational therapy teams.",
  },
  {
    q: "How do medical billing, NDIS, Medicare EPC, and insurance claims workflows work?",
    a: "The platform supports NDIS support item lookups across Plan-Managed, Self-Managed, and Agency-Managed participants, Medicare EPC item code organization, private health receipts, and exportable invoice records, alongside CMS-1500, A/R aging, and NHS/UDA workflows across featured clinic suites.",
  },
  {
    q: "Does the clinical management software include telehealth and encrypted patient records?",
    a: "Yes. Clinicians can manage telehealth appointment slots alongside in-clinic schedules, document structured SOAP notes with AI Scribe assistance, and protect clinical records using AES-256 encryption at rest, TLS 1.3 in transit, and role-based access controls.",
  },
  {
    q: "Can clinics migrate data from Cliniko, Halaxy, or Power Diary?",
    a: "Yes. Standard CSV and JSON export files containing client profiles, appointments, contacts, and historical clinical notes can be imported through a structured migration workflow.",
  },
  {
    q: "Is this suitable for both solo clinicians and multi-clinic networks?",
    a: "Yes. You can configure solo practitioner schedules or scale up to multi-clinician, multi-room, and multi-clinic operations with centralized dashboards and role-based permissions.",
  },
  {
    q: "Is the interactive sandbox on this page connected to live patient data?",
    a: "No. Everything in the preview sandbox uses sample placeholder data strictly to demonstrate workflow structure and user experience. No real client or medical records are displayed or processed on this page.",
  },
  {
    q: "What is the medical billing and clinical platform pricing?",
    a: "Our Limited Time Launch Offer provides affordable healthcare software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), designed to help clinics launch modern billing and clinical workflows quickly.",
  },
  {
    q: "How do we access a free live demo or request custom deployment?",
    a: "Click Free Live Demo to explore the online preview right away, or contact KIAAN Technology at info@kiaantechnology.com or +91 97521 00980 (phone/WhatsApp) to discuss your clinic's requirements and migration setup.",
  },
];
