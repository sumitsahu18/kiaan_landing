import {
  ArrowRight,
  ExternalLink,
  Dumbbell,
  QrCode,
  BellRing,
  Users,
  ShieldCheck,
  Flame,
  Smartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "./siteConfig";

interface DockCapability {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

const dockCapabilities: DockCapability[] = [
  {
    icon: Users,
    title: "Member & Plan Roster",
    subtitle: "Active, expiring & PT plans",
  },
  {
    icon: QrCode,
    title: "UPI QR & Cash Billing",
    subtitle: "Instant front-desk invoices",
  },
  {
    icon: BellRing,
    title: "Auto-Dunning Engine",
    subtitle: "Smart SMS & Email renewals",
  },
  {
    icon: ShieldCheck,
    title: "Multi-Branch SaaS",
    subtitle: "100% source code ownership",
  },
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#090A0D] text-white"
    >
      {/* Full-Bleed Cinematic Gym Background Image */}
      <img
        src={siteConfig.images.heroBg}
        alt="Cloud-based gym management software built for modern gyms, fitness clubs, and studios"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
      />

      {/* Directional Cinematic Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#090A0D]/95 via-[#090A0D]/82 to-[#090A0D]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#090A0D] via-transparent to-[#090A0D]/50"
      />

      {/* Subtle Warm Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-[420px] h-[340px] rounded-full bg-[#FF4D1C]/20 blur-[120px]"
      />

      <div className="g-section-container relative z-10 py-6 lg:py-7 space-y-4 lg:space-y-5">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          {/* Left: Bold Gym-First Editorial Copy */}
          <div className="lg:col-span-7 space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15">
              <Dumbbell className="w-3.5 h-3.5 text-[#FF6E42]" />
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-stone-100">
                {siteConfig.productName} &bull; Built for Fitness Clubs &amp; Gyms
              </span>
            </div>

            <h1 className="g-font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.08]">
              All-in-One{" "}
              <span className="g-ember-text-grad">Gym Management</span>{" "}
              Software
            </h1>

            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-amber-400">
              Built to Power Modern Gyms, Fitness Clubs &amp; Studios
            </p>

            <p className="text-xs sm:text-sm text-stone-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Cloud-based gym membership &amp; billing software to manage member onboarding,
              tiered workout plans, UPI QR &amp; cash payments, automated renewal reminders,
              and multi-branch revenue tracking from one system.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 pt-0.5">
              <a
                href="#special-offer"
                className="g-btn-ember-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm"
              >
                <Flame className="w-4 h-4 fill-current" />
                <span>View Pricing &amp; Offer</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 backdrop-blur-md text-white font-bold text-xs sm:text-sm transition-all"
              >
                <span>Free Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Sleek Frosted Gym Visual Showcase */}
          <div className="lg:col-span-5 space-y-2.5">
            <div
              className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#111318]/70 backdrop-blur-md"
              style={{ boxShadow: "0 24px 64px -16px rgba(0, 0, 0, 0.78)" }}
            >
              <div className="relative h-36 sm:h-40 w-full">
                <img
                  src={siteConfig.images.workflow}
                  alt="Gym front desk using Kiaan GymOS membership and billing software"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/25 to-transparent" />

                <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#090A0D]/80 backdrop-blur-md border border-white/15 text-[11px] font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Live Gym Operations</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      Front-Desk &amp; Admin Panel
                    </p>
                    <p className="g-font-display text-sm sm:text-base font-bold text-white">
                      UPI QR Payments &amp; Front-Desk Billing
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#FF4D1C] text-white text-[11px] font-bold shrink-0">
                    Billing Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/15">
                <div className="flex items-center justify-between text-stone-300 mb-0.5">
                  <span className="text-[11px] font-semibold">Renewal Rate</span>
                  <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <p className="g-font-display text-lg font-bold text-white leading-tight">98.4%</p>
                <p className="text-[10.5px] text-stone-400">Automated dunning alerts</p>
              </div>

              <div className="p-2.5 rounded-xl bg-white/[0.08] backdrop-blur-md border border-white/15">
                <div className="flex items-center justify-between text-stone-300 mb-0.5">
                  <span className="text-[11px] font-semibold">All Platforms</span>
                  <Smartphone className="w-3.5 h-3.5 text-[#FF6E42]" />
                </div>
                <p className="g-font-display text-lg font-bold text-white leading-tight">4-in-1</p>
                <p className="text-[10.5px] text-stone-400">Web, PWA, Android &amp; iOS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Full-Width Frosted Gym Capability Dock */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {dockCapabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="g-dock-card flex items-center gap-2.5 p-2.5 rounded-xl"
              >
                <div className="w-9 h-9 rounded-lg bg-[#FF4D1C]/20 text-[#FF6E42] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-stone-400 truncate">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
