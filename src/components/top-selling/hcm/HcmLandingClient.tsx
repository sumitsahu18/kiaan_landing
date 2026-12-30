"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon, Palette, Check, ExternalLink } from "lucide-react";
import BrandLogo from "./BrandLogo";
import HeroSection from "./HeroSection";
import PriceOfferBanner from "./PriceOfferBanner";
import WorkflowSection from "./WorkflowSection";
import FaqAndWorkforceOS from "./FaqAndWorkforceOS";
import ContactAndFooter from "./ContactAndFooter";
import { BRAND, NAV_LINKS } from "./siteData";
import "./hcm.css";

type HcmTheme = "dark" | "light";
type HcmAccent = "sapphire" | "emerald" | "indigo" | "amber";

const THEME_STORAGE_KEY = "kiaan_hcm_theme";
const ACCENT_STORAGE_KEY = "kiaan_hcm_accent";

const ACCENT_PRESETS: { id: HcmAccent; label: string; color: string }[] = [
  { id: "sapphire", label: "Sapphire", color: "#2563eb" },
  { id: "emerald", label: "Emerald", color: "#059669" },
  { id: "indigo", label: "Indigo", color: "#4f46e5" },
  { id: "amber", label: "Amber Gold", color: "#d97706" },
];

export default function HcmLandingClient() {
  const [selectedTopic, setSelectedTopic] = useState("Request a Demo");
  const [theme, setTheme] = useState<HcmTheme>("dark");
  const [accent, setAccent] = useState<HcmAccent>("sapphire");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const paletteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      const savedAccent = window.localStorage.getItem(ACCENT_STORAGE_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
      if (
        savedAccent === "sapphire" ||
        savedAccent === "emerald" ||
        savedAccent === "indigo" ||
        savedAccent === "amber"
      ) {
        setAccent(savedAccent);
      }
    } catch {
      // ignore storage errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        paletteRef.current &&
        e.target instanceof Node &&
        !paletteRef.current.contains(e.target)
      ) {
        setPaletteOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const next: HcmTheme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const handleAccentChange = (next: HcmAccent) => {
    setAccent(next);
    setPaletteOpen(false);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const scrollTo = (id: string, topic?: string) => {
    if (topic) setSelectedTopic(topic);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="hcm-lp min-h-screen flex flex-col"
      data-theme={theme}
      data-accent={accent}
    >
      {/* Compact in-page top bar (avoids clashing with main site fixed navbar) */}
      <div className="w-full border-b border-[var(--hcm-border-subtle)] bg-[var(--hcm-bg-page)]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("top");
            }}
            className="focus:outline-none rounded-lg"
            aria-label="KIAAN Technology HCM Home"
          >
            <BrandLogo size="sm" />
          </a>

          <nav
            aria-label="HCM Page Sections"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href.replace("#", ""));
                }}
                className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[var(--hcm-text-secondary)] hover:text-[var(--hcm-accent-500)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Accent Color Customizer */}
            <div className="relative" ref={paletteRef}>
              <button
                type="button"
                onClick={() => setPaletteOpen((prev) => !prev)}
                aria-label="Customize theme accent color"
                title="Customize Theme Color"
                className="w-8 h-8 rounded-lg border border-[var(--hcm-border-subtle)] bg-[var(--hcm-bg-card)] text-[var(--hcm-text-secondary)] hover:text-[var(--hcm-accent-500)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Palette className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {paletteOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-44 rounded-2xl bg-[var(--hcm-bg-card)] border border-[var(--hcm-border-subtle)] p-2.5 shadow-2xl z-30"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--hcm-text-muted)] mb-1.5 px-1">
                      Theme Accent
                    </p>
                    <div className="space-y-1">
                      {ACCENT_PRESETS.map((preset) => {
                        const active = accent === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleAccentChange(preset.id)}
                            className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                              active
                                ? "bg-[var(--hcm-accent-soft)] text-[var(--hcm-text-primary)]"
                                : "text-[var(--hcm-text-secondary)] hover:bg-[var(--hcm-bg-surface)]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className="w-3 h-3 rounded-full shrink-0 ring-2 ring-white/20"
                                style={{ backgroundColor: preset.color }}
                              />
                              {preset.label}
                            </span>
                            {active && (
                              <Check className="w-3.5 h-3.5 text-[var(--hcm-accent-500)]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Scoped Light / Dark Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--hcm-border-subtle)] bg-[var(--hcm-bg-card)] text-[var(--hcm-text-primary)] hover:border-[var(--hcm-accent-500)]/50 transition-colors cursor-pointer"
            >
              {mounted && theme === "light" ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--hcm-accent-600)]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            <a
              href={BRAND.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <button
              type="button"
              onClick={() => scrollTo("contact", "Request a Demo")}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--hcm-accent-600)] text-white hover:bg-[var(--hcm-accent-500)] transition-colors cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <HeroSection onSelectInquiry={setSelectedTopic} />
        <PriceOfferBanner onSelectInquiry={setSelectedTopic} />
        <WorkflowSection />
        <FaqAndWorkforceOS />
        <ContactAndFooter selectedTopic={selectedTopic} />
      </div>
    </div>
  );
}
