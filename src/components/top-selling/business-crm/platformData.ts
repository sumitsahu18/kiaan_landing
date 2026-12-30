export interface CrmPortal {
  id: string;
  label: string;
  title: string;
  summary: string;
  modules: string[];
  outcome: string;
}

export const CRM_PORTALS: CrmPortal[] = [
  {
    id: "admin",
    label: "Admin & CRM Suite",
    title: "Leads, Clients, Projects, Finance & Team Operations",
    summary:
      "Manage your complete sales-to-delivery lifecycle inside one admin workspace — from leads and client accounts to projects, tasks, proposals, estimates, invoices, contracts, expenses, and HR.",
    modules: [
      "CRM & Sales: Leads & Client Directory Management",
      "Work Delivery: Projects, Tasks & Time Tracking",
      "Finance: Proposals, Estimates, Invoices, Payments & Credit Notes",
      "Commerce: Expenses, Bank Accounts, Items, Store, Contracts & Orders",
      "Team & Support: Employees, Attendance, Leaves, Messages & Tickets",
    ],
    outcome: "Replaces scattered CRM, invoicing, project, and HR tools with one unified suite.",
  },
  {
    id: "superadmin",
    label: "Super Admin SaaS",
    title: "Multi-Tenant Companies, Packages, Billing & Controls",
    summary:
      "Run the CRM as a multi-tenant SaaS platform by provisioning company workspaces, configuring subscription packages, tracking billing, managing platform users, and reviewing website requests.",
    modules: [
      "SaaS Overview Dashboard",
      "Subscription Packages Management",
      "Multi-Company Tenant Directory",
      "Centralized Platform Billing",
      "Users, Website Requests & Global Settings",
    ],
    outcome: "Enables agencies and SaaS founders to manage multiple client companies from one panel.",
  },
  {
    id: "employee",
    label: "Employee Portal",
    title: "My Tasks, Projects, Time Tracking, Attendance & Tickets",
    summary:
      "Employees stay productive with clear visibility into assigned tasks, projects, calendars, logged time, personal documents, attendance records, leave requests, and internal communication.",
    modules: [
      "Personal Dashboard, My Tasks & My Projects",
      "Time Tracking & Event Calendar",
      "Attendance Logs & Leave Requests",
      "My Profile & My Documents",
      "Internal Messages & Support Tickets",
    ],
    outcome: "Keeps delivery teams aligned with transparent schedules, tasks, and HR requests.",
  },
  {
    id: "client",
    label: "Client Portal",
    title: "Projects, Proposals, Billing, Contracts & Support Desk",
    summary:
      "Give every customer a branded self-service portal to review projects, approve proposals, browse the store, download files, pay invoices, manage subscriptions, and raise support tickets.",
    modules: [
      "Client Dashboard, Projects & Shared Files",
      "Proposals, Contracts & Store Orders",
      "Billing: Invoices, Payments & Subscriptions",
      "Client Notes & Document Access",
      "Direct Messages & Support Tickets",
    ],
    outcome: "Delivers a transparent, self-service experience that speeds up approvals and payments.",
  },
];

export const CORE_FEATURES = [
  {
    title: "Leads & Client CRM",
    desc: "Capture leads, organize client accounts, manage proposals and estimates, and convert prospects directly into active projects.",
  },
  {
    title: "Projects, Tasks & Time Tracking",
    desc: "Assign tasks across departments, track project progress, log billable hours, and coordinate events with shared calendars.",
  },
  {
    title: "Complete Finance & Billing",
    desc: "Handle proposals, estimates, invoices, payments, credit notes, expenses, bank accounts, items, contracts, and store orders.",
  },
  {
    title: "Team & HR Operations",
    desc: "Manage employees, departments, positions, daily attendance, and leave requests alongside CRM delivery workflows.",
  },
  {
    title: "Client Self-Service Portal",
    desc: "Share files, proposals, contracts, invoices, payments, subscriptions, and order statuses in a dedicated client workspace.",
  },
  {
    title: "Multi-Tenant SaaS Architecture",
    desc: "Super Admin controls for subscription packages, companies, billing, platform users, website requests, and global settings.",
  },
];

export const DEMO_CARDS = [
  {
    badge: "CRM & Sales",
    title: "Leads, Clients & Pipeline CRM",
    desc: "Centralize incoming leads, client accounts, proposals, estimates, and deal follow-ups in one structured workspace.",
    bullets: ["Leads & Client Management", "Proposals, Estimates & Contracts"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    alt: "Leads, Clients and Pipeline CRM dashboard preview",
  },
  {
    badge: "Work & Delivery",
    title: "Projects, Tasks & Time Tracking",
    desc: "Coordinate teams with project boards, task assignments, time logs, shared calendars, and employee workspaces.",
    bullets: ["Projects, Tasks & Calendars", "Time Logs & Employee Portal"],
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    alt: "Projects, Tasks and Time Tracking preview",
  },
  {
    badge: "Finance & Billing",
    title: "Invoices, Payments & Store",
    desc: "Manage invoices, payments, credit notes, expenses, bank accounts, product catalogs, store orders, and subscriptions.",
    bullets: ["Invoices, Credit Notes & Expenses", "Items, Store & Orders"],
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=900&auto=format&fit=crop",
    alt: "Invoices, Payments and Store management preview",
  },
  {
    badge: "Client & Support",
    title: "Client Portal & Helpdesk Tickets",
    desc: "Deliver self-service access for clients to view projects, download files, approve contracts, message teams, and track tickets.",
    bullets: ["Client Billing & Files Portal", "Messages, Tickets & Reports"],
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=900&auto=format&fit=crop",
    alt: "Client Portal and Helpdesk Tickets preview",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Who is this Business CRM Software designed for?",
    a: "It is built for agencies, IT service firms, consulting companies, B2B teams, and SaaS businesses that want CRM, project delivery, invoicing, HR, and client portals inside one platform.",
  },
  {
    q: "Does the platform include separate portals for Admin, Employees, and Clients?",
    a: "Yes. It includes dedicated portals for Super Admin (multi-tenant SaaS management), Company Admin, Employees, and Clients with role-appropriate menus.",
  },
  {
    q: "Can we manage invoices, proposals, expenses, and contracts together?",
    a: "Yes. The Finance suite includes Proposals, Estimates, Invoices, Payments, Credit Notes, Expenses, Bank Accounts, Items, Store, Contracts, and Orders.",
  },
  {
    q: "Does it support multi-company SaaS subscriptions?",
    a: "Yes. The Super Admin panel manages subscription packages, onboarded companies, billing, platform users, website requests, and global settings.",
  },
  {
    q: "Can Kiaan Technology customize the branding and deploy it on our domain?",
    a: "Yes. We provide deployment support, logo and color branding customization, and optional complete source code ownership.",
  },
];
