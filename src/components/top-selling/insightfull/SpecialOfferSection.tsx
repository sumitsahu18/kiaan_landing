"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Rocket,
  Wrench,
  Smartphone,
  Globe,
  Headphones,
  ArrowRight,
  Clock,
  MessageCircle,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { FadeInUp } from "./MotionPrimitives";

const LIVE_DEMO_URL = "https://kiaansoftwaredemo.shop/empmonitoring";

const WHATSAPP_OFFER_URL =
  "https://wa.me/919752100980?text=" +
  encodeURIComponent(
    "Hello Kiaan Technology, I am interested in the Special Offer (₹15,000 – ₹25,000) Complete Business Software Package with Source Code."
  );

const DELIVERABLES = [
  {
    icon: Code2,
    title: "Complete Source Code",
    desc: "With full ownership rights",
  },
  {
    icon: Rocket,
    title: "Deployment Support",
    desc: "Setup on your domain & server",
  },
  {
    icon: Wrench,
    title: "Basic Customization",
    desc: "Logo, brand colors & info",
  },
  {
    icon: Smartphone,
    title: "Multi-Platform Apps",
    desc: "Web + PWA + Android + iOS",
  },
  {
    icon: Globe,
    title: "Business Website",
    desc: "Professional site included",
  },
  {
    icon: Headphones,
    title: "Support & Guidance",
    desc: "Post-deployment assistance",
  },
];

function GiftBoxIllustration() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0], rotate: [0, -2, 2, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.08, rotate: [-4, 4, 0] }}
      className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20"
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl bg-[#D4C39B]/35 blur-xl"
      />
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-16 w-16 drop-shadow-[0_12px_20px_rgba(0,0,0,0.4)] sm:h-20 sm:w-20"
        aria-hidden="true"
      >
        <path
          d="M40 24C34 11 20 10 21 19C22 25 32 26 40 24Z"
          fill="#E8D7A7"
          stroke="#B99A5D"
          strokeWidth="1.5"
        />
        <path
          d="M40 24C46 11 60 10 59 19C58 25 48 26 40 24Z"
          fill="#D4C39B"
          stroke="#B99A5D"
          strokeWidth="1.5"
        />
        <circle
          cx="40"
          cy="24"
          r="4.2"
          fill="#F2E6C4"
          stroke="#B99A5D"
          strokeWidth="1.5"
        />
        <rect
          x="12"
          y="24"
          width="56"
          height="13"
          rx="3.5"
          fill="#3E503B"
          stroke="#D4C39B"
          strokeWidth="1.5"
        />
        <rect x="35" y="24" width="10" height="13" fill="#D4C39B" />
        <rect
          x="16"
          y="37"
          width="48"
          height="32"
          rx="4"
          fill="#253425"
          stroke="#B99A5D"
          strokeWidth="1.5"
        />
        <rect
          x="19"
          y="40"
          width="14"
          height="26"
          rx="2"
          fill="#354332"
          fillOpacity="0.65"
        />
        <rect x="35" y="37" width="10" height="32" fill="#B99A5D" />
        <rect
          x="38.5"
          y="37"
          width="3"
          height="32"
          fill="#E8D7A7"
          fillOpacity="0.6"
        />
        <circle cx="66" cy="18" r="2.2" fill="#F2E6C4" />
        <circle cx="14" cy="16" r="1.8" fill="#D4C39B" />
        <circle cx="68" cy="34" r="1.4" fill="#E8D7A7" />
      </svg>
    </motion.div>
  );
}

export function SpecialOfferSection() {
  return (
    <section
      id="special-offer"
      className="border-y border-[#DAD7C9] bg-[#F8F6ED] py-10 lg:py-12 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInUp>
          <div className="relative mx-auto max-w-4xl">
            <div className="mb-3 flex justify-center sm:mb-0 sm:block">
              <motion.div
                animate={{ rotate: [-6, -4, -6] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D7A7]/60 bg-gradient-to-r from-[#B99A5D] via-[#D4C39B] to-[#B99A5D] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#1D271D] shadow-md sm:absolute sm:-left-4 sm:-top-4 sm:z-20 sm:px-5 sm:py-2"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Special Offer</span>
              </motion.div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#B99A5D]/50 bg-gradient-to-br from-[#233023] via-[#293729] to-[#1C261C] px-6 py-7 text-center shadow-[0_18px_40px_-15px_rgba(41,55,41,0.35)] sm:px-10 sm:py-8">
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.28, 0.15] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#B99A5D]/25 blur-3xl"
              />
              <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.12, 1], opacity: [0.16, 0.26, 0.16] }}
                transition={{
                  duration: 6.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
                className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#4A7C59]/25 blur-3xl"
              />

              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4C39B] sm:text-sm">
                  Complete Software Package at Just
                </p>

                <div className="mt-2 font-mono text-3xl font-extrabold tracking-tight text-[#F2E6C4] sm:text-5xl">
                  ₹15,000 – ₹25,000
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
                  <span className="text-sm font-medium text-[#E5E3D6]/75 sm:text-base">
                    Actual Value:{" "}
                    <span className="font-mono line-through decoration-[#D4C39B]/80 decoration-2">
                      ₹50,000+
                    </span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#E8D7A7]/40 bg-[#B99A5D] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1C261C] shadow-xs">
                    Save Up to 70%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </FadeInUp>

        <div className="mt-8">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B99A5D]/50 sm:w-16" />
            <h2 className="text-center text-lg font-bold tracking-tight text-[#292D27] sm:text-xl">
              What You Will Get?
            </h2>
            <span className="h-px w-10 bg-[#B99A5D]/50 sm:w-16" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {DELIVERABLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col items-center rounded-xl border border-[#DAD7C9] bg-[#F2F0E5] p-4 text-center transition-colors hover:border-[#B99A5D] hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#293729] text-[#D4C39B] shadow-xs transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-xs font-bold leading-snug text-[#292D27] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-snug text-[#77776B]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <FadeInUp delay={0.08} className="mt-8">
          <div className="relative overflow-hidden rounded-2xl border border-[#B99A5D]/55 bg-gradient-to-r from-[#222F22] via-[#2F3F2E] to-[#4E4226] p-5 shadow-md sm:px-7 sm:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#B99A5D]/15 to-transparent"
            />
            <div className="relative z-10 flex flex-col items-center justify-between gap-5 lg:flex-row">
              <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                <GiftBoxIllustration />
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#F2F0E5] sm:text-2xl">
                    Limited Time Launch Offer!
                  </h3>
                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#E5E3D6]/85 sm:text-sm">
                    Own a complete workforce monitoring software +
                    multi-platform apps + business website at a fraction of the
                    actual cost.
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4C39B]/35 bg-[#1B251B]/60 px-3 py-1 text-[11px] font-semibold text-[#E8D7A7]">
                    <Clock className="h-3.5 w-3.5 text-[#D4C39B]" />
                    <span>Offer Valid for a Limited Period Only!</span>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:shrink-0">
                <a
                  href="#contact"
                  className="if-btn-shimmer relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#D4C39B] px-5 py-3 text-sm font-bold text-[#1D271D] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#E5D5AE]"
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4C39B]/45 bg-[#1E2A1E]/75 px-4 py-3 text-sm font-semibold text-[#F2F0E5] transition-all hover:-translate-y-0.5 hover:bg-[#293729]"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#D4C39B]" />
                </a>
                <a
                  href={WHATSAPP_OFFER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D4C39B]/45 bg-[#1E2A1E]/75 px-4 py-3 text-sm font-semibold text-[#F2F0E5] transition-all hover:-translate-y-0.5 hover:bg-[#293729]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4C39B]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
