export interface PmPortal {
  id: string;
  label: string;
  title: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const PM_PORTALS: PmPortal[] = [
  {
    id: "admin",
    label: "Admin & Finance",
    title: "Project Workspaces, Job Tracker, Cost Estimates, POs & Invoicing",
    summary:
      "Admins oversee every project workspace across Overview, Jobs, and Finance tabs — managing clients, suppliers, timesheets, user permissions, tax settings, PDF cost estimates, receivable POs, and invoices.",
    modules: [
      "Project Lists, Workspace Tabs (Overview, Jobs, Finance) & Tasks",
      "Job Tracker, Job Creation & Team Assignment Controls",
      "Cost Estimates (+ CE PDF), Receivable POs & Invoicing (+ Invoice PDF)",
      "Clients & Suppliers Directory, Tax Settings & Currency Helpers",
      "Timesheet Overview, Reports & Analytics, Users & Permissions",
    ],
    outcome: "Unifies project execution, costing, and billing inside one multi-tenant workspace.",
  },
  {
    id: "designer",
    label: "Designer Panel",
    title: "Assigned Projects, My Jobs, Time Logs & Job History",
    summary:
      "Designers and team members get a focused workspace showing assigned projects and jobs, detailed job briefs, daily time logging, and complete job completion history.",
    modules: [
      "Designer Dashboard & Assigned Jobs Queue",
      "Projects & Jobs Overview",
      "Detailed Job View & Status Updates",
      "Add Time Log & Personal Time Logs History",
      "Completed Job History & Profile",
    ],
    outcome: "Eliminates missed briefs and keeps logged project hours accurate and transparent.",
  },
  {
    id: "production",
    label: "Production Panel",
    title: "Production Assignment, Stage Queues & Time Tracking",
    summary:
      "Production teams track jobs from assignment through completion — organized across Assigned, In Progress, Completed, and Rejected queues with dedicated time tracking and history logs.",
    modules: [
      "Production Dashboard & Job Assignment Modal",
      "Jobs In Progress, Completed Jobs & Rejected Jobs Queues",
      "Production My Jobs & Detailed Job Views",
      "Production Time Tracking & Add Time Log",
      "Full Production Job History",
    ],
    outcome: "Gives production leads real-time status clarity across every active deliverable.",
  },
];

export const CORE_FEATURES = [
  {
    title: "Project Workspaces & Tasks",
    desc: "Organize every project with dedicated Overview, Jobs, and Finance tabs, task lists, and full project detail views.",
  },
  {
    title: "End-to-End Job Tracker",
    desc: "Create jobs, assign them to designers or production staff, and track status across Assigned, In Progress, Completed, and Rejected stages.",
  },
  {
    title: "Cost Estimates & PDF Export",
    desc: "Build detailed project cost estimates with tax settings and generate clean downloadable Cost Estimate PDFs.",
  },
  {
    title: "Receivable POs & Invoicing",
    desc: "Record receivable purchase orders, issue client invoices, and export formatted Invoice PDFs directly from the project finance tab.",
  },
  {
    title: "Timesheets & Time Tracking",
    desc: "Designers and production staff log job hours directly while admins monitor team-wide timesheet overviews and reports.",
  },
  {
    title: "Clients, Suppliers & Permissions",
    desc: "Maintain client and supplier directories with role-based user access, granular permissions, and multi-tenant support.",
  },
];

export const DEMO_CARDS = [
  {
    badge: "Projects & Jobs",
    title: "Project Workspace & Job Tracker",
    desc: "Manage projects, tasks, and job assignments with Overview, Jobs, and Finance tabs in one structured workspace.",
    bullets: ["Project Lists & Workspace Tabs", "Job Tracker & Team Assignments"],
    img: "https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=900&auto=format&fit=crop",
    alt: "Project Workspace and Job Tracker preview",
  },
  {
    badge: "Project Finance",
    title: "Cost Estimates, POs & Invoicing",
    desc: "Generate project cost estimates, track receivable purchase orders, issue invoices, and export clean CE & Invoice PDFs.",
    bullets: ["Cost Estimates & CE PDF Export", "Receivable POs & Invoice PDFs"],
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=900&auto=format&fit=crop",
    alt: "Cost Estimates, POs and Invoicing preview",
  },
  {
    badge: "Production Ops",
    title: "Production Queue & Status Control",
    desc: "Route jobs through Assigned, In Progress, Completed, and Rejected stages with dedicated production history logs.",
    bullets: ["Assigned, In Progress & Completed", "Rejected Queue & Job History"],
    img: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=900&auto=format&fit=crop",
    alt: "Production Queue and Status Control preview",
  },
  {
    badge: "Timesheets & Admin",
    title: "Time Tracking & Analytics Reports",
    desc: "Track designer and production hours, manage clients and suppliers, control permissions, and review project analytics.",
    bullets: ["Designer & Production Time Logs", "Clients, Suppliers & Permissions"],
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    alt: "Time Tracking and Analytics Reports preview",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Who is this Project Management Software designed for?",
    a: "It is built as cloud-based project management software for small businesses, creative agencies, production studios, print and branding firms, service teams, and multi-team organizations coordinating admins, designers, and production staff.",
  },
  {
    q: "How do project workspaces, task lists, and job tracking work?",
    a: "Every project workspace includes Overview, Jobs, and Finance tabs with task lists, job assignments, and stage queues covering Assigned, In Progress, Completed, and Rejected statuses.",
  },
  {
    q: "Can we generate Cost Estimates, Purchase Orders, and PDF Invoices inside a project?",
    a: "Yes. Every project workspace has a Finance tab supporting Cost Estimates with CE PDF export, Receivable POs, tax and currency settings, and client Invoicing with formatted Invoice PDF exports.",
  },
  {
    q: "How does project time tracking and reporting work across departments?",
    a: "Designers and production staff log time directly against assigned jobs, while admins review consolidated hours in the Timesheet Overview and Reports & Analytics modules.",
  },
  {
    q: "Does it include separate dashboards for Admin, Designers, and Production?",
    a: "Yes. It provides 3 dedicated role-based portals for Admin/Finance, Designers, and Production teams with granular permissions and stage-specific queues.",
  },
  {
    q: "Can we manage clients, suppliers, and multi-tenant access in one system?",
    a: "Yes. Maintain client and supplier directories with role-based user access, granular permissions, and multi-tenant support.",
  },
  {
    q: "Can Kiaan Technology brand and deploy this project management system for our company?",
    a: "Yes. We customize the platform with your logo, colors, custom domain, and server hosting with complete source code ownership options.",
  },
  {
    q: "What is the Project Management Software pricing and is a free demo available?",
    a: "Our Limited Time Launch Offer provides affordable project management software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code ownership, responsive web app, and branded business website. Request a free demo walkthrough via the enquiry form or WhatsApp.",
  },
];
