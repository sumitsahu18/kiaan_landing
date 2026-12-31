"use client";

import { useRef, useState } from "react";
import { LiveDemoLeadModal } from "@/components/shared/LiveDemoLeadModal";
import {
  Code2,
  Rocket,
  Wrench,
  MonitorSmartphone,
  Globe,
  Headphones,
  Sparkles,
  Gift,
  ArrowRight,
  MessageCircle,
  Clock,
  Home,
  Youtube,
  ExternalLink,
  FileText,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getWhatsAppUrl } from "./company";

const WHAT_YOU_GET = [
  {
    icon: Code2,
    title: "Complete Source Code",
    subtitle: "With full ownership rights",
  },
  {
    icon: Rocket,
    title: "Deployment Support",
    subtitle: "Setup on your domain & server",
  },
  {
    icon: Wrench,
    title: "Basic Customization",
    subtitle: "Logo, brand colors & info",
  },
  {
    icon: MonitorSmartphone,
    title: "Multi-Platform Apps",
    subtitle: "Web + PWA + Android + iOS",
  },
  {
    icon: Globe,
    title: "Business Website",
    subtitle: "Branded website included",
  },
  {
    icon: Headphones,
    title: "Support & Guidance",
    subtitle: "Post-deployment assistance",
  },
];

