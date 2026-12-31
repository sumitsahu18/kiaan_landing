import type { ComponentType } from "react";
import {
  Building2,
  CheckCircle2,
  FileSignature,
  Wallet,
  Landmark,
  Wrench,
  FolderLock,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import { FEATURE_MODULES, type FeatureModule } from "./siteContent";

type IconComponent = ComponentType<{ className?: string }>;

const ICON_MAP: Record<FeatureModule["icon"], IconComponent> = {
  Building2,
  FileSignature,
  Wallet,
  Landmark,
  Wrench,
  FolderLock,
  MessageSquare,
  BarChart3,
};

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="dl-section-alt relative overflow-hidden border-y py-10 sm:py-12 scroll-mt-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-emerald-500" />
            <p className="dl-kicker text-xs font-bold uppercase tracking-widest">
              Core Modules &amp; Capabilities
            </p>
            <span className="h-px w-6 bg-emerald-500" />
          </div>
          <h2 className="dl-heading mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Property Management Software Modules for Rental &amp; Real Estate
            Operations
          </h2>
          <p className="dl-muted mx-auto mt-2 max-w-2xl text-xs sm:text-sm">
            From property CRM and online rent collection to double-entry
            accounting, work orders, e-signatures, and financial reporting—every
            workflow runs inside one cloud-based property management system.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon] || Building2;
            return (
              <div
                key={mod.id}
                className="dl-feature-card group flex flex-col gap-3 rounded-xl p-4 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="dl-mod-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="dl-heading text-sm font-bold leading-snug">
                      {mod.title}
                    </h3>
                    <p className="dl-muted mt-1 text-xs leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                {mod.highlights.length > 0 && (
                  <ul className="mt-auto space-y-1.5 border-t border-emerald-500/15 pt-2.5">
                    {mod.highlights.map((item) => (
                      <li
                        key={item}
                        className="dl-secondary flex items-start gap-1.5 text-[11px] leading-snug"
                      >
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
