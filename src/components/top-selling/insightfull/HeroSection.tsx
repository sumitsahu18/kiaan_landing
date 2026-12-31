"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { LiveDemoLeadModal } from "@/components/shared/LiveDemoLeadModal";
import {
  ArrowRight,
  Sparkles,
  Activity,
  ShieldCheck,
  BarChart3,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  Sun,
  Moon,
} from "lucide-react";

const LIVE_DEMO_URL = "https://kiaansoftwaredemo.shop/empmonitoring";

const HERO_CHECKLIST = [
  "Real-Time Workforce Presence",
  "Productivity & App Split",
  "Hourly Timeline & Shifts",
  "Burnout & Workload Guard",
  "Web + PWA + Mobile Apps",
  "100% Source Code Ownership",
];

const BAR_HEIGHTS = [58, 72, 86, 78, 92, 84, 68];
const BAR_DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const LIVE_AGENTS = [
  {
    name: "Engineering Team",
    app: "VS Code • Core API",
    pct: 92,
    status: "Working",
  },
  {
    name: "Product Design",
    app: "Figma • Design System",
    pct: 86,
    status: "Working",
  },
  {
    name: "Operations Hub",
    app: "Analytics • Reports",
    pct: 79,
    status: "Active",
  },
];

<<<<<<< HEAD
const FEATURED_MONITORING_CARDS = [
  {
    title: "Live Presence & Activity",
    category: "Real-Time Telemetry",
    meta: "Office & Remote",
    statusLabel: "Live Tracking",
    badgeLabel: "Agent Sync",
    image: "/images/top-selling/insightfull/contact-backdrop.jpg",
    imageAlt:
      "Employee activity monitoring software tracking live presence, active and idle status, and app usage",
    description:
      "Track active, idle, and offline employee states in real time across hybrid and remote teams.",
    tags: [
      "Live Presence",
      "Active vs Idle",
      "App & URL Usage",
      "Multi-Team View",
    ],
    demoHref: LIVE_DEMO_URL,
  },
  {
    title: "Productivity & Focus Split",
    category: "Analytics Engine",
    meta: "82% Target",
    statusLabel: "AI Classified",
    badgeLabel: "Focus Score",
    image: "/images/top-selling/insightfull/contact-backdrop.jpg",
    imageAlt:
      "Employee productivity monitoring software classifying productive, neutral, and unproductive app usage",
    description:
      "Classify productive, neutral, and unproductive work patterns with department utilization scores.",
    tags: [
      "Focus Score",
      "App Classification",
      "Department Split",
      "Weekly Trends",
    ],
    demoHref: "#contact",
  },
  {
    title: "Timeline & Shift Heatmaps",
    category: "Attendance & Shifts",
    meta: "Hour-by-Hour",
    statusLabel: "7-Day Heatmap",
    badgeLabel: "Shift Tracker",
    image: "/images/top-selling/insightfull/contact-backdrop.jpg",
    imageAlt:
      "Employee time and shift tracking software showing clock-in logs, daily strips, and 7-day focus heatmaps",
    description:
      "Inspect daily shift strips, clock-in/out logs, and 7-day rolling focus heatmaps per member.",
    tags: [
      "Shift Strips",
      "Clock-In / Out",
      "7-Day Heatmaps",
      "Break Tracking",
    ],
    demoHref: "#contact",
  },
  {
    title: "Workload & Burnout Guard",
    category: "Capacity & Compliance",
    meta: "Auto Alerts",
    statusLabel: "Balanced",
    badgeLabel: "Burnout Guard",
    image: "/images/top-selling/insightfull/contact-backdrop.jpg",
    imageAlt:
      "Employee workload monitoring software with overtime alerts, team capacity balance, and CSV reports",
    description:
      "Spot overworked contributors early, balance team capacity, and export executive reports.",
    tags: [
      "Burnout Guard",
      "Overtime Alerts",
      "Executive Reports",
      "Role Permissions",
    ],
    demoHref: "#contact",
  },
];

=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
interface HeroSectionProps {
  theme?: "light" | "dark";
  mounted?: boolean;
  onToggleTheme?: () => void;
}

