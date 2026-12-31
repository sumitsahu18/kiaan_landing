"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  AlertCircle,
  Info,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { FadeInUp } from "./MotionPrimitives";
import { BrandLogo } from "./BrandLogo";

const COMPANY_EMAIL = "info@kiaantechnology.com";
const WHATSAPP_NUMBER = "919752100980";
const DEFAULT_WHATSAPP_TEXT = encodeURIComponent(
  "Hello Kiaan Technology, I would like to enquire about your Workforce Monitoring & Productivity Analytics platform."
);

export function EnquirySection() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(
    "Special Offer — Complete Source Code Package"
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mailtoNotice, setMailtoNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMailtoNotice(false);

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      setError("Please enter your enquiry message.");
      return;
    }

    const subject = encodeURIComponent(
      `[Kiaan Technology Enquiry] ${interest} — ${fullName.trim()}`
    );
    const body = encodeURIComponent(
      `Full Name: ${fullName.trim()}\n` +
        `Company Name: ${companyName.trim() || "Not specified"}\n` +
        `Email Address: ${email.trim()}\n` +
        `Phone Number: ${phone.trim() || "Not specified"}\n` +
        `Interested In: ${interest}\n\n` +
        `Message:\n${message.trim()}`
    );

    window.location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
    setMailtoNotice(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#DAD7C9] bg-[#F2F0E5] py-10 lg:py-12 scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#B99A5D]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/3 h-80 w-80 rounded-full bg-[#293729]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeInUp className="mx-auto mb-7 max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#DAD7C9] bg-[#F8F6ED] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#354332]">
            Enquiry &amp; Contact
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292D27] sm:text-3xl">
            Request an Employee Monitoring Software Free Demo &amp; Pricing Quote
          </h2>
          <p className="mt-2 text-sm text-[#77776B]">
            Send your requirements for a live demo, source-code pricing offer,
            or remote workforce monitoring deployment.
          </p>
        </FadeInUp>

        <FadeInUp>
          <div className="if-glass-panel grid grid-cols-1 overflow-hidden rounded-3xl border shadow-[0_24px_60px_-20px_rgba(41,55,41,0.22)] backdrop-blur-2xl lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#161F16] p-6 text-[#F2F0E5] sm:p-8 lg:col-span-5">
              <img
                src="/images/top-selling/insightfull/contact-backdrop.jpg"
                alt="Employee monitoring software demo and pricing consultation workspace"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-75"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141D14]/82 via-[#1D2A1D]/68 to-[#111811]/90"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#B99A5D]/20 blur-3xl"
              />

              <div className="relative z-10 flex h-full flex-col">
                <BrandLogo variant="light" subtitle="MONITORING CENTER" />

                <p className="mt-4 text-sm leading-relaxed text-[#F2F0E5]/92 drop-shadow-xs">
                  Reach our Indore engineering team for live demos, custom
                  deployment, or the limited-time complete source code package.
                </p>

                <div className="mt-5 rounded-xl border border-[#D4C39B]/40 bg-[#141D14]/75 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E8D7A7]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Launch Offer Available</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#F2F0E5]/90">
                    Complete software + source code + deployment support
                    starting at{" "}
                    <span className="font-mono font-semibold text-[#F2E6C4]">
                      ₹15,000 – ₹25,000
                    </span>
                    .
                  </p>
                </div>

                <div className="mt-6 divide-y divide-[#D4C39B]/25 rounded-xl border-y border-[#D4C39B]/25 bg-[#121A12]/45 px-3 backdrop-blur-[2px]">
                  <a
                    href={`mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(
                      "Enquiry — Kiaan Technology Workforce Platform"
                    )}`}
                    className="flex items-center gap-3.5 py-3.5 transition-colors hover:text-[#D4C39B]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#E8D7A7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#E5E3D6]/75">
                        Email
                      </div>
                      <div className="truncate text-sm font-semibold text-[#FFFFFF]">
                        {COMPANY_EMAIL}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WHATSAPP_TEXT}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 py-3.5 transition-colors hover:text-[#D4C39B]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#E8D7A7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#E5E3D6]/75">
                        Call / WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-[#FFFFFF]">
                        +91 97521 00980
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 py-3.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#E8D7A7]" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#E5E3D6]/75">
                        Location
                      </div>
                      <div className="text-sm font-semibold text-[#FFFFFF]">
                        Indore, MP, India
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_WHATSAPP_TEXT}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4C39B] px-5 py-3 text-sm font-bold text-[#1D271D] shadow-sm transition-all hover:bg-[#E5D5AE]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat Instantly on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
              <div>
                <h3 className="text-lg font-bold text-[#292D27] sm:text-xl">
                  Send an Enquiry
                </h3>
                <p className="mt-1 text-xs text-[#77776B]">
                  Submitting prepares an email addressed to{" "}
                  <span className="font-semibold text-[#292D27]">
                    {COMPANY_EMAIL}
                  </span>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="if-enquiry-name"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                    >
                      Full Name *
                    </label>
                    <div className="relative mt-1">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B99A5D]" />
                      <input
                        id="if-enquiry-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="if-glass-input w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="if-enquiry-company"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                    >
                      Company Name
                    </label>
                    <div className="relative mt-1">
                      <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B99A5D]" />
                      <input
                        id="if-enquiry-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Your organization"
                        className="if-glass-input w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="if-enquiry-email"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                    >
                      Email Address *
                    </label>
                    <div className="relative mt-1">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B99A5D]" />
                      <input
                        id="if-enquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@organization.com"
                        className="if-glass-input w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="if-enquiry-phone"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                    >
                      Phone Number
                    </label>
                    <div className="relative mt-1">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B99A5D]" />
                      <input
                        id="if-enquiry-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 00000 00000"
                        className="if-glass-input w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="if-enquiry-interest"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                  >
                    Requirement
                  </label>
                  <div className="relative mt-1">
                    <Briefcase className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B99A5D]" />
                    <select
                      id="if-enquiry-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="if-glass-input w-full appearance-none rounded-xl border py-2.5 pl-10 pr-9 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                    >
                      <option value="Special Offer — Complete Source Code Package">
                        Special Offer — Complete Source Code Package
                      </option>
                      <option value="Workforce Monitoring">
                        Workforce Monitoring
                      </option>
                      <option value="Productivity Analytics">
                        Productivity Analytics
                      </option>
                      <option value="Team Performance & Shifts">
                        Team Performance &amp; Shifts
                      </option>
                      <option value="Remote & Hybrid Visibility">
                        Remote &amp; Hybrid Visibility
                      </option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77776B]" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="if-enquiry-message"
                    className="block text-[11px] font-semibold uppercase tracking-wider text-[#77776B]"
                  >
                    Message *
                  </label>
                  <div className="relative mt-1">
                    <MessageSquare className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#B99A5D]" />
                    <textarea
                      id="if-enquiry-message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your team size, customization needs, or launch timeline..."
                      className="if-glass-input w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm transition-all focus:border-[#B99A5D] focus:outline-none focus:ring-2 focus:ring-[#B99A5D]/25"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-[#A84A44]/40 bg-[#A84A44]/10 px-4 py-2.5 text-xs text-[#A84A44]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {mailtoNotice && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#B99A5D]/50 bg-[#EAE6D7] px-4 py-2.5 text-xs text-[#292D27]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A5D]" />
                    <span>
                      Your default email application has been opened with a
                      pre-filled draft to <strong>{COMPANY_EMAIL}</strong>.
                      Please click Send in your email app to complete delivery,
                      or message us directly on WhatsApp.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#293729] px-6 py-3 text-sm font-semibold text-[#F2F0E5] shadow-sm transition-all hover:bg-[#354332] cursor-pointer"
                >
                  <Send className="h-4 w-4 text-[#D4C39B]" />
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
