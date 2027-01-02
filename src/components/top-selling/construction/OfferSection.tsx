"use client";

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
  HardHat,
  Building2,
  Briefcase,
  Compass,
  Users,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "./company";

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

const BUILT_FOR_AUDIENCES = [
  {
    icon: HardHat,
    title: "General & Civil Contractors",
    subtitle: "Control crews, tasks, RFIs & site logs online",
  },
  {
    icon: Building2,
    title: "Builders & Developers",
    subtitle: "Manage multiple projects from one dashboard",
  },
  {
    icon: Briefcase,
    title: "Small Construction Companies",
    subtitle: "Affordable cloud software built to scale",
  },
  {
    icon: Compass,
    title: "Site Engineers & Foremen",
    subtitle: "Mobile blueprints, GPS attendance & daily logs",
  },
  {
    icon: Users,
    title: "Construction Firms & PMs",
    subtitle: "Role-based access, approvals & PDF/Excel reports",
  },
];

export default function OfferSection() {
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
              style={{
                background: "radial-gradient(circle, #155dff 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute -left-10 -bottom-14 w-52 h-52 rounded-full blur-3xl opacity-20 pointer-events-none"
              style={{
                background: "radial-gradient(circle, #e6b84c 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-blue-300 mb-1">
                Affordable Construction Management Software Pricing
              </p>

              {/* Bold Price Range */}
              <div className="c-font-display text-4xl sm:text-5xl lg:text-[56px] leading-none tracking-wide bg-gradient-to-r from-[#fef08a] via-[#e6b84c] to-[#f59e0b] bg-clip-text text-transparent mb-2">
                ₹15,000 – ₹25,000
              </div>

              {/* Actual Value + Save Up to 70% */}
              <div className="flex flex-wrap items-center justify-center gap-3 mb-2">
                <span className="text-sm sm:text-base text-slate-300 font-medium">
                  Actual Value:{" "}
                  <span className="line-through text-slate-400 font-semibold">
                    ₹50,000+
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#155dff] to-[#3b82f6] text-white shadow-md shadow-[#155dff]/30">
                  <Sparkles size={13} />
                  Save Up to 70%
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300/90 max-w-4xl mx-auto">
                Buy All-in-One Construction Management SaaS + Mobile-Ready Field Apps +
                Branded Website with Complete Source Code.
              </p>
            </div>
          </div>
        </div>

        {/* 3. WHO IS IT BUILT FOR? AUDIENCE STRIP */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span
              className="h-[1px] w-10 sm:w-16"
              style={{ backgroundColor: "var(--c-border-strong)" }}
            />
            <h2
              className="c-font-display text-2xl sm:text-3xl tracking-wide text-center"
              style={{ color: "var(--c-text-primary)" }}
            >
              BUILT FOR CONTRACTORS, BUILDERS &amp; SITE TEAMS
            </h2>
            <span
              className="h-[1px] w-10 sm:w-16"
              style={{ backgroundColor: "var(--c-border-strong)" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {BUILT_FOR_AUDIENCES.map(({ icon: Icon, title, subtitle }) => (
              <div
                key={title}
                className="saas-card p-4 text-center flex flex-col items-center justify-start"
              >
                <div className="module-icon-box !w-10 !h-10 !rounded-xl mb-2.5">
                  <Icon size={18} />
                </div>
                <h3
                  className="text-[13px] font-bold leading-snug mb-1"
                  style={{ color: "var(--c-text-primary)" }}
                >
                  {title}
                </h3>
                <p
                  className="text-[11px] leading-snug"
                  style={{ color: "var(--c-text-muted)" }}
                >
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. COMPACT "WHAT YOU WILL GET?" 6-TILE STRIP */}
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

        {/* 5. LIMITED TIME LAUNCH OFFER CTA BAR WITH GIFT BOX */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0b1222] via-[#155dff] to-[#1d4ed8] text-white px-6 py-6 sm:px-8 sm:py-7 border border-[#3b82f6]/40 shadow-[0_18px_42px_rgba(21,93,255,0.28)]">
          <div className="absolute inset-0 blueprint-grid-subtle opacity-40 pointer-events-none" />
          <div
            className="absolute right-10 -bottom-16 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{
              background: "radial-gradient(circle, #e6b84c 0%, transparent 70%)",
            }}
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
                  Own this all-in-one Construction Management Software with Web, PWA,
                  Android &amp; iOS apps plus a branded website at a fraction of the
                  actual cost.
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
    </section>
  );
}
