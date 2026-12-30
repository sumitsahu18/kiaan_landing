export interface NavLink {
  label: string;
  href: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const navLinks: NavLink[] = [
  { label: "Special Offer", href: "#special-offer" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#enquiry" },
];

export const heroHighlights: string[] = [
  "9 Role-Based Portals",
  "Car Carrying, General Freight & Dangerous Goods",
  "Offline-Ready Driver POD & Digital Signatures",
  "Human-Confirmed AI Load Inbox & OCR",
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    number: "01",
    title: "Capture & Confirm Loads",
    description:
      "Receive bookings from the Customer Portal, manual dispatch entry, or the AI Load Inbox—where extracted email and file details are reviewed and confirmed by your team.",
  },
  {
    number: "02",
    title: "Stage Stock & Assign Fleet",
    description:
      "Yard and warehouse teams scan inbound items into holding areas or load lanes, while dispatchers assign stops, trucks, trailers, and available drivers on the planning board.",
  },
  {
    number: "03",
    title: "Execute Stop-by-Stop with Digital POD",
    description:
      "Drivers clock in, complete safety checks, scan items at pickup, navigate active runs, and capture photos, damage notes, and signatures at delivery—even offline.",
  },
  {
    number: "04",
    title: "Approve Invoices, Run Payroll & Track P&L",
    description:
      "Completed deliveries flow directly into Accounts for per-customer invoice review, separate employee/contractor payroll, expense tracking, GST/PAYG, and real-time P&L.",
  },
];

export const faqs: FaqItem[] = [
  {
    question: "Which types of transport businesses can use this platform?",
    answer:
      "The platform natively supports Car Carrying, General Freight, and Dangerous Goods. Field labels and operational terminology adapt to your selected niche—such as VIN, Rego, and Stock Number for car carriers, or Pallet Count, Weight, Dimensions, and Zone/Aisle/Bin for general freight.",
  },
  {
    question: "How does the AI automation maintain accuracy and control?",
    answer:
      "Every AI feature—including the AI Load Inbox, Receipt Scan OCR, and Odometer Detection—follows a strict human-in-the-loop workflow. Operators always see confidence indicators and can Review, Confirm, Edit, or Reject AI-extracted results before they become live records.",
  },
  {
    question: "Can drivers use the system in areas with poor mobile reception?",
    answer:
      "Yes. The mobile-first Driver Portal includes a dedicated Offline Sync Queue so drivers can capture delivery photos, signatures, and status updates in low-signal areas and synchronize them with the central system once back online.",
  },
  {
    question: "How are customer billing and driver/contractor payroll handled?",
    answer:
      "Customer invoicing and worker pay are intentionally separated. Invoices are generated per customer and go through an Accounts Invoice Review step before sending, while Employee Pay, Contractor Pay, Timesheets, Expenses, GST/PAYG, and Vehicle Costs feed directly into your P&L.",
  },
  {
    question: "Can our customers track their own shipments and download PODs?",
    answer:
      "Yes. The built-in Customer Portal lets your clients submit load requests, track active deliveries, download Proof of Delivery documents, view invoices and payments, and message dispatch—while strictly isolating their view so they never see other customers or internal financials.",
  },
  {
    question: "Can Kiaan Technology customize or white-label the platform for our company?",
    answer:
      "Yes. The platform includes multi-tenant and white-label capabilities (custom logos, domains, themes, and branded PDF documents), and Kiaan Technology can configure, deploy, and tailor the solution to match your operational workflows.",
  },
];

export const interestOptions: string[] = [
  "Full Logistics & Fleet Platform Demo",
  "Special Launch Offer (₹15,000 – ₹25,000)",
  "Car Carrying Operations",
  "General Freight & Warehouse Management",
  "Dangerous Goods & Compliance",
  "Multi-Tenant / White-Label SaaS",
  "Pricing & Custom Implementation",
];
