"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  CreditCard,
  Database,
  FileText,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { CORE_FEATURES, type CoreFeature } from "./siteConfig";

const ICON_MAP: Record<CoreFeature["icon"], LucideIcon> = {
  calendar: CalendarDays,
  sparkles: Sparkles,
  fileText: FileText,
  creditCard: CreditCard,
  shield: ShieldCheck,
  database: Database,
};

const ACCENT_STYLES: Record<CoreFeature["accent"], { bg: string; color: string }> = {
  indigo: { bg: "rgba(99, 102, 241, 0.14)", color: "#818cf8" },
  gold: { bg: "var(--gold-soft)", color: "var(--gold)" },
  emerald: { bg: "var(--emerald-soft)", color: "var(--emerald)" },
  violet: { bg: "var(--violet-soft)", color: "var(--violet)" },
};

export function FeaturesBento() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-16 px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--bg-subtle)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span
            className="text-[12px] font-bold uppercase tracking-[0.14em]"
            style={{ color: "var(--gold)" }}
          >
            Core Capabilities
          </span>
          <h2
            className="mt-3 text-[clamp(1.85rem,3.4vw,2.65rem)] font-extrabold leading-[1.15] tracking-[-0.025em]"
            style={{ color: "var(--text-main)" }}
          >
            Medical Billing &amp; Clinical Software Capabilities
          </h2>
          <p
            className="mt-4 text-[15.5px] leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Replace scattered calendars, generic forms, and manual billing with
            one cloud-based clinic and medical practice management workspace.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CORE_FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.icon];
            const accent = ACCENT_STYLES[feature.accent];
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.42, delay: index * 0.05 }}
                className={`group flex flex-col justify-between rounded-[22px] border p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${feature.span}`}
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div>
                  <div
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
                    style={{
                      backgroundColor: accent.bg,
                      color: accent.color,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="mt-5 text-[19px] font-bold tracking-tight"
                    style={{ color: "var(--text-main)" }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="mt-2.5 text-[14.5px] leading-[1.65]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {feature.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2.5 py-1 text-[11.5px] font-semibold"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        borderColor: "var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
