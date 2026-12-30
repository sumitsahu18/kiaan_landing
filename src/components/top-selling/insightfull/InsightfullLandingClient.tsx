"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ExternalLink, Moon, Sun } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { HeroSection } from "./HeroSection";
import { SpecialOfferSection } from "./SpecialOfferSection";
import { HowItWorksSection, FaqSection } from "./LandingSections";
import { EnquirySection } from "./EnquirySection";
import "./insightfull.css";

type InsightfullTheme = "light" | "dark";

const STORAGE_KEY = "kt_employee_monitoring_theme";
const LIVE_DEMO_URL = "https://kiaansoftwaredemo.shop/empmonitoring";

const NAV_LINKS = [
  { label: "Special Offer", href: "#special-offer" },
  { label: "Workflow", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function InsightfullLandingClient() {
  const [theme, setTheme] = useState<InsightfullTheme>("light");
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
    const next: InsightfullTheme = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="insightfull-lp min-h-screen flex flex-col"
      data-theme={theme}
    >
      {/* Compact in-page top bar (avoids clashing with main site fixed navbar) */}
      <div className="w-full border-b border-[#DAD7C9] bg-[#F2F0E5]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#if-top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("if-top");
            }}
            className="focus:outline-none"
          >
            <BrandLogo variant="dark" subtitle="MONITORING CENTER" />
          </a>

          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label="Employee Monitoring Page Sections"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href.replace("#", ""));
                }}
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[#293729]/80 transition-colors hover:text-[#293729]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAD7C9] bg-[#F8F6ED] px-2.5 py-1.5 text-xs font-semibold text-[#293729] transition-colors hover:bg-[#EAE6D7] cursor-pointer"
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#D4C39B]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <a
              href={LIVE_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-1.5 text-xs font-semibold text-[#293729] transition-colors hover:border-[#B99A5D] hover:bg-[#EAE6D7]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3 text-[#B99A5D]" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("contact");
              }}
              className="hidden items-center gap-1.5 rounded-lg bg-[#B99A5D] px-3.5 py-1.5 text-xs font-semibold text-[#293729] shadow-xs transition-all hover:bg-[#C6A86C] sm:inline-flex"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <HeroSection />
        <SpecialOfferSection />
        <HowItWorksSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
