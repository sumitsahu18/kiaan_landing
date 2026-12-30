"use client";

import { motion } from "framer-motion";
import { WORKFLOW_STEPS } from "./siteConfig";

export default function WorkflowSection() {
  const compactSteps = WORKFLOW_STEPS.slice(0, 4);

  return (
    <section
      id="workflow"
      className="m-section-divider relative overflow-hidden py-10 lg:py-12 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Compact Header + Matched-Height Clinic Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <p className="inline-flex items-center px-3 py-1 rounded-full m-glass-pill text-[11px] font-bold uppercase tracking-widest m-text-brand">
                How It Works
              </p>
              <h2 className="m-font-display font-bold text-2xl sm:text-3xl m-text-primary tracking-tight leading-tight">
                Connected End-to-End Patient Case Workflow
              </h2>
              <p className="text-sm sm:text-base m-text-secondary leading-relaxed">
                From initial patient registration to multi-provider billing
                statements and complete document packets, every stage stays
                synchronized.
              </p>
            </div>

            <div className="flex-1 min-h-[210px] rounded-2xl p-1.5 m-glass-panel flex">
              <div className="relative w-full h-full min-h-[200px] rounded-xl m-img-shine-frame overflow-hidden">
                <img
                  src="/images/top-selling/midcare/images/workflow-care-journey.jpg"
                  alt="Modern outpatient clinic front-desk patient intake and digital check-in"
                  className="w-full h-full object-cover object-center m-animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-teal-500/10" />
              </div>
            </div>
          </motion.div>

          {/* Right Compact 4-Step Inline Cards (01–04) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3">
            {compactSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ x: 4 }}
                className="p-4 sm:p-5 rounded-2xl m-surface-card transition-all flex items-start gap-3.5"
              >
                <span
                  className="shrink-0 w-9 h-9 rounded-xl m-font-display font-extrabold text-xs flex items-center justify-center shadow-md shadow-teal-500/20"
                  style={{
                    background: "var(--m-gradient-brand-btn)",
                    color: "var(--m-brand-btn-text)",
                  }}
                >
                  {item.step}
                </span>
                <div className="min-w-0">
                  <h3 className="m-font-display font-bold text-sm sm:text-base m-text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm m-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
