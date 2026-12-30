"use client";

import { Bot, ClipboardCheck, FileSignature, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { AI_FEATURES } from "./siteConfig";

const ICONS = [Bot, ClipboardCheck, FileSignature];

export default function AiCapabilitiesSection() {
  return (
    <section
      id="ai-tools"
      className="m-section-divider relative overflow-hidden py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2rem] overflow-hidden bg-slate-950/95 border border-white/15 shadow-2xl p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-teal-500/25 blur-[120px] m-animate-pulse-glow"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -right-24 w-[420px] h-[420px] rounded-full bg-cyan-500/20 blur-[120px]"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Animated 3D Glass Visual + Human-in-the-Loop Callout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="lg:col-span-5 space-y-5 order-2 lg:order-1"
            >
              <div className="rounded-3xl p-2 bg-white/[0.06] backdrop-blur-xl border border-white/15 shadow-2xl m-animate-float-slow">
                <div className="relative h-60 sm:h-72 w-full rounded-[1.25rem] m-img-shine-frame overflow-hidden">
                  <img
                    src="/images/top-selling/midcare/images/ai-clinical-glass.jpg"
                    alt="AI-Assisted Clinical Documentation Glass Interface"
                    className="w-full h-full object-cover object-center m-animate-ken-burns"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/10 backdrop-blur-xl border border-amber-400/30 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
                  <strong>Human-in-the-Loop Design:</strong> AI tools assist
                  with drafting clinical summaries and doctor notes—they never
                  make autonomous medical diagnoses or finalize records without
                  explicit clinician approval.
                </p>
              </div>
            </motion.div>

            {/* Right Editorial Copy + Translucent Dark Glass Feature Rows */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="space-y-3.5">
                <p className="inline-flex items-center px-3.5 py-1 rounded-full bg-teal-400/15 border border-teal-400/30 text-xs font-bold uppercase tracking-widest text-teal-300">
                  AI-Assisted Documentation
                </p>
                <h2 className="m-font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                  Faster Clinical Drafting with Full Clinician Oversight
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  The platform integrates an AI Note Assistant and an AI Doctor
                  Note workspace designed to reduce manual documentation time
                  while keeping doctors and clinicians in complete control of
                  every final record.
                </p>
              </div>

              <div className="space-y-3.5">
                {AI_FEATURES.map((feat, idx) => {
                  const Icon = ICONS[idx] || Bot;
                  return (
                    <motion.div
                      key={feat.title}
                      initial={{ opacity: 0, x: 24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      whileHover={{ x: 4 }}
                      className="group relative p-5 sm:p-6 rounded-2xl bg-white/[0.06] hover:bg-white/[0.1] backdrop-blur-xl border border-white/10 hover:border-teal-400/40 flex items-start gap-4 overflow-hidden transition-all"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-teal-400 to-cyan-400 opacity-75 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="w-11 h-11 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center text-teal-300 shrink-0 group-hover:scale-105 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="m-font-display font-bold text-base sm:text-lg text-white mb-1">
                          {feat.title}
                        </h3>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
