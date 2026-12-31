"use client";

import { ArrowRight, CheckCircle2, MapPin, PenTool, Clock, Layers } from "lucide-react";
import { COMPANY } from "./company";

export default function HeroSection() {
  const heroPillars = [
    { icon: Layers, label: "Project Tracking & Jobs", sub: "Multi-site control & Gantt" },
    { icon: Clock, label: "GPS Attendance & Timesheets", sub: "Worker punch & crew clock" },
    { icon: PenTool, label: "Blueprints, Bids & Reports", sub: "PDF viewer, RFIs & POs" },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#0b1222] text-white"
    >
      {/* Full-Width Background Image */}
      <img
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1400&auto=format&fit=crop"
        alt="Cloud-based construction management software for multi-site job tracking, scheduling, and field teams"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Directional Left-to-Right Overlay: darker left for readability, clearer right for photo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,18,34,0.92) 0%, rgba(11,18,34,0.82) 42%, rgba(11,18,34,0.38) 70%, rgba(11,18,34,0.12) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,18,34,0.35) 0%, transparent 25%, transparent 75%, rgba(11,18,34,0.6) 100%)",
        }}
      />

      {/* Subtle Blueprint Grid & Radial Glow */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none opacity-60" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 25% 45%, rgba(21,93,255,0.18) 0%, transparent 72%)",
        }}
      />

      <div className="container-main relative z-10 pt-5 pb-5 lg:pt-6 lg:pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="c-animate-fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b1222]/60 backdrop-blur-sm border border-white/15 mb-2.5">
              <span className="w-2 h-2 rounded-full bg-[#155dff]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300">
                {COMPANY.name} • Construction Management SaaS
              </span>
            </div>

            <h1 className="c-animate-fade-up c-delay-100 c-font-display text-[34px] sm:text-[44px] xl:text-[52px] leading-[0.94] tracking-wide text-white mb-2.5">
              ALL-IN-ONE{" "}
              <span className="text-[#3b82f6]">CONSTRUCTION</span>
              <br />
              MANAGEMENT SOFTWARE.
            </h1>

            <p className="c-animate-fade-up c-delay-100 text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.14em] text-blue-300 mb-2">
              Build Smarter. Control Every Job Site.
            </p>

            <p className="c-animate-fade-up c-delay-200 text-[13px] sm:text-sm leading-snug text-slate-200 max-w-xl mb-3.5">
              {COMPANY.description}
            </p>

            <div className="c-animate-fade-up c-delay-300 flex flex-wrap items-center gap-2.5">
              <a
                href={COMPANY.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn-primary !px-5 !py-2 text-[13px]"
              >
                Free Live Demo <ArrowRight size={14} />
              </a>
              <a href="#special-offer" className="c-btn-hero-outline !px-5 !py-2 text-[13px]">
                View Pricing &amp; Offer
              </a>
            </div>

            {/* Grounded Capability Strip */}
            <div className="c-animate-fade-up c-delay-300 grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3.5 pt-3 border-t border-white/15">
              {heroPillars.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#155dff]/20 border border-[#155dff]/40 backdrop-blur-sm flex items-center justify-center shrink-0 text-blue-400">
                    <Icon size={14} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-tight">{label}</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Ops Highlights over Clear Background Image */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 c-animate-fade-up c-delay-200">
            <div className="flex items-center justify-start lg:justify-end flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#0b1222]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <MapPin size={13} className="text-blue-400" />
                GPS Field Sync Active
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#155dff]/90 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-white">
                Multi-Tenant Ready
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#0f172a]/80 backdrop-blur-md border border-white/15">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-400">
                    Field-to-Office Platform
                  </div>
                  <div className="c-font-display text-lg sm:text-xl text-white mt-0.5 tracking-wide">
                    PROJECTS • DRAWINGS • TIMESHEETS • CHAT
                  </div>
                </div>
                <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
