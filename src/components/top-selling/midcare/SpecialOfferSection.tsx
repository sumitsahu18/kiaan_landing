"use client";

import {
  Code2,
  Rocket,
  Wrench,
  Smartphone,
  Globe,
  Headphones,
  ArrowRight,
  MessageCircle,
  Clock,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "./siteConfig";

const OFFER_INCLUDES = [
  {
    icon: Code2,
    title: "Complete Source Code",
    desc: "With full ownership rights",
  },
  {
    icon: Rocket,
    title: "Deployment Support",
    desc: "Setup on your own domain & server",
  },
  {
    icon: Wrench,
    title: "Basic Customization",
    desc: "Logo, brand, colors & business info",
  },
  {
    icon: Smartphone,
    title: "Multi-Platform Apps",
    desc: "Web + PWA + Android + iOS",
  },
  {
    icon: Globe,
    title: "Business Website",
    desc: "A professional website for your business",
  },
  {
    icon: Headphones,
    title: "Support & Guidance",
    desc: "Post-deployment assistance",
  },
];

function GlossyGiftBox({
  className = "w-14 h-14 sm:w-16 sm:h-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="mcGiftBodyFront"
          x1="14"
          y1="36"
          x2="66"
          y2="74"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#14b8a6" />
          <stop offset="55%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient
          id="mcGiftLid"
          x1="10"
          y1="24"
          x2="70"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient
          id="mcGiftRibbon"
          x1="34"
          y1="14"
          x2="46"
          y2="74"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#f5c542" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient
          id="mcGiftBowLeft"
          x1="20"
          y1="8"
          x2="40"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
        <linearGradient
          id="mcGiftBowRight"
          x1="60"
          y1="8"
          x2="40"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>
      </defs>

      <ellipse cx="40" cy="73" rx="25" ry="4.5" fill="#042f2e" fillOpacity="0.45" />
      <rect x="14" y="35" width="52" height="36" rx="6" fill="url(#mcGiftBodyFront)" />
      <rect x="14" y="35" width="52" height="4" fill="#042f2e" fillOpacity="0.22" />
      <rect x="15" y="36" width="20" height="34" rx="5" fill="#ffffff" fillOpacity="0.08" />
      <rect x="35" y="35" width="10" height="36" fill="url(#mcGiftRibbon)" />
      <rect x="10" y="24" width="60" height="13" rx="4.5" fill="url(#mcGiftLid)" />
      <rect x="11" y="25" width="58" height="3.5" rx="2" fill="#ffffff" fillOpacity="0.25" />
      <rect x="35" y="24" width="10" height="13" fill="url(#mcGiftRibbon)" />
      <path d="M39 24C34 11 19 8 18 16C17.2 21.5 27 24.5 39 24Z" fill="url(#mcGiftBowLeft)" />
      <path d="M41 24C46 11 61 8 62 16C62.8 21.5 53 24.5 41 24Z" fill="url(#mcGiftBowRight)" />
      <path d="M37 23C33 15 24 14 23 17.5C22.4 19.8 28 22 37 23Z" fill="#a16207" fillOpacity="0.35" />
      <path d="M43 23C47 15 56 14 57 17.5C57.6 19.8 52 22 43 23Z" fill="#a16207" fillOpacity="0.35" />
      <rect x="35.5" y="19" width="9" height="7" rx="3" fill="#facc15" />
      <rect x="37" y="20" width="6" height="2" rx="1" fill="#fef9c3" fillOpacity="0.8" />
      <circle cx="10" cy="18" r="2" fill="#fde047" fillOpacity="0.85" />
      <circle cx="70" cy="17" r="1.6" fill="#5eead4" fillOpacity="0.9" />
    </svg>
  );
}

export default function SpecialOfferSection() {
  return (
    <section
      id="special-offer"
      className="m-section-divider relative overflow-hidden py-10 lg:py-12 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* 1. Special Offer Price Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-[#07262a] to-slate-900 border border-teal-400/30 px-5 py-6 sm:px-8 sm:py-7"
          style={{ boxShadow: "var(--m-shadow-glass-lg)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/4 w-72 h-40 rounded-full bg-teal-400/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 right-1/4 w-72 h-40 rounded-full bg-amber-400/15 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="shrink-0">
              <div className="relative inline-flex items-center gap-2 -rotate-3 bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 text-slate-950 m-font-display font-extrabold uppercase tracking-wider text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-teal-500/30 border border-white/40">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Special Offer</span>
              </div>
            </div>

            <div className="text-center flex-1 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-teal-200/90">
                Complete Software Package at Just
              </p>
              <div className="m-font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-[#f5c542] to-amber-300 leading-none py-0.5">
                ₹15,000 – ₹25,000
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <span className="text-xs sm:text-sm text-slate-300">
                  Actual Value:{" "}
                  <span className="line-through decoration-rose-400 decoration-2 font-semibold text-slate-400">
                    ₹50,000+
                  </span>
                </span>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-bold bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 shadow-sm">
                  Save Up to 70%
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold transition-all duration-200"
              >
                Claim Offer
                <ArrowRight className="w-4 h-4 text-teal-300" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* 2. Compact "What You Will Get?" 6-Tile Strip */}
        <div className="space-y-3.5">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-teal-500/60" />
            <h2 className="m-font-display font-bold text-base sm:text-lg m-text-primary tracking-tight">
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-teal-500/60" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {OFFER_INCLUDES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group p-3.5 rounded-2xl m-glass-card text-center flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-xl m-icon-tile flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="m-font-display font-bold text-xs sm:text-[13px] m-text-primary leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] m-text-muted leading-snug">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3. Limited Time Launch Offer CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-teal-700 via-teal-600 to-cyan-700 border border-teal-300/40 shadow-lg shadow-teal-600/20 px-5 py-4 sm:px-7 sm:py-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-amber-300/20 blur-3xl"
          />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4 text-center md:text-left">
              <div className="shrink-0 drop-shadow-[0_8px_14px_rgba(4,47,46,0.45)] m-animate-float-slow">
                <GlossyGiftBox className="w-14 h-14 sm:w-16 sm:h-16" />
              </div>
              <div className="space-y-0.5">
                <h3 className="m-font-display font-extrabold text-lg sm:text-xl text-white leading-tight">
                  Limited Time Launch Offer!
                </h3>
                <p className="text-xs sm:text-sm text-teal-50/90 leading-snug max-w-xl">
                  Own a complete business software + apps + website at a
                  fraction of the actual cost.
                </p>
                <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-amber-200 pt-0.5">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  Offer Valid for a Limited Period Only!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-2.5 shrink-0 w-full md:w-auto">
              <a
                href="#enquiry"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-teal-50 text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                Get Started Now
                <ArrowRight className="w-4 h-4 text-teal-600" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Kiaan Technology, I am interested in the Special Offer (₹15,000 – ₹25,000) for the MedCare Clinical & Billing Platform. Please share full details."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-md hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
