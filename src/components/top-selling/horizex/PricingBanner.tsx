"use client";

export default function PricingBanner() {
  return (
    <section id="platform" className="relative z-10 py-6 sm:py-8 scroll-mt-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <a
          href="#contact"
          className="pricing-card-shell group relative block rounded-2xl px-6 py-5 sm:px-10 sm:py-6 text-center transition-transform duration-300 hover:-translate-y-1"
        >
          {/* Teal-Emerald 3D Angled Ribbon on Left */}
          <div className="absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 z-20 hidden sm:block">
            <div className="relative -rotate-12 rounded-lg bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 px-4 py-2 text-left shadow-[0_10px_25px_rgba(16,185,129,0.45)] border border-emerald-300/30">
              <div className="hx-font-display text-xs sm:text-sm font-extrabold leading-tight text-white">
                Special
                <br />
                Offer
              </div>
              <div
                className="absolute -bottom-2 left-2 h-3 w-3 rotate-45 bg-teal-900 -z-10"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="mb-2.5 inline-block sm:hidden rounded-full bg-gradient-to-r from-emerald-500 to-cyan-600 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wide text-white shadow-md">
            Special Offer
          </div>

          {/* Top Label */}
          <p className="hx-font-display text-sm sm:text-base font-bold text-white/95">
            Complete Property Management Platform at Just
          </p>

          {/* Compact Gold Price Range */}
          <div className="mt-1.5 flex items-center justify-center gap-3 sm:gap-4">
            <svg
              viewBox="0 0 28 40"
              className="h-6 w-5 text-[#fde047] hidden sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M22 10L6 4"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M20 20L2 20"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M22 30L6 36"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <div className="hx-font-display text-2xl sm:text-3xl md:text-[36px] font-black tracking-tight text-[#facc15] drop-shadow-[0_4px_20px_rgba(250,204,21,0.3)]">
              ₹15,000 – ₹20,000
            </div>

            <svg
              viewBox="0 0 28 40"
              className="h-6 w-5 text-[#fde047] hidden sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 10L22 4"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M8 20L26 20"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M6 30L22 36"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Bottom Row */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              Actual Value:{" "}
              <span className="line-through decoration-rose-400/80 decoration-2 text-slate-400">
                ₹50,000+
              </span>
            </span>

            <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 px-3.5 py-0.5 text-xs font-extrabold text-white shadow-[0_4px_18px_rgba(16,185,129,0.4)]">
              Save Up to 70%
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
