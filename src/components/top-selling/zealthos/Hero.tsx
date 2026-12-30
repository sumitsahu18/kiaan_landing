"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Brain,
  Calendar,
  CheckCircle2,
  CreditCard,
  Database,
  FileText,
  Footprints,
  Globe,
  HandHeart,
  MessageSquare,
  Moon,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { BRAND, CORE_FEATURES, type CoreFeature } from "./siteConfig";

const HERO_CHECKLIST = [
  "Multi-Clinician Scheduling & Room Allocation",
  "AI-Assisted SOAP Notes & Clinical Dictation",
  "NDIS & Medicare EPC Billing Workflows",
  "Discipline-Specific Allied Health Templates",
  "Smooth CSV / JSON Legacy Clinic Migration",
];

const PLATFORM_PILLS = [
  { label: "Web Portal", icon: Globe, tone: "text-sky-500 bg-sky-500/15" },
  { label: "Telehealth", icon: Video, tone: "text-violet-500 bg-violet-500/15" },
  { label: "AI Scribe", icon: Sparkles, tone: "text-emerald-500 bg-emerald-500/15" },
  { label: "NDIS & EPC", icon: CreditCard, tone: "text-rose-500 bg-rose-500/15" },
  { label: "CSV Import", icon: Database, tone: "text-amber-500 bg-amber-500/15" },
];

const FEATURE_ICON_MAP: Record<CoreFeature["icon"], LucideIcon> = {
  calendar: Calendar,
  sparkles: Sparkles,
  fileText: FileText,
  creditCard: CreditCard,
  shield: ShieldCheck,
  database: Database,
};

const SPECIALTY_PILLS = [
  { label: "Physiotherapy", icon: Activity, color: "text-indigo-600" },
  { label: "Psychology", icon: Brain, color: "text-violet-600" },
  { label: "Podiatry", icon: Footprints, color: "text-emerald-600" },
  { label: "Speech Pathology", icon: MessageSquare, color: "text-sky-600" },
  { label: "Occupational Therapy", icon: HandHeart, color: "text-amber-600" },
  { label: "Telehealth Clinics", icon: Video, color: "text-pink-600" },
  { label: "NDIS Providers", icon: Stethoscope, color: "text-teal-600" },
  { label: "Multi-Site Teams", icon: Users, color: "text-purple-600" },
];

interface HeroProps {
  theme?: "dark" | "light";
  mounted?: boolean;
  onToggleTheme?: () => void;
}

