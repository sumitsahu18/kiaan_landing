"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Globe,
  Smartphone,
  Laptop,
  AppWindow,
  LayoutGrid,
  ExternalLink,
} from "lucide-react";
import { BRAND, SECTORS } from "./siteData";

const HERO_CARDS = [
  {
    code: "01",
    title: "Complete Source Code",
    desc: "Full ownership with zero lock-in",
  },
  {
    code: "02",
    title: "Payroll & Attendance",
    desc: "Automated slips & biometric sync",
  },
  {
    code: "03",
    title: "Multi-Platform Apps",
    desc: "Web, PWA, Android & iOS ready",
  },
  {
    code: "04",
    title: "Website & Setup",
    desc: "Deployed on your domain & server",
  },
];

const PLATFORMS = [
  { label: "Web App", icon: Globe },
  { label: "PWA App", icon: AppWindow },
  { label: "Android", icon: Smartphone },
  { label: "iOS App", icon: Laptop },
  { label: "Website", icon: LayoutGrid },
];

interface HeroSectionProps {
  onSelectInquiry?: (topic: string) => void;
}

export default function HeroSection({ onSelectInquiry }: HeroSectionProps) {
  const scrollTo = (id: string, topic?: string) => {
    if (topic && onSelectInquiry) onSelectInquiry(topic);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="top" className="hcm-hero-glow relative overflow-x-clip">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-20 right-[8%] w-72 h-72 rounded-full bg-[var(--hcm-accent-glow)] blur-[95px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-between gap-3.5"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--hcm-accent-500)] mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>AI-Powered Workforce &amp; HCM Suite</span>
              </div>

              <h1 className="text-[28px] sm:text-[36px] lg:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[var(--hcm-text-primary)]">
                Transform Workforce{" "}
                <span className="bg-gradient-to-r from-[var(--hcm-accent-500)] via-[var(--hcm-accent-400)] to-amber-400 bg-clip-text text-transparent">
                  Management
                </span>{" "}
                with AI
              </h1>

              <p className="text-[14px] sm:text-[14.5px] leading-[1.55] text-[var(--hcm-text-secondary)] mt-2 max-w-2xl">
                Streamline payroll, attendance, performance reviews, and employee
                portals in one intelligent HCM platform engineered by{" "}
                <span className="font-bold text-[var(--hcm-text-primary)]">
                  KIAAN Technology
                </span>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {HERO_CARDS.map((item, idx) => (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.08 + idx * 0.04 }}
                  whileHover={{ y: -2 }}
                  className="rounded-xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] hover:border-[var(--hcm-accent-500)]/50 px-3.5 py-2.5 transition-colors hcm-card-shadow"
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[var(--hcm-accent-soft)] border border-[var(--hcm-accent-500)]/30 text-[var(--hcm-accent-500)] font-mono text-[11px] font-bold">
                      {item.code}
                    </span>
                    <h2 className="text-[13.5px] font-bold text-[var(--hcm-text-primary)] leading-tight">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-[12px] text-[var(--hcm-text-muted)] mt-1 leading-snug">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo("contact", "Request a Demo")}
                  className="relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--hcm-accent-600)] text-white text-[13.5px] font-bold hover:bg-[var(--hcm-accent-500)] transition-colors shadow-[0_8px_20px_-6px_var(--hcm-accent-glow)] cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-white/20 blur-sm hcm-animate-shimmer"
                  />
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    Request a Demo
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.button>
                <motion.a
                  href={BRAND.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-[13.5px] font-extrabold transition-colors shadow-[0_8px_20px_-6px_rgba(245,158,11,0.45)] cursor-pointer"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
                <motion.button
                  type="button"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollTo("special-offer")}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] text-[var(--hcm-text-primary)] text-[13.5px] font-semibold hover:border-[var(--hcm-accent-500)]/55 transition-colors cursor-pointer"
                >
                  View Special Offer
                </motion.button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {PLATFORMS.map((plat) => {
                  const Icon = plat.icon;
                  return (
                    <span
                      key={plat.label}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] text-[11px] font-semibold text-[var(--hcm-text-secondary)]"
                    >
                      <Icon className="w-3 h-3 text-[var(--hcm-accent-500)]" />
                      {plat.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            whileHover={{ y: -3 }}
            className="lg:col-span-5 group relative rounded-2xl overflow-hidden border border-[var(--hcm-border-subtle)] bg-[var(--hcm-bg-card)] hcm-card-shadow-lg min-h-[260px] lg:min-h-0"
          >
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img
                src={BRAND.heroImagePath}
                alt="KIAAN HCM analytics dashboard displayed on a modern laptop"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/90 via-[#070b14]/25 to-[#070b14]/15 pointer-events-none" />
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[var(--hcm-accent-600)] via-[var(--hcm-accent-400)] to-amber-400" />

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#070b14]/85 backdrop-blur-md border border-white/15 shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-bold text-white">
                AI Sync • 98.4% Active
              </span>
            </motion.div>

            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--hcm-accent-600)]/35 border border-white/25 backdrop-blur-md text-[11px] font-semibold text-white mb-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                Payroll 100% Verified
              </div>
              <p className="text-[15px] font-bold text-white leading-snug">
                AI-Driven HCM &amp; Workforce Analytics
              </p>
              <p className="text-[12px] text-slate-200 mt-0.5">
                Real-time attendance, automated payroll &amp; dedicated role portals.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="bg-[var(--hcm-bg-surface)] border-y border-[var(--hcm-border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="flex flex-wrap items-center justify-center gap-x-6 lg:gap-x-9 gap-y-1.5">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[var(--hcm-text-muted)]">
              Built For:
            </span>
            {SECTORS.map((sector) => (
              <span
                key={sector}
                className="text-[12px] sm:text-[13px] font-bold tracking-tight text-[var(--hcm-text-secondary)] hover:text-[var(--hcm-accent-500)] transition-colors cursor-default"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
