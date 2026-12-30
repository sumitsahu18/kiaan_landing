"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import HeroSection from "./HeroSection";
import OfferSection from "./OfferSection";
import WorkflowShowcase from "./WorkflowShowcase";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./loan-finance.css";

const STORAGE_KEY = "kiaan_loan_finance_theme";

export default function LoanFinanceLandingClient() {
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
    <div className="loan-lp min-h-screen flex flex-col" data-theme={theme}>
      <div className="flex-1 relative">
        {/* Floating Theme Toggle (no redundant header bar) */}
        <div className="lf-container absolute top-4 left-0 right-0 z-30 flex justify-end pointer-events-none">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur-md"
          >
            {mounted && theme === "dark" ? (
              <>
                <Sun size={14} className="text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-emerald-400" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>

        <HeroSection />
        <OfferSection />
        <WorkflowShowcase />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
