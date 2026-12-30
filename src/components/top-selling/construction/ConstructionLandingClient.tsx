"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, ArrowRight } from "lucide-react";
import { COMPANY } from "./company";
import { NAV_LINKS } from "./platformData";
import HeroSection from "./HeroSection";
import OfferSection from "./OfferSection";
import WorkflowShowcase from "./WorkflowShowcase";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./construction.css";

const STORAGE_KEY = "kiaan_construction_theme";

export default function ConstructionLandingClient() {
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
      className="construction-lp min-h-screen flex flex-col"
      data-theme={theme}
    >
      {/* In-page compact section bar (avoids clashing with main site fixed navbar) */}
      <div
        className="w-full border-b"
        style={{
          backgroundColor: "#0b1222",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div className="container-main flex items-center justify-between gap-4 py-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-[#d4a238]/60 shadow-md shrink-0 bg-black flex items-center justify-center">
              <img
                src={COMPANY.logoPath}
                alt={`${COMPANY.name} Logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="c-font-display text-lg tracking-wide text-white">
                {COMPANY.productName}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-300/80">
                Construction SaaS
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-300 hover:text-blue-400 transition-colors"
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
                  <Sun size={14} className="text-[#e6b84c]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-[#60a5fa]" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <a
              href={COMPANY.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="c-btn-primary !py-1.5 !px-4 text-xs"
            >
              Live Demo <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <HeroSection />
        <OfferSection />
        <WorkflowShowcase />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
