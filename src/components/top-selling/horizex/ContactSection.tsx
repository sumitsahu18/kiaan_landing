"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  Send,
  CheckCircle2,
} from "lucide-react";
import { COMPANY } from "./platformData";

const SOFTWARE_OPTIONS = [
  "Full Property Management SaaS",
  "Admin & Operations Console",
  "Owner Portal",
  "Tenant Self-Service Portal",
  "Accounting & QuickBooks Sync",
  "Custom Deployment / Integration",
];

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [software, setSoftware] = useState("Full Property Management SaaS");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoDraft = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `Enquiry: ${software} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nSolution: ${software}\n\n${message}`
  )}`;

  const whatsappDraft = `${COMPANY.whatsappHref}?text=${encodeURIComponent(
    `Hello ${COMPANY.name} team, I am interested in ${software}.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\n${message}`
  )}`;

  return (
    <section id="contact" className="relative z-10 py-8 sm:py-10 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="feature-glass-card rounded-3xl p-6 sm:p-10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: KIAAN Technology Contact Info */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-14 h-14 rounded-full p-1 bg-black/40 border border-amber-300/35 shadow-[0_0_20px_rgba(250,204,21,0.2)] shrink-0">
                  <img
                    src={COMPANY.logoPath}
                    alt="KIAAN Technology Logo"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300">
                    Connect With {COMPANY.name}
                  </p>
                  <h2 className="hx-font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Get in Touch With Us
                  </h2>
                </div>
              </div>

              <p className="text-sm text-indigo-100/85 leading-relaxed">
                Reach out directly to our team in {COMPANY.locationFull} via
                WhatsApp, phone, or email for a live walkthrough, customization
                discussion, or deployment inquiry.
              </p>

              {/* Quick Action Buttons */}
              <div className="mt-5 flex flex-wrap gap-3 w-full">
                <a
                  href={COMPANY.liveDemoHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-offer-pink inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>Start WhatsApp Chat</span>
                </a>
                <a
                  href={COMPANY.emailHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs sm:text-sm font-semibold text-white transition"
                >
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Send an Email</span>
                </a>
              </div>

              {/* 4 Direct Contact Detail Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                <a
                  href={COMPANY.emailHref}
                  className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5 hover:border-pink-400/50 hover:bg-white/10 transition group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Mail className="w-4 h-4 text-sky-300" />
                    <ArrowUpRight className="w-3.5 h-3.5 text-indigo-300 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200/70">
                    Email
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5 break-all">
                    {COMPANY.email}
                  </p>
                </a>

                <a
                  href={COMPANY.phoneHref}
                  className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5 hover:border-pink-400/50 hover:bg-white/10 transition group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <Phone className="w-4 h-4 text-indigo-300" />
                    <ArrowUpRight className="w-3.5 h-3.5 text-indigo-300 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200/70">
                    Phone
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    {COMPANY.phoneDisplay}
                  </p>
                </a>

                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5 hover:border-emerald-400/50 hover:bg-white/10 transition group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <ArrowUpRight className="w-3.5 h-3.5 text-indigo-300 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200/70">
                    WhatsApp
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    {COMPANY.whatsappDisplay}
                  </p>
                </a>

                <div className="rounded-xl bg-white/[0.06] border border-white/15 p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <MapPin className="w-4 h-4 text-amber-300" />
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200/70">
                    Location
                  </p>
                  <p className="text-xs font-semibold text-white mt-0.5">
                    {COMPANY.locationFull}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Contact / Enquiry Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#071324]/85 border border-cyan-400/20 p-5 sm:p-7">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="hx-font-display text-lg sm:text-xl font-extrabold text-white">
                      Ready to Discuss Your Property Management Platform?
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-indigo-200/80">
                      Fill in your details for a live walkthrough or deployment
                      inquiry.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hx-name"
                        className="block text-xs font-semibold text-indigo-200 mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="hx-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/50 outline-none focus:border-pink-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hx-phone"
                        className="block text-xs font-semibold text-indigo-200 mb-1"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="hx-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/50 outline-none focus:border-pink-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hx-email"
                        className="block text-xs font-semibold text-indigo-200 mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        id="hx-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/50 outline-none focus:border-pink-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hx-software"
                        className="block text-xs font-semibold text-indigo-200 mb-1"
                      >
                        Software Solution
                      </label>
                      <select
                        id="hx-software"
                        value={software}
                        onChange={(e) => setSoftware(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white outline-none focus:border-pink-400"
                      >
                        {SOFTWARE_OPTIONS.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-[#170c3b] text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hx-message"
                      className="block text-xs font-semibold text-indigo-200 mb-1"
                    >
                      Requirement / Message
                    </label>
                    <textarea
                      id="hx-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your business or customization needs..."
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-indigo-200/50 outline-none focus:border-pink-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-offer-pink cursor-pointer w-full inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold text-white"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              ) : (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 hx-font-display text-2xl font-extrabold text-white">
                    Thank You, {name}!
                  </h3>
                  <p className="mt-2 text-sm text-indigo-100/85 max-w-md mx-auto">
                    Your enquiry for{" "}
                    <span className="font-bold text-amber-300">{software}</span>{" "}
                    is ready. Send it directly via WhatsApp or Email, or wait
                    for our team at {COMPANY.name} to follow up.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={whatsappDraft}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={mailtoDraft}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email App
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-5 cursor-pointer rounded-xl bg-white/5 border border-white/15 px-5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/15 hover:text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
