"use client";

import { ArrowRight } from "lucide-react";
import { WORKFLOW_STEPS } from "./platformData";

export default function WorkflowShowcase() {
  return (
    <section id="workflow" className="relative bg-[#0b1222] text-white overflow-hidden scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Visual Architectural Split */}
        <div className="lg:col-span-4 relative min-h-[240px] lg:min-h-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop"
            alt="Construction project tracking, scheduling, and site coordination workflow across commercial projects"
            className="w-full h-full object-cover block"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1222]/25 via-[#0b1222]/55 to-[#0b1222]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1222]/85 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#155dff]/90 backdrop-blur-md shadow-xl">
            <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-100">
              Operational Flow
            </div>
            <div className="c-font-display text-2xl text-white mt-0.5 leading-none">
              OFFICE TO FIELD IN 4 STEPS
            </div>
          </div>
        </div>

        {/* Right Steps Column */}
        <div className="lg:col-span-8 relative py-8 px-5 sm:px-8 lg:py-10 lg:px-12 blueprint-grid-subtle">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-400 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#155dff]" />
              How The Software Works
            </div>

            <h2 className="c-font-display text-3xl sm:text-4xl lg:text-[44px] leading-[1] text-white mb-2">
              CONSTRUCTION PROJECT TRACKING FROM{" "}
              <span className="text-[#3b82f6]">SETUP TO HANDOVER</span>
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-5 max-w-2xl">
              An easy-to-use construction project workflow built for contractors, builders,
              and site engineers to schedule tasks, track workforce attendance, share
              blueprints, manage purchase orders, and export reports.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
              {WORKFLOW_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#3b82f6]/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span className="c-font-display text-2xl text-[#3b82f6] leading-none">
                      {item.step}
                    </span>
                    <h3 className="text-sm font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#enquiry" className="c-btn-primary !py-2.5 !px-5 text-xs sm:text-sm">
                Book a Walkthrough <ArrowRight size={14} />
              </a>
              <a href="#faq" className="c-btn-hero-outline !py-2.5 !px-5 text-xs sm:text-sm">
                Read FAQ
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
