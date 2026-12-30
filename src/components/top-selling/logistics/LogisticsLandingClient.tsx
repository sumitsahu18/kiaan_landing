"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, ArrowRight } from "lucide-react";
import { siteConfig } from "./siteConfig";
import { navLinks } from "./landingData";
import HeroSection from "./HeroSection";
import SpecialOfferSection from "./SpecialOfferSection";
import HowItWorksSection from "./HowItWorksSection";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./logistics.css";

const STORAGE_KEY = "kiaan-logistics-theme";

export default function LogisticsLandingClient() {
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
    <div
      className="logistics-lp min-h-screen flex flex-col"
      data-theme={theme}
    >
      {/* In-page compact section bar (avoids clashing with main site fixed navbar) */}
      <div
        className="w-full border-b"
        style={{
          backgroundColor: "var(--l-topbar-bg)",
          borderColor: "var(--l-topbar-border)",
        }}
      >
        <div className="l-section-container flex items-center justify-between gap-4 py-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#E0AD3A]/60 shadow-md shrink-0 bg-black flex items-center justify-center">
              <img
                src={siteConfig.logoPath}
                alt={`${siteConfig.companyName} Logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="l-font-display font-bold text-base tracking-tight text-white">
                {siteConfig.productName}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E9C366]">
                Logistics OS &amp; WMS
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-300 hover:text-[#E9C366] transition-colors"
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
                  <Sun size={14} className="text-[#E9C366]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-[#E0AD3A]" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <a
              href={siteConfig.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-lg text-xs font-bold bg-[#C89223] hover:bg-[#E0AD3A] text-[#07090E] transition-colors"
            >
              Live Demo <ArrowRight size={13} />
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
