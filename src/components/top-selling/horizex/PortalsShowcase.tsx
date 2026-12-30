"use client";

import { useState } from "react";
import { Check, ExternalLink, Layers, PlayCircle } from "lucide-react";
import { COMPANY, PORTALS, type PortalItem } from "./platformData";

export default function PortalsShowcase() {
  const [activeId, setActiveId] = useState<PortalItem["id"]>("admin");
  const activePortal = PORTALS.find((p) => p.id === activeId) || PORTALS[0];

  return (
    <section
      id="portals"
      className="relative isolate py-8 sm:py-10 overflow-hidden scroll-mt-24"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-300 mb-1.5">
              Multi-Portal Experience
            </p>
            <h2 className="hx-font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tailored Workspaces for Every Role
            </h2>
          </div>

          {/* Role Pill Switcher */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.05] border border-cyan-400/20 backdrop-blur-md self-start lg:self-auto"
            role="tablist"
            aria-label="Platform portals"
          >
            {PORTALS.map((portal) => {
              const isActive = portal.id === activeId;
              return (
                <button
                  key={portal.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(portal.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer border ${
                    isActive
                      ? "bg-emerald-500/20 border-emerald-400/50 text-white shadow-md"
                      : "border-transparent text-slate-400 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${portal.dotClass}`} />
                  <span>{portal.label} Portal</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-4 sm:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Compact Console Sidebar Preview */}
            <div className="lg:col-span-5 rounded-2xl bg-[#06101e]/90 border border-cyan-400/15 p-4 flex flex-col">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <img
                    src={COMPANY.logoPath}
                    alt="KIAAN logo"
                    className="w-6 h-6 object-contain"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-white leading-none">
                      {COMPANY.shortName}
                    </div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] mt-0.5 text-cyan-300">
                      {activePortal.label} Console
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {activePortal.sidebarGroups.map((group) => (
                  <div
                    key={group.heading}
                    className="rounded-xl bg-white/[0.03] p-2.5 border border-white/5"
                  >
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-300/80 mb-1.5">
                      {group.heading}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.05] px-2 py-1 text-[11px] font-medium text-slate-200"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${activePortal.dotClass}`}
                          />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Compact Portal Summary & Highlights */}
            <div className="lg:col-span-7 flex flex-col justify-between p-1 sm:p-2">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300 mb-2.5">
                  <Layers className="w-3 h-3" />
                  <span>{activePortal.roleHint}</span>
                </div>

                <h3 className="hx-font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {activePortal.fullTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activePortal.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5">
                  {activePortal.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3 flex items-start gap-3"
                    >
                      <div className="w-6 h-6 rounded-lg border border-emerald-400/30 bg-emerald-500/15 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white">
                          {item.label}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Explore the live {activePortal.label} Portal or schedule a
                  walkthrough.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={COMPANY.liveDemoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-offer-pink inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-cyan-400/25 bg-white/[0.06] hover:bg-white/12 text-xs font-bold text-white transition"
                  >
                    Schedule Walkthrough
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
