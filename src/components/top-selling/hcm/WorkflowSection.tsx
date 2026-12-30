"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { BRAND, JOURNEY_STEPS } from "./siteData";

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="bg-[var(--hcm-bg-surface)] border-y border-[var(--hcm-border-subtle)] py-9 lg:py-11 scroll-mt-16 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--hcm-accent-500)] mb-1.5">
              How It Works
            </p>
            <h2 className="text-[26px] sm:text-[32px] font-extrabold tracking-[-0.025em] leading-[1.15] text-[var(--hcm-text-primary)]">
              Your Journey to Smart HR in{" "}
              <span className="text-[var(--hcm-accent-500)]">4 Simple Steps</span>
            </h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {JOURNEY_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -2 }}
                  className="rounded-xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] hover:border-[var(--hcm-accent-500)]/50 p-4 transition-colors hcm-card-shadow"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[var(--hcm-accent-soft)] border border-[var(--hcm-accent-500)]/30 text-[var(--hcm-accent-500)] font-mono text-[12px] font-bold">
                      {item.step}
                    </span>
                    <h3 className="text-[15px] font-bold text-[var(--hcm-text-primary)] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[13px] text-[var(--hcm-text-secondary)] leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 group relative rounded-2xl overflow-hidden border border-[var(--hcm-border-subtle)] bg-[var(--hcm-bg-card)] hcm-card-shadow-lg min-h-[240px] lg:min-h-0"
          >
            <img
              src={BRAND.portalAdminPath}
              alt="KIAAN HCM Admin and Workforce Portal Workflow"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/90 via-[#070b14]/25 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--hcm-accent-600)]/30 border border-white/25 backdrop-blur-md text-[11px] font-semibold text-white mb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                Guided Onboarding Included
              </div>
              <p className="text-[15px] font-bold text-white leading-snug">
                Unified Admin, Manager &amp; Employee Portals
              </p>
              <p className="text-[12px] text-slate-200 mt-0.5">
                Deployed on your own domain &amp; server with full source code.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
