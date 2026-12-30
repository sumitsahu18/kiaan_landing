"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  Copy,
  Check,
  Info,
  AlertCircle,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import {
  COMPANY_INFO,
  ENQUIRY_INTEREST_OPTIONS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from "./siteConfig";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmitStatus =
  | { type: "delivered"; text: string }
  | {
      type: "mailto-fallback";
      mailtoHref: string;
      whatsappHref: string;
      text: string;
    }
  | null;

const INITIAL_FORM: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  interest: ENQUIRY_INTEREST_OPTIONS[0],
  message: "",
};

export default function EnquirySection() {
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message =
        "Please enter a brief message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatEnquirySummary = () => {
    return [
      `Hello ${COMPANY_INFO.name},`,
      "",
      "New Product Enquiry Details:",
      `Full Name: ${formData.fullName.trim()}`,
      `Company / Clinic Name: ${formData.companyName.trim() || "Not provided"}`,
      `Email Address: ${formData.email.trim()}`,
      `Phone Number: ${formData.phone.trim()}`,
      `Interested In: ${formData.interest}`,
      "",
      "Message:",
      formData.message.trim(),
    ].join("\n");
  };

  const handleChange =
    (field: keyof FormState) =>
    (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setIsSubmitting(true);
    const subject = `Product Enquiry: ${formData.interest} — ${formData.fullName.trim()}`;
    const body = formatEnquirySummary();
    const mailtoHref = buildMailtoUrl({ subject, body });

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = (await res.json()) as { delivered?: boolean };
        if (data?.delivered) {
          setStatus({
            type: "delivered",
            text: `Your enquiry has been sent to ${COMPANY_INFO.email}.`,
          });
          setFormData(INITIAL_FORM);
          return;
        }
      }

      window.location.href = mailtoHref;
      setStatus({
        type: "mailto-fallback",
        mailtoHref,
        whatsappHref: buildWhatsAppUrl(body),
        text: `Your default email application has been opened with a pre-filled enquiry addressed to ${COMPANY_INFO.email}. Please click Send in your email app to complete submission, or send directly via WhatsApp below.`,
      });
    } catch {
      window.location.href = mailtoHref;
      setStatus({
        type: "mailto-fallback",
        mailtoHref,
        whatsappHref: buildWhatsAppUrl(body),
        text: `Your default email application has been opened with a pre-filled enquiry addressed to ${COMPANY_INFO.email}. Please click Send in your email app, or use WhatsApp below.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatEnquirySummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const inputCls = "w-full pl-10 pr-3.5 py-2.5 rounded-xl text-sm m-input";

  return (
    <section
      id="enquiry"
      className="m-section-divider relative overflow-hidden py-10 lg:py-12 scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] rounded-full blur-[130px]"
        style={{ background: "var(--m-orb-1)" }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-7">
          <p className="inline-flex items-center px-3 py-1 rounded-full m-glass-pill text-[11px] font-bold uppercase tracking-widest m-text-brand mb-2">
            Enquiry &amp; Contact
          </p>
          <h2 className="m-font-display font-bold text-2xl sm:text-3xl m-text-primary tracking-tight">
            Request a Live Demo or Custom Clinic Setup
          </h2>
          <p className="mt-2 text-sm sm:text-base m-text-secondary leading-relaxed">
            Connect with {COMPANY_INFO.name} to explore the Medical Billing
            &amp; Clinical Documentation Platform, request a walkthrough, or
            discuss custom requirements.
          </p>
        </div>

        <div className="rounded-3xl m-glass-panel overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Panel: Clinic Photo Backdrop + Balanced Gradient Overlay */}
          <div className="lg:col-span-5 relative flex flex-col justify-between p-6 sm:p-8 text-white bg-slate-950 overflow-hidden">
            <img
              src="/images/top-selling/midcare/images/hero-clinic.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-85"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/50 to-slate-950/90"
            />

            <div className="relative z-10 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/25 shadow-md shrink-0">
                  <img
                    src={COMPANY_INFO.logoPath}
                    alt={`${COMPANY_INFO.name} Logo`}
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <div className="min-w-0 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
                  <p className="m-font-display font-bold text-base text-white leading-tight truncate">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-xs font-semibold text-teal-300 truncate">
                    {COMPANY_INFO.productName}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950/60 backdrop-blur-md border border-white/20 shadow-lg">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Direct Contact Details
                </p>
                <p className="text-xs text-slate-100 leading-relaxed">
                  Reach our team directly via email, phone, or WhatsApp for live
                  demos, pricing, and custom clinic deployment.
                </p>
              </div>

              <div className="px-4 py-1 rounded-2xl bg-slate-950/55 backdrop-blur-md border border-white/15 divide-y divide-white/15">
                <a
                  href={buildMailtoUrl({
                    subject: `Enquiry — ${COMPANY_INFO.productName}`,
                  })}
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <Mail className="w-4 h-4 text-teal-300 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors break-all">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-3.5 py-3.5 group"
                >
                  <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Call / WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 py-3.5">
                  <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {COMPANY_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-auto">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Instantly on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Panel: Frosted Glass Enquiry Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div
                className="pb-3"
                style={{ borderBottom: "1px solid var(--m-border-divider)" }}
              >
                <h3 className="m-font-display font-bold text-lg m-text-primary">
                  Send an Enquiry
                </h3>
                <p className="text-xs m-text-muted mt-0.5">
                  Enquiries are addressed directly to{" "}
                  <span className="font-semibold m-text-brand">
                    {COMPANY_INFO.email}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="mc-fullName"
                    className="block text-xs font-semibold m-text-secondary mb-1"
                  >
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 m-text-muted" />
                    <input
                      id="mc-fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange("fullName")}
                      placeholder="Dr. Rajesh Sharma"
                      className={inputCls}
                    />
                  </div>
                  {errors.fullName && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--m-text-rose)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mc-companyName"
                    className="block text-xs font-semibold m-text-secondary mb-1"
                  >
                    Company / Clinic Name
                  </label>
                  <div className="relative">
                    <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 m-text-muted" />
                    <input
                      id="mc-companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={handleChange("companyName")}
                      placeholder="CarePlus Medical Group"
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="mc-email"
                    className="block text-xs font-semibold m-text-secondary mb-1"
                  >
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 m-text-muted" />
                    <input
                      id="mc-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange("email")}
                      placeholder="you@clinic.com"
                      className={inputCls}
                    />
                  </div>
                  {errors.email && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--m-text-rose)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mc-phone"
                    className="block text-xs font-semibold m-text-secondary mb-1"
                  >
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 m-text-muted" />
                    <input
                      id="mc-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange("phone")}
                      placeholder="+91 98765 43210"
                      className={inputCls}
                    />
                  </div>
                  {errors.phone && (
                    <p
                      className="mt-1 text-xs flex items-center gap-1"
                      style={{ color: "var(--m-text-rose)" }}
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="mc-interest"
                  className="block text-xs font-semibold m-text-secondary mb-1"
                >
                  Interested In / Requirement
                </label>
                <div className="relative">
                  <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 m-text-muted" />
                  <select
                    id="mc-interest"
                    value={formData.interest}
                    onChange={handleChange("interest")}
                    className={inputCls}
                  >
                    {ENQUIRY_INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="mc-message"
                  className="block text-xs font-semibold m-text-secondary mb-1"
                >
                  Message <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 w-4 h-4 m-text-muted" />
                  <textarea
                    id="mc-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange("message")}
                    placeholder="Tell us about your clinic size, provider specialties, or demo preferences..."
                    className={`${inputCls} resize-y`}
                  />
                </div>
                {errors.message && (
                  <p
                    className="mt-1 text-xs flex items-center gap-1"
                    style={{ color: "var(--m-text-rose)" }}
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.message}
                  </p>
                )}
              </div>

              {status?.type === "mailto-fallback" && (
                <div
                  className="p-3.5 rounded-xl space-y-2.5"
                  style={{
                    backgroundColor: "var(--m-bg-fallback)",
                    border: "1px solid var(--m-border-brand-pill)",
                  }}
                >
                  <div className="flex items-start gap-2 text-xs m-text-primary">
                    <Info className="w-4 h-4 m-text-brand-icon shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{status.text}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={status.mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email App Again
                    </a>
                    <a
                      href={status.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold m-text-secondary transition-colors cursor-pointer"
                      style={{
                        backgroundColor: "var(--m-bg-copy-btn)",
                        border: "1px solid var(--m-border-copy-btn)",
                      }}
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Enquiry Text
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {status?.type === "delivered" && (
                <div
                  className="p-3.5 rounded-xl text-sm"
                  style={{
                    backgroundColor: "var(--m-bg-delivered)",
                    border: "1px solid var(--m-border-delivered)",
                    color: "var(--m-text-delivered)",
                  }}
                >
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl m-btn-brand font-semibold text-sm disabled:opacity-60 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Preparing Enquiry..." : "Submit Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
