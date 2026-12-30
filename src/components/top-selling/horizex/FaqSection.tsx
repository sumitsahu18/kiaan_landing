"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "./platformData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const leftItems = FAQ_ITEMS.slice(0, 3);
  const rightItems = FAQ_ITEMS.slice(3, 6);

  const renderFaqCard = (item: FaqItem, idx: number) => {
    const isOpen = openIndex === idx;
    return (
      <div
        key={item.q}
        className={`glass-card rounded-2xl overflow-hidden border transition-colors ${
          isOpen ? "border-emerald-400/45" : "border-cyan-400/20"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpenIndex(isOpen ? null : idx)}
          aria-expanded={isOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.04] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
        >
          <span className="hx-font-display text-sm font-bold text-white leading-snug">
            {item.q}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-cyan-300 shrink-0 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-slate-300/90 leading-relaxed border-t border-white/10">
                <p className="pt-3">{item.a}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section
      id="faq"
      className="relative py-10 sm:py-12 overflow-hidden scroll-mt-24"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-cyan-300 mb-2">
            Common Questions
          </p>
          <h2 className="hx-font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Platform Overview &amp; Support FAQ
          </h2>
        </div>

        {/* 3 Left + 3 Right Dropdown Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
          <div className="space-y-3">
            {leftItems.map((item, i) => renderFaqCard(item, i))}
          </div>
          <div className="space-y-3">
            {rightItems.map((item, i) => renderFaqCard(item, i + 3))}
          </div>
        </div>
      </div>
    </section>
  );
}
