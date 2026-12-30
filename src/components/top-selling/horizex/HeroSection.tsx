"use client";

import { motion } from "framer-motion";
import {
  Check,
  PlayCircle,
  ShieldCheck,
  Building2,
  Landmark,
  RefreshCw,
  Users,
  FileSignature,
  TableProperties,
  Wrench,
  LayoutDashboard,
  Settings,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  ClipboardCheck,
  Receipt,
} from "lucide-react";
import { COMPANY } from "./platformData";

const HERO_BULLETS = [
  "Admin, Owner & Tenant Portals with Role Permissions",
  "Properties, Units, Bedroom Mode & Rent Roll",
  "Accounting, Bank Reconciliation & QuickBooks Sync",
];

const PLATFORM_CARDS = [
  { label: "Admin Portal", icon: ShieldCheck, color: "text-emerald-300" },
  { label: "Owner Portal", icon: Building2, color: "text-cyan-300" },
  { label: "Tenant Portal", icon: Users, color: "text-sky-300" },
  { label: "QuickBooks", icon: RefreshCw, color: "text-teal-300" },
  { label: "Payroll", icon: Landmark, color: "text-amber-300" },
];

export default function HeroSection() {
  return (
    <section className="relative z-10 pt-6 pb-10 sm:pt-10 sm:pb-14 lg:min-h-[calc(100vh-140px)] lg:flex lg:items-center">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#fde047] to-[#facc15] px-3.5 py-1 text-xs font-extrabold text-[#060d18] shadow-[0_6px_20px_rgba(250,204,21,0.28)]">
              <span>{COMPANY.productLabel}</span>
            </div>

            <h1 className="mt-4 hx-font-display text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-extrabold leading-[1.12] tracking-tight text-white">
              Unified Real Estate &amp;{" "}
              <span className="text-[#facc15] drop-shadow-[0_2px_16px_rgba(250,204,21,0.24)]">
                Property Management
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-[17px] leading-relaxed text-slate-300 max-w-xl">
              One cohesive platform for portfolio setup, leasing, rent roll,
              QuickBooks accounting, inspections, legal tracking, and team
              payroll.
            </p>

            {/* 3 Clean Bullets */}
            <ul className="mt-6 space-y-3 w-full">
              {HERO_BULLETS.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.08 }}
                  className="flex items-center gap-3 text-sm sm:text-[15px] text-slate-100 font-medium"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_0_12px_rgba(16,185,129,0.45)]">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={COMPANY.liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-offer-pink inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
              >
                <PlayCircle className="h-4 w-4" />
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-emerald-500/25 hover:border-emerald-400/60"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" />
                <span>Start WhatsApp Chat</span>
                <ArrowRight className="h-4 w-4 text-emerald-300" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Compact, Animated 3-Device Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Ambient Glow */}
            <div
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-sky-400/15 blur-3xl"
              aria-hidden="true"
            />

            {/* Compact Device Cluster */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto max-w-[540px] pt-2 pb-3"
            >
              {/* 1. Back-Right Browser Window (Owner Portal) */}
              <div className="ml-auto w-[68%] rounded-xl border border-white/20 bg-white shadow-2xl overflow-hidden -mb-20 sm:-mb-24 relative z-0 transform rotate-1">
                <div className="flex items-center justify-between bg-slate-100 px-2.5 py-1 border-b border-slate-200">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="rounded bg-white px-2 py-0.5 text-[8px] font-medium text-slate-500 border border-slate-200">
                    owner.kiaantechnology.com
                  </div>
                  <div className="w-4" />
                </div>
                <div className="bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-600 p-3.5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-emerald-100">
                        Owner Portal
                      </div>
                      <h3 className="mt-0.5 hx-font-display text-xs sm:text-sm font-extrabold leading-tight">
                        Real-Time Portfolio Clarity
                      </h3>
                      <p className="mt-0.5 text-[9px] text-emerald-50/90">
                        Rent Roll &amp; Statements
                      </p>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 border border-white/20">
                      <Building2 className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-50 p-2">
                  <div className="h-4 rounded bg-emerald-100/80" />
                  <div className="h-4 rounded bg-cyan-100/80" />
                  <div className="h-4 rounded bg-sky-100/80" />
                </div>
              </div>

              {/* 2. Center-Front Laptop Mockup (Admin Console) */}
              <div className="relative z-10 w-[82%]">
                <div className="rounded-t-2xl border-[5px] border-[#11243d] bg-[#0a1628] shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden">
                  <div className="flex items-center justify-between bg-[#0f2038] px-2.5 py-1 border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[9px] font-bold text-white">
                        Admin &amp; Operations Console
                      </span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-cyan-400/80" />
                  </div>

                  <div className="grid grid-cols-12 bg-[#f8fafc] text-slate-800">
                    {/* Sidebar */}
                    <div className="col-span-3 bg-[#0c1a2e] p-2 text-slate-300 hidden sm:block">
                      <div className="space-y-1 text-[8px]">
                        <div className="flex items-center gap-1 rounded bg-emerald-600/90 px-1.5 py-1 text-white font-semibold">
                          <LayoutDashboard className="h-2.5 w-2.5" />
                          <span>Overview</span>
                        </div>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 text-slate-400">
                          <Building2 className="h-2.5 w-2.5" />
                          <span>Properties</span>
                        </div>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 text-slate-400">
                          <TableProperties className="h-2.5 w-2.5" />
                          <span>Rent Roll</span>
                        </div>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 text-slate-400">
                          <Wrench className="h-2.5 w-2.5" />
                          <span>Inspections</span>
                        </div>
                        <div className="flex items-center gap-1 px-1.5 py-0.5 text-slate-400">
                          <Settings className="h-2.5 w-2.5" />
                          <span>QuickBooks</span>
                        </div>
                      </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-span-12 sm:col-span-9 p-2.5">
                      <div className="text-[10px] font-bold text-slate-800 mb-1.5">
                        Portfolio &amp; Rent Roll
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        <div className="rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                          <div className="text-[7px] font-medium text-slate-500">
                            Units
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] font-extrabold text-slate-900">
                            <Building2 className="h-2.5 w-2.5 text-cyan-600" />
                            <span>Active</span>
                          </div>
                        </div>
                        <div className="rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                          <div className="text-[7px] font-medium text-slate-500">
                            Leases
                          </div>
                          <div className="mt-0.5 flex items-center gap-1 text-[10px] font-extrabold text-slate-900">
                            <FileSignature className="h-2.5 w-2.5 text-teal-600" />
                            <span>Live</span>
                          </div>
                        </div>
                        <div className="rounded-md bg-emerald-50/80 p-1.5 shadow-sm border border-emerald-100">
                          <div className="text-[7px] font-medium text-emerald-700">
                            QuickBooks
                          </div>
                          <div className="mt-0.5 flex items-center gap-0.5 text-[10px] font-extrabold text-emerald-700">
                            <RefreshCw className="h-2.5 w-2.5 mr-0.5" />
                            <span>Synced</span>
                          </div>
                        </div>
                      </div>

                      {/* Area Chart */}
                      <div className="mt-2 rounded-md bg-white p-2 shadow-sm border border-slate-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[8px] font-bold text-slate-700">
                            Revenue &amp; Rent Collection
                          </span>
                          <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[7px] font-semibold text-emerald-700">
                            Reconciled
                          </span>
                        </div>
                        <svg
                          viewBox="0 0 260 56"
                          className="w-full h-11 overflow-visible"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient
                              id="horizexChartFill"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#10b981"
                                stopOpacity="0.4"
                              />
                              <stop
                                offset="100%"
                                stopColor="#10b981"
                                stopOpacity="0.02"
                              />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 48 C25 42, 45 22, 70 30 C95 38, 115 16, 140 20 C165 24, 185 8, 210 13 C235 18, 245 6, 260 9 L260 56 L0 56 Z"
                            fill="url(#horizexChartFill)"
                          />
                          <path
                            d="M0 48 C25 42, 45 22, 70 30 C95 38, 115 16, 140 20 C165 24, 185 8, 210 13 C235 18, 245 6, 260 9"
                            fill="none"
                            stroke="#059669"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mx-auto h-2.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-500 shadow-lg flex items-center justify-center">
                  <div className="h-0.5 w-12 rounded-full bg-slate-600/60" />
                </div>
              </div>

              {/* 3. Front-Right Mobile Phone Mockup */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-0 bottom-2 z-20 w-[30%] sm:w-[25%] rounded-[18px] border-[4px] border-[#0b192c] bg-white shadow-[0_18px_40px_rgba(0,0,0,0.6)] overflow-hidden"
              >
                <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 px-2.5 pt-2.5 pb-3 text-white">
                  <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-white/30" />
                  <div className="text-[8px] font-medium text-emerald-100">
                    Tenant Portal
                  </div>
                  <div className="text-[10px] font-extrabold">Resident Hub</div>
                </div>

                <div className="grid grid-cols-2 gap-1 p-2 bg-slate-50 text-slate-800">
                  <div className="flex flex-col items-center rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                    <FileSignature className="h-3 w-3 text-emerald-600" />
                    <span className="mt-0.5 text-[7px] font-bold">Leases</span>
                  </div>
                  <div className="flex flex-col items-center rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                    <Receipt className="h-3 w-3 text-cyan-600" />
                    <span className="mt-0.5 text-[7px] font-bold">
                      Invoices
                    </span>
                  </div>
                  <div className="flex flex-col items-center rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                    <Wrench className="h-3 w-3 text-sky-600" />
                    <span className="mt-0.5 text-[7px] font-bold">Repairs</span>
                  </div>
                  <div className="flex flex-col items-center rounded-md bg-white p-1.5 shadow-sm border border-slate-100">
                    <ClipboardCheck className="h-3 w-3 text-teal-600" />
                    <span className="mt-0.5 text-[7px] font-bold">Records</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Sleek Dark Glass Platform Pills */}
            <div className="mt-3 mx-auto max-w-[540px] grid grid-cols-3 sm:grid-cols-5 gap-2.5">
              {PLATFORM_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.label}
                    href="#portals"
                    className="glass-card glass-card-hover flex flex-col items-center justify-center rounded-xl px-2 py-2.5 text-center"
                  >
                    <Icon className={`h-4 w-4 ${card.color}`} strokeWidth={2} />
                    <span className="mt-1 text-[10px] font-semibold text-slate-200 leading-tight">
                      {card.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
