"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { MotionConfig } from "framer-motion";
import { Hero } from "./Hero";
import { ClinicalSandbox } from "./ClinicalSandbox";
import { FeaturesBento } from "./FeaturesBento";
import { SpecialtyWorkflows } from "./SpecialtyWorkflows";
import { HowItWorks } from "./HowItWorks";
import { ValueEstimator } from "./ValueEstimator";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { LaunchBanner } from "./LaunchBanner";
import "./zealthos.css";

const STORAGE_KEY = "kiaan_zealthos_theme";

export default function ZealthosLandingClient() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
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
        className="zealthos-lp min-h-screen w-full flex flex-col"
        data-theme={theme}
      >
        {/* Compact in-page top bar with theme toggle */}
        <div
          className="w-full border-b"
          style={{
            backgroundColor: "#120b2e",
            borderColor: "rgba(196, 181, 253, 0.16)",
          }}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-end py-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer bg-white/10 text-white border border-white/20 hover:bg-white/15"
            >
              {mounted && theme === "light" ? (
                <>
                  <Moon size={14} className="text-purple-300" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun size={14} className="text-amber-300" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex-1">
          <Hero />
          <ClinicalSandbox />
          <FeaturesBento />
          <SpecialtyWorkflows />
          <HowItWorks />
          <ValueEstimator />
          <FaqSection />
          <ContactSection />
          <LaunchBanner />
        </div>
      </div>
    </MotionConfig>
  );
}
