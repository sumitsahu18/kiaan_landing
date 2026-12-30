"use client";

import { ArrowRight, Clock, Gift, Play } from "lucide-react";
import { BRAND } from "./siteConfig";

export function LaunchBanner() {
  return (
    <section className="px-4 pb-16 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-[26px] bg-gradient-to-r from-[#ec4899] via-[#f43f5e] to-[#fb923c] px-6 py-7 text-white shadow-[0_24px_60px_-15px_rgba(244,63,94,0.6)] sm:flex-row sm:px-10 sm:py-8">
          <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-inner ring-1 ring-white/30 backdrop-blur-sm">
              <Gift className="h-9 w-9 text-amber-200" />
            </div>
            <div>
              <h2 className="text-[22px] font-extrabold tracking-tight sm:text-[26px]">
                Ready to Modernize Your Clinic?
              </h2>
              <p className="mt-1 max-w-xl text-[14px] font-medium text-white/90 sm:text-[15px]">
                Launch with unified scheduling, AI-assisted SOAP notes, NDIS
                &amp; Medicare EPC workflows, and guided legacy data migration.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-center gap-2.5">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={BRAND.liveDemoHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950/90 px-6 py-3.5 text-[14.5px] font-extrabold text-amber-300 shadow-xl ring-1 ring-white/20 transition-transform hover:-translate-y-0.5 hover:bg-slate-950"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Live Demo</span>
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[15px] font-extrabold text-rose-600 shadow-xl transition-transform hover:-translate-y-0.5 hover:bg-slate-50"
              >
                <span>Get Started Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-100">
              <Clock className="h-3.5 w-3.5" />
              <span>Personalized Walkthrough • {BRAND.locationShort}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
