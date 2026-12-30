"use client";

import type { ComponentType } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  FileSignature,
  Gift,
  Globe,
  Headphones,
  Landmark,
  LayoutDashboard,
  MessageCircle,
  PlayCircle,
  Rocket,
  Sliders,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import {
  COMPANY,
  DOORLOOP_IMAGES,
  OFFER_HERO_POINTS,
  OFFER_INCLUDES,
  OFFER_PLATFORMS,
  getWhatsAppUrl,
  type OfferInclude,
  type OfferPlatform,
} from "./siteContent";

type IconComponent = ComponentType<{ className?: string }>;

const INCLUDE_ICON_MAP: Record<OfferInclude["icon"], IconComponent> = {
  Code2,
  Rocket,
  Sliders,
  Smartphone,
  Globe,
  Headphones,
};

const PLATFORM_ICON_MAP: Record<OfferPlatform["id"], IconComponent> = {
  web: Globe,
  pwa: LayoutDashboard,
  android: Smartphone,
  ios: Smartphone,
  website: Building2,
};

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#04141a] via-[#06242d] to-[#04161d] text-white pt-6 pb-10 sm:pt-8 sm:pb-12"
    >
      {/* Ambient Emerald & Gold Glows + Architectural Grid */}
      <div className="pointer-events-none absolute inset-0 dl-bg-arch-grid opacity-50" />
      <div className="pointer-events-none absolute -top-24 -left-24 h-[380px] w-[380px] rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-20 right-0 h-[420px] w-[420px] rounded-full bg-teal-400/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ================= TOP HERO SPLIT ================= */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full dl-bg-gold-gradient px-4 py-1.5 text-xs font-extrabold text-slate-950 dl-shadow-gold-glow">
              <Sparkles className="h-3.5 w-3.5" />
              Mega Property Software Offer
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Get a Complete Property Management Software{" "}
              <span className="dl-text-gold-gradient">with Source Code</span>
            </h1>

            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-teal-100/85">
              Launch your own branded {COMPANY.productName} for your business or
              clients — with leasing, rent collection, full accounting,
              maintenance &amp; 5 portals at an Unbeatable Price!
            </p>

            {/* 5 Offer Checklist Points */}
            <ul className="mt-3.5 space-y-1.5">
              {OFFER_HERO_POINTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-teal-50/95"
                >
                  <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-slate-950">
                    <CheckCircle2 className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Dual CTA Buttons */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#enquiry"
                className="group inline-flex items-center justify-center gap-2 rounded-xl dl-bg-emerald-gradient px-6 py-3 text-sm font-extrabold text-white dl-shadow-emerald-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              >
                Get This Offer Now
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={COMPANY.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-white/15"
              >
                <PlayCircle className="h-4 w-4 text-amber-400" />
                Live Demo
              </a>
            </div>
          </div>

          {/* Right Column: Multi-Device Mockup Showcase */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="relative pt-2 pb-2">
                {/* Back Right: Business Website Browser Screen */}
                <div className="ml-auto hidden sm:block w-[74%] overflow-hidden rounded-2xl border border-teal-300/25 bg-[#09232c] shadow-2xl">
                  <div className="flex items-center gap-1.5 border-b border-teal-400/15 bg-[#05181f] px-3 py-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 text-[10px] text-teal-200/70">
                      your-property-brand.com
                    </span>
                  </div>
                  <div className="relative h-32 w-full overflow-hidden">
                    <img
                      src={DOORLOOP_IMAGES.heroProperty}
                      alt="Your Property Business Website"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#04141a]/90 via-[#04141a]/55 to-transparent p-4 flex flex-col justify-center">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        Included Website
                      </span>
                      <p className="mt-0.5 text-sm font-extrabold text-white">
                        Your Business Website
                      </p>
                      <p className="text-[11px] text-teal-100/85">
                        Grow Your Property Portfolio Online
                      </p>
                    </div>
                  </div>
                </div>

                {/* Front Left/Center: Laptop Dashboard Screen */}
                <div className="relative z-10 sm:-mt-16 sm:w-[78%] overflow-hidden rounded-2xl border-2 border-teal-300/30 bg-[#071c24] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
                  <div className="flex items-center justify-between border-b border-teal-400/15 bg-[#041319] px-4 py-2">
                    <div className="flex items-center gap-2">
                      <img
                        src={COMPANY.logoPath}
                        alt={COMPANY.name}
                        className="h-5 w-5 rounded-full border border-amber-400/70 object-cover"
                      />
                      <span className="text-xs font-bold text-white">
                        Property Dashboard
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      EN / ES Ready
                    </span>
                  </div>

                  <div className="p-3.5">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-xl border border-teal-400/15 bg-teal-950/70 p-2">
                        <p className="text-[10px] text-teal-200/75">
                          Active Units
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-white">
                          1,240
                        </p>
                      </div>
                      <div className="rounded-xl border border-teal-400/15 bg-teal-950/70 p-2">
                        <p className="text-[10px] text-teal-200/75">
                          Occupancy
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-emerald-300">
                          96.4%
                        </p>
                      </div>
                      <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-2">
                        <p className="text-[10px] text-amber-200/85">
                          Rent Ledger
                        </p>
                        <p className="mt-0.5 text-sm font-extrabold text-amber-300">
                          Auto-Sync
                        </p>
                      </div>
                    </div>

                    <div className="mt-2.5 rounded-xl border border-teal-400/15 bg-[#04151c] p-2.5">
                      <div className="flex items-center justify-between text-[10px] text-teal-200/75">
                        <span>Portfolio Rent Collection &amp; Accounting</span>
                        <span className="font-semibold text-emerald-400">
                          Live Sync
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 280 60"
                        className="mt-1.5 h-14 w-full"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id="doorloopEmeraldArea"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#10b981"
                              stopOpacity="0.45"
                            />
                            <stop
                              offset="100%"
                              stopColor="#10b981"
                              stopOpacity="0.02"
                            />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 48 C 35 40, 55 26, 88 30 C 120 34, 145 16, 180 20 C 215 24, 245 8, 280 10 L 280 60 L 0 60 Z"
                          fill="url(#doorloopEmeraldArea)"
                        />
                        <path
                          d="M0 48 C 35 40, 55 26, 88 30 C 120 34, 145 16, 180 20 C 215 24, 245 8, 280 10"
                          fill="none"
                          stroke="#34d399"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="180" cy="20" r="3" fill="#fbbf24" />
                        <circle cx="280" cy="10" r="3" fill="#34d399" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Front Right: Mobile App Mockup */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 sm:z-20 sm:w-[34%] overflow-hidden rounded-[20px] border-2 border-teal-200/35 bg-[#08222b] p-2.5 shadow-2xl">
                  <div className="mx-auto mb-1.5 h-1 w-9 rounded-full bg-teal-300/30" />
                  <div className="rounded-xl dl-bg-emerald-gradient p-2 text-white">
                    <p className="text-[9px] opacity-90">
                      Tenant &amp; Owner App
                    </p>
                    <p className="text-xs font-extrabold">Hello, Welcome</p>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5 text-center">
                    <div className="rounded-lg bg-teal-950/90 p-1.5 border border-teal-400/15">
                      <Landmark className="mx-auto h-3.5 w-3.5 text-amber-400" />
                      <p className="mt-0.5 text-[9px] font-semibold text-teal-100">
                        Rent Pay
                      </p>
                    </div>
                    <div className="rounded-lg bg-teal-950/90 p-1.5 border border-teal-400/15">
                      <Wrench className="mx-auto h-3.5 w-3.5 text-emerald-400" />
                      <p className="mt-0.5 text-[9px] font-semibold text-teal-100">
                        Tickets
                      </p>
                    </div>
                    <div className="rounded-lg bg-teal-950/90 p-1.5 border border-teal-400/15">
                      <FileSignature className="mx-auto h-3.5 w-3.5 text-teal-300" />
                      <p className="mt-0.5 text-[9px] font-semibold text-teal-100">
                        Leases
                      </p>
                    </div>
                    <div className="rounded-lg bg-teal-950/90 p-1.5 border border-teal-400/15">
                      <Sparkles className="mx-auto h-3.5 w-3.5 text-amber-300" />
                      <p className="mt-0.5 text-[9px] font-semibold text-teal-100">
                        AI Help
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Platform Pill Strip */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                {OFFER_PLATFORMS.map((plat) => {
                  const Icon = PLATFORM_ICON_MAP[plat.id] || Globe;
                  return (
                    <span
                      key={plat.id}
                      className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/25 bg-teal-950/75 px-3 py-1.5 text-xs font-semibold text-teal-100"
                    >
                      <Icon className="h-3.5 w-3.5 text-amber-400" />
                      {plat.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ================= SPECIAL OFFER PRICE BANNER ================= */}
        <div
          id="special-offer"
          className="relative mx-auto mt-8 max-w-4xl scroll-mt-24"
        >
          <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-emerald-500/35 via-amber-400/40 to-teal-400/35 blur-md opacity-70" />

          <div className="relative flex flex-col items-center justify-center rounded-2xl border border-amber-400/45 bg-[#04171e]/95 px-6 py-6 text-center shadow-2xl sm:px-10">
            {/* Angled Special Offer Ribbon */}
            <div className="mb-3 sm:mb-0 sm:absolute sm:-left-4 sm:top-1/2 sm:-translate-y-1/2 sm:-rotate-6">
              <div className="inline-flex flex-col items-center rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-600 px-4 py-2 text-white shadow-lg ring-2 ring-amber-300/60">
                <span className="text-[11px] font-black uppercase tracking-wider leading-tight">
                  Special
                </span>
                <span className="text-base font-black uppercase tracking-tight leading-none">
                  Offer
                </span>
              </div>
            </div>

            <p className="text-xs font-bold uppercase tracking-wider text-teal-200 sm:text-sm">
              Complete Software Package at Just
            </p>

            <p className="mt-1 text-3xl font-black tracking-tight dl-text-gold-gradient sm:text-5xl">
              ₹15,000 – ₹25,000
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3">
              <span className="text-sm font-semibold text-teal-200/80">
                Actual Value:{" "}
                <span className="line-through decoration-rose-400 decoration-2 text-teal-100/70">
                  ₹50,000+
                </span>
              </span>
              <span className="rounded-full dl-bg-emerald-gradient px-3.5 py-0.5 text-xs font-extrabold text-white dl-shadow-emerald-glow">
                Save Up to 70%
              </span>
            </div>
          </div>
        </div>

        {/* ================= COMPACT "WHAT YOU WILL GET?" STRIP ================= */}
        <div className="mt-8">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-teal-400/60" />
            <h2 className="text-base font-extrabold tracking-tight text-white sm:text-xl">
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-teal-400/60" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {OFFER_INCLUDES.map((item) => {
              const Icon = INCLUDE_ICON_MAP[item.icon] || Code2;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center rounded-xl border border-teal-400/20 bg-teal-950/50 px-3 py-3.5 text-center transition-colors hover:border-amber-400/50"
                >
                  <Icon className="h-5 w-5 text-emerald-400" />
                  <h3 className="mt-2 text-xs font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] leading-snug text-teal-200/75">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= LIMITED TIME LAUNCH OFFER BANNER ================= */}
        <div className="mt-7 overflow-hidden rounded-2xl dl-bg-offer-banner p-5 shadow-2xl sm:px-7 sm:py-5">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex flex-col items-center gap-3.5 text-center sm:flex-row sm:text-left">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/15 p-3 text-amber-300 backdrop-blur-md">
                <Gift className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-black tracking-tight text-white sm:text-xl">
                  Limited Time Launch Offer!
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm font-medium text-white/90">
                  Own a complete property management software + apps + website
                  at a fraction of the actual cost.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg transition-all hover:bg-amber-300"
                >
                  Get Started Now
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/40 bg-slate-950/25 px-4 py-2.5 text-xs sm:text-sm font-bold text-white backdrop-blur-md hover:bg-slate-950/40"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
              <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/90">
                <Clock className="h-3 w-3 text-amber-300" />
                Offer Valid for a Limited Period Only!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
