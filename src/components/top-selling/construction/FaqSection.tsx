"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./platformData";

export default function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const toggleItem = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      id="faq"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--c-bg-page)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="section-kicker justify-center mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#155dff]" />
            Frequently Asked Questions
          </div>
          <div className="section-bar mx-auto mb-4" />
          <h2
            className="c-font-display text-4xl sm:text-5xl lg:text-[54px] leading-[1]"
            style={{ color: "var(--c-text-primary)" }}
          >
            CONSTRUCTION MANAGEMENT SOFTWARE FAQS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = !!openIndices[idx];
            return (
              <div
                key={item.question}
                className="rounded-2xl border overflow-hidden transition-all"
                style={{
                  backgroundColor: "var(--c-bg-card)",
                  borderColor: isOpen ? "var(--c-accent-blue)" : "var(--c-border-subtle)",
                  boxShadow: "var(--c-shadow-card)",
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span
                    className="text-[15px] font-bold leading-snug"
                    style={{ color: "var(--c-text-primary)" }}
                  >
                    {item.question}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{
                      color: isOpen ? "var(--c-accent-blue)" : "var(--c-text-muted)",
                    }}
                  />
                </button>

                {isOpen && (
                  <div
                    className="px-5 pb-4 pt-0 text-sm leading-relaxed border-t"
                    style={{
                      color: "var(--c-text-secondary)",
                      borderColor: "var(--c-border-subtle)",
                    }}
                  >
                    <div className="pt-3">{item.answer}</div>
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
