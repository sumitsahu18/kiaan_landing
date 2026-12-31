import {
  Sliders,
  UserPlus,
  Repeat,
  BarChart2,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "./siteConfig";

interface WorkflowStep {
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: WorkflowStep[] = [
  {
    step: "01",
    icon: Sliders,
    title: "Configure Plans & Payment QR",
    description:
      "Set up your gym profile, membership tiers, notification templates, and custom UPI/QR details in minutes.",
  },
  {
    step: "02",
    icon: UserPlus,
    title: "Onboard Members & Issue Invoices",
    description:
      "Assign plans, generate instant invoices, and collect payments via UPI QR, Cash, or Card at the front desk.",
  },
  {
    step: "03",
    icon: Repeat,
    title: "Automate Billing & Dunning",
    description:
      "Run recurring billing cycles, send Email/SMS reminders, and trigger smart dunning retries on overdue dues.",
  },
  {
    step: "04",
    icon: BarChart2,
    title: "Track Revenue & Retention",
    description:
      "Monitor active MRR, renewals, and churn metrics live—and export financial reports to CSV or PDF anytime.",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="py-10 lg:py-12 border-t scroll-mt-24"
      style={{
        backgroundColor: "var(--g-bg-workflow)",
        borderColor: "var(--g-border-subtle)",
      }}
    >
      <div className="g-section-container">
        <div className="max-w-2xl mb-7 space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF4D1C]">
            How It Works
          </span>
          <h2
            className="g-font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--g-text-primary)" }}
          >
            Gym Membership Tracking &amp; Automated Billing in 4 Steps
          </h2>
          <p className="text-sm" style={{ color: "var(--g-text-muted)" }}>
            Online gym billing software built for gym owners and front-desk teams—from plan setup
            and automated renewals to revenue reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Compact Inline 01-04 Steps */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="g-workflow-card p-4 sm:p-5 rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-2.5">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-[#FF4D1C] text-white g-font-display text-xs font-bold tracking-wider">
                        {item.step}
                      </span>
                      <div
                        className="w-8 h-8 rounded-lg text-[#FF4D1C] flex items-center justify-center"
                        style={{ backgroundColor: "var(--g-bg-workflow-icon)" }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3
                      className="g-font-display text-sm sm:text-base font-bold mb-1.5"
                      style={{ color: "var(--g-text-primary)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--g-text-muted)" }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Matched-Height Gym Studio Visual */}
          <div className="lg:col-span-5">
            <div
              className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border"
              style={{
                borderColor: "var(--g-border-card)",
                boxShadow: "var(--g-shadow-soft)",
              }}
            >
              <img
                src={siteConfig.images.workflow}
                alt="Gym management software workflow for membership billing, automated renewals, and revenue reports"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#090A0D]/80 backdrop-blur-md border border-white/15 text-white">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold mb-0.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Go Live in Under 48 Hours</span>
                </div>
                <p className="text-[11px] sm:text-xs text-stone-300 leading-snug">
                  Our team handles complete deployment, custom branding, and staff walkthroughs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
