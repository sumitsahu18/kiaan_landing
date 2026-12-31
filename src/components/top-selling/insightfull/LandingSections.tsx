"use client";

import React from "react";
import { motion } from "framer-motion";
import { Activity, CheckCircle2 } from "lucide-react";
import { FadeInUp, AnimatedCounter } from "./MotionPrimitives";
import { InteractiveFaq } from "./InteractiveFaq";

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Select Package & Share Branding",
    desc: "Pick your workforce monitoring setup and share your logo, domain, and brand colors.",
  },
  {
    num: "02",
    title: "Deploy on Your Infrastructure",
    desc: "We deploy your complete dashboard, multi-platform apps, and business website on your server.",
  },
  {
    num: "03",
    title: "Monitor Activity in Real Time",
    desc: "Track live presence, active apps, shift timelines, and productive vs. idle patterns.",
  },
  {
    num: "04",
    title: "Optimize Team Performance",
    desc: "Use utilization scores and workload balance insights to boost output without burnout.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="workflow" className="py-10 lg:py-12 scroll-mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#354332]">
            Simple Workflow
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292D27] sm:text-3xl">
            How Employee Activity &amp; Productivity Monitoring Works
          </h2>
        </FadeInUp>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-3 lg:col-span-6">
            {WORKFLOW_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
                whileHover={{ x: 4 }}
                className="flex items-start gap-3.5 rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] px-4 py-3.5 transition-colors hover:border-[#B99A5D] hover:shadow-xs"
              >
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#293729] font-mono text-xs font-bold text-[#D4C39B]">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-[#292D27] sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#77776B] sm:text-sm">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <FadeInUp delay={0.08} className="flex lg:col-span-6">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#DAD7C9] bg-[#F8F6ED] p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#DAD7C9] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#293729] text-[#D4C39B]">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#77776B]">
                      Monitoring Center
                    </div>
                    <div className="text-sm font-bold text-[#292D27]">
                      Live Workforce Efficiency Snapshot
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#293729] px-2.5 py-1 text-[11px] font-semibold text-[#D4C39B]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4A7C59]" />
                  Live
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-3 text-center">
                  <div className="font-mono text-xl font-bold text-[#293729] sm:text-2xl">
                    <AnimatedCounter target={84} suffix="%" />
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#77776B]">
                    Utilization
                  </div>
                </div>
                <div className="rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-3 text-center">
                  <div className="font-mono text-xl font-bold text-[#4A7C59] sm:text-2xl">
                    <AnimatedCounter target={92} suffix="%" />
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#77776B]">
                    Shift Adherence
                  </div>
                </div>
                <div className="rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-3 text-center">
                  <div className="font-mono text-xl font-bold text-[#B99A5D] sm:text-2xl">
                    <AnimatedCounter target={100} suffix="%" />
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#77776B]">
                    Source Owned
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2.5 rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#292D27]">
                  <span>Department Utilization Balance</span>
                  <span className="font-mono text-[11px] text-[#77776B]">
                    Target: 80%
                  </span>
                </div>
                {[
                  { name: "Engineering", val: "88%" },
                  { name: "Product Design", val: "84%" },
                  { name: "Operations", val: "79%" },
                ].map((row, idx) => (
                  <div key={row.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#292D27]">{row.name}</span>
                      <span className="font-mono text-[#77776B]">{row.val}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#EAE6D7]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: row.val }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.9,
                          delay: 0.15 + idx * 0.12,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[#293729] to-[#B99A5D]"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DAD7C9] pt-3 text-xs text-[#77776B]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#292D27]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                  Office &amp; Remote Ready
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#292D27]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                  CSV &amp; Shift Reports
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#292D27]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                  Full Source Ownership
                </span>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-t border-[#DAD7C9] bg-[#F8F6ED] py-10 lg:py-12 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mb-7 text-center">
          <span className="inline-flex items-center rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#354332]">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292D27] sm:text-3xl">
            Employee Monitoring Software FAQs
          </h2>
        </FadeInUp>

        <InteractiveFaq />
      </div>
    </section>
  );
}
