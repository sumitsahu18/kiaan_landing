"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS } from "./siteConfig";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-subtle)" }}
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span
            className="text-[12px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "var(--gold)" }}
          >
            FAQ
          </span>
          <h2
            className="mt-3 text-[clamp(1.8rem,3.2vw,2.45rem)] font-extrabold tracking-[-0.02em]"
            style={{ color: "var(--text-main)" }}
          >
            Medical Billing &amp; Clinical Platform FAQs
          </h2>
          <p
            className="mt-3 text-[15px]"
            style={{ color: "var(--text-muted)" }}
          >
            Clear answers about workflows, migration, security architecture, and
            working with KIAAN Technology.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border transition-colors duration-200"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: isOpen ? "var(--gold-border)" : "var(--border)",
                  boxShadow: isOpen ? "var(--shadow-card)" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span
                    className="text-[15px] font-bold sm:text-[16px]"
                    style={{ color: isOpen ? "var(--gold)" : "var(--text-main)" }}
                  >
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    style={{ color: "var(--text-muted)" }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <p
                        className="border-t px-5 pb-5 pt-4 text-[14.5px] leading-[1.68] sm:px-6"
                        style={{
                          borderColor: "var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
