"use client";

import { motion } from "framer-motion";
import {
  KeyRound,
  Lock,
  History,
  Shield,
  GlobeLock,
  Activity,
  MessageSquare,
  Mail,
  Users,
  Fingerprint,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import {
  SECURITY_FEATURES,
  SECURITY_BADGES,
  JOURNEY_STEPS,
  INTEGRATIONS,
} from "./siteData";

const ICONS: Record<string, LucideIcon> = {
  KeyRound,
  Lock,
  History,
  Shield,
  GlobeLock,
  Activity,
  MessageSquare,
  Mail,
  Users,
  Fingerprint,
  Landmark,
};

export default function SecurityAndJourney() {
  return (
    <>
      <section
        id="security"
        className="hcm-security-glow text-white py-20 sm:py-24 lg:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/8 border border-white/15 text-[11px] font-bold uppercase tracking-[0.15em] text-teal-400 mb-5">
                Enterprise Security
              </span>
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1]">
                Bank-grade security.{" "}
                <span className="text-teal-400 block">Zero compromises.</span>
              </h2>
              <p className="text-[15px] sm:text-[15.5px] text-slate-300 leading-relaxed mt-5 max-w-lg">
                Protect sensitive employee documents, compensation records, and
                statutory filings with multi-layer access controls and full
                change traceability.
              </p>

              <div className="mt-8 space-y-5">
                {SECURITY_FEATURES.map((item) => {
                  const Icon = ICONS[item.iconName] || Lock;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-xl bg-teal-400/12 border border-teal-400/20 flex items-center justify-center shrink-0">
                        <Icon className="w-4.5 h-4.5 text-teal-400" />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] text-slate-400 mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SECURITY_BADGES.map((badge, idx) => {
                const Icon = ICONS[badge.iconName] || Shield;
                return (
                  <motion.div
                    key={badge.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="rounded-2xl bg-[#0f172a]/80 border border-white/10 p-6 hover:border-teal-400/35 transition-colors backdrop-blur-sm"
                  >
                    <span className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-teal-400" />
                    </span>
                    <h3 className="text-[16px] font-bold text-white">
                      {badge.title}
                    </h3>
                    <p className="text-[13px] text-slate-400 mt-1.5 leading-relaxed">
                      {badge.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700 mb-3">
              Simple Onboarding
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0e1929]">
              Your journey to smart HR in 4 steps
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[26px] left-[12.5%] right-[12.5%] border-t-2 border-dashed border-slate-300/80"
            />
            {JOURNEY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative text-center flex flex-col items-center"
              >
                <span className="relative z-10 w-[52px] h-[52px] rounded-full bg-white border-2 border-teal-600/35 text-teal-700 font-extrabold text-[15px] flex items-center justify-center shadow-[0_6px_16px_-6px_rgba(21,142,131,0.28)]">
                  {item.step}
                </span>
                <h3 className="text-[17px] font-bold text-[#0e1929] mt-5">
                  {item.title}
                </h3>
                <p className="text-[13.5px] text-slate-600 mt-2 leading-relaxed max-w-[240px]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="integrations" className="bg-white py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-700 mb-3">
              Connected Ecosystem
            </p>
            <h2 className="text-[30px] sm:text-[38px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0e1929]">
              Plays perfectly with your existing tech stack.
            </h2>
            <p className="text-[15px] text-slate-600 mt-3.5 leading-relaxed">
              Connect messaging tools, calendar SSO, attendance devices, and
              accounting exports without disrupting your daily workflow.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-5xl mx-auto">
            {INTEGRATIONS.map((item, idx) => {
              const Icon = ICONS[item.iconName] || Users;
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center text-center hcm-card-shadow hover:border-teal-600/35 hover:-translate-y-0.5 transition-all"
                >
                  <span
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${item.tint}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <p className="text-[14px] font-bold text-[#0e1929] leading-tight">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-slate-500 mt-1">
                    {item.category}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
