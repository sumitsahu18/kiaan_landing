"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Moon, PlayCircle, Sparkles, Sun } from "lucide-react";
import { COMPANY, NAV_LINKS } from "./siteContent";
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
      {/* In-page compact section bar (avoids clashing with main site fixed navbar) */}
      <div
        className="w-full border-b"
        style={{
          backgroundColor: "#04141a",
          borderColor: "rgba(20, 184, 166, 0.22)",
        }}
      >
        <div className="pointer-events-none h-[2px] w-full dl-bg-teal-hairline" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3 flex-wrap">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-amber-400/80 shadow-md shrink-0 bg-black flex items-center justify-center">
              <img
                src={COMPANY.logoPath}
                alt={`${COMPANY.name} Logo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold tracking-tight text-white">
                {COMPANY.productName}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-200/80">
                Property Management SaaS
              </div>
            </div>
          </div>

          <nav
            aria-label="Doorloop section navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-teal-400/20 bg-teal-950/60 px-2 py-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-xs font-semibold text-teal-100/90 transition-all hover:bg-teal-900/80 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-teal-400/25 bg-teal-950/70 px-2.5 text-xs font-semibold text-teal-100 transition-colors hover:border-emerald-400/50 hover:bg-teal-900/70"
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun size={14} className="text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-emerald-300" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <a
              href="#special-offer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg dl-bg-gold-gradient px-3 py-1.5 text-xs font-extrabold text-slate-950 transition-all hover:brightness-105"
            >
              <Sparkles size={13} />
              Offer
            </a>

            <a
              href={COMPANY.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg dl-bg-emerald-gradient px-3.5 py-1.5 text-xs font-bold text-white dl-shadow-emerald-glow transition-all hover:brightness-110"
            >
              <PlayCircle size={13} />
              Live Demo
              <ArrowRight size={13} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <PortalsSection />
        <FaqSection />
        <EnquirySection />
      </div>
    </div>
  );
}
