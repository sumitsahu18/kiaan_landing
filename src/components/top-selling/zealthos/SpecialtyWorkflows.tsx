"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Brain,
  CheckCircle2,
  Footprints,
  Hand,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { BRAND, SPECIALTIES, type SpecialtyItem } from "./siteConfig";

const SPECIALTY_ICONS: Record<SpecialtyItem["id"], LucideIcon> = {
  physio: Activity,
  psych: Brain,
  podiatry: Footprints,
  speech: MessageSquare,
  ot: Hand,
};

export function SpecialtyWorkflows() {
  const [selectedId, setSelectedId] = useState<SpecialtyItem["id"]>(
    SPECIALTIES[0].id
  );
  const current =
    SPECIALTIES.find((s) => s.id === selectedId) || SPECIALTIES[0];

  return (
    <section id="specialties" className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="text-[12px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "var(--violet)" }}
          >
            Purpose-Built Workflows
          </span>
          <h2
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em]"
            style={{ color: "var(--text-main)" }}
          >
            Tailored for five core clinical specialties
          </h2>
          <p
            className="mt-4 text-[15.5px] leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Switch between disciplines to preview how templates, outcome
            measures, and billing references adapt to each specialty.
          </p>
        </div>

        {/* Discipline Tab Selector */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Clinical specialties"
        >
          {SPECIALTIES.map((spec) => {
            const Icon = SPECIALTY_ICONS[spec.id];
            const isActive = spec.id === selectedId;
            return (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(spec.id)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-bold transition-all duration-200"
                style={
                  isActive
                    ? {
                        background:
                          "linear-gradient(135deg, #e5be5f 0%, #c8962a 100%)",
                        color: "#090d16",
                        borderColor: "transparent",
                        boxShadow: "0 8px 22px -8px rgba(200, 150, 42, 0.55)",
                      }
                    : {
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border-strong)",
                        color: "var(--text-muted)",
                      }
                }
              >
                <Icon className="h-4 w-4" />
                <span>{spec.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Discipline Panel */}
        <div
          className="mt-8 overflow-hidden rounded-[24px] border p-6 sm:p-8 lg:p-10"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-strong)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <span
                  className="inline-block rounded-full border px-3 py-1 text-[11.5px] font-bold"
                  style={{
                    backgroundColor: "var(--violet-soft)",
                    borderColor: "rgba(140, 75, 255, 0.28)",
                    color: "var(--violet)",
                  }}
                >
                  {current.badge}
                </span>

                <h3
                  className="mt-4 text-[clamp(1.45rem,2.6vw,2rem)] font-extrabold leading-tight tracking-tight"
                  style={{ color: "var(--text-main)" }}
                >
                  {current.headline}
                </h3>

                <p
                  className="mt-3 text-[15px] leading-[1.68]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {current.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[14.5px] font-medium"
                      style={{ color: "var(--text-main)" }}
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-bold transition-opacity hover:opacity-80"
                    style={{ color: "var(--gold)" }}
                  >
                    <span>
                      Discuss {current.name} setup with KIAAN Technology
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div
                    className="flex items-center justify-between gap-2 border-b pb-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: "var(--gold)" }}
                    >
                      Template Preview
                    </span>
                    <span
                      className="text-[11px] font-semibold"
                      style={{ color: "var(--text-soft)" }}
                    >
                      Sample
                    </span>
                  </div>

                  <p
                    className="mt-4 text-[15px] font-bold"
                    style={{ color: "var(--text-main)" }}
                  >
                    {current.templateTitle}
                  </p>
                  <p
                    className="mt-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px]"
                    style={{
                      backgroundColor: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    {current.codeSample}
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {current.sections.map((block) => (
                      <div
                        key={block.label}
                        className="rounded-xl border p-3"
                        style={{
                          backgroundColor: "var(--surface)",
                          borderColor: "var(--border)",
                        }}
                      >
                        <span
                          className="text-[11px] font-bold uppercase tracking-wide"
                          style={{ color: "var(--violet)" }}
                        >
                          {block.label}
                        </span>
                        <p
                          className="mt-1 text-[12.5px] leading-relaxed"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {block.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
