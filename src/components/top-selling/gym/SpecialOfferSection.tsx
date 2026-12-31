import {
  Code2,
  Rocket,
  Wrench,
  Smartphone,
  Globe,
  Headphones,
  Gift,
  ArrowRight,
  MessageCircle,
  Clock,
  Sparkles,
<<<<<<< HEAD
  Dumbbell,
  ExternalLink,
  FileText,
  Users,
  Repeat,
  BarChart2,
  Building2,
=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
  type LucideIcon,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "./siteConfig";

interface Deliverable {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

const gymCoreModules: Array<{
  badge: string;
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
}> = [
  {
    badge: "Membership Suite",
    icon: Users,
    title: "Gym Membership & Plan Management",
    description:
      "Onboard gym members, track active, expiring, and PT plans, assign tiered workout plans, and export filtered member databases to CSV.",
    bullets: [
      "Member Onboarding & Database Roster",
      "Active, Expiring & PT Plan Tracking",
    ],
  },
  {
    badge: "Billing & Renewals",
    icon: Repeat,
    title: "Automated Gym Billing & Dunning",
    description:
      "Manage recurring billing schedules with pause/resume/cancel controls, UPI QR, Cash & Card payments, and Email/SMS renewal reminders.",
    bullets: [
      "Recurring Invoices & Batch Processing",
      "Auto-Dunning Engine & Payment Tracking",
    ],
  },
  {
    badge: "Revenue & Branches",
    icon: BarChart2,
    title: "Multi-Branch Revenue & Reports",
    description:
      "Track live MRR, renewals, and churn across single gyms or multi-branch chains with multi-currency billing (INR, USD, EUR, GBP, CAD, AUD).",
    bullets: [
      "Owner Admin & Super Admin Control Plane",
      "CSV & PDF/Print Financial Reports",
    ],
  },
];

const gymAudiences: Array<{
  icon: LucideIcon;
  title: string;
  subtitle: string;
}> = [
  { icon: Dumbbell, title: "Gym Owners & Small Gyms", subtitle: "Simple billing & member rosters" },
  { icon: Building2, title: "Fitness Centers & Clubs", subtitle: "Recurring plans & instant invoices" },
  { icon: Users, title: "Fitness Studios", subtitle: "Tiered workout & PT plan tracking" },
  { icon: BarChart2, title: "Multi-Branch Gym Chains", subtitle: "Multi-tenant SaaS & multi-currency" },
];

const deliverables: Deliverable[] = [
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
    subtitle: "Logo, brand, colors & info",
  },
  {
    icon: Smartphone,
    title: "Multi-Platform Apps",
    subtitle: "Web + PWA + Android + iOS",
  },
  {
    icon: Globe,
    title: "Business Website",
    subtitle: "Professional website included",
  },
  {
    icon: Headphones,
    title: "Support & Guidance",
    subtitle: "Post-deployment assistance",
  },
];

export default function SpecialOfferSection() {
  const offerWhatsAppUrl = getWhatsAppUrl(
    `Hello ${siteConfig.companyName}, I want to claim the Special Launch Offer (₹15,000 – ₹25,000) for ${siteConfig.productName} with complete source code, apps, and website.`
  );

  return (
    <section
      id="special-offer"
      className="relative py-6 lg:py-8 overflow-hidden scroll-mt-24"
      style={{ backgroundColor: "var(--g-bg-offer)" }}
    >
      {/* 1. Contained, Compact-Height Special Offer Price Banner */}
      <div className="g-section-container relative z-10 mb-6">
        <div
          className="w-full rounded-2xl border border-[#FF4D1C]/30 bg-gradient-to-r from-[#090A0D] via-[#24100B] to-[#090A0D] text-white"
          style={{ boxShadow: "var(--g-shadow-offer-bar)" }}
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-6">
              {/* Left: Angled Ribbon + Title */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <div
                  className="inline-flex -rotate-2 items-center gap-1.5 px-3.5 py-1 rounded-lg bg-[#FF4D1C] text-white g-font-display text-xs font-bold uppercase tracking-wider shrink-0"
                  style={{ boxShadow: "var(--g-shadow-ember-glow)" }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Special Offer</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-stone-200 text-center lg:text-left">
                  Affordable Gym Management Software Pricing
                </p>
              </div>

              {/* Center: Bold Price */}
              <div className="flex items-center justify-center">
                <span className="g-font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-amber-400 leading-none">
                  ₹15,000 – ₹25,000
                </span>
              </div>

              {/* Right: Actual Value + Save Badge */}
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
                <span className="text-xs sm:text-sm text-stone-400">
                  Actual Value:{" "}
                  <span className="line-through text-stone-300 font-semibold">₹50,000+</span>
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FF4D1C]/20 border border-[#FF4D1C]/50 text-[#FF6E42] text-xs font-bold tracking-wide">
                  Save Up to 70%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="g-section-container relative z-10 space-y-6">
<<<<<<< HEAD
        {/* PROJECT DEMO CARD: Gym & Fitness Management Software */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="g-deliverable-card group relative flex flex-col rounded-2xl overflow-hidden">
            {/* Actual Software Dashboard Preview */}
            <div
              className="relative w-full h-32 overflow-hidden border-b bg-[#090A0D]"
              style={{ borderColor: "var(--g-text-divider)" }}
            >
              <img
                src="/images/top-selling/gym-dashboard.jpg"
                alt="Gym & Fitness Management Software dashboard showing members, memberships, payments, reminders, reports, subscription, and revenue collections overview"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col flex-1 p-3.5 sm:p-4">
              {/* Category Badge */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-[#FF4D1C]/40 bg-[#FF4D1C]/15 text-[#FF6E42] truncate">
                  Gym &amp; Fitness SaaS
                </span>
              </div>

              {/* Icon + Title */}
              <div className="flex items-start gap-2.5 mb-2">
                <div className="g-deliverable-icon !w-7 !h-7 !rounded-lg shrink-0 mt-0.5 flex items-center justify-center">
                  <Dumbbell size={14} />
                </div>
                <h3
                  className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight line-clamp-2"
                  style={{ color: "var(--g-text-primary)" }}
                >
                  Gym &amp; Fitness Management Software
                </h3>
              </div>

              {/* Description */}
              <p
                className="text-[11.5px] leading-snug line-clamp-2 mb-2.5"
                style={{ color: "var(--g-text-muted)" }}
              >
                Manage gym members, active memberships, payments, pending dues, automated
                reminders, subscriptions, and revenue reports from one centralized dashboard.
              </p>

              {/* Verified Key Features */}
              <div className="flex flex-col gap-1 mb-3">
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--g-text-muted)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#FF4D1C]" />
                  <span className="truncate">Members, Memberships &amp; Subscriptions</span>
                </div>
                <div
                  className="flex items-center gap-1.5 text-[10.5px] font-medium"
                  style={{ color: "var(--g-text-muted)" }}
                >
                  <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#FF4D1C]" />
                  <span className="truncate">Payments, Reminders &amp; Revenue Reports</span>
                </div>
              </div>

              <div className="mt-auto" />

              {/* Primary CTA */}
              <a
                href="https://kiaansoftwaredemo.shop/gym/dashboard"
                target="_blank"
                rel="noopener noreferrer"
                className="g-btn-ember w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-[10.5px] font-bold uppercase tracking-wider"
              >
                <ExternalLink size={12} />
                VIEW LIVE DEMO
              </a>

              {/* Secondary Links */}
              <div
                className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                style={{ borderColor: "var(--g-text-divider)" }}
              >
                <a
                  href="/documents/demo-docs/gym-fitness-club-management-software.docx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#FF6E42] hover:opacity-80 transition-opacity"
                >
                  <FileText size={11} />
                  Overview
                  <ArrowRight size={10} />
                </a>

                <div
                  className="w-px h-3"
                  style={{ backgroundColor: "var(--g-text-divider)" }}
                />

                <a
                  href="#contact"
                  className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                  style={{ color: "var(--g-text-muted)" }}
                >
                  Enquire Now
                  <ArrowRight size={10} />
                </a>
              </div>
            </div>
          </div>

          {gymCoreModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className="g-deliverable-card group relative flex flex-col rounded-2xl overflow-hidden"
              >
                {/* Branded Ember Header */}
                <div
                  className="relative w-full h-32 overflow-hidden border-b bg-gradient-to-br from-[#090A0D] via-[#24100B] to-[#FF4D1C]/35 flex items-center justify-between px-4"
                  style={{ borderColor: "var(--g-text-divider)" }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FF4D1C]/20 border border-[#FF4D1C]/50 text-[#FF6E42] flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/10 text-amber-300 border border-white/15 backdrop-blur-sm">
                    {mod.badge}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-3.5 sm:p-4">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-[#FF4D1C]/40 bg-[#FF4D1C]/15 text-[#FF6E42] truncate">
                      {mod.badge}
                    </span>
                  </div>

                  <h3
                    className="font-sans font-bold text-[13.5px] sm:text-[14px] leading-snug tracking-tight mb-2"
                    style={{ color: "var(--g-text-primary)" }}
                  >
                    {mod.title}
                  </h3>

                  <p
                    className="text-[11.5px] leading-snug mb-2.5"
                    style={{ color: "var(--g-text-muted)" }}
                  >
                    {mod.description}
                  </p>

                  <div className="flex flex-col gap-1 mb-3">
                    {mod.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="flex items-center gap-1.5 text-[10.5px] font-medium"
                        style={{ color: "var(--g-text-muted)" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-[#FF4D1C]" />
                        <span className="truncate">{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto" />

                  <a
                    href={siteConfig.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="g-btn-ember w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-[10.5px] font-bold uppercase tracking-wider"
                  >
                    <ExternalLink size={12} />
                    Try Free Live Demo
                  </a>

                  <div
                    className="flex items-center justify-center gap-2.5 sm:gap-3 mt-2.5 pt-2.5 border-t"
                    style={{ borderColor: "var(--g-text-divider)" }}
                  >
                    <a
                      href="#workflow"
                      className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#FF6E42] hover:opacity-80 transition-opacity"
                    >
                      How It Works
                      <ArrowRight size={10} />
                    </a>
                    <div
                      className="w-px h-3"
                      style={{ backgroundColor: "var(--g-text-divider)" }}
                    />
                    <a
                      href="#contact"
                      className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider hover:opacity-80 transition-opacity"
                      style={{ color: "var(--g-text-muted)" }}
                    >
                      Enquire Now
                      <ArrowRight size={10} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Built For Audience Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {gymAudiences.map((aud) => {
            const Icon = aud.icon;
            return (
              <div
                key={aud.title}
                className="g-deliverable-card px-4 py-3.5 rounded-xl flex items-center gap-3"
              >
                <div className="g-deliverable-icon w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3
                    className="text-xs sm:text-[13px] font-bold leading-snug truncate"
                    style={{ color: "var(--g-text-primary)" }}
                  >
                    {aud.title}
                  </h3>
                  <p
                    className="text-[11px] leading-snug truncate"
                    style={{ color: "var(--g-text-muted)" }}
                  >
                    {aud.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

=======
>>>>>>> 55e495e126a35a01516cc1a48f7a672ce2308c68
        {/* 2. Compact "What You Will Get?" 6-Tile Strip */}
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span
              className="h-px w-10 sm:w-16"
              style={{ backgroundColor: "var(--g-text-divider)" }}
            />
            <h2
              className="g-font-display text-lg sm:text-xl font-bold tracking-tight"
              style={{ color: "var(--g-text-primary)" }}
            >
              What You Will Get?
            </h2>
            <span
              className="h-px w-10 sm:w-16"
              style={{ backgroundColor: "var(--g-text-divider)" }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {deliverables.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="g-deliverable-card p-4 rounded-xl text-center flex flex-col items-center"
                >
                  <div className="g-deliverable-icon w-10 h-10 rounded-xl flex items-center justify-center mb-2.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3
                    className="text-xs sm:text-sm font-bold leading-snug"
                    style={{ color: "var(--g-text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[11px] mt-1 leading-snug"
                    style={{ color: "var(--g-text-muted)" }}
                  >
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Limited Time Launch Offer CTA Bar */}
        <div
          className="relative rounded-2xl overflow-hidden border border-[#FF4D1C]/40 bg-gradient-to-r from-[#090A0D] via-[#2B120C] to-[#090A0D] text-white p-5 sm:p-6"
          style={{ boxShadow: "var(--g-shadow-offer-bar)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 w-52 h-52 rounded-full bg-[#FF4D1C]/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF4D1C] to-amber-500 text-white flex items-center justify-center shrink-0"
                style={{ boxShadow: "var(--g-shadow-ember-glow)" }}
              >
                <Gift className="w-7 h-7" strokeWidth={2.2} />
              </div>

              <div className="space-y-1">
                <h3 className="g-font-display text-lg sm:text-2xl font-bold tracking-tight text-white">
                  Limited Time Launch Offer!
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
                  Own a complete gym management software + multi-platform apps + business website at
                  a fraction of the actual cost.
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 pt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Offer Valid for a Limited Period Only!</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
              <a
                href="#contact"
                className="g-btn-ember inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm"
              >
                <span>Get Started Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={offerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
