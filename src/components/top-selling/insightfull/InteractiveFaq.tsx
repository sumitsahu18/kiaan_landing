"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What is Kiaan Technology?",
    a: "Kiaan Technology is a centralized workforce monitoring and productivity analytics platform that helps organizations understand employee activity, work patterns, and operational utilization from one unified Monitoring Center.",
  },
  {
    q: "How does workforce monitoring work?",
    a: "Lightweight monitoring agents capture active work sessions, idle periods, and application or website usage in real time, streaming structured telemetry directly to your executive dashboard.",
  },
  {
    q: "Can I view employee productivity?",
    a: "Yes. Recorded activity is categorized into Productive, Neutral, and Unproductive time with clear breakdown rings, utilization scores, and period-over-period comparisons.",
  },
  {
    q: "Does the platform support remote teams?",
    a: "Yes. Dedicated Office vs Remote views and live status tables let managers monitor distributed, hybrid, and in-office teams consistently across time zones.",
  },
  {
    q: "Can I track applications and websites?",
    a: "Yes. The Apps & Websites Usage view summarizes tracked software and browser domains, helping teams understand tool adoption and identify unproductive distractions.",
  },
  {
    q: "Can I view team performance analytics?",
    a: "Yes. Department and team comparison charts evaluate productivity ratios, shift adherence, and workload balance across every group in your organization.",
  },
  {
    q: "Does the platform provide activity reports?",
    a: "Yes. Inspect daily shift strips, 7-day rolling focus heatmaps, and export activity and productivity summaries to CSV directly from the dashboard.",
  },
  {
    q: "What is included in the Special Offer package?",
    a: "The limited-time package (₹15,000 – ₹25,000) includes complete source code ownership, deployment setup on your server, basic brand customization, multi-platform apps, a business website, and post-deployment support.",
  },
];

export function InteractiveFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:items-start">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] transition-colors hover:border-[#B99A5D]/70"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#EAE6D7]/45 cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-semibold text-[#292D27]">
                {item.q}
              </span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#DAD7C9] bg-[#F8F6ED] text-[#293729] transition-transform duration-200 ${
                  isOpen ? "rotate-180 bg-[#293729] text-[#F2F0E5]" : ""
                }`}
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#DAD7C9]/70 px-4 py-3 text-xs leading-relaxed text-[#77776B] sm:text-sm">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
