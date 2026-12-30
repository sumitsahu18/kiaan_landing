"use client";

import { ArrowRight, CheckCircle2, MapPin, PenTool, Clock, Layers } from "lucide-react";
import { COMPANY } from "./company";

export default function HeroSection() {
  const heroPillars = [
    { icon: Layers, label: "Projects & Jobs", sub: "Multi-site control" },
    { icon: Clock, label: "GPS Timesheets", sub: "Crew & worker punch" },
    { icon: PenTool, label: "Live Blueprints", sub: "PDF viewer & bids" },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden bg-[#0b1222] text-white"
    >
      {/* Blueprint Grid & Radial Glow */}
      <div className="absolute inset-0 blueprint-grid pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 62% 38%, rgba(21,93,255,0.22) 0%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full pointer-events-none blur-3xl opacity-20"
        style={{ background: "#c9962b" }}
      />

      <div className="container-main relative z-10 pt-14 pb-12 lg:pt-16 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <div className="c-animate-fade-up inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#155dff]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300">
                {COMPANY.name} • Construction Management SaaS
              </span>
            </div>

            <h1 className="c-animate-fade-up c-delay-100 c-font-display text-[54px] sm:text-[72px] xl:text-[92px] leading-[0.94] tracking-wide text-white mb-6">
              BUILD SMARTER.
              <br />
              <span className="text-[#3b82f6]">CONTROL EVERY</span>
              <br />
              JOB SITE.
            </h1>

            <p className="c-animate-fade-up c-delay-200 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl mb-9">
              {COMPANY.description}
            </p>

            <div className="c-animate-fade-up c-delay-300 flex flex-wrap items-center gap-4">
              <a
                href={COMPANY.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="c-btn-primary !px-7 !py-3.5 text-[15px]"
              >
                Live Demo <ArrowRight size={16} />
              </a>
              <a href="#special-offer" className="c-btn-hero-outline !px-7 !py-3.5 text-[15px]">
                View Special Offer
              </a>
            </div>

            {/* Grounded Capability Strip */}
            <div className="c-animate-fade-up c-delay-300 grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/10">
              {heroPillars.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#155dff]/15 border border-[#155dff]/35 flex items-center justify-center shrink-0 text-blue-400">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white leading-snug">{label}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Architectural Visual + Floating Ops Cards */}
          <div className="lg:col-span-5 relative c-animate-fade-up c-delay-200">
            <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-[0_32px_70px_-16px_rgba(0,0,0,0.65)]">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1400&auto=format&fit=crop"
                alt="Modern construction site managed with digital construction software"
                className="w-full h-[360px] sm:h-[460px] object-cover block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1222]/90 via-[#0b1222]/20 to-transparent" />

              {/* Top Floating Status Pill */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0b1222]/80 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                  <MapPin size={13} className="text-blue-400" />
                  GPS Field Sync Active
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#155dff]/90 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-white">
                  Multi-Tenant Ready
                </div>
              </div>

              {/* Bottom In-Frame Operational Summary */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#0f172a]/85 backdrop-blur-md border border-white/15">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-blue-400">
                      Field-to-Office Platform
                    </div>
                    <div className="c-font-display text-2xl text-white mt-0.5 tracking-wide">
                      PROJECTS • DRAWINGS • TIMESHEETS • CHAT
                    </div>
                  </div>
                  <CheckCircle2 size={24} className="text-emerald-400 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