export default function OfferSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [demoModal, setDemoModal] = useState<{
    open: boolean;
    url: string | null;
    name: string;
  }>({ open: false, url: null, name: "" });

  const openDemoModal = (url: string, name: string) => {
    setDemoModal({ open: true, url, name });
  };

  const scrollSlider = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth / (window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1);
    el.scrollBy({
      left: direction === "right" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="special-offer"
      className="py-10 lg:py-12 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--c-bg-section-alt)" }}
    >
      <div className="container-main space-y-10">
        {/* 1. SPECIAL OFFER PRICE BANNER */}
        <div className="relative w-full pt-3 sm:pt-0">
          {/* Angled Special Offer Ribbon */}
          <div className="sm:absolute sm:-left-3 sm:top-1/2 sm:-translate-y-1/2 z-20 mb-3 sm:mb-0 flex justify-center sm:block">
            <div className="inline-flex sm:flex flex-col items-center justify-center px-5 py-2 sm:px-6 sm:py-2.5 rounded-xl bg-gradient-to-br from-[#c9962b] via-[#e6b84c] to-[#b07e18] text-[#0b1222] shadow-[0_12px_28px_rgba(201,150,43,0.42)] -rotate-3 sm:-rotate-6 border border-[#fef08a]/60">
              <span className="c-font-display text-2xl sm:text-3xl leading-none tracking-wider">
                SPECIAL
              </span>
              <span className="c-font-display text-xl sm:text-2xl leading-none tracking-wider">
                OFFER
              </span>
            </div>
          </div>

          {/* Main Offer Card (Royal Blue + Dark Navy + Gold Theme) */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1222] via-[#111e38] to-[#0b1222] text-white border border-[#3b82f6]/35 shadow-[0_20px_50px_rgba(11,18,34,0.28)] px-6 py-5 sm:pl-36 sm:pr-10 sm:py-5 text-center">
            <div className="absolute inset-0 blueprint-grid-subtle pointer-events-none" />
            <div
              className="absolute -right-14 -top-14 w-60 h-60 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{ background: "radial-gradient(circle, #155dff 0%, transparent 70%)" }}
            />
            <div
              className="absolute -left-10 -bottom-14 w-52 h-52 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, #e6b84c 0%, transparent 70%)" }}
            />

            <div className="relative z-10">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-blue-300 mb-1">
                Complete Construction Software Package at Just
              </p>

              {/* Bold Price Range */}
              <div className="c-font-display text-4xl sm:text-5xl lg:text-[56px] leading-none tracking-wide bg-gradient-to-r from-[#fef08a] via-[#e6b84c] to-[#f59e0b] bg-clip-text text-transparent mb-2">
                ₹15,000 – ₹25,000
              </div>

              {/* Actual Value + Save Up to 70% */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
                <span className="text-sm sm:text-base text-slate-300 font-medium">
                  Actual Value:{" "}
                  <span className="line-through text-slate-400 font-semibold">₹50,000+</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#155dff] to-[#3b82f6] text-white shadow-md shadow-[#155dff]/30">
                  <Sparkles size={13} />
                  Save Up to 70%
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300/90 max-w-4xl mx-auto">
                Full Construction Management SaaS + Mobile-Ready Field Apps + Branded Website
                with Complete Source Code.
              </p>
            </div>
          </div>
        </div>

        {/* PROJECT DEMO CARDS: 4-Column Horizontal Carousel with Arrows */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollSlider("left")}
            aria-label="Previous software card"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border shadow-lg backdrop-blur-md transition-all cursor-pointer absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 bg-[#0b1222]/85 hover:bg-[#155dff] text-white border-white/20"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollSlider("right")}
            aria-label="Next software card"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full border shadow-lg backdrop-blur-md transition-all cursor-pointer absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 bg-[#0b1222]/85 hover:bg-[#155dff] text-white border-white/20"
          >
            <ChevronRight size={18} />
          </button>

          <div
            ref={sliderRef}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1"
          >
          <div className="saas-card group relative flex flex-col overflow-hidden shrink-0 snap-start w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#0b1222]"
              style={{ borderColor: "var(--c-border-subtle)" }}
            >
              <img
                src="/images/top-selling/facility-dashboard.png"
                alt="Kiaan Facility & Property Maintenance Management Software dashboard showing work orders, bookings, technicians, quotes, and maintenance categories"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              {/* Top Row: Category + Watch Video */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                    color: "var(--c-accent-blue)",
                  }}
                >
                  Facility &amp; Property Maintenance
                </span>

                <a
                  href="https://youtu.be/7lcNzVhZQQQ?si=Ya1g7aMpYBrQKZew"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[9.5px] font-bold uppercase tracking-wider transition-all shrink-0 hover:opacity-90"
                  style={{
                    backgroundColor: "var(--c-accent-gold-soft)",
                    borderColor: "var(--c-accent-gold)",
                    color: "var(--c-accent-gold)",
                  }}
                  title="Watch Video Walkthrough"
                >
                  <Youtube size={12} />
                  <span>Watch Video</span>
                </a>
              </div>

              {/* Icon + Title */}
              <div className="flex items-start gap-2.5 mb-2">
                <div className="module-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                  <Home size={16} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  Kiaan Facility &amp; Property Maintenance Management Software
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--c-text-secondary)" }}
              >
                Manage maintenance requests, work orders, resident bookings, technicians,
                quotations, inventory, financial performance, and service schedules through one
                centralized facility management platform.
              </p>

              {/* Key Features */}
              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Work Orders, Pipeline &amp; Online Booking Links</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Quote Photos, Staff, Inventory &amp; P&amp;L KPIs</span>
                </div>
              </div>

              <div className="mt-auto" />

              {/* Primary CTA */}
              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "https://society-maintenance-service.kiaansoftwaredemo.shop/login",
                    "Kiaan Facility & Property Maintenance Management Software"
                  )
                }
                className="c-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
              >
                <ExternalLink size={13} />
                VIEW LIVE DEMO
              </button>

              {/* Secondary Links */}
              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--c-border-subtle)" }}
              >
                <a
                  href="/documents/demo-docs/society-maintenance-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-accent-blue)" }}
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--c-border-strong)" }}
                />

                <a
                  href="/demo/"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  How It Works
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>

          {/* Software 1: Property Management Platform */}
          <div className="saas-card group relative flex flex-col overflow-hidden shrink-0 snap-start w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#0b1222]"
              style={{ borderColor: "var(--c-border-subtle)" }}
            >
              <img
                src="/images/top-selling/property-platform-dashboard.jpg"
                alt="Property Management Platform dashboard overview showing total properties, units, vacancy, revenue, buildings, tenants, owners, and collection metrics"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                    color: "var(--c-accent-blue)",
                  }}
                >
                  Property Management
                </span>
              </div>

              <div className="flex items-start gap-2.5 mb-2">
                <div className="module-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                  <Home size={16} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  Property Management Platform
                </h3>
              </div>

              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--c-text-secondary)" }}
              >
                Cloud-based residential, commercial, and rental property management software with
                multi-company dashboards, buildings, tenants, owners, overdue invoices, and
                collection tracking.
              </p>

              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Overview, Vacancy &amp; Revenue Dashboards</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Buildings, Tenants, Owners &amp; Rent Collection</span>
                </div>
              </div>

              <div className="mt-auto" />

              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "https://propety5.kiaansoftwaredemo.shop/",
                    "Property Management Platform"
                  )
                }
                className="c-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
              >
                <ExternalLink size={13} />
                VIEW LIVE DEMO
              </button>

              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--c-border-subtle)" }}
              >
                <a
                  href="/documents/demo-docs/cloud-property-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-accent-blue)" }}
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--c-border-strong)" }}
                />

                <a
                  href="#enquiry"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  Enquire Now
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>

          {/* Software 2: Real Estate Acquisition & Property Tracker */}
          <div className="saas-card group relative flex flex-col overflow-hidden shrink-0 snap-start w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#0b1222]"
              style={{ borderColor: "var(--c-border-subtle)" }}
            >
              <img
                src="/images/top-selling/property-tracker-dashboard.jpg"
                alt="Real Estate Acquisition & Property Tracker CRM dashboard showing realtor contacts, outreach, conversations, lead queue, deals pipeline, and reports"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                    color: "var(--c-accent-blue)",
                  }}
                >
                  Acquisition CRM &amp; Pipeline
                </span>
              </div>

              <div className="flex items-start gap-2.5 mb-2">
                <div className="module-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                  <Building2 size={16} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  Real Estate Acquisition &amp; Property Tracker
                </h3>
              </div>

              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--c-text-secondary)" }}
              >
                Real estate acquisition CRM and deal tracking software for managing realtor
                contacts, outreach conversations, lead queues, acquisition pipelines, and audit
                reports.
              </p>

              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Contacts, Outreach &amp; Conversations Inbox</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Priority Lead Queue, Deals &amp; Reports</span>
                </div>
              </div>

              <div className="mt-auto" />

              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "https://kiaansoftwaredemo.shop/propertytracker/",
                    "Real Estate Acquisition & Property Tracker"
                  )
                }
                className="c-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
              >
                <ExternalLink size={13} />
                VIEW LIVE DEMO
              </button>

              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--c-border-subtle)" }}
              >
                <a
                  href="/documents/demo-docs/property-tracker-portfolio-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-accent-blue)" }}
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--c-border-strong)" }}
                />

                <a
                  href="#enquiry"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  Enquire Now
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>

          {/* Software 3: Rental & Tenant Management Software */}
          <div className="saas-card group relative flex flex-col overflow-hidden shrink-0 snap-start w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#0b1222]"
              style={{ borderColor: "var(--c-border-subtle)" }}
            >
              <img
                src="/images/top-selling/rental-tenant-dashboard.png"
                alt="Rental & Tenant Management Software portfolio analytics dashboard showing properties, units, leasing, tenants, rent collection, accounting, and maintenance"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                    color: "var(--c-accent-blue)",
                  }}
                >
                  Leasing &amp; Accounting
                </span>
              </div>

              <div className="flex items-start gap-2.5 mb-2">
                <div className="module-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                  <Home size={16} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  Rental &amp; Tenant Management Software
                </h3>
              </div>

              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--c-text-secondary)" }}
              >
                Multi-property rental and tenant management software for landlords and managers
                covering leasing, rent &amp; payments, accounting, owners, maintenance, and
                portfolio analytics.
              </p>

              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Properties, Leasing, Tenants &amp; Owners</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Rent, Accounting, Maintenance &amp; Reports</span>
                </div>
              </div>

              <div className="mt-auto" />

              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "https://kiaansoftwaredemo.shop/doorloop/login",
                    "Rental & Tenant Management Software"
                  )
                }
                className="c-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
              >
                <ExternalLink size={13} />
                VIEW LIVE DEMO
              </button>

              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--c-border-subtle)" }}
              >
                <a
                  href="/documents/demo-docs/property-accounting-lease-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-accent-blue)" }}
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--c-border-strong)" }}
                />

                <a
                  href="#enquiry"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  Enquire Now
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>

          {/* Software 4: Real Estate Business Management Software */}
          <div className="saas-card group relative flex flex-col overflow-hidden shrink-0 snap-start w-full sm:w-[calc(50%-8px)] lg:w-[calc(25%-12px)]">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#0b1222]"
              style={{ borderColor: "var(--c-border-subtle)" }}
            >
              <img
                src="/images/top-selling/realestatex-dashboard.png"
                alt="Real Estate Business Management Software dashboard showing companies, buildings, tenants, owners, leases, documents, payments, and renewal alerts"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span
                  className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                    color: "var(--c-accent-blue)",
                  }}
                >
                  Real Estate Operations
                </span>
              </div>

              <div className="flex items-start gap-2.5 mb-2">
                <div className="module-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                  <Building2 size={16} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  Real Estate Business Management Software
                </h3>
              </div>

              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--c-text-secondary)" }}
              >
                Real estate business management software for managing companies, buildings,
                tenants, owners, leases, documents, payments, and upcoming lease expiration
                alerts.
              </p>

              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Companies, Buildings, Tenants &amp; Owners</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--c-accent-blue)" }}
                  />
                  <span className="truncate">Leases, Documents, Payments &amp; Alerts</span>
                </div>
              </div>

              <div className="mt-auto" />

              <button
                type="button"
                onClick={() =>
                  openDemoModal(
                    "https://kiaansoftwaredemo.shop/realestatex/login",
                    "Real Estate Business Management Software"
                  )
                }
                className="c-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
              >
                <ExternalLink size={13} />
                VIEW LIVE DEMO
              </button>

              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--c-border-subtle)" }}
              >
                <a
                  href="/documents/demo-docs/real-estate-marketplace-listing-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-accent-blue)" }}
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--c-border-strong)" }}
                />

                <a
                  href="#enquiry"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors hover:opacity-80"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  Enquire Now
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* 2. COMPACT "WHAT YOU WILL GET?" 6-TILE STRIP */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span
              className="h-[1px] w-10 sm:w-16"
              style={{ backgroundColor: "var(--c-border-strong)" }}
            />
            <h2
              className="c-font-display text-2xl sm:text-3xl tracking-wide text-center"
              style={{ color: "var(--c-text-primary)" }}
            >
              WHAT YOU WILL GET?
            </h2>
            <span
              className="h-[1px] w-10 sm:w-16"
              style={{ backgroundColor: "var(--c-border-strong)" }}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {WHAT_YOU_GET.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="saas-card p-4 text-center flex flex-col items-center justify-start"
              >
                <div className="module-icon-box !w-11 !h-11 !rounded-xl mb-3">
                  <Icon size={20} />
                </div>
                <h3
                  className="text-[13.5px] font-bold leading-snug mb-1"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-[11.5px] leading-snug"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. LIMITED TIME LAUNCH OFFER CTA BAR WITH GIFT BOX */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b1222] via-[#155dff] to-[#1d4ed8] text-white px-6 py-6 sm:px-8 sm:py-7 border border-[#3b82f6]/40 shadow-[0_18px_42px_rgba(21,93,255,0.28)]">
          <div className="absolute inset-0 blueprint-grid-subtle opacity-40 pointer-events-none" />
          <div
            className="absolute right-10 -bottom-16 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: "radial-gradient(circle, #e6b84c 0%, transparent 70%)" }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5">
            {/* Left: Gift Box Badge + Copy */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e6b84c] via-[#d4a238] to-[#b07e18] text-[#0b1222] border border-[#fef08a]/60 flex items-center justify-center shrink-0 shadow-[0_10px_25px_rgba(201,150,43,0.45)]">
                <Gift size={32} strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="c-font-display text-3xl sm:text-4xl leading-none tracking-wide mb-1.5">
                  LIMITED TIME LAUNCH OFFER!
                </h3>
                <p className="text-sm text-blue-100/95 max-w-xl leading-snug">
                  Own the complete Construction Management Software + Web, PWA, Android &amp;
                  iOS apps + Business Website at a fraction of the actual cost.
                </p>
                <div className="inline-flex items-center gap-1.5 mt-2 text-xs font-bold text-[#fde68a]">
                  <Clock size={13} />
                  <span>Offer Valid for a Limited Period Only!</span>
                </div>
              </div>
            </div>

            {/* Right: Get Started Now + WhatsApp */}
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-[#0b1222] hover:bg-blue-50 font-bold text-sm transition-all shadow-lg"
              >
                Get Started Now <ArrowRight size={16} />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hello Kiaan Technology, I want to claim the Limited Time Launch Offer (₹15,000 – ₹25,000) for your Construction Management Software."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-all shadow-lg"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
      <LiveDemoLeadModal
        open={demoModal.open}
        demoUrl={demoModal.url}
        softwareName={demoModal.name}
        onClose={() => setDemoModal((prev) => ({ ...prev, open: false }))}
      />
    </section>
  );
}
