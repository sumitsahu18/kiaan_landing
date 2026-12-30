"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQ_ITEMS } from "./siteConfig";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="m-section-divider relative overflow-hidden py-10 lg:py-12 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p className="inline-flex items-center px-3 py-1 rounded-full m-glass-pill text-[11px] font-bold uppercase tracking-widest m-text-brand mb-2">
            Frequently Asked Questions
          </p>
          <h2 className="m-font-display font-bold text-2xl sm:text-3xl m-text-primary tracking-tight">
            Common Questions About the Platform
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl m-glass-card overflow-hidden transition-all duration-300"
                style={
                  isOpen
                    ? {
                        backgroundColor: "var(--m-bg-glass-hover)",
                        borderColor: "var(--m-border-brand-card)",
                        boxShadow: "var(--m-shadow-glass-lg)",
                      }
                    : undefined
                }
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-4 sm:px-5 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <span className="m-font-display font-semibold text-sm m-text-primary leading-snug">
                    {item.question}
                  </span>
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200"
                    style={
                      isOpen
                        ? {
                            backgroundColor: "var(--m-bg-brand-soft)",
                            color: "var(--m-text-brand)",
                          }
                        : {
                            backgroundColor: "var(--m-bg-neutral-icon)",
                            color: "var(--m-text-muted)",
                          }
                    }
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-4 sm:px-5 pb-4 pt-0 text-xs sm:text-sm m-text-secondary leading-relaxed"
                        style={{
                          borderTop: "1px solid var(--m-border-divider)",
                        }}
                      >
                        <p className="pt-3">{item.answer}</p>
                      </div>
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
