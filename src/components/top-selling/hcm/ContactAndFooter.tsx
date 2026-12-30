"use client";

import { useState, useEffect, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  User,
  Building2,
  Briefcase,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import { BRAND } from "./siteData";

const INQUIRY_OPTIONS = [
  "Request a Demo",
  "Complete Software Package (₹15,000 - ₹25,000)",
  "Starter Package (₹15,000)",
  "Complete HCM Suite (₹20,000)",
  "Enterprise Package (₹25,000)",
  "Custom Integration",
  "General Inquiry",
];

interface ContactAndFooterProps {
  selectedTopic?: string;
}

export default function ContactAndFooter({
  selectedTopic,
}: ContactAndFooterProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Request a Demo");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (selectedTopic) {
      setTopic(selectedTopic);
    }
  }, [selectedTopic]);

  const topicChoices = INQUIRY_OPTIONS.includes(topic)
    ? INQUIRY_OPTIONS
    : [topic, ...INQUIRY_OPTIONS];

  const validate = (): string => {
    if (!name.trim()) return "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid work email address.";
    }
    if (!message.trim()) return "Please share a brief message about your needs.";
    return "";
  };

  const buildSummary = (): string =>
    [
      "Hello KIAAN Technology,",
      "",
      `Name: ${name.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      `Work Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Requirement: ${topic}`,
      `Message: ${message.trim()}`,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

  const handleWhatsAppSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      setNotice("");
      return;
    }
    setError("");
    const text = encodeURIComponent(buildSummary());
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setNotice(
      "Your enquiry draft has been opened in WhatsApp so you can send it directly to KIAAN Technology."
    );
  };

  const handleEmailFallback = () => {
    const err = validate();
    if (err) {
      setError(err);
      setNotice("");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`KIAAN HCM Enquiry — ${topic}`);
    const body = encodeURIComponent(buildSummary());
    window.location.href = `${BRAND.emailHref}?subject=${subject}&body=${body}`;
    setNotice(
      "Your email app has been triggered with your filled enquiry addressed to info@kiaantechnology.com."
    );
  };

  const inputBase =
    "w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--hcm-bg-input)] backdrop-blur-md border border-[var(--hcm-border-glass)] text-[13.5px] text-[var(--hcm-text-primary)] placeholder:text-[var(--hcm-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--hcm-accent-500)]/45 focus:border-[var(--hcm-accent-500)] transition-all";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--hcm-bg-surface)] py-9 lg:py-11 border-t border-[var(--hcm-border-subtle)] scroll-mt-16 transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-[var(--hcm-accent-glow)] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[320px] h-[320px] rounded-full bg-amber-400/15 blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl overflow-hidden backdrop-blur-2xl bg-[var(--hcm-bg-glass)] border border-[var(--hcm-border-glass)] hcm-card-shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-5 relative flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[var(--hcm-border-glass)] overflow-hidden">
            <img
              src={BRAND.portalEmployeePath}
              alt="KIAAN Technology HCM Workspace"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#070b14]/92 via-[#0f1d3a]/88 to-[#111c33]/92"
            />

            <div className="relative z-10 flex flex-col h-full">
              <div>
                <BrandLogo forceLightText />
                <h2 className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.025em] leading-[1.15] text-white mt-5">
                  Let&apos;s Discuss Your{" "}
                  <span className="text-[var(--hcm-accent-400)]">HCM Setup.</span>
                </h2>
                <p className="text-[13.5px] text-slate-300 mt-2 leading-relaxed">
                  Speak directly with KIAAN Technology for a live walkthrough,
                  custom deployment, or the ₹15,000 – ₹25,000 launch package.
                </p>
              </div>

              <div className="mt-5 rounded-xl bg-white/[0.07] border border-white/12 backdrop-blur-md px-4 py-3 flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-[12.5px] text-slate-200 leading-snug">
                  <span className="font-bold text-white">Direct Engineering Team:</span>{" "}
                  Fast response, source code ownership &amp; end-to-end server setup.
                </p>
              </div>

              <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-3.5 py-3 text-slate-200 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--hcm-accent-400)] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10.5px] uppercase tracking-wider text-slate-400 font-semibold">
                      Email
                    </p>
                    <p className="text-[13.5px] font-semibold text-white truncate">
                      {BRAND.email}
                    </p>
                  </div>
                </a>

                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3.5 py-3 text-slate-200 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--hcm-accent-400)] shrink-0" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wider text-slate-400 font-semibold">
                      Phone
                    </p>
                    <p className="text-[13.5px] font-semibold text-white">
                      {BRAND.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 py-3">
                  <MapPin className="w-4 h-4 text-[var(--hcm-accent-400)] shrink-0" />
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wider text-slate-400 font-semibold">
                      Location
                    </p>
                    <p className="text-[13.5px] font-semibold text-slate-200">
                      {BRAND.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-6">
                <motion.a
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[13.5px] font-bold transition-colors shadow-[0_10px_24px_-8px_rgba(16,185,129,0.55)]"
                >
                  <MessageCircle className="w-4.5 h-4.5" />
                  Chat Instantly on WhatsApp
                </motion.a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--hcm-accent-500)]">
                Quick Enquiry
              </p>
              <h3 className="text-[20px] sm:text-[22px] font-extrabold text-[var(--hcm-text-primary)] mt-0.5">
                Send Us Your Requirement
              </h3>
            </div>

            <form onSubmit={handleWhatsAppSubmit} noValidate className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="hcm-contact-name"
                    className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="hcm-contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={inputBase}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hcm-contact-company"
                    className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                  >
                    Company
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="hcm-contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company / Organization"
                      className={inputBase}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="hcm-contact-email"
                    className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                  >
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="hcm-contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={inputBase}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hcm-contact-phone"
                    className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                  >
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="hcm-contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputBase}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hcm-contact-topic"
                  className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                >
                  Requirement
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="hcm-contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={inputBase}
                  >
                    {topicChoices.map((opt) => (
                      <option
                        key={opt}
                        value={opt}
                        className="bg-[#0b1220] text-white"
                      >
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="hcm-contact-message"
                  className="block text-[12px] font-semibold text-[var(--hcm-text-secondary)] mb-1"
                >
                  Message *
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-[var(--hcm-text-muted)] absolute left-3.5 top-3 pointer-events-none" />
                  <textarea
                    id="hcm-contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your team size, modules needed, or preferred demo slot..."
                    className={`${inputBase} resize-y`}
                    required
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-[12.5px] font-medium text-red-500 bg-red-500/10 border border-red-500/30 rounded-xl px-3.5 py-2"
                >
                  {error}
                </p>
              )}

              {notice && (
                <p
                  role="status"
                  className="text-[12.5px] font-medium text-[var(--hcm-accent-500)] bg-[var(--hcm-accent-soft)] border border-[var(--hcm-accent-500)]/30 rounded-xl px-3.5 py-2"
                >
                  {notice}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--hcm-accent-600)] hover:bg-[var(--hcm-accent-500)] text-white text-[14px] font-bold transition-all shadow-[0_10px_24px_-6px_var(--hcm-accent-glow)] cursor-pointer"
              >
                Submit Enquiry
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[12px] text-[var(--hcm-text-muted)]">
                <span>Opens pre-filled enquiry directly on WhatsApp.</span>
                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--hcm-accent-500)] hover:underline transition-colors cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send via Email instead
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
