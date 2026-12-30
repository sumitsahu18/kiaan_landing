import type { ComponentType } from "react";
import {
  Building2,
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
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-2">
            <span className="h-px w-6 bg-emerald-500" />
            <p className="dl-kicker text-xs font-bold uppercase tracking-widest">
              Core Modules &amp; Capabilities
            </p>
            <span className="h-px w-6 bg-emerald-500" />
          </div>
          <h2 className="dl-heading mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Everything Required to Manage Modern Real Estate Operations
          </h2>
        </div>

        <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon] || Building2;
            return (
              <div
                key={mod.id}
                className="dl-feature-card group flex items-start gap-3.5 rounded-xl p-4 shadow-sm"
              >
                <div className="dl-mod-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-lg">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="dl-heading text-sm font-bold">{mod.title}</h3>
                  <p className="dl-muted mt-1 text-xs leading-relaxed">
                    {mod.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
