"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { LiveDemoLeadModal } from "@/components/shared/LiveDemoLeadModal";
import {
  Activity,
  ArrowRight,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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

const FEATURED_SOFTWARE_CARDS = [
  {
    title: "KT Health & Wellness",
    category: "Billing & Clinical OS",
    meta: "22+ Modules",
    statusLabel: "HIPAA Ready",
    badgeLabel: "Super Admin Suite",
    image: "/images/top-selling/zealthos/images/kt-health-wellness-preview.jpg",
    imageAlt:
      "Medical billing software dashboard with CMS-1500 insurance claims, A/R aging, AI doctor notes, and patient cases",
    description:
      "Clinic dashboard with AI Note Assistant, CMS-1500 claims, A/R aging & legal packets.",
    tags: [
      "AI Note & Doctor Note",
      "CMS-1500 Claims",
      "Patients & Cases",
      "A/R & Packet Builder",
    ],
    demoHref: "https://kiaansoftwaredemo.shop/clinicmanagement/login",
  },
  {
<<<<<<< HEAD
    title: "Kiaan Dental HealthGrid",
    category: "Multi-Clinic SaaS OS",
    meta: "9 Role Profiles",
    statusLabel: "Cloud Sync Live",
    badgeLabel: "Global HQ Panel",
    image:
      "/images/top-selling/zealthos/images/kiaan-dental-healthgrid-preview.png",
    imageAlt:
      "Multi-clinic management software with AI diagnostics, billing revenue, lab tracking, and subscriptions",
    description:
      "Multi-clinic dental & healthcare network with AI diagnostics, subscriptions, billing & lab tracking.",
    tags: [
      "Multi-Clinic HQ",
      "AI Diagnostics",
      "Dentist & Lab Coord",
      "Billing & Revenue",
    ],
    demoHref: "https://clinic-pro.softwaredemolive.live/",
  },
  {
    title: "KI Dental Practice Portal",
    category: "Dental & Aesthetic OS",
    meta: "4 Role Portals",
    statusLabel: "Cloud v4.2 Live",
    badgeLabel: "3D Teeth Charting",
    image:
      "/images/top-selling/zealthos/images/ki-dental-practice-preview.png",
    imageAlt:
      "Clinical practice software with 3D teeth charting, AI voice notes, X-ray imaging, and NHS claims",
    description:
      "3D teeth & periodontal charting, AI voice notes, X-ray imaging, NHS claims & aesthetic clinic workflows.",
    tags: [
      "3D Teeth & Perio Chart",
      "AI Voice & X-Ray",
      "NHS & UDAs Claims",
      "Aesthetics & PRP",
    ],
    demoHref: "https://dental-clinic.kiaansoftwaredemo.shop/",
  },
  {
    title: "KareTrust Care Group",
    category: "Care & Governance OS",
    meta: "5 Role Portals",
    statusLabel: "CQC / Audit Ready",
    badgeLabel: "Complex Care Suite",
    image: "/images/top-selling/zealthos/images/karetrust-care-preview.png",
    imageAlt:
      "Clinical care management platform with eMAR medication tracking, care plans, HR, and family portal",
    description:
      "Complex care operations, eMAR medication, care plans, risk assessments, HR & family hub portal.",
    tags: [
      "Care Plans & eMAR",
      "Safeguarding & Risk",
      "HR, Staff & Training",
      "Family Hub & Audits",
    ],
    demoHref: "https://kiaansoftwaredemo.shop/healthcarebmount/login",
  },
  {
=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
    title: "Spine & Brain Institute CRM",
    category: "Medical Growth & CRM",
    meta: "10+ Modules",
    statusLabel: "HIPAA CRM Live",
    badgeLabel: "Executive Analytics",
    image: "/images/top-selling/zealthos/images/msbi-crm-preview.png",
    imageAlt:
      "Healthcare CRM software tracking inbound patient leads, campaign ROI, reputation, and vendor management",
    description:
      "Healthcare marketing CRM with inbound leads, campaign ROI, CallRail tracking, reputation & vendor management.",
    tags: [
      "Marketing & Campaigns",
      "Inbound Leads & ROI",
      "Reputation & Vendors",
      "CallRail & Integrations",
    ],
    demoHref: "https://msbi.kiaansoftwaredemo.shop/login",
  },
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
  const cardsScrollRef = useRef<HTMLDivElement>(null);
  const [demoModal, setDemoModal] = useState<{
    url: string;
    name: string;
  } | null>(null);

  const openDemoModal = (url: string, name: string) => {
    setDemoModal({ url, name });
  };

  const scrollCards = (direction: "left" | "right") => {
    const el = cardsScrollRef.current;
    if (!el) return;
    const offset = Math.max(el.clientWidth * 0.75, 300);
    el.scrollBy({
      left: direction === "left" ? -offset : offset,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="top"
      className="bg-cosmic-hero relative overflow-x-clip pb-10 sm:pb-12"
    >
      {/* UPPER HERO BANNER WITH BACKGROUND IMAGE */}
      <div className="relative overflow-hidden border-b border-purple-400/15 py-3 sm:py-3.5 lg:py-4">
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
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950 shadow-[0_8px_24px_-6px_rgba(250,204,21,0.6)]">
              <Sparkles className="h-3 w-3" />
              <span>Healthcare Practice Cloud • KIAAN Technology</span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-slate-950/65 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md transition-all cursor-pointer hover:bg-slate-950/85"
              >
                {mounted && theme === "light" ? (
                  <>
                    <Moon size={13} className="text-purple-300" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun size={13} className="text-amber-300" />
                    <span>Light</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-6">
            {/* LEFT COLUMN */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="min-w-0 lg:col-span-7"
            >
              <h1
                className="text-[clamp(1.35rem,2.35vw,1.95rem)] font-extrabold leading-[1.08] tracking-[-0.025em]"
                style={{ color: "var(--text-main)" }}
              >
                Medical Billing &amp;{" "}
                <span className="gold-text-gradient block sm:inline">
                  Clinical Platform
                </span>
              </h1>

              <p
                className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.12em]"
                style={{ color: "var(--gold)" }}
              >
                Complete Healthcare Practice Software with AI Clinical Scribe
              </p>

              <p
                className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.45] sm:text-[13.5px]"
                style={{ color: "var(--text-muted)" }}
              >
                Cloud-based clinic management &amp; medical practice software
                unifying appointments, AI-assisted SOAP notes, NDIS &amp;
                Medicare EPC claims, telehealth, encrypted records, and CSV
                migration.
              </p>

              <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-3">
                {HERO_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[11.5px] font-medium"
                    style={{ color: "var(--text-main)" }}
                  >
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openDemoModal(BRAND.liveDemoHref, BRAND.productName)
                  }
                  className="gold-button inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-1.5 text-[12.5px] font-extrabold cursor-pointer"
                >
                  <Play className="h-3 w-3 fill-current" />
<<<<<<< HEAD
                  <span>Free Live Demo</span>
                </a>
=======
                  <span>Live Demo</span>
                </button>
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pink-purple-button inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-1.5 text-[12.5px] font-bold"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Compact Device Mockup + Platform Pills */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="relative min-w-0 lg:col-span-5"
            >
              <div className="relative mx-auto max-w-[460px] pb-1 pt-0 lg:ml-auto lg:mr-0">
              <div className="relative z-10 sm:w-[84%] rounded-xl border border-purple-300/30 bg-[#140e32] p-1 shadow-[0_18px_45px_-12px_rgba(0,0,0,0.85)]">
                <div className="overflow-hidden rounded-lg bg-slate-50 text-slate-900">
                  <div className="flex items-center justify-between bg-[#1e1548] px-3 py-1 text-white">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[10px] font-bold tracking-tight">
                        KIAAN HealthOS — Dashboard
                      </span>
                    </div>
                    <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8.5px] font-semibold text-amber-300">
                      AES-256 Live
                    </span>
                  </div>

                  <div className="grid grid-cols-12 gap-2 p-2">
                    <div className="col-span-3 hidden space-y-1 rounded-md bg-[#1b1340] p-1.5 text-[8.5px] font-medium text-slate-300 sm:block">
                      <div className="rounded bg-purple-600/80 px-1.5 py-0.5 font-bold text-white">
                        Dashboard
                      </div>
                      <div className="px-1.5 py-0.5">Schedule</div>
                      <div className="px-1.5 py-0.5">AI Scribe</div>
                      <div className="px-1.5 py-0.5">NDIS / EPC</div>
                    </div>

                    <div className="col-span-12 space-y-1.5 sm:col-span-9">
                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="rounded-md bg-white p-1.5 shadow-sm ring-1 ring-slate-200/70">
                          <div className="text-[8px] font-semibold text-slate-500">
                            Appointments
                          </div>
                          <div className="text-[12px] font-extrabold text-indigo-950">
                            2,420
                          </div>
                        </div>
                        <div className="rounded-md bg-white p-1.5 shadow-sm ring-1 ring-slate-200/70">
                          <div className="text-[8px] font-semibold text-slate-500">
                            SOAP Notes
                          </div>
                          <div className="text-[12px] font-extrabold text-purple-700">
                            1,180
                          </div>
                        </div>
                        <div className="rounded-md bg-emerald-50 p-1.5 shadow-sm ring-1 ring-emerald-200">
                          <div className="text-[8px] font-semibold text-emerald-700">
                            Claim Ready
                          </div>
                          <div className="text-[12px] font-extrabold text-emerald-700">
                            98.4%
                          </div>
                        </div>
                      </div>

                      <div className="rounded-md bg-white p-1.5 shadow-sm ring-1 ring-slate-200/70">
                        <div className="mb-0.5 flex items-center justify-between text-[8.5px] font-bold text-slate-700">
                          <span>Clinic Utilization Trend</span>
                          <span className="text-emerald-600">+24% this month</span>
                        </div>
                        <svg
                          viewBox="0 0 260 44"
                          className="h-8 w-full"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="zChartGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.02" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 38 C30 34, 55 20, 85 24 C115 28, 140 12, 170 16 C200 20, 225 8, 260 10 L260 44 L0 44 Z"
                            fill="url(#zChartGrad)"
                          />
                          <path
                            d="M0 38 C30 34, 55 20, 85 24 C115 28, 140 12, 170 16 C200 20, 225 8, 260 10"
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

              <div className="absolute -bottom-1 right-0 z-20 hidden w-[118px] rounded-[16px] border-2 border-purple-200/40 bg-[#120b2e] p-1 shadow-2xl sm:block">
                <div className="overflow-hidden rounded-[12px] bg-white text-slate-900">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-2 py-1.5 text-white">
                    <div className="text-[8px] opacity-85">Hello,</div>
                    <div className="text-[9.5px] font-extrabold">Dr. Sharma 👋</div>
                  </div>
                  <div className="grid grid-cols-2 gap-1 p-1.5 text-center">
                    <div className="rounded bg-indigo-50 p-1">
                      <Calendar className="mx-auto h-3 w-3 text-indigo-600" />
                      <div className="mt-0.5 text-[7.5px] font-bold">Schedule</div>
                    </div>
                    <div className="rounded bg-purple-50 p-1">
                      <Sparkles className="mx-auto h-3 w-3 text-purple-600" />
                      <div className="mt-0.5 text-[7.5px] font-bold">AI Scribe</div>
                    </div>
                    <div className="rounded bg-emerald-50 p-1">
                      <Users className="mx-auto h-3 w-3 text-emerald-600" />
                      <div className="mt-0.5 text-[7.5px] font-bold">Clients</div>
                    </div>
                    <div className="rounded bg-amber-50 p-1">
                      <CreditCard className="mx-auto h-3 w-3 text-amber-600" />
                      <div className="mt-0.5 text-[7.5px] font-bold">Claims</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
              {PLATFORM_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <div
                    key={pill.label}
                    className="flex flex-1 min-w-[82px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/95 px-2 py-1 text-center shadow-sm"
                  >
                    <div className={`rounded p-0.5 ${pill.tone}`}>
                      <Icon className="h-3 w-3" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-900 whitespace-nowrap">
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
        <div className="relative mt-4 w-full sm:mt-5">
          <div className="relative flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl border border-purple-400/35 bg-gradient-to-r from-[#1d1148] via-[#2b1763] to-[#1d1148] px-4 py-4 text-center shadow-[0_18px_45px_-12px_rgba(124,58,237,0.5)] sm:flex-row sm:px-8 sm:py-5 sm:text-left">
            <div className="inline-flex shrink-0 -rotate-1 items-center gap-2 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 px-4 py-2 text-white shadow-md">
              <Sparkles className="h-4 w-4 text-amber-200" />
              <div className="flex items-baseline gap-1.5 leading-tight sm:block">
                <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-90 sm:block">
                  Special
                </span>
                <span className="text-[14.5px] font-extrabold sm:block">Offer</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-1 lg:flex-row lg:gap-5">
              <p className="text-[13px] font-semibold text-slate-200 sm:text-[14px]">
                Affordable Medical Billing &amp; Clinical Software Pricing
              </p>
              <div className="z-banner-gold text-[clamp(1.4rem,3.4vw,2rem)] font-extrabold leading-none tracking-tight">
                ₹15,000 – ₹25,000
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 text-[12.5px] text-slate-200">
              <span>
                Actual Value:{" "}
                <span className="font-semibold text-slate-300 line-through">
                  ₹50,000+
                </span>
              </span>
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-3.5 py-1.5 text-[12px] font-bold text-white shadow transition hover:brightness-110"
              >
                Save Up to 70%
              </a>
            </div>
          </div>
        </div>

        {/* FEATURED SOFTWARE CARDS — HORIZONTAL SIDE-SCROLL CAROUSEL */}
        <div className="relative mt-5 w-full">
          <button
            type="button"
            onClick={() => scrollCards("left")}
            aria-label="Scroll software cards left"
            className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-purple-300/35 bg-[#160f36]/90 p-2 text-white shadow-xl backdrop-blur-md transition hover:border-amber-300 hover:text-amber-300 sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollCards("right")}
            aria-label="Scroll software cards right"
            className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-purple-300/35 bg-[#160f36]/90 p-2 text-white shadow-xl backdrop-blur-md transition hover:border-amber-300 hover:text-amber-300 sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={cardsScrollRef}
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-1 scroll-smooth [scrollbar-width:thin]"
          >
            {FEATURED_SOFTWARE_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative flex w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/50 sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]"
                style={{
                  backgroundColor: "var(--surface-elevated)",
                  borderColor: "var(--border-strong)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
              {/* Subtle top-edge gradient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500"
              />

              <div>
                {/* Mini Browser-Framed Software Preview */}
                <div className="overflow-hidden rounded-xl border border-purple-300/25 bg-[#120b2e] shadow-md">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#1b1342] px-2.5 py-1">
                    <div className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {card.statusLabel}
                    </span>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="h-28 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 sm:h-32"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#120b2e]/85 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-950 shadow">
                      {card.badgeLabel}
                    </span>
                  </div>
                </div>

                {/* Left-aligned Title & Value Prop */}
                <div className="mt-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[9.5px] font-extrabold uppercase tracking-[0.12em]"
                      style={{ color: "var(--gold)" }}
                    >
                      {card.category}
                    </span>
                    <span
                      className="text-[9.5px] font-semibold"
                      style={{ color: "var(--text-soft)" }}
                    >
                      {card.meta}
                    </span>
                  </div>
                  <h3
                    className="mt-0.5 text-[15px] font-extrabold leading-snug tracking-tight"
                    style={{ color: "var(--text-main)" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="mt-0.5 line-clamp-2 text-[11px] leading-[1.4]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {card.description}
                  </p>
                </div>

                {/* Compact Searchable Keyword Pills */}
                <div className="mt-2 flex flex-wrap gap-1">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border px-1.5 py-0.5 text-[10px] font-semibold"
                      style={{
                        backgroundColor: "var(--violet-soft)",
                        borderColor: "var(--border)",
                        color: "var(--text-main)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div
                className="mt-2.5 flex items-center gap-2 border-t pt-2.5"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={() => openDemoModal(card.demoHref, card.title)}
                  className="gold-button inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-extrabold cursor-pointer"
                >
                  <Play className="h-3 w-3 fill-current" />
<<<<<<< HEAD
                  <span>Free Live Demo</span>
                </a>
=======
                  <span>Live Demo</span>
                </button>
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11.5px] font-bold transition-colors hover:border-purple-400"
                  style={{
                    backgroundColor: "var(--surface-muted)",
                    borderColor: "var(--border-strong)",
                    color: "var(--text-main)",
                  }}
                >
                  <span>Enquire</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
            ))}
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

      <LiveDemoLeadModal
        open={Boolean(demoModal)}
        demoUrl={demoModal?.url ?? null}
        softwareName={demoModal?.name ?? BRAND.productName}
        onClose={() => setDemoModal(null)}
      />
    </section>
  );
}
