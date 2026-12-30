"use client";

import { Layers, Clock, FileCheck2, Users } from "lucide-react";
import { motion } from "framer-motion";
import { BUSINESS_BENEFITS } from "./siteConfig";

const ICONS = [Layers, Users, FileCheck2, Clock];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="m-section-divider relative overflow-hidden py-16 sm:py-24 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-14">
          <div className="lg:col-span-6 space-y-4">
            <p className="inline-flex items-center px-3.5 py-1 rounded-full m-glass-pill text-xs font-bold uppercase tracking-widest m-text-brand">
              Why Choose This Platform
            </p>
            <h2 className="m-font-display font-bold text-2xl sm:text-3xl lg:text-4xl m-text-primary tracking-tight leading-tight">
              Practical Operational Value for Modern Clinics
            </h2>
            <p className="text-base m-text-secondary leading-relaxed">
              Designed for clarity, speed, and accountability across clinical
              care, front-desk coordination, and multi-provider medical billing.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[1.75rem] p-2 m-glass-panel">
              <div className="relative h-52 sm:h-60 w-full rounded-[1.35rem] m-img-shine-frame overflow-hidden">
                <img
                  src="/images/top-selling/midcare/images/packet-builder-ui.jpg"
                  alt="Structured digital patient packet assembly visual"
                  className="w-full h-full object-cover object-center m-animate-ken-burns"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/30 via-transparent to-teal-500/10" />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BUSINESS_BENEFITS.map((item, idx) => {
            const Icon = ICONS[idx] || Layers;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative p-7 sm:p-8 rounded-3xl m-surface-card overflow-hidden"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -bottom-4 right-5 m-font-display font-black text-7xl sm:text-8xl tracking-tighter"
                  style={{ color: "var(--m-text-watermark)" }}
                >
                  0{idx + 1}
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-teal-400/15 blur-2xl group-hover:bg-teal-400/25 transition-colors"
                />

                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl m-icon-tile-emerald flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="m-font-display font-bold text-lg m-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm m-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
