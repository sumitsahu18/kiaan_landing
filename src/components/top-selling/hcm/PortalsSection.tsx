"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronRight,
  LayoutDashboard,
  Users,
  UserCheck,
  ShieldCheck,
  BarChart3,
  type LucideIcon,
} from "lucide-react";
import { PORTALS } from "./siteData";

const PORTAL_ICONS: Record<string, LucideIcon> = {
  admin: LayoutDashboard,
  manager: Users,
  employee: UserCheck,
  audit: ShieldCheck,
  executive: BarChart3,
};

export default function PortalsSection() {
  const [activeId, setActiveId] = useState("admin");
  const mosaicItems = [PORTALS[0], PORTALS[1], PORTALS[2], PORTALS[3]];

  return (
    <section id="portals" className="hcm-portals-glow py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-400 mb-3">
              Role-Based Experience
            </p>
            <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-white">
              Unified Experience,{" "}
              <span className="text-teal-400 block">Dedicated Portals.</span>
            </h2>
            <p className="text-[15px] text-slate-400 leading-relaxed mt-4 max-w-md">
              Every stakeholder gets a focused, uncluttered workspace tailored
              to their daily responsibilities and permissions.
            </p>

            <div className="mt-8 space-y-2.5">
              {PORTALS.map((portal) => {
                const Icon = PORTAL_ICONS[portal.id] || LayoutDashboard;
                const isActive = activeId === portal.id;
                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => setActiveId(portal.id)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#111c2e] border-teal-500/55 shadow-[0_10px_28px_-12px_rgba(37,99,235,0.45)]"
                        : "bg-[#0b1220]/80 border-slate-800 hover:bg-[#111c2e] hover:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? "bg-teal-600 text-white"
                            : "bg-teal-600/15 text-teal-400"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold text-white truncate">
                          {portal.title}
                        </p>
                        <p className="text-[12px] text-slate-400 truncate">
                          {portal.subtitle}
                        </p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-all ${
                        isActive
                          ? "text-teal-400 translate-x-0.5"
                          : "text-slate-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 items-start">
              {mosaicItems.map((item, idx) => {
                const isSelected =
                  activeId === item.id ||
                  (activeId === "executive" && item.id === "admin");
                const isStaggered = idx === 1 || idx === 3;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className={`group relative rounded-2xl overflow-hidden aspect-[4/4.6] w-full text-left focus:outline-none cursor-pointer transition-all duration-300 ${
                      isStaggered ? "mt-5 sm:mt-8" : ""
                    } ${
                      isSelected
                        ? "ring-2 ring-teal-500 ring-offset-2 ring-offset-[#070b14] shadow-[0_22px_40px_-14px_rgba(37,99,235,0.4)]"
                        : "hcm-card-shadow-lg hover:-translate-y-0.5 border border-slate-800"
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/85 via-[#050811]/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                      <span
                        className={`inline-block h-1 w-6 rounded-full mb-2 transition-colors ${
                          isSelected ? "bg-teal-400" : "bg-white/40"
                        }`}
                      />
                      <p className="text-[15px] sm:text-[17px] font-bold text-white leading-tight">
                        {item.overlayLabel}
                      </p>
                      <p className="text-[11.5px] text-slate-200 mt-0.5 line-clamp-1 hidden sm:block">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
