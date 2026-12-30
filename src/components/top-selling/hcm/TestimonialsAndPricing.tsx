"use client";

import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { PRICING_PLANS, type PricingPlan } from "./siteData";

interface TestimonialsAndPricingProps {
  onSelectInquiry?: (topic: string) => void;
}

export default function TestimonialsAndPricing({
  onSelectInquiry,
}: TestimonialsAndPricingProps) {
  const handlePlanClick = (plan: PricingPlan) => {
    const label = `${plan.name} (${plan.price})`;
    if (onSelectInquiry) onSelectInquiry(label);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="pricing" className="hcm-pricing-glow py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="w-11 h-11 rounded-2xl bg-teal-600/15 border border-teal-500/25 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-5 h-5 text-teal-400" />
          </span>
          <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            Transparent Package Pricing
          </h2>
          <p className="text-[15px] text-slate-400 mt-3 leading-relaxed">
            Own your complete business &amp; HCM software package with source
            code, deployment support, and zero hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
          {PRICING_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`relative rounded-3xl bg-[#111c2e]/95 p-7 sm:p-8 flex flex-col ${
                plan.featured
                  ? "border-2 border-teal-500 shadow-[0_24px_48px_-16px_rgba(37,99,235,0.35)] lg:-mt-2 lg:mb-2"
                  : "border border-slate-800 hcm-card-shadow"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 text-[10.5px] font-extrabold uppercase tracking-[0.12em] shadow-sm whitespace-nowrap">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="text-[19px] font-extrabold text-white">
                  {plan.name}
                </h3>
                <p className="text-[13.5px] text-slate-400 mt-1">
                  {plan.tagline}
                </p>

                <div className="mt-5 flex items-baseline gap-2.5">
                  <span className="text-[38px] font-extrabold tracking-tight text-amber-400 leading-none">
                    {plan.price}
                  </span>
                  <span className="text-[14px] text-slate-500 line-through font-medium">
                    {plan.originalPrice}
                  </span>
                </div>
                <p className="text-[12px] text-teal-400 font-semibold mt-1.5">
                  {plan.periodLabel}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-slate-800 space-y-2.5 flex-1">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-[13.5px] text-slate-300"
                  >
                    <span className="w-4.5 h-4.5 rounded-full bg-teal-600/20 border border-teal-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-teal-400 stroke-[3]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => handlePlanClick(plan)}
                className={`mt-7 w-full py-3.5 rounded-xl text-[14px] font-semibold transition-all cursor-pointer ${
                  plan.featured
                    ? "bg-teal-600 text-white hover:bg-teal-500 shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)]"
                    : "bg-slate-800 text-white hover:bg-slate-700 border border-slate-700"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
