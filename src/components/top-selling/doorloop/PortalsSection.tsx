"use client";

import { useState, type ComponentType } from "react";
import {
  Briefcase,
  Building,
  CheckCircle2,
  Home,
  Shield,
  Wrench,
} from "lucide-react";
import { DOORLOOP_IMAGES, ROLE_PORTALS, type RolePortal } from "./siteContent";

type IconComponent = ComponentType<{ className?: string }>;

const PORTAL_ICONS: Record<RolePortal["id"], IconComponent> = {
  manager: Briefcase,
  owner: Building,
  tenant: Home,
  staff: Wrench,
  admin: Shield,
};

export default function PortalsSection() {
  const [activeId, setActiveId] = useState<RolePortal["id"]>(
    ROLE_PORTALS[0].id
  );
  const activePortal =
    ROLE_PORTALS.find((p) => p.id === activeId) || ROLE_PORTALS[0];
  const ActiveIcon = PORTAL_ICONS[activePortal.id] || Briefcase;

  return (
    <section
      id="portals"
      className="dl-section-white relative py-10 sm:py-14 scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2">
            <span className="h-px w-8 bg-emerald-500" />
            <p className="dl-kicker text-xs font-bold uppercase tracking-widest">
              Role-Based Dashboards &amp; Portals
            </p>
          </div>
          <h2 className="dl-heading mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Tenant Portal, Owner Portal &amp; Property Manager Dashboards
          </h2>
          <p className="dl-secondary mt-3 text-base">
            Give property managers, landlords, owners, tenants, and maintenance
            staff a dedicated online workspace with exact role-based tools and
            permissions.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div
          className="dl-tablist mt-6 inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
          role="tablist"
          aria-label="Platform user portals"
        >
          {ROLE_PORTALS.map((portal) => {
            const Icon = PORTAL_ICONS[portal.id] || Briefcase;
            const isSelected = portal.id === activeId;
            return (
              <button
                key={portal.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(portal.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? "dl-bg-emerald-gradient text-white dl-shadow-emerald-glow"
                    : "dl-tab-inactive"
                }`}
              >
                <Icon className="h-4 w-4" />
                {portal.label}
              </button>
            );
          })}
        </div>

        {/* Active Portal Detail Card */}
        <div
          role="tabpanel"
          className="dl-portal-panel relative mt-6 overflow-hidden rounded-2xl"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 dl-bg-teal-hairline" />

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12 lg:items-center lg:p-7">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <div className="dl-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold">
                  <ActiveIcon className="h-3.5 w-3.5" />
                  {activePortal.badge}
                </div>
                <h3 className="dl-heading mt-4 text-xl font-extrabold sm:text-2xl">
                  {activePortal.title}
                </h3>
                <p className="dl-secondary mt-3 text-sm leading-relaxed sm:text-base">
                  {activePortal.description}
                </p>
              </div>

              <div className="dl-img-frame group relative overflow-hidden rounded-2xl shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={DOORLOOP_IMAGES.portalWorkspace}
                    alt={`${activePortal.label} portal inside Kiaan Property Management Software`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="dl-cap-box rounded-xl p-5 shadow-sm sm:p-6">
                <p className="dl-kicker text-xs font-bold uppercase tracking-widest">
                  Included {activePortal.label} Capabilities
                </p>
                <ul className="mt-4 space-y-2.5">
                  {activePortal.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="dl-cap-item flex items-start gap-3 rounded-lg p-2.5 text-sm transition-colors"
                    >
                      <span className="dl-cap-icon mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
