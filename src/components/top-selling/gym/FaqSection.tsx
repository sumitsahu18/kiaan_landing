"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "./siteConfig";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What payment methods can our gym record and accept?",
    answer:
      "You can record and settle member invoices using Cash, custom UPI / QR Code (configured with your gym’s own QR image and UPI ID in settings), and Card payments, complete with settlement reference tracking.",
  },
  {
    question: "How does the automated dunning and reminder system work?",
    answer:
      "The platform includes a built-in Reminders & Dunning Engine. You can create reusable Email and SMS notification templates for upcoming or overdue dues, send individual or batch reminders, and run dunning evaluations on failed payments.",
  },
  {
    question: "Can we pause or resume a member’s recurring billing schedule?",
    answer:
      "Yes. Inside the Memberships & Recurring Billing module, admins can view all active schedules and pause, resume, or cancel a recurring billing schedule, as well as trigger due-billing batch processing.",
  },
  {
    question: "Does the software support Indian Rupees (INR) and other currencies?",
    answer:
      "Yes. Facility settings support multiple currencies out of the box, including INR (₹), USD ($), EUR (€), GBP (£), CAD ($), and AUD ($).",
  },
  {
    question: "Can we export our member lists and financial reports?",
    answer:
      "Yes. You can export your filtered member roster and payment logs to CSV, and export revenue, membership, and payment performance reports to CSV or PDF/Print.",
  },
  {
    question: "Can we use this for multiple gym branches or as a multi-tenant SaaS?",
    answer: `Yes. ${siteConfig.productName} includes both a Gym Owner/Admin workspace and a Super Admin Control Plane to manage multiple gym tenants, SaaS subscription plans, and platform-wide reporting.`,
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-10 lg:py-12 border-t scroll-mt-24"
      style={{
        backgroundColor: "var(--g-bg-faq)",
        borderColor: "var(--g-border-subtle)",
      }}
    >
      <div className="g-section-container">
        <div className="max-w-2xl mb-7 space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF4D1C]">
            Frequently Asked Questions
          </span>
          <h2
            className="g-font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--g-text-primary)" }}
          >
            Common Questions About {siteConfig.productName}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                data-open={isOpen ? "true" : "false"}
                className="g-faq-card rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-left cursor-pointer"
                >
                  <span
                    className="text-sm font-bold leading-snug"
                    style={{ color: "var(--g-text-primary)" }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{
                      color: isOpen ? "var(--g-ember)" : "var(--g-text-muted)",
                    }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3"
                    style={{
                      color: "var(--g-text-body)",
                      borderColor: "var(--g-border-subtle)",
                    }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
