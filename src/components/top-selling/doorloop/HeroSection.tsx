"use client";

import { useRef, useState, type ComponentType } from "react";
import { LiveDemoLeadModal } from "@/components/shared/LiveDemoLeadModal";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Gift,
  Globe,
  Headphones,
  LayoutDashboard,
  MessageCircle,
  Moon,
  Play,
  PlayCircle,
  Rocket,
  Sliders,
  Smartphone,
  Sparkles,
  Sun,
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

const FEATURED_DOORLOOP_CARDS = [
  {
<<<<<<< HEAD
    title: "Leasing & Tenant Portal",
    category: "Property Operations",
    meta: "5 Portals",
    statusLabel: "EN / ES Ready",
    badgeLabel: "Tenant Suite",
    image: DOORLOOP_IMAGES.heroProperty,
    imageAlt:
      "Property management software tenant portal with online applications, e-leases, tenant screening, and rent collection",
=======
    title: "Kiaan Facility & Property Maintenance Management Software",
    category: "Facility & Property Maintenance",
    meta: "Centralized OS",
    statusLabel: "Live Demo",
    badgeLabel: "Maintenance Suite",
    image: "/images/top-selling/facility-dashboard.png",
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
    description:
      "Manage maintenance requests, work orders, resident bookings, technicians, quotations, inventory, financial performance, and service schedules.",
    tags: [
      "Work Orders & Pipeline",
      "Online Booking Links",
      "Quote Photos & Staff",
      "Inventory & P&L KPIs",
    ],
    demoHref: "https://society-maintenance-service.kiaansoftwaredemo.shop/login",
  },
  {
<<<<<<< HEAD
    title: "Rent Ledger & Accounting",
    category: "Financial Suite",
    meta: "Auto-Sync",
    statusLabel: "Full Ledger",
    badgeLabel: "PropTech AI",
    image: DOORLOOP_IMAGES.aiProptech,
    imageAlt:
      "Property accounting software dashboard showing rent roll, general ledger, bank reconciliation, and owner statements",
=======
    title: "Property Management Platform",
    category: "Property Management",
    meta: "Multi-Company",
    statusLabel: "Live Demo",
    badgeLabel: "Cloud Platform",
    image: "/images/top-selling/property-platform-dashboard.jpg",
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
    description:
      "Cloud-based residential, commercial, and rental property management software with overview, vacancy, and revenue dashboards.",
    tags: [
      "Overview & Vacancy",
      "Revenue Dashboards",
      "Buildings & Tenants",
      "Owners & Rent Collection",
    ],
    demoHref: "https://propety5.kiaansoftwaredemo.shop/",
  },
  {
<<<<<<< HEAD
    title: "Maintenance & Work Orders",
    category: "Vendor & Repairs",
    meta: "Live Tickets",
    statusLabel: "Mobile Ready",
    badgeLabel: "Work Orders",
    image: DOORLOOP_IMAGES.heroProperty,
    imageAlt:
      "Property maintenance management software with repair requests, work orders, and vendor dispatch",
=======
    title: "Rental & Tenant Management Software",
    category: "Leasing & Accounting",
    meta: "Portfolio Analytics",
    statusLabel: "Live Demo",
    badgeLabel: "Rental Suite",
    image: "/images/top-selling/rental-tenant-dashboard.png",
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
    description:
      "Multi-property rental and tenant management software covering leasing, rent & payments, accounting, owners, and maintenance.",
    tags: [
      "Properties & Leasing",
      "Tenants & Owners",
      "Rent & Accounting",
      "Maintenance & Reports",
    ],
<<<<<<< HEAD
    demoHref: "#enquiry",
  },
  {
    title: "Owner & Multi-Site Suite",
    category: "Portfolio Control",
    meta: "Unlimited Units",
    statusLabel: "Cloud SaaS",
    badgeLabel: "Source Code",
    image: DOORLOOP_IMAGES.aiProptech,
    imageAlt:
      "Multi-property management software and owner portal with portfolio statements and branded mobile apps",
    description:
      "Owner statements, multi-property dashboards, custom domain & branded mobile apps.",
    tags: [
      "Owner Statements",
      "Multi-Property",
      "Branded Apps",
      "100% Source Code",
    ],
    demoHref: "#enquiry",
=======
    demoHref: "https://kiaansoftwaredemo.shop/doorloop/login",
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
  },
];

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
    <section
      id="top"
      className="relative overflow-x-clip bg-gradient-to-b from-[#04141a] via-[#06242d] to-[#04161d] text-white pb-10 sm:pb-12"
    >
      {/* UPPER HERO BANNER WITH BACKGROUND IMAGE */}
      <div className="relative overflow-hidden border-b border-teal-400/20 py-3 sm:py-3.5 lg:py-4">
        <img
          src={DOORLOOP_IMAGES.heroProperty}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04141a]/95 via-[#06242d]/88 to-[#04141a]/78"
        />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-20">
          {/* Top Badge + Theme Toggle Row */}
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full dl-bg-gold-gradient px-3 py-0.5 text-[11px] font-extrabold text-slate-950 dl-shadow-gold-glow">
              <Sparkles className="h-3 w-3" />
              <span>Mega Property Software Offer</span>
            </div>

            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-teal-400/25 bg-teal-950/80 px-2.5 py-1 text-[11.5px] font-semibold text-teal-100 backdrop-blur-md transition-colors hover:border-emerald-400/50 hover:bg-teal-900/80 cursor-pointer"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun size={13} className="text-amber-400" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon size={13} className="text-emerald-300" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-6">
            {/* Left Copy Column */}
            <div className="min-w-0 lg:col-span-7">
              <h1 className="text-[clamp(1.35rem,2.35vw,1.95rem)] font-extrabold leading-[1.08] tracking-tight text-white">
                All-in-One Property Management Software{" "}
                <span className="dl-text-gold-gradient">with Source Code</span>
              </h1>

              <p className="mt-1.5 max-w-2xl text-[12.5px] leading-[1.45] text-teal-100/85 sm:text-[13.5px]">
                Launch your own cloud-based rental &amp; real estate management
                software for landlords, apartment owners, and property managers —
                with online rent collection, property CRM, accounting,
                maintenance &amp; 5 portals.
              </p>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {[
                  "Residential & Commercial",
                  "Landlords & Rental Businesses",
                  "Apartments & Multi-Property",
                  "Property Managers & Teams",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-teal-300/25 bg-teal-950/65 px-2.5 py-0.5 text-[10px] font-semibold text-teal-100/95"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <ul className="mt-2 grid grid-cols-1 gap-x-3 gap-y-0.5 sm:grid-cols-2 xl:grid-cols-3">
                {OFFER_HERO_POINTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 text-[11.5px] font-medium text-teal-50/95"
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
                    setDemoModal({
                      url: COMPANY.liveDemoUrl,
                      name: COMPANY.productName,
                    })
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg dl-bg-emerald-gradient px-4 py-1.5 text-[12.5px] font-extrabold text-white dl-shadow-emerald-glow transition hover:brightness-110 cursor-pointer"
                >
                  <PlayCircle className="h-3.5 w-3.5" />
<<<<<<< HEAD
                  <span>Free Live Demo</span>
                </a>
=======
                  <span>Live Demo</span>
                </button>
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68

                <a
                  href="#enquiry"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-400/50 bg-white/10 px-4 py-1.5 text-[12.5px] font-bold text-white backdrop-blur-md transition hover:border-amber-400 hover:bg-white/15"
                >
                  <span>Get This Offer Now</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Compact Property Dashboard Preview */}
            <div className="relative min-w-0 lg:col-span-5">
              <div className="mx-auto max-w-[460px] overflow-hidden rounded-xl border border-teal-300/30 bg-[#071c24] p-2 shadow-2xl lg:ml-auto lg:mr-0">
                <div className="mb-1.5 flex items-center justify-between border-b border-teal-400/15 pb-1.5 px-1">
                  <div className="flex items-center gap-2">
                    <img
                      src={COMPANY.logoPath}
                      alt={COMPANY.name}
                      className="h-4 w-4 rounded-full border border-amber-400/70 object-cover"
                    />
                    <span className="text-[11px] font-bold text-white">
                      Property Dashboard
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300">
                    EN / ES Ready
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <div className="rounded-lg border border-teal-400/15 bg-teal-950/70 p-1.5">
                    <p className="text-[9px] text-teal-200/75">Active Units</p>
                    <p className="text-[13px] font-extrabold text-white">
                      1,240
                    </p>
                  </div>
                  <div className="rounded-lg border border-teal-400/15 bg-teal-950/70 p-1.5">
                    <p className="text-[9px] text-teal-200/75">Occupancy</p>
                    <p className="text-[13px] font-extrabold text-emerald-300">
                      96.4%
                    </p>
                  </div>
                  <div className="rounded-lg border border-amber-400/25 bg-amber-500/10 p-1.5">
                    <p className="text-[9px] text-amber-200/85">Rent Ledger</p>
                    <p className="text-[13px] font-extrabold text-amber-300">
                      Auto-Sync
                    </p>
                  </div>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1">
                  {OFFER_PLATFORMS.map((plat) => {
                    const Icon = PLATFORM_ICON_MAP[plat.id] || Globe;
                    return (
                      <span
                        key={plat.id}
                        className="inline-flex flex-1 min-w-[76px] items-center justify-center gap-1 rounded-md border border-teal-300/20 bg-teal-950/75 px-1.5 py-1 text-[9.5px] font-semibold text-teal-100 whitespace-nowrap"
                      >
                        <Icon className="h-2.5 w-2.5 text-amber-400 shrink-0" />
                        {plat.label}
                      </span>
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
        {/* ================= FULL-WIDTH SPECIAL OFFER PRICE BANNER ================= */}
        <div id="special-offer" className="relative mt-4 w-full sm:mt-5 scroll-mt-24">
          <div className="relative flex w-full flex-col items-center justify-between gap-3 overflow-hidden rounded-2xl border border-amber-400/45 bg-[#04171e]/95 px-4 py-4 text-center shadow-2xl sm:flex-row sm:px-8 sm:py-5 sm:text-left">
            <div className="inline-flex shrink-0 -rotate-1 items-center gap-2 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-rose-600 px-4 py-2 text-white shadow-lg ring-1 ring-amber-300/50">
              <Sparkles className="h-4 w-4 text-amber-100" />
              <div className="flex items-baseline gap-1.5 leading-tight sm:block">
                <span className="text-[10.5px] font-black uppercase tracking-wider sm:block">
                  Special
                </span>
                <span className="text-[14.5px] font-black sm:block">
                  Offer
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-1 lg:flex-row lg:gap-5">
              <p className="text-[13px] font-bold uppercase tracking-wider text-teal-200 sm:text-[14px]">
                Affordable Property Management Software Pricing
              </p>
              <div className="text-[clamp(1.4rem,3.4vw,2rem)] font-black leading-none tracking-tight dl-text-gold-gradient">
                ₹15,000 – ₹25,000
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 text-[12.5px]">
              <span className="font-semibold text-teal-200/80">
                Actual Value:{" "}
                <span className="line-through decoration-rose-400 decoration-2 text-teal-100/70">
                  ₹50,000+
                </span>
              </span>
              <a
                href="#enquiry"
                className="rounded-full dl-bg-emerald-gradient px-3.5 py-1.5 text-[12px] font-extrabold text-white dl-shadow-emerald-glow transition hover:brightness-110"
              >
                Save Up to 70%
              </a>
            </div>
          </div>
        </div>

        {/* ================= FEATURED PROPERTY SOFTWARE CARDS — SIDE-SCROLL CAROUSEL ================= */}
        <div className="relative mt-5 w-full">
          <button
            type="button"
            onClick={() => scrollCards("left")}
            aria-label="Scroll property cards left"
            className="absolute -left-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-teal-400/35 bg-[#04141a]/90 p-2 text-white shadow-xl backdrop-blur-md transition hover:border-amber-400 hover:text-amber-300 sm:inline-flex cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollCards("right")}
            aria-label="Scroll property cards right"
            className="absolute -right-2 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-teal-400/35 bg-[#04141a]/90 p-2 text-white shadow-xl backdrop-blur-md transition hover:border-amber-400 hover:text-amber-300 sm:inline-flex cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            ref={cardsScrollRef}
            className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-1 scroll-smooth [scrollbar-width:thin]"
          >
            {FEATURED_DOORLOOP_CARDS.map((card) => (
              <div
                key={card.title}
                className="group relative flex w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-teal-400/25 bg-[#071c24]/95 p-3 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/60 sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]"
              >
                {/* Top Emerald-Gold Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-teal-400"
                />

                <div>
                  {/* Mini Browser-Framed Preview */}
                  <div className="overflow-hidden rounded-xl border border-teal-300/25 bg-[#04141a] shadow-md">
                    <div className="flex items-center justify-between border-b border-teal-400/15 bg-[#06242d] px-2.5 py-1">
                      <div className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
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
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#04141a]/85 to-transparent" />
                      <span className="absolute bottom-1.5 left-2 rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold text-slate-950 shadow">
                        {card.badgeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Title & Value Prop */}
                  <div className="mt-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-amber-300">
                        {card.category}
                      </span>
                      <span className="text-[9.5px] font-semibold text-teal-200/75">
                        {card.meta}
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-[15px] font-extrabold leading-snug tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-[1.4] text-teal-100/80">
                      {card.description}
                    </p>
                  </div>

                  {/* Compact Searchable Keyword Pills */}
                  <div className="mt-2 flex flex-wrap gap-1">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-teal-400/20 bg-teal-950/80 px-1.5 py-0.5 text-[10px] font-semibold text-teal-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="mt-2.5 flex items-center gap-2 border-t border-teal-400/20 pt-2.5">
                  {card.demoHref.startsWith("http") ? (
                    <button
                      type="button"
                      onClick={() =>
                        setDemoModal({
                          url: card.demoHref,
                          name: card.title,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg dl-bg-emerald-gradient px-3 py-1.5 text-[12px] font-extrabold text-white shadow transition hover:brightness-110 cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Live Demo</span>
                    </button>
                  ) : (
                    <a
                      href={card.demoHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg dl-bg-emerald-gradient px-3 py-1.5 text-[12px] font-extrabold text-white shadow transition hover:brightness-110"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href="#enquiry"
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-teal-400/30 bg-teal-950/80 px-2.5 py-1.5 text-[11.5px] font-bold text-teal-100 transition hover:border-amber-400"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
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

      <LiveDemoLeadModal
        open={Boolean(demoModal)}
        demoUrl={demoModal?.url ?? null}
        softwareName={demoModal?.name ?? COMPANY.productName}
        onClose={() => setDemoModal(null)}
      />
    </section>
  );
}
