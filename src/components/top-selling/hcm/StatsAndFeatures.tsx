"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Layers,
  Headphones,
  UserPlus,
  Clock,
  CalendarCheck2,
  Wallet,
  TrendingUp,
  Receipt,
  FileCheck2,
  BarChart3,
  ChevronRight,
  X,
  CheckCircle2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { TOP_STATS, FEATURES, type FeatureItem } from "./siteData";

const ICONS: Record<string, LucideIcon> = {
  Zap,
  ShieldCheck,
  Layers,
  Headphones,
  UserPlus,
  Clock,
  CalendarCheck2,
  Wallet,
  TrendingUp,
  Receipt,
  FileCheck2,
  BarChart3,
};

interface StatsAndFeaturesProps {
  onSelectInquiry?: (topic: string) => void;
}

export default function StatsAndFeatures({
  onSelectInquiry,
}: StatsAndFeaturesProps) {
  const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(
    null
  );

  const handleRequestModule = (feature: FeatureItem) => {
    setSelectedFeature(null);
    if (onSelectInquiry) onSelectInquiry(`${feature.title} Inquiry`);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="features" className="bg-[#0b1220] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20 sm:mb-24">
          {TOP_STATS.map((stat, idx) => {
            const Icon = ICONS[stat.iconName] || Zap;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-[#111c2e]/90 rounded-2xl border border-slate-800 p-6 hcm-card-shadow hover:border-teal-500/45 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-teal-600/15 border border-teal-500/25 flex items-center justify-center mb-5">
                  <Icon className="w-5 h-5 text-teal-400" />
                </span>
                <p className="text-[30px] sm:text-[34px] font-extrabold tracking-tight text-white leading-none">
                  {stat.value}
                </p>
                <p className="text-[14px] font-bold text-slate-100 mt-2.5">
                  {stat.label}
                </p>
                <p className="text-[12.5px] text-slate-400 mt-1 leading-relaxed">
                  {stat.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-400 mb-3">
            Platform Modules
          </p>
          <h2 className="text-[30px] sm:text-[38px] lg:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-white">
            Everything you need to scale your workforce
          </h2>
          <p className="text-[15px] sm:text-[16px] text-slate-400 mt-4 leading-relaxed">
            Modular workflows built to connect hiring, daily attendance,
            payroll, performance reviews, and executive analytics effortlessly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = ICONS[feature.iconName] || Layers;
            return (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="group bg-[#111c2e]/90 rounded-2xl border border-slate-800 p-6 hcm-card-shadow hover:border-teal-500/45 hover:-translate-y-0.5 transition-all flex flex-col"
              >
                <span className="w-10 h-10 rounded-xl bg-teal-600/15 border border-teal-500/25 flex items-center justify-center mb-5 group-hover:bg-teal-600 transition-colors">
                  <Icon className="w-5 h-5 text-teal-400 group-hover:text-white transition-colors" />
                </span>
                <h3 className="text-[16px] font-bold text-white leading-snug">
                  {feature.title}
                </h3>
                <p className="text-[13.5px] text-slate-400 leading-relaxed mt-2 flex-1">
                  {feature.shortDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedFeature(feature)}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-teal-400 hover:text-white transition-colors w-fit cursor-pointer"
                >
                  Learn more
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedFeature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050811]/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedFeature(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="hcm-feature-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
              className="bg-[#0f172a] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-700/80"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-xl bg-teal-600/15 border border-teal-500/25 flex items-center justify-center shrink-0">
                    {(() => {
                      const ModalIcon =
                        ICONS[selectedFeature.iconName] || Layers;
                      return <ModalIcon className="w-5 h-5 text-teal-400" />;
                    })()}
                  </span>
                  <h3
                    id="hcm-feature-modal-title"
                    className="text-[20px] font-extrabold text-white"
                  >
                    {selectedFeature.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFeature(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[14.5px] text-slate-300 leading-relaxed mt-4">
                {selectedFeature.shortDesc}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selectedFeature.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13.5px] text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedFeature(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 text-[13.5px] font-semibold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestModule(selectedFeature)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-[13.5px] font-semibold hover:bg-teal-500 transition-colors cursor-pointer"
                >
                  Request Module Demo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
