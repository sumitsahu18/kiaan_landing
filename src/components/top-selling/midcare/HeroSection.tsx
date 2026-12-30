"use client";

import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  FileText,
  Receipt,
  FolderKanban,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { COMPANY_INFO, buildWhatsAppUrl } from "./siteConfig";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-12">
      {/* Ambient Light Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 w-[520px] h-[360px] rounded-full blur-[120px]"
        style={{ background: "var(--m-orb-1)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 w-[460px] h-[360px] rounded-full blur-[120px]"
        style={{ background: "var(--m-orb-2)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full m-glass-pill m-text-brand text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 m-text-brand-icon" />
              <span>
                Unified Multi-Specialty Clinic &amp; Medical Billing Platform
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="m-font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.35rem] tracking-tight m-text-primary leading-[1.09]"
            >
              One Platform for Clinical Notes,{" "}
              <span className="m-text-gradient">
                Multi-Provider Billing &amp; Patient Packets
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="text-base sm:text-lg m-text-secondary leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Streamline patient intake, appointment scheduling, multi-modality
              clinical documentation, CMS-1500 claims, AI-assisted doctor notes,
              and attorney-ready patient packets—all connected under one
              structured case record.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
            >
              <a
                href={COMPANY_INFO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl m-btn-brand font-semibold text-sm sm:text-base"
              >
                Live Demo
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl m-glass-card m-text-primary font-semibold text-sm sm:text-base hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle
                  className="w-4 h-4"
                  style={{ color: "var(--m-text-emerald)" }}
                />
                Enquire on WhatsApp
              </a>
            </motion.div>

            {/* Factual Capability Strip */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm m-text-secondary"
            >
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full m-glass-subtle">
                <CheckCircle2 className="w-4 h-4 m-text-brand-icon shrink-0" />
                6 Role-Based Dashboards
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full m-glass-subtle">
                <CheckCircle2 className="w-4 h-4 m-text-brand-icon shrink-0" />
                Multi-Provider CMS-1500
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full m-glass-subtle">
                <CheckCircle2 className="w-4 h-4 m-text-brand-icon shrink-0" />
                AI-Assisted Doctor Notes
              </span>
            </motion.div>
          </div>

          {/* Right Animated Layered Editorial Visual + Floating Glass Architecture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
            className="lg:col-span-6 relative"
          >
            {/* Glowing Backlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-teal-500/25 via-cyan-400/20 to-indigo-500/20 blur-3xl opacity-75"
            />

            {/* Main Animated Photo Stage */}
            <div className="relative rounded-[1.75rem] p-2 m-glass-panel">
              <div className="relative h-64 sm:h-72 lg:h-80 w-full rounded-[1.35rem] m-img-shine-frame overflow-hidden">
                <img
                  src="/images/top-selling/midcare/images/hero-clinic.jpg"
                  alt="Attending physician reviewing unified clinical and billing workspace"
                  className="w-full h-full object-cover object-center m-animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-slate-950/10" />

                {/* Floating Glass Top Bar Inside Image */}
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-slate-950/55 backdrop-blur-xl border border-white/20 text-white"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="text-xs font-semibold tracking-tight truncate">
                      Unified Patient Case Workspace
                    </span>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-400/20 text-teal-200 border border-teal-300/30">
                    Role-Based Access
                  </span>
                </motion.div>

                {/* Bottom Floating Security Strip Inside Image */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-slate-950/60 backdrop-blur-xl border border-white/15 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <ShieldCheck className="w-4 h-4 text-teal-300 shrink-0" />
                    Role Guards, MFA Flow &amp; Audit Trail Ready
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-teal-300">
                    4–6 Provider Modalities
                  </span>
                </div>
              </div>

              {/* Overlapping Compact Glass Bento Strip */}
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    icon: CalendarCheck,
                    colorStyle: {
                      backgroundColor: "rgba(20, 184, 166, 0.16)",
                      borderColor: "rgba(94, 234, 212, 0.4)",
                      color: "var(--m-text-brand)",
                    },
                    title: "Intake & Check-In",
                    desc: "Public self-booking portal, provider calendar, lobby queue & reminder status.",
                  },
                  {
                    icon: FileText,
                    colorStyle: {
                      backgroundColor: "rgba(99, 102, 241, 0.16)",
                      borderColor: "rgba(165, 180, 252, 0.4)",
                      color: "#6366f1",
                    },
                    title: "Clinical & AI Notes",
                    desc: "Modality forms, treatment sessions & AI-drafted notes with clinician review.",
                  },
                  {
                    icon: Receipt,
                    colorStyle: {
                      backgroundColor: "rgba(245, 158, 11, 0.16)",
                      borderColor: "rgba(252, 211, 77, 0.4)",
                      color: "#d97706",
                    },
                    title: "Multi-Provider Billing",
                    desc: "Separate provider bills per case, CMS-1500 red-grid preview & AR aging.",
                  },
                  {
                    icon: FolderKanban,
                    colorStyle: {
                      backgroundColor: "rgba(16, 185, 129, 0.16)",
                      borderColor: "rgba(110, 231, 183, 0.4)",
                      color: "var(--m-text-emerald)",
                    },
                    title: "Packet Builder",
                    desc: "Combine cover pages, assessments, reports & statements for legal or insurer delivery.",
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
                      whileHover={{ y: -3 }}
                      className="p-3.5 rounded-2xl m-glass-subtle transition-colors"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <div
                          className="p-1.5 rounded-lg border"
                          style={item.colorStyle}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-sm font-bold m-text-primary">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs m-text-secondary leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
