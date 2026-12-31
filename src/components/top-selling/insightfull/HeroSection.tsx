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
                See Your Workforce Clearly.{" "}
                <span className="bg-gradient-to-r from-[#354332] via-[#B99A5D] to-[#D4C39B] bg-clip-text text-transparent">
                  Improve Productivity Intelligently.
                </span>
              </h1>

              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.45] text-[#77776B] sm:text-[13.5px]">
                Monitor employee activity, understand workforce performance, and
                make smarter operational decisions with real-time insights — all
                from one intelligent platform.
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
                  <span>Live Demo</span>
                </button>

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
                Complete Employee Monitoring Package at Just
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
