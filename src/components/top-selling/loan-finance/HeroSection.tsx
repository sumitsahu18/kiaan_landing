"use client";

import { ArrowRight, ShieldCheck, FileText, Landmark, CheckCircle2 } from "lucide-react";
import { COMPANY } from "./company";

export default function HeroSection() {
  const pillars = [
    { icon: ShieldCheck, label: "7 Role Portals", sub: "Borrower to Executive" },
    { icon: FileText, label: "Auto PDF Engine", sub: "Statements & letters" },
    { icon: Landmark, label: "Batch & Recovery", sub: "Settlements & aging" },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#061412] text-white"
    >
      {/* Full-Width Fintech Background Image */}
      <img
        src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1400&auto=format&fit=crop"
        alt="Cloud-based loan and finance management software for NBFCs, microfinance, and digital lending"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />

      {/* Directional Left-to-Right Emerald-Slate Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(6,20,18,0.95) 0%, rgba(6,20,18,0.86) 45%, rgba(6,20,18,0.45) 75%, rgba(6,20,18,0.22) 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,20,18,0.38) 0%, transparent 28%, transparent 72%, rgba(6,20,18,0.68) 100%)",
        }}
      />
      <div className="absolute inset-0 lf-grid-pattern pointer-events-none opacity-50" />

      <div className="lf-container relative z-10 py-4 lg:py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#061412]/70 backdrop-blur-sm border border-emerald-400/25 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                {COMPANY.name} • Loan &amp; Finance SaaS
              </span>
            </div>

            <h1 className="lf-font-display text-3xl sm:text-4xl lg:text-[2.45rem] font-bold leading-[1.03] tracking-tight text-white mb-2">
              Loan &amp; Finance{" "}
              <span className="text-emerald-400">Management Software</span>
            </h1>

            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-emerald-300 mb-2">
              Power Every Loan. Control Every Repayment &amp; Portfolio.
            </p>

            <p className="text-xs sm:text-[13px] leading-snug text-emerald-50/85 max-w-xl mb-3">
              {COMPANY.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://kiaansoftwaredemo.shop/loanmanagment"
                target="_blank"
                rel="noopener noreferrer"
                data-software-name="Loan and Finance Software"
                className="lf-btn-primary !px-5 !py-2 text-[13px]"
              >
                Live Demo <ArrowRight size={14} />
              </a>
              <a href="#special-offer" className="lf-btn-outline !px-5 !py-2 text-[13px]">
                View Pricing &amp; Offer
              </a>
            </div>

            {/* Verified Capability Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3 pt-2.5 border-t border-white/15">
              {pillars.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/35 flex items-center justify-center shrink-0 text-emerald-300">
                    <Icon size={15} />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-white leading-tight">{label}</div>
                    <div className="text-[11px] text-emerald-100/70 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Floating Platform Summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            <div className="flex items-center justify-start lg:justify-end flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#061412]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <Landmark size={13} className="text-emerald-400" />
                End-to-End LMS Suite
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-amber-500/90 text-[#061412] text-[11px] font-bold uppercase tracking-wider">
                Role-Based Access
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#0b1e1a]/85 backdrop-blur-md border border-emerald-400/20">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-400">
                    Complete Lending Lifecycle
                  </div>
                  <div className="lf-font-display text-sm sm:text-base font-bold text-white mt-0.5 tracking-wide">
                    APPLY • VERIFY • UNDERWRITE • PAYOUT • RECOVER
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
