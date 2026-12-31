"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { LiveDemoLeadModal } from "@/components/shared/LiveDemoLeadModal";
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Truck,
  Warehouse,
  Users,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Play,
  Sun,
  Moon,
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

<<<<<<< HEAD
const FEATURED_WAREHOUSE_CARDS = [
  {
    title: "Warehouse & Yard WMS",
    category: "Inventory & Bin OS",
    meta: "Multi-Branch",
    statusLabel: "Live Sync",
    badgeLabel: "Smart Racking",
    image: siteConfig.images.warehouseTeam,
    imageAlt:
      "Multi-warehouse management software with bin-level stock control, putaway, picking, and yard staging",
    description:
      "Complete bin-level stock control, putaway, yard staging & warehouse floor team coordination.",
    tags: [
      "Bin & Stock Control",
      "Yard & Dock Staging",
      "Putaway & Picking",
      "Multi-Warehouse",
    ],
    demoHref: siteConfig.liveDemoUrl,
  },
  {
    title: "Transport & Dispatch OS",
    category: "Fleet & Load Control",
    meta: "Multi-Stop",
    statusLabel: "Dispatch Active",
    badgeLabel: "Route Planner",
    image: siteConfig.images.warehouseDispatch,
    imageAlt:
      "Warehouse dispatch management software with AI load intake, multi-stop routing, and customer tracking",
    description:
      "AI-assisted load intake, multi-stop route dispatch, carrier assignment & live trip tracking.",
    tags: [
      "Load Intake & AI",
      "Multi-Stop Dispatch",
      "Fleet & Carrier Sync",
      "Customer Tracking",
    ],
    demoHref: "#enquiry",
  },
  {
    title: "Barcode & Inventory Sync",
    category: "Scanning & Audit",
    meta: "Real-Time",
    statusLabel: "VIN / Barcode",
    badgeLabel: "Floor Scanner",
    image: siteConfig.images.warehouseScanning,
    imageAlt:
      "Warehouse barcode scanning software for real-time inventory sync, aisle movement, and cycle counts",
    description:
      "High-speed barcode & VIN scanning, aisle movement logs, cycle counts & stock alerts.",
    tags: [
      "Barcode & VIN Scan",
      "Aisle Movement",
      "Pick & Pack Queue",
      "Stock Audits",
    ],
    demoHref: "#enquiry",
  },
  {
    title: "Fleet Finance & Driver POD",
    category: "Billing & Payroll",
    meta: "Automated P&L",
    statusLabel: "POD Verified",
    badgeLabel: "Accounts Suite",
    image: siteConfig.images.warehouseBg,
    imageAlt:
      "Warehouse financial and driver POD software with freight invoicing, payroll, GST/PAYG, and real-time P&L",
    description:
      "Mobile driver proof-of-delivery, automated freight invoicing, driver payroll & trip P&L.",
    tags: [
      "Mobile Driver POD",
      "Freight Invoicing",
      "Driver Payroll",
      "Real-Time P&L",
    ],
    demoHref: "#enquiry",
  },
];

=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
interface HeroSectionProps {
  theme?: "light" | "dark";
  mounted?: boolean;
  onToggleTheme?: () => void;
}

