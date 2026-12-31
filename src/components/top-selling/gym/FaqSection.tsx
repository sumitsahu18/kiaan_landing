"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "./siteConfig";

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
            Gym Management Software FAQs
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-start">
          {faqItems.map((item, idx) => {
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
