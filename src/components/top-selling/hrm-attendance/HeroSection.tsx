"use client";

import { ArrowRight, Fingerprint, Clock, Users, CheckCircle2 } from "lucide-react";
import { COMPANY } from "./company";

export default function HeroSection() {
  const pillars = [
    { icon: Fingerprint, label: "Biometric ADMS", sub: "Direct cloud punch sync" },
    { icon: Clock, label: "Live Monitor", sub: "Shift & hours tracking" },
    { icon: Users, label: "Auto Payroll", sub: "Salaries & self-service" },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#0a0919] text-white"
    >
      {/* Full-Width Background Image */}
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1400&auto=format&fit=crop"
        alt="Cloud-based HRM software for human resource management, biometric attendance, shifts, and automated payroll"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Directional Indigo-Midnight Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(10,9,25,0.95) 0%, rgba(10,9,25,0.86) 45%, rgba(10,9,25,0.48) 75%, rgba(10,9,25,0.22) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,9,25,0.38) 0%, transparent 28%, transparent 72%, rgba(10,9,25,0.68) 100%)",
        }}
      />
      <div className="absolute inset-0 hm-grid-pattern pointer-events-none opacity-55" />

      <div className="hm-container relative z-10 py-4 lg:py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0a0919]/75 backdrop-blur-sm border border-indigo-400/30 mb-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-indigo-300">
                {COMPANY.name} • HRM &amp; Attendance SaaS
              </span>
            </div>

            <h1 className="hm-font-display text-3xl sm:text-4xl lg:text-[2.45rem] font-bold leading-[1.03] tracking-tight text-white mb-2">
              HRM &amp; Attendance{" "}
              <span className="text-indigo-400">Software</span>
            </h1>

            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-indigo-300 mb-2">
              Smart Workforce. Live Attendance &amp; Automated Payroll.
            </p>

            <p className="text-xs sm:text-[13px] leading-snug text-indigo-50/85 max-w-xl mb-3">
              {COMPANY.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://kiaansoftwaredemo.shop/hrm"
                target="_blank"
                rel="noopener noreferrer"
                data-software-name="Human Resources Management"
                className="hm-btn-primary !px-5 !py-2 text-[13px]"
              >
                Live Demo <ArrowRight size={14} />
              </a>
              <a href="#special-offer" className="hm-btn-outline !px-5 !py-2 text-[13px]">
                View Special Offer
              </a>
            </div>

            {/* Verified Capability Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3 pt-2.5 border-t border-white/15">
              {pillars.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-400/35 flex items-center justify-center shrink-0 text-indigo-300">
                    <Icon size={15} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-tight">{label}</div>
                    <div className="text-[11px] text-indigo-100/70 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-start lg:justify-end flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#0a0919]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <Fingerprint size={13} className="text-sky-400" />
                iClock / ADMS Ready
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-500/90 text-[#0a0919] text-[11px] font-bold uppercase tracking-wider">
                Multi-Shift Support
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#161433]/85 backdrop-blur-md border border-indigo-400/25">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-sky-400">
                    Biometric-to-Payroll Flow
                  </div>
                  <div className="hm-font-display text-sm sm:text-base font-bold text-white mt-0.5 tracking-wide">
                    PUNCH • SYNC • TRACK • PAYROLL • INVOICE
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
