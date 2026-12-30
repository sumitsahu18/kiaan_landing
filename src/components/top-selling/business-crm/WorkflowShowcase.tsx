"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CRM_PORTALS } from "./platformData";

export default function WorkflowShowcase() {
  const [activeId, setActiveId] = useState(CRM_PORTALS[0].id);
  const active = CRM_PORTALS.find((p) => p.id === activeId) ?? CRM_PORTALS[0];

  return (
    <section
      id="workflow"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--cm-bg-page)" }}
    >
      <div className="cm-container">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p
            className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2"
            style={{ color: "var(--cm-accent)" }}
          >
            Role-Based Architecture
          </p>
          <h2
            className="cm-font-display text-2xl sm:text-3xl font-bold tracking-tight mb-2"
            style={{ color: "var(--cm-text-primary)" }}
          >
            4 Dedicated Portals Across Your Business
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: "var(--cm-text-secondary)" }}>
            Switch between roles below to inspect the verified modules included in each workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {CRM_PORTALS.map((portal) => {
            const isActive = portal.id === active.id;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => setActiveId(portal.id)}
                className="px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer"
                style={{
                  backgroundColor: isActive ? "var(--cm-accent)" : "var(--cm-bg-card)",
                  borderColor: isActive ? "var(--cm-accent)" : "var(--cm-border-subtle)",
                  color: isActive ? "#ffffff" : "var(--cm-text-secondary)",
                }}
              >
                {portal.label}
              </button>
            );
          })}
        </div>

        <div className="cm-card p-6 sm:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5">
              <span
                className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3 border"
                style={{
                  backgroundColor: "var(--cm-accent-soft)",
                  borderColor: "var(--cm-accent-border)",
                  color: "var(--cm-accent)",
                }}
              >
                {active.label}
              </span>
              <h3
                className="cm-font-display text-xl sm:text-2xl font-bold leading-snug mb-3"
                style={{ color: "var(--cm-text-primary)" }}
              >
                {active.title}
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed mb-4"
                style={{ color: "var(--cm-text-secondary)" }}
              >
                {active.summary}
              </p>
              <div
                className="p-3.5 rounded-xl border text-xs font-medium mb-4"
                style={{
                  backgroundColor: "var(--cm-accent-soft)",
                  borderColor: "var(--cm-accent-border)",
                  color: "var(--cm-text-primary)",
                }}
              >
                <span className="font-bold" style={{ color: "var(--cm-accent)" }}>
                  Business Outcome:{" "}
                </span>
                {active.outcome}
              </div>
              <a href="#enquiry" className="cm-btn-primary !py-2.5 !px-5 text-xs">
                Request {active.label} Demo <ArrowRight size={14} />
              </a>
            </div>

            <div className="lg:col-span-7">
              <p
                className="text-[11px] font-bold uppercase tracking-wider mb-3"
                style={{ color: "var(--cm-text-muted)" }}
              >
                Verified Modules Included
              </p>
              <div className="space-y-2.5">
                {active.modules.map((mod) => (
                  <div
                    key={mod}
                    className="flex items-start gap-3 p-3.5 rounded-xl border"
                    style={{
                      backgroundColor: "var(--cm-bg-section-alt)",
                      borderColor: "var(--cm-border-subtle)",
                    }}
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 mt-0.5"
                      style={{ color: "var(--cm-accent)" }}
                    />
                    <span
                      className="text-xs sm:text-sm font-medium"
                      style={{ color: "var(--cm-text-primary)" }}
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