export function Hero({
  theme = "dark",
  mounted = false,
  onToggleTheme,
}: HeroProps) {
  return (
    <section
      id="top"
      className="bg-cosmic-hero relative overflow-x-clip pb-10 sm:pb-12"
    >
      {/* UPPER HERO BANNER WITH BACKGROUND IMAGE */}
      <div className="relative overflow-hidden border-b border-purple-400/15 py-5 sm:py-6 lg:py-7">
        <img
          src="/images/top-selling/zealthos/images/hero-clinic.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={
            theme === "light"
              ? "pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-50/92 via-indigo-50/85 to-slate-50/72"
              : "pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0f0a26]/92 via-[#150e36]/84 to-[#0f0a26]/74"
          }
        />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 px-3 py-1 text-[11.5px] font-extrabold text-slate-950 shadow-[0_8px_24px_-6px_rgba(250,204,21,0.6)]">
              <Sparkles className="h-3 w-3" />
              <span>Healthcare Practice Cloud • KIAAN Technology</span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-slate-950/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition-all cursor-pointer hover:bg-slate-950/85"
              >
                {mounted && theme === "light" ? (
                  <>
                    <Moon size={14} className="text-purple-300" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun size={14} className="text-amber-300" />
                    <span>Light</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid items-center gap-6 lg:min-h-[300px] lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="min-w-0 lg:col-span-6"
            >
              <h1
                className="text-[clamp(1.6rem,3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.025em]"
                style={{ color: "var(--text-main)" }}
              >
                Complete Healthcare Practice Software{" "}
                <span className="gold-text-gradient block sm:inline">
                  with AI Clinical Scribe
                </span>
              </h1>

              <p
                className="mt-2.5 max-w-2xl text-[13.5px] leading-[1.55] sm:text-[15px]"
                style={{ color: "var(--text-muted)" }}
              >
                Appointments, AI-assisted SOAP notes, NDIS &amp; Medicare EPC
                billing workflows, specialty templates, and legacy data migration
                — unified in one calm workspace.
              </p>

              <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                {HERO_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[12.5px] font-medium sm:text-[13px]"
                    style={{ color: "var(--text-main)" }}
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  href={BRAND.liveDemoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-button inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13.5px] font-extrabold"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Live Demo</span>
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pink-purple-button inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-[13.5px] font-bold"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Multi-Device Mockup + Platform Pills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="relative min-w-0 lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[540px] pb-2 pt-0 lg:ml-auto lg:mr-0">
              <div className="ml-auto hidden w-[58%] rounded-xl border border-white/20 bg-white/95 p-2 text-slate-900 shadow-2xl sm:block">
                <div className="mb-1.5 flex items-center justify-between border-b border-slate-200 pb-1">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[9.5px] font-semibold text-slate-400">
                    clinic.kiaanhealth.in
                  </span>
                </div>
                <div className="rounded-lg bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-2">
                  <p className="text-[10.5px] font-extrabold text-indigo-950">
                    Online Clinic Booking
                  </p>
                  <p className="mt-0.5 text-[9.5px] text-slate-600">
                    Physio • Psychology • Podiatry • Telehealth
                  </p>
                </div>
              </div>

              <div className="relative z-10 sm:-mt-10 sm:w-[82%] rounded-2xl border border-purple-300/30 bg-[#140e32] p-1.5 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]">
                <div className="overflow-hidden rounded-xl bg-slate-50 text-slate-900">
                  <div className="flex items-center justify-between bg-[#1e1548] px-3.5 py-2 text-white">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      <span className="text-[11px] font-bold tracking-tight">
                        KIAAN HealthOS — Dashboard
                      </span>
                    </div>
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold text-amber-300">
                      AES-256 Live
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-2.5 p-3">
                    <div className="col-span-3 hidden space-y-1.5 rounded-lg bg-[#1b1340] p-2 text-[9.5px] font-medium text-slate-300 sm:block">
                      <div className="rounded bg-purple-600/80 px-2 py-1 font-bold text-white">
                        Dashboard
                      </div>
                      <div className="px-2 py-1">Schedule</div>
                      <div className="px-2 py-1">AI Scribe</div>
                      <div className="px-2 py-1">NDIS / EPC</div>
                      <div className="px-2 py-1">Clients</div>
                    </div>

                    <div className="col-span-12 space-y-2.5 sm:col-span-9">
                      <div className="grid grid-cols-3 gap-2">
                        <div className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-slate-200/70">
                          <div className="text-[9px] font-semibold text-slate-500">
                            Appointments
                          </div>
                          <div className="mt-0.5 text-[14px] font-extrabold text-indigo-950">
                            2,420
                          </div>
                        </div>
                        <div className="rounded-lg bg-white p-2 shadow-sm ring-1 ring-slate-200/70">
                          <div className="text-[9px] font-semibold text-slate-500">
                            SOAP Notes
                          </div>
                          <div className="mt-0.5 text-[14px] font-extrabold text-purple-700">
                            1,180
                          </div>
                        </div>
                        <div className="rounded-lg bg-emerald-50 p-2 shadow-sm ring-1 ring-emerald-200">
                          <div className="text-[9px] font-semibold text-emerald-700">
                            Claim Ready
                          </div>
                          <div className="mt-0.5 text-[14px] font-extrabold text-emerald-700">
                            98.4%
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-slate-200/70">
                        <div className="mb-1 flex items-center justify-between text-[9.5px] font-bold text-slate-700">
                          <span>Clinic Utilization Trend</span>
                          <span className="text-emerald-600">+24% this month</span>
                        </div>
                        <svg
                          viewBox="0 0 260 64"
                          className="h-14 w-full"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="zChartGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.02" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 54 C30 48, 55 30, 85 34 C115 38, 140 16, 170 22 C200 28, 225 10, 260 12 L260 64 L0 64 Z"
                            fill="url(#zChartGrad)"
                          />
                          <path
                            d="M0 54 C30 48, 55 30, 85 34 C115 38, 140 16, 170 22 C200 28, 225 10, 260 12"
                            fill="none"
                            stroke="#7c3aed"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-1 right-0 z-20 hidden w-[150px] rounded-[22px] border-2 border-purple-200/40 bg-[#120b2e] p-1.5 shadow-2xl sm:block">
                <div className="overflow-hidden rounded-[16px] bg-white text-slate-900">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-2.5 text-white">
                    <div className="text-[9px] opacity-85">Hello,</div>
                    <div className="text-[11px] font-extrabold">Dr. Sharma 👋</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 p-2 text-center">
                    <div className="rounded-lg bg-indigo-50 p-1.5">
                      <Calendar className="mx-auto h-3.5 w-3.5 text-indigo-600" />
                      <div className="mt-1 text-[8.5px] font-bold">Schedule</div>
                    </div>
                    <div className="rounded-lg bg-purple-50 p-1.5">
                      <Sparkles className="mx-auto h-3.5 w-3.5 text-purple-600" />
                      <div className="mt-1 text-[8.5px] font-bold">AI Scribe</div>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-1.5">
                      <Users className="mx-auto h-3.5 w-3.5 text-emerald-600" />
                      <div className="mt-1 text-[8.5px] font-bold">Clients</div>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-1.5">
                      <CreditCard className="mx-auto h-3.5 w-3.5 text-amber-600" />
                      <div className="mt-1 text-[8.5px] font-bold">Claims</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {PLATFORM_PILLS.map((pill, idx) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className={`flex flex-col items-center justify-center rounded-xl border border-white/15 bg-white/95 px-2 py-1.5 text-center shadow-md ${
                      idx === PLATFORM_PILLS.length - 1 ? "col-span-2 sm:col-span-1" : ""
                    }`}
                  >
                    <div className={`rounded-lg p-1 ${pill.tone}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className="mt-1 text-[10.5px] font-bold text-slate-900">
                      {pill.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
          </div>
        </div>
      </div>

      {/* LOWER HERO CONTENT (NO BACKGROUND IMAGE) */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* CENTERPIECE SPECIAL OFFER PRICING BANNER — FULL WIDTH */}
        <div className="relative mt-8 w-full sm:mt-10">
          <div className="relative flex w-full flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-purple-400/35 bg-gradient-to-r from-[#1d1148] via-[#2b1763] to-[#1d1148] px-4 py-5 text-center shadow-[0_24px_60px_-15px_rgba(124,58,237,0.55)] sm:flex-row sm:px-10 sm:py-6 sm:text-left">
            <div className="inline-flex shrink-0 -rotate-2 items-center gap-2 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 px-5 py-3 text-white shadow-lg">
              <Sparkles className="h-4 w-4 text-amber-200" />
              <div className="leading-tight">
                <div className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                  Special
                </div>
                <div className="text-[16px] font-extrabold">Offer</div>
              </div>
            </div>

            <div className="flex-1 text-center">
              <p className="text-[13px] font-semibold text-slate-200 sm:text-[13.5px]">
                Complete Healthcare Software Package at Just
              </p>
              <div className="z-banner-gold mt-0.5 text-[clamp(1.55rem,6vw,2.65rem)] font-extrabold tracking-tight">
                ₹15,000 – ₹25,000
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[12.5px] text-slate-200">
                <span>
                  Actual Value:{" "}
                  <span className="font-semibold text-slate-300 line-through">
                    ₹50,000+
                  </span>
                </span>
                <a
                  href="#contact"
                  className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-3.5 py-1 text-[12px] font-bold text-white shadow transition hover:brightness-110"
                >
                  Save Up to 70%
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* "WHAT YOU WILL GET?" — 6-CARD FEATURE GRID */}
        <div id="features" className="mt-14 scroll-mt-16">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-20 bg-purple-400/35 sm:block" />
            <h2
              className="text-center text-[22px] font-extrabold tracking-tight sm:text-[26px]"
              style={{ color: "var(--text-main)" }}
            >
              What You Will Get?
            </h2>
            <span className="hidden h-px w-20 bg-purple-400/35 sm:block" />
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-6">
            {CORE_FEATURES.map((feat) => {
              const Icon = FEATURE_ICON_MAP[feat.icon] || Sparkles;
              return (
                <div
                  key={feat.title}
                  className="group flex flex-col items-center rounded-2xl border p-5 text-center backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-purple-400/50"
                  style={{
                    backgroundColor: "var(--surface-elevated)",
                    borderColor: "var(--border)",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/25 to-pink-500/20 ring-1 ring-purple-400/30"
                    style={{ color: "var(--gold)" }}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3
                    className="mt-3.5 text-[14.5px] font-bold leading-snug"
                    style={{ color: "var(--text-main)" }}
                  >
                    {feat.title}
                  </h3>
                  <p
                    className="mt-1.5 text-[12px] leading-relaxed"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {feat.highlights.join(" • ")}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SPECIALTY PILL BAR */}
        <div id="specialty-overview" className="mt-12 scroll-mt-16 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 text-[17px] font-extrabold sm:text-[20px]">
            <span style={{ color: "var(--text-main)" }}>Built For</span>
            <span className="rounded-lg bg-gradient-to-r from-amber-300 to-yellow-400 px-2.5 py-0.5 text-[16px] font-extrabold text-slate-950">
              5+
            </span>
            <span style={{ color: "var(--text-main)" }}>
              Allied Health &amp; Clinic Specialties
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {SPECIALTY_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <a
                  key={pill.label}
                  href="#specialties"
                  className="inline-flex items-center gap-2 rounded-xl bg-white/95 px-3.5 py-2 text-[12.5px] font-bold text-slate-900 shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Icon className={`h-4 w-4 ${pill.color}`} />
                  <span>{pill.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
