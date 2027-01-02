import {
  Code2,
  Rocket,
  Wrench,
  MonitorSmartphone,
  Globe,
  Headphones,
  Gift,
  Clock,
  ArrowRight,
  MessageCircle,
  Sparkles,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "./siteConfig";

interface OfferDeliverable {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

const offerDeliverables: OfferDeliverable[] = [
  {
    icon: Code2,
    title: "Complete Source Code",
    subtitle: "With full ownership rights",
  },
  {
    icon: Rocket,
    title: "Deployment Support",
    subtitle: "Setup on your domain & server",
  },
  {
    icon: Wrench,
    title: "Basic Customization",
    subtitle: "Logo, brand colors & info",
  },
  {
    icon: MonitorSmartphone,
    title: "Multi-Platform Apps",
    subtitle: "Web + PWA + Android + iOS",
  },
  {
    icon: Globe,
    title: "Business Website",
    subtitle: "Professional company website",
  },
  {
    icon: Headphones,
    title: "Support & Guidance",
    subtitle: "Post-deployment assistance",
  },
];

export default function SpecialOfferSection() {
  const offerWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.companyName}, I am interested in the Special Launch Offer (₹15,000 – ₹25,000) for ${siteConfig.productName} with complete source code.`
  );

  return (
    <section
      id="special-offer"
      className="py-10 lg:py-12 border-t relative overflow-hidden scroll-mt-24"
      style={{
        borderColor: "var(--l-border-section)",
        backgroundColor: "var(--l-bg-section-alt)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-64 max-w-4xl rounded-full blur-3xl"
        style={{ backgroundColor: "var(--l-glow-bg)" }}
      />

      <div className="l-section-container relative space-y-7">
        {/* Compact "What You Will Get?" Strip */}
        <div>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#C89223]/50" />
            <h2
              className="l-font-display text-base sm:text-lg font-bold tracking-tight"
              style={{ color: "var(--l-text-primary)" }}
            >
              What You Will Get?
            </h2>
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#C89223]/50" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {offerDeliverables.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="l-glass-card l-offer-deliverable rounded-xl p-3.5 text-center flex flex-col items-center justify-start hover:-translate-y-0.5"
                >
                  <div className="l-offer-icon h-10 w-10 rounded-xl flex items-center justify-center mb-2.5 shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3
                    className="l-font-display text-xs sm:text-sm font-bold leading-snug"
                    style={{ color: "var(--l-text-primary)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1 text-[11px] sm:text-xs leading-snug"
                    style={{ color: "var(--l-text-muted)" }}
                  >
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Limited Time Launch Offer CTA Bar */}
        <div
          className="rounded-2xl overflow-hidden border border-[#C89223]/40 bg-gradient-to-r from-[#07090E]/92 via-[#0C1018]/90 to-[#583A16]/85 backdrop-blur-xl p-5 sm:p-6 relative"
          style={{ boxShadow: "var(--l-shadow-soft-lg)" }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#E0AD3A]/20 blur-3xl"
          />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#E9C366] via-[#E0AD3A] to-[#A87419] text-[#07090E] flex items-center justify-center shadow-lg shrink-0 ring-2 ring-[#F2DBA0]/40">
                <Gift className="h-7 w-7 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="l-font-display text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Limited Time Launch Offer!
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-300 max-w-xl">
                  Own a complete warehouse management software with dispatch &amp; fleet apps plus
                  a business website at a fraction of the actual cost.
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9C366]">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>Offer Valid for a Limited Period Only!</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full lg:w-auto shrink-0">
              <a
                href={siteConfig.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#E0AD3A] hover:bg-[#E9C366] text-[#07090E] font-bold text-sm transition-colors shadow-sm"
              >
                <span>Open Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={offerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
