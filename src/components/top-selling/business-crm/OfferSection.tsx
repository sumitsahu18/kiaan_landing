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
  Briefcase,
  FolderKanban,
  Receipt,
  Users,
  ShieldCheck,
  Building2,
  FileText,
  ExternalLink,
} from "lucide-react";
import { CORE_FEATURES, DEMO_CARDS } from "./platformData";
import { getWhatsAppUrl } from "./company";

const WHAT_YOU_GET = [
  { icon: Code2, title: "Complete Source Code", subtitle: "With full ownership rights" },
  { icon: Rocket, title: "Deployment Support", subtitle: "Setup on your domain & server" },
  { icon: Wrench, title: "Brand Customization", subtitle: "Logo, brand colors & info" },
  { icon: MonitorSmartphone, title: "Responsive Web App", subtitle: "Desktop, tablet & mobile" },
  { icon: Globe, title: "Business Website", subtitle: "Branded website included" },
  { icon: Headphones, title: "Support & Guidance", subtitle: "Post-deployment assistance" },
];

const FEATURE_ICONS = [Briefcase, FolderKanban, Receipt, Users, ShieldCheck, Building2];

export default function OfferSection() {
  return (
    <section
      id="special-offer"
      className="py-8 lg:py-10 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--cm-bg-section-alt)" }}
    >
      <div className="cm-container space-y-8">
        {/* 1. Contained Special Offer Price Banner */}
        <div className="relative w-full">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#051316] via-[#113d42] to-[#051316] text-white border border-teal-400/35 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_18px_40px_rgba(5,19,22,0.28)]">
            <div className="absolute inset-0 cm-grid-pattern opacity-45 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <span className="inline-flex -rotate-2 items-center gap-1.5 px-3.5 py-1 rounded-lg bg-amber-400 text-[#051316] cm-font-display text-xs font-bold uppercase tracking-wider shrink-0">
                  <Sparkles size={13} />
                  Special Offer
                </span>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-teal-100 text-center lg:text-left">
                  Complete Business CRM Software Package at Just
                </p>
              </div>

              <div className="cm-font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-amber-300 leading-none">
                ₹15,000 – ₹25,000
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
                <span className="text-xs sm:text-sm text-teal-100/70">
                  Actual Value: <span className="line-through font-semibold">₹50,000+</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-500/25 border border-teal-400/40 text-teal-200 text-xs font-bold">
                  Save Up to 70%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 1B. 4 Compact Business CRM Cards (Dummy images + plain Live Demo buttons) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEMO_CARDS.map((card) => (
            <div key={card.title} className="cm-card group relative flex flex-col overflow-hidden">
              <div
                className="relative w-full h-32 overflow-hidden border-b bg-[#051316]"
                style={{ borderColor: "var(--cm-border-subtle)" }}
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
                      backgroundColor: "var(--cm-accent-soft)",
                      borderColor: "var(--cm-accent-border)",
                      color: "var(--cm-accent)",
                    }}
                  >
                    {card.badge}
                  </span>
                </div>

                <div className="flex items-start gap-2.5 mb-2">
                  <div className="cm-icon-box !w-7 !h-7 !rounded-lg shrink-0 mt-0.5">
                    <Briefcase size={14} />
                  </div>
                  <h3
                    className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                    style={{ color: "var(--cm-text-primary)" }}
                  >
                    {card.title}
                  </h3>
                </div>

                <p
                  className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                  style={{ color: "var(--cm-text-secondary)" }}
                >
                  {card.desc}
                </p>

                <div className="flex flex-col gap-1 mb-3">
                  {card.bullets.map((b) => (
                    <div
                      key={b}
                      className="flex items-center gap-1.5 text-[10.5px] font-medium"
                      style={{ color: "var(--cm-text-secondary)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: "var(--cm-accent)" }}
                      />
                      <span className="truncate">{b}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto" />

                <button
                  type="button"
                  className="cm-btn-primary w-full !py-2 !px-3 text-[10.5px] uppercase tracking-wider"
                >
                  <ExternalLink size={12} />
                  VIEW LIVE DEMO
                </button>

                <div
                  className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                  style={{ borderColor: "var(--cm-border-subtle)" }}
                >
                  <a
                    href="#workflow"
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                    style={{ color: "var(--cm-accent)" }}
                  >
                    <FileText size={11} />
                    Overview
                    <ArrowRight size={10} />
                  </a>

                  <div
                    className="w-px h-3"
                    style={{ backgroundColor: "var(--cm-border-strong)" }}
                  />

                  <a
                    href="#enquiry"
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                    style={{ color: "var(--cm-text-muted)" }}
                  >
                    Enquire Now
                    <ArrowRight size={10} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Verified Core Capabilities */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--cm-border-strong)" }} />
            <h2
              className="cm-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--cm-text-primary)" }}
            >
              Core Verified Capabilities
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--cm-border-strong)" }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div key={feat.title} className="cm-card p-5 flex items-start gap-3.5">
                  <div className="cm-icon-box shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3
                      className="text-sm sm:text-[15px] font-bold mb-1"
                      style={{ color: "var(--cm-text-primary)" }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--cm-text-secondary)" }}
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
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--cm-border-strong)" }} />
            <h2
              className="cm-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--cm-text-primary)" }}
            >
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--cm-border-strong)" }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {WHAT_YOU_GET.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="cm-card p-4 text-center flex flex-col items-center">
                <div className="cm-icon-box !w-10 !h-10 !rounded-xl mb-2.5">
                  <Icon size={18} />
                </div>
                <h3
                  className="text-xs sm:text-[13px] font-bold leading-snug mb-1"
                  style={{ color: "var(--cm-text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-[11px] leading-snug" style={{ color: "var(--cm-text-muted)" }}>
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Launch Offer CTA Bar */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#051316] via-[#0f766e] to-[#0d9488] text-white px-6 py-5 sm:px-8 sm:py-6 border border-teal-400/35 shadow-[0_18px_40px_rgba(13,148,136,0.25)]">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-amber-400 text-[#051316] flex items-center justify-center shrink-0 shadow-lg">
                <Gift size={28} strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="cm-font-display text-2xl sm:text-3xl font-bold leading-none mb-1">
                  Limited Time Launch Offer
                </h3>
                <p className="text-xs sm:text-sm text-teal-50/90 max-w-xl leading-snug">
                  Own the complete Business CRM Software with leads, projects, invoices, contracts,
                  HR operations, client portal, and multi-tenant SaaS controls.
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
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#051316] hover:bg-teal-50 font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                Get Started Now <ArrowRight size={15} />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hello Kiaan Technology, I want to claim the Launch Offer for your Business CRM Software."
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
