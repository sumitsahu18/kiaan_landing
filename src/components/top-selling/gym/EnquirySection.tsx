"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  AlertCircle,
  Info,
  Copy,
  Check,
  ExternalLink,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { siteConfig, getMailtoUrl, getWhatsAppUrl } from "./siteConfig";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  requirement: string;
  message: string;
}

const requirementOptions: string[] = [
  "Special Launch Offer (₹15,000 – ₹25,000 Package)",
  "Single Gym Membership & Billing Setup",
  "Multi-Branch / Super Admin SaaS Deployment",
  "Live Product Demo & Walkthrough",
  "Custom Branding & Pricing Enquiry",
];

const initialForm: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  requirement: requirementOptions[0],
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedMailto, setPreparedMailto] = useState("");
  const [preparedText, setPreparedText] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.companyName.trim()) {
      nextErrors.companyName = "Please enter your gym or company name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Please enter your phone or WhatsApp number.";
    if (!form.message.trim()) {
      nextErrors.message = "Please share a brief message about your requirements.";
    }
    return nextErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormState;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const buildEnquiryDetails = () => {
    const subject = `Product Enquiry: ${form.requirement} — ${form.companyName.trim()}`;
    const body = [
      `Hello ${siteConfig.companyName} Team,`,
      "",
      `I would like to enquire about ${siteConfig.productName}.`,
      "",
      `Full Name: ${form.fullName.trim()}`,
      `Company / Gym Name: ${form.companyName.trim()}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Interested In: ${form.requirement}`,
      "",
      "Message:",
      form.message.trim(),
    ].join("\n");

    return { subject, body };
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMailto("");
      return;
    }

    const { subject, body } = buildEnquiryDetails();
    const mailtoHref = getMailtoUrl({ subject, body });
    setPreparedMailto(mailtoHref);
    setPreparedText(body);

    window.location.href = mailtoHref;
  };

  const handleCopyText = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative py-10 lg:py-12 border-t overflow-hidden scroll-mt-24"
      style={{
        backgroundColor: "var(--g-bg-contact)",
        borderColor: "var(--g-border-subtle)",
      }}
    >
      {/* Subtle Ambient Theme Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[380px] h-[380px] rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--g-contact-glow-1)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-[120px]"
        style={{ backgroundColor: "var(--g-contact-glow-2)" }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-7 space-y-2">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#FF4D1C]">
            Enquiry &amp; Contact
          </span>
          <h2
            className="g-font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--g-text-primary)" }}
          >
            Request a Gym Management Software Free Demo &amp; Pricing Quote
          </h2>
          <p className="text-sm" style={{ color: "var(--g-text-muted)" }}>
            Book a live walkthrough of {siteConfig.productName}, claim the launch offer, or
            discuss multi-branch gym deployment.
          </p>
        </div>

        {/* Flagship Unified Equal-Height 2-Column Glassmorphism Card */}
        <div className="g-glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Panel: Domain Image Backdrop + Frosted Gradient Overlay */}
          <div className="lg:col-span-5 relative flex flex-col justify-between p-6 sm:p-8 text-white overflow-hidden">
            <img
              src={siteConfig.images.contactBg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#090A0D]/92 via-[#23100A]/88 to-[#090A0D]/95 backdrop-blur-[2px]"
            />

            <div className="relative z-10 space-y-6">
              {/* Brand Logo & Lockup */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-xl overflow-hidden ring-2 ring-[#FF4D1C]/70 bg-[#090A0D] shrink-0"
                  style={{ boxShadow: "var(--g-shadow-ember-sm)" }}
                >
                  <img
                    src={siteConfig.logoPath}
                    alt={`${siteConfig.companyName} Logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="leading-tight">
                  <span className="block g-font-display text-lg font-bold text-white">
                    {siteConfig.companyName}
                  </span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#FF6E42]">
                    {siteConfig.productName}
                  </span>
                </div>
              </div>

              {/* Short Highlight Box */}
              <div className="p-4 rounded-2xl bg-white/[0.07] border border-white/15 backdrop-blur-md space-y-1">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Fast-Track Gym Deployment</span>
                </div>
                <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
                  Get complete source code, multi-platform apps, business website, and hands-on
                  server setup directly from our engineering team.
                </p>
              </div>

              {/* Clean Divider-Separated Contact Rows */}
              <div className="divide-y divide-white/12 border-y border-white/12">
                <a
                  href={getMailtoUrl({
                    subject: `Enquiry for ${siteConfig.productName}`,
                    body: `Hello ${siteConfig.companyName},\n\nI would like to know more about ${siteConfig.productName}.`,
                  })}
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <Mail className="w-4 h-4 text-[#FF6E42] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Email Us
                    </p>
                    <p className="text-sm font-semibold text-white truncate group-hover:text-[#FF6E42] transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <Phone className="w-4 h-4 text-[#FF6E42] shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Call / WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-[#FF6E42] transition-colors">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 py-3.5">
                  <MapPin className="w-4 h-4 text-[#FF6E42] shrink-0" />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white">{siteConfig.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width WhatsApp CTA Pinned at Bottom */}
            <div className="relative z-10 pt-6">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090A0D] font-bold text-sm transition-all shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Panel: Translucent Glass Form with Leading Icons */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="g-fullName"
                    className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--g-text-secondary)" }}
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="g-fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="g-glass-input"
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--g-error-text)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="g-companyName"
                    className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--g-text-secondary)" }}
                  >
                    Company / Gym Name *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="g-companyName"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Peak Fitness Studio"
                      className="g-glass-input"
                    />
                  </div>
                  {errors.companyName && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--g-error-text)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.companyName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="g-email"
                    className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--g-text-secondary)" }}
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="g-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@yourgym.com"
                      className="g-glass-input"
                    />
                  </div>
                  {errors.email && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--g-error-text)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="g-phone"
                    className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--g-text-secondary)" }}
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="g-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXXXXXXX"
                      className="g-glass-input"
                    />
                  </div>
                  {errors.phone && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--g-error-text)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="g-requirement"
                  className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--g-text-secondary)" }}
                >
                  Requirement
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                  <select
                    id="g-requirement"
                    name="requirement"
                    value={form.requirement}
                    onChange={handleChange}
                    className="g-glass-input appearance-none"
                  >
                    {requirementOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="g-message"
                  className="block text-[11px] font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--g-text-secondary)" }}
                >
                  Message *
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    id="g-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your gym size, branches, or launch timeline..."
                    className="g-glass-input resize-y"
                  />
                </div>
                {errors.message && (
                  <p
                    className="mt-1 text-xs flex items-center gap-1"
                    style={{ color: "var(--g-error-text)" }}
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="g-btn-ember w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Enquiry</span>
              </button>

              {preparedMailto && (
                <div className="p-3.5 rounded-xl border border-[#FF4D1C]/40 bg-[#FF4D1C]/10 space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#FF4D1C] shrink-0 mt-0.5" />
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold" style={{ color: "var(--g-notice-text)" }}>
                        Email draft ready for {siteConfig.email}.
                      </p>
                      <p style={{ color: "var(--g-notice-muted)" }}>
                        Click Send in your email client, or use one of the quick options below.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={preparedMailto}
                      className="g-btn-subtle inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Re-open Email Draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="g-btn-subtle inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>
                    <a
                      href={getWhatsAppUrl(preparedText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Send via WhatsApp Instead</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
