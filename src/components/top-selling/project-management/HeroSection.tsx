"use client";

import { ArrowRight, FolderKanban, Clock, FileText, CheckCircle2 } from "lucide-react";
import { COMPANY } from "./company";

export default function HeroSection() {
  const pillars = [
    { icon: FolderKanban, label: "Workspaces & Jobs", sub: "Overview, Jobs & Finance" },
    { icon: FileText, label: "CE, PO & Invoices", sub: "Built-in PDF export" },
    { icon: Clock, label: "Team Timesheets", sub: "Design & Production logs" },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#12100d] text-white"
    >
      {/* Full-Width Background Image */}
      <img
        src="https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=1400&auto=format&fit=crop"
        alt="Cloud-based project management software for task tracking, production jobs, cost estimates, POs, and timesheets"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Directional Graphite-Amber Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(18,16,13,0.95) 0%, rgba(18,16,13,0.86) 45%, rgba(18,16,13,0.48) 75%, rgba(18,16,13,0.22) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(18,16,13,0.38) 0%, transparent 28%, transparent 72%, rgba(18,16,13,0.68) 100%)",
        }}
      />
      <div className="absolute inset-0 pm-grid-pattern pointer-events-none opacity-55" />

      <div className="pm-container relative z-10 py-4 lg:py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#12100d]/75 backdrop-blur-sm border border-amber-400/30 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-amber-300">
                {COMPANY.name} • Project Management SaaS
              </span>
            </div>

            <h1 className="pm-font-display text-3xl sm:text-4xl lg:text-[2.45rem] font-bold leading-[1.03] tracking-tight text-white mb-2">
              All-in-One Project{" "}
              <span className="text-amber-400">Management Software</span>
            </h1>

            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-amber-300 mb-2">
              Track Every Job. Align Design &amp; Production &amp; Bill Faster.
            </p>

            <p className="text-xs sm:text-[13px] leading-snug text-amber-50/85 max-w-xl mb-3">
              {COMPANY.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://kiaansoftwaredemo.shop/projectmanagment/login"
                target="_blank"
                rel="noopener noreferrer"
                data-software-name="Project Management Software"
                className="pm-btn-primary !px-5 !py-2 text-[13px]"
              >
                Live Demo <ArrowRight size={14} />
              </a>
              <a href="#special-offer" className="pm-btn-outline !px-5 !py-2 text-[13px]">
                View Special Offer
              </a>
            </div>

            {/* Verified Capability Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3 pt-2.5 border-t border-white/15">
              {pillars.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/35 flex items-center justify-center shrink-0 text-amber-300">
                    <Icon size={15} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-tight">{label}</div>
                    <div className="text-[11px] text-amber-100/70 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {/* Compact Project Workflow Preview Card */}
            <div className="p-3.5 rounded-2xl bg-[#1a1611]/88 backdrop-blur-md border border-amber-400/20 shadow-[0_18px_40px_rgba(0,0,0,0.4)]">
              <div className="flex items-center justify-between gap-2 mb-2.5 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300">
                    Project Workspace Snapshot
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-semibold text-emerald-300">
                  Live Workflow
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-2.5">
                <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-amber-100/60">
                    Admin
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    Projects &amp; POs
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-amber-100/60">
                    Design
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    Jobs &amp; Logs
                  </div>
                </div>
                <div className="p-2 rounded-xl bg-white/[0.05] border border-white/10">
                  <div className="text-[10px] uppercase tracking-wider text-amber-100/60">
                    Production
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">
                    Stage Queues
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="px-2 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/30 text-[10px] font-semibold text-amber-300">
                    Assigned
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-sky-500/20 border border-sky-400/30 text-[10px] font-semibold text-sky-300">
                    In Progress
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/30 text-[10px] font-semibold text-emerald-300">
                    Completed
                  </span>
                </div>
                <span className="text-[10px] font-medium text-amber-100/65">
                  CE • PO • Invoice PDF
                </span>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-end flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#12100d]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <FolderKanban size={13} className="text-amber-400" />
                3 Dedicated Panels
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-400 text-[#12100d] text-[11px] font-bold uppercase tracking-wider">
                PDF Estimates &amp; Invoices
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#211d17]/85 backdrop-blur-md border border-amber-400/25">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                    End-to-End Job Lifecycle
                  </div>
                  <div className="pm-font-display text-sm sm:text-base font-bold text-white mt-0.5 tracking-wide">
                    ESTIMATE • ASSIGN • PRODUCE • LOG • INVOICE
                  </div>
                </div>
                <CheckCircle2 size={20} className="text-amber-400 shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