export function HeroSection({
  theme = "light",
  mounted = false,
  onToggleTheme,
}: HeroSectionProps) {
  const cardsScrollRef = useRef<HTMLDivElement>(null);
  const [demoModal, setDemoModal] = useState<{
    url: string;
    name: string;
  } | null>(null);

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
    <section id="if-top" className="relative overflow-x-clip pb-10 sm:pb-12">
      {/* UPPER HERO BANNER WITH BACKGROUND IMAGE */}
      <div className="relative overflow-hidden border-b border-[#DAD7C9] py-3 sm:py-3.5 lg:py-4">
        <img
          src="/images/top-selling/insightfull/contact-backdrop.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className={
            theme === "dark"
              ? "pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141A14]/94 via-[#1C241C]/88 to-[#141A14]/78"
              : "pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F2F0E5]/95 via-[#F2F0E5]/88 to-[#F2F0E5]/78"
          }
        />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          {/* Top Badge + Theme Toggle Row */}
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-0.5 text-[11px] font-semibold text-[#293729] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#B99A5D]" />
              <Sparkles className="h-3 w-3 text-[#B99A5D]" />
              <span>
                Intelligent Workforce Monitoring &amp; Productivity Analytics
              </span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAD7C9] bg-[#F8F6ED] px-2.5 py-1 text-[11.5px] font-semibold text-[#293729] transition-colors hover:bg-[#EAE6D7] cursor-pointer"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#D4C39B]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="min-w-0 lg:col-span-7"
            >
              <h1 className="text-[clamp(1.35rem,2.35vw,1.95rem)] font-bold leading-[1.08] tracking-tight text-[#292D27]">
                All-in-One{" "}
                <span className="bg-gradient-to-r from-[#354332] via-[#B99A5D] to-[#D4C39B] bg-clip-text text-transparent">
                  Employee Monitoring Software
                </span>
              </h1>

              <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#B99A5D]">
                See Your Workforce Clearly. Improve Productivity Intelligently.
              </p>

              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.45] text-[#77776B] sm:text-[13.5px]">
                Cloud-based workforce monitoring &amp; employee productivity
                analytics for remote, hybrid, and office teams—tracking live
                activity, app &amp; website usage, shifts, and real-time reports.
              </p>

              <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-3">
                {HERO_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[11.5px] font-medium text-[#292D27]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#4A7C59]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDemoModal({
                      url: LIVE_DEMO_URL,
                      name: "Employee Monitoring Software",
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#293729] px-4 py-1.5 text-[12.5px] font-bold text-[#F2F0E5] shadow transition hover:bg-[#354332] cursor-pointer"
                >
                  <Play className="h-3 w-3 fill-current text-[#D4C39B]" />
<<<<<<< HEAD
                  <span>Free Live Demo</span>
                </a>
=======
                  <span>Live Demo</span>
                </button>
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#B99A5D] px-4 py-1.5 text-[12.5px] font-bold text-[#293729] shadow-sm transition hover:bg-[#C6A86C]"
                >
                  <span>Request Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Right Compact Telemetry Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative min-w-0 lg:col-span-5"
            >
              <div className="mx-auto max-w-[460px] overflow-hidden rounded-xl border border-[#DAD7C9] bg-[#F8F6ED] p-2.5 shadow-lg lg:ml-auto lg:mr-0">
                <div className="mb-2 flex items-center justify-between border-b border-[#DAD7C9] pb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Activity className="h-3.5 w-3.5 text-[#4A7C59]" />
                    <span className="text-[11px] font-bold text-[#292D27]">
                      Live Workforce Telemetry
                    </span>
                  </div>
                  <span className="rounded-full bg-[#4A7C59]/15 px-2 py-0.5 text-[9.5px] font-bold text-[#4A7C59]">
                    +18.4% Focus
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-2">
                  {/* Live Teams */}
                  <div className="col-span-7 space-y-1.5">
                    {LIVE_AGENTS.map((agent) => (
                      <div
                        key={agent.name}
                        className="rounded-lg border border-[#DAD7C9] bg-[#F2F0E5] px-2 py-1.5"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold text-[#292D27]">
                          <span className="truncate">{agent.name}</span>
                          <span className="font-mono text-[#4A7C59]">
                            {agent.pct}%
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between text-[9px] text-[#77776B]">
                          <span className="truncate">{agent.app}</span>
                          <span>{agent.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 7-Day Focus Bars */}
                  <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#DAD7C9] bg-[#293729] p-2 text-[#F2F0E5]">
                    <div className="flex items-center justify-between text-[9.5px] font-semibold text-[#D4C39B]">
                      <span>7-Day Focus</span>
                      <BarChart3 className="h-3 w-3" />
                    </div>
                    <div className="mt-2 flex h-16 items-end justify-between gap-1">
                      {BAR_HEIGHTS.map((h, i) => (
                        <div
                          key={i}
                          className="flex flex-1 flex-col items-center gap-1"
                        >
                          <div
                            className="w-full rounded-t bg-gradient-to-t from-[#B99A5D] to-[#D4C39B]"
                            style={{ height: `${h}%` }}
                          />
                          <span className="text-[8px] text-[#E5E3D6]/75">
                            {BAR_DAYS[i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* LOWER HERO CONTENT (NO BACKGROUND IMAGE) */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* FULL-WIDTH SPECIAL OFFER PRICING BANNER */}
        <div className="relative mt-4 w-full sm:mt-5">
          <div className="relative flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#B99A5D]/50 bg-gradient-to-r from-[#233023] via-[#293729] to-[#1C261C] px-4 py-4 text-center shadow-[0_18px_40px_-15px_rgba(41,55,41,0.35)] sm:flex-row sm:px-8 sm:py-5 sm:text-left">
            <div className="inline-flex shrink-0 -rotate-1 items-center gap-2 rounded-xl border border-[#E8D7A7]/60 bg-gradient-to-br from-[#B99A5D] via-[#D4C39B] to-[#B99A5D] px-4 py-2 text-[#1D271D] shadow-md">
              <Sparkles className="h-4 w-4" />
              <div className="flex items-baseline gap-1.5 leading-tight sm:block">
                <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-90 sm:block">
                  Special
                </span>
                <span className="text-[14.5px] font-extrabold sm:block">
                  Offer
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-1 lg:flex-row lg:gap-5">
              <p className="text-[13px] font-semibold text-[#D4C39B] sm:text-[14px]">
                Affordable Employee Monitoring Software Pricing
              </p>
              <div className="font-mono text-[clamp(1.4rem,3.4vw,2rem)] font-extrabold leading-none tracking-tight text-[#F2E6C4]">
                ₹15,000 – ₹25,000
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 text-[12.5px] text-[#E5E3D6]">
              <span>
                Actual Value:{" "}
                <span className="font-mono font-semibold opacity-75 line-through">
                  ₹50,000+
                </span>
              </span>
              <a
                href="#contact"
                className="rounded-full border border-[#E8D7A7]/40 bg-[#B99A5D] px-3.5 py-1.5 text-[12px] font-bold text-[#1C261C] shadow transition hover:bg-[#D4C39B]"
              >
                Save Up to 70%
              </a>
            </div>
          </div>
        </div>
<<<<<<< HEAD

        {/* FEATURED MONITORING SOFTWARE CARDS — HORIZONTAL SIDE-SCROLL CAROUSEL */}
        <div className="relative mt-5 w-full">
          <button
            type="button"
            onClick={() => scrollCards("left")}
            aria-label="Scroll monitoring cards left"
            className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#B99A5D]/50 bg-[#233023]/90 p-2 text-[#F2E6C4] shadow-xl backdrop-blur-md transition hover:border-[#D4C39B] sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollCards("right")}
            aria-label="Scroll monitoring cards right"
            className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#B99A5D]/50 bg-[#233023]/90 p-2 text-[#F2E6C4] shadow-xl backdrop-blur-md transition hover:border-[#D4C39B] sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={cardsScrollRef}
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-1 scroll-smooth [scrollbar-width:thin]"
          >
            {FEATURED_MONITORING_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative flex w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#DAD7C9] bg-[#F8F6ED] p-3 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#B99A5D] sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]"
              >
                {/* Top Olive-Gold Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#293729] via-[#B99A5D] to-[#4A7C59]"
                />

                <div>
                  {/* Mini Browser-Framed Preview */}
                  <div className="overflow-hidden rounded-xl border border-[#DAD7C9] bg-[#1C261C] shadow-sm">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#233023] px-2.5 py-1">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#4A7C59]/25 px-1.5 py-0.5 text-[9px] font-bold text-[#D4C39B]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#86EFAC]" />
                        {card.statusLabel}
                      </span>
                    </div>
                    <div className="relative overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className="h-28 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-32"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#1C261C]/85 to-transparent" />
                      <span className="absolute bottom-1.5 left-2 rounded bg-[#B99A5D] px-1.5 py-0.5 text-[9px] font-extrabold text-[#1C261C] shadow">
                        {card.badgeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Title & Value Prop */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#B99A5D]">
                        {card.category}
                      </span>
                      <span className="text-[9.5px] font-semibold text-[#77776B]">
                        {card.meta}
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-[15px] font-extrabold leading-snug tracking-tight text-[#292D27]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.4] text-[#77776B]">
                      {card.description}
                    </p>
                  </div>

                  {/* Compact Searchable Keyword Pills */}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#DAD7C9] bg-[#EAE6D7] px-1.5 py-0.5 text-[10px] font-semibold text-[#292D27]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-2.5 flex items-center gap-2 border-t border-[#DAD7C9] pt-2.5">
                  <a
                    href={card.demoHref}
                    target={card.demoHref.startsWith("http") ? "_blank" : undefined}
                    rel={
                      card.demoHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#293729] px-3 py-1.5 text-[12px] font-extrabold text-[#F2F0E5] shadow transition hover:bg-[#354332]"
                  >
                    <Play className="h-3 w-3 fill-current text-[#D4C39B]" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#DAD7C9] bg-[#EAE6D7] px-2.5 py-1.5 text-[11.5px] font-bold text-[#292D27] transition hover:border-[#B99A5D]"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
      </div>

      <LiveDemoLeadModal
        open={Boolean(demoModal)}
        demoUrl={demoModal?.url ?? null}
        softwareName={demoModal?.name ?? "Employee Monitoring Software"}
        onClose={() => setDemoModal(null)}
      />
    </section>
  );
}
