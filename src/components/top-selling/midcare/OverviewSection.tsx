"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const BEFORE_POINTS = [
  "Repeatedly re-entering patient and accident details across separate documents and spreadsheets.",
  "Inconsistent clinical forms, therapy logs, and billing statements across different clinic providers.",
  "Hours spent manually assembling clinical notes and bills into attorney or insurance packets.",
  "No clear separation of access between front desk, doctors, therapists, counselors, and billing staff.",
];

const AFTER_POINTS = [
  "Create each patient and clinical case once—reuse automatically across visits, notes, and bills.",
  "Standardized forms for Pain Management, Shockwave ESWT, Laser Therapy, TECAR, TPI, and Counseling.",
  "Built-in Patient Packet Builder uniting cover pages, evaluations, final reports, and billing ledgers.",
  "Six dedicated role-based workspaces with route-level access control and administrative audit logs.",
];

export default function OverviewSection() {
  return (
    <section
      id="overview"
      className="m-section-divider relative overflow-hidden py-16 sm:py-24 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Image Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-6"
          >
            <div>
              <p className="inline-flex items-center px-3.5 py-1 rounded-full m-glass-pill text-xs font-bold uppercase tracking-widest m-text-brand mb-3">
                Software Overview
              </p>
              <h2 className="m-font-display font-bold text-2xl sm:text-3xl lg:text-4xl m-text-primary tracking-tight leading-tight">
                Built to Replace Disconnected Clinic Paperwork
              </h2>
              <p className="mt-4 text-base m-text-secondary leading-relaxed">
                Multi-specialty practices and personal injury clinics often
                juggle separate templates for physician consults, physical
                therapies, counseling, and billing. This platform brings every
                operational step into one connected system.
              </p>
            </div>

            <div className="relative rounded-[1.75rem] p-2 m-glass-panel">
              <div className="relative h-64 sm:h-80 w-full rounded-[1.35rem] m-img-shine-frame overflow-hidden">
                <img
                  src="/images/top-selling/midcare/images/clinic-collab.jpg"
                  alt="Multi-specialty clinical team collaborating over unified patient records"
                  className="w-full h-full object-cover object-center m-animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-teal-500/10" />
              </div>
            </div>
          </motion.div>

          {/* Right Stacked Comparison Cards */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="relative p-6 sm:p-8 rounded-3xl m-surface-card overflow-hidden"
              style={{ borderColor: "var(--m-border-rose-card)" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-rose-400/15 blur-3xl"
              />
              <div
                className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-5"
                style={{
                  backgroundColor: "var(--m-bg-rose-soft)",
                  border: "1px solid var(--m-border-rose-card)",
                  color: "var(--m-text-rose)",
                }}
              >
                <AlertCircle className="w-4 h-4" />
                Common Operational Bottlenecks
              </div>
              <ul className="relative space-y-3.5">
                {BEFORE_POINTS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-2xl text-sm m-text-secondary leading-relaxed"
                    style={{
                      backgroundColor: "var(--m-bg-rose-row)",
                      border: "1px solid var(--m-border-rose-row)",
                    }}
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-rose-500/85 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative p-6 sm:p-8 rounded-3xl m-glass-panel overflow-hidden"
              style={{ borderColor: "var(--m-border-brand-card)" }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-teal-400/20 blur-3xl"
              />
              <div
                className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider m-text-brand mb-5"
                style={{
                  backgroundColor: "var(--m-bg-brand-soft)",
                  border: "1px solid var(--m-border-brand-pill)",
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                Unified Case-Centric Workflow
              </div>
              <ul className="relative space-y-3.5">
                {AFTER_POINTS.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-2xl text-sm m-text-primary leading-relaxed"
                    style={{
                      backgroundColor: "var(--m-bg-brand-row)",
                      border: "1px solid var(--m-border-brand-row)",
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 m-text-brand-icon shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
