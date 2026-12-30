"use client";

import { useEffect, useState } from "react";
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
        <div className="flex-1">
          <Hero theme={theme} mounted={mounted} onToggleTheme={toggleTheme} />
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
