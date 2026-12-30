"use client";

import {
  Users,
  CalendarCheck,
  FileText,
  Receipt,
  FolderKanban,
  ShieldCheck,
  Check,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { CORE_MODULES, type CoreModule } from "./siteConfig";

const ICON_MAP: Record<CoreModule["icon"], LucideIcon> = {
  Users,
  CalendarCheck,
  FileText,
  Receipt,
  FolderKanban,
  ShieldCheck,
};

const BENTO_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

const ACCENT_GLOWS = [
  "from-teal-500/15 to-cyan-500/10",
  "from-indigo-500/15 to-sky-500/10",
  "from-emerald-500/15 to-teal-500/10",
  "from-amber-500/15 to-orange-500/10",
  "from-cyan-500/15 to-teal-500/10",
  "from-violet-500/15 to-indigo-500/10",
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="m-section-divider relative overflow-hidden py-16 sm:py-24 scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[380px] rounded-full blur-[130px]"
        style={{ background: "var(--m-orb-1)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center px-3.5 py-1 rounded-full m-glass-pill text-xs font-bold uppercase tracking-widest m-text-brand mb-3">
              Core Modules
            </p>
            <h2 className="m-font-display font-bold text-2xl sm:text-3xl lg:text-4xl m-text-primary tracking-tight">
              Everything Needed to Run Clinical &amp; Billing Operations
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base m-text-secondary leading-relaxed">
            Every module is structured around real multi-provider clinic
            workflows—from front-desk scheduling to CMS-1500 claims and legal
            packet generation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {CORE_MODULES.map((mod, idx) => {
            const Icon = ICON_MAP[mod.icon] || FileText;
            const spanCls = BENTO_SPANS[idx] || "lg:col-span-6";
            const glowCls = ACCENT_GLOWS[idx % ACCENT_GLOWS.length];
            const isBillingSpotlight = mod.id === "billing-cms1500";
            const useGlass = idx === 0 || idx === 3 || idx === 4;

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                whileHover={{ y: -4 }}
                className={`${spanCls} group relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl ${
                  useGlass ? "m-glass-card" : "m-surface-card"
                } overflow-hidden`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-20 -right-20 w-52 h-52 rounded-full bg-gradient-to-br ${glowCls} blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/70 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl m-icon-tile flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold m-text-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="m-font-display font-bold text-lg sm:text-xl m-text-primary mb-2.5">
                    {mod.title}
                  </h3>
                  <p className="text-sm m-text-secondary leading-relaxed mb-5">
                    {mod.description}
                  </p>

                  {isBillingSpotlight && (
                    <div className="mb-5 rounded-2xl p-1.5 m-glass-subtle overflow-hidden">
                      <div className="relative h-40 sm:h-48 w-full rounded-xl m-img-shine-frame overflow-hidden">
                        <img
                          src="/images/top-selling/midcare/images/cms1500-billing-ui.jpg"
                          alt="Multi-Provider Billing and CMS-1500 Claims Analytics Interface"
                          className="w-full h-full object-cover object-center m-animate-ken-burns"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
                      </div>
                    </div>
                  )}
                </div>

                <ul
                  className={`relative pt-4 ${
                    spanCls === "lg:col-span-7"
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      : "space-y-2.5"
                  }`}
                  style={{ borderTop: "1px solid var(--m-border-divider)" }}
                >
                  {mod.highlights.map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-2.5 text-xs m-text-secondary"
                    >
                      <span
                        className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: "var(--m-bg-brand-soft)" }}
                      >
                        <Check className="w-2.5 h-2.5 m-text-brand" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
