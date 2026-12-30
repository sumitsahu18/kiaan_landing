"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "./siteData";

export default function FaqAndWorkforceOS() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="bg-[var(--hcm-bg-page)] py-9 lg:py-11 scroll-mt-16 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--hcm-accent-500)] mb-1.5">
              Got Questions?
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.15] text-[var(--hcm-text-primary)]">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-[13.5px] text-[var(--hcm-text-muted)] max-w-md sm:text-right">
            Quick answers on deployment, source code ownership, security, and
            pricing for KIAAN HCM.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: (idx % 2) * 0.06 }}
                className={`rounded-2xl border transition-all hcm-card-shadow ${
                  isOpen
                    ? "bg-[var(--hcm-bg-card)] border-[var(--hcm-accent-500)]/60 shadow-[0_10px_28px_-14px_var(--hcm-accent-glow)]"
                    : "bg-[var(--hcm-bg-card)] border-[var(--hcm-border-subtle)] hover:border-[var(--hcm-accent-500)]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <span className="text-[14px] sm:text-[14.5px] font-bold text-[var(--hcm-text-primary)] leading-snug">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 text-[var(--hcm-accent-500)]"
                        : "text-[var(--hcm-text-muted)]"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-4 text-[13.5px] leading-relaxed text-[var(--hcm-text-secondary)]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
