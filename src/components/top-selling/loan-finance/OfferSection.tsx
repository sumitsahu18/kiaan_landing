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
  Layers,
  FileText,
  ShieldCheck,
  BarChart3,
  RefreshCw,
  Database,
  Landmark,
  ExternalLink,
} from "lucide-react";
import { CORE_FEATURES } from "./platformData";
import { getWhatsAppUrl } from "./company";

const WHAT_YOU_GET = [
  { icon: Code2, title: "Complete Source Code", subtitle: "With full ownership rights" },
  { icon: Rocket, title: "Deployment Support", subtitle: "Setup on your domain & server" },
  { icon: Wrench, title: "Brand Customization", subtitle: "Logo, brand colors & info" },
  { icon: MonitorSmartphone, title: "Responsive Web App", subtitle: "Desktop, tablet & mobile" },
  { icon: Globe, title: "Business Website", subtitle: "Branded website included" },
  { icon: Headphones, title: "Support & Guidance", subtitle: "Post-deployment assistance" },
];

const FEATURE_ICONS = [Layers, FileText, ShieldCheck, RefreshCw, BarChart3, Database];

const DEMO_CARDS = [
  {
    badge: "Loan & Credit SaaS",
    title: "Loan & Credit Management Software",
    desc: "Digital personal loan origination and credit line platform with instant credit limit assessment, e-KYC, EMI schedules, and automated disbursals.",
    bullets: ["Instant Credit Limits & e-KYC", "Flexible EMI & Automated Disbursals"],
    demoUrl: "https://loan-credit-management.kiaansoftwaredemo.shop",
    docUrl: "/documents/demo-docs/intelligent-loan-management.docx",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=900&auto=format&fit=crop",
    alt: "Loan and Credit Management Software analytics dashboard preview",
  },
  {
    badge: "Fintech & Banking",
    title: "AI-Powered Banking Management Software",
    desc: "Digital banking and fintech operating platform featuring fraud detection, multi-currency treasury reconciliation, smart KYC, and ledger intelligence.",
    bullets: ["Fraud Detection & Smart KYC", "Multi-Currency Reconciliation"],
    demoUrl: "https://ai-banking.kiaansoftwaredemo.shop",
    docUrl: "/documents/demo-docs/loan-credit-management.docx",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=900&auto=format&fit=crop",
    alt: "AI-Powered Banking Management Software dashboard preview",
  },
  {
    badge: "NBFC & Microfinance",
    title: "Loan Management Software",
    desc: "End-to-end loan origination, underwriting, disbursement, and collection management platform for NBFCs, microfinance, and lending institutions.",
    bullets: ["Loan Origination & Underwriting", "EMI Scheduler & Collection Tracking"],
    demoUrl: "http://loanfistdemo.kiaansoftware.com",
    docUrl: "/documents/demo-docs/intelligent-loan-management.docx",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=900&auto=format&fit=crop",
    alt: "Loan Management Software workflow and EMI tracking preview",
  },
  {
    badge: "Finance & Accounting",
    title: "Accounting Management Software",
    desc: "GST-compliant double-entry accounting software with automated invoicing, bank reconciliation, and multi-branch financial reporting.",
    bullets: ["GST Invoicing & Double-Entry Ledger", "Bank Reconciliation & Reports"],
    demoUrl: "https://accounting-new.kiaansoftwaredemo.shop",
    docUrl: "/documents/demo-docs/accounting-management-software.docx",
    img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=900&auto=format&fit=crop",
    alt: "Accounting Management Software financial reporting preview",
  },
];

