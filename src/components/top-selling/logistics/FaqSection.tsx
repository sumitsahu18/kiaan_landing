"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "./landingData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-10 lg:py-12 border-t scroll-mt-24"
      style={{
        borderColor: "var(--l-border-section)",
        backgroundColor: "var(--l-bg-section-faq)",
      }}
    >
      <div className="l-section-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
          <div className="max-w-2xl">
            <p
              className="text-xs font-bold uppercase tracking-[0.16em] mb-2"
              style={{ color: "var(--l-text-accent)" }}
            >
              Frequently Asked Questions
            </p>
            <h2
              className="l-font-display text-2xl sm:text-3xl font-bold tracking-tight"
              style={{ color: "var(--l-text-primary)" }}
            >
              Common Questions from Transport &amp; Logistics Teams
            </h2>
          </div>
          <p className="text-sm max-w-md" style={{ color: "var(--l-text-body)" }}>
            Clear answers about operational fit, AI controls, offline driver usage, billing, and
            customization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                data-open={isOpen ? "true" : "false"}
                className="l-faq-item rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="l-faq-trigger w-full px-5 py-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <span
                    className="l-font-display font-semibold text-sm sm:text-[15px] leading-snug"
                    style={{ color: "var(--l-text-primary)" }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{
                      color: isOpen ? "var(--l-text-accent-strong)" : "var(--l-text-muted)",
                    }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-5 pb-4 pt-0 text-xs sm:text-sm leading-relaxed border-t"
                    style={{
                      color: "var(--l-text-body)",
                      borderColor: "var(--l-faq-inner-border)",
                    }}
                  >
                    <p className="pt-3">{item.answer}</p>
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
