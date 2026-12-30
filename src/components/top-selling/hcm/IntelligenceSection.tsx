"use client";

import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, BellRing, Activity } from "lucide-react";
import { AI_METRICS, INTELLIGENCE_POINTS } from "./siteData";

export default function IntelligenceSection() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-4 order-2 lg:order-1"
          >
            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 hcm-card-shadow-lg">
              <div className="flex items-center gap-3.5 mb-6">
                <span className="w-11 h-11 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-[0_6px_16px_-4px_rgba(21,142,131,0.5)]">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-[17px] font-extrabold text-[#0e1929]">
                    AI Insights 2.0
                  </h3>
                  <p className="text-[12.5px] text-slate-500">
                    Live workforce readiness &amp; anomaly detection
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                {AI_METRICS.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-[13px] mb-1.5">
                      <span className="font-semibold text-[#0e1929]">
                        {item.label}
                      </span>
                      <span className="font-bold text-teal-700">
                        {item.value}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-2xl border border-slate-200/70 p-5 hcm-card-shadow">
                <span className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-600/15 flex items-center justify-center mb-3">
                  <BellRing className="w-4 h-4 text-teal-600" />
                </span>
                <p className="text-[14.5px] font-bold text-[#0e1929]">
                  Smart Alerts
                </p>
                <p className="text-[12.5px] text-slate-600 mt-1 leading-relaxed">
                  Flag missing punches and pending approvals before payroll runs.
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl border border-slate-200/70 p-5 hcm-card-shadow">
                <span className="w-9 h-9 rounded-lg bg-teal-50 border border-teal-600/15 flex items-center justify-center mb-3">
                  <Activity className="w-4 h-4 text-teal-600" />
                </span>
                <p className="text-[14.5px] font-bold text-[#0e1929]">
                  Workload Radar
                </p>
                <p className="text-[12.5px] text-slate-600 mt-1 leading-relaxed">
                  Spot overtime spikes and balance team shifts proactively.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700 mb-3">
              Workforce Intelligence
            </p>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#0e1929]">
              Intelligent Decisions.{" "}
              <span className="text-slate-400 block">Zero Guesswork.</span>
            </h2>
            <p className="text-[15.5px] text-slate-600 leading-relaxed mt-5 max-w-lg">
              Turn scattered attendance sheets, leave balances, and salary data
              into clear operational signals so leaders act early instead of
              reacting at month-end.
            </p>

            <ul className="mt-7 space-y-3.5">
              {INTELLIGENCE_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[14.5px] font-medium text-[#0e1929]"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
