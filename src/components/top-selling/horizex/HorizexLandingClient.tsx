"use client";

import { ExternalLink, PlayCircle } from "lucide-react";
import { COMPANY, NAV_LINKS } from "./platformData";
import HeroSection from "./HeroSection";
import PricingBanner from "./PricingBanner";
import PortalsShowcase from "./PortalsShowcase";
import ModulesSection from "./ModulesSection";
import WorkflowSection from "./WorkflowSection";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import "./horizex.css";

export default function HorizexLandingClient() {
  return (
    <div className="horizex-lp cosmic-bg relative min-h-screen flex flex-col text-white overflow-x-clip">
      {/* In-page compact section bar (avoids clashing with main site fixed navbar) */}
      <div
        className="w-full border-b"
        style={{
          backgroundColor: "rgba(6, 13, 24, 0.9)",
          borderColor: "rgba(34, 211, 238, 0.16)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 py-3 flex-wrap">
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-black/40 border border-amber-300/35 p-0.5 shadow-[0_0_16px_rgba(245,190,65,0.2)]">
              <img
                src={COMPANY.logoPath}
                alt="KIAAN Technology Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="hx-font-display text-sm font-extrabold tracking-tight text-white whitespace-nowrap">
                {COMPANY.name}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-200/80 whitespace-nowrap">
                {COMPANY.productLabel}
              </div>
            </div>
          </div>

          <nav
            aria-label="Horizex section navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1 text-xs font-semibold text-slate-200 whitespace-nowrap transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={COMPANY.liveDemoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-limited-coral inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold text-white whitespace-nowrap"
            >
              <PlayCircle className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3 opacity-85" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1">
        <HeroSection />
        <PricingBanner />
        <PortalsShowcase />
        <ModulesSection />
        <WorkflowSection />
        <FaqSection />
        <ContactSection />
      </div>
    </div>
  );
}
