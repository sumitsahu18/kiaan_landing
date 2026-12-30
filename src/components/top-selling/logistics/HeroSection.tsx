"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Truck,
  Warehouse,
  Users,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { siteConfig, buildWhatsAppUrl } from "./siteConfig";
import { heroHighlights } from "./landingData";

interface WarehouseSlide {
  src: string;
  tag: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
}

const warehouseSlides: WarehouseSlide[] = [
  {
    src: siteConfig.images.warehouseTeam,
    tag: "Warehouse Team",
    title: "On-Floor Team & Digital Sync",
    subtitle: "Supervisors, pickers & loaders coordinated live on one WMS",
    badge: "Team Active",
    icon: Users,
  },
  {
    src: siteConfig.images.warehouseScanning,
    tag: "Yard & Staging",
    title: "Inventory Staging & Barcode Scan",
    subtitle: "VIN / Barcode scan · Holding areas · Real-time aisle movement",
    badge: "Synced",
    icon: Warehouse,
  },
  {
    src: siteConfig.images.warehouseDispatch,
    tag: "Live Dispatch",
    title: "High-Speed Dispatch & Load Lanes",
    subtitle: "Multi-stop assignment, floor safety lanes & driver POD handoff",
    badge: "Per-Stop",
    icon: Truck,
  },
  {
    src: siteConfig.images.warehouseBg,
    tag: "Smart Racking",
    title: "Automated Bin & Stock Control",
    subtitle: "Complete bin-level visibility across multi-branch warehouses",
    badge: "Verified",
    icon: Sparkles,
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentSlide = warehouseSlides[activeIndex];

  const handleNext = (e?: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % warehouseSlides.length);
  };

  const handlePrev = (e?: MouseEvent<HTMLElement>) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + warehouseSlides.length) % warehouseSlides.length);
  };

  return (
    <section id="top" className="relative overflow-hidden py-10 lg:py-14">
      {/* Full-Bleed Warehouse Background Image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={siteConfig.images.warehouseBg}
          alt=""
          className="h-full w-full object-cover object-center scale-[1.02]"
          style={{ opacity: "var(--l-hero-img-opacity)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--l-hero-grad-x)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--l-hero-grad-y)" }}
        />
      </div>

      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-4xl rounded-full blur-3xl"
        style={{ backgroundColor: "var(--l-glow-bg)" }}
      />

      <div className="l-section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="l-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>Engineered by {siteConfig.companyName}</span>
            </div>

            <h1
              className="l-font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12]"
              style={{ color: "var(--l-text-primary)" }}
            >
              One Unified Operating System for{" "}
              <span className="l-gold-text-gradient">
                Transport, Dispatch, Yard &amp; Finance
              </span>
            </h1>

            <p
              className="text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ color: "var(--l-text-secondary)" }}
            >
              Connect every step of your logistics chain—from AI-assisted load intake and
              multi-stop dispatch to warehouse scanning, mobile driver POD, customer
              tracking, invoicing, payroll, and real-time P&amp;L.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={siteConfig.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="l-btn-primary inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl font-semibold text-sm sm:text-base shadow-lg hover:scale-[1.02]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="l-glass-subtle inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl font-semibold text-sm sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Grounded Product Highlights */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {heroHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--l-text-secondary)" }}
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: "var(--l-text-accent-strong)" }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Product Preview Column — Glassy Interactive Warehouse Showcase Card */}
          <div className="lg:col-span-6">
            <div className="l-glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />

              {/* Top Window Bar */}
              <div
                className="flex items-center justify-between pb-3.5 mb-3.5 border-b"
                style={{ borderColor: "var(--l-divider-subtle)" }}
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-7 w-7 rounded-full overflow-hidden ring-1 ring-[#C89223]/50 bg-black shrink-0">
                    <img
                      src={siteConfig.logoPath}
                      alt={siteConfig.companyName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold leading-tight"
                      style={{ color: "var(--l-text-primary)" }}
                    >
                      Live Logistics Command Centre
                    </p>
                    <p
                      className="text-[11px]"
                      style={{ color: "var(--l-text-muted)" }}
                    >
                      Multi-Branch · Warehouse Team · Dispatch · Accounts
                    </p>
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md shrink-0"
                  style={{
                    backgroundColor: "var(--l-emerald-badge-bg)",
                    borderColor: "var(--l-emerald-badge-border)",
                    color: "var(--l-emerald-text)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Operational Chain Active
                </span>
              </div>

              {/* Interactive Warehouse Image Viewer */}
              <div
                role="button"
                tabIndex={0}
                onClick={handleNext}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleNext(e);
                  }
                }}
                aria-label="Click to change warehouse image"
                className="group relative aspect-[16/10] w-full rounded-xl overflow-hidden cursor-pointer select-none border border-white/25 shadow-lg mb-3.5 bg-[#07090E]"
              >
                {warehouseSlides.map((slide, idx) => (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.title}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.03] ${
                      idx === activeIndex
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  />
                ))}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/25 to-[#07090E]/20" />

                <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#07090E]/65 text-[#E9C366] border border-[#E0AD3A]/35 backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    {currentSlide.tag}
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-colors">
                    <RefreshCw className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180" />
                    <span>
                      Click Image to Change ({activeIndex + 1}/{warehouseSlides.length})
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous warehouse image"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#07090E]/55 hover:bg-[#07090E]/80 text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next warehouse image"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#07090E]/55 hover:bg-[#07090E]/80 text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all opacity-85 group-hover:opacity-100 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <div className="absolute bottom-3 inset-x-3 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-white leading-snug truncate">
                      {currentSlide.title}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-200/90 truncate">
                      {currentSlide.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pb-1">
                    {warehouseSlides.map((slide, idx) => (
                      <button
                        key={slide.tag}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIndex(idx);
                        }}
                        aria-label={`Show ${slide.tag}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeIndex
                            ? "w-6 bg-[#E0AD3A]"
                            : "w-2 bg-white/45 hover:bg-white/75"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Live Chain Rows */}
              <div className="space-y-2">
                {warehouseSlides.slice(0, 3).map((slide, idx) => {
                  const Icon = slide.icon;
                  const isActive = activeIndex === idx;
                  return (
                    <button
                      key={slide.tag}
                      type="button"
                      data-active={isActive ? "true" : "false"}
                      onClick={() => setActiveIndex(idx)}
                      className="l-chain-row w-full text-left flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-xl border backdrop-blur-md cursor-pointer"
                      style={{
                        backgroundColor: isActive
                          ? "rgba(200, 146, 35, 0.15)"
                          : "var(--l-row-inactive-bg)",
                        borderColor: isActive
                          ? "rgba(200, 146, 35, 0.5)"
                          : "var(--l-row-inactive-border)",
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                          style={{
                            backgroundColor: isActive
                              ? "#C89223"
                              : "rgba(200, 146, 35, 0.15)",
                            color: isActive ? "#07090E" : "var(--l-text-accent)",
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p
                            className="text-xs sm:text-sm font-semibold truncate"
                            style={{ color: "var(--l-text-primary)" }}
                          >
                            {slide.title}
                          </p>
                          <p
                            className="text-[11px] truncate"
                            style={{ color: "var(--l-text-muted)" }}
                          >
                            {slide.subtitle}
                          </p>
                        </div>
                      </div>
                      <span
                        className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-md border"
                        style={{
                          backgroundColor: isActive
                            ? "#C89223"
                            : "var(--l-row-badge-bg)",
                          borderColor: isActive
                            ? "#E0AD3A"
                            : "var(--l-row-badge-border)",
                          color: isActive ? "#07090E" : "var(--l-row-badge-text)",
                        }}
                      >
                        {slide.badge}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Permission Strip */}
              <div
                className="mt-3.5 pt-3 border-t flex flex-wrap items-center justify-between gap-2 text-[11px]"
                style={{
                  borderColor: "var(--l-divider-subtle)",
                  color: "var(--l-text-muted)",
                }}
              >
                <span
                  className="inline-flex items-center gap-1.5 font-medium"
                  style={{ color: "var(--l-text-secondary)" }}
                >
                  <ShieldCheck
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--l-text-accent-strong)" }}
                  />
                  Permission-gated actions across every role
                </span>
                <a
                  href={siteConfig.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="l-link-accent inline-flex items-center gap-1 font-semibold"
                >
                  <span>Open Live WMS</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
