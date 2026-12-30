"use client";

import React, { useEffect, useState } from "react";
import { HeroSection } from "./HeroSection";
import { SpecialOfferSection } from "./SpecialOfferSection";
import { HowItWorksSection, FaqSection } from "./LandingSections";
import { EnquirySection } from "./EnquirySection";
import "./insightfull.css";

type InsightfullTheme = "light" | "dark";

const STORAGE_KEY = "kt_employee_monitoring_theme";

export default function InsightfullLandingClient() {
  const [theme, setTheme] = useState<InsightfullTheme>("dark");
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

  return (
    <div
      className="insightfull-lp min-h-screen flex flex-col"
      data-theme={theme}
    >
      <div className="flex-1">
        <HeroSection
          theme={theme}
          mounted={mounted}
          onToggleTheme={toggleTheme}
        />
        <SpecialOfferSection />
        <HowItWorksSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
