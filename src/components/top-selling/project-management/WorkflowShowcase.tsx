"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PM_PORTALS } from "./platformData";

export default function WorkflowShowcase() {
  const [activeId, setActiveId] = useState(PM_PORTALS[0].id);
  const active = PM_PORTALS.find((p) => p.id === activeId) ?? PM_PORTALS[0];

  return (
    <section
      id="workflow"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--pm-bg-page)" }}
    >
      <div className="pm-container">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2"
            style={{ color: "var(--pm-accent)" }}
          >
            Role-Based Architecture
          </p>
          <h2
            className="pm-font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2"
            style={{ color: "var(--pm-text-primary)" }}
          >
            3 Dedicated Panels for Seamless Delivery
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: "var(--pm-text-secondary)" }}>
            Switch between roles below to inspect the verified modules included in each panel.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {PM_PORTALS.map((portal) => {
            const isActive = portal.id === active.id;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => setActiveId(portal.id)}
                className="px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? "var(--pm-accent)" : "var(--pm-bg-card)",
                  borderColor: isActive ? "var(--pm-accent)" : "var(--pm-border-subtle)",
                  color: isActive ? "#12100d" : "var(--pm-text-secondary)",
                }}
              >
                {portal.label}
              </button>
            );
          })}
        </div>

        <div className="pm-card p-6 sm:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <span
                className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3 border"
                style={{
                  backgroundColor: "var(--pm-accent-soft)",
                  borderColor: "var(--pm-accent-border)",
                  color: "var(--pm-accent)",
                }}
              >
                {active.label}
              </span>
              <h3
                className="pm-font-display text-xl sm:text-2xl font-bold leading-snug mb-3"
                style={{ color: "var(--pm-text-primary)" }}
              >
                {active.title}
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed mb-4"
                style={{ color: "var(--pm-text-secondary)" }}
              >
                {active.summary}
              </p>
              <div
                className="p-3.5 rounded-xl border text-xs font-medium mb-4"
                style={{
                  backgroundColor: "var(--pm-accent-soft)",
                  borderColor: "var(--pm-accent-border)",
                  color: "var(--pm-text-primary)",
                }}
              >
                <span className="font-bold" style={{ color: "var(--pm-accent)" }}>
                  Business Outcome:{" "}
                </span>
                {active.outcome}
              </div>
              <a href="#enquiry" className="pm-btn-primary !py-2.5 !px-5 text-xs">
                Request {active.label} Demo <ArrowRight size={14} />
              </a>
            </div>

            <div className="lg:col-span-7">
              <p
                className="text-[11px] font-bold uppercase tracking-wider mb-3"
                style={{ color: "var(--pm-text-muted)" }}
              >
                Verified Modules Included
              </p>
              <div className="space-y-2.5">
                {active.modules.map((mod) => (
                  <div
                    key={mod}
                    className="flex items-start gap-3 p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--pm-bg-section-alt)",
                      borderColor: "var(--pm-border-subtle)",
                    }}
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 mt-0.5"
                      style={{ color: "var(--pm-accent)" }}
                    />
                    <span
                      className="text-xs sm:text-sm font-medium"
                      style={{ color: "var(--pm-text-primary)" }}
                    >
                      {mod}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
