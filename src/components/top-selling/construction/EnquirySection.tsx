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
  ExternalLink,
  User,
  Building2,
  Layers,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { COMPANY, getMailtoUrl, getWhatsAppUrl } from "./company";
import { ENQUIRY_INTERESTS } from "./platformData";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

interface ResultState {
  status: "error" | "sent" | "mailto_fallback";
  message: string;
  mailtoHref?: string;
  whatsappHref?: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  interest: ENQUIRY_INTERESTS[0],
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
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
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.interest.trim()) nextErrors.interest = "Please select a requirement.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const buildPrefilledLinks = (data: FormState) => {
    const subject = `Construction SaaS Enquiry: ${data.interest} — ${data.fullName}`;
    const bodyLines = [
      `Hello ${COMPANY.name} Team,`,
      "",
      "I would like to enquire about your Construction Management Software.",
      "",
      `Full Name: ${data.fullName}`,
      `Company Name: ${data.companyName || "Not provided"}`,
      `Email Address: ${data.email}`,
      `Phone Number: ${data.phone}`,
      `Interested In: ${data.interest}`,
      "",
      "Message:",
      data.message,
    ];
    const bodyText = bodyLines.join("\n");
    return {
      mailtoHref: getMailtoUrl({ subject, body: bodyText }),
      whatsappHref: getWhatsAppUrl(bodyText),
    };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();
      const links = buildPrefilledLinks(form);

      if (!response.ok) {
        setResult({
          status: "error",
          message: payload?.message || "Please check your details and try again.",
        });
      } else if (payload.status === "sent") {
        setResult({
          status: "sent",
          message: payload.message,
        });
        setForm(INITIAL_FORM);
      } else {
        setResult({
          status: "mailto_fallback",
          message: payload.message,
          mailtoHref: links.mailtoHref,
          whatsappHref: links.whatsappHref,
        });
      }
    } catch {
      const links = buildPrefilledLinks(form);
      setResult({
        status: "mailto_fallback",
        message:
          "Use the pre-filled email or WhatsApp button below to send your enquiry directly to our team.",
        mailtoHref: links.mailtoHref,
        whatsappHref: links.whatsappHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="relative py-10 lg:py-12 overflow-hidden transition-colors scroll-mt-24"
      style={{ backgroundColor: "var(--c-bg-section-alt)" }}
    >
      {/* Ambient Glass Backdrop Glows & Blueprint Texture */}
      <div className="absolute inset-0 blueprint-grid-subtle pointer-events-none" />
      <div
        className="absolute -top-24 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle, #155dff 0%, transparent 70%)" }}
      />
      <div
        className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #c9962b 0%, transparent 70%)" }}
      />

      <div className="container-main relative z-10">
        {/* Clean Centered Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="section-kicker justify-center mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#155dff]" />
            Direct Product Enquiry
          </div>
          <div className="section-bar mx-auto mb-4" />
          <h2
            className="c-font-display text-4xl sm:text-5xl lg:text-[54px] leading-none mb-2"
            style={{ color: "var(--c-text-primary)" }}
          >
            REQUEST A FREE DEMO OR PRICING QUOTE
          </h2>
          <p className="text-sm" style={{ color: "var(--c-text-secondary)" }}>
            Speak directly with {COMPANY.name} in {COMPANY.location} for a construction
            management software live demo, white-label deployment, or custom pricing.
          </p>
        </div>

        {/* Unified Equal-Height 2-Column Glass Card */}
        <div
          className="max-w-6xl mx-auto rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch backdrop-blur-2xl border"
          style={{
            backgroundColor: "var(--c-glass-bg)",
            borderColor: "var(--c-glass-border)",
            boxShadow: "var(--c-glass-shadow)",
          }}
        >
          {/* LEFT PANEL: Frosted Glass Dark Architectural Panel */}
          <div className="lg:col-span-5 relative flex flex-col justify-between p-7 sm:p-8 text-white overflow-hidden">
            <img
              src={COMPANY.contactBackdropPath}
              alt="Construction management software demo and custom pricing consultation"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b1222]/90 via-[#0f1c38]/85 to-[#0b1222]/94 backdrop-blur-[3px]" />

            <div className="relative z-10 flex flex-col h-full">
              {/* Brand Lockup */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-full overflow-hidden border border-[#d4a238]/70 bg-black shrink-0 shadow-md">
                  <img
                    src={COMPANY.logoPath}
                    alt={`${COMPANY.name} Logo`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="c-font-display text-2xl tracking-wide leading-none text-white">
                    {COMPANY.name}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-300 mt-1">
                    {COMPANY.productName}
                  </div>
                </div>
              </div>

              {/* Frosted Glass Highlight Box */}
              <div className="rounded-2xl p-4 mb-6 bg-white/[0.08] border border-white/15 backdrop-blur-md shadow-inner">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#e6b84c] mb-1">
                  <Sparkles size={13} />
                  Ready for Your Job Sites
                </div>
                <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                  Get a guided walkthrough of multi-project tracking, GPS crew clock-ins,
                  blueprint viewers, daily logs, and white-label deployment.
                </p>
              </div>

              {/* Divider-Separated Contact Info Rows */}
              <div className="divide-y divide-white/15 mb-7">
                <a
                  href={getMailtoUrl({
                    subject: "Construction Management Software Enquiry",
                    body: `Hello ${COMPANY.name} Team,\n\nI would like to request more information and a product demo for your Construction Management Software.\n`,
                  })}
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <Mail size={18} className="text-blue-400 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Email Us Directly
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors break-all">
                      {COMPANY.email}
                    </div>
                  </div>
                </a>

                <a href={COMPANY.phoneHref} className="flex items-center gap-3.5 py-3.5 group">
                  <Phone size={18} className="text-blue-400 shrink-0" />
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Call / WhatsApp
                    </div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {COMPANY.phoneDisplay}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 py-3.5">
                  <MapPin size={18} className="text-blue-400 shrink-0" />
                  <div>
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-white">{COMPANY.location}</div>
                  </div>
                </div>
              </div>

              {/* Pinned Bottom Full-Width WhatsApp CTA */}
              <div className="mt-auto pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-all shadow-lg shadow-[#25D366]/25"
                >
                  <MessageCircle size={18} />
                  Chat Instantly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Frosted Glass Enquiry Form with Leading Icons */}
          <div className="lg:col-span-7 p-7 sm:p-8 flex flex-col justify-center backdrop-blur-xl">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="c-fullName"
                    className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--c-text-secondary)" }}
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: "var(--c-text-muted)" }}
                    />
                    <input
                      id="c-fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rajesh Sharma"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff]"
                      style={{
                        backgroundColor: "var(--c-glass-input-bg)",
                        borderColor: errors.fullName ? "#ef4444" : "var(--c-border-subtle)",
                        color: "var(--c-text-primary)",
                      }}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="c-companyName"
                    className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--c-text-secondary)" }}
                  >
                    Company Name
                  </label>
                  <div className="relative">
                    <Building2
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: "var(--c-text-muted)" }}
                    />
                    <input
                      id="c-companyName"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Apex Builders Pvt. Ltd."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff]"
                      style={{
                        backgroundColor: "var(--c-glass-input-bg)",
                        borderColor: "var(--c-border-subtle)",
                        color: "var(--c-text-primary)",
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--c-text-secondary)" }}
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: "var(--c-text-muted)" }}
                    />
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff]"
                      style={{
                        backgroundColor: "var(--c-glass-input-bg)",
                        borderColor: errors.email ? "#ef4444" : "var(--c-border-subtle)",
                        color: "var(--c-text-primary)",
                      }}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="c-phone"
                    className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--c-text-secondary)" }}
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: "var(--c-text-muted)" }}
                    />
                    <input
                      id="c-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff]"
                      style={{
                        backgroundColor: "var(--c-glass-input-bg)",
                        borderColor: errors.phone ? "#ef4444" : "var(--c-border-subtle)",
                        color: "var(--c-text-primary)",
                      }}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              {/* Requirement Dropdown */}
              <div>
                <label
                  htmlFor="c-interest"
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  Requirement *
                </label>
                <div className="relative">
                  <Layers
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "var(--c-text-muted)" }}
                  />
                  <select
                    id="c-interest"
                    name="interest"
                    value={form.interest}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff]"
                    style={{
                      backgroundColor: "var(--c-glass-input-bg)",
                      borderColor: errors.interest ? "#ef4444" : "var(--c-border-subtle)",
                      color: "var(--c-text-primary)",
                    }}
                  >
                    {ENQUIRY_INTERESTS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                {errors.interest && (
                  <p className="text-xs text-red-500 mt-1">{errors.interest}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="c-message"
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: "var(--c-text-secondary)" }}
                >
                  Project / Requirement Details *
                </label>
                <div className="relative">
                  <MessageSquare
                    size={16}
                    className="absolute left-3.5 top-3.5 pointer-events-none"
                    style={{ color: "var(--c-text-muted)" }}
                  />
                  <textarea
                    id="c-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your team size, active sites, or specific modules you would like to see in the demo..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border backdrop-blur-md focus:ring-2 focus:ring-[#155dff]/25 focus:border-[#155dff] resize-y"
                    style={{
                      backgroundColor: "var(--c-glass-input-bg)",
                      borderColor: errors.message ? "#ef4444" : "var(--c-border-subtle)",
                      color: "var(--c-text-primary)",
                    }}
                  />
                </div>
                {errors.message && (
                  <p className="text-xs text-red-500 mt-1">{errors.message}</p>
                )}
              </div>

              {/* Result Feedback Banners */}
              {result?.status === "error" && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-sm text-red-500">
                  <AlertCircle size={17} className="shrink-0 mt-0.5" />
                  <span>{result.message}</span>
                </div>
              )}

              {result?.status === "sent" && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-2.5 text-sm text-emerald-500">
                  <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
                  <span>{result.message}</span>
                </div>
              )}

              {result?.status === "mailto_fallback" && (
                <div
                  className="p-4 rounded-2xl border backdrop-blur-md space-y-3"
                  style={{
                    backgroundColor: "var(--c-accent-blue-soft)",
                    borderColor: "var(--c-accent-blue-border)",
                  }}
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={17} className="text-[#155dff] shrink-0 mt-0.5" />
                    <div
                      className="text-xs sm:text-sm leading-relaxed"
                      style={{ color: "var(--c-text-primary)" }}
                    >
                      <strong className="block mb-0.5">
                        Ready to Send to {COMPANY.email}
                      </strong>
                      {result.message}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-6">
                    {result.mailtoHref && (
                      <a href={result.mailtoHref} className="c-btn-primary !py-2 !px-3.5 text-xs">
                        <Mail size={14} /> Open in Email App <ExternalLink size={13} />
                      </a>
                    )}
                    {result.whatsappHref && (
                      <a
                        href={result.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
                      >
                        <MessageCircle size={14} /> Send via WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}

              {/* Full-Width Submit Enquiry Button */}
              <button
                type="submit"
                disabled={submitting}
                className="c-btn-primary w-full !py-3.5 text-sm disabled:opacity-60"
              >
                <Send size={15} />
                {submitting ? "Preparing Enquiry..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
