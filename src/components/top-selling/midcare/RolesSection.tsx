"use client";

import { useState } from "react";
import { CheckCircle2, Shield, UserCheck, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { USER_ROLES } from "./siteConfig";

export default function RolesSection() {
  const [activeId, setActiveId] = useState(USER_ROLES[0].id);
  const activeRole =
    USER_ROLES.find((r) => r.id === activeId) || USER_ROLES[0];

  return (
    <section
      id="roles"
      className="m-section-divider relative overflow-hidden py-16 sm:py-24 scroll-mt-16"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center px-3.5 py-1 rounded-full m-glass-pill text-xs font-bold uppercase tracking-widest m-text-brand mb-3">
              Role-Based Dashboards
            </p>
            <h2 className="m-font-display font-bold text-2xl sm:text-3xl lg:text-4xl m-text-primary tracking-tight">
              Tailored Workspaces for All 6 Clinic Staff Roles
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base m-text-secondary leading-relaxed">
            Every team member logs into a workspace built specifically for their
            responsibilities—with clean navigation menus and route-level access
            protection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Role Navigation Sidebar */}
          <div
            className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5"
            role="tablist"
            aria-label="Clinic Staff Roles"
          >
            {USER_ROLES.map((role) => {
              const isSelected = role.id === activeId;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(role.id)}
                  className={`group w-full text-left px-4 py-3.5 rounded-2xl transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected ? "m-role-active" : "m-role-inactive"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="m-font-display font-bold text-sm truncate">
                      {role.name}
                    </p>
                    <p
                      className="text-[11px] font-medium truncate mt-0.5"
                      style={{
                        opacity: isSelected ? 0.85 : 0.72,
                      }}
                    >
                      {role.badge}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 hidden lg:block transition-transform ${
                      isSelected
                        ? "translate-x-0.5"
                        : "opacity-60 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Animated Glass Preview Stage */}
          <div className="lg:col-span-8 rounded-[1.75rem] m-glass-panel overflow-hidden">
            <div
              className="relative h-48 sm:h-56 w-full m-img-shine-frame overflow-hidden"
              style={{ borderBottom: "1px solid var(--m-border-divider)" }}
            >
              <img
                src="/images/top-selling/midcare/images/clinic-workspace.jpg"
                alt="Modern outpatient clinic operations and care coordination workspace"
                className="w-full h-full object-cover object-center m-animate-ken-burns"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-xl border border-white/25 flex items-center justify-center text-teal-300">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="m-font-display font-bold text-lg sm:text-xl text-white leading-tight">
                      {activeRole.name} Dashboard
                    </h3>
                    <p className="text-xs font-medium text-teal-200">
                      {activeRole.badge}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/55 backdrop-blur-xl border border-white/20 text-white">
                  <Shield className="w-3.5 h-3.5 text-teal-300" />
                  Protected Route Access
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <p className="text-sm sm:text-base m-text-secondary leading-relaxed">
                    {activeRole.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {activeRole.capabilities.map((cap, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-2xl m-glass-subtle flex items-start gap-2.5 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4 m-text-brand-icon shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm m-text-primary leading-snug">
                          {cap}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
