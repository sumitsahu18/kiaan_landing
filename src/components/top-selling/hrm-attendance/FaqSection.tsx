"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./platformData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--hm-bg-section-alt)" }}
    >
      <div className="hm-container max-w-4xl">
        <div className="text-center mb-7">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2"
            style={{ color: "var(--hm-accent)" }}
          >
            Frequently Asked Questions
          </p>
          <h2
            className="hm-font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--hm-text-primary)" }}
          >
            Common Questions About HRM &amp; Attendance Software
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="hm-card overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: "var(--hm-text-primary)" }}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: "var(--hm-accent)" }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-5 pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3"
                    style={{
                      color: "var(--hm-text-secondary)",
                      borderColor: "var(--hm-border-subtle)",
                    }}
                  >
                    {item.a}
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
