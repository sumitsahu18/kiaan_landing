"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import HeroSection from "./HeroSection";
import SpecialOfferSection from "./SpecialOfferSection";
import WorkflowSection from "./WorkflowSection";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./gym.css";

const STORAGE_KEY = "kt-gym-saas-theme";

export default function GymLandingClient() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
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
    <div className="gym-lp min-h-screen flex flex-col" data-theme={theme}>
      <div className="flex-1 relative">
        <div className="g-section-container absolute top-4 left-0 right-0 z-30 flex justify-end pointer-events-none">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer bg-white/10 text-white border border-white/20 hover:bg-white/15 backdrop-blur-md"
          >
            {mounted && theme === "light" ? (
              <>
                <Moon size={14} className="text-[#FF6E42]" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun size={14} className="text-[#FF6E42]" />
                <span>Light</span>
              </>
            )}
          </button>
        </div>

        <HeroSection />
        <SpecialOfferSection />
        <WorkflowSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