export default function HeroSection({
  theme = "light",
  mounted = false,
  onToggleTheme,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsScrollRef = useRef<HTMLDivElement>(null);
  const [demoModal, setDemoModal] = useState<{
    url: string;
    name: string;
  } | null>(null);

  const currentSlide = warehouseSlides[activeIndex];

  const handleNext = (
    e?: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>
  ) => {
    if (e) e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % warehouseSlides.length);
  };

  const handlePrev = (e?: MouseEvent<HTMLElement>) => {
    if (e) e.stopPropagation();
    setActiveIndex(
      (prev) => (prev - 1 + warehouseSlides.length) % warehouseSlides.length
    );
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
    <section id="top" className="relative overflow-x-clip pb-10 sm:pb-12">
      {/* UPPER HERO BANNER WITH WAREHOUSE BACKGROUND IMAGE */}
      <div
        className="relative overflow-hidden border-b py-3 sm:py-3.5 lg:py-4"
        style={{ borderColor: "var(--l-border-section)" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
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

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          {/* Top Pill + Theme Toggle Row */}
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="l-glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>Engineered by {siteConfig.companyName}</span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[11.5px] font-semibold text-white backdrop-blur-md transition-all cursor-pointer hover:bg-slate-950/90"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun size={13} className="text-[#E9C366]" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon size={13} className="text-[#E0AD3A]" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy Column */}
            <div className="min-w-0 lg:col-span-7">
              <h1
                className="l-font-display text-[clamp(1.35rem,2.35vw,1.95rem)] font-extrabold leading-[1.08] tracking-tight"
                style={{ color: "var(--l-text-primary)" }}
              >
                All-in-One{" "}
                <span className="l-gold-text-gradient">
                  Warehouse Management Software
                </span>
              </h1>

              <p
                className="mt-1 text-[11.5px] font-bold uppercase tracking-[0.12em]"
                style={{ color: "var(--l-text-accent-strong)" }}
              >
                Unified Operating System for Warehouse, Dispatch, Yard &amp; Finance
              </p>

              <p
                className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.45] sm:text-[13.5px]"
                style={{ color: "var(--l-text-secondary)" }}
              >
                Cloud-based warehouse inventory &amp; WMS software connecting
                multi-warehouse bin control, barcode scanning, pick &amp; pack
                queues, multi-stop dispatch, mobile driver POD, invoicing, and
                real-time P&amp;L.
              </p>

              <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-3">
                {heroHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[11.5px] font-medium"
                    style={{ color: "var(--l-text-secondary)" }}
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3 w-3 shrink-0"
                      style={{ color: "var(--l-text-accent-strong)" }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setDemoModal({
                      url: siteConfig.liveDemoUrl,
                      name: siteConfig.productName,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C89223] to-[#E0AD3A] px-4 py-1.5 text-[12.5px] font-extrabold text-[#07090E] shadow transition hover:brightness-105 cursor-pointer"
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
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="l-glass-subtle inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-1.5 text-[12.5px] font-bold"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Compact Interactive Warehouse Preview */}
            <div className="relative min-w-0 lg:col-span-5">
              <div className="l-glass-card relative mx-auto max-w-[460px] overflow-hidden rounded-xl p-2 lg:ml-auto lg:mr-0">
                <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
                  <span
                    className="text-[11px] font-bold truncate"
                    style={{ color: "var(--l-text-primary)" }}
                  >
                    {currentSlide.title}
                  </span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[9.5px] font-semibold shrink-0"
                    style={{
                      backgroundColor: "var(--l-emerald-badge-bg)",
                      borderColor: "var(--l-emerald-badge-border)",
                      color: "var(--l-emerald-text)",
                    }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {currentSlide.badge}
                  </span>
                </div>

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
                  aria-label="Click to change warehouse preview"
                  className="group relative h-32 w-full cursor-pointer select-none overflow-hidden rounded-lg border border-white/20 bg-[#07090E] sm:h-36"
                >
                  {warehouseSlides.map((slide, idx) => (
                    <img
                      key={slide.src}
                      src={slide.src}
                      alt={`${slide.title} — ${slide.subtitle}`}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${
                        idx === activeIndex
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-105 pointer-events-none"
                      }`}
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/80 to-transparent" />
                  <p className="pointer-events-none absolute bottom-1.5 left-2.5 right-16 truncate text-[10.5px] font-semibold text-white">
                    {currentSlide.subtitle}
                  </p>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="absolute right-8 bottom-1.5 rounded-full bg-black/60 p-1 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="absolute right-1.5 bottom-1.5 rounded-full bg-black/60 p-1 text-white hover:bg-black/85 cursor-pointer"
                  >
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="mt-1.5 grid grid-cols-4 gap-1">
                  {warehouseSlides.map((slide, idx) => {
                    const Icon = slide.icon;
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.tag}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className="flex items-center justify-center gap-1 rounded-md border px-1.5 py-1 text-[9.5px] font-bold transition cursor-pointer"
                        style={{
                          backgroundColor: isActive
                            ? "#C89223"
                            : "var(--l-row-inactive-bg)",
                          borderColor: isActive
                            ? "#E0AD3A"
                            : "var(--l-row-inactive-border)",
                          color: isActive
                            ? "#07090E"
                            : "var(--l-text-secondary)",
                        }}
                      >
                        <Icon className="h-2.5 w-2.5 shrink-0" />
                        <span className="truncate">{slide.tag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER HERO CONTENT (NO BACKGROUND IMAGE) */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
        {/* FULL-WIDTH SPECIAL OFFER PRICING BANNER */}
        <div className="relative mt-4 w-full sm:mt-5">
          <div className="l-offer-card relative flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl px-4 py-4 text-center sm:flex-row sm:px-8 sm:py-5 sm:text-left">
            <div className="inline-flex shrink-0 -rotate-1 items-center gap-2 rounded-xl bg-gradient-to-br from-[#A87419] via-[#C89223] to-amber-500 px-4 py-2 text-white shadow-md">
              <Sparkles className="h-4 w-4 text-amber-100" />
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
              <p
                className="text-[13px] font-semibold sm:text-[14px]"
                style={{ color: "var(--l-text-secondary)" }}
              >
                Affordable Warehouse Management Software Pricing
              </p>
              <div className="l-gold-text-gradient text-[clamp(1.4rem,3.4vw,2rem)] font-extrabold leading-none tracking-tight">
                ₹15,000 – ₹25,000
              </div>
            </div>

            <div
              className="flex shrink-0 flex-wrap items-center justify-center gap-3 text-[12.5px]"
              style={{ color: "var(--l-text-secondary)" }}
            >
              <span>
                Actual Value:{" "}
                <span className="font-semibold opacity-70 line-through">
                  ₹50,000+
                </span>
              </span>
              <a
                href="#enquiry"
                className="rounded-full bg-gradient-to-r from-[#A87419] to-[#C89223] px-3.5 py-1.5 text-[12px] font-bold text-white shadow transition hover:brightness-110"
              >
                Save Up to 70%
              </a>
            </div>
          </div>
        </div>

        {/* CAR RENTAL MANAGEMENT SOFTWARE CARD */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-3 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E0AD3A]/60"
            style={{
              backgroundColor: "var(--l-bg-card)",
              borderColor: "var(--l-bg-card-border)",
              boxShadow: "var(--l-shadow-soft-lg)",
            }}
          >
            {/* Top Gold Gradient Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#A87419] via-[#E0AD3A] to-[#f59e0b]"
            />

<<<<<<< HEAD
                <div>
                  {/* Mini Browser-Framed Software Preview */}
                  <div className="overflow-hidden rounded-xl border border-[#C89223]/30 bg-[#07090e] shadow-md">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#121824] px-2.5 py-1">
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
                        className="h-28 w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 sm:h-32"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#07090e]/85 to-transparent" />
                      <span className="absolute bottom-1.5 left-2 rounded bg-[#E0AD3A] px-1.5 py-0.5 text-[9px] font-extrabold text-[#07090E] shadow">
                        {card.badgeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Title & Value Prop */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[9.5px] font-extrabold uppercase tracking-[0.12em]"
                        style={{ color: "var(--l-text-accent-strong)" }}
                      >
                        {card.category}
                      </span>
                      <span
                        className="text-[9.5px] font-semibold"
                        style={{ color: "var(--l-text-muted)" }}
                      >
                        {card.meta}
                      </span>
                    </div>
                    <h3
                      className="mt-0.5 text-[15px] font-extrabold leading-snug tracking-tight"
                      style={{ color: "var(--l-text-primary)" }}
                    >
                      {card.title}
                    </h3>
                    <p
                      className="mt-0.5 line-clamp-2 text-[11px] leading-[1.4]"
                      style={{ color: "var(--l-text-body)" }}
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
                          backgroundColor: "var(--l-glass-pill-bg)",
                          borderColor: "var(--l-glass-pill-border)",
                          color: "var(--l-text-primary)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
=======
            <div>
              {/* Mini Browser-Framed Software Preview */}
              <div className="overflow-hidden rounded-xl border border-[#C89223]/30 bg-[#07090e] shadow-md">
                <div className="flex items-center justify-between border-b border-white/10 bg-[#121824] px-2.5 py-1">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live Demo
                  </span>
                </div>
                <div className="relative overflow-hidden">
                  <img
                    src="/images/top-selling/car-rental-dashboard.png"
                    alt="Car Rental Management Software dashboard overview showing available cars, fleet status, schedule, and payments"
                    loading="lazy"
                    className="h-28 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 sm:h-32"
                  />
                </div>
              </div>

              {/* Category + Title + Description */}
              <div className="mt-2.5">
                <span
                  className="inline-block rounded-md border px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.1em]"
                  style={{
                    backgroundColor: "var(--l-glass-pill-bg)",
                    borderColor: "var(--l-glass-pill-border)",
                    color: "var(--l-text-accent-strong)",
                  }}
                >
                  Logistics &amp; Fleet
                </span>
                <h3
                  className="mt-1.5 text-[15px] font-extrabold leading-snug tracking-tight"
                  style={{ color: "var(--l-text-primary)" }}
                >
                  Car Rental Management Software
                </h3>
                <p
                  className="mt-1 line-clamp-2 text-[11px] leading-[1.45]"
                  style={{ color: "var(--l-text-body)" }}
                >
                  Self-drive and chauffeur-driven car rental platform with fleet availability
                  calendar, dynamic pricing, and digital rental agreements.
                </p>
              </div>

              {/* Key Features */}
              <div className="mt-2 flex flex-col gap-1">
                <div
                  className="flex items-center gap-1.5 text-[11px] font-medium"
                  style={{ color: "var(--l-text-primary)" }}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0AD3A]" />
                  <span className="truncate">Real-Time Fleet Availability</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[11px] font-medium"
                  style={{ color: "var(--l-text-primary)" }}
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0AD3A]" />
                  <span className="truncate">Dynamic Pricing Engine</span>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div
              className="mt-3 border-t pt-2.5"
              style={{ borderColor: "var(--l-divider-subtle)" }}
            >
              <button
                type="button"
                onClick={() =>
                  setDemoModal({
                    url: "http://car-drive.kiaansoftwaredemo.shop",
                    name: "Car Rental Management Software",
                  })
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C89223] to-[#E0AD3A] px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#07090E] shadow transition hover:brightness-105"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>VIEW LIVE DEMO</span>
              </button>

              <div className="mt-2 flex items-center justify-center gap-3">
                <a
                  href="/documents/demo-docs/car-rental-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition hover:opacity-80"
                  style={{ color: "var(--l-text-accent-strong)" }}
                >
                  Overview <ArrowRight className="h-2.5 w-2.5" />
                </a>
                <span
                  className="h-3 w-px"
                  style={{ backgroundColor: "var(--l-divider-subtle)" }}
                />
                <a
                  href="/demo/"
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition hover:opacity-80"
                  style={{ color: "var(--l-text-muted)" }}
                >
                  How It Works <ArrowRight className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LiveDemoLeadModal
        open={Boolean(demoModal)}
        demoUrl={demoModal?.url ?? null}
        softwareName={demoModal?.name ?? siteConfig.productName}
        onClose={() => setDemoModal(null)}
      />
    </section>
  );
}
