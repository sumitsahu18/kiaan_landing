"use client";

import { useState, type ComponentType } from "react";
import {
  ArrowLeftRight,
  BarChart3,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardPlus,
  Clock,
  FileSignature,
  FolderOpen,
  Landmark,
  Layers,
  LifeBuoy,
  Mail,
  MessageSquare,
  Receipt,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldAlert,
  TableProperties,
  UserCog,
  Users,
  Wallet,
  Wrench,
} from "lucide-react";
import { MODULE_CATEGORIES, type ModuleIconName } from "./platformData";

type IconComponent = ComponentType<{ className?: string }>;

const ICON_MAP: Record<ModuleIconName, IconComponent> = {
  ArrowLeftRight,
  BarChart3,
  BookOpenCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ClipboardPlus,
  Clock,
  FileSignature,
  FolderOpen,
  Landmark,
  Layers,
  LifeBuoy,
  Mail,
  MessageSquare,
  Receipt,
  RefreshCw,
  RotateCcw,
  Scale,
  ShieldAlert,
  TableProperties,
  UserCog,
  Users,
  Wallet,
  Wrench,
};

export default function ModulesSection() {
  const [activeTab, setActiveTab] = useState<string>(MODULE_CATEGORIES[0].id);
  const category =
    MODULE_CATEGORIES.find((c) => c.id === activeTab) || MODULE_CATEGORIES[0];

  return (
    <section
      id="modules"
      className="relative isolate py-10 sm:py-12 overflow-hidden scroll-mt-24"
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"
        aria-hidden="true"
      />
      <div
        className="absolute -left-24 top-1/3 w-96 h-96 rounded-full bg-blue-500/15 blur-[130px] pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300 mb-3">
            Complete Feature Suite
          </p>
          <h2 className="hx-font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Every Module Connected Under One Roof
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            Explore the functional modules available across leasing, accounting,
            field maintenance, legal case management, communications, and staff
            payroll.
          </p>
        </div>

        {/* Category tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
          role="tablist"
          aria-label="Platform module categories"
        >
          {MODULE_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Building2;
            const active = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? "btn-offer-pink border-emerald-400/40 text-white"
                    : "bg-white/[0.06] hover:bg-white/[0.12] border-white/15 text-slate-200 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div>
          <p className="text-center text-xs sm:text-sm text-indigo-200/80 max-w-xl mx-auto mb-6">
            {category.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {category.items.map((mod) => {
              const Icon = ICON_MAP[mod.icon] || Building2;
              return (
                <div
                  key={mod.title}
                  className="glass-card glass-card-hover rounded-[22px] p-5 flex flex-col"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center mb-3.5">
                    <Icon className="w-5 h-5 text-amber-300" />
                  </div>
                  <h3 className="hx-font-display text-base font-bold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-indigo-100/75 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