export default function OfferSection() {
  return (
    <section
      id="special-offer"
      className="py-8 lg:py-10 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--lf-bg-section-alt)" }}
    >
      <div className="lf-container space-y-8">
        {/* 1. Contained Special Offer Price Banner (Emerald + Deep Slate + Gold) */}
        <div className="relative w-full">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061412] via-[#0d2b24] to-[#061412] text-white border border-emerald-400/30 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_18px_40px_rgba(6,20,18,0.28)]">
            <div className="absolute inset-0 lf-grid-pattern opacity-40 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <span className="inline-flex -rotate-2 items-center gap-1.5 px-3.5 py-1 rounded-lg bg-amber-500 text-[#061412] lf-font-display text-xs font-bold uppercase tracking-wider shrink-0">
                  <Sparkles size={13} />
                  Special Offer
                </span>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-emerald-100 text-center lg:text-left">
                  Affordable Loan Management Software Pricing
                </p>
              </div>

              <div className="lf-font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-amber-400 leading-none">
                ₹15,000 – ₹25,000
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
                <span className="text-xs sm:text-sm text-emerald-100/70">
                  Actual Value: <span className="line-through font-semibold">₹50,000+</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                  Save Up to 70%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 1B. 4 Compact Loan & Finance Software Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_CARDS.map((card) => (
            <div key={card.title} className="lf-card group relative flex flex-col overflow-hidden">
              <div
                className="relative w-full h-32 overflow-hidden border-b bg-[#061412]"
                style={{ borderColor: "var(--lf-border-subtle)" }}
              >
                <img
                  src={card.img}
                  alt={card.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-1 p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border truncate"
                    style={{
                      backgroundColor: "var(--lf-accent-soft)",
                      borderColor: "var(--lf-accent-border)",
                      color: "var(--lf-accent)",
                    }}
                  >
                    {card.badge}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 mb-2">
                  <div className="lf-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                    <Landmark size={14} />
                  </div>
                  <h3
                    className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                    style={{ color: "var(--lf-text-primary)" }}
                  >
                    {card.title}
                  </h3>
                </div>

                <p
                  className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                  style={{ color: "var(--lf-text-secondary)" }}
                >
                  {card.desc}
                </p>

                <div className="flex flex-col gap-1 mb-3">
                  {card.bullets.map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-1.5 text-[10.5px] font-medium"
                      style={{ color: "var(--lf-text-secondary)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--lf-accent)" }}
                      />
                      <span className="truncate">{b}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto" />

                <a
                  href={card.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lf-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
                >
                  <ExternalLink size={12} />
                  VIEW LIVE DEMO
                </a>

                <div
                  className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                  style={{ borderColor: "var(--lf-border-subtle)" }}
                >
                  <a
                    href={card.docUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                    style={{ color: "var(--lf-accent)" }}
                  >
                    <FileText size={11} />
                    Overview
                    <ArrowRight size={10} />
                  </a>

                  <div
                    className="w-px h-3"
                    style={{ backgroundColor: "var(--lf-border-strong)" }}
                  />

                  <a
                    href="#enquiry"
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                    style={{ color: "var(--lf-text-muted)" }}
                  >
                    Enquire Now
                    <ArrowRight size={10} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Verified Core Platform Features */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--lf-border-strong)" }} />
            <h2
              className="lf-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--lf-text-primary)" }}
            >
              Core Verified Capabilities
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--lf-border-strong)" }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div key={feat.title} className="lf-card p-5 flex items-start gap-3.5">
                  <div className="lf-icon-box shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3
                      className="text-sm sm:text-[15px] font-bold mb-1"
                      style={{ color: "var(--lf-text-primary)" }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--lf-text-secondary)" }}
                    >
                      {feat.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. What You Will Get? */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--lf-border-strong)" }} />
            <h2
              className="lf-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--lf-text-primary)" }}
            >
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--lf-border-strong)" }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {WHAT_YOU_GET.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="lf-card p-4 text-center flex flex-col items-center">
                <div className="lf-icon-box !w-10 !h-10 !rounded-xl mb-2.5">
                  <Icon size={18} />
                </div>
                <h3
                  className="text-xs sm:text-[13px] font-bold leading-snug mb-1"
                  style={{ color: "var(--lf-text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-[11px] leading-snug" style={{ color: "var(--lf-text-muted)" }}>
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Launch Offer CTA Bar */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#061412] via-[#047857] to-[#059669] text-white px-6 py-5 sm:px-8 sm:py-6 border border-emerald-400/35 shadow-[0_18px_40px_rgba(5,150,105,0.22)]">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 text-[#061412] flex items-center justify-center shrink-0 shadow-lg">
                <Gift size={28} strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="lf-font-display text-2xl sm:text-3xl font-bold leading-none mb-1">
                  Limited Time Launch Offer
                </h3>
                <p className="text-xs sm:text-sm text-emerald-50/90 max-w-xl leading-snug">
                  Own the complete Loan &amp; Finance Management Software with 7 role portals,
                  automated PDF generation, and branded deployment.
                </p>
                <div className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-bold text-amber-300">
                  <Clock size={13} />
                  <span>Offer valid for a limited period only.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#061412] hover:bg-emerald-50 font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                Get Started Now <ArrowRight size={15} />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hello Kiaan Technology, I want to claim the Launch Offer for your Loan & Finance Management Software."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
