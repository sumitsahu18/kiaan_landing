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
    question: "Does this warehouse management software support multi-warehouse stock and barcode scanning?",
    answer:
      "Yes. It provides multi-branch warehouse inventory control with Zone/Aisle/Bin tracking, putaway, pick and pack queues, yard and dock staging, barcode and VIN scanning, aisle movement logs, stock alerts, and cycle-count audits.",
  },
  {
    question: "Which warehouse and transport businesses can use this platform?",
    answer:
      "The platform natively supports General Freight, Car Carrying, and Dangerous Goods. Field labels and workflows adapt to your operation—such as Pallet Count, Weight, Dimensions, and Zone/Aisle/Bin for freight warehouses, or VIN, Rego, and Stock Number for car carriers.",
  },
  {
    question: "How does the AI Load Inbox and OCR automation maintain accuracy?",
    answer:
      "Every AI feature—including the AI Load Inbox, Receipt Scan OCR, and Odometer Detection—follows a strict human-in-the-loop workflow. Operators see confidence indicators and can Review, Confirm, Edit, or Reject extracted details before they become live records.",
  },
  {
    question: "Can drivers capture Proof of Delivery (POD) offline in low-signal areas?",
    answer:
      "Yes. The mobile-first Driver Portal includes a dedicated Offline Sync Queue so drivers can capture delivery photos, digital signatures, and stop status updates offline and sync automatically once back online.",
  },
  {
    question: "How are warehouse billing, freight invoicing, and payroll handled?",
    answer:
      "Customer invoicing and worker pay are cleanly separated. Invoices are generated per customer with an Accounts Invoice Review step, while employee/contractor payroll, timesheets, expenses, GST/PAYG, and vehicle costs feed directly into real-time P&L.",
  },
  {
    question: "Can customers track shipments and download Proof of Delivery documents?",
    answer:
      "Yes. The built-in Customer Portal lets clients submit load requests, track active deliveries, download POD documents, view invoices and payments, and message dispatch—with strict data isolation from other customers and internal financials.",
  },
  {
    question: "Can Kiaan Technology customize or white-label the warehouse management system?",
    answer:
      "Yes. The platform includes multi-tenant and white-label capabilities (custom logos, domains, themes, and branded PDF documents), and Kiaan Technology deploys and tailors it to your warehouse and dispatch workflows.",
  },
  {
    question: "What is the warehouse management software pricing and is a free demo available?",
    answer:
      "Our Limited Time Launch Offer provides affordable warehouse management software pricing between ₹15,000 and ₹25,000 (regular value ₹50,000+), including complete source code ownership, Web/PWA/Android/iOS apps, a branded business website, and deployment support. Try the free live demo online or request a guided walkthrough.",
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
