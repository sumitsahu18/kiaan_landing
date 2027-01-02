"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import {
  COMPANY,
  DOORLOOP_IMAGES,
  ENQUIRY_INTEREST_OPTIONS,
  getMailtoUrl,
  getWhatsAppUrl,
} from "./siteContent";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

interface StatusState {
  type: "sent" | "fallback" | "error";
  text: string;
  mailtoHref?: string;
  whatsappHref?: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  interest: ENQUIRY_INTEREST_OPTIONS[0],
  message: "",
};

export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof FormState;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.phone.trim()) nextErrors.phone = "Phone number is required.";
    if (!form.interest.trim()) nextErrors.interest = "Please select an option.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message =
        "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const buildDraftLinks = () => {
    const subject = `Product Enquiry: ${form.interest} — ${form.fullName.trim()}`;
    const bodyLines = [
      `Hello ${COMPANY.name} Team,`,
      "",
      "I would like to enquire about your Property Management Software.",
      "",
      `Full Name: ${form.fullName.trim()}`,
      `Company Name: ${form.companyName.trim() || "Not specified"}`,
      `Email Address: ${form.email.trim()}`,
      `Phone Number: ${form.phone.trim()}`,
      `Interested In: ${form.interest}`,
      "",
      "Message:",
      form.message.trim(),
    ];

    const bodyText = bodyLines.join("\n");
    const mailtoHref = getMailtoUrl({ subject, body: bodyText });
    const whatsappHref = getWhatsAppUrl(bodyText);

    return { mailtoHref, whatsappHref };
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error("Non-JSON response");
      }

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: string;
        error?: string;
      };

      if (response.ok && data.ok) {
        setStatus({
          type: "sent",
          text: `Thank you, ${form.fullName.trim()}. Your enquiry has been sent to ${COMPANY.email}.`,
        });
        setForm(INITIAL_FORM);
      } else if (data.mode === "mailto_fallback") {
        const { mailtoHref, whatsappHref } = buildDraftLinks();
        setStatus({
          type: "fallback",
          text: 'Automated server email delivery is not configured yet, so we have prepared your enquiry draft below. Click "Open Email App" to send it directly to info@kiaantechnology.com, or send it via WhatsApp.',
          mailtoHref,
          whatsappHref,
        });
      } else {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Could not process your enquiry. Please try again or contact us directly.",
        });
      }
    } catch {
      const { mailtoHref, whatsappHref } = buildDraftLinks();
      setStatus({
        type: "fallback",
        text: "Your pre-filled enquiry is ready below. Use the buttons to send it directly via email or WhatsApp.",
        mailtoHref,
        whatsappHref,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enquiry"
      className="dl-section-alt relative overflow-hidden border-t py-12 sm:py-16 scroll-mt-24"
    >
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="dl-badge inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Enquiry &amp; Live Demo
          </div>
          <h2 className="dl-heading mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Request a Property Management Software Free Demo or Pricing Quote
          </h2>
          <p className="dl-secondary mt-2 text-sm">
            Book a guided walkthrough of our online property management platform
            or claim the launch offer with {COMPANY.name}.
          </p>
        </div>

        <div className="dl-enquiry-shell mt-8 overflow-hidden rounded-[24px]">
          <div className="grid lg:grid-cols-12">
            {/* Left Side: Editorial Architectural Contact Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#041820] p-7 text-white sm:p-8 lg:col-span-5">
              <img
                src={DOORLOOP_IMAGES.overviewArchitecture}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#041820]/95 via-[#062933]/92 to-[#04141a]/98" />

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <img
                    src={COMPANY.logoPath}
                    alt={COMPANY.name}
                    className="h-10 w-10 rounded-full border-2 border-amber-400/80 object-cover shadow-md"
                  />
                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {COMPANY.name}
                    </p>
                    <p className="text-xs text-teal-200/80">
                      Direct Sales &amp; Product Team
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Launch Offer Package
                  </p>
                  <p className="mt-0.5 text-lg font-black text-white">
                    ₹15,000 – ₹25,000{" "}
                    <span className="text-xs font-semibold text-emerald-300">
                      (Save up to 70%)
                    </span>
                  </p>
                </div>

                <div className="mt-6 divide-y divide-teal-400/15">
                  <a
                    href={getMailtoUrl({
                      subject: `Property Management Software Enquiry — ${COMPANY.name}`,
                    })}
                    className="group flex items-center gap-3.5 py-3.5 transition-colors"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30 transition-colors group-hover:bg-emerald-500 group-hover:text-slate-950">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-teal-200/70">
                        Email Us
                      </p>
                      <p className="truncate text-sm font-bold text-white group-hover:text-emerald-300">
                        {COMPANY.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:+${COMPANY.phoneRaw}`}
                    className="group flex items-center gap-3.5 py-3.5 transition-colors"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30 transition-colors group-hover:bg-emerald-500 group-hover:text-slate-950">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-teal-200/70">
                        Call / WhatsApp
                      </p>
                      <p className="text-sm font-bold text-white group-hover:text-emerald-300">
                        {COMPANY.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium text-teal-200/70">
                        Office Location
                      </p>
                      <p className="text-sm font-bold text-white">
                        {COMPANY.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-6 pt-5 border-t border-teal-400/15">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  Chat Instantly on WhatsApp
                </a>
              </div>
            </div>

            {/* Right Side: Icon-Guided Enquiry Form */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dl-fullName"
                      className="dl-label mb-1.5 block text-xs font-bold"
                    >
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="dl-input-icon pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" />
                      <input
                        id="dl-fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="dl-input py-3 pl-10 pr-3.5"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-rose-500">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dl-companyName"
                      className="dl-label mb-1.5 block text-xs font-bold"
                    >
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 className="dl-input-icon pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" />
                      <input
                        id="dl-companyName"
                        name="companyName"
                        type="text"
                        value={form.companyName}
                        onChange={handleChange}
                        placeholder="Company or portfolio name"
                        className="dl-input py-3 pl-10 pr-3.5"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dl-email"
                      className="dl-label mb-1.5 block text-xs font-bold"
                    >
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="dl-input-icon pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" />
                      <input
                        id="dl-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="dl-input py-3 pl-10 pr-3.5"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-rose-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dl-phone"
                      className="dl-label mb-1.5 block text-xs font-bold"
                    >
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="dl-input-icon pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" />
                      <input
                        id="dl-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="dl-input py-3 pl-10 pr-3.5"
                      />
                    </div>
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-rose-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dl-interest"
                    className="dl-label mb-1.5 block text-xs font-bold"
                  >
                    Interested In / Requirement{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <Briefcase className="dl-input-icon pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2" />
                    <select
                      id="dl-interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className="dl-input py-3 pl-10 pr-3.5"
                    >
                      {ENQUIRY_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.interest && (
                    <p className="mt-1 text-xs font-medium text-rose-500">
                      {errors.interest}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dl-message"
                    className="dl-label mb-1.5 block text-xs font-bold"
                  >
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="dl-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your property portfolio, number of units, or offer requirements..."
                    className="dl-input px-4 py-3"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-rose-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status?.type === "sent" && (
                  <div
                    role="status"
                    className="dl-status-sent flex items-start gap-2.5 rounded-xl p-3.5 text-xs"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{status.text}</p>
                  </div>
                )}

                {status?.type === "fallback" && (
                  <div
                    role="status"
                    className="dl-status-fallback rounded-xl p-3.5 text-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="dl-status-fb-icon mt-0.5 h-4 w-4 shrink-0" />
                      <div>
                        <p className="font-semibold">
                          Action Required: Send Your Prepared Enquiry
                        </p>
                        <p className="mt-1 leading-relaxed">{status.text}</p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {status.mailtoHref && (
                            <a
                              href={status.mailtoHref}
                              className="dl-status-fb-btn inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              Open Email App
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {status.whatsappHref && (
                            <a
                              href={status.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              Send via WhatsApp
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {status?.type === "error" && (
                  <div
                    role="alert"
                    className="dl-status-error flex items-start gap-2.5 rounded-xl p-3.5 text-xs"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{status.text}</p>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl dl-bg-emerald-gradient px-6 py-3.5 text-sm font-extrabold text-white dl-shadow-emerald-glow transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? "Preparing Enquiry..." : "Submit Enquiry"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
