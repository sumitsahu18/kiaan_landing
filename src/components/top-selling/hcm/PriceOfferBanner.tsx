"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Rocket,
  Wrench,
  MonitorSmartphone,
  Globe,
  Headphones,
  Gift,
  Clock,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { BRAND } from "./siteData";

const DELIVERABLES = [
  {
    title: "Complete Source Code",
    desc: "With full ownership rights",
    icon: Code2,
  },
  {
    title: "Deployment Support",
    desc: "Setup on your domain & server",
    icon: Rocket,
  },
  {
    title: "Basic Customization",
    desc: "Logo, brand colors & info",
    icon: Wrench,
  },
  {
    title: "Multi-Platform Apps",
    desc: "Web + PWA + Android + iOS",
    icon: MonitorSmartphone,
  },
  {
    title: "Business Website",
    desc: "Professional company website",
    icon: Globe,
  },
  {
    title: "Support & Guidance",
    desc: "Post-deployment assistance",
    icon: Headphones,
  },
];

interface PriceOfferBannerProps {
  onSelectInquiry?: (topic: string) => void;
}

export default function PriceOfferBanner({
  onSelectInquiry,
}: PriceOfferBannerProps) {
  const handleClaim = () => {
    if (onSelectInquiry) {
      onSelectInquiry("Complete Software Package (₹15,000 - ₹25,000)");
    }
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const whatsappOfferUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Hello KIAAN Technology, I am interested in the Limited Time Launch Offer (₹15,000 – ₹25,000 Complete HCM Software Package)."
  )}`;

  return (
    <section
      id="special-offer"
      className="bg-[var(--hcm-bg-page)] py-8 lg:py-10 scroll-mt-16 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-2xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] px-5 py-6 sm:px-8 sm:py-6 hcm-card-shadow-lg"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-[var(--hcm-accent-glow)] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-amber-400/15 blur-3xl"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-5 md:gap-8 text-center md:text-left">
            <motion.div
              whileHover={{ rotate: 0, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="shrink-0"
            >
              <div className="relative overflow-hidden inline-flex items-center gap-1.5 -rotate-3 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-extrabold text-[12.5px] sm:text-[13.5px] uppercase tracking-[0.08em] shadow-[0_10px_24px_-6px_rgba(245,158,11,0.55)] border border-amber-300/60">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/35 blur-xs hcm-animate-shimmer"
                />
                <Sparkles className="relative z-10 w-3.5 h-3.5 shrink-0" />
                <span className="relative z-10">Special Offer</span>
              </div>
            </motion.div>

            <div className="space-y-1.5">
              <p className="text-[14px] sm:text-[15.5px] font-semibold text-[var(--hcm-text-secondary)] tracking-tight">
                Complete HCM Software Package at Just
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
                <span className="hcm-price-text text-[32px] sm:text-[42px] lg:text-[44px] font-extrabold tracking-tight leading-none">
                  ₹15,000 – ₹25,000
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="text-[13.5px] sm:text-[14.5px] text-[var(--hcm-text-muted)] line-through font-medium">
                    Actual Value: ₹50,000+
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--hcm-accent-600)] text-white text-[11.5px] font-bold tracking-wide shadow-[0_4px_14px_-4px_var(--hcm-accent-glow)]">
                    Save Up to 70%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[var(--hcm-border-subtle)]" />
            <h2 className="text-[15px] sm:text-[16.5px] font-extrabold tracking-tight text-[var(--hcm-text-primary)]">
              What You Will Get?
            </h2>
            <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[var(--hcm-border-subtle)]" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {DELIVERABLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] hover:border-[var(--hcm-accent-500)]/55 p-3.5 text-center flex flex-col items-center transition-colors hcm-card-shadow"
                >
                  <span className="w-9 h-9 rounded-lg bg-[var(--hcm-accent-soft)] border border-[var(--hcm-accent-500)]/25 group-hover:bg-[var(--hcm-accent-600)] flex items-center justify-center mb-2.5 transition-colors">
                    <Icon className="w-4.5 h-4.5 text-[var(--hcm-accent-500)] group-hover:text-white transition-colors" />
                  </span>
                  <h3 className="text-[13px] font-bold text-[var(--hcm-text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11.5px] text-[var(--hcm-text-muted)] mt-1 leading-snug">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--hcm-accent-700)] via-[var(--hcm-accent-600)] to-[#0f172a] border border-white/15 px-4 py-4 sm:px-6 sm:py-4.5 shadow-[0_18px_40px_-14px_var(--hcm-accent-glow)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-12 w-48 h-48 rounded-full bg-amber-400/25 blur-2xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <motion.div
                animate={{ rotate: [0, -6, 6, -4, 0], y: [0, -2, 0] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: "easeInOut",
                }}
                className="relative shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-slate-950 flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(245,158,11,0.65)] ring-2 ring-amber-200/60"
              >
                <Gift className="w-6 h-6 stroke-[2.2]" />
              </motion.div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[17px] sm:text-[19px] font-extrabold text-white tracking-tight leading-tight">
                    Limited Time Launch Offer!
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/35 border border-white/20 text-[11px] font-semibold text-amber-200">
                    <Clock className="w-3 h-3 shrink-0" />
                    Offer Valid for a Limited Period Only!
                  </span>
                </div>
                <p className="text-[12.5px] sm:text-[13.5px] text-white/85 mt-0.5 leading-snug">
                  Own a complete HCM business software + apps + website at a
                  fraction of the actual cost.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClaim}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-amber-300 text-[13.5px] font-extrabold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                Get Started Now
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={whatsappOfferUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-950/40 hover:bg-slate-950/65 border border-white/25 text-white text-[13.5px] font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
