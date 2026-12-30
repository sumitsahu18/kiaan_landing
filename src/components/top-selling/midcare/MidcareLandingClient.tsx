"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, ArrowRight } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { COMPANY_INFO, NAV_LINKS } from "./siteConfig";
import HeroSection from "./HeroSection";
import SpecialOfferSection from "./SpecialOfferSection";
import OverviewSection from "./OverviewSection";
import FeaturesSection from "./FeaturesSection";
import AiCapabilitiesSection from "./AiCapabilitiesSection";
import RolesSection from "./RolesSection";
import WorkflowSection from "./WorkflowSection";
import BenefitsSection from "./BenefitsSection";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./midcare.css";

const STORAGE_KEY = "kt_midcare_theme";

export default function MidcareLandingClient() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
      }
    } catch {
      // ignore storage errors
    }
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="midcare-lp relative min-h-screen flex flex-col"
        data-theme={theme}
      >
        {/* Ambient Glassmorphism Backdrop scoped inside wrapper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[120px] m-animate-pulse-glow"
            style={{ background: "var(--m-orb-1)" }}
          />
          <div
            className="absolute top-[28%] -right-40 w-[560px] h-[560px] rounded-full blur-[130px]"
            style={{ background: "var(--m-orb-2)" }}
          />
          <div
            className="absolute top-[62%] -left-32 w-[480px] h-[480px] rounded-full blur-[120px]"
            style={{ background: "var(--m-orb-3)" }}
          />
          <div
            className="absolute -bottom-32 right-[15%] w-[520px] h-[520px] rounded-full blur-[130px]"
            style={{ background: "var(--m-orb-4)" }}
          />
          <div className="absolute inset-0 m-bg-dot-grid" />
        </div>

        {/* Compact in-page top bar (avoids clashing with main site fixed navbar) */}
        <div
          className="relative z-20 w-full border-b"
          style={{
            backgroundColor: "#061522",
            borderColor: "rgba(94, 234, 212, 0.16)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl p-1 bg-white/10 border border-teal-300/30 shadow-sm shrink-0 flex items-center justify-center">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt={`${COMPANY_INFO.name} Logo`}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <div className="m-font-display font-bold text-sm sm:text-base text-white tracking-tight">
                  {COMPANY_INFO.productName}
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-300/90">
                  Clinical &amp; Billing SaaS
                </div>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[12px] font-semibold uppercase tracking-[0.06em] text-slate-300 hover:text-teal-300 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer bg-white/10 text-white border border-white/20 hover:bg-white/15"
              >
                {mounted && theme === "dark" ? (
                  <>
                    <Sun size={14} className="text-amber-300" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon size={14} className="text-teal-300" />
                    <span>Dark</span>
                  </>
                )}
              </button>

              <a
                href={COMPANY_INFO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 text-slate-950 shadow-md transition-all"
              >
                Live Demo <ArrowRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1">
          <HeroSection />
          <SpecialOfferSection />
          <OverviewSection />
          <FeaturesSection />
          <AiCapabilitiesSection />
          <RolesSection />
          <WorkflowSection />
          <BenefitsSection />
          <FaqSection />
          <EnquirySection />
        </div>
      </div>
    </MotionConfig>
  );
}
