"use client";

import { useEffect, useState } from "react";
import HeroSection from "./HeroSection";
import FeaturesSection from "./FeaturesSection";
import PortalsSection from "./PortalsSection";
import FaqSection from "./FaqSection";
import EnquirySection from "./EnquirySection";
import "./doorloop.css";

const STORAGE_KEY = "kiaan_doorloop_theme";

export default function DoorloopLandingClient() {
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
      className="doorloop-lp min-h-screen flex flex-col"
      data-theme={theme}
    >
      <div className="flex-1">
        <HeroSection
          theme={theme}
          mounted={mounted}
          onToggleTheme={toggleTheme}
        />
        <FeaturesSection />
        <PortalsSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
