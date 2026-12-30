"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Activity,
  ShieldCheck,
  BarChart3,
  Clock,
  TrendingUp,
  Users,
  Laptop,
  Smartphone,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

const LIVE_DEMO_URL = "https://kiaansoftwaredemo.shop/empmonitoring";

const HERO_PILLARS = [
  {
    icon: Activity,
    title: "Real-Time Presence",
    value: "Live Status",
    desc: "Monitor active, idle, and offline workforce states across office and remote teams.",
  },
  {
    icon: BarChart3,
    title: "Productivity Split",
    value: "82% Target",
    desc: "Classify productive, neutral, and unproductive work patterns with clear utilization scores.",
  },
  {
    icon: Clock,
    title: "Timeline & Shifts",
    value: "Hour-by-Hour",
    desc: "Inspect daily shift strips and 7-day rolling focus heatmaps for every department.",
  },
  {
    icon: ShieldCheck,
    title: "Workload Balance",
    value: "Burnout Guard",
    desc: "Spot overworked contributors early and rebalance capacity across teams.",
  },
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

export function HeroSection() {
  return (
    <section id="if-top" className="relative overflow-hidden py-10 lg:py-12">
      <div
        aria-hidden="true"
        className="if-bg-dot-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#B99A5D]/25 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.26, 0.15] }}
        transition={{
          duration: 8.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#4A7C59]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="text-center lg:col-span-6 lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#DAD7C9] bg-[#F8F6ED] px-4 py-1.5 text-xs font-semibold text-[#293729] shadow-xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B99A5D] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B99A5D]" />
              </span>
              <Sparkles className="h-3.5 w-3.5 text-[#B99A5D]" />
              <span>
                Intelligent Workforce Monitoring &amp; Productivity Analytics
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-[#292D27] sm:text-5xl lg:text-[3.35rem]"
            >
              See Your Workforce Clearly.{" "}
              <span className="bg-gradient-to-r from-[#354332] via-[#B99A5D] to-[#D4C39B] bg-clip-text text-transparent">
                Improve Productivity Intelligently.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#77776B] sm:text-base lg:mx-0"
            >
              Monitor employee activity, understand workforce performance, and
              make smarter operational decisions with powerful real-time
              insights — all from one intelligent platform.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href={LIVE_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="if-btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#293729] px-6 py-3 text-sm font-semibold text-[#F2F0E5] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#354332]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4 text-[#D4C39B]" />
              </a>
              <a
                href="#special-offer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#B99A5D] px-6 py-3 text-sm font-semibold text-[#293729] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#C6A86C]"
              >
                <span>View Special Offer</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#77776B] lg:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                Web + PWA + Mobile Apps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                100% Source Code
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4A7C59]" />
                Live Telemetry
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:max-w-none"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-2 -top-3 z-20 hidden items-center gap-2 rounded-xl border border-[#D4C39B]/45 bg-[#1D271D]/90 px-3.5 py-2 text-xs text-[#F2F0E5] shadow-lg backdrop-blur-md sm:flex"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#4A7C59]/25 text-[#86EFAC]">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div>
                <div className="font-mono text-xs font-bold text-[#F2E6C4]">
                  +18.4% Focus
                </div>
                <div className="text-[10px] text-[#E5E3D6]/70">
                  vs Last Week
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-2xl border border-[#B99A5D]/40 bg-gradient-to-br from-[#1C261C] via-[#222E22] to-[#161E16] p-4 text-[#F2F0E5] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] sm:p-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4C39B]/70 to-transparent"
              />

              <div className="flex items-center justify-between border-b border-[#D4C39B]/15 pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A84A44]/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#B99A5D]/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4A7C59]" />
                  </div>
                  <span className="ml-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2F0E5]">
                    <Laptop className="h-3.5 w-3.5 text-[#D4C39B]" />
                    Monitoring Center
                  </span>
                </div>
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#4A7C59]/40 bg-[#4A7C59]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#D4C39B] transition-colors hover:border-[#D4C39B]/60 hover:bg-[#4A7C59]/30"
                >
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#4ADE80]" />
                  Open Live Demo
                  <ExternalLink className="h-2.5 w-2.5" />
                </a>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-12">
                <div className="flex flex-col items-center justify-center rounded-xl border border-[#D4C39B]/15 bg-[#151D15]/75 p-3.5 sm:col-span-5">
                  <div className="relative h-24 w-24">
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full -rotate-90"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="#2E3A2E"
                        strokeWidth="10"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        stroke="url(#ifOliveGoldRing)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={251.2}
                        initial={{ strokeDashoffset: 251.2 }}
                        animate={{ strokeDashoffset: 251.2 * (1 - 0.84) }}
                        transition={{
                          duration: 1.4,
                          delay: 0.35,
                          ease: "easeOut",
                        }}
                      />
                      <defs>
                        <linearGradient
                          id="ifOliveGoldRing"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#4A7C59" />
                          <stop offset="100%" stopColor="#D4C39B" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-mono text-xl font-bold text-[#F2E6C4]">
                        84%
                      </span>
                      <span className="text-[9px] uppercase tracking-wider text-[#B5B5A6]">
                        Productive
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 flex w-full justify-between text-[10px] text-[#B5B5A6]">
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4A7C59]" />
                      Active 6.8h
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5D]" />
                      Idle 0.7h
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-[#D4C39B]/15 bg-[#151D15]/75 p-3.5 sm:col-span-7">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#F2F0E5]">
                      Weekly Focus Trend
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#D4C39B]">
                      Avg 82.4%
                    </span>
                  </div>
                  <div className="mt-3 flex h-24 items-end justify-between gap-2">
                    {BAR_HEIGHTS.map((height, idx) => (
                      <div
                        key={idx}
                        className="flex flex-1 flex-col items-center gap-1.5"
                      >
                        <div className="flex h-20 w-full items-end overflow-hidden rounded-t-md bg-[#253025]/60">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{
                              duration: 0.75,
                              delay: 0.25 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`w-full rounded-t-md ${
                              idx === 4
                                ? "bg-gradient-to-t from-[#B99A5D] to-[#E8D7A7]"
                                : "bg-gradient-to-t from-[#354332] to-[#4A7C59]"
                            }`}
                          />
                        </div>
                        <span className="font-mono text-[9px] text-[#B5B5A6]">
                          {BAR_DAYS[idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-3.5 space-y-2 rounded-xl border border-[#D4C39B]/15 bg-[#151D15]/75 p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#D4C39B]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    Live Department Activity
                  </span>
                  <span className="font-mono text-[10px] text-[#B5B5A6]">
                    Real-Time Sync
                  </span>
                </div>
                {LIVE_AGENTS.map((agent, idx) => (
                  <div
                    key={agent.name}
                    className="flex items-center justify-between gap-3 rounded-lg bg-[#1E281E]/75 px-2.5 py-2 text-[11px]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-semibold text-[#F2F0E5]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                        <span className="truncate">{agent.name}</span>
                      </div>
                      <div className="truncate text-[10px] text-[#B5B5A6]">
                        {agent.app}
                      </div>
                    </div>
                    <div className="flex w-24 shrink-0 items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#2E3A2E]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${agent.pct}%` }}
                          transition={{ duration: 0.9, delay: 0.5 + idx * 0.12 }}
                          className="h-full rounded-full bg-gradient-to-r from-[#4A7C59] to-[#D4C39B]"
                        />
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#F2E6C4]">
                        {agent.pct}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
              className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#B99A5D]/40 bg-[#1D271D]/92 px-3.5 py-2.5 text-xs text-[#F2F0E5] shadow-lg backdrop-blur-md sm:absolute sm:-bottom-4 sm:-left-3 sm:mt-0 sm:w-60"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B99A5D]/20 text-[#D4C39B]">
                  <Smartphone className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#F2E6C4]">
                    Mobile &amp; PWA Ready
                  </div>
                  <div className="text-[10px] text-[#B5B5A6]">
                    Office &amp; Remote Synced
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-[#4A7C59]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#86EFAC]">
                ON
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-[#DAD7C9] bg-[#F8F6ED] p-5 shadow-xs transition-all hover:border-[#B99A5D] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#293729] text-[#D4C39B] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#DAD7C9] bg-[#F2F0E5] px-2.5 py-0.5 text-[11px] font-semibold text-[#293729]">
                    {item.value}
                  </span>
                </div>
                <h2 className="mt-3.5 text-base font-semibold text-[#292D27]">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[#77776B]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
