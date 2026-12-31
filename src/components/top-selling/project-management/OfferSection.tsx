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
  FolderKanban,
  ClipboardList,
  FileText,
  Receipt,
  Users,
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

const FEATURE_ICONS = [FolderKanban, ClipboardList, FileText, Receipt, Clock, Users];

export default function OfferSection() {
  return (
    <section
      id="special-offer"
      className="py-8 lg:py-10 transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--pm-bg-section-alt)" }}
    >
      <div className="pm-container space-y-8">
        {/* 1. Contained Special Offer Price Banner */}
        <div className="relative w-full">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#12100d] via-[#2f2314] to-[#12100d] text-white border border-amber-400/35 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_18px_40px_rgba(18,16,13,0.28)]">
            <div className="absolute inset-0 pm-grid-pattern opacity-45 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <span className="inline-flex -rotate-2 items-center gap-1.5 px-3.5 py-1 rounded-lg bg-amber-400 text-[#12100d] pm-font-display text-xs font-bold uppercase tracking-wider shrink-0">
                  <Sparkles size={13} />
                  Special Offer
                </span>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-amber-100 text-center lg:text-left">
                  Affordable Project Management Software Pricing
                </p>
              </div>

              <div className="pm-font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-amber-300 leading-none">
                ₹15,000 – ₹25,000
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
                <span className="text-xs sm:text-sm text-amber-100/70">
                  Actual Value: <span className="line-through font-semibold">₹50,000+</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
                  Save Up to 70%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Verified Core Capabilities */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--pm-border-strong)" }} />
            <h2
              className="pm-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--pm-text-primary)" }}
            >
              Core Verified Capabilities
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--pm-border-strong)" }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_FEATURES.map((feat, idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <div key={feat.title} className="pm-card p-5 flex items-start gap-3.5">
                  <div className="pm-icon-box shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3
                      className="text-sm sm:text-[15px] font-bold mb-1"
                      style={{ color: "var(--pm-text-primary)" }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--pm-text-secondary)" }}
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
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--pm-border-strong)" }} />
            <h2
              className="pm-font-display text-xl sm:text-2xl font-bold tracking-tight text-center"
              style={{ color: "var(--pm-text-primary)" }}
            >
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-16" style={{ backgroundColor: "var(--pm-border-strong)" }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {WHAT_YOU_GET.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="pm-card p-4 text-center flex flex-col items-center">
                <div className="pm-icon-box !w-10 !h-10 !rounded-xl mb-2.5">
                  <Icon size={18} />
                </div>
                <h3
                  className="text-xs sm:text-[13px] font-bold leading-snug mb-1"
                  style={{ color: "var(--pm-text-primary)" }}
                >
                  {title}
                </h3>
                <p className="text-[11px] leading-snug" style={{ color: "var(--pm-text-muted)" }}>
                  {subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Launch Offer CTA Bar */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#12100d] via-[#92400e] to-[#d97706] text-white px-6 py-5 sm:px-8 sm:py-6 border border-amber-400/35 shadow-[0_18px_40px_rgba(217,119,6,0.22)]">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-white text-[#12100d] flex items-center justify-center shrink-0 shadow-lg">
                <Gift size={28} strokeWidth={2.2} />
              </div>
              <div>
                <h3 className="pm-font-display text-2xl sm:text-3xl font-bold leading-none mb-1">
                  Limited Time Launch Offer
                </h3>
                <p className="text-xs sm:text-sm text-amber-50/95 max-w-xl leading-snug">
                  Own the complete Project Management Software with Job Tracker, Cost Estimates,
                  POs, Invoicing, Designer &amp; Production panels, and Timesheets.
                </p>
                <div className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-bold text-amber-200">
                  <Clock size={13} />
                  <span>Offer valid for a limited period only.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#12100d] hover:bg-amber-50 font-bold text-xs sm:text-sm transition-all shadow-md"
              >
                Get Started Now <ArrowRight size={15} />
              </a>
              <a
                href={getWhatsAppUrl(
                  "Hello Kiaan Technology, I want to claim the Launch Offer for your Project Management Software."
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
