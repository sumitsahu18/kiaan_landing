"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  AlertCircle,
  CheckCircle2,
  Info,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { siteConfig, buildMailtoUrl, buildWhatsAppUrl } from "./siteConfig";
import { interestOptions } from "./landingData";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

interface ResultState {
  type: "error" | "sent" | "mailto_fallback";
  message: string;
  mailtoHref?: string;
  whatsappHref?: string;
  recipient?: string;
}

const initialForm: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  interest: interestOptions[0],
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ResultState | null>(null);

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

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.companyName.trim()) nextErrors.companyName = "Company name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.interest.trim()) nextErrors.interest = "Please select an area of interest.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a brief message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPrefilledWhatsAppMessage = () => {
    return [
      `Hello ${siteConfig.companyName},`,
      `I would like to enquire about ${siteConfig.productName}.`,
      ``,
      `Name: ${form.fullName}`,
      `Company: ${form.companyName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Requirement: ${form.interest}`,
      `Message: ${form.message}`,
    ].join("\n");
  };

  const buildFallbackResult = (notice?: string): ResultState => {
    const fallbackSubject = `Product Enquiry: ${form.interest} — ${form.companyName}`;
    const fallbackBody = buildPrefilledWhatsAppMessage();
    return {
      type: "mailto_fallback",
      message:
        notice ||
        `Use the pre-filled Email or WhatsApp button below to send your enquiry directly to ${siteConfig.email}.`,
      mailtoHref: buildMailtoUrl({ subject: fallbackSubject, body: fallbackBody }),
      whatsappHref: buildWhatsAppUrl(fallbackBody),
      recipient: siteConfig.email,
    };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setResult(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        setResult(buildFallbackResult());
        return;
      }

      const data = (await response.json()) as {
        status?: string;
        message?: string;
        error?: string;
        subject?: string;
        body?: string;
        notice?: string;
        recipient?: string;
      };

      if (!response.ok) {
        if (response.status === 404 || response.status === 405) {
          setResult(buildFallbackResult());
          return;
        }
        setResult({
          type: "error",
          message: data.error || "Please check your inputs and try again.",
        });
        return;
      }

      if (data.status === "sent") {
        setResult({
          type: "sent",
          message:
            data.message ||
            `Your enquiry has been sent to ${siteConfig.email}. Our team will contact you shortly.`,
        });
        setForm(initialForm);
      } else {
        const mailtoHref = buildMailtoUrl({
          subject: data.subject,
          body: data.body,
        });
        const whatsappHref = buildWhatsAppUrl(buildPrefilledWhatsAppMessage());

        setResult({
          type: "mailto_fallback",
          message:
            data.notice ||
            `Send your pre-filled enquiry directly to ${siteConfig.email} using your email app or WhatsApp below.`,
          mailtoHref,
          whatsappHref,
          recipient: data.recipient || siteConfig.email,
        });
      }
    } catch {
      setResult(buildFallbackResult());
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="py-10 lg:py-12 border-t relative overflow-hidden scroll-mt-24"
      style={{ borderColor: "var(--l-border-section)" }}
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/4 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--l-enquiry-glow-1)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-1/4 h-72 w-72 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--l-enquiry-glow-2)" }}
      />

      <div className="l-section-container relative">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <p
            className="text-xs font-bold uppercase tracking-[0.16em] mb-2"
            style={{ color: "var(--l-text-accent)" }}
          >
            Enquiry &amp; Consultation
          </p>
          <h2
            className="l-font-display text-2xl sm:text-3xl font-bold tracking-tight"
            style={{ color: "var(--l-text-primary)" }}
          >
            Request a Warehouse Management Software Free Demo &amp; Pricing Quote
          </h2>
        </div>

        {/* Unified Equal-Height 2-Column Glassmorphism Card */}
        <div
          className="max-w-6xl mx-auto rounded-3xl overflow-hidden backdrop-blur-2xl border"
          style={{
            backgroundColor: "var(--l-enquiry-card-bg)",
            borderColor: "var(--l-enquiry-card-border)",
            boxShadow: "var(--l-shadow-soft-lg)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Panel: Frosted Dark Theme-Matched Info Column */}
            <div className="lg:col-span-5 relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 text-white">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <img
                  src={siteConfig.images.warehouseScanning}
                  alt=""
                  className="h-full w-full object-cover object-center scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#07090E]/82 via-[#07090E]/68 to-[#07090E]/92 backdrop-blur-[1px]" />
              </div>

              <div className="relative z-10 flex flex-col h-full">
                {/* Brand Logo & Lockup */}
                <div className="flex items-center gap-3.5 pb-5 border-b border-white/10">
                  <div className="h-12 w-12 rounded-full overflow-hidden ring-2 ring-[#E0AD3A]/60 bg-black shrink-0 shadow-md">
                    <img
                      src={siteConfig.logoPath}
                      alt={`${siteConfig.companyName} Logo`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="l-font-display font-bold text-lg text-white leading-tight">
                      {siteConfig.companyName}
                    </p>
                    <p className="text-xs font-medium text-[#E9C366] mt-0.5">
                      {siteConfig.productName}
                    </p>
                  </div>
                </div>

                {/* Highlight Box */}
                <div className="mt-5 rounded-xl bg-[#07090E]/50 border border-white/20 backdrop-blur-md p-4">
                  <div className="flex items-center gap-2 text-[#E9C366] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    <span>Direct Engineering Team</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Get a live walkthrough of dispatch, driver POD, yard management, and
                    accounts—plus full source code &amp; white-label deployment support.
                  </p>
                </div>

                {/* Divider-Separated Contact Rows */}
                <div className="mt-6 divide-y divide-white/10">
                  <a
                    href={buildMailtoUrl()}
                    className="py-3.5 flex items-center gap-3.5 group"
                  >
                    <Mail className="h-4 w-4 text-[#E0AD3A] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-[#E9C366] transition-colors truncate">
                        {siteConfig.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={siteConfig.phoneHref}
                    className="py-3.5 flex items-center gap-3.5 group"
                  >
                    <Phone className="h-4 w-4 text-[#E0AD3A] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Phone / WhatsApp
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-[#E9C366] transition-colors">
                        {siteConfig.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="py-3.5 flex items-center gap-3.5">
                    <MapPin className="h-4 w-4 text-[#E0AD3A] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-white">{siteConfig.location}</p>
                    </div>
                  </div>
                </div>

                {/* Pinned Bottom Full-Width WhatsApp CTA */}
                <div className="mt-auto pt-6">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 h-12 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-lg"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>Chat Instantly on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Panel: Translucent Glass Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <div className="mb-5">
                <h3
                  className="l-font-display text-xl font-bold"
                  style={{ color: "var(--l-text-primary)" }}
                >
                  Send an Enquiry
                </h3>
                <p
                  className="mt-1 text-xs sm:text-sm"
                  style={{ color: "var(--l-text-muted)" }}
                >
                  Enquiries are addressed directly to{" "}
                  <a
                    href={buildMailtoUrl()}
                    className="l-link-accent font-semibold"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="l-fullName"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--l-text-secondary)" }}
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
                        style={{ color: "var(--l-text-muted)" }}
                      />
                      <input
                        id="l-fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="l-glass-input h-11"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label
                      htmlFor="l-companyName"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--l-text-secondary)" }}
                    >
                      Company Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Building2
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
                        style={{ color: "var(--l-text-muted)" }}
                      />
                      <input
                        id="l-companyName"
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Your transport or business name"
                        className="l-glass-input h-11"
                      />
                    </div>
                    {errors.companyName && (
                      <p className="mt-1 text-xs text-rose-500">{errors.companyName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="l-email"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--l-text-secondary)" }}
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
                        style={{ color: "var(--l-text-muted)" }}
                      />
                      <input
                        id="l-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="l-glass-input h-11"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="l-phone"
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--l-text-secondary)" }}
                    >
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
                        style={{ color: "var(--l-text-muted)" }}
                      />
                      <input
                        id="l-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="l-glass-input h-11"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Interested In */}
                <div>
                  <label
                    htmlFor="l-interest"
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--l-text-secondary)" }}
                  >
                    Interested In / Requirement <span className="text-rose-500">*</span>
                  </label>
                  <div className="l-select-wrap">
                    <Briefcase
                      className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 z-10"
                      style={{ color: "var(--l-text-muted)" }}
                    />
                    <select
                      id="l-interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="l-glass-input h-11"
                    >
                      {interestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4"
                      style={{ color: "var(--l-text-muted)" }}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="l-message"
                    className="block text-xs font-semibold mb-1.5"
                    style={{ color: "var(--l-text-secondary)" }}
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquare
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4"
                      style={{ color: "var(--l-text-muted)" }}
                    />
                    <textarea
                      id="l-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your fleet size, transport type (car carrying, general freight, dangerous goods), or demo timing..."
                      className="l-glass-input py-3 resize-y"
                    />
                  </div>
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
                  )}
                </div>

                {/* Feedback Banners */}
                {result?.type === "error" && (
                  <div
                    className="rounded-xl p-3.5 border flex items-start gap-3 text-sm"
                    style={{
                      backgroundColor: "var(--l-error-bg)",
                      borderColor: "var(--l-error-border)",
                      color: "var(--l-error-text)",
                    }}
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{result.message}</span>
                  </div>
                )}

                {result?.type === "sent" && (
                  <div
                    className="rounded-xl p-3.5 border flex items-start gap-3 text-sm"
                    style={{
                      backgroundColor: "var(--l-sent-bg)",
                      borderColor: "var(--l-sent-border)",
                      color: "var(--l-sent-text)",
                    }}
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                    <span>{result.message}</span>
                  </div>
                )}

                {result?.type === "mailto_fallback" && (
                  <div
                    className="rounded-xl p-4 border space-y-3"
                    style={{
                      backgroundColor: "var(--l-warn-bg)",
                      borderColor: "var(--l-warn-border)",
                    }}
                  >
                    <div
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "var(--l-warn-text)" }}
                    >
                      <Info
                        className="h-5 w-5 shrink-0 mt-0.5"
                        style={{ color: "var(--l-warn-icon)" }}
                      />
                      <div>
                        <p className="font-semibold">
                          Enquiry Prepared — Action Required to Send
                        </p>
                        <p className="mt-1 text-xs sm:text-sm opacity-90">{result.message}</p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 pl-0 sm:pl-8">
                      {result.mailtoHref && (
                        <a
                          href={result.mailtoHref}
                          className="l-btn-primary inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Open in Email App ({result.recipient})</span>
                        </a>
                      )}
                      {result.whatsappHref && (
                        <a
                          href={result.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Send via WhatsApp Instead</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="l-btn-primary w-full h-12 rounded-xl font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  style={{ boxShadow: "var(--l-shadow-soft)" }}
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Preparing Enquiry..." : "Submit Enquiry"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
